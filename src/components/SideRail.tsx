import { siteConfig } from "@/data/content";

export function SideRail() {
  return (
    <aside
      className="pointer-events-none fixed inset-y-0 left-0 z-40 hidden w-12 border-r border-border sm:block lg:w-16"
      aria-hidden
    >
      <div className="flex h-full flex-col items-center justify-between py-8">
        <span className="h-8 w-px bg-transparent" />
        <p className="origin-center -rotate-180 font-mono text-[10px] uppercase tracking-[0.28em] text-muted [writing-mode:vertical-rl]">
          {siteConfig.sidebarLabel}
        </p>
        <span className="mb-2 h-2 w-2 rounded-full bg-coral shadow-[0_0_12px_rgba(209,77,50,0.8)]" />
      </div>
    </aside>
  );
}
