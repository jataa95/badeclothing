"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowIcon } from "./Icons";

/**
 * Editorial split hero: the headline on the left, the Citrine Royale film in an
 * arch frame on the right, over a blurred, darkened copy of the same film. The
 * arch takes its height from the space inside the hero, so it can never run up
 * into the navbar whatever the window size. Both films play only on screen.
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

      <div className="wrap hero__inner">
        <div className="hero__copy">
          <p className="hero__eyebrow">Bespoke &amp; ready-to-wear · Lagos</p>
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
          <p className="hero__lead">Kaftans, two-piece sets and shirts cut to fit you, tailored in Lagos and delivered nationwide.</p>
          <div className="hero__cta">
            <Link href="/shop" className="btn btn--light">
              Shop the collection <ArrowIcon />
            </Link>
          </div>
        </div>

        <div className="hero__stage">
          <div className="hero__arch">
            <div className="hero__frame">
              <video ref={fg} src="/videos/hero.mp4" poster="/images/posters/hero.webp" muted loop playsInline autoPlay preload="auto" aria-label="A model wearing The Citrine Royale kaftan" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
