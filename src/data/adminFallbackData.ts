export interface CmsPageItem {
  id: string;
  title: string;
  slug: string;
  seoTitle: string;
  seoDescription: string;
  heroHeadline: string;
  heroSubheadline: string;
  isPublished: boolean;
  lastModified: string;
}

export interface LegalPolicyItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  effectiveDate: string;
  lastUpdated: string;
  version: string;
  isPublished: boolean;
  requiresLegalReview: boolean;
  content: string;
}

export interface StaticAuditEntry {
  id: string;
  action: string;
  adminEmail: string;
  details: string;
  timestamp: string;
}

export interface NotificationPhoneItem {
  id: string;
  number: string;
  label: string;
  smsEnabled: boolean;
  whatsappEnabled: boolean;
  addedAt: string;
}

export const OWNER_ADMIN_EMAIL_CONST = 'uzairofficials001@gmail.com';

export const DEFAULT_CMS_PAGES: CmsPageItem[] = [
  {
    id: 'page_home',
    title: 'Homepage',
    slug: 'home',
    seoTitle: 'Telca Marketing — Performance & Digital Growth Agency',
    seoDescription:
      'Turning marketing into measurable growth. We help international businesses attract the right audience, generate quality leads, and scale through paid ads and automation.',
    heroHeadline: 'Turning Marketing Into Measurable Growth.',
    heroSubheadline:
      'We help businesses attract the right audience, generate quality leads, increase sales and improve their marketing operations through strategic advertising, creative content and intelligent automation.',
    isPublished: true,
    lastModified: '2026-10-25T12:00:00Z'
  },
  {
    id: 'page_services',
    title: 'All Services Directory',
    slug: 'services',
    seoTitle: 'Full-Service Performance Marketing & Automation | Telca Marketing',
    seoDescription:
      'Explore all 13 performance marketing, creative production, SEO, web engineering, and AI workflow automation practice areas.',
    heroHeadline: 'Integrated Growth Systems Built to Compound.',
    heroSubheadline:
      'From Meta and Google performance buying to creative production, lifecycle email, and AI operations.',
    isPublished: true,
    lastModified: '2026-10-25T12:00:00Z'
  },
  {
    id: 'page_pricing',
    title: 'Pricing & Bundles',
    slug: 'pricing',
    seoTitle: 'Transparent Digital Marketing Packages & Bundles | Telca Marketing',
    seoDescription:
      'Explore clear tier pricing for Meta Ads, Google Ads, Creative Production, Social Media, Email, and Custom Growth Bundles with a 10% discount on 2+ services.',
    heroHeadline: 'The Right Marketing Support for Your Business.',
    heroSubheadline:
      'Choose the services you need, explore our ready-made growth bundles or build your own package. Professional marketing support with clear pricing and flexible options.',
    isPublished: true,
    lastModified: '2026-10-25T12:00:00Z'
  },
  {
    id: 'page_about',
    title: 'About Us',
    slug: 'about',
    seoTitle: 'About Telca Marketing — International Performance Growth Agency',
    seoDescription:
      'Your Business. Your Goals. Our Strategy. Discover our philosophy, strategic operating hubs, and performance methodology.',
    heroHeadline: 'Your Growth Is Our Focus.',
    heroSubheadline:
      'A premium performance marketing agency built to serve forward-thinking businesses across the US, UK, UAE, Australia, and global markets.',
    isPublished: true,
    lastModified: '2026-10-25T12:00:00Z'
  },
  {
    id: 'page_work',
    title: 'Our Work & Case Studies',
    slug: 'work',
    seoTitle: 'Performance Case Studies & Client Results | Telca Marketing',
    seoDescription:
      'Explore real performance frameworks, multi-channel advertising architectures, and creative iterations across consumer and B2B sectors.',
    heroHeadline: 'Measurable Work. Strategic Execution.',
    heroSubheadline:
      'Explore how our performance marketing, creative assets, and workflow automations drive tangible business outcomes for our international clients.',
    isPublished: true,
    lastModified: '2026-10-25T12:00:00Z'
  },
  {
    id: 'page_insights',
    title: 'Insights & Knowledge',
    slug: 'insights',
    seoTitle: 'Performance Marketing Insights & Strategy Guides | Telca Marketing',
    seoDescription:
      'Practical guides on paid media buying, ad creative testing, email lifecycle automation, and attribution hygiene.',
    heroHeadline: 'Strategic Perspectives on Performance & Growth.',
    heroSubheadline:
      'Practical analysis, operational frameworks, and marketing insights written by senior performance practitioners.',
    isPublished: true,
    lastModified: '2026-10-25T12:00:00Z'
  },
  {
    id: 'page_contact',
    title: 'Contact & Consultations',
    slug: 'contact',
    seoTitle: 'Contact Telca Marketing — Schedule an Inbound Strategy Call',
    seoDescription:
      'Start a conversation about your marketing goals. Response within one business day across our US, UK, UAE, and Australia desks.',
    heroHeadline: 'Let’s Discuss Your Growth Strategy.',
    heroSubheadline:
      'Schedule a discovery session with a senior marketing strategist or send an inquiry regarding our services and custom bundles.',
    isPublished: true,
    lastModified: '2026-10-25T12:00:00Z'
  }
];

