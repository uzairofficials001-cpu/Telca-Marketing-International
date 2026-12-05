import React, { useEffect, useRef, useState } from 'react';
import { MessageSquare, X } from 'lucide-react';

declare global {
  interface Window {
    botpress?: {
      on?: (event: string, listener: (payload?: unknown) => void) => () => void;
      config?: (options: { configuration?: Record<string, unknown>; user?: Record<string, unknown> }) => void;
      open?: () => void;
      close?: () => void;
      toggle?: () => void;
      hideMessagePreview?: () => void;
      state?: string;
      configuration?: Record<string, unknown>;
    };
  }
}

const LAUNCHER_ELEMENT_ID = 'telca-botpress-launcher';
const SHADOW_STYLE_ID = 'telca-botpress-left-override';
const MASCOT_LOCAL_PATH = '/assets/aistudio/Telca_Marketing_Robot_Mascot_98e1d053.png';

const BOTPRESS_SHADOW_LEFT_CSS = `
  .bpFabWrapper {
    display: none !important;
    left: 24px !important;
    right: auto !important;
  }
  .bpWebchat,
  .bpCustomToggleWebchat,
  .bpFABWebchat {
    left: 0 !important;
    right: auto !important;
    transform-origin: bottom left !important;
    border: 1px solid rgba(53, 109, 255, 0.22) !important;
    box-shadow: 0 24px 60px -12px rgba(16, 27, 53, 0.32), 0 0 0 1px rgba(56, 189, 248, 0.14) !important;
  }
  @media (min-width: 768px) {
    .bpWebchat,
    .bpCustomToggleWebchat,
    .bpFABWebchat {
      left: 24px !important;
      right: auto !important;
      bottom: 108px !important;
      max-height: min(630px, calc(100vh - 132px)) !important;
      height: min(630px, calc(100vh - 132px)) !important;
      transform-origin: bottom left !important;
    }
    .bpWebchat.bpWebchatExpanded {
      left: 24px !important;
      right: auto !important;
      bottom: 108px !important;
      height: min(760px, calc(100vh - 132px)) !important;
    }
  }
  .bpMessagePreview {
    left: 24px !important;
    right: auto !important;
  }
  @media (max-width: 480px) {
    .bpMessagePreview {
      left: 8px !important;
      right: auto !important;
    }
  }
  .bpWebchat[data-open="true"] {
    animation: telcaDrawerSlideIn 0.26s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }
  @keyframes telcaDrawerSlideIn {
    0% {
      opacity: 0;
      transform: translate3d(0, 14px, 0) scale(0.95);
    }
    100% {
      opacity: 1;
      transform: translate3d(0, 0, 0) scale(1);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .bpWebchat[data-open="true"] {
      animation: none !important;
    }
  }
`;

function injectLeftStylesIntoShadowTrees(onOpenStateDetected: (open: boolean) => void) {
  const containers = document.querySelectorAll('.bpChatContainer');
  containers.forEach((container) => {
    const walkAndStyle = (rootNode: Element | ShadowRoot) => {
      const elements = rootNode.querySelectorAll('*');
      elements.forEach((el) => {
        if (el instanceof HTMLElement && el.shadowRoot) {
          const shadow = el.shadowRoot;
          if (!shadow.getElementById(SHADOW_STYLE_ID)) {
            const styleEl = document.createElement('style');
            styleEl.id = SHADOW_STYLE_ID;
            styleEl.textContent = BOTPRESS_SHADOW_LEFT_CSS;
            shadow.appendChild(styleEl);
          }

          const webchatEl = shadow.querySelector('[data-name="webchat"]');
          if (webchatEl) {
            onOpenStateDetected(webchatEl.getAttribute('data-open') === 'true');
          }

          walkAndStyle(shadow);
        }
      });
    };

    if (container instanceof HTMLElement && container.shadowRoot) {
      const shadow = container.shadowRoot;
      if (!shadow.getElementById(SHADOW_STYLE_ID)) {
        const styleEl = document.createElement('style');
        styleEl.id = SHADOW_STYLE_ID;
        styleEl.textContent = BOTPRESS_SHADOW_LEFT_CSS;
        shadow.appendChild(styleEl);
      }
    }

    walkAndStyle(container);
  });
}

