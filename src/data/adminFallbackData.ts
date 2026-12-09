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

export const DEFAULT_PRIMARY_WHATSAPP_PHONE: NotificationPhoneItem = {
  id: 'phone_primary_wa',
  number: '+923374738403',
  label: 'Telca Official WhatsApp Desk',
  smsEnabled: false,
  whatsappEnabled: true,
  addedAt: '2026-01-01T00:00:00Z'
};

export function getDefaultNotificationConfig() {
  return {
    pushEnabled: true,
    emailBackupEnabled: true,
    smsEnabled: false,
    whatsappAlertEnabled: true,
    webhookEnabled: false,
    alertWebhookUrl: '',
    phoneNumbers: [DEFAULT_PRIMARY_WHATSAPP_PHONE] as NotificationPhoneItem[],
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
        const parsedPhones = Array.isArray(parsed.phoneNumbers) && parsed.phoneNumbers.length > 0
          ? parsed.phoneNumbers
          : [DEFAULT_PRIMARY_WHATSAPP_PHONE];
        return {
          ...defaults,
          ...parsed,
          categories: { ...defaults.categories, ...(parsed.categories || {}) },
          phoneNumbers: parsedPhones,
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

export const DEFAULT_BUSINESS_EMAILS = [
  {
    id: 'bmail_1',
    email: 'inquiries@telcamarketing.com',
    displayName: 'General Inquiries Desk',
    category: 'General Business Inquiries',
    description: 'Primary public email for general questions, company announcements, and agency info.',
    isDefault: true,
    status: 'active',
    verificationStatus: 'verified',
    forwardingTo: OWNER_ADMIN_EMAIL_CONST,
    createdAt: '2025-01-01T00:00:00Z'
  },
  {
    id: 'bmail_2',
    email: 'sales@telcamarketing.com',
    displayName: 'Sales & New Business',
    category: 'Sales & New Clients',
    description: 'Direct inbox for Custom Bundle quotes, proposal discussions, and corporate retainers.',
    isDefault: false,
    status: 'active',
    verificationStatus: 'verified',
    forwardingTo: OWNER_ADMIN_EMAIL_CONST,
    createdAt: '2025-01-01T00:00:00Z'
  },
  {
    id: 'bmail_3',
    email: 'consultations@telcamarketing.com',
    displayName: 'Growth Strategy Consultations',
    category: 'Free Consultation Requests',
    description: 'Dedicated routing desk for free strategy consultation and campaign audit bookings.',
    isDefault: false,
    status: 'active',
    verificationStatus: 'verified',
    forwardingTo: OWNER_ADMIN_EMAIL_CONST,
    createdAt: '2025-01-01T00:00:00Z'
  },
  {
    id: 'bmail_4',
    email: 'support@telcamarketing.com',
    displayName: 'Client Success & Support',
    category: 'Customer Support',
    description: 'Ongoing technical and campaign support for active retainer clients.',
    isDefault: false,
    status: 'active',
    verificationStatus: 'verified',
    createdAt: '2025-01-01T00:00:00Z'
  },
  {
    id: 'bmail_5',
    email: 'billing@telcamarketing.com',
    displayName: 'Accounts & Billing Desk',
    category: 'Billing & Payments',
    description: 'Invoicing, payment processing, wire transfer inquiries, and VAT reconciliation.',
    isDefault: false,
    status: 'active',
    verificationStatus: 'verified',
    createdAt: '2025-01-01T00:00:00Z'
  },
  {
    id: 'bmail_6',
    email: 'partnerships@telcamarketing.com',
    displayName: 'Strategic Partnerships & Alliances',
    category: 'Partnerships',
    description: 'Agency joint ventures, ad platform vendor reps, and affiliate inquiries.',
    isDefault: false,
    status: 'active',
    verificationStatus: 'verified',
    createdAt: '2025-01-01T00:00:00Z'
  },
  {
    id: 'bmail_7',
    email: 'careers@telcamarketing.com',
    displayName: 'Talent & Recruitment',
    category: 'Careers & Recruitment',
    description: 'Applications for senior performance media buyers, copywriters, and automation engineers.',
    isDefault: false,
    status: 'active',
    verificationStatus: 'verified',
    createdAt: '2025-01-01T00:00:00Z'
  },
  {
    id: 'bmail_8',
    email: 'privacy@telcamarketing.com',
    displayName: 'Data Privacy & GDPR Officer',
    category: 'Privacy & Data Requests',
    description: 'Subject access requests, GDPR/CCPA data export, and privacy policy compliance.',
    isDefault: false,
    status: 'active',
    verificationStatus: 'verified',
    createdAt: '2025-01-01T00:00:00Z'
  },
  {
    id: 'bmail_9',
    email: 'legal@telcamarketing.com',
    displayName: 'Legal & Contracts Desk',
    category: 'Legal Inquiries',
    description: 'Client Master Service Agreements (MSAs), NDAs, and corporate governance.',
    isDefault: false,
    status: 'active',
    verificationStatus: 'verified',
    createdAt: '2025-01-01T00:00:00Z'
  },
  {
    id: 'bmail_10',
    email: 'tech@telcamarketing.com',
    displayName: 'Technical Infrastructure & Integrations',
    category: 'Technical Support',
    description: 'API tracking, Conversions API (CAPI), CRM webhooks, and automation pipelines.',
    isDefault: false,
    status: 'active',
    verificationStatus: 'verified',
    createdAt: '2025-01-01T00:00:00Z'
  }
];

export const DEFAULT_MEDIA_LIBRARY = [
  {
    id: 'media_1',
    name: 'Paid Advertising Command Center',
    url: '/images/service_performance_ads_1793368524817.jpg',
    category: 'service',
    altText: 'Telca Marketing paid media performance analytics dashboard',
    dimensions: '1920x1080',
    fileSize: '410 KB',
    usedIn: ['service-paid-advertising', 'pricing'],
    uploadedAt: '2026-10-25T12:00:00Z'
  },
  {
    id: 'media_2',
    name: 'Creative & Content Production Studio',
    url: '/images/service_creative_production_1793368525972.jpg',
    category: 'service',
    altText: 'Video editing, motion graphics, and graphic design workspace',
    dimensions: '1920x1080',
    fileSize: '385 KB',
    usedIn: ['service-creative-production', 'work'],
    uploadedAt: '2026-10-25T12:00:00Z'
  },
  {
    id: 'media_3',
    name: 'Social Media Management Workspace',
    url: '/images/service_social_media_1793433660938.jpg',
    category: 'service',
    altText: 'Multi-channel social editorial calendar and management dashboard',
    dimensions: '1920x1080',
    fileSize: '440 KB',
    usedIn: ['service-social-media', 'work'],
    uploadedAt: '2026-10-31T01:00:00Z'
  },
  {
    id: 'media_4',
    name: 'Email Marketing & Retention Canvas',
    url: '/images/service_email_marketing_1793433673325.jpg',
    category: 'service',
    altText: 'Automated email sequence workflow builder and deliverability analytics',
    dimensions: '1920x1080',
    fileSize: '425 KB',
    usedIn: ['service-email-marketing', 'work'],
    uploadedAt: '2026-10-31T01:01:00Z'
  },
  {
    id: 'media_5',
    name: 'AI & Business Automation Pipeline',
    url: '/images/service_ai_automation_1793368525649.jpg',
    category: 'service',
    altText: 'Connected business workflow orchestration and CRM synchronization',
    dimensions: '1920x1080',
    fileSize: '495 KB',
    usedIn: ['service-ai-automation', 'work'],
    uploadedAt: '2026-10-25T12:00:00Z'
  },
  {
    id: 'media_6',
    name: 'Agency Global Growth Architecture',
    url: '/images/hero_marketing_growth_1793368523521.jpg',
    category: 'hero',
    altText: 'Telca Marketing international performance and growth architecture board',
    dimensions: '1920x1080',
    fileSize: '512 KB',
    usedIn: ['home'],
    uploadedAt: '2026-10-25T12:00:00Z'
  },
  {
    id: 'media_7',
    name: 'Executive Case Study Dashboard',
    url: '/images/portfolio_growth_case_study_1793433686566.jpg',
    category: 'case_study',
    altText: 'Multi-channel conversion funnel analytics and attribution modeling',
    dimensions: '1920x1080',
    fileSize: '460 KB',
    usedIn: ['work'],
    uploadedAt: '2026-10-31T01:01:30Z'
  },
  {
    id: 'media_8',
    name: 'Senior Marketing Architects Collaboration',
    url: '/images/about_agency_strategy_1793433704801.jpg',
    category: 'general',
    altText: 'Telca Marketing senior strategists collaborating on global roadmaps',
    dimensions: '1920x1080',
    fileSize: '475 KB',
    usedIn: ['about'],
    uploadedAt: '2026-10-31T01:02:00Z'
  }
];

export const DEFAULT_SEO_META_TAGS = DEFAULT_CMS_PAGES.map((pg, idx) => ({
  id: `seo_${pg.slug}_${idx + 1}`,
  pageName: pg.title,
  routeSlug: pg.slug === 'home' ? '/' : `/#${pg.slug}`,
  metaTitle: pg.seoTitle,
  metaDescription: pg.seoDescription,
  keywords:
    pg.slug === 'home'
      ? 'performance marketing agency, paid ads, creative production, AI automation, Telca Marketing'
      : `telca marketing, ${pg.title.toLowerCase()}, digital growth`,
  ogTitle: pg.seoTitle,
  ogDescription: pg.seoDescription,
  ogImage: '/images/hero_marketing_growth_1793368523521.jpg',
  canonicalUrl: pg.slug === 'home' ? 'https://telcamarketing.com/' : `https://telcamarketing.com/#${pg.slug}`,
  robots: 'index, follow',
  structuredDataType: pg.slug === 'home' ? 'ProfessionalService' : 'WebPage',
  isActive: true,
  updatedAt: '2026-10-25T12:00:00Z'
}));

export const DEFAULT_SOCIAL_CHANNELS = [
  {
    id: 'soc_whatsapp',
    platform: 'whatsapp',
    name: 'WhatsApp',
    url: 'https://wa.me/923374738403',
    handle: '+92 337 4738403',
    isActive: true,
    order: 1,
    clickCount: 164,
    updatedAt: '2026-10-25T12:00:00Z'
  },
  {
    id: 'soc_linkedin',
    platform: 'linkedin',
    name: 'LinkedIn',
    url: 'https://linkedin.com/company/telcamarketing',
    handle: '@telcamarketing',
    isActive: true,
    order: 2,
    clickCount: 142,
    updatedAt: '2026-10-25T12:00:00Z'
  },
  {
    id: 'soc_instagram',
    platform: 'instagram',
    name: 'Instagram',
    url: 'https://instagram.com/telcamarketing',
    handle: '@telcamarketing',
    isActive: true,
    order: 3,
    clickCount: 215,
    updatedAt: '2026-10-25T12:00:00Z'
  },
  {
    id: 'soc_facebook',
    platform: 'facebook',
    name: 'Facebook',
    url: 'https://facebook.com/telcamarketing',
    handle: '@telcamarketing',
    isActive: true,
    order: 4,
    clickCount: 86,
    updatedAt: '2026-10-25T12:00:00Z'
  },
  {
    id: 'soc_youtube',
    platform: 'youtube',
    name: 'YouTube',
    url: 'https://youtube.com/@telcamarketing',
    handle: '@telcamarketing',
    isActive: false,
    order: 5,
    clickCount: 64,
    updatedAt: '2026-10-25T12:00:00Z'
  },
  {
    id: 'soc_tiktok',
    platform: 'tiktok',
    name: 'TikTok',
    url: 'https://tiktok.com/@telcamarketing',
    handle: '@telcamarketing',
    isActive: false,
    order: 6,
    clickCount: 178,
    updatedAt: '2026-10-25T12:00:00Z'
  },
  {
    id: 'soc_x',
    platform: 'x',
    name: 'X (Twitter)',
    url: 'https://x.com/telcamarketing',
    handle: '@telcamarketing',
    isActive: false,
    order: 7,
    clickCount: 98,
    updatedAt: '2026-10-25T12:00:00Z'
  }
];

export const DEFAULT_SOCIAL_INTEGRATIONS = [
  {
    platformId: 'facebook',
    platformName: 'Facebook',
    publicProfileUrl: 'https://facebook.com/telcamarketing',
    isConnected: false,
    connectionStatus: 'requires_credentials',
    scopes: ['pages_show_list', 'pages_read_engagement', 'ads_management'],
    statusMessage: 'Configure Facebook App ID & App Secret on backend or save your public profile URL.'
  },
  {
    platformId: 'instagram',
    platformName: 'Instagram',
    publicProfileUrl: 'https://instagram.com/telcamarketing',
    isConnected: false,
    connectionStatus: 'requires_credentials',
    scopes: ['instagram_basic', 'instagram_manage_insights'],
    statusMessage: 'Connect via Meta Business Suite app with Instagram Graph API permissions.'
  },
  {
    platformId: 'linkedin',
    platformName: 'LinkedIn',
    publicProfileUrl: 'https://linkedin.com/company/telca-marketing',
    isConnected: false,
    connectionStatus: 'requires_credentials',
    scopes: ['r_organization_social', 'rw_organization_admin', 'r_ads'],
    statusMessage: 'Requires LinkedIn Developer App with Community Management API product enabled.'
  },
  {
    platformId: 'youtube',
    platformName: 'YouTube',
    publicProfileUrl: 'https://youtube.com/@telcamarketing',
    isConnected: false,
    connectionStatus: 'requires_credentials',
    scopes: ['youtube.readonly', 'yt-analytics.readonly'],
    statusMessage: 'Requires Google Cloud Console OAuth 2.0 Client credentials with YouTube Data API v3.'
  },
  {
    platformId: 'tiktok',
    platformName: 'TikTok',
    publicProfileUrl: 'https://tiktok.com/@telcamarketing',
    isConnected: false,
    connectionStatus: 'requires_credentials',
    scopes: ['user.info.basic', 'video.list'],
    statusMessage: 'Requires TikTok for Developers App approval and Client Key.'
  },
  {
    platformId: 'x',
    platformName: 'X (Twitter)',
    publicProfileUrl: 'https://x.com/telcamarketing',
    isConnected: false,
    connectionStatus: 'requires_credentials',
    scopes: ['tweet.read', 'users.read', 'offline.access'],
    statusMessage: 'Requires X Developer Portal App with OAuth 2.0 User Context authorization.'
  },
  {
    platformId: 'pinterest',
    platformName: 'Pinterest',
    publicProfileUrl: 'https://pinterest.com/telcamarketing',
    isConnected: false,
    connectionStatus: 'requires_credentials',
    scopes: ['boards:read', 'pins:read', 'user_accounts:read'],
    statusMessage: 'Requires Pinterest Business App credentials and Access Token.'
  }
];

export const DEFAULT_TEAM_MEMBERS = [
  {
    id: 'tm_1',
    fullName: 'Agency Owner & Super Admin',
    email: OWNER_ADMIN_EMAIL_CONST,
    role: 'owner',
    status: 'active',
    invitedAt: '2025-01-01T00:00:00Z',
    lastActive: new Date().toISOString()
  }
];

export const DEFAULT_SITE_SETTINGS = {
  agencyName: 'Telca Marketing',
  tagline: 'Turning Marketing Into Measurable Growth.',
  mission:
    'We help businesses attract the right audience, generate quality leads, increase sales and improve marketing operations through strategic advertising, creative content and intelligent automation.',
  contactEmail: 'inquiries@telcamarketing.com',
  phone: '+92 337 4738403',
  whatsappNumber: '+92 337 4738403',
  whatsappEnabled: true,
  address: 'International Growth Desks: New York · London · Dubai · Sydney',
  announcementBanner: {
    enabled: true,
    text: 'Now accepting Q4 performance audits for US, UK & UAE enterprises.',
    linkText: 'Explore Growth Bundles',
    linkUrl: '#pricing'
  },
  maintenanceMode: false
};

export function getStaticStoreValue<T>(storageKey: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(`telca_static_${storageKey}_v1`);
    if (raw) {
      return JSON.parse(raw) as T;
    }
  } catch {
    // ignore storage read error
  }
  return fallback;
}

export function saveStaticStoreValue<T>(storageKey: string, value: T): void {
  try {
    localStorage.setItem(`telca_static_${storageKey}_v1`, JSON.stringify(value));
  } catch {
    // ignore storage write error
  }
}

