import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  AlertCircle,
  MessageCircle,
  SlidersHorizontal
} from 'lucide-react';
import { PageId } from '../types';
import { AnimatedSection } from '../components/AnimatedSection';
import { useCmsContent } from '../utils/cmsContent';
import { buildWhatsAppChatUrl } from '../utils/whatsapp';

interface ApproachPageProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: (serviceName?: string) => void;
  onOpenAudit: () => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const ApproachPage: React.FC<ApproachPageProps> = ({
  onNavigate,
  onOpenConsultation,
  onOpenAudit
}) => {
  const { cms } = useCmsContent();
  const shouldReduceMotion = useReducedMotion();
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const approach = cms.approach;
  const strategyDiff = cms.strategyDifference;
  const auditOffer = cms.businessAuditOffer;
  const steps = approach.steps || [];
  const activeStep = steps[activeStepIndex] || steps[0];

  return (
    <div className="space-y-20 sm:space-y-24 pb-24">
      {/* 1. HERO SECTION */}
      <section className="relative pt-12 sm:pt-16 lg:pt-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="max-w-3xl space-y-5"
          >
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#356DFF]">
              {approach.eyebrow || 'How We Work'}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#101B35] tracking-tight leading-tight text-balance">
              {approach.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed text-balance">
              {approach.subtitle}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenConsultation('Marketing Strategy Planning')}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs sm:text-sm font-bold rounded-xl transition-colors shadow-md cursor-pointer whitespace-nowrap"
              >
                <span>Book a Free Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigate('services');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Explore Marketing Services</span>
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. INTERACTIVE 5-STEP PROCESS TIMELINE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <AnimatedSection className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#356DFF]">
              Step-by-Step Workflow
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#101B35] tracking-tight">
              Five Clear Stages From First Conversation to Ongoing Improvement
            </h2>
          </div>
          <p className="text-xs text-slate-500 max-w-sm">
            Select any step below to see what happens during that stage and how it protects your marketing budget.
          </p>
        </AnimatedSection>

        <div className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-8 shadow-sm space-y-6">
          {/* Interactive Step Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {steps.map((step, idx) => {
              const isSelected = idx === activeStepIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStepIndex(idx)}
                  className={`relative p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#101B35] border-[#101B35] text-white shadow-md'
                      : 'bg-[#F6F8FC] border-slate-200/80 text-slate-700 hover:border-[#356DFF]/40 hover:bg-white'
                  }`}
                >
                  <div className={`text-[11px] font-bold uppercase tracking-wider ${isSelected ? 'text-blue-300' : 'text-[#356DFF]'}`}>
                    {step.stepLabel}
                  </div>
                  <div className="text-sm font-bold mt-0.5">{step.title}</div>
                </button>
              );
            })}
          </div>

          {/* Active Step Detail Card */}
          {activeStep && (
            <motion.div
              key={activeStep.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
              className="p-6 sm:p-8 rounded-2xl bg-[#F6F8FC] border border-slate-200/80 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-7 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-[#356DFF]">
                  {activeStep.stepLabel} — {activeStep.title}
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#101B35]">
                  {activeStep.summary}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {activeStep.details}
                </p>
              </div>
              <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 p-5 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Full 5-Step Sequence
                </div>
                <ol className="space-y-2">
                  {steps.map((st, idx) => (
                    <li key={st.id} className="flex items-center gap-2.5 text-xs">
                      <span
                        className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold shrink-0 ${
                          idx === activeStepIndex
                            ? 'bg-[#356DFF] text-white'
                            : idx < activeStepIndex
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveStepIndex(idx)}
                        className={`text-left transition-colors cursor-pointer ${
                          idx === activeStepIndex ? 'font-bold text-[#101B35]' : 'text-slate-600 hover:text-[#356DFF]'
                        }`}
                      >
                        {st.title}
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </motion.div>
          )}

          {approach.closingNote && (
            <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-100 text-xs sm:text-sm text-[#101B35] font-medium">
              {approach.closingNote}
            </div>
          )}
        </div>
      </section>

      {/* 3. RANDOM ADVERTISING VS STRUCTURED MARKETING COMPARISON */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <AnimatedSection className="max-w-3xl space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#356DFF]">
            <Compass className="w-4 h-4 shrink-0" />
            <span>The Difference Between Guessing and Planning</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#101B35] tracking-tight">
            {approach.comparisonTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            {approach.comparisonSubtitle}
          </p>
        </AnimatedSection>

        <div className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-12 bg-[#101B35] text-white text-xs font-bold uppercase tracking-wider">
            <div className="md:col-span-3 px-6 py-4">Marketing Area</div>
            <div className="md:col-span-4 px-6 py-4 bg-white/5">Random / Unplanned Advertising</div>
            <div className="md:col-span-5 px-6 py-4 bg-[#356DFF]/20 text-blue-100">Structured Marketing Approach</div>
          </div>

          <div className="divide-y divide-slate-200/80">
            {(approach.comparisonRows || []).map((row) => (
              <div key={row.id} className="grid grid-cols-1 md:grid-cols-12 text-xs sm:text-sm">
                <div className="md:col-span-3 px-6 py-4 font-bold text-[#101B35] bg-slate-50/70">
                  {row.aspect}
                </div>
                <div className="md:col-span-4 px-6 py-4 text-slate-600 leading-relaxed flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span>{row.randomApproach}</span>
                </div>
                <div className="md:col-span-5 px-6 py-4 text-slate-800 font-medium leading-relaxed bg-blue-50/30 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#356DFF] shrink-0 mt-0.5" />
                  <span>{row.structuredApproach}</span>
                </div>
              </div>
            ))}
          </div>

          {approach.comparisonClosing && (
            <div className="p-5 sm:p-6 bg-[#F6F8FC] border-t border-slate-200/80 text-xs sm:text-sm font-semibold text-[#101B35]">
              {approach.comparisonClosing}
            </div>
          )}
        </div>
      </section>

      {/* 4. WHY EVERY BUSINESS NEEDS A DIFFERENT STRATEGY */}
      {strategyDiff.enabled && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <AnimatedSection className="max-w-3xl space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#356DFF]">
              <SlidersHorizontal className="w-4 h-4 shrink-0" />
              <span>{strategyDiff.eyebrow}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#101B35] tracking-tight">
              {strategyDiff.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {strategyDiff.subtitle}
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(strategyDiff.factors || []).map((factor) => (
              <div
                key={factor.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs space-y-2"
              >
                <h3 className="text-sm font-bold text-[#101B35]">{factor.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{factor.description}</p>
              </div>
            ))}
          </div>

          {strategyDiff.closingNote && (
            <div className="p-5 rounded-2xl bg-[#101B35] text-white text-xs sm:text-sm font-medium leading-relaxed">
              {strategyDiff.closingNote}
            </div>
          )}
        </section>
      )}

      {/* 5. COMMUNICATION & PLAIN-LANGUAGE REPORTING + FREE BUSINESS AUDIT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Communication & Reporting */}
        <AnimatedSection className="bg-white rounded-3xl border border-slate-200/90 p-7 sm:p-9 shadow-sm space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="text-xs font-bold uppercase tracking-wider text-[#356DFF]">
              Working Together
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#101B35]">
              {approach.reportingTitle}
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-600">
              {(approach.reportingPoints || []).map((pt, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#356DFF] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onOpenConsultation('Strategy Consultation')}
              className="px-5 py-3 bg-[#101B35] hover:bg-[#356DFF] text-white text-xs font-bold rounded-xl transition-colors cursor-pointer"
            >
              Book a Free Consultation
            </button>
            <a
              href={buildWhatsAppChatUrl('Hello Telca Marketing Team, I have questions about your marketing approach.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#25D366] hover:bg-[#1EBE5B] text-white text-xs font-bold rounded-xl transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </AnimatedSection>

        {/* Free Business Audit Offer (Clear Scope & Limitations) */}
        {auditOffer.enabled && (
          <AnimatedSection className="bg-white rounded-3xl border border-blue-200/80 p-7 sm:p-9 shadow-sm space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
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

              <div className="space-y-2 pt-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  What We Look At:
                </div>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {(auditOffer.whatWeReview || []).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  {auditOffer.scopeLimitationsTitle}
                </div>
                <ul className="space-y-1 text-[11px] text-slate-500">
                  {(auditOffer.scopeLimitations || []).map((lim, idx) => (
                    <li key={idx}>• {lim}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={onOpenAudit}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#356DFF] hover:bg-blue-600 text-white text-xs font-bold rounded-xl transition-colors shadow-sm cursor-pointer"
              >
                <span>{auditOffer.ctaLabel || 'Request Free Business Audit'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </AnimatedSection>
        )}
      </section>
    </div>
  );
};
