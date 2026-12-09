import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  CheckCircle2,
  TrendingUp,
  Sparkles,
  Share2,
  Mail,
  Cpu,
  ShieldCheck,
  LineChart,
  MessageCircle,
  Compass,
  Building2
} from 'lucide-react';
import { HomeSectionKey, PageId } from '../types';
import { servicesData } from '../data/servicesData';
import { AnimatedSection, StaggerContainer, StaggerItem } from '../components/AnimatedSection';
import { MEDIA_ASSETS, resolveResponsiveMedia } from '../utils/mediaAssets';
import { buildWhatsAppChatUrl } from '../utils/whatsapp';
import { useCmsContent } from '../utils/cmsContent';

const CoreSpecializationsSection = lazy(() =>
  import('../components/CoreSpecializationsSection').then((m) => ({ default: m.CoreSpecializationsSection }))
);
const IndustrySolutionsSection = lazy(() =>
  import('../components/IndustrySolutionsSection').then((m) => ({ default: m.IndustrySolutionsSection }))
);

const LazyBelowFoldBlock: React.FC<{
  anchorIds?: string[];
  minHeightClass?: string;
  children: React.ReactNode;
}> = ({ anchorIds = [], minHeightClass = 'min-h-[420px]', children }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldRender, setShouldRender] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const hash = window.location.hash;
    return anchorIds.some((id) => hash.includes(id));
  });

  useEffect(() => {
    if (shouldRender) return;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldRender(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: '550px 0px' }
    );
    observer.observe(node);

    // Also prefetch quietly on first user scroll/idle so fast scrolling feels instant
    const idleTimer = window.setTimeout(() => setShouldRender(true), 5000);
    return () => {
      observer.disconnect();
      window.clearTimeout(idleTimer);
    };
  }, [shouldRender]);

  return (
    <div ref={containerRef} className={shouldRender ? undefined : minHeightClass}>
      {shouldRender ? (
        <Suspense fallback={<div className={minHeightClass} aria-hidden="true" />}>{children}</Suspense>
      ) : null}
    </div>
  );
};

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: (defaultService?: string) => void;
  onOpenAudit?: () => void;
  onSelectCaseStudy: (caseStudyId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenConsultation,
  onOpenAudit
}) => {
  const { cms } = useCmsContent();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [showAllFaqs, setShowAllFaqs] = useState(false);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const handleCtaAction = (target?: PageId | 'consultation' | 'audit') => {
    if (!target || target === 'consultation') {
      onOpenConsultation();
      return;
    }
    if (target === 'audit') {
      if (onOpenAudit) onOpenAudit();
      else onOpenConsultation('Marketing Review');
      return;
    }
    onNavigate(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const serviceIconMap: Record<string, React.ReactNode> = {
    'paid-advertising': <TrendingUp className="w-5 h-5 text-[#356DFF]" />,
    'creative-production': <Sparkles className="w-5 h-5 text-[#795BFF]" />,
    'social-media': <Share2 className="w-5 h-5 text-[#356DFF]" />,
    'email-marketing': <Mail className="w-5 h-5 text-[#795BFF]" />,
    'ai-automation': <Cpu className="w-5 h-5 text-[#356DFF]" />
  };

  const servicesList = Object.values(servicesData);
  const hero = cms.homeHero;
  const whyMatters = cms.whyMarketingMatters;
  const whyChoose = cms.whyChooseTelca;
  const stagesSection = cms.whoWeWorkWith;
  const approach = cms.approach;
  const trustSection = cms.trustTransparency;
  const proofSection = cms.verifiedProof;
  const consultSection = cms.consultationOffer;
  const heroMedia = resolveResponsiveMedia(hero.heroImage, MEDIA_ASSETS.heroMarketingGrowth);

  const publishedProofItems = (proofSection.items || []).filter((item) => item.isPublished);
  const allFaqs = cms.faqs || [];
  const faqLimit = Math.max(1, Math.min(allFaqs.length || 4, cms.homepageFaqLimit || 4));
  const initialFaqs = allFaqs.slice(0, faqLimit);
  const extraFaqs = allFaqs.slice(faqLimit);

  const renderSection = (key: HomeSectionKey) => {
    switch (key) {
      case 'whyMarketingMatters':
        if (!whyMatters.enabled) return null;
        return (
          <section key={key} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="bg-white rounded-3xl border border-slate-200/80 p-7 sm:p-11 lg:p-14 shadow-sm space-y-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <div className="max-w-3xl space-y-2.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#356DFF]">
                    {whyMatters.eyebrow}
                  </div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#101B35] tracking-tight">
                    {whyMatters.title}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {whyMatters.subtitle}
                  </p>
                </div>
                {whyMatters.ctaLabel && (
                  <button
                    type="button"
                    onClick={() => handleCtaAction(whyMatters.ctaTarget)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#356DFF] hover:text-[#101B35] transition-colors shrink-0 cursor-pointer"
                  >
                    <span>{whyMatters.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {whyMatters.items.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`p-5 rounded-2xl bg-[#F6F8FC] border border-slate-200/80 space-y-2 ${
                      idx === 4 && whyMatters.items.length === 5 ? 'md:col-span-2 lg:col-span-1' : ''
                    }`}
                  >
                    <div className="text-xs font-extrabold text-[#356DFF]">
                      {item.code || String.fromCharCode(65 + idx)}.
                    </div>
                    <h3 className="text-base font-bold text-[#101B35]">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              {whyMatters.closingNote && (
                <div className="p-5 rounded-2xl bg-[#101B35] text-white text-xs sm:text-sm font-medium leading-relaxed">
                  &ldquo;{whyMatters.closingNote}&rdquo;
                </div>
              )}
            </AnimatedSection>
          </section>
        );

      case 'businessChallenges':
        return (
          <LazyBelowFoldBlock
            key={key}
            anchorIds={['core-specializations', 'industry-solutions-section']}
            minHeightClass="min-h-[900px]"
          >
            <div className="space-y-20 sm:space-y-24">
              <CoreSpecializationsSection onNavigate={onNavigate} />
              <IndustrySolutionsSection onOpenConsultation={onOpenConsultation} />
            </div>
          </LazyBelowFoldBlock>
        );

      case 'whyChooseTelca':
        if (!whyChoose.enabled) return null;
        return (
          <section key={key} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="bg-[#101B35] rounded-3xl p-8 sm:p-12 lg:p-14 text-white shadow-xl space-y-9">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="max-w-3xl space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-blue-300">
                    {whyChoose.eyebrow}
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                    {whyChoose.title}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {whyChoose.subtitle}
                  </p>
                </div>
                {whyChoose.ctaLabel && (
                  <button
                    type="button"
                    onClick={() => handleCtaAction(whyChoose.ctaTarget)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-300 hover:text-white transition-colors shrink-0 cursor-pointer"
                  >
                    <span>{whyChoose.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {whyChoose.items.map((item, idx) => (
                  <div
                    key={item.id}
                    className="h-full p-5 sm:p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors space-y-2.5"
                  >
                    <div className="text-xs font-bold text-blue-300">
                      {item.code || `0${idx + 1}`}
                    </div>
                    <h3 className="text-base font-bold text-white">{item.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>

              {whyChoose.closingNote && (
                <div className="pt-4 border-t border-white/10 text-xs sm:text-sm text-slate-300">
                  {whyChoose.closingNote}
                </div>
              )}
            </AnimatedSection>
          </section>
        );

      case 'servicesOverview':
        return (
          <section key={key} id="services-overview" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-28">
            <div className="space-y-10">
              <AnimatedSection className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-3 max-w-2xl">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#356DFF]">
                    Marketing Services
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-[#101B35] tracking-tight">
                    Practical Services Built Around Real Business Goals.
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    Choose a single focused area or combine services as your needs grow. You never need to buy every service at once.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('services');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-[#101B35] hover:bg-[#356DFF] px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Explore All 13 Services</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('pricing');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#101B35] hover:text-[#356DFF] bg-white border border-slate-200 px-3.5 py-2.5 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>View Pricing</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </AnimatedSection>

              <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {servicesList.map((service, idx) => (
                  <StaggerItem key={service.id} className={idx === 0 ? 'lg:col-span-2' : ''}>
                    <div className="h-full bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center">
                            {serviceIconMap[service.id]}
                          </div>
                          <span className="text-xs font-semibold text-slate-500">0{idx + 1}.</span>
                        </div>

                        <div>
                          <h3 className="text-lg sm:text-xl font-bold text-[#101B35] group-hover:text-[#356DFF] transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                            {service.shortDescription}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-slate-100">
                          <ul className="space-y-1.5 text-xs text-slate-700">
                            {service.whatIsIncluded.slice(0, 3).map((item, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-[#356DFF] shrink-0 mt-0.5" />
                                <span className="font-medium text-slate-800">{item.title}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => {
                            onNavigate(service.pageId);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className="inline-flex items-center gap-2 text-xs font-bold text-[#101B35] group-hover:text-[#356DFF] transition-colors cursor-pointer"
                        >
                          <span>Learn How This Works</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenConsultation(service.title)}
                          className="text-[11px] text-slate-500 hover:text-[#356DFF] font-semibold cursor-pointer"
                        >
                          Ask About This &rarr;
                        </button>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </section>
        );

      case 'whoWeWorkWith':
        if (!stagesSection.enabled) return null;
        return (
          <section key={key} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="max-w-2xl space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#356DFF]">
                    <Building2 className="w-4 h-4 shrink-0" />
                    <span>{stagesSection.eyebrow}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101B35] tracking-tight">
                    {stagesSection.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {stagesSection.subtitle}
                  </p>
                </div>
                {stagesSection.ctaLabel && (
                  <button
                    type="button"
                    onClick={() => handleCtaAction(stagesSection.ctaTarget)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#356DFF] hover:text-[#101B35] transition-colors shrink-0 cursor-pointer"
                  >
                    <span>{stagesSection.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {stagesSection.stages.map((stage) => (
                  <div
                    key={stage.id}
                    className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-2 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <h3 className="text-sm font-bold text-[#101B35]">{stage.title}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{stage.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </section>
        );

      case 'approachOverview':
        if (!approach.enabled) return null;
        return (
          <section key={key} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="bg-white rounded-3xl border border-slate-200/90 p-7 sm:p-11 shadow-sm space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="max-w-2xl space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#356DFF]">
                    <Compass className="w-4 h-4 shrink-0" />
                    <span>{approach.eyebrow}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101B35] tracking-tight">
                    {approach.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {approach.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('approach');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F6F8FC] hover:bg-blue-50 border border-slate-200 text-xs font-bold text-[#101B35] hover:text-[#356DFF] transition-colors shrink-0 cursor-pointer"
                >
                  <span>Explore Full 5-Step Process &amp; Comparison</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {approach.steps.map((step, idx) => (
                  <div
                    key={step.id}
                    className="p-5 rounded-2xl bg-[#F6F8FC] border border-slate-200/80 space-y-2 relative"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#356DFF]">
                      {step.stepLabel || `Step ${idx + 1}`}
                    </div>
                    <h3 className="text-base font-bold text-[#101B35]">{step.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{step.summary}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </section>
        );

      case 'trustTransparency':
        if (!trustSection.enabled) return null;
        return (
          <section key={key} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="max-w-3xl space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#356DFF]">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>{trustSection.eyebrow}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101B35] tracking-tight">
                    {trustSection.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {trustSection.subtitle}
                  </p>
                </div>
                {trustSection.ctaLabel && (
                  <button
                    type="button"
                    onClick={() => handleCtaAction(trustSection.ctaTarget)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#356DFF] hover:text-[#101B35] transition-colors shrink-0 cursor-pointer"
                  >
                    <span>{trustSection.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {trustSection.pillars.map((pillar) => (
                  <div
                    key={pillar.id}
                    className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-xs space-y-2"
                  >
                    <h3 className="text-base font-bold text-[#101B35]">{pillar.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </section>
        );

      case 'verifiedProof':
        if (!proofSection.enabled) return null;
        return (
          <section key={key} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-11 shadow-sm space-y-7">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="max-w-2xl space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#356DFF]">
                    {proofSection.eyebrow}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101B35] tracking-tight">
                    {proofSection.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {proofSection.subtitle}
                  </p>
                </div>
                {proofSection.ctaLabel && (
                  <button
                    type="button"
                    onClick={() => handleCtaAction(proofSection.ctaTarget)}
                    className="text-xs font-bold text-[#356DFF] hover:text-[#101B35] transition-colors shrink-0 cursor-pointer"
                  >
                    {proofSection.ctaLabel} &rarr;
                  </button>
                )}
              </div>

              {publishedProofItems.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {publishedProofItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-6 rounded-2xl bg-[#F6F8FC] border border-slate-200/80 space-y-3 flex flex-col justify-between"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#356DFF]">
                          <span>{item.type}</span>
                          {item.dateLabel && <span className="text-slate-500">{item.dateLabel}</span>}
                        </div>
                        <h3 className="text-sm font-bold text-[#101B35]">{item.title}</h3>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          &ldquo;{item.quoteOrSummary}&rdquo;
                        </p>
                      </div>
                      <div className="pt-3 border-t border-slate-200/70 text-xs font-semibold text-slate-800">
                        {item.attribution}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 sm:p-8 rounded-2xl bg-[#F6F8FC] border border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-2 max-w-2xl">
                    <h3 className="text-base sm:text-lg font-bold text-[#101B35]">
                      {proofSection.emptyStateTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {proofSection.emptyStateBody}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('work');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold transition-colors shrink-0 cursor-pointer"
                  >
                    <span>Explore Concept Frameworks</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </AnimatedSection>
          </section>
        );

      case 'consultationOffer':
        if (!consultSection.enabled) return null;
        return (
          <section key={key} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="bg-white rounded-3xl border border-blue-200/80 p-8 sm:p-11 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="text-xs font-bold uppercase tracking-wider text-[#356DFF]">
                  {consultSection.eyebrow}
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101B35] tracking-tight">
                  {consultSection.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {consultSection.subtitle}
                </p>
                <ul className="space-y-2.5 pt-1 text-xs sm:text-sm text-slate-700">
                  {consultSection.points.map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#356DFF] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="text-xs text-slate-500 font-medium pt-1">
                  {consultSection.reassuranceNote}
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#F6F8FC] rounded-2xl border border-slate-200/80 p-6 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Choose How You&apos;d Like to Begin
                </div>
                <button
                  type="button"
                  onClick={() => onOpenConsultation()}
                  className="w-full py-3.5 px-5 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs sm:text-sm font-bold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <span>{consultSection.ctaLabel || 'Book Free Consultation'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                {onOpenAudit && (
                  <button
                    type="button"
                    onClick={onOpenAudit}
                    className="w-full py-3 px-5 bg-white hover:bg-slate-50 border border-slate-200 text-[#101B35] text-xs font-bold rounded-xl transition-colors cursor-pointer"
                  >
                    Or Request a Free Marketing Review
                  </button>
                )}
                <a
                  href={buildWhatsAppChatUrl(
                    'Hello Telca Marketing Team, I would like to book a free consultation for my business.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-5 bg-[#25D366] hover:bg-[#1EBE5B] text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Message Us on WhatsApp</span>
                </a>
              </div>
            </AnimatedSection>
          </section>
        );

      case 'faqs':
        return (
          <section key={key} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="space-y-8">
              <div className="text-center space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#356DFF]">
                  Common Questions
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#101B35] tracking-tight">
                  Clear Answers Before You Decide.
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed max-w-xl mx-auto">
                  Straightforward answers on marketing budgets, ad spend, timelines, and working together.
                </p>
              </div>

              <div className="space-y-2.5">
                {initialFaqs.map((faq, index) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <div
                      key={faq.id || index}
                      className="bg-white rounded-xl border border-slate-200/90 overflow-hidden shadow-xs transition-colors"
                    >
                      <button
                        type="button"
                        onClick={() => toggleFaq(index)}
                        className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 focus:outline-none hover:bg-slate-50/70 transition-colors cursor-pointer"
                        aria-expanded={isOpen}
                      >
                        <span className="font-bold text-sm sm:text-[15px] text-[#101B35]">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#356DFF]' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div className="px-4 sm:px-5 pb-4 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}

                {extraFaqs.length > 0 && (
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setShowAllFaqs((prev) => !prev)}
                      aria-expanded={showAllFaqs}
                      className="w-full rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-5 py-3.5 text-xs sm:text-sm font-bold text-[#101B35] flex items-center justify-between gap-3 shadow-xs transition-colors cursor-pointer"
                    >
                      <span>
                        {showAllFaqs
                          ? 'Hide Additional Questions'
                          : `View All ${allFaqs.length} Common Marketing Questions (${extraFaqs.length} More)`}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#356DFF] shrink-0 transition-transform duration-200 ${
                          showAllFaqs ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {showAllFaqs && (
                      <div className="mt-2.5 space-y-2.5">
                        {extraFaqs.map((faq, offsetIdx) => {
                          const realIndex = offsetIdx + faqLimit;
                          const isOpen = openFaqIndex === realIndex;
                          return (
                            <div
                              key={faq.id || realIndex}
                              className="bg-white rounded-xl border border-slate-200/90 overflow-hidden shadow-xs transition-colors"
                            >
                              <button
                                type="button"
                                onClick={() => toggleFaq(realIndex)}
                                className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 focus:outline-none hover:bg-slate-50/70 transition-colors cursor-pointer"
                                aria-expanded={isOpen}
                              >
                                <span className="font-bold text-sm sm:text-[15px] text-[#101B35]">
                                  {faq.question}
                                </span>
                                <ChevronDown
                                  className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                                    isOpen ? 'rotate-180 text-[#356DFF]' : ''
                                  }`}
                                />
                              </button>

                              {isOpen && (
                                <div className="px-4 sm:px-5 pb-4 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                                  {faq.answer}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </AnimatedSection>
          </section>
        );

      case 'finalCta':
        return (
          <section key={key} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedSection className="bg-gradient-to-br from-[#101B35] via-[#101B35] to-[#1d2d54] rounded-3xl p-8 sm:p-12 lg:p-16 text-white shadow-2xl relative overflow-hidden">
              <div className="max-w-2xl space-y-6 relative z-10">
                <div className="text-xs font-bold uppercase tracking-wider text-blue-300">
                  Next Step
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                  Ready to Build Marketing You Can Understand and Trust?
                </h2>
                <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                  Let&apos;s discuss your business goals, see what makes sense for your stage, and plan clear next steps together.
                </p>

                <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onOpenConsultation()}
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 text-sm font-semibold text-white bg-[#356DFF] hover:bg-blue-600 rounded-xl transition-colors shadow-lg whitespace-nowrap cursor-pointer"
                  >
                    <span>Book a Free Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {onOpenAudit && (
                    <button
                      type="button"
                      onClick={onOpenAudit}
                      className="inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4 text-blue-300" />
                      <span>Request Free Audit</span>
                    </button>
                  )}

                  <a
                    href={buildWhatsAppChatUrl(
                      'Hello Telca Marketing Team, I would like to discuss marketing support for my business.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-semibold text-white bg-[#25D366] hover:bg-[#1EBE5B] rounded-xl transition-colors whitespace-nowrap shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </AnimatedSection>
          </section>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-20 sm:space-y-24 pb-24">
      {/* SECTION 1: HERO SECTION (Immediate full-opacity render for instant LCP/FCP) */}
      <section className="relative pt-10 sm:pt-16 lg:pt-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600">
                <span className="text-[#356DFF]">{hero.eyebrow}</span>
                <span aria-hidden="true" className="text-slate-400">·</span>
                <span>US · UK · UAE · Australia · International</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold text-[#101B35] tracking-tight leading-[1.1] text-balance">
                {hero.headline}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl text-balance">
                {hero.subheadline}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenConsultation()}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#101B35] hover:bg-[#356DFF] rounded-xl transition-all duration-200 shadow-md hover:shadow-lg whitespace-nowrap cursor-pointer"
                >
                  <span>{hero.primaryCtaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onNavigate('services');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>{hero.secondaryCtaLabel}</span>
                </button>

                {onOpenAudit && (
                  <button
                    type="button"
                    onClick={onOpenAudit}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#2356E8] bg-blue-50/70 hover:bg-blue-100/80 border border-blue-200 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Free Audit</span>
                  </button>
                )}
              </div>

              <div className="pt-4 border-t border-slate-200/70 text-xs text-slate-600 leading-relaxed">
                {hero.trustNote}
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200/80 shadow-xl bg-white aspect-[1080/603] sm:aspect-auto">
                <img
                  src={heroMedia.src}
                  srcSet={heroMedia.srcSet}
                  sizes="(max-width: 1023px) calc(100vw - 2rem), 42vw"
                  alt="Telca Marketing planning and performance review"
                  width={1080}
                  height={603}
                  fetchPriority="high"
                  loading="eager"
                  decoding="sync"
                  className="w-full h-80 sm:h-96 object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101B35]/90 via-[#101B35]/25 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-300 mb-1">
                    Structured Growth Approach
                  </div>
                  <div className="text-sm font-bold text-white mb-3">
                    Understand &rarr; Plan &rarr; Create &rarr; Launch &rarr; Improve
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/20 text-center">
                    <div className="p-2 rounded-lg bg-[#0B1328]/75 border border-white/10">
                      <div className="text-[11px] text-slate-200">Ownership</div>
                      <div className="text-xs font-bold text-white mt-0.5">100% Yours</div>
                    </div>
                    <div className="p-2 rounded-lg bg-[#0B1328]/75 border border-white/10">
                      <div className="text-[11px] text-slate-200">Reporting</div>
                      <div className="text-xs font-bold text-white mt-0.5">Plain English</div>
                    </div>
                    <div className="p-2 rounded-lg bg-[#0B1328]/75 border border-white/10">
                      <div className="text-[11px] text-slate-200">Fees</div>
                      <div className="text-xs font-bold text-white mt-0.5">Clear Upfront</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-3 absolute -bottom-5 -left-5 bg-white p-3.5 rounded-xl border border-slate-200 shadow-lg text-xs">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-[#356DFF]">
                  <LineChart className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-bold text-[#101B35]">Strategy Before Spending</div>
                  <div className="text-slate-600 text-[11px]">Clear direction before launch</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DYNAMIC CMS ORDERED SECTIONS */}
      {(cms.homeSectionOrder || []).map((sectionKey) => renderSection(sectionKey))}
    </div>
  );
};
