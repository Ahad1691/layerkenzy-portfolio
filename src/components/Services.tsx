import { accentClass, services, type Accent } from "@/data/content";
import { FadeIn } from "@/components/Motion";

export function Services() {
  return (
    <section
      id="services"
      className="border-t border-border px-6 py-20 sm:pl-16 md:px-8 md:py-28 lg:pl-20"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-[1400px]">
        <FadeIn>
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.28em] text-amber">
            Services
          </p>
          <h2
            id="services-heading"
            className="max-w-2xl font-serif text-4xl leading-tight text-foreground md:text-5xl"
          >
            What I bring to the{" "}
            <em className="italic text-amber">table.</em>
          </h2>
        </FadeIn>

        <ul className="mt-14 grid gap-px bg-border sm:grid-cols-2">
          {services.map((service, i) => {
            const accent = accentClass[service.accent as Accent];
            return (
              <FadeIn key={service.number} delay={0.06 * i} className="bg-background">
                <li className="group h-full bg-background p-8 transition-colors hover:bg-surface md:p-10">
                  <span
                    className={`mb-8 block font-mono text-xs tracking-widest ${accent.text}`}
                  >
                    {service.number}
                  </span>
                  <h3 className="font-serif text-2xl tracking-tight text-foreground md:text-[1.75rem]">
                    {service.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
                    {service.description}
                  </p>
                  <span
                    className={`mt-8 block h-px w-12 transition-all group-hover:w-24 ${accent.bg}`}
                  />
                </li>
              </FadeIn>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
