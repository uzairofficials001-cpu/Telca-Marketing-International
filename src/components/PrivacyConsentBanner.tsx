import React, { useState, useEffect } from 'react';
import { ShieldCheck, Check } from 'lucide-react';
import { setAnalyticsConsent } from '../utils/analytics';

interface PrivacyConsentBannerProps {
  onOpenPrivacy?: () => void;
}

export const PrivacyConsentBanner: React.FC<PrivacyConsentBannerProps> = ({ onOpenPrivacy }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('tm_analytics_consent');
    if (saved !== null) return;

    let shown = false;
    const showBanner = () => {
      if (shown) return;
      shown = true;
      setVisible(true);
    };

    const handleScroll = () => {
      if (window.scrollY > 180) {
        showBanner();
        window.removeEventListener('scroll', handleScroll);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Delay banner slightly past initial hero paint so it never covers hero LCP on arrival
    const timer = window.setTimeout(showBanner, 7500);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.clearTimeout(timer);
    };
  }, []);

  if (!visible) return null;

  const handleAccept = () => {
    setAnalyticsConsent(true);
    setVisible(false);
  };

  const handleDecline = () => {
    setAnalyticsConsent(false);
    setVisible(false);
  };

  return (
    <aside
      aria-label="Privacy & Cookie Preferences"
      className="fixed bottom-36 left-3 right-3 sm:bottom-5 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-[min(460px,calc(100vw-11rem))] z-40 bg-[#101B35]/95 backdrop-blur-md text-white p-4 sm:p-5 rounded-2xl border border-slate-700/80 shadow-2xl animate-telca-fade"
    >
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-xl bg-[#356DFF]/20 text-blue-300 flex items-center justify-center shrink-0 mt-0.5 border border-[#356DFF]/30">
          <ShieldCheck className="w-4 h-4" />
        </div>
        <div className="space-y-1 text-xs">
          <h2 className="font-bold text-sm text-white">Privacy &amp; Cookie Preferences</h2>
          <p className="text-slate-200 leading-relaxed text-[11px]">
            We use essential security cookies and privacy-preserving, first-party analytics to measure service engagement. No personal data is sold to third parties.
          </p>
          <div className="pt-1">
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="text-blue-300 hover:text-white hover:underline font-semibold text-[11px] py-0.5"
            >
              Read our Privacy Policy &rarr;
            </button>
          </div>
        </div>
      </div>

      <div className="mt-3.5 pt-3 border-t border-slate-800 flex items-center justify-end gap-2 text-xs">
        <button
          type="button"
          onClick={handleDecline}
          className="px-3.5 py-2 rounded-xl text-slate-200 hover:text-white hover:bg-white/10 transition-colors text-[11px] font-semibold"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={handleAccept}
          className="px-4 py-2 bg-[#356DFF] hover:bg-blue-600 text-white rounded-xl font-bold transition-all shadow-md text-[11px] flex items-center gap-1.5"
        >
          <Check className="w-3.5 h-3.5" />
          <span>Accept Analytics</span>
        </button>
      </div>
    </aside>
  );
};
