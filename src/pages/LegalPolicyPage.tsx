import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, Copy, FileText, Share2, Shield } from 'lucide-react';
import { PageId } from '../types';
import {
  DEFAULT_LEGAL_POLICIES,
  LegalPolicyItem,
  getStaticLegalPages
} from '../data/adminFallbackData';
import { hasExpressBackend } from '../utils/backendSupport';

interface LegalPolicyPageProps {
  policySlug: string;
  onNavigate: (pageId: PageId, customSlug?: string) => void;
}

const SLUG_TO_PAGE_ID: Record<string, PageId> = {
  'privacy-policy': 'legal-privacy',
  'terms-and-conditions': 'legal-terms',
  'cookie-policy': 'legal-cookies',
  'refund-and-cancellation': 'legal-refund',
  disclaimer: 'legal-disclaimer'
};

interface PolicySection {
  heading?: string;
  paragraphs: string[];
}

const EXACT_MODAL_POLICY_SECTIONS: Record<string, { effectiveDate: string; sections: PolicySection[] }> = {
  'privacy-policy': {
    effectiveDate: 'January 1, 2026',
    sections: [
      {
        heading: '1. Information We Collect',
        paragraphs: [
          'Telca Marketing ("we," "our," or "us") collects information you provide directly through our consultation and inquiry forms, including full name, business email address, company name, website URL, country, marketing budget range, and project objectives.'
        ]
      },
      {
        heading: '2. How We Use Your Information',
        paragraphs: [
          'We use the information collected solely to assess your business requirements, schedule strategic consultations, deliver requested proposals, communicate project updates, and ensure compliance with international client service standards. We never sell, rent, or trade your personal or business information to third parties.'
        ]
      },
      {
        heading: '3. Data Security & Confidentiality',
        paragraphs: [
          'We implement industry-standard administrative and technological safeguards to protect confidential client data, business materials, and marketing assets.'
        ]
      },
      {
        heading: '4. International Data Transfers',
        paragraphs: [
          'Because Telca Marketing operates with clients across the United States, United Kingdom, United Arab Emirates, Australia, and worldwide, information submitted may be stored and processed across secure global cloud infrastructure compliant with modern data protection regulations (including GDPR and regional data standards).'
        ]
      },
      {
        heading: '5. Your Rights',
        paragraphs: [
          'You may request access to, correction of, or deletion of your personal data at any time by contacting our agency team through our official contact portal.'
        ]
      }
    ]
  },
  'terms-and-conditions': {
    effectiveDate: 'January 1, 2026',
    sections: [
      {
        heading: '1. Engagement & Services',
        paragraphs: [
          'Telca Marketing provides professional digital marketing, performance advertising, creative production, social media management, email marketing, and AI automation consulting. All client engagements are governed by customized Statements of Work (SOW) defining agreed scope, milestones, deliverables, and fees.'
        ]
      },
      {
        heading: '2. Transparent Performance Disclaimer',
        paragraphs: [
          'Advertising and growth campaigns are planned, monitored, and optimized according to business objectives and data-backed best practices. We do not make speculative guarantees regarding specific revenue figures, commercial sales volumes, or algorithmic rankings, as these depend on third-party platform conditions, market competition, product economics, and external variables outside agency control.'
        ]
      },
      {
        heading: '3. Intellectual Property & Account Ownership',
        paragraphs: [
          'Unless otherwise specified in a formal agreement, clients retain 100% full ownership of their advertising accounts, customer lists, brand assets, and first-party pixel data. Deliverables created by Telca Marketing transfer upon full settlement of project invoices.'
        ]
      },
      {
        heading: '4. Client Responsibilities',
        paragraphs: [
          'Clients agree to provide accurate business information, timely creative feedback, and legitimate access to necessary platforms required for campaign execution.'
        ]
      },
      {
        heading: '5. Governing Law',
        paragraphs: [
          'These terms are interpreted in accordance with standard international commercial practices and the jurisdiction stipulated in individual client service contracts.'
        ]
      }
    ]
  }
};