export const BotpressChatbotLauncher: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);
  const [greetingDismissed, setGreetingDismissed] = useState(false);
  const [imgError, setImgError] = useState(false);
  const configuredRef = useRef(false);

  // Brief friendly peek after initial page settle without cluttering first paint
  useEffect(() => {
    const showTimer = window.setTimeout(() => {
      setShowGreeting(true);
    }, 2800);
    const autoHideTimer = window.setTimeout(() => {
      setShowGreeting(false);
    }, 10500);

    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(autoHideTimer);
    };
  }, []);

  useEffect(() => {
    const mascotAbsoluteUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${MASCOT_LOCAL_PATH}`
        : MASCOT_LOCAL_PATH;

    const applyLeftConfig = () => {
      const bp = window.botpress;
      if (!bp?.config) return false;

      const currentToggleId = bp.configuration?.toggleChatId;
      const currentAvatar = bp.configuration?.botAvatar;
      if (!configuredRef.current || currentToggleId !== LAUNCHER_ELEMENT_ID || currentAvatar !== mascotAbsoluteUrl) {
        bp.config({
          configuration: {
            toggleChatId: LAUNCHER_ELEMENT_ID,
            botAvatar: mascotAbsoluteUrl,
            fabImage: mascotAbsoluteUrl,
            additionalStylesheet: BOTPRESS_SHADOW_LEFT_CSS
          }
        });
        configuredRef.current = true;
      }
      return true;
    };

    let unsubscribeInit: (() => void) | undefined;
    let unsubscribeVis: (() => void) | undefined;
    let unsubscribeReady: (() => void) | undefined;

    const bindBotpressEvents = () => {
      const bp = window.botpress;
      if (!bp) return false;

      applyLeftConfig();

      if (typeof bp.on === 'function') {
        unsubscribeInit?.();
        unsubscribeVis?.();
        unsubscribeReady?.();

        unsubscribeInit = bp.on('webchat:initialized', () => {
          configuredRef.current = false;
          applyLeftConfig();
          window.setTimeout(() => injectLeftStylesIntoShadowTrees(setIsOpen), 80);
        });

        unsubscribeReady = bp.on('webchat:ready', () => {
          applyLeftConfig();
          injectLeftStylesIntoShadowTrees(setIsOpen);
        });

        unsubscribeVis = bp.on('webchatVisibility', (payload: any) => {
          if (payload && typeof payload.visibility === 'boolean') {
            setIsOpen(payload.visibility);
          } else {
            setIsOpen(window.botpress?.state === 'opened');
          }
        });
      }

      if (bp.state) {
        setIsOpen(bp.state === 'opened');
      }

      return true;
    };

    bindBotpressEvents();

    // Poll briefly while external deferred Botpress scripts finish initializing
    let attempts = 0;
    const pollInterval = window.setInterval(() => {
      attempts += 1;
      const bound = bindBotpressEvents();
      injectLeftStylesIntoShadowTrees((open) => setIsOpen(open));
      if (bound && configuredRef.current && attempts > 20) {
        window.clearInterval(pollInterval);
      } else if (attempts >= 80) {
        window.clearInterval(pollInterval);
      }
    }, 250);

    // Keep shadow DOM styles and open/closed state synchronized
    const bodyObserver = new MutationObserver(() => {
      injectLeftStylesIntoShadowTrees((open) => setIsOpen(open));
      if (window.botpress?.state) {
        setIsOpen(window.botpress.state === 'opened');
      }
    });

    bodyObserver.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['data-open', 'class']
    });

    return () => {
      window.clearInterval(pollInterval);
      bodyObserver.disconnect();
      unsubscribeInit?.();
      unsubscribeVis?.();
      unsubscribeReady?.();
    };
  }, []);

  const handleFallbackToggle = () => {
    const bp = window.botpress;
    if (!bp) return;

    // When toggleChatId is active, Botpress attaches its own native click listener
    // to #telca-botpress-launcher. Only invoke toggle() directly if not yet bound.
    if (bp.configuration?.toggleChatId !== LAUNCHER_ELEMENT_ID) {
      bp.toggle?.();
    }

    window.setTimeout(() => {
      injectLeftStylesIntoShadowTrees((open) => setIsOpen(open));
      if (window.botpress?.state) {
        setIsOpen(window.botpress.state === 'opened');
      }
    }, 60);
  };

  const handleCalloutOpen = () => {
    setGreetingDismissed(true);
    setShowGreeting(false);
    if (window.botpress?.open) {
      window.botpress.open();
      setIsOpen(true);
    } else {
      document.getElementById(LAUNCHER_ELEMENT_ID)?.click();
    }
  };

  const calloutVisible = !isOpen && !greetingDismissed && (isHovered || showGreeting);

  return (
    <div
      className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-[9998] flex items-center gap-3 pointer-events-none select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Left-Side Floating Animated Mascot Launcher */}
      <div className="relative pointer-events-auto animate-telca-bot-float">
        {/* Ambient expanding pulse halo (compositor transform + opacity only) */}
        {!isOpen && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1.5 rounded-full bg-gradient-to-tr from-[#356DFF]/45 to-[#38BDF8]/40 animate-telca-bot-ripple"
          />
        )}

        {/* Rotating gradient aura ring */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-[3px] rounded-full bg-gradient-to-tr from-[#101B35] via-[#356DFF] to-[#38BDF8] transition-opacity duration-200 animate-telca-bot-orbit ${
            isOpen ? 'opacity-80' : 'opacity-95'
          }`}
        />

        <button
          id={LAUNCHER_ELEMENT_ID}
          type="button"
          onClick={handleFallbackToggle}
          aria-label={isOpen ? 'Close Telca Marketing chat assistant' : 'Open Telca Marketing chat assistant'}
          aria-expanded={isOpen}
          className="group relative flex h-[60px] w-[60px] sm:h-[68px] sm:w-[68px] items-center justify-center rounded-full bg-white p-[3px] shadow-[0_14px_34px_-6px_rgba(16,27,53,0.42)] ring-2 ring-white/90 transition-transform duration-200 ease-out hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#356DFF]/50 cursor-pointer overflow-hidden"
        >
          {isOpen ? (
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#101B35] text-white transition-transform duration-200 group-hover:rotate-90">
              <X className="h-6 w-6 stroke-[2.25]" />
            </div>
          ) : (
            <div className="relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-b from-[#F6F9FF] to-[#EAF1FF] overflow-hidden">
              {!imgError ? (
                <img
                  src={MASCOT_LOCAL_PATH}
                  alt="Telca Marketing Chat Assistant"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-[94%] w-[94%] object-contain animate-telca-bot-wave transition-transform duration-200 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center rounded-full bg-[#101B35] text-white">
                  <MessageSquare className="h-6 w-6 text-[#38BDF8]" />
                </div>
              )}
            </div>
          )}
        </button>
      </div>

      {/* Interactive Greeting Callout on Right Edge of Left-Anchored Mascot */}
      {calloutVisible && (
        <div
          role="button"
          tabIndex={0}
          onClick={handleCalloutOpen}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleCalloutOpen();
            }
          }}
          className="pointer-events-auto hidden sm:flex items-center gap-3 rounded-2xl bg-white/95 backdrop-blur-md px-4 py-2.5 shadow-[0_14px_34px_-8px_rgba(16,27,53,0.22)] border border-[#E2E8F4] cursor-pointer animate-telca-bot-callout hover:border-[#356DFF]/40 transition-colors max-w-[235px]"
        >
          <div className="min-w-0">
            <p className="text-xs font-bold text-[#101B35] leading-snug whitespace-nowrap">
              Chat with Telca Guide
            </p>
            <p className="text-[11px] text-slate-500 leading-snug truncate">
              Ask about ads, creative &amp; AI
            </p>
          </div>
          <button
            type="button"
            aria-label="Dismiss chat prompt"
            onClick={(e) => {
              e.stopPropagation();
              setGreetingDismissed(true);
              setShowGreeting(false);
            }}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors shrink-0"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
