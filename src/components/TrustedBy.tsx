"use client";

import { motion } from "framer-motion";
import { trustedBrands } from "@/data/content";

export function TrustedBy() {
  return (
    <motion.div
      className="mt-10 w-full sm:mt-12"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="mb-4 text-center font-mono text-[10px] uppercase tracking-[0.28em] text-muted/80">
        Trusted by
      </p>
      <div className="trusted-float mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-x-7 gap-y-3 sm:gap-x-10">
        {trustedBrands.map((brand, i) => (
          <span
            key={brand}
            className="trusted-logo font-mono text-[11px] uppercase tracking-[0.16em] text-foreground/45 sm:text-xs"
            style={{ animationDelay: `${i * 0.35}s` }}
          >
            {brand}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
