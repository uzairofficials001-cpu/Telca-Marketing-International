import type { OperationType } from '../firebase';
import { getActiveServiceWorkerRegistration } from './pushNotifications';
import { buildWhatsAppChatUrl, buildWhatsAppEnquiryMessage } from './whatsapp';
import { hasExpressBackend } from './backendSupport';

export interface EnquiryPayloadInput {
  type: 'consultation' | 'business_audit' | 'plan_enquiry' | 'bundle_enquiry' | 'custom_bundle' | 'contact';
  fullName: string;
  businessEmail: string;
  companyName?: string;
  businessName?: string;
  phone?: string;
  whatsapp?: string;
  country?: string;
  serviceRequired?: string;
  selectedService?: string;
  selectedPlan?: string;
  planPrice?: string;
  billingType?: string;
  selectedBundle?: string;
  budget?: string;
  message?: string;
  projectDescription?: string;
  challenges?: string;
  preferredDate?: string;
  industry?: string;
  marketingChannels?: string[];
  additionalInfo?: string;
  additionalRequirements?: string;
  selectedServices?: any[];
  monthlyTotal?: number;
  oneTimeTotal?: number;
  discountPercentage?: number;
  discountAmount?: number;
  finalPrice?: number;
  businessGoals?: string;
  sessionId?: string;
}

