"use client";

import { useEffect, useRef, useState } from "react";
import { SoundIcon } from "./Icons";

/**
 * Muted, looping video that only plays while on screen (saves data and battery)
 * and stays on its poster for reduced-motion users. Optional sound toggle.
 */
export function AutoVideo({
  name,
  label,
  sound = false,
  className,
}: {
  name: string;
  label: string;
  sound?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <video
        ref={ref}
        className={className}
        src={`/videos/${name}.mp4`}
        poster={`/images/posters/${name}.webp`}
        muted={muted}
        loop
        playsInline
        preload="none"
        aria-label={label}
      />
      {sound && (
        <button
          type="button"
          className="sound"
          aria-label={muted ? `Unmute ${label}` : `Mute ${label}`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setMuted((m) => !m);
            ref.current?.play().catch(() => {});
          }}
        >
          <SoundIcon muted={muted} />
        </button>
      )}
    </>
  );
}
