import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { SOCIAL_ICON_ASSETS } from '../utils/mediaAssets';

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
const BOTPRESS_INJECT_SRC = 'https://cdn.botpress.cloud/webchat/v5.0/inject.js';
const BOTPRESS_BOT_SRC = 'https://files.bpcontent.cloud/2026/11/29/12/20261129122133-S08GURDD.js';

const BOTPRESS_SHADOW_LEFT_CSS = `
  .bpFabWrapper {
    display: none !important;
    left: 20px !important;
    right: auto !important;
  }
  .bpWebchat,
  .bpCustomToggleWebchat,
  .bpFABWebchat {
    left: 0 !important;
    right: auto !important;
    transform-origin: bottom left !important;
    border: 1px solid rgba(53, 109, 255, 0.2) !important;
    box-shadow: 0 22px 54px -12px rgba(16, 27, 53, 0.3), 0 0 0 1px rgba(56, 189, 248, 0.12) !important;
  }
  @media (min-width: 768px) {
    .bpWebchat,
    .bpCustomToggleWebchat,
    .bpFABWebchat {
      width: 350px !important;
      left: 24px !important;
      right: auto !important;
      bottom: 88px !important;
      max-height: min(520px, calc(100vh - 112px)) !important;
      height: min(520px, calc(100vh - 112px)) !important;
      transform-origin: bottom left !important;
    }
    .bpWebchat.bpWebchatExpanded {
      width: min(560px, calc(100vw - 48px)) !important;
      left: 24px !important;
      right: auto !important;
      bottom: 88px !important;
      height: min(640px, calc(100vh - 112px)) !important;
      max-height: none !important;
    }
  }
  .bpMessagePreview {
    display: none !important;
  }
  .bpWebchat[data-open="true"] {
    animation: telcaDrawerSlideIn 0.36s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }
  @keyframes telcaDrawerSlideIn {
    0% {
      opacity: 0;
      transform: translate3d(0, 10px, 0) scale(0.97);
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
          let styleEl = shadow.getElementById(SHADOW_STYLE_ID) as HTMLStyleElement | null;
          if (!styleEl) {
            styleEl = document.createElement('style');
            styleEl.id = SHADOW_STYLE_ID;
            shadow.appendChild(styleEl);
          }
          if (styleEl.textContent !== BOTPRESS_SHADOW_LEFT_CSS) {
            styleEl.textContent = BOTPRESS_SHADOW_LEFT_CSS;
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
      let styleEl = shadow.getElementById(SHADOW_STYLE_ID) as HTMLStyleElement | null;
      if (!styleEl) {
        styleEl = document.createElement('style');
        styleEl.id = SHADOW_STYLE_ID;
        shadow.appendChild(styleEl);
      }
      if (styleEl.textContent !== BOTPRESS_SHADOW_LEFT_CSS) {
        styleEl.textContent = BOTPRESS_SHADOW_LEFT_CSS;
      }
    }

    walkAndStyle(container);
  });
}

let botpressLoadPromise: Promise<void> | null = null;

function loadBotpressScriptsOnce(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.botpress) return Promise.resolve();
  if (botpressLoadPromise) return botpressLoadPromise;

  botpressLoadPromise = new Promise<void>((resolve) => {
    const existingInject = document.querySelector(`script[src="${BOTPRESS_INJECT_SRC}"]`);
    const loadBotConfigScript = () => {
      if (document.querySelector(`script[src="${BOTPRESS_BOT_SRC}"]`)) {
        resolve();
        return;
      }
      const cfgScript = document.createElement('script');
      cfgScript.src = BOTPRESS_BOT_SRC;
      cfgScript.async = true;
      cfgScript.onload = () => resolve();
      cfgScript.onerror = () => resolve();
      document.body.appendChild(cfgScript);
    };

    if (existingInject) {
      loadBotConfigScript();
      return;
    }

    const injectScript = document.createElement('script');
    injectScript.src = BOTPRESS_INJECT_SRC;
    injectScript.async = true;
    injectScript.onload = loadBotConfigScript;
    injectScript.onerror = () => resolve();
    document.body.appendChild(injectScript);
  });

  return botpressLoadPromise;
}

export const BotpressChatbotLauncher: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [greetingDismissed, setGreetingDismissed] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [scriptsActivated, setScriptsActivated] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const configuredRef = useRef(false);
  const openOnReadyRef = useRef(false);

  const ensureBotpressBooted = useCallback((shouldOpenOnReady = false) => {
    if (shouldOpenOnReady) {
      openOnReadyRef.current = true;
      if (!window.botpress) {
        setIsConnecting(true);
      }
    }
    setScriptsActivated(true);
    void loadBotpressScriptsOnce();
  }, []);

  // Defer Botpress script loading until user interaction OR well after initial load/idle
  useEffect(() => {
    if (scriptsActivated) return;

    const activateOnInteraction = () => {
      ensureBotpressBooted(false);
    };

    const events: Array<keyof WindowEventMap> = ['pointerdown', 'keydown', 'scroll'];
    events.forEach((evt) =>
      window.addEventListener(evt, activateOnInteraction, { once: true, passive: true })
    );

    const idleTimer = window.setTimeout(() => {
      if ('requestIdleCallback' in window) {
        (window as any).requestIdleCallback(() => ensureBotpressBooted(false), { timeout: 2500 });
      } else {
        ensureBotpressBooted(false);
      }
    }, 6500);

    return () => {
      window.clearTimeout(idleTimer);
      events.forEach((evt) => window.removeEventListener(evt, activateOnInteraction));
    };
  }, [scriptsActivated, ensureBotpressBooted]);

  // Attach Botpress config & Shadow DOM observers ONLY after scripts are activated
  useEffect(() => {
    if (!scriptsActivated) return;

    const mascotAbsoluteUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}${SOCIAL_ICON_ASSETS.mascotPng}`
        : SOCIAL_ICON_ASSETS.mascotPng;

    const applyLeftConfig = () => {
      const bp = window.botpress;
      if (!bp?.config) return false;

      const currentToggleId = bp.configuration?.toggleChatId;
      const currentAvatar = bp.configuration?.botAvatar;
      const currentProactive = bp.configuration?.proactiveMessageEnabled;
      if (
        !configuredRef.current ||
        currentToggleId !== LAUNCHER_ELEMENT_ID ||
        currentAvatar !== mascotAbsoluteUrl ||
        currentProactive !== false
      ) {
        bp.config({
          configuration: {
            toggleChatId: LAUNCHER_ELEMENT_ID,
            botAvatar: mascotAbsoluteUrl,
            fabImage: mascotAbsoluteUrl,
            proactiveMessageEnabled: false,
            additionalStylesheet: BOTPRESS_SHADOW_LEFT_CSS
          }
        });
        bp.hideMessagePreview?.();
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
          setIsConnecting(false);
          window.setTimeout(() => {
            injectLeftStylesIntoShadowTrees(setIsOpen);
            if (openOnReadyRef.current) {
              openOnReadyRef.current = false;
              window.botpress?.open?.();
              setIsOpen(true);
            }
          }, 80);
        });

        unsubscribeReady = bp.on('webchat:ready', () => {
          applyLeftConfig();
          setIsConnecting(false);
          injectLeftStylesIntoShadowTrees(setIsOpen);
          if (openOnReadyRef.current) {
            openOnReadyRef.current = false;
            window.botpress?.open?.();
            setIsOpen(true);
          }
        });

        unsubscribeVis = bp.on('webchatVisibility', (payload: any) => {
          setIsConnecting(false);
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

      if (openOnReadyRef.current && bp.open) {
        openOnReadyRef.current = false;
        setIsConnecting(false);
        bp.open();
        setIsOpen(true);
      }

      return true;
    };

    bindBotpressEvents();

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
  }, [scriptsActivated]);

  const handleFallbackToggle = () => {
    const bp = window.botpress;
    if (!bp) {
      ensureBotpressBooted(true);
      return;
    }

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
    setIsHovered(false);
    if (window.botpress?.open) {
      window.botpress.open();
      setIsOpen(true);
    } else {
      ensureBotpressBooted(true);
    }
  };

  const calloutVisible = !isOpen && !greetingDismissed && isHovered;

  return (
    <div
      className="fixed bottom-4 left-4 sm:bottom-5 sm:left-6 z-[9998] flex items-center gap-2.5 pointer-events-none select-none"
      onMouseEnter={() => {
        setIsHovered(true);
        ensureBotpressBooted(false);
      }}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Compact Left-Side Floating Animated Mascot Launcher */}
      <div className="relative pointer-events-auto animate-telca-bot-float">
        {!isOpen && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 rounded-full bg-gradient-to-tr from-[#356DFF]/35 to-[#38BDF8]/30 animate-telca-bot-ripple"
          />
        )}

        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-[2.5px] rounded-full bg-gradient-to-tr from-[#101B35] via-[#356DFF] to-[#38BDF8] transition-opacity duration-300 animate-telca-bot-orbit ${
            isOpen ? 'opacity-80' : 'opacity-95'
          }`}
        />

        <button
          id={LAUNCHER_ELEMENT_ID}
          type="button"
          onClick={handleFallbackToggle}
          onFocus={() => ensureBotpressBooted(false)}
          aria-label={isOpen ? 'Close Telca Marketing chat assistant' : 'Open Telca Marketing chat assistant'}
          aria-expanded={isOpen}
          className="group relative flex h-[48px] w-[48px] sm:h-[54px] sm:w-[54px] items-center justify-center rounded-full bg-white p-[2.5px] shadow-[0_12px_28px_-6px_rgba(16,27,53,0.4)] ring-2 ring-white/90 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#356DFF]/50 cursor-pointer overflow-hidden"
        >
          {isOpen ? (
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#101B35] text-white transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-90">
              <X className="h-5 w-5 stroke-[2.25]" />
            </div>
          ) : (
            <div className="relative flex h-full w-full items-center justify-center rounded-full bg-gradient-to-b from-[#F6F9FF] to-[#EAF1FF] overflow-hidden">
              {!imgError ? (
                <img
                  src={SOCIAL_ICON_ASSETS.mascotWebp}
                  alt="Telca Marketing Chat Assistant"
                  width={54}
                  height={54}
                  decoding="async"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className={`h-[92%] w-[92%] object-contain animate-telca-bot-wave transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${
                    isConnecting ? 'animate-pulse opacity-80' : ''
                  }`}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center rounded-full bg-[#101B35] text-white">
                  <MessageSquare className="h-5 w-5 text-[#38BDF8]" />
                </div>
              )}
            </div>
          )}
        </button>
      </div>

      {/* Hover-Only Greeting Callout on Right Edge of Left-Anchored Mascot */}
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
          className="pointer-events-auto hidden sm:flex items-center gap-2.5 rounded-xl bg-white/95 backdrop-blur-md px-3.5 py-2 shadow-[0_12px_30px_-8px_rgba(16,27,53,0.2)] border border-[#E2E8F4] cursor-pointer animate-telca-bot-callout hover:border-[#356DFF]/40 transition-colors max-w-[215px]"
        >
          <div className="min-w-0">
            <p className="text-[11px] font-bold text-[#101B35] leading-snug whitespace-nowrap">
              {isConnecting ? 'Connecting Guide...' : 'Chat with Telca Guide'}
            </p>
            <p className="text-[10px] text-slate-500 leading-snug truncate">
              Click to start a conversation
            </p>
          </div>
          <button
            type="button"
            aria-label="Dismiss chat prompt"
            onClick={(e) => {
              e.stopPropagation();
              setGreetingDismissed(true);
            }}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors shrink-0"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      )}
    </div>
  );
};