export async function submitWebsiteEnquiry(
  payload: EnquiryPayloadInput
): Promise<{ ok: boolean; referenceId: string; whatsappForwardUrl?: string; fromCloudOnly?: boolean; error?: string }> {
  const generatedRef = `TM-${Math.floor(100000 + Math.random() * 900000)}`;
  let backendOk = false;
  let referenceId = generatedRef;
  let backendWhatsAppUrl = '';
  let backendError = '';

  // 1. Attempt Express backend API only when Express backend is running
  if (await hasExpressBackend()) {
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await res.json();
        if (res.ok) {
          backendOk = true;
          referenceId = data.referenceId || data.enquiry?.referenceId || generatedRef;
          if (typeof data.whatsappForwardUrl === 'string' && data.whatsappForwardUrl) {
            backendWhatsAppUrl = data.whatsappForwardUrl;
          }
        } else {
          backendError = data.error || 'Failed submitting enquiry';
        }
      }
    } catch {
      // Express server may not be present on static Netlify hosting
    }
  }

  // 2. Mirror validated enquiry to Firestore so Admin gets instant live phone notifications on Netlify too
  let firestoreOk = false;
  const enquiryDocId = `enq_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  try {
    const [{ collection, doc, setDoc, serverTimestamp }, { getFirestoreDb }] = await Promise.all([
      import('firebase/firestore'),
      import('../firebase')
    ]);
    const db = await getFirestoreDb();

    const serviceLabel = String(
      payload.serviceRequired ||
        payload.selectedService ||
        (payload.type === 'business_audit'
          ? 'Comprehensive Business Audit'
          : payload.type === 'consultation'
            ? 'Free Strategy Consultation'
            : payload.type === 'custom_bundle'
              ? 'Custom Growth Bundle'
              : 'General Marketing Inquiry')
    )
      .trim()
      .slice(0, 200);

    const summaryRaw = [
      payload.selectedPlan ? `Plan: ${payload.selectedPlan}` : '',
      payload.budget ? `Budget: ${payload.budget}` : '',
      payload.finalPrice ? `Estimate: $${payload.finalPrice}/mo` : '',
      payload.preferredDate ? `Preferred Date: ${payload.preferredDate}` : '',
      payload.message || payload.projectDescription || payload.challenges || payload.businessGoals || ''
    ]
      .filter(Boolean)
      .join(' · ')
      .slice(0, 2000);

    const safeDoc: Record<string, any> = {
      referenceId: referenceId.slice(0, 40),
      type: payload.type,
      fullName: String(payload.fullName || 'Website Visitor').trim().slice(0, 120) || 'Website Visitor',
      businessEmail: String(payload.businessEmail || '').trim().slice(0, 254),
      companyName: String(payload.companyName || payload.businessName || 'Direct Client').trim().slice(0, 160) || 'Direct Client',
      serviceRequired: serviceLabel || 'Marketing Inquiry',
      status: 'new',
      createdAt: serverTimestamp()
    };

    const rawPhone = String(payload.phone || payload.whatsapp || '').trim().slice(0, 40);
    if (rawPhone) safeDoc.phone = rawPhone;
    const rawCountry = String(payload.country || '').trim().slice(0, 100);
    if (rawCountry) safeDoc.country = rawCountry;
    if (summaryRaw) safeDoc.summary = summaryRaw;

    await setDoc(doc(collection(db, 'enquiries'), enquiryDocId), safeDoc);
    firestoreOk = true;
  } catch (err) {
    if (!backendOk) {
      try {
        const { handleFirestoreError, OperationType: OpType } = await import('../firebase');
        handleFirestoreError(err, OpType.CREATE, `enquiries/${enquiryDocId}`);
      } catch {
        // surfaced cleanly below if neither backend nor cloud succeeded
      }
    }
  }

  if (backendOk || firestoreOk) {
    const fallbackWhatsAppUrl = buildWhatsAppChatUrl(
      buildWhatsAppEnquiryMessage({
        referenceId,
        fullName: payload.fullName,
        companyName: payload.companyName || payload.businessName,
        serviceRequired: payload.serviceRequired || payload.selectedService,
        selectedPlan: payload.selectedPlan,
        planPrice: payload.planPrice,
        budget: payload.budget,
        type: payload.type
      })
    );
    return {
      ok: true,
      referenceId,
      whatsappForwardUrl: backendWhatsAppUrl || fallbackWhatsAppUrl,
      fromCloudOnly: !backendOk && firestoreOk
    };
  }

  return {
    ok: false,
    referenceId,
    error: backendError || 'Unable to submit request right now. Please check your internet connection and try again.'
  };
}

export type AdminSettingKind =
  | 'notifications'
  | 'pages'
  | 'legal'
  | 'audit'
  | 'business_emails'
  | 'settings'
  | 'pricing'
  | 'services'
  | 'bundles'
  | 'seo'
  | 'media'
  | 'portfolio'
  | 'blog'
  | 'socials'
  | 'social_integrations'
  | 'team'
  | 'recovery'
  | 'backups'
  | 'enquiries_trash';

export async function syncAdminSettingToFirestore(
  kind: AdminSettingKind,
  updatedBy: string,
  payload: Record<string, any>
): Promise<boolean> {
  try {
    const [{ doc, setDoc, serverTimestamp }, { getFirestoreDb }] = await Promise.all([
      import('firebase/firestore'),
      import('../firebase')
    ]);
    const db = await getFirestoreDb();
    await setDoc(doc(db, 'admin_settings', kind), {
      kind,
      updatedAt: serverTimestamp(),
      updatedBy: String(updatedBy || 'uzairofficials001@gmail.com').trim().slice(0, 254),
      payload
    });
    return true;
  } catch (err) {
    console.warn(`Firestore admin_settings/${kind} sync skipped:`, err);
    return false;
  }
}

export async function loadAdminSettingFromFirestore<T = any>(
  kind: AdminSettingKind
): Promise<T | null> {
  try {
    const [{ doc, getDoc }, { getFirestoreDb }] = await Promise.all([
      import('firebase/firestore'),
      import('../firebase')
    ]);
    const db = await getFirestoreDb();
    const snap = await getDoc(doc(db, 'admin_settings', kind));
    if (snap.exists()) {
      const data = snap.data();
      return (data?.payload as T) || null;
    }
  } catch (err) {
    console.warn(`Firestore admin_settings/${kind} read skipped:`, err);
  }
  return null;
}

export async function updateCloudEnquiry(
  enquiryId: string,
  patch: {
    fullName?: string;
    businessEmail?: string;
    companyName?: string;
    phone?: string;
    country?: string;
    serviceRequired?: string;
    summary?: string;
    status?: string;
  }
): Promise<boolean> {
  try {
    const [{ doc, updateDoc }, { getFirestoreDb }] = await Promise.all([
      import('firebase/firestore'),
      import('../firebase')
    ]);
    const db = await getFirestoreDb();
    const cleanPatch: Record<string, any> = {};
    if (patch.fullName !== undefined) cleanPatch.fullName = String(patch.fullName).trim().slice(0, 120);
    if (patch.businessEmail !== undefined) cleanPatch.businessEmail = String(patch.businessEmail).trim().slice(0, 254);
    if (patch.companyName !== undefined) cleanPatch.companyName = String(patch.companyName).trim().slice(0, 160) || 'Direct Client';
    if (patch.phone !== undefined) cleanPatch.phone = String(patch.phone).trim().slice(0, 40);
    if (patch.country !== undefined) cleanPatch.country = String(patch.country).trim().slice(0, 100);
    if (patch.serviceRequired !== undefined) cleanPatch.serviceRequired = String(patch.serviceRequired).trim().slice(0, 200);
    if (patch.summary !== undefined) cleanPatch.summary = String(patch.summary).trim().slice(0, 2000);
    if (patch.status !== undefined) cleanPatch.status = patch.status;
    if (Object.keys(cleanPatch).length === 0) return true;
    await updateDoc(doc(db, 'enquiries', enquiryId), cleanPatch);
    return true;
  } catch (err) {
    console.warn('Firestore enquiry update skipped:', err);
    return false;
  }
}

export async function deleteCloudEnquiry(enquiryId: string): Promise<boolean> {
  try {
    const [{ doc, deleteDoc }, { getFirestoreDb }] = await Promise.all([
      import('firebase/firestore'),
      import('../firebase')
    ]);
    const db = await getFirestoreDb();
    await deleteDoc(doc(db, 'enquiries', enquiryId));
    return true;
  } catch (err) {
    console.warn('Firestore enquiry delete skipped:', err);
    return false;
  }
}

export function playAlertChime() {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1174.66, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.32);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.34);
  } catch {
    // Audio playback blocked before interaction
  }
}

export async function showLocalDeviceNotification(params: {
  title: string;
  body: string;
  url?: string;
  tag?: string;
}): Promise<boolean> {
  if (typeof window === 'undefined' || !('Notification' in window)) {
    return false;
  }
  if (Notification.permission !== 'granted') {
    return false;
  }

  const targetUrl = params.url || '/#admin?tab=enquiries';
  const options: NotificationOptions & Record<string, any> = {
    body: params.body,
    icon: '/pwa-192x192.png',
    badge: '/badge-72x72.png',
    tag: params.tag || `telca-live-${Date.now()}`,
    renotify: true,
    vibrate: [200, 80, 200],
    data: { url: targetUrl }
  };

  try {
    const reg = await getActiveServiceWorkerRegistration();
    if (reg && typeof reg.showNotification === 'function') {
      await reg.showNotification(params.title, options);
      return true;
    }
  } catch {
    // fallback to Notification constructor
  }

  try {
    new Notification(params.title, options);
    return true;
  } catch {
    return false;
  }
}

export function buildWhatsAppForwardUrl(phoneNumber: string, text: string): string {
  const digits = String(phoneNumber || '').replace(/[^0-9]/g, '');
  if (!digits) return '';
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}
