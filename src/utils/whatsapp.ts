/**
 * Centralized WhatsApp Business Integration Utility for Telca Marketing
 * Official Telca WhatsApp Business Number: +92 337 4738403 (92-3374738403)
 */

export const DEFAULT_WHATSAPP_RAW = '92-3374738403';
export const DEFAULT_WHATSAPP_E164 = '+923374738403';
export const DEFAULT_WHATSAPP_DISPLAY = '+92 337 4738403';
export const DEFAULT_WHATSAPP_DIGITS = '923374738403';
export const DEFAULT_WHATSAPP_BASE_URL = `https://wa.me/${DEFAULT_WHATSAPP_DIGITS}`;

const WHATSAPP_CACHE_KEY = 'telca_whatsapp_number_v1';
let runtimeWhatsAppNumber: string = DEFAULT_WHATSAPP_E164;

export function extractWhatsAppDigits(phoneNumber?: string | null): string {
  const cleaned = String(phoneNumber || '').replace(/[^0-9]/g, '');
  if (cleaned.length >= 7) {
    return cleaned;
  }
  return DEFAULT_WHATSAPP_DIGITS;
}

export function normalizeWhatsAppE164(phoneNumber?: string | null): string {
  const digits = extractWhatsAppDigits(phoneNumber);
  return `+${digits}`;
}

export function formatWhatsAppDisplay(phoneNumber?: string | null): string {
  const digits = extractWhatsAppDigits(phoneNumber);
  if (digits === DEFAULT_WHATSAPP_DIGITS) {
    return DEFAULT_WHATSAPP_DISPLAY;
  }
  if (digits.startsWith('92') && digits.length === 12) {
    return `+92 ${digits.slice(2, 5)} ${digits.slice(5)}`;
  }
  return `+${digits}`;
}

export function getActiveWhatsAppNumber(): string {
  if (typeof window !== 'undefined') {
    try {
      const cached = localStorage.getItem(WHATSAPP_CACHE_KEY);
      if (cached && cached.replace(/[^0-9]/g, '').length >= 7) {
        runtimeWhatsAppNumber = normalizeWhatsAppE164(cached);
        return runtimeWhatsAppNumber;
      }
      const staticSettingsRaw = localStorage.getItem('telca_static_settings_v1');
      if (staticSettingsRaw) {
        const parsed = JSON.parse(staticSettingsRaw);
        if (parsed?.whatsappNumber && String(parsed.whatsappNumber).replace(/[^0-9]/g, '').length >= 7) {
          runtimeWhatsAppNumber = normalizeWhatsAppE164(parsed.whatsappNumber);
          return runtimeWhatsAppNumber;
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }
  return runtimeWhatsAppNumber || DEFAULT_WHATSAPP_E164;
}

export function setActiveWhatsAppNumber(phoneNumber?: string | null): string {
  const normalized = normalizeWhatsAppE164(phoneNumber || DEFAULT_WHATSAPP_E164);
  runtimeWhatsAppNumber = normalized;
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(WHATSAPP_CACHE_KEY, normalized);
      window.dispatchEvent(new CustomEvent('telca:whatsapp-updated', { detail: { number: normalized } }));
    } catch {
      // Ignore storage errors
    }
  }
  return normalized;
}

import { hasExpressBackend } from './backendSupport';

let whatsappSyncPromise: Promise<string> | null = null;

export async function syncWhatsAppConfigFromServer(): Promise<string> {
  if (typeof window === 'undefined') return DEFAULT_WHATSAPP_E164;
  if (whatsappSyncPromise) return whatsappSyncPromise;

  whatsappSyncPromise = (async () => {
    if (!(await hasExpressBackend())) {
      return getActiveWhatsAppNumber();
    }
    try {
      const res = await fetch('/api/whatsapp/config');
      const ct = res.headers.get('content-type') || '';
      if (res.ok && ct.includes('application/json')) {
        const data = await res.json();
        if (data?.e164 || data?.number) {
          return setActiveWhatsAppNumber(data.e164 || data.number);
        }
      }
    } catch {
      // Fallback cleanly to active/default number
    }
    return getActiveWhatsAppNumber();
  })();

  return whatsappSyncPromise;
}

export function buildWhatsAppChatUrl(message?: string, customNumber?: string | null): string {
  const targetDigits = customNumber
    ? extractWhatsAppDigits(customNumber)
    : extractWhatsAppDigits(getActiveWhatsAppNumber());
  const baseUrl = `https://wa.me/${targetDigits}`;
  if (!message || !message.trim()) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(message.trim())}`;
}

export function buildWhatsAppEnquiryMessage(params: {
  referenceId?: string;
  fullName?: string;
  companyName?: string;
  serviceRequired?: string;
  selectedPlan?: string;
  planPrice?: string;
  budget?: string;
  type?: string;
}): string {
  const lines: string[] = [
    'Hello Telca Marketing Team,'
  ];

  if (params.referenceId) {
    lines.push(`I just submitted an enquiry (Ref: ${params.referenceId}).`);
  } else {
    lines.push('I would like to discuss marketing growth for my business.');
  }

  if (params.fullName || params.companyName) {
    lines.push(`Name: ${params.fullName || 'Client'}${params.companyName ? ` (${params.companyName})` : ''}`);
  }
  if (params.serviceRequired) {
    lines.push(`Service: ${params.serviceRequired}${params.selectedPlan ? ` — ${params.selectedPlan}` : ''}`);
  }
  if (params.planPrice) {
    lines.push(`Plan Rate: ${params.planPrice}`);
  } else if (params.budget) {
    lines.push(`Budget: ${params.budget}`);
  }

  lines.push('Looking forward to speaking with a senior strategist.');
  return lines.join('\n');
}

export function buildWhatsAppBundleMessage(params: {
  referenceId?: string;
  selectedServices: Array<{ name: string; tier: string; price?: number | null; isOneTime?: boolean }>;
  finalMonthlyTotal?: number;
  oneTimeTotal?: number;
  discountPercentage?: number;
}): string {
  const serviceSummary = params.selectedServices
    .map((s) => `- ${s.name} (${s.tier}${s.price != null ? `: $${s.price}${s.isOneTime ? ' one-time' : '/mo'}` : ''})`)
    .join('\n');

  const lines = [
    'Hello Telca Marketing Team,',
    params.referenceId
      ? `I submitted a Custom Bundle Inquiry (Ref: ${params.referenceId}).`
      : 'I configured a Custom Marketing Bundle on your pricing calculator and would like to discuss it:',
    serviceSummary
  ];

  if (params.finalMonthlyTotal && params.finalMonthlyTotal > 0) {
    lines.push(
      `Estimated Monthly Total: $${params.finalMonthlyTotal}/mo${
        params.discountPercentage ? ` (${params.discountPercentage}% bundle discount applied)` : ''
      }`
    );
  }
  if (params.oneTimeTotal && params.oneTimeTotal > 0) {
    lines.push(`One-Time Automation Setup: $${params.oneTimeTotal}`);
  }

  return lines.filter(Boolean).join('\n');
}
