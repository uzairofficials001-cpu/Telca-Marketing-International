import React from 'react';
import { PageId } from '../types';
import { ArrowUpRight, Globe, Shield, Clock } from 'lucide-react';
import { MEDIA_ASSETS } from '../utils/mediaAssets';
import { SocialChannelIcon } from './SocialChannelIcon';
import {
  buildWhatsAppChatUrl,
  formatWhatsAppDisplay,
  getActiveWhatsAppNumber,
  syncWhatsAppConfigFromServer
} from '../utils/whatsapp';

import { fetchSocialsOnce } from '../utils/backendSupport';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: () => void;
  onOpenAudit?: () => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenConsultation,
  onOpenAudit,
  onOpenLegal
}) => {
  const currentYear = new Date().getFullYear();
  const [socials, setSocials] = React.useState<any[]>([]);
  const [waNumber, setWaNumber] = React.useState<string>(() => getActiveWhatsAppNumber());

  React.useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => {
      void fetchSocialsOnce().then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setSocials(data);
        }
      });
      void syncWhatsAppConfigFromServer().then((num) => {
        if (active) setWaNumber(num);
      });
    }, 1800);
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, []);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#101B35] text-slate-300 border-t border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-slate-800/80">
          
          {/* Column 1 & 2: Brand & Positioning */}
          <div className="lg:col-span-2 space-y-4">
            <div className="inline-block p-2 bg-white rounded-xl shadow-md">
              <img 
                src={MEDIA_ASSETS.telcaLogoTrimmed} 
                alt="TELCA MARKETING" 
                width={150}
                height={44}
                decoding="async"
                className="h-8 sm:h-9 w-auto object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = MEDIA_ASSETS.telcaLogoFallback;
                }}
              />
            </div>
            
            <p className="text-sm text-slate-300 max-w-md leading-relaxed">
              We help businesses attract the right audience, generate quality leads, increase sales and improve their marketing operations through strategic advertising, creative content and intelligent automation.
            </p>

            <div className="pt-2 space-y-2 text-xs text-slate-300">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span className="text-slate-300 font-semibold">Brand Philosophy:</span>
                <span className="text-white font-medium">Your Business. Your Goals. Our Strategy.</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span className="text-slate-300 font-semibold">Brand Tagline:</span>
                <span className="text-slate-200 italic">&ldquo;Turning Marketing Into Measurable Growth.&rdquo;</span>
              </div>
            </div>

            {/* Target International Markets Notice */}
            <div className="pt-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                <Globe className="w-3.5 h-3.5 text-blue-300" />
                <span>Primary International Markets</span>
              </div>
              <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs text-slate-300">
                <span>United States</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>United Kingdom</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>United Arab Emirates</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>Australia</span>
                <span aria-hidden="true" className="text-slate-500">·</span>
                <span>International Growth Markets</span>
              </div>
            </div>
          </div>

          {/* Column 3: Navigation */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => handleNav('home')}
                  className="hover:text-white transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('approach')}
                  className="hover:text-white transition-colors"
                >
                  Our Approach
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('pricing')}
                  className="hover:text-white transition-colors"
                >
                  Pricing &amp; Bundles
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('about')}
                  className="hover:text-white transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('work')}
                  className="hover:text-white transition-colors"
                >
                  Our Work
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('insights')}
                  className="hover:text-white transition-colors"
                >
                  Resources &amp; FAQs
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('contact')}
                  className="hover:text-white transition-colors"
                >
                  Contact &amp; Inquiries
                </button>
              </li>
              <li className="pt-2">
                <button
                  onClick={onOpenConsultation}
                  className="inline-flex items-center gap-1 py-1 text-blue-300 hover:text-white font-medium transition-colors"
                >
                  <span>Book Consultation</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </li>
              {onOpenAudit && (
                <li>
                  <button
                    onClick={onOpenAudit}
                    className="inline-flex items-center gap-1 py-1 text-slate-200 hover:text-blue-300 font-medium transition-colors"
                  >
                    <span>Request Free Audit</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Column 4: Services */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Our Services
            </h2>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => handleNav('services')}
                  className="text-blue-300 hover:text-white font-semibold transition-colors text-left"
                >
                  All Services Directory (13)
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('service-paid-advertising')}
                  className="hover:text-white transition-colors text-left"
                >
                  Paid Advertising
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('service-creative-production')}
                  className="hover:text-white transition-colors text-left"
                >
                  Creative Production
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('service-social-media')}
                  className="hover:text-white transition-colors text-left"
                >
                  Social Media Management
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('service-email-marketing')}
                  className="hover:text-white transition-colors text-left"
                >
                  Email Marketing
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('service-ai-automation')}
                  className="hover:text-white transition-colors text-left"
                >
                  AI &amp; Automation
                </button>
              </li>
            </ul>
          </div>

          {/* Column 5: Inquiries & Social Placeholders */}
          <div className="space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Client Inquiries
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              We respond to all new client inquiries within 1 business day across global time zones.
            </p>

            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2">
                <Clock className="w-3.5 h-3.5 text-slate-300 shrink-0 mt-0.5" />
                <span className="text-slate-200">
                  Business Hours: Monday – Friday (Global coverage: US, UK, UAE &amp; AU time zones)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-slate-300 shrink-0" />
                <span className="text-slate-200">
                  Official Inquiries via Secure Contact Portal
                </span>
              </div>
              <div className="pt-1">
                <a
                  href={buildWhatsAppChatUrl('Hello Telca Marketing Team, I would like to discuss marketing services.', waNumber)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 text-emerald-200 hover:text-white text-xs font-semibold transition-colors"
                >
                  <SocialChannelIcon platform="whatsapp" sizeClass="w-5 h-5" roundedClass="rounded-md" />
                  <span>WhatsApp Desk: {formatWhatsAppDisplay(waNumber)}</span>
                </a>
              </div>
            </div>

            {/* Social Media Channels */}
            <div className="pt-2">
              <div className="text-[11px] font-semibold text-slate-300 uppercase tracking-wider mb-3">
                Connect With Us (Official Channels)
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {(socials.length > 0 ? socials : [
                  { id: 'soc_whatsapp', platform: 'whatsapp', name: 'WhatsApp', url: buildWhatsAppChatUrl('Hello Telca Marketing Team, I would like to learn more about your services.', waNumber) },
                  { id: 'soc_linkedin', platform: 'linkedin', name: 'LinkedIn', url: 'https://linkedin.com/company/telcamarketing' },
                  { id: 'soc_instagram', platform: 'instagram', name: 'Instagram', url: 'https://instagram.com/telcamarketing' },
                  { id: 'soc_facebook', platform: 'facebook', name: 'Facebook', url: 'https://facebook.com/telcamarketing' }
                ]).map((soc: any) => {
                  const targetUrl =
                    (soc.platform || '').toLowerCase() === 'whatsapp'
                      ? buildWhatsAppChatUrl('Hello Telca Marketing Team, I would like to discuss marketing services.', waNumber)
                      : soc.url;
                  return (
                    <a
                      key={soc.id || soc.name}
                      href={targetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={soc.name}
                      aria-label={soc.name}
                      className="group inline-flex items-center justify-center rounded-xl p-1 bg-white/10 hover:bg-white/20 ring-1 ring-white/15 hover:ring-white/40 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#356DFF]"
                    >
                      <SocialChannelIcon
                        platform={soc.platform}
                        name={soc.name}
                        sizeClass="w-8 h-8"
                        roundedClass="rounded-lg"
                      />
                    </a>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Bar: Legal & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300 text-center sm:text-left">
          <div>
            &copy; {currentYear} Telca Marketing. All rights reserved. Registered Performance &amp; Growth Agency.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 gap-y-2">
            <button
              onClick={() => onOpenLegal('privacy')}
              className="py-1 text-slate-200 hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true" className="text-slate-500">·</span>
            <button
              onClick={() => onOpenLegal('terms')}
              className="py-1 text-slate-200 hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </button>
            <span aria-hidden="true" className="text-slate-500">·</span>
            <button
              onClick={() => handleNav('contact')}
              className="py-1 text-slate-200 hover:text-white transition-colors"
            >
              Agency Inquiries
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
