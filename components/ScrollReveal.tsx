"use client";

import { useEffect } from "react";

// Fades and slides page elements up as they scroll into view.
const LEAF =
  ".section .wrap > :not(.tgrid):not(.cards3):not(.cards2):not(.video-grid):not(.roadmap):not(.photos)," +
  ".tgrid .tcard, .cards3 .card, .cards2 .card, .video-grid > *, .roadmap .step, .photos .photo";

export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(LEAF));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add("in");
          io.unobserve(el);
          // drop the stagger delay once shown so hover effects stay snappy
          setTimeout(() => el.style.removeProperty("--d"), 1200);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((el) => {
      const idx = Array.from(el.parentElement?.children ?? []).indexOf(el);
      el.style.setProperty("--d", `${Math.min(idx, 4) * 90}ms`);
      el.classList.add("reveal");
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return null;
}
