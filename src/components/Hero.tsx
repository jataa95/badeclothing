"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowIcon } from "./Icons";

/**
 * Full-screen editorial hero: one film (The Citrine Royale) shown crisp inside an
 * arch frame — a nod to the stepped arches in the Bade studio — over a blurred,
 * darkened copy of itself. Both copies play only while the hero is on screen.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const bg = useRef<HTMLVideoElement>(null);
  const fg = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const vids = [bg.current, fg.current].filter(Boolean) as HTMLVideoElement[];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      vids.forEach((v) => v.pause());
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      vids.forEach((v) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()));
    });
    if (root.current) io.observe(root.current);
    // Keep the backdrop in step with the framed film.
    const sync = () => {
      if (bg.current && fg.current && Math.abs(bg.current.currentTime - fg.current.currentTime) > 0.3)
        bg.current.currentTime = fg.current.currentTime;
    };
    fg.current?.addEventListener("seeked", sync);
    fg.current?.addEventListener("playing", sync);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={root} className="hero" aria-label="Bade Clothing — Let's make your next fit">
      <video ref={bg} className="hero__bg" src="/videos/hero.mp4" poster="/images/posters/hero.webp" muted loop playsInline autoPlay preload="auto" aria-hidden tabIndex={-1} />
      <div className="hero__veil" />

      <p className="hero__side hero__side--l" aria-hidden>
        Bespoke &nbsp;·&nbsp; Ready-to-wear
      </p>
      <p className="hero__side hero__side--r" aria-hidden>
        Lagos Island &nbsp;·&nbsp; Est. Bade
      </p>

      <div className="hero__stage">
        <div className="hero__frame">
          <video ref={fg} src="/videos/hero.mp4" poster="/images/posters/hero.webp" muted loop playsInline autoPlay preload="auto" aria-label="A model wearing The Citrine Royale kaftan" />
        </div>
        <h1 className="hero__title">
          <span className="hero__line hero__line--a">
            <span>Let&rsquo;s make</span>
          </span>
          <span className="hero__line hero__line--b">
            <span>
              <em>your next</em>
            </span>
          </span>
          <span className="hero__line hero__line--c">
            <span>fit.</span>
          </span>
        </h1>
      </div>

      <div className="hero__foot">
        <Link href="/shop/the-citrine-royale" className="hero__caption">
          <span className="hero__no">N°01</span>
          <span>
            The Citrine Royale
            <small>Available as seen</small>
          </span>
        </Link>
        <span className="hero__scroll" aria-hidden>
          <i />
        </span>
        <div className="hero__actions">
          <Link href="/shop" className="btn btn--light">
            Shop the collection <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
