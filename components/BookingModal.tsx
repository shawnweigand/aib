"use client";

import Script from "next/script";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    Calendly?: { initInlineWidget: (opts: Record<string, unknown>) => void };
  }
}

const CALENDLY_URL =
  process.env.NEXT_PUBLIC_CALENDLY_URL ?? "https://calendly.com/weigandshawn/strategy";

const BookingContext = createContext<{ open: () => void }>({ open: () => {} });
export const useBooking = () => useContext(BookingContext);

function getUrlVars(): Record<string, string> {
  const vars: Record<string, string> = {};
  window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, (m, k, v) => {
    vars[k] = decodeURIComponent(v);
    return m;
  });
  return vars;
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scriptReady, setScriptReady] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  // Initialise the inline widget once the modal is open and the script is loaded.
  useEffect(() => {
    if (!isOpen || initialized.current || !container.current) return;
    const ready = scriptReady || !!window.Calendly;
    if (!ready || !window.Calendly) return;
    initialized.current = true;
    const utms = getUrlVars();
    window.Calendly.initInlineWidget({
      url: CALENDLY_URL,
      parentElement: container.current,
      pageSettings: {
        backgroundColor: "14171F",
        textColor: "F1EDE4",
        primaryColor: "E3C48D",
        hideGdprBanner: true,
      },
      // Only forward UTMs that are actually present (avoids "undefined" strings).
      utm: Object.fromEntries(
        Object.entries({
          utmSource: utms["utm_source"],
          utmMedium: utms["utm_medium"],
          utmCampaign: utms["utm_campaign"],
          utmContent: utms["utm_content"],
          utmTerm: utms["utm_term"],
        }).filter(([, v]) => v)
      ),
    });
  }, [isOpen, scriptReady]);

  // Esc to close + lock body scroll while open.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, close]);

  return (
    <BookingContext.Provider value={{ open }}>
      {children}
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="lazyOnload"
        onLoad={() => setScriptReady(true)}
        onReady={() => setScriptReady(true)}
      />
      <div
        className={`modal-backdrop${isOpen ? " is-open" : ""}`}
        onClick={close}
        aria-hidden={!isOpen}
      >
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-label="Book your free strategy call"
          onClick={(e) => e.stopPropagation()}
        >
          <button className="modal-close" onClick={close} aria-label="Close">
            &times;
          </button>
          <div ref={container} className="modal-cal" />
        </div>
      </div>
    </BookingContext.Provider>
  );
}

export function CtaButton() {
  const { open } = useBooking();
  return (
    <button type="button" className="btn" onClick={open}>
      Book Your Free Strategy Call
    </button>
  );
}
