import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import {
  buildWhatsAppChatUrl,
  formatWhatsAppDisplay,
  getActiveWhatsAppNumber,
  syncWhatsAppConfigFromServer
} from '../utils/whatsapp';
import { trackButtonClick } from '../utils/analytics';
import { SOCIAL_ICON_ASSETS } from '../utils/mediaAssets';

interface FloatingWhatsAppButtonProps {
  currentPage: string;
  hidden?: boolean;
}

export const FloatingWhatsAppButton: React.FC<FloatingWhatsAppButtonProps> = ({
  currentPage,
  hidden = false
}) => {
  const [waNumber, setWaNumber] = useState<string>(() => getActiveWhatsAppNumber());
  const [isHovered, setIsHovered] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    void syncWhatsAppConfigFromServer().then((num) => setWaNumber(num));
    const handleUpdate = (e: Event) => {
      const detail = (e as CustomEvent)?.detail;
      if (detail?.number) {
        setWaNumber(detail.number);
      } else {
        setWaNumber(getActiveWhatsAppNumber());
      }
    };
    window.addEventListener('telca:whatsapp-updated', handleUpdate);
    return () => window.removeEventListener('telca:whatsapp-updated', handleUpdate);
  }, []);

  if (hidden || currentPage === 'admin') {
    return null;
  }

  const pageLabel = currentPage.startsWith('service-')
    ? currentPage.replace('service-', '').replace(/-/g, ' ')
    : currentPage === 'pricing'
      ? 'Pricing & Custom Bundles'
      : currentPage === 'contact'
        ? 'Contact & Strategy'
        : 'Telca Marketing Services';

  const href = buildWhatsAppChatUrl(
    `Hello Telca Marketing Team, I'm browsing ${pageLabel} and would like to discuss marketing growth for my business.`,
    waNumber
  );

  return (
    <div
      className="fixed bottom-20 right-4 sm:bottom-24 sm:right-6 z-40 flex items-center gap-2.5 select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {isHovered && (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackButtonClick('Floating WhatsApp Callout', currentPage)}
          className="hidden sm:flex items-center gap-2 rounded-xl bg-white/95 backdrop-blur-md px-3.5 py-2 shadow-[0_12px_30px_-8px_rgba(16,27,53,0.22)] border border-emerald-200 text-left transition-colors hover:border-emerald-400 animate-telca-wa-callout"
        >
          <div>
            <p className="text-[11px] font-bold text-[#101B35] leading-snug whitespace-nowrap">
              Chat on WhatsApp
            </p>
            <p className="text-[10px] font-mono text-emerald-700 leading-snug whitespace-nowrap tabular-nums">
              {formatWhatsAppDisplay(waNumber)}
            </p>
          </div>
        </a>
      )}

      {/* Smooth Animated Round WhatsApp Launcher */}
      <div className="relative animate-telca-bot-float">
        {/* Ambient expanding emerald ripple halo */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 rounded-full bg-gradient-to-tr from-[#25D366]/40 to-[#34D399]/30 animate-telca-bot-ripple"
        />

        {/* Slow rotating emerald aura ring */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[2.5px] rounded-full bg-gradient-to-tr from-[#0F5132] via-[#25D366] to-[#6EE7B7] opacity-95 animate-telca-bot-orbit"
        />

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat on WhatsApp with Telca Marketing (${formatWhatsAppDisplay(waNumber)})`}
          onClick={() => trackButtonClick('Floating WhatsApp Button', currentPage)}
          className="group relative flex h-[48px] w-[48px] sm:h-[54px] sm:w-[54px] items-center justify-center rounded-full bg-white p-[2.5px] shadow-[0_12px_28px_-6px_rgba(22,163,74,0.45)] ring-2 ring-white/90 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-400/50 overflow-hidden"
        >
          <div className="relative flex h-full w-full items-center justify-center rounded-full bg-[#25D366] overflow-hidden">
            {!logoError ? (
              <img
                src={SOCIAL_ICON_ASSETS.whatsapp}
                alt="WhatsApp"
                width={54}
                height={54}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-[112%] w-[112%] object-cover animate-telca-bot-wave transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
              />
            ) : (
              <MessageCircle className="w-6 h-6 text-white stroke-[2.2] animate-telca-bot-wave" />
            )}
          </div>
        </a>
      </div>
    </div>
  );
};
