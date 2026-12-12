import { useState, useEffect } from 'react';
import { SiteCmsContent } from '../types';
import { DEFAULT_CMS_CONTENT } from '../data/cmsDefaultContent';
import { loadAdminSettingFromFirestore, syncAdminSettingToFirestore } from './enquiryBridge';
import { getStaticPages } from '../data/adminFallbackData';
import { hasExpressBackend } from './backendSupport';

const CMS_CACHE_KEY = 'telca_cms_content_cache_v1';
const CMS_DRAFT_PREVIEW_KEY = 'telca_cms_draft_preview_v1';
const CMS_UPDATED_EVENT = 'telca:cms-updated';

function deepMergeCms(incoming: Partial<SiteCmsContent> | null | undefined): SiteCmsContent {
  if (!incoming || typeof incoming !== 'object') {
    return DEFAULT_CMS_CONTENT;
  }

  return {
    ...DEFAULT_CMS_CONTENT,
    ...incoming,
    homeSectionOrder:
      Array.isArray(incoming.homeSectionOrder) && incoming.homeSectionOrder.length > 0
        ? incoming.homeSectionOrder
        : DEFAULT_CMS_CONTENT.homeSectionOrder,
    homeHero: {
      ...DEFAULT_CMS_CONTENT.homeHero,
      ...(incoming.homeHero || {}),
      heroImage:
        typeof incoming.homeHero?.heroImage === 'string' && incoming.homeHero.heroImage.trim()
          ? incoming.homeHero.heroImage
          : DEFAULT_CMS_CONTENT.homeHero.heroImage
    },
    whyMarketingMatters: {
      ...DEFAULT_CMS_CONTENT.whyMarketingMatters,
      ...(incoming.whyMarketingMatters || {}),
      items:
        Array.isArray(incoming.whyMarketingMatters?.items) && incoming.whyMarketingMatters.items.length > 0
          ? incoming.whyMarketingMatters.items
          : DEFAULT_CMS_CONTENT.whyMarketingMatters.items
    },
    whyChooseTelca: {
      ...DEFAULT_CMS_CONTENT.whyChooseTelca,
      ...(incoming.whyChooseTelca || {}),
      items:
        Array.isArray(incoming.whyChooseTelca?.items) && incoming.whyChooseTelca.items.length > 0
          ? incoming.whyChooseTelca.items
          : DEFAULT_CMS_CONTENT.whyChooseTelca.items
    },
    approach: {
      ...DEFAULT_CMS_CONTENT.approach,
      ...(incoming.approach || {}),
      steps:
        Array.isArray(incoming.approach?.steps) && incoming.approach.steps.length > 0
          ? incoming.approach.steps
          : DEFAULT_CMS_CONTENT.approach.steps,
      comparisonRows:
        Array.isArray(incoming.approach?.comparisonRows) && incoming.approach.comparisonRows.length > 0
          ? incoming.approach.comparisonRows
          : DEFAULT_CMS_CONTENT.approach.comparisonRows,
      reportingPoints:
        Array.isArray(incoming.approach?.reportingPoints) && incoming.approach.reportingPoints.length > 0
          ? incoming.approach.reportingPoints
          : DEFAULT_CMS_CONTENT.approach.reportingPoints
    },
    strategyDifference: {
      ...DEFAULT_CMS_CONTENT.strategyDifference,
      ...(incoming.strategyDifference || {}),
      factors:
        Array.isArray(incoming.strategyDifference?.factors) && incoming.strategyDifference.factors.length > 0
          ? incoming.strategyDifference.factors
          : DEFAULT_CMS_CONTENT.strategyDifference.factors
    },
    marketingOptionsGuide: {
      ...DEFAULT_CMS_CONTENT.marketingOptionsGuide,
      ...(incoming.marketingOptionsGuide || {}),
      options:
        Array.isArray(incoming.marketingOptionsGuide?.options) && incoming.marketingOptionsGuide.options.length > 0
          ? incoming.marketingOptionsGuide.options
          : DEFAULT_CMS_CONTENT.marketingOptionsGuide.options
    },
    whoWeWorkWith: {
      ...DEFAULT_CMS_CONTENT.whoWeWorkWith,
      ...(incoming.whoWeWorkWith || {}),
      stages:
        Array.isArray(incoming.whoWeWorkWith?.stages) && incoming.whoWeWorkWith.stages.length > 0
          ? incoming.whoWeWorkWith.stages
          : DEFAULT_CMS_CONTENT.whoWeWorkWith.stages
    },
    trustTransparency: {
      ...DEFAULT_CMS_CONTENT.trustTransparency,
      ...(incoming.trustTransparency || {}),
      pillars:
        Array.isArray(incoming.trustTransparency?.pillars) && incoming.trustTransparency.pillars.length > 0
          ? incoming.trustTransparency.pillars
          : DEFAULT_CMS_CONTENT.trustTransparency.pillars
    },
    whatToExpect: {
      ...DEFAULT_CMS_CONTENT.whatToExpect,
      ...(incoming.whatToExpect || {}),
      points:
        Array.isArray(incoming.whatToExpect?.points) && incoming.whatToExpect.points.length > 0
          ? incoming.whatToExpect.points
          : DEFAULT_CMS_CONTENT.whatToExpect.points
    },
    pricingClarity: {
      ...DEFAULT_CMS_CONTENT.pricingClarity,
      ...(incoming.pricingClarity || {}),
      includedItems:
        Array.isArray(incoming.pricingClarity?.includedItems) && incoming.pricingClarity.includedItems.length > 0
          ? incoming.pricingClarity.includedItems
          : DEFAULT_CMS_CONTENT.pricingClarity.includedItems,
      notIncludedItems:
        Array.isArray(incoming.pricingClarity?.notIncludedItems) && incoming.pricingClarity.notIncludedItems.length > 0
          ? incoming.pricingClarity.notIncludedItems
          : DEFAULT_CMS_CONTENT.pricingClarity.notIncludedItems
    },
    consultationOffer: {
      ...DEFAULT_CMS_CONTENT.consultationOffer,
      ...(incoming.consultationOffer || {}),
      points:
        Array.isArray(incoming.consultationOffer?.points) && incoming.consultationOffer.points.length > 0
          ? incoming.consultationOffer.points
          : DEFAULT_CMS_CONTENT.consultationOffer.points
    },
    businessAuditOffer: {
      ...DEFAULT_CMS_CONTENT.businessAuditOffer,
      ...(incoming.businessAuditOffer || {}),
      whatWeReview:
        Array.isArray(incoming.businessAuditOffer?.whatWeReview) && incoming.businessAuditOffer.whatWeReview.length > 0
          ? incoming.businessAuditOffer.whatWeReview
          : DEFAULT_CMS_CONTENT.businessAuditOffer.whatWeReview,
      scopeLimitations:
        Array.isArray(incoming.businessAuditOffer?.scopeLimitations) && incoming.businessAuditOffer.scopeLimitations.length > 0
          ? incoming.businessAuditOffer.scopeLimitations
          : DEFAULT_CMS_CONTENT.businessAuditOffer.scopeLimitations
    },
    verifiedProof: {
      ...DEFAULT_CMS_CONTENT.verifiedProof,
      ...(incoming.verifiedProof || {}),
      items: Array.isArray(incoming.verifiedProof?.items)
        ? incoming.verifiedProof.items
        : DEFAULT_CMS_CONTENT.verifiedProof.items
    },
    aboutContent: {
      ...DEFAULT_CMS_CONTENT.aboutContent,
      ...(incoming.aboutContent || {}),
      whoWeAreParagraphs:
        Array.isArray(incoming.aboutContent?.whoWeAreParagraphs) && incoming.aboutContent.whoWeAreParagraphs.length > 0
          ? incoming.aboutContent.whoWeAreParagraphs
          : DEFAULT_CMS_CONTENT.aboutContent.whoWeAreParagraphs
    },
    resourcesContent: {
      ...DEFAULT_CMS_CONTENT.resourcesContent,
      ...(incoming.resourcesContent || {}),
      metaAdsSummary: {
        ...DEFAULT_CMS_CONTENT.resourcesContent.metaAdsSummary,
        ...(incoming.resourcesContent?.metaAdsSummary || {})
      },
      googleAdsSummary: {
        ...DEFAULT_CMS_CONTENT.resourcesContent.googleAdsSummary,
        ...(incoming.resourcesContent?.googleAdsSummary || {})
      }
    },
    homepageFaqLimit:
      typeof incoming.homepageFaqLimit === 'number' && incoming.homepageFaqLimit >= 1
        ? incoming.homepageFaqLimit
        : DEFAULT_CMS_CONTENT.homepageFaqLimit,
    faqs:
      Array.isArray(incoming.faqs) && incoming.faqs.length > 0
        ? incoming.faqs
        : DEFAULT_CMS_CONTENT.faqs
  };
}