export const DEFAULT_LEGAL_POLICIES: LegalPolicyItem[] = [
  {
    id: 'legal-privacy',
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    category: 'Data Privacy & Protection',
    effectiveDate: '2025-01-01',
    lastUpdated: '2026-10-15',
    version: '2.1',
    isPublished: true,
    requiresLegalReview: true,
    content:
      'At Telca Marketing ("we," "our," or "us"), we respect your privacy and are committed to protecting the personal information you share with us. This Privacy Policy explains our data collection, usage, and retention practices for clients, prospective partners, and website visitors across international jurisdictions including the United States, United Kingdom, European Union, United Arab Emirates, and Australia.\n\n### 1. Information We Collect\nWe collect information you provide directly through our contact forms, custom bundle calculator, consultation bookings, and user account portal.\n\n### 2. How We Use Your Information\nWe use your data solely for legitimate business communications, delivering advertising and growth consulting services, processing service agreements, and optimizing platform performance.\n\n### 3. Data Protection & International Transfers\nWe do not sell, rent, or trade your personal information. Data is stored on secure infrastructure with role-based access control.'
  },
  {
    id: 'legal-terms',
    slug: 'terms-and-conditions',
    title: 'Terms and Conditions',
    category: 'Commercial Agreements',
    effectiveDate: '2025-01-01',
    lastUpdated: '2026-10-15',
    version: '2.0',
    isPublished: true,
    requiresLegalReview: true,
    content:
      'These Terms and Conditions govern your access to and use of Telca Marketing\'s digital platform, consulting services, performance management scopes, and marketing automation systems.\n\n### 1. Scope of Services\nAll client engagements are formally governed by an executed Statement of Work (SOW) defining specific deliverables and timelines.\n\n### 2. Media Spend Ownership & Ad Accounts\nClient ad accounts (Meta, Google, LinkedIn, TikTok) remain 100% the property of the client.\n\n### 3. No Speculative Guarantees\nCommercial outcomes depend on market variables, pricing, and fulfillment. We do not provide unethical speculative sales guarantees.'
  },
  {
    id: 'legal-cookies',
    slug: 'cookie-policy',
    title: 'Cookie Policy',
    category: 'Web Tracking & Consent',
    effectiveDate: '2025-01-01',
    lastUpdated: '2026-10-15',
    version: '1.4',
    isPublished: true,
    requiresLegalReview: false,
    content:
      'This Cookie Policy explains how Telca Marketing uses essential, functional, and performance cookies on our website.\n\n### 1. Essential Cookies\nNecessary for core security, session token persistence, and authenticated navigation.\n\n### 2. First-Party Analytics Cookies\nWe utilize privacy-preserving, first-party aggregated analytics to evaluate popular service guides and improve site responsiveness.'
  },
  {
    id: 'legal-refund',
    slug: 'refund-and-cancellation',
    title: 'Refund and Cancellation Policy',
    category: 'Financial Policies',
    effectiveDate: '2025-01-01',
    lastUpdated: '2026-10-15',
    version: '1.2',
    isPublished: true,
    requiresLegalReview: true,
    content:
      'Monthly performance management retainers require 30 calendar days written notice prior to the upcoming billing cycle for cancellation. Custom automation setup projects are delivered under milestone approvals; completed development milestones are non-refundable.'
  },
  {
    id: 'legal-disclaimer',
    slug: 'disclaimer',
    title: 'Performance & Results Disclaimer',
    category: 'Agency Disclaimers',
    effectiveDate: '2025-01-01',
    lastUpdated: '2026-10-15',
    version: '1.1',
    isPublished: true,
    requiresLegalReview: true,
    content:
      'All case studies, performance metrics, and workflow diagrams presented on this website reflect either historical anonymized client outcomes or structured performance concepts. Past performance in digital marketing does not guarantee identical future results.'
  }
];

