"use client";

import { motion } from "framer-motion";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-center px-6 pb-24 pt-28 sm:pl-16 lg:pl-20"
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden
      >
        <div className="absolute left-1/2 top-1/3 h-[50vh] w-[70vw] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(209,77,50,0.12)_0%,transparent_65%)]" />
        <div className="absolute bottom-1/4 right-0 h-[40vh] w-[40vw] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(45,179,158,0.08)_0%,transparent_70%)]" />
      </div>

      <div className="relative mx-auto w-full max-w-5xl text-center">
        <motion.div
          className="mb-8 flex items-center justify-center gap-3"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="h-px w-8 bg-coral" aria-hidden />
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-muted">
            Web3 content — strategy, story, distribution
          </p>
        </motion.div>

        <motion.h1
          className="font-serif text-[2.35rem] leading-[1.15] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-[4.25rem] lg:leading-[1.12]"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          Growth stories for the{" "}
          <em className="not-italic text-coral italic">brands</em> that deserve
          a <em className="italic text-foreground">better narrative.</em>
        </motion.h1>

        <motion.p
          className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22 }}
        >
          Social media, creator campaigns, and GTM for Web3 — turning complex
          products into content that communities actually care about.
        </motion.p>

        <motion.div
          className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.32 }}
        >
          <a
            href="#work"
            className="inline-flex h-12 min-w-[10rem] items-center justify-center bg-coral px-7 font-mono text-xs uppercase tracking-[0.18em] text-white transition-opacity hover:opacity-90"
          >
            Selected Work
          </a>
          <a
            href="https://x.com/LayerKenzy"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 min-w-[10rem] items-center justify-center border border-border px-7 font-mono text-xs uppercase tracking-[0.18em] text-foreground transition-colors hover:border-foreground/40"
          >
            View on X ↗
          </a>
        </motion.div>
      </div>
    </section>
  );
}
