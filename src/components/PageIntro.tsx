import type { ReactNode } from "react";

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return <section className="border-b border-border bg-muted">
    <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
      <p className="text-xs font-bold uppercase text-primary">{eyebrow}</p>
      <h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">{title}</h1>
      <div className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">{children}</div>
    </div>
  </section>;
}