/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { PageId, InsightArticle } from './types';
import { servicesData } from './data/servicesData';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import { BusinessAuditModal } from './components/BusinessAuditModal';
import { PrivacyConsentBanner } from './components/PrivacyConsentBanner';
import { LegalModal } from './components/LegalModal';
import { ArticleModal } from './components/ArticleModal';
import { AuthModal } from './components/AuthModal';
import { TimedAuthPopup } from './components/TimedAuthPopup';
import { initVisitorSession, trackEvent, trackButtonClick, trackPageTime } from './utils/analytics';
import { collection, limit, onSnapshot, orderBy, query } from 'firebase/firestore';
import { db } from './firebase';
import { buildWhatsAppForwardUrl, playAlertChime, showLocalDeviceNotification } from './utils/enquiryBridge';
import { getStaticNotificationConfig } from './data/adminFallbackData';
import { BellRing, X } from 'lucide-react';
import { BotpressChatbotLauncher } from './components/BotpressChatbotLauncher';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { DEFAULT_WHATSAPP_E164, syncWhatsAppConfigFromServer } from './utils/whatsapp';

import { HomePage } from './pages/HomePage';
import { PricingPage } from './pages/PricingPage';
import { AllServicesPage } from './pages/AllServicesPage';
import { ServicePage } from './pages/ServicePage';
import { ApproachPage } from './pages/ApproachPage';
import { AboutPage } from './pages/AboutPage';
import { WorkPage } from './pages/WorkPage';
import { InsightsPage } from './pages/InsightsPage';
import { ContactPage } from './pages/ContactPage';
import { AdminPage } from './pages/AdminPage';
import { setCmsDraftPreview, useCmsContent } from './utils/cmsContent';