export function getCmsDraftPreview(): SiteCmsContent | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(CMS_DRAFT_PREVIEW_KEY);
    if (!raw) return null;
    return deepMergeCms(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function setCmsDraftPreview(draft: SiteCmsContent | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (!draft) {
      window.sessionStorage.removeItem(CMS_DRAFT_PREVIEW_KEY);
    } else {
      window.sessionStorage.setItem(CMS_DRAFT_PREVIEW_KEY, JSON.stringify(draft));
    }
    window.dispatchEvent(new CustomEvent(CMS_UPDATED_EVENT));
  } catch {
    // ignore storage errors
  }
}

export function getCachedCmsContent(): SiteCmsContent {
  const draft = getCmsDraftPreview();
  if (draft) return draft;
  if (typeof window === 'undefined') return DEFAULT_CMS_CONTENT;
  try {
    const raw = window.localStorage.getItem(CMS_CACHE_KEY);
    if (raw) {
      return deepMergeCms(JSON.parse(raw));
    }
  } catch {
    // ignore
  }
  return DEFAULT_CMS_CONTENT;
}

export function cacheCmsContent(content: SiteCmsContent): SiteCmsContent {
  const merged = deepMergeCms(content);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CMS_CACHE_KEY, JSON.stringify(merged));
    } catch {
      // ignore
    }
    window.dispatchEvent(new CustomEvent(CMS_UPDATED_EVENT, { detail: merged }));
  }
  return merged;
}

