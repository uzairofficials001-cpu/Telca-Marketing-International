import aboutAgencyStrategy640 from '../assets/optimized/images/about_agency_strategy_1793433704801-640.webp';
import aboutAgencyStrategy1080 from '../assets/optimized/images/about_agency_strategy_1793433704801-1080.webp';

import portfolioGrowthCaseStudy640 from '../assets/optimized/images/portfolio_growth_case_study_1793433686566-640.webp';
import portfolioGrowthCaseStudy1080 from '../assets/optimized/images/portfolio_growth_case_study_1793433686566-1080.webp';

import servicePerformanceAds640 from '../assets/optimized/images/service_performance_ads_1793368524817-640.webp';
import servicePerformanceAds1080 from '../assets/optimized/images/service_performance_ads_1793368524817-1080.webp';

import serviceCreativeProduction640 from '../assets/optimized/images/service_creative_production_1793368525972-640.webp';
import serviceCreativeProduction1080 from '../assets/optimized/images/service_creative_production_1793368525972-1080.webp';

import serviceSocialMedia640 from '../assets/optimized/images/service_social_media_1793433660938-640.webp';
import serviceSocialMedia1080 from '../assets/optimized/images/service_social_media_1793433660938-1080.webp';

import serviceEmailMarketing640 from '../assets/optimized/images/service_email_marketing_1793433673325-640.webp';
import serviceEmailMarketing1080 from '../assets/optimized/images/service_email_marketing_1793433673325-1080.webp';

import serviceAiAutomation640 from '../assets/optimized/images/service_ai_automation_1793368525649-640.webp';
import serviceAiAutomation1080 from '../assets/optimized/images/service_ai_automation_1793368525649-1080.webp';

import telcaLogoTransparent from '../assets/optimized/logos/telca_logo_transparent.webp';
import telcaLogoTrimmed from '../assets/optimized/logos/telca_logo_trimmed.webp';

export const MEDIA_ASSETS = {
  heroMarketingGrowth: '/images/hero-1080.webp',
  heroMarketingGrowthMobile: '/images/hero-480.webp',
  aboutAgencyStrategy: aboutAgencyStrategy1080,
  portfolioGrowthCaseStudy: portfolioGrowthCaseStudy1080,
  servicePerformanceAds: servicePerformanceAds1080,
  serviceCreativeProduction: serviceCreativeProduction1080,
  serviceSocialMedia: serviceSocialMedia1080,
  serviceEmailMarketing: serviceEmailMarketing1080,
  serviceAiAutomation: serviceAiAutomation1080,
  telcaLogoTransparent,
  telcaLogoTrimmed,
  telcaLogoFallback: telcaLogoTrimmed,
} as const;

export const SOCIAL_ICON_ASSETS = {
  whatsapp: '/assets/aistudio/download__2__d869ead5.png',
  linkedin: '/assets/aistudio/download__4__7835c4a2.png',
  instagram: '/assets/aistudio/download_6525f81d.jpg',
  facebook: '/assets/aistudio/download__1__fa11f91e.png',
  mascotWebp: '/assets/aistudio/telca-mascot-128.webp',
  mascotPng: '/assets/aistudio/Telca_Marketing_Robot_Mascot_192.png',
} as const;

const FILENAME_TO_BUNDLED_URL: Record<string, string> = {
  'hero_marketing_growth_1793368523521.jpg': '/images/hero-1080.webp',
  'about_agency_strategy_1793433704801.jpg': aboutAgencyStrategy1080,
  'portfolio_growth_case_study_1793433686566.jpg': portfolioGrowthCaseStudy1080,
  'service_performance_ads_1793368524817.jpg': servicePerformanceAds1080,
  'service_creative_production_1793368525972.jpg': serviceCreativeProduction1080,
  'service_social_media_1793433660938.jpg': serviceSocialMedia1080,
  'service_email_marketing_1793433673325.jpg': serviceEmailMarketing1080,
  'service_ai_automation_1793368525649.jpg': serviceAiAutomation1080,
  'telca_logo_transparent.png': telcaLogoTransparent,
  'telca_logo_trimmed.png': telcaLogoTrimmed,
  'telca_logo__fadbada3.png': telcaLogoTrimmed,
};

const FILENAME_TO_SRCSET: Record<string, string> = {
  'hero_marketing_growth_1793368523521.jpg': '/images/hero-480.webp 480w, /images/hero-640.webp 640w, /images/hero-1080.webp 1080w',
  'about_agency_strategy_1793433704801.jpg': `${aboutAgencyStrategy640} 640w, ${aboutAgencyStrategy1080} 1080w`,
  'portfolio_growth_case_study_1793433686566.jpg': `${portfolioGrowthCaseStudy640} 640w, ${portfolioGrowthCaseStudy1080} 1080w`,
  'service_performance_ads_1793368524817.jpg': `${servicePerformanceAds640} 640w, ${servicePerformanceAds1080} 1080w`,
  'service_creative_production_1793368525972.jpg': `${serviceCreativeProduction640} 640w, ${serviceCreativeProduction1080} 1080w`,
  'service_social_media_1793433660938.jpg': `${serviceSocialMedia640} 640w, ${serviceSocialMedia1080} 1080w`,
  'service_email_marketing_1793433673325.jpg': `${serviceEmailMarketing640} 640w, ${serviceEmailMarketing1080} 1080w`,
  'service_ai_automation_1793368525649.jpg': `${serviceAiAutomation640} 640w, ${serviceAiAutomation1080} 1080w`,
};

/**
 * Resolves any known local asset path (/images/..., /src/assets/images/..., /assets/aistudio/...)
 * to its optimized Vite-bundled WebP asset URL.
 */
export function resolveMediaUrl(url?: string, fallback: string = portfolioGrowthCaseStudy1080): string {
  if (!url || typeof url !== 'string') {
    return fallback;
  }

  const trimmed = url.trim();
  if (!trimmed) {
    return fallback;
  }

  if (
    trimmed.startsWith('data:') ||
    trimmed.startsWith('blob:') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://')
  ) {
    return trimmed;
  }

  const cleanPath = trimmed.split('?')[0].split('#')[0];
  const fileName = cleanPath.split('/').pop() || '';

  if (fileName && FILENAME_TO_BUNDLED_URL[fileName]) {
    return FILENAME_TO_BUNDLED_URL[fileName];
  }

  return trimmed;
}

/**
 * Resolves responsive srcSet alongside src so mobile browsers download smaller WebP variants.
 */
export function resolveResponsiveMedia(
  url?: string,
  fallback: string = portfolioGrowthCaseStudy1080
): { src: string; srcSet?: string } {
  const src = resolveMediaUrl(url, fallback);
  if (!url || typeof url !== 'string') {
    return { src };
  }
  const trimmed = url.trim();
  if (
    trimmed.startsWith('data:') ||
    trimmed.startsWith('blob:') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://')
  ) {
    return { src };
  }
  const cleanPath = trimmed.split('?')[0].split('#')[0];
  const fileName = cleanPath.split('/').pop() || '';
  const srcSet = fileName ? FILENAME_TO_SRCSET[fileName] : undefined;
  return { src, srcSet };
}
