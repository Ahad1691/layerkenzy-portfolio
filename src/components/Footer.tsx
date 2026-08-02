import { navLinks, siteConfig } from "@/data/content";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border px-6 py-12 sm:pl-16 md:px-8 lg:pl-20">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-serif text-xl text-foreground">{siteConfig.name}</p>
          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            © {year} · All rights reserved
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-coral"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={siteConfig.xUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-teal"
            aria-label="LayerKenzy on X"
          >
            X ↗
          </a>
          <a
            href={siteConfig.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-amber"
            aria-label="LayerKenzy on Telegram"
          >
            Telegram {siteConfig.telegramHandle}
          </a>
        </div>
      </div>
    </footer>
  );
}