function parsePolicyMarkdown(content: string): PolicySection[] {
  const blocks = content
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  const sections: PolicySection[] = [];
  for (const block of blocks) {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    if (lines.length === 0) continue;

    if (lines[0].startsWith('### ')) {
      const heading = lines[0].replace(/^###\s+/, '').trim();
      const body = lines.slice(1);
      sections.push({
        heading,
        paragraphs: body.length > 0 ? body : []
      });
    } else {
      sections.push({ paragraphs: lines });
    }
  }
  return sections;
}

async function copyUrlToClipboard(url: string): Promise<boolean> {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(url);
      return true;
    }
  } catch {
    // Fall back to execCommand below
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = url;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export const LegalPolicyPage: React.FC<LegalPolicyPageProps> = ({
  policySlug,
  onNavigate
}) => {
  const [copiedNotice, setCopiedNotice] = useState(false);
  const [livePolicy, setLivePolicy] = useState<LegalPolicyItem | null>(null);

  const allPolicies = useMemo(() => {
    const local = getStaticLegalPages();
    const published = local.filter((p) => p.isPublished !== false);
    return published.length > 0 ? published : DEFAULT_LEGAL_POLICIES;
  }, []);

  const fallbackPolicy = useMemo(() => {
    return (
      allPolicies.find((p) => p.slug === policySlug) ||
      DEFAULT_LEGAL_POLICIES.find((p) => p.slug === policySlug) ||
      DEFAULT_LEGAL_POLICIES[0]
    );
  }, [allPolicies, policySlug]);

  useEffect(() => {
    let cancelled = false;
    setLivePolicy(null);

    void (async () => {
      if (!(await hasExpressBackend())) return;
      try {
        const res = await fetch(`/api/public/legal/${encodeURIComponent(policySlug)}`);
        const ct = (res.headers.get('content-type') || '').toLowerCase();
        if (!res.ok || !ct.includes('application/json')) return;
        const data = await res.json();
        if (!cancelled && data && data.slug && data.content) {
          setLivePolicy(data as LegalPolicyItem);
        }
      } catch {
        // Keep static policy fallback silently
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [policySlug]);

  const activePolicy = livePolicy || fallbackPolicy;
  const canonicalSlug = activePolicy.slug;
  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/${canonicalSlug}`
      : `https://telcamarketing.netlify.app/${canonicalSlug}`;

  const defaultTemplate = DEFAULT_LEGAL_POLICIES.find((p) => p.slug === canonicalSlug);
  const hasCustomEditedContent =
    Boolean(defaultTemplate) && activePolicy.content.trim() !== defaultTemplate?.content.trim();
  const exactModalSections =
    !hasCustomEditedContent ? EXACT_MODAL_POLICY_SECTIONS[canonicalSlug] : undefined;

  const sections: PolicySection[] = exactModalSections
    ? exactModalSections.sections
    : parsePolicyMarkdown(activePolicy.content);
  const effectiveDateDisplay = exactModalSections?.effectiveDate || activePolicy.effectiveDate;

  const triggerCopiedState = () => {
    setCopiedNotice(true);
    window.setTimeout(() => {
      setCopiedNotice(false);
    }, 2500);
  };

  const handleCopyLink = async () => {
    const ok = await copyUrlToClipboard(shareUrl);
    if (ok) triggerCopiedState();
  };

  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `${activePolicy.title} — Telca Marketing`,
          url: shareUrl
        });
        return;
      } catch (err: any) {
        if (err?.name === 'AbortError') return;
      }
    }
    await handleCopyLink();
  };

  return (
    <section className="py-12 sm:py-16 bg-[#F6F8FC] min-h-[75vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-[#101B35] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {copiedNotice && (
              <span
                role="status"
                aria-live="polite"
                className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg"
              >
                Link copied
              </span>
            )}
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white text-[#101B35] border border-slate-200 hover:border-[#356DFF] hover:text-[#356DFF] transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              Share
            </button>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#101B35] text-white hover:bg-[#356DFF] transition-colors cursor-pointer"
            >
              {copiedNotice ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              Copy Link
            </button>
          </div>
        </div>

        <article className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="px-6 sm:px-8 py-6 border-b border-slate-100 bg-slate-50/60 flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#356DFF]">
                {canonicalSlug === 'privacy-policy' ? (
                  <Shield className="w-4 h-4" />
                ) : (
                  <FileText className="w-4 h-4" />
                )}
                <span>{activePolicy.category}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#101B35] tracking-tight">
                {activePolicy.title}
              </h1>
              <p className="text-xs font-semibold text-slate-500">
                Effective Date: {effectiveDateDisplay}
                {activePolicy.lastUpdated ? ` · Last Updated: ${activePolicy.lastUpdated}` : ''}
                {activePolicy.version ? ` · Version ${activePolicy.version}` : ''}
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-5 text-sm text-slate-600 leading-relaxed">
            {sections.map((section, idx) => (
              <div key={idx} className="space-y-2">
                {section.heading && (
                  <h2 className="text-base font-bold text-[#101B35] pt-1">
                    {section.heading}
                  </h2>
                )}
                {section.paragraphs.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>
            ))}
          </div>
        </article>

        <nav
          aria-label="All legal policies"
          className="flex flex-wrap items-center gap-2 pt-2"
        >
          {allPolicies.map((policy) => {
            const isActive = policy.slug === canonicalSlug;
            const targetPage = SLUG_TO_PAGE_ID[policy.slug] || 'legal-custom';
            return (
              <a
                key={policy.id}
                href={`/${policy.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(targetPage, policy.slug);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  isActive
                    ? 'bg-[#101B35] text-white border-[#101B35]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-[#356DFF] hover:text-[#101B35]'
                }`}
              >
                {policy.title}
              </a>
            );
          })}
        </nav>
      </div>
    </section>
  );
};
