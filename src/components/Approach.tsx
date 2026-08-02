import { brands, skills, xPosts } from "@/data/content";
import { FadeIn } from "@/components/Motion";
import Image from "next/image";

export function Approach() {
  return (
    <section
      id="approach"
      className="border-t border-border px-6 py-20 sm:pl-16 md:px-8 md:py-28 lg:pl-20"
      aria-labelledby="approach-heading"
    >
      <div className="mx-auto max-w-[1400px]">
        <FadeIn>
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.28em] text-coral">
            Approach
          </p>
          <h2
            id="approach-heading"
            className="max-w-3xl font-serif text-4xl leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl"
          >
            From awareness to{" "}
            <em className="italic text-teal">adoption.</em>
          </h2>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="mt-10 max-w-3xl text-lg leading-relaxed text-muted md:text-xl">
            Social Media Manager, Growth Marketer, and Content Strategist with
            2+ years of experience building communities, executing high-impact
            marketing campaigns, and creating engaging content across the Web3
            ecosystem. Taking products from awareness to adoption through
            creator-led storytelling, social strategy, campaign execution, and
            go-to-market initiatives.
          </p>
        </FadeIn>

        <FadeIn delay={0.15} className="mt-16">
          <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
            Trusted by
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-3">
            {brands.map((brand, i) => {
              const colors = [
                "hover:text-coral",
                "hover:text-amber",
                "hover:text-teal",
                "hover:text-violet",
                "hover:text-gold",
              ];
              return (
                <li
                  key={brand}
                  className={`font-mono text-xs uppercase tracking-[0.14em] text-muted transition-colors ${colors[i % colors.length]}`}
                >
                  {brand}
                  {i < brands.length - 1 ? (
                    <span className="ml-5 text-border">·</span>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </FadeIn>

        <FadeIn delay={0.2} className="mt-14">
          <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
            Expertise
          </p>
          <ul className="flex flex-wrap gap-2">
            {skills.map((skill, i) => {
              const borders = [
                "border-coral/40 hover:border-coral hover:text-coral",
                "border-amber/40 hover:border-amber hover:text-amber",
                "border-teal/40 hover:border-teal hover:text-teal",
                "border-violet/40 hover:border-violet hover:text-violet",
              ];
              return (
                <li
                  key={skill}
                  className={`border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-foreground/80 transition-colors ${borders[i % borders.length]}`}
                >
                  {skill}
                </li>
              );
            })}
          </ul>
        </FadeIn>

        {xPosts[0] ? (
          <FadeIn delay={0.25} className="mt-20">
            <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
              On X — Highlight
            </p>
            <a
              href={xPosts[0].link}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid overflow-hidden border border-border transition-colors hover:border-coral/50 md:grid-cols-[280px_1fr]"
            >
              {xPosts[0].thumbnail ? (
                <div className="relative aspect-video md:aspect-auto md:min-h-[200px]">
                  <Image
                    src={xPosts[0].thumbnail}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="280px"
                  />
                </div>
              ) : null}
              <div className="flex flex-col justify-center p-6 md:p-10">
                <p className="font-serif text-2xl leading-snug text-foreground md:text-3xl">
                  “{xPosts[0].snippet}”
                </p>
                <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-coral">
                  {xPosts[0].views ? `${xPosts[0].views} · ` : ""}
                  View on X ↗
                </p>
              </div>
            </a>
          </FadeIn>
        ) : null}
      </div>
    </section>
  );
}
