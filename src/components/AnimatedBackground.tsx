"use client";

import type { CSSProperties } from "react";

/**
 * Subtle cinematic atmosphere: drifting particles + CSS film grain.
 * Decorative only — does not compete with hero media.
 */
export function AnimatedBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[3] overflow-hidden"
      aria-hidden
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_10%,rgba(209,77,50,0.07)_0%,transparent_45%),radial-gradient(ellipse_at_85%_70%,rgba(45,179,158,0.05)_0%,transparent_50%),radial-gradient(ellipse_at_50%_100%,rgba(212,175,106,0.04)_0%,transparent_40%)]" />

      <div className="hero-particles absolute inset-0">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="hero-particle"
            style={
              {
                "--x": `${(i * 17 + 7) % 100}%`,
                "--y": `${(i * 29 + 11) % 100}%`,
                "--d": `${10 + (i % 7) * 2.2}s`,
                "--delay": `${(i % 9) * 0.55}s`,
                "--size": `${1 + (i % 3)}px`,
                "--op": `${0.12 + (i % 5) * 0.04}`,
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div className="film-grain absolute inset-0 opacity-[0.28] mix-blend-overlay" />
    </div>
  );
}
