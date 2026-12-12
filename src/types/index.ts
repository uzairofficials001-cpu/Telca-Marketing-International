export type PageId =
  | 'home'
  | 'services'
  | 'approach'
  | 'pricing'
  | 'service-paid-advertising'
  | 'service-creative-production'
  | 'service-social-media'
  | 'service-email-marketing'
  | 'service-ai-automation'
  | 'about'
  | 'work'
  | 'insights'
  | 'contact'
  | 'admin'
  | 'legal-privacy'
  | 'legal-terms'
  | 'legal-cookies'
  | 'legal-refund'
  | 'legal-disclaimer'
  | 'legal-custom';

export interface ServiceDetail {
  id: string;
  pageId: PageId;
  title: string;
  shortDescription: string;
  badge: string;
  heroHeadline: string;
  heroSubheadline: string;
  image: string;
  problemsSolved: {
    problem: string;
    explanation: string;
  }[];
  whatIsIncluded: {
    title: string;
    description: string;
    points: string[];
  }[];
  platformsAndTools: {
    name: string;
    category: string;
    description: string;
  }[];
  campaignObjectives?: string[];
  process: {
    step: string;
    title: string;
    description: string;
  }[];
  businessBenefits: {
    metricHighlight?: string;
    title: string;
    description: string;
  }[];
  portfolioPlaceholders: {
    title: string;
    label: string;
    industry: string;
    strategy: string;
    metrics: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface CaseStudy {
  id: string;
  title: string;
  clientPlaceholder: string;
  industry: string;
  category: 'Paid Advertising' | 'Graphic Design' | 'Video Editing' | 'Social Media' | 'Email Marketing' | 'AI Automation';
  challenge: string;
  strategy: string;
  servicesProvided: string[];
  measurableResult: string;
  summary: string;
  isConceptWork: boolean;
  image: string;
  keyOutputs: string[];
}

export interface InsightArticle {
  id: string;
  title: string;
  slug: string;
  category: 'Digital Marketing Basics' | 'Paid Advertising' | 'Social Media Marketing' | 'Creative & Content' | 'Email Marketing' | 'AI & Automation' | 'Business Growth';
  readTime: string;
  publishedDate: string;
  excerpt: string;
  content: string[];
  takeaways: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ConsultationFormState {
  fullName: string;
  businessEmail: string;
  companyName: string;
  phone: string;
  websiteUrl: string;
  country: string;
  serviceRequired: string;
  budget: string;
  message: string;
  challenges?: string;
  preferredDate?: string;
  additionalInfo?: string;
}

export interface BusinessAuditFormState {
  fullName: string;
  businessName: string;
  workEmail: string;
  phone: string;
  websiteUrl: string;
  country: string;
  industry: string;
  marketingChannels: string[];
  mainChallenge: string;
  servicesInterested: string[];
  additionalDetails?: string;
}

export type HomeSectionKey =
  | 'whyMarketingMatters'
  | 'businessChallenges'
  | 'whyChooseTelca'
  | 'servicesOverview'
  | 'whoWeWorkWith'
  | 'approachOverview'
  | 'trustTransparency'
  | 'verifiedProof'
  | 'consultationOffer'
  | 'faqs'
  | 'finalCta';

export interface CmsSectionHeader {
  enabled: boolean;
  eyebrow: string;
  title: string;
  subtitle: string;
  closingNote?: string;
  ctaLabel?: string;
  ctaTarget?: PageId | 'consultation' | 'audit';
  image?: string;
}

export interface CmsCardItem {
  id: string;
  code?: string;
  title: string;
  description: string;
}

export interface CmsApproachStep {
  id: string;
  stepLabel: string;
  title: string;
  summary: string;
  details: string;
}

export interface CmsComparisonRow {
  id: string;
  aspect: string;
  randomApproach: string;
  structuredApproach: string;
}

export interface CmsMarketingOptionItem {
  id: string;
  name: string;
  targetPageId: PageId;
  whatItIs: string;
  howItWorks: string;
  problemAddressed: string;
  whoBenefits: string;
  whatToUnderstandFirst: string;
}

export interface CmsFaqItem {
  id: string;
  category: 'General' | 'Pricing & Budgets' | 'Strategy & Channels' | 'Expectations';
  question: string;
  answer: string;
  showOnHome?: boolean;
}

export interface CmsVerifiedProofItem {
  id: string;
  type: 'Verified Client Review' | 'Verified Case Study' | 'Certification' | 'Team Profile' | 'Partnership';
  title: string;
  quoteOrSummary: string;
  attribution: string;
  dateLabel?: string;
  isPublished: boolean;
}

export interface SiteCmsContent {
  version: number;
  updatedAt: string;
  homeSectionOrder: HomeSectionKey[];
  homeHero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
    trustNote: string;
    heroImage: string;
  };
  whyMarketingMatters: CmsSectionHeader & {
    items: CmsCardItem[];
  };
  whyChooseTelca: CmsSectionHeader & {
    items: CmsCardItem[];
  };
  approach: CmsSectionHeader & {
    steps: CmsApproachStep[];
    comparisonTitle: string;
    comparisonSubtitle: string;
    comparisonRows: CmsComparisonRow[];
    comparisonClosing: string;
    reportingTitle: string;
    reportingPoints: string[];
  };
  strategyDifference: CmsSectionHeader & {
    factors: CmsCardItem[];
  };
  marketingOptionsGuide: CmsSectionHeader & {
    disclaimerNote: string;
    options: CmsMarketingOptionItem[];
  };
  whoWeWorkWith: CmsSectionHeader & {
    stages: CmsCardItem[];
  };
  trustTransparency: CmsSectionHeader & {
    pillars: CmsCardItem[];
  };
  whatToExpect: CmsSectionHeader & {
    points: CmsCardItem[];
    honestNote: string;
  };
  pricingClarity: {
    includedTitle: string;
    includedItems: string[];
    notIncludedTitle: string;
    notIncludedItems: string[];
    adSpendExplainerTitle: string;
    adSpendExplainerBody: string;
    managementFeeExplainer: string;
    adBudgetExplainer: string;
  };
  consultationOffer: CmsSectionHeader & {
    points: string[];
    reassuranceNote: string;
  };
  businessAuditOffer: CmsSectionHeader & {
    whatWeReview: string[];
    scopeLimitationsTitle: string;
    scopeLimitations: string[];
  };
  verifiedProof: CmsSectionHeader & {
    emptyStateTitle: string;
    emptyStateBody: string;
    items: CmsVerifiedProofItem[];
  };
  aboutContent: {
    heroHeadline: string;
    heroSubheadline: string;
    whoWeAreTitle: string;
    whoWeAreParagraphs: string[];
    missionStatement: string;
    philosophyTitle: string;
    philosophyBody: string;
  };
  resourcesContent: {
    headerEyebrow: string;
    headerTitle: string;
    headerSubtitle: string;
    comparisonTitle: string;
    comparisonSubtitle: string;
    metaAdsSummary: {
      bestFor: string;
      howItWorks: string;
      whenToChoose: string;
    };
    googleAdsSummary: {
      bestFor: string;
      howItWorks: string;
      whenToChoose: string;
    };
  };
  homepageFaqLimit: number;
  faqs: CmsFaqItem[];
}

