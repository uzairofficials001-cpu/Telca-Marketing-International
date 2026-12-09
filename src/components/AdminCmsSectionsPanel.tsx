import React, { useState, useEffect } from 'react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Eye,
  Plus,
  RotateCcw,
  Save,
  ShieldCheck,
  Trash2
} from 'lucide-react';
import {
  CmsCardItem,
  CmsFaqItem,
  CmsVerifiedProofItem,
  HomeSectionKey,
  SiteCmsContent
} from '../types';
import { DEFAULT_CMS_CONTENT } from '../data/cmsDefaultContent';
import {
  fetchLiveCmsContent,
  getCmsDraftPreview,
  publishCmsContent,
  setCmsDraftPreview
} from '../utils/cmsContent';

interface AdminCmsSectionsPanelProps {
  token: string | null;
  adminEmail: string;
  mediaLibrary?: Array<{ id: string; title?: string; url: string }>;
  onNotify: (type: 'success' | 'error', message: string) => void;
  onPreviewOnWebsite: () => void;
}

const SECTION_LABELS: Record<HomeSectionKey, string> = {
  whyMarketingMatters: 'Why Marketing Matters for Your Business',
  businessChallenges: 'Core Specializations & Industry Challenges',
  whyChooseTelca: 'Why Choose Telca Marketing?',
  servicesOverview: 'Services Overview (5 Practice Areas)',
  whoWeWorkWith: 'Marketing Support for Businesses at Different Stages',
  approachOverview: 'Our Approach Overview (5-Step Process)',
  trustTransparency: 'Trust & Transparency Principles',
  verifiedProof: 'Verified Client Work & Working Standards',
  consultationOffer: 'Free Consultation Offer Section',
  faqs: 'Common Marketing Questions (4 + Expandable)',
  finalCta: 'Final Consultation & WhatsApp CTA'
};

type SubTab = 'layout' | 'education' | 'trust-pricing' | 'faqs' | 'proof';

