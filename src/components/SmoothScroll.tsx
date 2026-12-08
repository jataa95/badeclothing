"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Inertial smooth scrolling (Lenis). Pauses while the mobile menu is open and
 * is skipped for reduced motion and touch devices, which already scroll natively.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    const lenis = new Lenis({ duration: 1.1, anchors: { offset: -96 }, autoRaf: true });
    const html = document.documentElement;
    const sync = () => (html.classList.contains("menu-open") ? lenis.stop() : lenis.start());
    const mo = new MutationObserver(sync);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => {
      mo.disconnect();
      lenis.destroy();
    };
  }, []);
  return null;
}
