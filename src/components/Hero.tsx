"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { TrustedBy } from "@/components/TrustedBy";
import { siteConfig } from "@/data/content";

const HERO_VIDEO = "/videos/bybit-merch.mp4";
const HERO_POSTER =
  "https://pbs.twimg.com/amplify_video_thumb/2084649671428132864/img/2zLGVf45N_ks3_64.jpg";
const HERO_X_URL =
  "https://x.com/LayerKenzy/status/2084649825774305602?s=20";

function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    const play = () => {
      video.muted = true;
      void video.play().catch(() => undefined);
    };
    play();
    video.addEventListener("canplay", play, { once: true });
    return () => video.removeEventListener("canplay", play);
  }, []);

  return (
    <video
      ref={videoRef}
      className="absolute inset-0 h-full w-full scale-[1.02] object-cover"
      src={HERO_VIDEO}
      poster={HERO_POSTER}
      muted
      playsInline
      loop
      autoPlay
      preload="auto"
      aria-hidden
      tabIndex={-1}
    />
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-6 pb-10 pt-24 sm:pl-16 sm:pb-14 lg:pl-20 lg:pb-16"
    >
      <div className="absolute inset-0 z-0" aria-hidden>
        <HeroVideo />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/75 via-background/25 to-background/50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,5,5,0.25)_0%,rgba(5,5,5,0.65)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-background via-background/70 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl text-center">
        <motion.p
          className="font-serif text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.95] tracking-tight text-foreground drop-shadow-[0_2px_24px_rgba(0,0,0,0.75)]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {siteConfig.name}
        </motion.p>

        <motion.h1
          className="mx-auto mt-4 max-w-2xl font-serif text-xl leading-snug tracking-tight text-foreground drop-shadow-[0_2px_18px_rgba(0,0,0,0.7)] sm:mt-5 sm:text-2xl md:text-[1.75rem]"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          Growth stories for the brands that deserve a{" "}
          <em className="italic text-coral">better narrative.</em>
        </motion.h1>

        <motion.p
          className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-foreground/70 drop-shadow-[0_1px_12px_rgba(0,0,0,0.8)] sm:text-base"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Social media, creator campaigns, and GTM for Web3 — content
          communities actually care about.
        </motion.p>

        <motion.div
          className="mt-7 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <a
            href="#work"
            className="inline-flex h-11 min-w-[10rem] items-center justify-center bg-coral px-7 font-mono text-xs uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-90"
          >
            Selected Work
          </a>
          <a
            href={HERO_X_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 min-w-[10rem] items-center justify-center border border-border/80 bg-background/30 px-7 font-mono text-xs uppercase tracking-[0.18em] text-foreground backdrop-blur-sm transition-colors hover:border-foreground/40"
          >
            Watch on X ↗
          </a>
        </motion.div>

        <TrustedBy />
      </div>
    </section>
  );
}