export async function fetchLiveCmsContent(): Promise<SiteCmsContent> {
  // 1. Express API when running full-stack server
  if (await hasExpressBackend()) {
    try {
      const res = await fetch('/api/cms-content');
      if (res.ok) {
        const ct = res.headers.get('content-type') || '';
        if (ct.includes('application/json')) {
          const json = await res.json();
          const raw = json?.cmsContent || json;
          if (raw && typeof raw === 'object' && raw.homeHero) {
            return cacheCmsContent(raw);
          }
        }
      }
    } catch {
      // fallback below
    }
  }

  // 2. Query Firestore admin_settings/pages strictly when a signed-in session exists
  // so public visitors never trigger permission-denied console errors or download Firebase unnecessarily.
  const hasAuthSession =
    typeof window !== 'undefined' && Boolean(window.localStorage.getItem('telca_auth_token'));
  if (hasAuthSession) {
    try {
      const pageSetting = await loadAdminSettingFromFirestore<{ items?: any[]; cmsContent?: SiteCmsContent }>('pages');
      if (pageSetting?.cmsContent) {
        return cacheCmsContent(pageSetting.cmsContent);
      }
    } catch {
      // fallback below
    }
  }

  return getCachedCmsContent();
}

export async function publishCmsContent(
  content: SiteCmsContent,
  options?: { token?: string | null; adminEmail?: string }
): Promise<{ savedBackend: boolean; savedCloud: boolean; content: SiteCmsContent }> {
  const prepared = deepMergeCms({
    ...content,
    updatedAt: new Date().toISOString()
  });

  // Clear preview draft since changes are now published
  setCmsDraftPreview(null);
  cacheCmsContent(prepared);

  let savedBackend = false;
  if (options?.token) {
    try {
      const res = await fetch('/api/admin/cms-content', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${options.token}`
        },
        body: JSON.stringify({ cmsContent: prepared })
      });
      if (res.ok) {
        savedBackend = true;
      }
    } catch {
      // backend optional on static host
    }
  }

  // Always sync to Firestore admin_settings/pages preserving existing pagesList
  let savedCloud = false;
  try {
    const existingCloud = await loadAdminSettingFromFirestore<{ items?: any[] }>('pages');
    const currentPages = existingCloud?.items || getStaticPages();
    savedCloud = await syncAdminSettingToFirestore('pages', options?.adminEmail || 'uzairofficials001@gmail.com', {
      items: currentPages,
      cmsContent: prepared
    });
  } catch {
    // fallback cached locally
  }

  return { savedBackend, savedCloud, content: prepared };
}

export function useCmsContent(): { cms: SiteCmsContent; isDraftPreview: boolean } {
  const [cms, setCms] = useState<SiteCmsContent>(() => getCachedCmsContent());
  const [isDraftPreview, setIsDraftPreview] = useState<boolean>(() => Boolean(getCmsDraftPreview()));

  useEffect(() => {
    let active = true;

    const refreshFromCacheOrPreview = () => {
      if (!active) return;
      const draft = getCmsDraftPreview();
      setIsDraftPreview(Boolean(draft));
      setCms(draft || getCachedCmsContent());
    };

    const timer = window.setTimeout(() => {
      if (!active) return;
      const runFetch = () => {
        if (!active) return;
        void fetchLiveCmsContent().then((fresh) => {
          if (!active) return;
          const draft = getCmsDraftPreview();
          setIsDraftPreview(Boolean(draft));
          setCms(draft || fresh);
        });
      };
      if ('requestIdleCallback' in window) {
        (window as any).requestIdleCallback(runFetch, { timeout: 2000 });
      } else {
        runFetch();
      }
    }, 1200);

    window.addEventListener(CMS_UPDATED_EVENT, refreshFromCacheOrPreview);
    return () => {
      active = false;
      window.clearTimeout(timer);
      window.removeEventListener(CMS_UPDATED_EVENT, refreshFromCacheOrPreview);
    };
  }, []);

  return { cms, isDraftPreview };
}