function AppContent() {
  // Sync state with URL hash
  const getPageFromHash = (): PageId => {
    const rawHash = window.location.hash.replace('#', '').trim();
    const hash = rawHash.split('?')[0];
    if (!hash || hash === 'home') return 'home';
    if (hash === 'services') return 'services';
    if (hash === 'approach') return 'approach';
    if (hash === 'pricing' || hash === 'bundles') return 'pricing';
    if (hash === 'about') return 'about';
    if (hash === 'work' || hash === 'portfolio') return 'work';
    if (hash === 'insights' || hash === 'resources' || hash === 'blog') return 'insights';
    if (hash === 'contact') return 'contact';
    if (hash === 'admin') return 'admin';

    if (hash.startsWith('services/')) {
      const sub = hash.replace('services/', '');
      if (sub === 'paid-advertising') return 'service-paid-advertising';
      if (sub === 'creative-production') return 'service-creative-production';
      if (sub === 'social-media') return 'service-social-media';
      if (sub === 'email-marketing') return 'service-email-marketing';
      if (sub === 'ai-automation') return 'service-ai-automation';
    }

    if (hash.startsWith('service-')) {
      return hash as PageId;
    }

    return 'home';
  };

  const [currentPage, setCurrentPage] = useState<PageId>(getPageFromHash);
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);
  const [defaultConsultationService, setDefaultConsultationService] = useState<string | undefined>(undefined);
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<InsightArticle | null>(null);
  const [selectedCaseStudyId, setSelectedCaseStudyId] = useState<string | null>(null);

  // Auth modal state
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'signin' | 'signup' | 'forgot'>('signin');
  const { isDraftPreview } = useCmsContent();
  const { user } = useAuth();
  const [liveEnquiryAlert, setLiveEnquiryAlert] = useState<{
    referenceId: string;
    fullName: string;
    serviceRequired: string;
    phone?: string;
    type: string;
  } | null>(null);
  const enquirySnapshotInitializedRef = useRef(false);
  const seenEnquiryIdsRef = useRef<Set<string>>(new Set());

  // Real-time phone/browser enquiry watcher for verified Owner Admin (works on Netlify & Express)
  useEffect(() => {
    if (!user || user.role !== 'admin') {
      enquirySnapshotInitializedRef.current = false;
      seenEnquiryIdsRef.current.clear();
      return;
    }

    const q = query(collection(db, 'enquiries'), orderBy('createdAt', 'desc'), limit(20));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        if (!enquirySnapshotInitializedRef.current) {
          snapshot.docs.forEach((d) => seenEnquiryIdsRef.current.add(d.id));
          enquirySnapshotInitializedRef.current = true;
          return;
        }

        snapshot.docChanges().forEach((change) => {
          if (change.type === 'added' && !seenEnquiryIdsRef.current.has(change.doc.id)) {
            seenEnquiryIdsRef.current.add(change.doc.id);
            const data = change.doc.data() as any;
            const alertItem = {
              referenceId: String(data.referenceId || change.doc.id),
              fullName: String(data.fullName || 'Website Visitor'),
              serviceRequired: String(data.serviceRequired || 'Marketing Enquiry'),
              phone: data.phone ? String(data.phone) : undefined,
              type: String(data.type || 'contact')
            };

            setLiveEnquiryAlert(alertItem);
            playAlertChime();
            void showLocalDeviceNotification({
              title: `New Website Enquiry (${alertItem.referenceId})`,
              body: `${alertItem.fullName} · ${alertItem.serviceRequired}${alertItem.phone ? ` · ${alertItem.phone}` : ''}`,
              url: `/#admin?tab=enquiries&open=${encodeURIComponent(alertItem.referenceId)}`,
              tag: `enq-${alertItem.referenceId}`
            });
          }
        });
      },
      (err) => {
        console.warn('Enquiry live watcher skipped:', err?.message || err);
      }
    );

    return () => unsubscribe();
  }, [user]);

  // Initialize privacy-respecting visitor session on mount
  useEffect(() => {
    initVisitorSession();
    void syncWhatsAppConfigFromServer();
    const params = new URLSearchParams(window.location.search);
    if (params.get('mode') === 'resetPassword' && params.get('oobCode')) {
      setAuthModalMode('forgot');
      setAuthModalOpen(true);
    }
  }, []);

  // Sync hash changes (back/forward browser navigation)
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // First-party real analytics event & journey tracking (Page views & time spent)
  useEffect(() => {
    const pageStartTime = Date.now();
    trackEvent('pageview', `Visited ${currentPage} page`, currentPage);

    // Heartbeat every 20 seconds to record continuous engaged time on long sessions
    const interval = setInterval(() => {
      const seconds = Math.round((Date.now() - pageStartTime) / 1000);
      if (seconds >= 20 && seconds % 20 === 0) {
        trackPageTime(currentPage, seconds);
      }
    }, 20000);

    return () => {
      clearInterval(interval);
      const totalSeconds = Math.round((Date.now() - pageStartTime) / 1000);
      if (totalSeconds >= 2) {
        trackPageTime(currentPage, totalSeconds);
      }
    };
  }, [currentPage]);

  // Track button interactions across the website
  useEffect(() => {
    const handleGlobalClick = (e: MouseEvent) => {
      const btn = (e.target as HTMLElement)?.closest('button, a[href]');
      if (btn) {
        const text = btn.textContent?.trim().slice(0, 45) || btn.getAttribute('aria-label') || btn.getAttribute('title');
        if (text && text.length > 1 && !['Close', 'X', 'Done'].includes(text)) {
          trackButtonClick(text, currentPage);
        }
      }
    };
    document.addEventListener('click', handleGlobalClick, { passive: true });
    return () => document.removeEventListener('click', handleGlobalClick);
  }, [currentPage]);

  const navigateTo = (pageId: PageId) => {
    setCurrentPage(pageId);
    let targetHash: string = pageId;
    if (pageId.startsWith('service-')) {
      targetHash = `services/${pageId.replace('service-', '')}`;
    }
    window.location.hash = targetHash;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenConsultation = (serviceName?: string) => {
    setDefaultConsultationService(serviceName);
    setConsultationModalOpen(true);
  };

  const handleOpenAuth = (mode: 'signin' | 'signup' | 'forgot' = 'signin') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const handleSelectCaseStudyFromHome = (studyId: string) => {
    setSelectedCaseStudyId(studyId);
    navigateTo('work');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomePage
            onNavigate={navigateTo}
            onOpenConsultation={handleOpenConsultation}
            onOpenAudit={() => setAuditModalOpen(true)}
            onSelectCaseStudy={handleSelectCaseStudyFromHome}
          />
        );

      case 'pricing':
        return (
          <PricingPage
            onNavigate={navigateTo}
            onOpenConsultation={handleOpenConsultation}
          />
        );

      case 'services':
        return (
          <AllServicesPage
            onNavigate={navigateTo}
            onOpenConsultation={handleOpenConsultation}
            onOpenAudit={() => setAuditModalOpen(true)}
          />
        );

      case 'approach':
        return (
          <ApproachPage
            onNavigate={navigateTo}
            onOpenConsultation={handleOpenConsultation}
            onOpenAudit={() => setAuditModalOpen(true)}
          />
        );

      case 'service-paid-advertising':
        return (
          <ServicePage
            service={servicesData['paid-advertising']}
            onNavigate={navigateTo}
            onOpenConsultation={handleOpenConsultation}
            onOpenAudit={() => setAuditModalOpen(true)}
          />
        );

      case 'service-creative-production':
        return (
          <ServicePage
            service={servicesData['creative-production']}
            onNavigate={navigateTo}
            onOpenConsultation={handleOpenConsultation}
            onOpenAudit={() => setAuditModalOpen(true)}
          />
        );

      case 'service-social-media':
        return (
          <ServicePage
            service={servicesData['social-media']}
            onNavigate={navigateTo}
            onOpenConsultation={handleOpenConsultation}
            onOpenAudit={() => setAuditModalOpen(true)}
          />
        );

      case 'service-email-marketing':
        return (
          <ServicePage
            service={servicesData['email-marketing']}
            onNavigate={navigateTo}
            onOpenConsultation={handleOpenConsultation}
            onOpenAudit={() => setAuditModalOpen(true)}
          />
        );

      case 'service-ai-automation':
        return (
          <ServicePage
            service={servicesData['ai-automation']}
            onNavigate={navigateTo}
            onOpenConsultation={handleOpenConsultation}
            onOpenAudit={() => setAuditModalOpen(true)}
          />
        );

      case 'about':
        return (
          <AboutPage
            onNavigate={navigateTo}
            onOpenConsultation={() => handleOpenConsultation()}
          />
        );

      case 'work':
        return (
          <WorkPage
            onNavigate={navigateTo}
            onOpenConsultation={handleOpenConsultation}
            selectedCaseStudyId={selectedCaseStudyId}
            onClearSelectedCaseStudy={() => setSelectedCaseStudyId(null)}
          />
        );

      case 'insights':
        return (
          <InsightsPage
            onNavigate={navigateTo}
            onOpenConsultation={() => handleOpenConsultation()}
            onSelectArticle={(art) => setSelectedArticle(art)}
          />
        );

      case 'contact':
        return (
          <ContactPage
            onNavigate={navigateTo}
            onOpenLegal={(type) => setLegalModalType(type)}
          />
        );

      case 'admin':
        return (
          <AdminPage
            onNavigateHome={() => navigateTo('home')}
            onOpenAuth={handleOpenAuth}
          />
        );

      default:
        return (
          <HomePage
            onNavigate={navigateTo}
            onOpenConsultation={handleOpenConsultation}
            onOpenAudit={() => setAuditModalOpen(true)}
            onSelectCaseStudy={handleSelectCaseStudyFromHome}
          />
        );
    }
  };

  const isModalActive = 
    consultationModalOpen || 
    auditModalOpen ||
    legalModalType !== null || 
    selectedArticle !== null || 
    authModalOpen;

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FC] text-[#202A3A]">
      {isDraftPreview && currentPage !== 'admin' && (
        <div className="bg-amber-500 text-slate-950 px-4 py-2 text-xs font-bold flex flex-wrap items-center justify-center gap-3 z-50">
          <span>CMS Draft Preview Active — Changes are visible only in this browser session until published.</span>
          <button
            type="button"
            onClick={() => navigateTo('admin')}
            className="px-3 py-1 rounded-lg bg-[#101B35] text-white hover:bg-[#356DFF] transition-colors cursor-pointer"
          >
            Return to Admin CMS
          </button>
          <button
            type="button"
            onClick={() => setCmsDraftPreview(null)}
            className="px-3 py-1 rounded-lg bg-white/90 text-slate-900 hover:bg-white transition-colors cursor-pointer"
          >
            Exit Preview
          </button>
        </div>
      )}

      {/* Navigation Bar (hidden on dedicated admin page for full workspace view) */}
      {currentPage !== 'admin' && (
        <Navbar
          currentPage={currentPage}
          onNavigate={navigateTo}
          onOpenConsultation={() => handleOpenConsultation()}
          onOpenAudit={() => setAuditModalOpen(true)}
          onOpenAuth={handleOpenAuth}
        />
      )}

      {/* Main Page Content */}
      <main className="flex-1">
        {renderCurrentPage()}
      </main>

      {/* Footer (hidden on admin page) */}
      {currentPage !== 'admin' && (
        <Footer
          onNavigate={navigateTo}
          onOpenConsultation={() => handleOpenConsultation()}
          onOpenAudit={() => setAuditModalOpen(true)}
          onOpenLegal={(type) => setLegalModalType(type)}
        />
      )}

      {/* Modals & Overlays */}
      <ConsultationModal
        isOpen={consultationModalOpen}
        onClose={() => setConsultationModalOpen(false)}
        defaultService={defaultConsultationService}
      />

      <BusinessAuditModal
        isOpen={auditModalOpen}
        onClose={() => setAuditModalOpen(false)}
        onSwitchToConsultation={() => {
          setAuditModalOpen(false);
          handleOpenConsultation();
        }}
      />

      <LegalModal
        isOpen={legalModalType !== null}
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onOpenConsultation={() => handleOpenConsultation()}
      />

      <AuthModal
        isOpen={authModalOpen}
        initialMode={authModalMode}
        onClose={() => setAuthModalOpen(false)}
      />

      {/* Privacy Consent Banner */}
      <PrivacyConsentBanner onOpenPrivacy={() => setLegalModalType('privacy')} />

      {/* Animated Left-Side Botpress Mascot Chatbot Launcher */}
      <BotpressChatbotLauncher />

      {/* Clean Right-Side Floating WhatsApp Launcher (+92 337 4738403) */}
      <FloatingWhatsAppButton
        currentPage={currentPage}
        hidden={currentPage === 'admin' || isModalActive || Boolean(liveEnquiryAlert)}
      />

      {/* Timed Non-intrusive Visitor Community Popup (45 seconds) */}
      <TimedAuthPopup
        currentRoute={currentPage}
        isModalOpen={isModalActive}
        onOpenAuth={handleOpenAuth}
      />

      {/* Live Website Enquiry Alert Toast for Signed-in Owner Admin */}
      {liveEnquiryAlert && user?.role === 'admin' && (() => {
        const savedPhones = getStaticNotificationConfig()?.phoneNumbers || [];
        const primaryPhone = savedPhones[0]?.number || DEFAULT_WHATSAPP_E164;
        const waHref = primaryPhone
          ? buildWhatsAppForwardUrl(
              primaryPhone,
              `New Telca Enquiry (${liveEnquiryAlert.referenceId}): ${liveEnquiryAlert.fullName} — ${liveEnquiryAlert.serviceRequired}${liveEnquiryAlert.phone ? ` | Client Phone: ${liveEnquiryAlert.phone}` : ''}`
            )
          : '';
        return (
          <div className="fixed bottom-4 right-4 z-[60] max-w-sm w-[calc(100vw-2rem)] bg-[#101B35] text-white rounded-2xl shadow-2xl border border-blue-400/30 p-4 space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-extrabold text-blue-300 uppercase tracking-wider">
                <BellRing className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>New Enquiry · {liveEnquiryAlert.referenceId}</span>
              </div>
              <button
                type="button"
                onClick={() => setLiveEnquiryAlert(null)}
                className="text-slate-400 hover:text-white p-0.5"
                aria-label="Dismiss alert"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-xs text-slate-100 leading-relaxed">
              <strong className="text-white">{liveEnquiryAlert.fullName}</strong> requested{' '}
              <strong className="text-blue-200">{liveEnquiryAlert.serviceRequired}</strong>
              {liveEnquiryAlert.phone ? ` (${liveEnquiryAlert.phone})` : ''}.
            </div>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  window.location.hash = `admin?tab=enquiries&open=${encodeURIComponent(liveEnquiryAlert.referenceId)}`;
                  setCurrentPage('admin');
                  setLiveEnquiryAlert(null);
                }}
                className="px-3 py-1.5 rounded-lg bg-[#356DFF] hover:bg-blue-500 text-white text-[11px] font-bold transition-colors"
              >
                Open Enquiry
              </button>
              {waHref && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold transition-colors"
                >
                  Send to Phone WhatsApp
                </a>
              )}
            </div>
          </div>
        );
      })()}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
