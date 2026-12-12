/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { PageId, InsightArticle } from './types';
import { servicesData } from './data/servicesData';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PrivacyConsentBanner } from './components/PrivacyConsentBanner';
import { initVisitorSession, trackEvent, trackButtonClick, trackPageTime } from './utils/analytics';
import { buildWhatsAppForwardUrl, playAlertChime, showLocalDeviceNotification } from './utils/enquiryBridge';
import { getStaticNotificationConfig } from './data/adminFallbackData';
import { BellRing, X } from 'lucide-react';
import { BotpressChatbotLauncher } from './components/BotpressChatbotLauncher';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { DEFAULT_WHATSAPP_E164, syncWhatsAppConfigFromServer } from './utils/whatsapp';
import { HomePage } from './pages/HomePage';
import { setCmsDraftPreview, useCmsContent } from './utils/cmsContent';

// Route-level code splitting so mobile homepage never downloads secondary routes or Admin panel upfront
const PricingPage = lazy(() => import('./pages/PricingPage').then((m) => ({ default: m.PricingPage })));
const AllServicesPage = lazy(() => import('./pages/AllServicesPage').then((m) => ({ default: m.AllServicesPage })));
const ServicePage = lazy(() => import('./pages/ServicePage').then((m) => ({ default: m.ServicePage })));
const ApproachPage = lazy(() => import('./pages/ApproachPage').then((m) => ({ default: m.ApproachPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const WorkPage = lazy(() => import('./pages/WorkPage').then((m) => ({ default: m.WorkPage })));
const InsightsPage = lazy(() => import('./pages/InsightsPage').then((m) => ({ default: m.InsightsPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));
const LegalPolicyPage = lazy(() => import('./pages/LegalPolicyPage').then((m) => ({ default: m.LegalPolicyPage })));

// Lazy-loaded interactive modals (only downloaded when triggered or after 45s timer)
const ConsultationModal = lazy(() => import('./components/ConsultationModal').then((m) => ({ default: m.ConsultationModal })));
const BusinessAuditModal = lazy(() => import('./components/BusinessAuditModal').then((m) => ({ default: m.BusinessAuditModal })));
const LegalModal = lazy(() => import('./components/LegalModal').then((m) => ({ default: m.LegalModal })));
const ArticleModal = lazy(() => import('./components/ArticleModal').then((m) => ({ default: m.ArticleModal })));
const AuthModal = lazy(() => import('./components/AuthModal').then((m) => ({ default: m.AuthModal })));
const TimedAuthPopup = lazy(() => import('./components/TimedAuthPopup').then((m) => ({ default: m.TimedAuthPopup })));

const PageFallback: React.FC = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20" aria-busy="true" aria-label="Loading page content">
    <div className="h-8 w-48 bg-slate-200/70 rounded-xl animate-pulse mb-4" />
    <div className="h-12 w-3/4 bg-slate-200/60 rounded-2xl animate-pulse mb-6" />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="h-44 bg-white border border-slate-200/70 rounded-2xl animate-pulse" />
      <div className="h-44 bg-white border border-slate-200/70 rounded-2xl animate-pulse" />
      <div className="h-44 bg-white border border-slate-200/70 rounded-2xl animate-pulse" />
    </div>
  </div>
);

const LEGAL_PAGE_TO_SLUG: Partial<Record<PageId, string>> = {
  'legal-privacy': 'privacy-policy',
  'legal-terms': 'terms-and-conditions',
  'legal-cookies': 'cookie-policy',
  'legal-refund': 'refund-and-cancellation',
  'legal-disclaimer': 'disclaimer'
};

function resolveLegalRoute(rawSegment: string): { pageId: PageId; customSlug?: string } | null {
  const seg = rawSegment.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (!seg) return null;
  if (seg === 'privacy-policy' || seg === 'legal/privacy-policy') return { pageId: 'legal-privacy' };
  if (seg === 'terms-and-conditions' || seg === 'terms' || seg === 'legal/terms-and-conditions') {
    return { pageId: 'legal-terms' };
  }
  if (seg === 'cookie-policy' || seg === 'legal/cookie-policy') return { pageId: 'legal-cookies' };
  if (seg === 'refund-and-cancellation' || seg === 'refund-policy' || seg === 'legal/refund-and-cancellation') {
    return { pageId: 'legal-refund' };
  }
  if (seg === 'disclaimer' || seg === 'legal/disclaimer') return { pageId: 'legal-disclaimer' };
  if (seg.startsWith('legal/')) {
    const slug = seg.slice('legal/'.length).trim();
    if (slug) return { pageId: 'legal-custom', customSlug: slug };
  }
  return null;
}

function AppContent() {
  const getRouteFromLocation = (): { pageId: PageId; customSlug?: string } => {
    const pathnameMatch = resolveLegalRoute(window.location.pathname);
    if (pathnameMatch) return pathnameMatch;

    const rawHash = window.location.hash.replace('#', '').trim();
    const hash = rawHash.split('?')[0];
    const hashLegalMatch = resolveLegalRoute(hash);
    if (hashLegalMatch) return hashLegalMatch;

    if (!hash || hash === 'home') return { pageId: 'home' };
    if (hash === 'services') return { pageId: 'services' };
    if (hash === 'approach') return { pageId: 'approach' };
    if (hash === 'pricing' || hash === 'bundles') return { pageId: 'pricing' };
    if (hash === 'about') return { pageId: 'about' };
    if (hash === 'work' || hash === 'portfolio') return { pageId: 'work' };
    if (hash === 'insights' || hash === 'resources' || hash === 'blog') return { pageId: 'insights' };
    if (hash === 'contact') return { pageId: 'contact' };
    if (hash === 'admin') return { pageId: 'admin' };

    if (hash.startsWith('services/')) {
      const sub = hash.replace('services/', '');
      if (sub === 'paid-advertising') return { pageId: 'service-paid-advertising' };
      if (sub === 'creative-production') return { pageId: 'service-creative-production' };
      if (sub === 'social-media') return { pageId: 'service-social-media' };
      if (sub === 'email-marketing') return { pageId: 'service-email-marketing' };
      if (sub === 'ai-automation') return { pageId: 'service-ai-automation' };
    }

    if (hash.startsWith('service-')) {
      return { pageId: hash as PageId };
    }

    return { pageId: 'home' };
  };

  const initialRoute = getRouteFromLocation();
  const [currentPage, setCurrentPage] = useState<PageId>(initialRoute.pageId);
  const [customPolicySlug, setCustomPolicySlug] = useState<string>(initialRoute.customSlug || 'privacy-policy');
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);
  const [defaultConsultationService, setDefaultConsultationService] = useState<string | undefined>(undefined);
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(null);
  const [selectedCaseStudyId, setSelectedCaseStudyId] = useState<string | null>(null);
  const [timedPopupReady, setTimedPopupReady] = useState(false);

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'signup' | 'forgot'>('signin');
  const { isDraftPreview } = useCmsContent();
  const { user } = useAuth();
  const [liveEnquiryAlert, setLiveEnquiryAlert] = useState<{
    referenceId: string;
    fullName: string;
    serviceRequired: string;
    phone?: string;
    type: string;
  } | null>(null);
  const enquirySnapshotInitializedRef = useRef(false);
  const seenEnquiryIdsRef = useRef<Set<string>>(new Set());

  // Real-time enquiry watcher strictly for verified Admin (dynamically loads Firestore only when admin is signed in)
  useEffect(() => {
    if (!user || user.role !== 'admin') {
      enquirySnapshotInitializedRef.current = false;
      seenEnquiryIdsRef.current.clear();
      return;
    }

    let cancelled = false;
    let unsubscribe: (() => void) | undefined;

    void Promise.all([import('firebase/firestore'), import('./firebase')])
      .then(async ([{ collection, limit, onSnapshot, orderBy, query }, { getFirestoreDb }]) => {
        if (cancelled) return;
        const db = await getFirestoreDb();
        if (cancelled) return;

        const q = query(collection(db, 'enquiries'), orderBy('createdAt', 'desc'), limit(20));
        unsubscribe = onSnapshot(
          q,
          (snapshot) => {
            if (!enquirySnapshotInitializedRef.current) {
              snapshot.docs.forEach((d) => seenEnquiryIdsRef.current.add(d.id));
              enquirySnapshotInitializedRef.current = true;
              return;
            }

            snapshot.docChanges().forEach((change) => {
              if (change.type === 'added' && !seenEnquiryIdsRef.current.has(change.doc.id)) {
                seenEnquiryIdsRef.current.add(change.doc.id);
                const data = change.doc.data() as any;
                const alertItem = {
                  referenceId: String(data.referenceId || change.doc.id),
                  fullName: String(data.fullName || 'Website Visitor'),
                  serviceRequired: String(data.serviceRequired || 'Marketing Enquiry'),
                  phone: data.phone ? String(data.phone) : undefined,
                  type: String(data.type || 'contact')
                };

                setLiveEnquiryAlert(alertItem);
                playAlertChime();
                void showLocalDeviceNotification({
                  title: `New Website Enquiry (${alertItem.referenceId})`,
                  body: `${alertItem.fullName} · ${alertItem.serviceRequired}${alertItem.phone ? ` · ${alertItem.phone}` : ''}`,
                  url: `/#admin?tab=enquiries&open=${encodeURIComponent(alertItem.referenceId)}`,
                  tag: `enq-${alertItem.referenceId}`
                });
              }
            });
          },
          (err) => {
            console.warn('Enquiry live watcher skipped:', err?.message || err);
          }
        );
      })
      .catch(() => {});

    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, [user]);

  // Defer background session telemetry & config sync until after initial paint so LCP renders uncontested
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('mode') === 'resetPassword' && params.get('oobCode')) {
      setAuthModalMode('forgot');
      setAuthModalOpen(true);
    }

    const bgTimer = window.setTimeout(() => {
      initVisitorSession();
      void syncWhatsAppConfigFromServer();
    }, 1500);

    const popupMountTimer = window.setTimeout(() => {
      setTimedPopupReady(true);
    }, 42000);

    return () => {
      window.clearTimeout(bgTimer);
      window.clearTimeout(popupMountTimer);
    };
  }, []);

  useEffect(() => {
    const handleLocationChange = () => {
      const next = getRouteFromLocation();
      setCurrentPage(next.pageId);
      if (next.customSlug) {
        setCustomPolicySlug(next.customSlug);
      }
    };
    window.addEventListener('hashchange', handleLocationChange);
    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('hashchange', handleLocationChange);
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  useEffect(() => {
    const pageStartTime = Date.now();
    const pageViewTimer = window.setTimeout(() => {
      trackEvent('pageview', `Visited ${currentPage} page`, currentPage);
    }, 1600);

    const interval = setInterval(() => {
      const seconds = Math.round((Date.now() - pageStartTime) / 1000);
      if (seconds >= 20 && seconds % 20 === 0) {
        trackPageTime(currentPage, seconds);
      }
    }, 20000);

    return () => {
      window.clearTimeout(pageViewTimer);
      clearInterval(interval);
      const totalSeconds = Math.round((Date.now() - pageStartTime) / 1000);
      if (totalSeconds >= 2) {
        trackPageTime(currentPage, totalSeconds);
      }
    };
  }, [currentPage]);

  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const btn = (e.target as HTMLElement)?.closest('button, a[href]');
      if (btn) {
        const text = btn.textContent?.trim().slice(0, 45) || btn.getAttribute('aria-label') || btn.getAttribute('title');
        if (text && text.length > 1 && !['Close', 'X', 'Done'].includes(text)) {
          trackButtonClick(text, currentPage);
        }
      }
    };
    document.addEventListener('click', handleGlobalClick, { passive: true });
    return () => document.removeEventListener('click', handleGlobalClick);
  }, [currentPage]);

  const navigateTo = (pageId: PageId, customSlug?: string) => {
    setCurrentPage(pageId);
    const legalSlug = LEGAL_PAGE_TO_SLUG[pageId] || (pageId === 'legal-custom' ? customSlug : undefined);
    if (legalSlug) {
      if (pageId === 'legal-custom' && customSlug) {
        setCustomPolicySlug(customSlug);
      }
      const nextPath = pageId === 'legal-custom' ? `/legal/${legalSlug}` : `/${legalSlug}`;
      if (window.location.pathname !== nextPath || window.location.hash) {
        window.history.pushState(null, '', nextPath);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    let targetHash: string = pageId;
    if (pageId.startsWith('service-')) {
      targetHash = `services/${pageId.replace('service-', '')}`;
    }
    if (window.location.pathname !== '/') {
      window.history.pushState(null, '', `/#${targetHash}`);
    } else {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenConsultation = (serviceName?: string) => {
    setDefaultConsultationService(serviceName);
    setConsultationModalOpen(true);
  };

  const handleOpenAuth = (mode: 'signin' | 'signup' | 'forgot' = 'signin') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const handleSelectCaseStudyFromHome = (studyId: string) => {
    setSelectedCaseStudyId(studyId);
    navigateTo('work');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            onNavigate={navigateTo}
            onOpenConsultation={handleOpenConsultation}
            onOpenAudit={() => setAuditModalOpen(true)}
            onSelectCaseStudy={handleSelectCaseStudyFromHome}
          />
        );

      case 'pricing':
        return (
          <PricingPage
            onNavigate={navigateTo}
            onOpenConsultation={handleOpenConsultation}
          />
        );

      case 'services':
        return (
          <AllServicesPage
            onNavigate={navigateTo}
            onOpenConsultation={handleOpenConsultation}
            onOpenAudit={() => setAuditModalOpen(true)}
          />
        );

      case 'approach':
        return (
          <ApproachPage
            onNavigate={navigateTo}
            onOpenConsultation={handleOpenConsultation}
            onOpenAudit={() => setAuditModalOpen(true)}
          />
        );

      case 'service-paid-advertising':
        return (
          <ServicePage
            service={servicesData['paid-advertising']}
            onNavigate={navigateTo}
            onOpenConsultation={handleOpenConsultation}
            onOpenAudit={() => setAuditModalOpen(true)}
          />
        );

      case 'service-creative-production':
        return (
          <ServicePage
            service={servicesData['creative-production']}
            onNavigate={navigateTo}
            onOpenConsultation={handleOpenConsultation}
            onOpenAudit={() => setAuditModalOpen(true)}
          />
        );

      case 'service-social-media':
        return (
          <ServicePage
            service={servicesData['social-media']}
            onNavigate={navigateTo}
            onOpenConsultation={handleOpenConsultation}
            onOpenAudit={() => setAuditModalOpen(true)}
          />
        );

      case 'service-email-marketing':
        return (
          <ServicePage
            service={servicesData['email-marketing']}
            onNavigate={navigateTo}
            onOpenConsultation={handleOpenConsultation}
            onOpenAudit={() => setAuditModalOpen(true)}
          />
        );

      case 'service-ai-automation':
        return (
          <ServicePage
            service={servicesData['ai-automation']}
            onNavigate={navigateTo}
            onOpenConsultation={handleOpenConsultation}
            onOpenAudit={() => setAuditModalOpen(true)}
          />
        );

      case 'about':
        return (
          <AboutPage
            onNavigate={navigateTo}
            onOpenConsultation={() => handleOpenConsultation()}
          />
        );

      case 'work':
        return (
          <WorkPage
            onNavigate={navigateTo}
            onOpenConsultation={handleOpenConsultation}
            selectedCaseStudyId={selectedCaseStudyId}
            onClearSelectedCaseStudy={() => setSelectedCaseStudyId(null)}
          />
        );

      case 'insights':
        return (
          <InsightsPage
            onNavigate={navigateTo}
            onOpenConsultation={() => handleOpenConsultation()}
            onSelectArticle={(art) => setSelectedArticle(art)}
          />
        );

      case 'contact':
        return (
          <ContactPage
            onNavigate={navigateTo}
            onOpenLegal={(type) => setLegalModalType(type)}
          />
        );

      case 'admin':
        return (
          <AdminPage
            onNavigateHome={() => navigateTo('home')}
            onOpenAuth={handleOpenAuth}
          />
        );

      case 'legal-privacy':
      case 'legal-terms':
      case 'legal-cookies':
      case 'legal-refund':
      case 'legal-disclaimer':
      case 'legal-custom': {
        const slug = LEGAL_PAGE_TO_SLUG[currentPage] || customPolicySlug;
        return <LegalPolicyPage policySlug={slug} onNavigate={navigateTo} />;
      }

      default:
        return (
          <HomePage
            onNavigate={navigateTo}
            onOpenConsultation={handleOpenConsultation}
            onOpenAudit={() => setAuditModalOpen(true)}
            onSelectCaseStudy={handleSelectCaseStudyFromHome}
          />
        );
    }
  };

  const isModalActive =
    consultationModalOpen ||
    auditModalOpen ||
    legalModalType !== null ||
    selectedArticle !== null ||
    authModalOpen;

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FC] text-[#202A3A]">
      {isDraftPreview && currentPage !== 'admin' && (
        <div className="bg-amber-500 text-slate-950 px-4 py-2 text-xs font-bold flex flex-wrap items-center justify-center gap-3 z-50">
          <span>CMS Draft Preview Active — Changes are visible only in this browser session until published.</span>
          <button
            type="button"
            onClick={() => navigateTo('admin')}
            className="px-3 py-1 rounded-lg bg-[#101B35] text-white hover:bg-[#356DFF] transition-colors cursor-pointer"
          >
            Return to Admin CMS
          </button>
          <button
            type="button"
            onClick={() => setCmsDraftPreview(null)}
            className="px-3 py-1 rounded-lg bg-white/90 text-slate-900 hover:bg-white transition-colors cursor-pointer"
          >
            Exit Preview
          </button>
        </div>
      )}

      {currentPage !== 'admin' && (
        <Navbar
          currentPage={currentPage}
          onNavigate={navigateTo}
          onOpenConsultation={() => handleOpenConsultation()}
          onOpenAudit={() => setAuditModalOpen(true)}
          onOpenAuth={handleOpenAuth}
        />
      )}

      <main className="flex-1">
        <Suspense fallback={<PageFallback />}>
          {renderCurrentPage()}
        </Suspense>
      </main>

      {currentPage !== 'admin' && (
        <Footer
          onNavigate={navigateTo}
          onOpenConsultation={() => handleOpenConsultation()}
          onOpenAudit={() => setAuditModalOpen(true)}
          onOpenLegal={(type) => setLegalModalType(type)}
        />
      )}

      {/* Lazy-Loaded Modals — Zero JS downloaded until opened */}
      {consultationModalOpen && (
        <Suspense fallback={null}>
          <ConsultationModal
            isOpen={consultationModalOpen}
            onClose={() => setConsultationModalOpen(false)}
            defaultService={defaultConsultationService}
          />
        </Suspense>
      )}

      {auditModalOpen && (
        <Suspense fallback={null}>
          <BusinessAuditModal
            isOpen={auditModalOpen}
            onClose={() => setAuditModalOpen(false)}
            onSwitchToConsultation={() => {
              setAuditModalOpen(false);
              handleOpenConsultation();
            }}
          />
        </Suspense>
      )}

      {legalModalType !== null && (
        <Suspense fallback={null}>
          <LegalModal
            isOpen={legalModalType !== null}
            type={legalModalType}
            onClose={() => setLegalModalType(null)}
          />
        </Suspense>
      )}

      {selectedArticle !== null && (
        <Suspense fallback={null}>
          <ArticleModal
            article={selectedArticle}
            onClose={() => setSelectedArticle(null)}
            onOpenConsultation={() => handleOpenConsultation()}
          />
        </Suspense>
      )}

      {authModalOpen && (
        <Suspense fallback={null}>
          <AuthModal
            isOpen={authModalOpen}
            initialMode={authModalMode}
            onClose={() => setAuthModalOpen(false)}
          />
        </Suspense>
      )}

      <PrivacyConsentBanner onOpenPrivacy={() => setLegalModalType('privacy')} />

      <BotpressChatbotLauncher />

      <FloatingWhatsAppButton
        currentPage={currentPage}
        hidden={currentPage === 'admin' || isModalActive || Boolean(liveEnquiryAlert)}
      />

      {timedPopupReady && !user && currentPage !== 'admin' && !currentPage.startsWith('legal-') && (
        <Suspense fallback={null}>
          <TimedAuthPopup
            currentRoute={currentPage}
            isModalOpen={isModalActive}
            onOpenAuth={handleOpenAuth}
          />
        </Suspense>
      )}

      {liveEnquiryAlert && user?.role === 'admin' && (() => {
        const savedPhones = getStaticNotificationConfig()?.phoneNumbers || [];
        const primaryPhone = savedPhones[0]?.number || DEFAULT_WHATSAPP_E164;
        const waHref = primaryPhone
          ? buildWhatsAppForwardUrl(
              primaryPhone,
              `New Telca Enquiry (${liveEnquiryAlert.referenceId}): ${liveEnquiryAlert.fullName} — ${liveEnquiryAlert.serviceRequired}${liveEnquiryAlert.phone ? ` | Client Phone: ${liveEnquiryAlert.phone}` : ''}`
            )
          : '';
        return (
          <div className="fixed bottom-4 right-4 z-[60] max-w-sm w-[calc(100vw-2rem)] bg-[#101B35] text-white rounded-2xl shadow-2xl border border-blue-400/30 p-4 space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-extrabold text-blue-300 uppercase tracking-wider">
                <BellRing className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>New Enquiry · {liveEnquiryAlert.referenceId}</span>
              </div>
              <button
                type="button"
                onClick={() => setLiveEnquiryAlert(null)}
                className="text-slate-400 hover:text-white p-0.5"
                aria-label="Dismiss alert"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-xs text-slate-100 leading-relaxed">
              <strong className="text-white">{liveEnquiryAlert.fullName}</strong> requested{' '}
              <strong className="text-blue-200">{liveEnquiryAlert.serviceRequired}</strong>
              {liveEnquiryAlert.phone ? ` (${liveEnquiryAlert.phone})` : ''}.
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  window.location.hash = `admin?tab=enquiries&open=${encodeURIComponent(liveEnquiryAlert.referenceId)}`;
                  setCurrentPage('admin');
                  setLiveEnquiryAlert(null);
                }}
                className="px-3 py-1.5 rounded-lg bg-[#356DFF] hover:bg-blue-500 text-white text-[11px] font-bold transition-colors"
              >
                Open Enquiry
              </button>
              {waHref && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold transition-colors"
                >
                  Send to Phone WhatsApp
                </a>
              )}
            </div>
          </div>
        );
      })()}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
