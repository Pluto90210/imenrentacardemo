import type { ReactNode } from "react";

/** Dark top band shared by every inner page; the header sits transparent over it. */
export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pt-32 pb-16 text-ink-foreground md:pt-40 md:pb-20">
      <div
        aria-hidden="true"
        className="absolute -end-40 -top-40 -z-10 size-[36rem] rounded-full bg-primary/25 blur-3xl"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-px bg-ink-border" />
      <div className="container-site hero-in">
        <p className="flex items-center gap-3 text-xs font-bold tracking-[0.22em] text-primary uppercase">
          <span className="h-px w-8 bg-primary" aria-hidden="true" />
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[1.08] font-extrabold text-balance md:text-6xl">{title}</h1>
        {intro ? <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted md:text-lg">{intro}</p> : null}
        {children}
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title, intro, light }: { eyebrow: string; title: string; intro?: string; light?: boolean }) {
  return (
    <div className="max-w-2xl">
      <p className="flex items-center gap-3 text-xs font-bold tracking-[0.22em] text-primary uppercase">
        <span className="h-px w-8 bg-primary" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl leading-tight font-extrabold text-balance md:text-[2.6rem]">{title}</h2>
      {intro ? <p className={`mt-4 text-base leading-relaxed ${light ? "text-ink-muted" : "text-muted-foreground"}`}>{intro}</p> : null}
    </div>
  );
}
