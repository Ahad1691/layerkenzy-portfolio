"use client";

import Image from "next/image";
import { useState } from "react";
import { accentClass, works } from "@/data/content";
import { FadeIn } from "@/components/Motion";

export function FullIndex() {
  const [hovered, setHovered] = useState<string | null>(null);
  const active = works.find((w) => w.id === hovered) ?? null;

  return (
    <section
      id="index"
      className="relative border-t border-border px-6 py-20 sm:pl-16 md:px-8 md:py-28 lg:pl-20"
      aria-labelledby="index-heading"
    >
      <div className="mx-auto max-w-[1400px]">
        <FadeIn>
          <h2
            id="index-heading"
            className="mb-12 font-mono text-xs uppercase tracking-[0.28em] text-foreground md:mb-16"
          >
            Full Index
          </h2>
        </FadeIn>

        <div className="relative grid gap-10 lg:grid-cols-[1fr_280px] xl:grid-cols-[1fr_320px]">
          <ul className="divide-y divide-border border-y border-border">
            {works.map((item, i) => {
              const accent = accentClass[item.accent];
              return (
                <FadeIn key={item.id} delay={0.05 * i}>
                  <li
                    onMouseEnter={() => setHovered(item.id)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(item.id)}
                    onBlur={() => setHovered(null)}
                  >
                    <a
                      href={item.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col gap-3 py-8 transition-colors sm:flex-row sm:items-start sm:gap-8 md:py-10"
                    >
                      <span className="shrink-0 pt-2 font-mono text-xs text-muted">
                        № {item.number}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-serif text-3xl leading-tight text-foreground transition-colors group-hover:text-foreground md:text-4xl lg:text-[2.6rem]">
                          {item.title}
                          {item.titleItalic ? (
                            <em className={`italic ${accent.text}`}>
                              {item.titleItalic}
                            </em>
                          ) : null}
                          {item.titleAfter ?? ""}
                        </h3>
                        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em]">
                          <span className={accent.text}>{item.badge}</span>
                          {item.tags.map((tag) => (
                            <span key={tag} className="text-muted">
                              {tag}
                            </span>
                          ))}
                          {item.views ? (
                            <span className="text-muted">{item.views}</span>
                          ) : null}
                          <span className="text-foreground/70 opacity-0 transition-opacity group-hover:opacity-100">
                            View on X ↗
                          </span>
                        </div>

                        {/* Mobile thumbnail */}
                        <div className="relative mt-5 aspect-video overflow-hidden sm:hidden">
                          <Image
                            src={item.thumbnail}
                            alt=""
                            fill
                            className="object-cover"
                            sizes="100vw"
                          />
                        </div>
                      </div>
                    </a>
                  </li>
                </FadeIn>
              );
            })}
          </ul>

          {/* Desktop hover preview */}
          <div className="pointer-events-none sticky top-28 hidden h-fit lg:block">
            <div
              className={`relative aspect-[3/4] overflow-hidden border border-border bg-surface transition-opacity duration-300 ${
                active ? "opacity-100" : "opacity-40"
              }`}
            >
              {(active ?? works[0]) && (
                <Image
                  src={(active ?? works[0]).thumbnail}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="320px"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <p className="absolute bottom-4 left-4 right-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                {active
                  ? `${active.client} · hover preview`
                  : "Hover a title to preview"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
