import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Layers,
  SlidersHorizontal,
  Sparkles
} from 'lucide-react';
import { PageId } from '../types';
import { servicesData } from '../data/servicesData';
import { AllServicesDirectorySection } from '../components/AllServicesDirectorySection';
import { AnimatedSection } from '../components/AnimatedSection';
import { MEDIA_ASSETS, resolveResponsiveMedia } from '../utils/mediaAssets';
import { useCmsContent } from '../utils/cmsContent';

interface AllServicesPageProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: (serviceName?: string) => void;
  onOpenAudit?: () => void;
}

export const AllServicesPage: React.FC<AllServicesPageProps> = ({
  onNavigate,
  onOpenConsultation,
  onOpenAudit
}) => {
  const { cms } = useCmsContent();
  const shouldReduceMotion = useReducedMotion();
  const practiceAreas = Object.values(servicesData);
  const optionsGuide = cms.marketingOptionsGuide;
  const strategyDiff = cms.strategyDifference;
  const auditOffer = cms.businessAuditOffer;
  const [selectedGuideId, setSelectedGuideId] = useState<string>(
    optionsGuide.options[0]?.id || 'opt_paid_ads'
  );

  const activeGuide =
    optionsGuide.options.find((opt) => opt.id === selectedGuideId) || optionsGuide.options[0];

  return (
    <div className="space-y-20 sm:space-y-24 pb-24">
      {/* 1. SERVICES OVERVIEW HERO */}
      <section className="relative pt-12 sm:pt-16 lg:pt-20 overflow-hidden">
        <div
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6"
        >
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#356DFF]">
            TELCA MARKETING SERVICES · CLEAR OPTIONS FOR YOUR BUSINESS
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#101B35] tracking-tight max-w-4xl mx-auto leading-tight text-balance">
            Marketing Services Explained Simply — Built Around What Your Business Actually Needs.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed text-balance">
            Whether you are running paid ads for the first time, upgrading creative visuals, organizing social media, or automating inquiry follow-ups, explore each service clearly below.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenConsultation()}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#101B35] hover:bg-[#356DFF] rounded-xl transition-colors shadow-md cursor-pointer whitespace-nowrap"
            >
              <span>Book Free Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {onOpenAudit && (
              <button
                type="button"
                onClick={onOpenAudit}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Request Free Audit</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                onNavigate('pricing');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#356DFF] bg-blue-50/70 hover:bg-blue-100/70 border border-blue-200 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Compare Pricing &amp; Bundles</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. PLAIN-ENGLISH GUIDE: UNDERSTANDING YOUR MARKETING OPTIONS */}
      {optionsGuide.enabled && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <AnimatedSection className="bg-white rounded-3xl border border-slate-200/90 p-7 sm:p-10 shadow-sm space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="max-w-3xl space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#356DFF]">
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span>{optionsGuide.eyebrow}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-[#101B35] tracking-tight">
                  {optionsGuide.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {optionsGuide.subtitle}
                </p>
              </div>
              <div className="text-xs text-slate-600 bg-[#F6F8FC] border border-slate-200 px-4 py-3 rounded-xl max-w-sm">
                <strong className="text-[#101B35]">Helpful note:</strong> {optionsGuide.disclaimerNote}
              </div>
            </div>

            {/* Interactive Service Selector Tabs */}
            <div className="flex flex-wrap gap-2">
              {optionsGuide.options.map((opt) => {
                const isSelected = activeGuide?.id === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedGuideId(opt.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#101B35] text-white shadow-sm'
                        : 'bg-[#F6F8FC] text-slate-700 hover:bg-blue-50 hover:text-[#356DFF] border border-slate-200/80'
                    }`}
                  >
                    {opt.name}
                  </button>
                );
              })}
            </div>

            {activeGuide && (
              <div className="p-6 sm:p-8 rounded-2xl bg-[#F6F8FC] border border-slate-200/80 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200/80">
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#101B35]">
                    {activeGuide.name}
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate(activeGuide.targetPageId);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#356DFF] hover:text-[#101B35] transition-colors cursor-pointer shrink-0"
                  >
                    <span>Open Full Service Page</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs sm:text-sm">
                  <div className="bg-white p-4 rounded-xl border border-slate-200/70 space-y-1.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#356DFF]">
                      What It Is
                    </div>
                    <p className="text-slate-600 leading-relaxed">{activeGuide.whatItIs}</p>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-slate-200/70 space-y-1.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#356DFF]">
                      How It Works
                    </div>
                    <p className="text-slate-600 leading-relaxed">{activeGuide.howItWorks}</p>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-slate-200/70 space-y-1.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#356DFF]">
                      Problem It Helps Solve
                    </div>
                    <p className="text-slate-600 leading-relaxed">{activeGuide.problemAddressed}</p>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-slate-200/70 space-y-1.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                      Who It Helps Most
                    </div>
                    <p className="text-slate-600 leading-relaxed">{activeGuide.whoBenefits}</p>
                  </div>

                  <div className="md:col-span-2 bg-white p-4 rounded-xl border border-blue-200/70 space-y-1.5">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#101B35]">
                      What to Know Before Starting
                    </div>
                    <p className="text-slate-700 leading-relaxed">{activeGuide.whatToUnderstandFirst}</p>
                  </div>
                </div>
              </div>
            )}
          </AnimatedSection>
        </section>
      )}

      {/* 3. ALL 13 INDIVIDUAL SERVICES INTERACTIVE DIRECTORY */}
      <AllServicesDirectorySection
        onNavigate={onNavigate}
        onOpenConsultation={onOpenConsultation}
      />

      {/* 4. CORE PRACTICE AREAS (DEEP-DIVE DISCIPLINES) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <AnimatedSection className="max-w-2xl space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#356DFF]">
            <Layers className="w-3.5 h-3.5 shrink-0" />
            <span>5 CORE PRACTICE AREAS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#101B35] tracking-tight">
            Explore Practice Area Methodologies
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Inspect the step-by-step workflow, deliverables, platforms, and FAQs behind each Telca Marketing discipline.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {practiceAreas.map((area) => {
            const media = resolveResponsiveMedia(area.image, MEDIA_ASSETS.servicePerformanceAds);
            return (
            <motion.div
              key={area.id}
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-200 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative h-44 bg-[#101B35] overflow-hidden">
                  <img
                    src={media.src}
                    srcSet={media.srcSet}
                    sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1023px) 48vw, 32vw"
                    alt={area.title}
                    width={640}
                    height={360}
                    loading="eager"
                    decoding="async"
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (img.dataset.fallbackApplied) return;
                      img.dataset.fallbackApplied = '1';
                      img.removeAttribute('srcset');
                      img.src = MEDIA_ASSETS.servicePerformanceAds;
                    }}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#101B35]/80 via-[#101B35]/20 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 text-[11px] font-bold uppercase tracking-wider text-blue-200">
                    {area.badge}
                  </div>
                </div>

                <div className="p-6 space-y-2.5">
                  <h3 className="text-lg font-black text-[#101B35] leading-snug">
                    {area.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {area.shortDescription}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onNavigate(area.pageId);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#356DFF] hover:text-[#101B35] transition-colors cursor-pointer"
                >
                  <span>Explore Discipline</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenConsultation(area.title)}
                  className="text-xs font-semibold text-slate-600 hover:text-[#101B35] transition-colors cursor-pointer"
                >
                  Book Call
                </button>
              </div>
            </motion.div>
            );
          })}
        </div>
      </section>

      {/* 5. CHOOSING THE RIGHT COMBINATION + FREE BUSINESS AUDIT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {strategyDiff.enabled && (
          <AnimatedSection className="bg-white rounded-3xl border border-slate-200/90 p-7 sm:p-9 shadow-sm space-y-5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#356DFF]">
                <SlidersHorizontal className="w-4 h-4" />
                <span>{strategyDiff.eyebrow}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#101B35]">
                {strategyDiff.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {strategyDiff.subtitle}
              </p>
              <div className="grid grid-cols-2 gap-2.5 pt-2">
                {strategyDiff.factors.slice(0, 6).map((fac) => (
                  <div key={fac.id} className="p-3 rounded-xl bg-[#F6F8FC] border border-slate-200/70">
                    <div className="text-xs font-bold text-[#101B35]">{fac.title}</div>
                  </div>
                ))}
              </div>
              {strategyDiff.closingNote && (
                <p className="text-xs text-slate-700 font-medium pt-1">{strategyDiff.closingNote}</p>
              )}
            </div>
            <div>
              <button
                type="button"
                onClick={() => {
                  onNavigate('approach');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 text-xs font-bold text-[#356DFF] hover:text-[#101B35] transition-colors cursor-pointer"
              >
                <span>See Our Full 5-Step Strategy Process</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </AnimatedSection>
        )}

        {auditOffer.enabled && (
          <AnimatedSection className="bg-white rounded-3xl border border-blue-200/80 p-7 sm:p-9 shadow-sm space-y-5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#356DFF]">
                <ClipboardCheck className="w-4 h-4" />
                <span>{auditOffer.eyebrow}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#101B35]">
                {auditOffer.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {auditOffer.subtitle}
              </p>
              <ul className="space-y-1.5 text-xs text-slate-700 pt-1">
                {auditOffer.whatWeReview.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-[11px] text-slate-500">
                <strong className="text-slate-700">{auditOffer.scopeLimitationsTitle}:</strong>{' '}
                {auditOffer.scopeLimitations[0]}
              </div>
            </div>
            {onOpenAudit && (
              <div>
                <button
                  type="button"
                  onClick={onOpenAudit}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#356DFF] hover:bg-blue-600 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
                >
                  <span>{auditOffer.ctaLabel || 'Request Free Business Audit'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </AnimatedSection>
        )}
      </section>

      {/* 6. BOTTOM CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="bg-[#101B35] rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#356DFF]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Focused Planning</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
              Not Sure Which Combination Fits Your Goals?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Book a free 30-minute consultation to talk through your goals, or combine 2+ services in our Pricing &amp; Bundle builder to unlock a 10% recurring discount.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
            <button
              type="button"
              onClick={() => {
                onNavigate('pricing');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              View Pricing &amp; Bundles
            </button>
            <button
              type="button"
              onClick={() => onOpenConsultation()}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#356DFF] hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-colors shadow-lg cursor-pointer whitespace-nowrap"
            >
              <span>Book a Free Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
};