const PAGES_STORAGE_KEY = 'telca_static_pages_v1';
const LEGAL_STORAGE_KEY = 'telca_static_legal_v1';
const AUDIT_STORAGE_KEY = 'telca_static_audit_logs_v1';
const NOTIF_CONFIG_STORAGE_KEY = 'telca_static_notif_config_v1';
const STATIC_DEVICES_STORAGE_KEY = 'telca_static_push_devices_v1';

export function getStaticPages(): CmsPageItem[] {
  try {
    const raw = localStorage.getItem(PAGES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore storage read error
  }
  return [...DEFAULT_CMS_PAGES];
}

export function saveStaticPages(pages: CmsPageItem[]): void {
  try {
    localStorage.setItem(PAGES_STORAGE_KEY, JSON.stringify(pages));
  } catch {
    // ignore storage write error
  }
}

export function getStaticLegalPages(): LegalPolicyItem[] {
  try {
    const raw = localStorage.getItem(LEGAL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore
  }
  return [...DEFAULT_LEGAL_POLICIES];
}

export function saveStaticLegalPages(policies: LegalPolicyItem[]): void {
  try {
    localStorage.setItem(LEGAL_STORAGE_KEY, JSON.stringify(policies));
  } catch {
    // ignore
  }
}

export function getStaticAuditLogs(adminEmail = OWNER_ADMIN_EMAIL_CONST): StaticAuditEntry[] {
  try {
    const raw = localStorage.getItem(AUDIT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore
  }
  const initial: StaticAuditEntry[] = [
    {
      id: 'audit_init_owner',
      action: 'Cloud Owner Authenticated',
      adminEmail,
      details: `Verified owner session established for ${adminEmail}.`,
      timestamp: new Date().toISOString()
    },
    {
      id: 'audit_init_catalog',
      action: 'CMS & Legal Catalog Synced',
      adminEmail: 'system',
      details: 'Loaded 7 Website Pages, 5 Legal Policies, and 13 Agency Practice Areas.',
      timestamp: new Date(Date.now() - 120000).toISOString()
    }
  ];
  try {
    localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(initial));
  } catch {
    // ignore
  }
  return initial;
}

export function appendStaticAuditLog(
  action: string,
  adminEmail: string,
  details: string
): StaticAuditEntry[] {
  const current = getStaticAuditLogs(adminEmail);
  const entry: StaticAuditEntry = {
    id: `audit_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    action,
    adminEmail: adminEmail || OWNER_ADMIN_EMAIL_CONST,
    details,
    timestamp: new Date().toISOString()
  };
  const updated = [entry, ...current].slice(0, 200);
  try {
    localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore
  }
  return updated;
}

export function getDefaultNotificationConfig() {
  return {
    pushEnabled: true,
    emailBackupEnabled: true,
    smsEnabled: false,
    whatsappAlertEnabled: false,
    webhookEnabled: false,
    alertWebhookUrl: '',
    phoneNumbers: [] as NotificationPhoneItem[],
    categories: {
      consultation: true,
      business_audit: true,
      service_purchase: true,
      custom_package: true,
      contact: true
    },
    securityAlerts: true,
    notifyOnFailedLogin: true,
    notifyOnPasswordChange: true,
    notifyOnRecoveryChange: true,
    notifyOnNewEnquiry: true,
    recipientEmails: [OWNER_ADMIN_EMAIL_CONST]
  };
}

export function getStaticNotificationConfig() {
  const defaults = getDefaultNotificationConfig();
  try {
    const raw = localStorage.getItem(NOTIF_CONFIG_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        return {
          ...defaults,
          ...parsed,
          categories: { ...defaults.categories, ...(parsed.categories || {}) },
          phoneNumbers: Array.isArray(parsed.phoneNumbers) ? parsed.phoneNumbers : [],
          recipientEmails: Array.isArray(parsed.recipientEmails) && parsed.recipientEmails.length
            ? parsed.recipientEmails
            : [OWNER_ADMIN_EMAIL_CONST]
        };
      }
    }
  } catch {
    // ignore
  }
  return defaults;
}

export function saveStaticNotificationConfig(config: any): void {
  try {
    localStorage.setItem(NOTIF_CONFIG_STORAGE_KEY, JSON.stringify(config));
  } catch {
    // ignore
  }
}

export function getStaticDevices(): any[] {
  try {
    const raw = localStorage.getItem(STATIC_DEVICES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  return [];
}

export function saveStaticDevices(devices: any[]): void {
  try {
    localStorage.setItem(STATIC_DEVICES_STORAGE_KEY, JSON.stringify(devices));
  } catch {
    // ignore
  }
}