export const AdminCmsSectionsPanel: React.FC<AdminCmsSectionsPanelProps> = ({
  token,
  adminEmail,
  mediaLibrary = [],
  onNotify,
  onPreviewOnWebsite
}) => {
  const [subTab, setSubTab] = useState<SubTab>('layout');
  const [draft, setDraft] = useState<SiteCmsContent>(
    () => getCmsDraftPreview() || DEFAULT_CMS_CONTENT
  );
  const [saving, setSaving] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    const existingPreview = getCmsDraftPreview();
    if (existingPreview) {
      setDraft(existingPreview);
      return;
    }
    void fetchLiveCmsContent().then((loaded) => {
      setDraft(loaded);
    });
  }, []);

  const moveSectionOrder = (index: number, direction: -1 | 1) => {
    const next = [...draft.homeSectionOrder];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setDraft({ ...draft, homeSectionOrder: next });
  };

  const isSectionToggleable = (key: HomeSectionKey) =>
    [
      'whyMarketingMatters',
      'whyChooseTelca',
      'whoWeWorkWith',
      'approachOverview',
      'trustTransparency',
      'verifiedProof',
      'consultationOffer'
    ].includes(key);

  const getSectionEnabled = (key: HomeSectionKey): boolean => {
    switch (key) {
      case 'whyMarketingMatters':
        return draft.whyMarketingMatters.enabled;
      case 'whyChooseTelca':
        return draft.whyChooseTelca.enabled;
      case 'whoWeWorkWith':
        return draft.whoWeWorkWith.enabled;
      case 'approachOverview':
        return draft.approach.enabled;
      case 'trustTransparency':
        return draft.trustTransparency.enabled;
      case 'verifiedProof':
        return draft.verifiedProof.enabled;
      case 'consultationOffer':
        return draft.consultationOffer.enabled;
      default:
        return true;
    }
  };

  const toggleSectionEnabled = (key: HomeSectionKey) => {
    switch (key) {
      case 'whyMarketingMatters':
        setDraft({
          ...draft,
          whyMarketingMatters: {
            ...draft.whyMarketingMatters,
            enabled: !draft.whyMarketingMatters.enabled
          }
        });
        break;
      case 'whyChooseTelca':
        setDraft({
          ...draft,
          whyChooseTelca: {
            ...draft.whyChooseTelca,
            enabled: !draft.whyChooseTelca.enabled
          }
        });
        break;
      case 'whoWeWorkWith':
        setDraft({
          ...draft,
          whoWeWorkWith: {
            ...draft.whoWeWorkWith,
            enabled: !draft.whoWeWorkWith.enabled
          }
        });
        break;
      case 'approachOverview':
        setDraft({
          ...draft,
          approach: {
            ...draft.approach,
            enabled: !draft.approach.enabled
          }
        });
        break;
      case 'trustTransparency':
        setDraft({
          ...draft,
          trustTransparency: {
            ...draft.trustTransparency,
            enabled: !draft.trustTransparency.enabled
          }
        });
        break;
      case 'verifiedProof':
        setDraft({
          ...draft,
          verifiedProof: {
            ...draft.verifiedProof,
            enabled: !draft.verifiedProof.enabled
          }
        });
        break;
      case 'consultationOffer':
        setDraft({
          ...draft,
          consultationOffer: {
            ...draft.consultationOffer,
            enabled: !draft.consultationOffer.enabled
          }
        });
        break;
      default:
        break;
    }
  };

  const handlePreviewDraft = () => {
    setCmsDraftPreview(draft);
    onNotify('success', 'Draft preview active. Inspecting unsaved edits on live website.');
    onPreviewOnWebsite();
  };

  const handlePublish = async () => {
    setSaving(true);
    try {
      const res = await publishCmsContent(draft, { token, adminEmail });
      setDraft(res.content);
      onNotify(
        'success',
        res.savedBackend || res.savedCloud
          ? 'Website content, sections, FAQs, and verified proof published cleanly.'
          : 'Website content updated and cached for this session.'
      );
    } catch {
      onNotify('error', 'Failed saving website content changes. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleResetDefaults = () => {
    setCmsDraftPreview(null);
    setDraft(DEFAULT_CMS_CONTENT);
    setConfirmReset(false);
    onNotify('success', 'Draft restored to default content. Click Publish to apply globally.');
  };

  const updateCardList = (
    items: CmsCardItem[],
    index: number,
    patch: Partial<CmsCardItem>
  ): CmsCardItem[] => items.map((item, idx) => (idx === index ? { ...item, ...patch } : item));

  const addFaq = () => {
    const newFaq: CmsFaqItem = {
      id: `faq_${Date.now()}`,
      category: 'General',
      showOnHome: false,
      question: 'New Question About Your Marketing Service',
      answer: 'Write a clear, helpful explanation in plain everyday language.'
    };
    setDraft({ ...draft, faqs: [...draft.faqs, newFaq] });
  };

  const moveFaq = (index: number, dir: -1 | 1) => {
    const next = [...draft.faqs];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setDraft({ ...draft, faqs: next });
  };

  const addProofItem = () => {
    const newProof: CmsVerifiedProofItem = {
      id: `proof_${Date.now()}`,
      type: 'Verified Client Review',
      title: 'Verified Client Feedback',
      quoteOrSummary: 'Verified feedback approved for publication by client.',
      attribution: 'Verified Client Name · Role & Industry',
      dateLabel: new Date().toISOString().slice(0, 7),
      isPublished: false
    };
    setDraft({
      ...draft,
      verifiedProof: {
        ...draft.verifiedProof,
        items: [newProof, ...(draft.verifiedProof.items || [])]
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Sticky Header & Publish Controls */}
      <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-[#101B35] tracking-tight">
            Website Content, Educational Sections &amp; Trust CMS
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Edit headlines, educational sections, ordering, visibility toggles, FAQs, pricing clarity, and verified proof — preview live before publishing.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handlePreviewDraft}
            className="px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-blue-200 text-xs font-bold text-[#101B35] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[#356DFF]" />
            <span>Preview Before Publishing</span>
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-600 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restore Defaults</span>
            </button>
          ) : (
            <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 px-2.5 py-1.5 rounded-xl text-xs">
              <button
                type="button"
                onClick={handleResetDefaults}
                className="font-bold text-red-600 hover:underline cursor-pointer"
              >
                Confirm Reset
              </button>
              <span className="text-slate-300">|</span>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="text-slate-600 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}

          <button
            type="button"
            disabled={saving}
            onClick={handlePublish}
            className="px-5 py-2.5 rounded-xl bg-[#101B35] hover:bg-[#356DFF] disabled:bg-slate-400 text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>{saving ? 'Publishing...' : 'Publish Changes'}</span>
          </button>
        </div>
      </div>

      {/* Sub-Navigation */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'layout', label: 'Hero, Images & Section Order' },
          { id: 'education', label: 'Educational Content & Approach' },
          { id: 'trust-pricing', label: 'Trust, Offers & Pricing Clarity' },
          { id: 'faqs', label: `Common FAQs (${draft.faqs.length})` },
          {
            id: 'proof',
            label: `Verified Proof (${draft.verifiedProof.items.filter((i) => i.isPublished).length} Live)`
          }
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubTab(tab.id as SubTab)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              subTab === tab.id
                ? 'bg-[#101B35] text-white shadow-xs'
                : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* SUBTAB 1: HERO & SECTION ORDER */}
      {subTab === 'layout' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs text-xs">
            <h2 className="text-base font-black text-[#101B35]">Homepage Hero Banner</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Eyebrow Label</label>
                <input
                  type="text"
                  value={draft.homeHero.eyebrow}
                  onChange={(e) =>
                    setDraft({ ...draft, homeHero: { ...draft.homeHero, eyebrow: e.target.value } })
                  }
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Hero Image URL</label>
                <input
                  type="text"
                  value={draft.homeHero.heroImage}
                  onChange={(e) =>
                    setDraft({ ...draft, homeHero: { ...draft.homeHero, heroImage: e.target.value } })
                  }
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-mono"
                />
              </div>
            </div>

            {mediaLibrary.length > 0 && (
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Quick Pick From Media Library
                </label>
                <select
                  value=""
                  onChange={(e) => {
                    if (e.target.value) {
                      setDraft({
                        ...draft,
                        homeHero: { ...draft.homeHero, heroImage: e.target.value }
                      });
                    }
                  }}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                >
                  <option value="">Select image from uploaded media library...</option>
                  {mediaLibrary.map((m) => (
                    <option key={m.id} value={m.url}>
                      {m.title || m.url}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="block font-bold text-slate-700 mb-1">Main Hero Headline</label>
              <input
                type="text"
                value={draft.homeHero.headline}
                onChange={(e) =>
                  setDraft({ ...draft, homeHero: { ...draft.homeHero, headline: e.target.value } })
                }
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Hero Subheadline</label>
              <textarea
                rows={3}
                value={draft.homeHero.subheadline}
                onChange={(e) =>
                  setDraft({ ...draft, homeHero: { ...draft.homeHero, subheadline: e.target.value } })
                }
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Primary CTA Label</label>
                <input
                  type="text"
                  value={draft.homeHero.primaryCtaLabel}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      homeHero: { ...draft.homeHero, primaryCtaLabel: e.target.value }
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Secondary CTA Label</label>
                <input
                  type="text"
                  value={draft.homeHero.secondaryCtaLabel}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      homeHero: { ...draft.homeHero, secondaryCtaLabel: e.target.value }
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Hero Bottom Trust Note</label>
              <input
                type="text"
                value={draft.homeHero.trustNote}
                onChange={(e) =>
                  setDraft({ ...draft, homeHero: { ...draft.homeHero, trustNote: e.target.value } })
                }
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs text-xs">
            <h2 className="text-base font-black text-[#101B35]">
              Homepage Section Order &amp; Visibility
            </h2>
            <p className="text-slate-500">
              Reorder sections top-to-bottom or hide optional sections cleanly.
            </p>
            <div className="space-y-2">
              {draft.homeSectionOrder.map((key, idx) => {
                const enabled = getSectionEnabled(key);
                const canToggle = isSectionToggleable(key);
                return (
                  <div
                    key={key}
                    className={`p-3 rounded-xl border flex items-center justify-between gap-2 ${
                      enabled
                        ? 'bg-slate-50 border-slate-200'
                        : 'bg-slate-100/70 border-slate-200/60 opacity-65'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="font-bold text-[#101B35] truncate">
                        {idx + 1}. {SECTION_LABELS[key]}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      {canToggle && (
                        <button
                          type="button"
                          onClick={() => toggleSectionEnabled(key)}
                          className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase cursor-pointer ${
                            enabled
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {enabled ? 'On' : 'Off'}
                        </button>
                      )}
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveSectionOrder(idx, -1)}
                        className="p-1.5 rounded-lg bg-white border border-slate-200 disabled:opacity-35 cursor-pointer"
                        title="Move Up"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === draft.homeSectionOrder.length - 1}
                        onClick={() => moveSectionOrder(idx, 1)}
                        className="p-1.5 rounded-lg bg-white border border-slate-200 disabled:opacity-35 cursor-pointer"
                        title="Move Down"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: EDUCATIONAL CONTENT & APPROACH */}
      {subTab === 'education' && (
        <div className="space-y-6 text-xs">
          {/* Why Marketing Matters */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black text-[#101B35]">
                Section: Why Marketing Matters for Your Business
              </h2>
              <button
                type="button"
                onClick={() =>
                  setDraft({
                    ...draft,
                    whyMarketingMatters: {
                      ...draft.whyMarketingMatters,
                      items: [
                        ...draft.whyMarketingMatters.items,
                        {
                          id: `wmm_${Date.now()}`,
                          code: String.fromCharCode(65 + draft.whyMarketingMatters.items.length),
                          title: 'New Reason',
                          description: 'Explain clearly why this helps a business grow.'
                        }
                      ]
                    }
                  })
                }
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-[#101B35] hover:text-white font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Point</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                value={draft.whyMarketingMatters.title}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    whyMarketingMatters: { ...draft.whyMarketingMatters, title: e.target.value }
                  })
                }
                placeholder="Section Title"
                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold"
              />
              <input
                type="text"
                value={draft.whyMarketingMatters.closingNote || ''}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    whyMarketingMatters: {
                      ...draft.whyMarketingMatters,
                      closingNote: e.target.value
                    }
                  })
                }
                placeholder="Concluding Statement"
                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>

            <textarea
              rows={2}
              value={draft.whyMarketingMatters.subtitle}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  whyMarketingMatters: { ...draft.whyMarketingMatters, subtitle: e.target.value }
                })
              }
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {draft.whyMarketingMatters.items.map((item, idx) => (
                <div key={item.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          whyMarketingMatters: {
                            ...draft.whyMarketingMatters,
                            items: updateCardList(draft.whyMarketingMatters.items, idx, {
                              title: e.target.value
                            })
                          }
                        })
                      }
                      className="flex-1 px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg font-bold"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          whyMarketingMatters: {
                            ...draft.whyMarketingMatters,
                            items: draft.whyMarketingMatters.items.filter((_, i) => i !== idx)
                          }
                        })
                      }
                      className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={item.description}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        whyMarketingMatters: {
                          ...draft.whyMarketingMatters,
                          items: updateCardList(draft.whyMarketingMatters.items, idx, {
                            description: e.target.value
                          })
                        }
                      })
                    }
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Why Choose Telca */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-black text-[#101B35]">
                Section: Why Choose Telca Marketing?
              </h2>
              <button
                type="button"
                onClick={() =>
                  setDraft({
                    ...draft,
                    whyChooseTelca: {
                      ...draft.whyChooseTelca,
                      items: [
                        ...draft.whyChooseTelca.items,
                        {
                          id: `wct_${Date.now()}`,
                          code: `0${draft.whyChooseTelca.items.length + 1}`,
                          title: 'New Differentiator',
                          description: 'Describe clearly how this benefits clients.'
                        }
                      ]
                    }
                  })
                }
                className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-[#101B35] hover:text-white font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Pillar</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {draft.whyChooseTelca.items.map((item, idx) => (
                <div key={item.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          whyChooseTelca: {
                            ...draft.whyChooseTelca,
                            items: updateCardList(draft.whyChooseTelca.items, idx, {
                              title: e.target.value
                            })
                          }
                        })
                      }
                      className="flex-1 px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg font-bold"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          whyChooseTelca: {
                            ...draft.whyChooseTelca,
                            items: draft.whyChooseTelca.items.filter((_, i) => i !== idx)
                          }
                        })
                      }
                      className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={item.description}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        whyChooseTelca: {
                          ...draft.whyChooseTelca,
                          items: updateCardList(draft.whyChooseTelca.items, idx, {
                            description: e.target.value
                          })
                        }
                      })
                    }
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 5-Step Approach & Business Stages */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
            <h2 className="text-base font-black text-[#101B35]">
              Our Approach (5-Step Process &amp; Comparison Headline)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                value={draft.approach.title}
                onChange={(e) =>
                  setDraft({ ...draft, approach: { ...draft.approach, title: e.target.value } })
                }
                placeholder="Approach Page Headline"
                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold"
              />
              <input
                type="text"
                value={draft.approach.comparisonTitle}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    approach: { ...draft.approach, comparisonTitle: e.target.value }
                  })
                }
                placeholder="Comparison Section Title"
                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {draft.approach.steps.map((step, idx) => (
                <div key={step.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <div className="font-bold text-[#356DFF]">{step.stepLabel}</div>
                  <input
                    type="text"
                    value={step.title}
                    onChange={(e) => {
                      const next = draft.approach.steps.map((s, i) =>
                        i === idx ? { ...s, title: e.target.value } : s
                      );
                      setDraft({ ...draft, approach: { ...draft.approach, steps: next } });
                    }}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg font-bold"
                  />
                  <textarea
                    rows={2}
                    value={step.summary}
                    onChange={(e) => {
                      const next = draft.approach.steps.map((s, i) =>
                        i === idx ? { ...s, summary: e.target.value } : s
                      );
                      setDraft({ ...draft, approach: { ...draft.approach, steps: next } });
                    }}
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 3: TRUST, OFFERS & PRICING CLARITY */}
      {subTab === 'trust-pricing' && (
        <div className="space-y-6 text-xs">
          {/* Trust & Transparency */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
            <h2 className="text-base font-black text-[#101B35]">
              Trust &amp; Transparency Commitments
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                value={draft.trustTransparency.title}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    trustTransparency: { ...draft.trustTransparency, title: e.target.value }
                  })
                }
                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold"
              />
              <input
                type="text"
                value={draft.trustTransparency.subtitle}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    trustTransparency: { ...draft.trustTransparency, subtitle: e.target.value }
                  })
                }
                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {draft.trustTransparency.pillars.map((pillar, idx) => (
                <div key={pillar.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <input
                    type="text"
                    value={pillar.title}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        trustTransparency: {
                          ...draft.trustTransparency,
                          pillars: updateCardList(draft.trustTransparency.pillars, idx, {
                            title: e.target.value
                          })
                        }
                      })
                    }
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg font-bold"
                  />
                  <textarea
                    rows={3}
                    value={pillar.description}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        trustTransparency: {
                          ...draft.trustTransparency,
                          pillars: updateCardList(draft.trustTransparency.pillars, idx, {
                            description: e.target.value
                          })
                        }
                      })
                    }
                    className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Clarity & Offers */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
            <h2 className="text-base font-black text-[#101B35]">
              Pricing Clarity (Ad Budget vs. Management Fee) &amp; Consultation/Audit Offers
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block font-bold text-slate-700">
                  Management Fee Explanation
                </label>
                <textarea
                  rows={2}
                  value={draft.pricingClarity.managementFeeExplainer}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      pricingClarity: {
                        ...draft.pricingClarity,
                        managementFeeExplainer: e.target.value
                      }
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <label className="block font-bold text-slate-700">
                  Advertising Budget Explanation
                </label>
                <textarea
                  rows={2}
                  value={draft.pricingClarity.adBudgetExplainer}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      pricingClarity: {
                        ...draft.pricingClarity,
                        adBudgetExplainer: e.target.value
                      }
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
              <div className="space-y-2">
                <label className="block font-bold text-slate-700">Consultation Offer Title</label>
                <input
                  type="text"
                  value={draft.consultationOffer.title}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      consultationOffer: { ...draft.consultationOffer, title: e.target.value }
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold"
                />
                <textarea
                  rows={2}
                  value={draft.consultationOffer.subtitle}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      consultationOffer: { ...draft.consultationOffer, subtitle: e.target.value }
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>

              <div className="space-y-2">
                <label className="block font-bold text-slate-700">
                  Free Audit Title &amp; Scope Limitation Note
                </label>
                <input
                  type="text"
                  value={draft.businessAuditOffer.title}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      businessAuditOffer: { ...draft.businessAuditOffer, title: e.target.value }
                    })
                  }
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl font-bold"
                />
                <textarea
                  rows={2}
                  value={draft.businessAuditOffer.scopeLimitations[0] || ''}
                  onChange={(e) => {
                    const next = [...draft.businessAuditOffer.scopeLimitations];
                    next[0] = e.target.value;
                    setDraft({
                      ...draft,
                      businessAuditOffer: {
                        ...draft.businessAuditOffer,
                        scopeLimitations: next
                      }
                    });
                  }}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 4: FAQS (12 QUESTIONS) */}
      {subTab === 'faqs' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-5 shadow-xs text-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-black text-[#101B35]">
                Common Marketing Questions ({draft.faqs.length})
              </h2>
              <p className="text-slate-500">
                Top {draft.homepageFaqLimit} display upfront on Home; remaining questions appear cleanly inside the expandable dropdown and Resources page.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 font-bold text-slate-700">
                <span>Home Initial Count:</span>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={draft.homepageFaqLimit}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      homepageFaqLimit: Math.max(1, Math.min(12, Number(e.target.value) || 4))
                    })
                  }
                  className="w-16 px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-center"
                />
              </label>
              <button
                type="button"
                onClick={addFaq}
                className="px-4 py-2 rounded-xl bg-[#101B35] hover:bg-[#356DFF] text-white font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add FAQ</span>
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {draft.faqs.map((faq, idx) => (
              <div
                key={faq.id}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <select
                    value={faq.category}
                    onChange={(e) => {
                      const next = draft.faqs.map((f, i) =>
                        i === idx
                          ? { ...f, category: e.target.value as CmsFaqItem['category'] }
                          : f
                      );
                      setDraft({ ...draft, faqs: next });
                    }}
                    className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg font-bold text-[#356DFF]"
                  >
                    <option value="General">General</option>
                    <option value="Pricing & Budgets">Pricing &amp; Budgets</option>
                    <option value="Strategy & Channels">Strategy &amp; Channels</option>
                    <option value="Expectations">Expectations</option>
                  </select>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveFaq(idx, -1)}
                      className="p-1.5 bg-white border border-slate-200 rounded-lg disabled:opacity-35 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === draft.faqs.length - 1}
                      onClick={() => moveFaq(idx, 1)}
                      className="p-1.5 bg-white border border-slate-200 rounded-lg disabled:opacity-35 cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          faqs: draft.faqs.filter((_, i) => i !== idx)
                        })
                      }
                      className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <input
                  type="text"
                  value={faq.question}
                  onChange={(e) => {
                    const next = draft.faqs.map((f, i) =>
                      i === idx ? { ...f, question: e.target.value } : f
                    );
                    setDraft({ ...draft, faqs: next });
                  }}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl font-bold"
                />

                <textarea
                  rows={2}
                  value={faq.answer}
                  onChange={(e) => {
                    const next = draft.faqs.map((f, i) =>
                      i === idx ? { ...f, answer: e.target.value } : f
                    );
                    setDraft({ ...draft, faqs: next });
                  }}
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 5: VERIFIED PROOF & CREDIBILITY */}
      {subTab === 'proof' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-5 shadow-xs text-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-black text-[#101B35] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#356DFF]" />
                <span>Verified Proof, Case Studies, Certifications &amp; Reviews</span>
              </h2>
              <p className="text-slate-500 mt-0.5">
                Only published verified items appear on the Home page. When empty, an honest statement of principles is shown instead of fake reviews.
              </p>
            </div>
            <button
              type="button"
              onClick={addProofItem}
              className="px-4 py-2 rounded-xl bg-[#101B35] hover:bg-[#356DFF] text-white font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Verified Proof</span>
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="font-bold text-[#101B35]">
              Honest Fallback Message (Shown When Zero Verified Entries Are Published)
            </div>
            <input
              type="text"
              value={draft.verifiedProof.emptyStateTitle}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  verifiedProof: { ...draft.verifiedProof, emptyStateTitle: e.target.value }
                })
              }
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl font-bold"
            />
            <textarea
              rows={2}
              value={draft.verifiedProof.emptyStateBody}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  verifiedProof: { ...draft.verifiedProof, emptyStateBody: e.target.value }
                })
              }
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl"
            />
          </div>

          {draft.verifiedProof.items.length === 0 ? (
            <div className="p-8 rounded-2xl border border-dashed border-slate-300 text-center text-slate-500">
              No verified client reviews or credentials added yet. Click &ldquo;Add Verified Proof&rdquo; when a real client authorizes publication.
            </div>
          ) : (
            <div className="space-y-3">
              {draft.verifiedProof.items.map((item, idx) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <select
                        value={item.type}
                        onChange={(e) => {
                          const next = draft.verifiedProof.items.map((p, i) =>
                            i === idx
                              ? { ...p, type: e.target.value as CmsVerifiedProofItem['type'] }
                              : p
                          );
                          setDraft({
                            ...draft,
                            verifiedProof: { ...draft.verifiedProof, items: next }
                          });
                        }}
                        className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg font-bold"
                      >
                        <option value="Verified Client Review">Verified Client Review</option>
                        <option value="Verified Case Study">Verified Case Study</option>
                        <option value="Certification">Certification</option>
                        <option value="Team Profile">Team Profile</option>
                        <option value="Partnership">Partnership</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => {
                          const next = draft.verifiedProof.items.map((p, i) =>
                            i === idx ? { ...p, isPublished: !p.isPublished } : p
                          );
                          setDraft({
                            ...draft,
                            verifiedProof: { ...draft.verifiedProof, items: next }
                          });
                        }}
                        className={`px-2.5 py-1 rounded-lg font-bold inline-flex items-center gap-1 cursor-pointer ${
                          item.isPublished
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{item.isPublished ? 'Published Live' : 'Draft Only'}</span>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          verifiedProof: {
                            ...draft.verifiedProof,
                            items: draft.verifiedProof.items.filter((_, i) => i !== idx)
                          }
                        })
                      }
                      className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => {
                        const next = draft.verifiedProof.items.map((p, i) =>
                          i === idx ? { ...p, title: e.target.value } : p
                        );
                        setDraft({
                          ...draft,
                          verifiedProof: { ...draft.verifiedProof, items: next }
                        });
                      }}
                      placeholder="Proof Headline"
                      className="px-3 py-2 bg-white border border-slate-200 rounded-xl font-bold"
                    />
                    <input
                      type="text"
                      value={item.attribution}
                      onChange={(e) => {
                        const next = draft.verifiedProof.items.map((p, i) =>
                          i === idx ? { ...p, attribution: e.target.value } : p
                        );
                        setDraft({
                          ...draft,
                          verifiedProof: { ...draft.verifiedProof, items: next }
                        });
                      }}
                      placeholder="Verified Attribution"
                      className="px-3 py-2 bg-white border border-slate-200 rounded-xl"
                    />
                  </div>

                  <textarea
                    rows={2}
                    value={item.quoteOrSummary}
                    onChange={(e) => {
                      const next = draft.verifiedProof.items.map((p, i) =>
                        i === idx ? { ...p, quoteOrSummary: e.target.value } : p
                      );
                      setDraft({
                        ...draft,
                        verifiedProof: { ...draft.verifiedProof, items: next }
                      });
                    }}
                    placeholder="Verified review quote or summary..."
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
