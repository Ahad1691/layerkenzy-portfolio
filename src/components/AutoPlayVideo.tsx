"use client";

import { useEffect, useRef } from "react";

type AutoPlayVideoProps = {
  src: string;
  poster: string;
  className?: string;
};

/**
 * Muted loop that plays as soon as any part of the card enters the viewport.
 * Uses a wrapper observer (more reliable than observing the video itself).
 */
export function AutoPlayVideo({ src, poster, className = "" }: AutoPlayVideoProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const video = videoRef.current;
    if (!wrap || !video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");

    const tryPlay = () => {
      video.muted = true;
      const p = video.play();
      if (p) p.catch(() => undefined);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (video.readyState >= 2) {
            tryPlay();
          } else {
            video.load();
            video.addEventListener("canplay", tryPlay, { once: true });
          }
        } else {
          video.pause();
        }
      },
      { threshold: 0.15, rootMargin: "80px 0px 80px 0px" },
    );

    observer.observe(wrap);
    return () => {
      observer.disconnect();
      video.removeEventListener("canplay", tryPlay);
    };
  }, [src]);

  return (
    <div ref={wrapRef} className="absolute inset-0 h-full w-full">
      <video
        ref={videoRef}
        className={className || "h-full w-full object-cover"}
        src={src}
        poster={poster}
        muted
        playsInline
        loop
        autoPlay
        preload="auto"
        aria-hidden
        tabIndex={-1}
      />
    </div>
  );
}
