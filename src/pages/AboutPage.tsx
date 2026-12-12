import React from 'react';
import { PageId } from '../types';
import { AnimatedSection, StaggerContainer, StaggerItem } from '../components/AnimatedSection';
import { ArrowRight, Globe, CheckCircle2, ShieldCheck, Compass } from 'lucide-react';
import { MEDIA_ASSETS } from '../utils/mediaAssets';
import { useCmsContent } from '../utils/cmsContent';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  const { cms } = useCmsContent();
  const about = cms.aboutContent;
  const whyChoose = cms.whyChooseTelca;
  const trustSection = cms.trustTransparency;
  const expectSection = cms.whatToExpect;

  return (
    <div className="space-y-20 sm:space-y-24 pb-24">
      {/* 1. HERO SECTION */}
      <section className="relative pt-12 sm:pt-16 lg:pt-20">
        <AnimatedSection immediate className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <span className="text-[#356DFF]">About Telca Marketing</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span>US · UK · UAE · Australia · International</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#101B35] tracking-tight leading-tight text-balance">
                {about.heroHeadline}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed text-balance">
                {about.heroSubheadline}
              </p>

              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#356DFF]">
                  {about.philosophyTitle}
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {about.philosophyBody}
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenConsultation}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#101B35] hover:bg-[#356DFF] rounded-xl transition-colors shadow-md hover:shadow-lg whitespace-nowrap cursor-pointer"
                >
                  <span>Book a Free Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onNavigate('approach');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>See How We Work</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-white">
                <img
                  src={MEDIA_ASSETS.aboutAgencyStrategy}
                  alt="Telca Marketing team discussing business strategy"
                  width={1080}
                  height={603}
                  loading="eager"
                  decoding="async"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (img.dataset.fallbackApplied) return;
                    img.dataset.fallbackApplied = '1';
                    img.src = MEDIA_ASSETS.portfolioGrowthCaseStudy;
                  }}
                  className="w-full h-80 sm:h-96 object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101B35]/80 via-[#101B35]/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-blue-300">
                    Your Business. Your Goals. Our Strategy.
                  </div>
                  <div className="text-sm font-bold text-white mt-0.5">
                    Clear Planning, Honest Reporting &amp; Practical Execution
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* 2. WHO WE ARE & MISSION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="bg-white rounded-3xl border border-slate-200/90 p-8 sm:p-12 lg:p-14 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#356DFF]">
                Who We Are
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101B35] tracking-tight">
                {about.whoWeAreTitle}
              </h2>
              <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                {about.whoWeAreParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-[#101B35] text-white space-y-4 shadow-lg">
              <div className="text-xs font-bold uppercase tracking-wider text-[#356DFF]">
                Our Purpose &amp; Mission
              </div>
              <p className="text-base sm:text-lg font-medium leading-relaxed text-slate-200">
                &ldquo;{about.missionStatement}&rdquo;
              </p>
              <div className="pt-2 text-xs text-slate-400 border-t border-slate-800">
                Our Aim: Clear communication, accountable spending, and useful marketing systems.
              </div>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* 3. WHY CHOOSE TELCA MARKETING */}
      {whyChoose.enabled && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <AnimatedSection className="max-w-2xl space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#356DFF]">
              <Compass className="w-4 h-4 shrink-0" />
              <span>Working Principles</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101B35] tracking-tight">
              {whyChoose.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {whyChoose.subtitle}
            </p>
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChoose.items.map((item, idx) => (
              <StaggerItem key={item.id}>
                <div className="h-full bg-white rounded-2xl border border-slate-200/90 p-6 shadow-xs space-y-2.5">
                  <div className="text-xs font-bold text-[#356DFF]">{item.code || `0${idx + 1}`}</div>
                  <h3 className="text-base font-bold text-[#101B35]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>
      )}

      {/* 4. WHAT TO EXPECT WHEN WORKING WITH US (HONEST SCOPE) */}
      {expectSection.enabled && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="bg-white rounded-3xl border border-slate-200/90 p-8 sm:p-12 shadow-sm space-y-8">
            <div className="max-w-3xl space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#356DFF]">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>{expectSection.eyebrow}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101B35] tracking-tight">
                {expectSection.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {expectSection.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {expectSection.points.map((pt) => (
                <div key={pt.id} className="p-5 rounded-2xl bg-[#F6F8FC] border border-slate-200/80 space-y-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#356DFF] shrink-0" />
                    <h3 className="text-sm font-bold text-[#101B35]">{pt.title}</h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{pt.description}</p>
                </div>
              ))}
            </div>

            {expectSection.honestNote && (
              <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-100 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <strong className="text-[#101B35]">Honest Reality Note:</strong> {expectSection.honestNote}
              </div>
            )}
          </AnimatedSection>
        </section>
      )}

      {/* 5. TRUST & TRANSPARENCY COMMITMENTS SUMMARY */}
      {trustSection.enabled && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <AnimatedSection className="max-w-2xl space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[#356DFF]">
              {trustSection.eyebrow}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101B35] tracking-tight">
              {trustSection.title}
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {trustSection.pillars.map((pillar) => (
              <div key={pillar.id} className="p-5 rounded-2xl bg-white border border-slate-200/80 space-y-1.5">
                <h3 className="text-sm font-bold text-[#101B35]">{pillar.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. FINAL CONSULTATION CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="bg-[#101B35] rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#356DFF]">
              <Globe className="w-4 h-4" />
              <span>Global Collaboration Across Time Zones</span>
            </div>
            <h3 className="text-2xl font-bold tracking-tight">
              Ready to Talk About Your Business Goals?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              We work with businesses across the US, UK, UAE, Australia, and international markets. Book a free 30-minute conversation to explore your options without obligation.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenConsultation}
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#356DFF] hover:bg-blue-600 text-white text-xs font-semibold rounded-xl transition-colors whitespace-nowrap shadow-md shrink-0 cursor-pointer"
          >
            <span>Book a Free Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </AnimatedSection>
      </section>
    </div>
  );
};
