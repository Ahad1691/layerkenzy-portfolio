"use client";

import { accentClass, works, type WorkItem } from "@/data/content";
import { AutoPlayVideo } from "@/components/AutoPlayVideo";
import { FadeIn } from "@/components/Motion";

function WorkCard({ item, index }: { item: WorkItem; index: number }) {
  const accent = accentClass[item.accent];

  return (
    <FadeIn delay={0.08 * index}>
      <a
        href={item.videoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block aspect-[3/4] overflow-hidden bg-surface transition-shadow duration-500"
        aria-label={`Watch ${item.title}${item.titleItalic ?? ""} on X`}
      >
        <div
          className={`pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${accent.glow}`}
          aria-hidden
        />
        <AutoPlayVideo
          src={item.mediaSrc}
          poster={item.thumbnail}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black via-black/45 to-black/15 transition-opacity group-hover:from-black/90" />
        <div
          className={`absolute inset-0 z-[1] opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-35 ${
            item.accent === "coral"
              ? "bg-coral"
              : item.accent === "teal"
                ? "bg-teal"
                : item.accent === "amber"
                  ? "bg-amber"
                  : item.accent === "violet"
                    ? "bg-violet"
                    : "bg-gold"
          }`}
        />

        <div className="absolute inset-0 z-[2] flex flex-col p-5 md:p-6">
          <span
            className={`w-fit border bg-black/40 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] backdrop-blur-sm ${accent.badge}`}
          >
            {item.badge}
          </span>

          <div className="mt-auto">
            <p className={`mb-2 font-mono text-xs ${accent.text}`}>
              # {item.number}
            </p>
            <h3 className="font-serif text-2xl leading-tight text-foreground drop-shadow md:text-[1.65rem]">
              {item.title}
              {item.titleItalic ? (
                <em className="italic">{item.titleItalic}</em>
              ) : null}
              {item.titleAfter ?? ""}
            </h3>
            {item.subtitle ? (
              <p className="mt-2 text-sm text-foreground/60">{item.subtitle}</p>
            ) : null}

            <div className="mt-5 flex items-end justify-between gap-3 border-t border-white/15 pt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
              <span className="min-w-0 truncate">
                {item.client}
                {item.date ? ` · ${item.date}` : ""}
                {item.views ? ` · ${item.views}` : ""}
              </span>
              <span className="shrink-0 text-foreground/80 transition-colors group-hover:text-coral">
                View on X ↗
              </span>
            </div>
          </div>
        </div>
      </a>
    </FadeIn>
  );
}

export function SelectedWork() {
  return (
    <section
      id="work"
      className="border-t border-border px-6 py-20 sm:pl-16 md:px-8 md:py-28 lg:pl-20"
      aria-labelledby="work-heading"
    >
      <div className="mx-auto max-w-[1400px]">
        <FadeIn>
          <div className="mb-10 flex items-end justify-between gap-4 md:mb-14">
            <h2
              id="work-heading"
              className="font-mono text-xs uppercase tracking-[0.28em] text-foreground"
            >
              Selected Work
            </h2>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              {works.length} films — 2025–26
            </p>
          </div>
        </FadeIn>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 lg:gap-5">
          {works.map((item, i) => (
            <WorkCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
