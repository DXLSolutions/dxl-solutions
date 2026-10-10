import type { ReactNode } from "react";
import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: ReactNode; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden pt-36 pb-16 sm:pt-44 sm:pb-24">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] size-[520px] rounded-full bg-electric/40 blur-[120px]"
        aria-hidden
      />
      <Container className="relative">
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-6 max-w-5xl text-[clamp(2.6rem,7vw,6rem)] leading-[0.98]">{title}</h1>
        </Reveal>
        {intro && (
          <Reveal delay={0.1}>
            <div className="mt-8 max-w-2xl text-lg leading-relaxed text-mist sm:text-xl">{intro}</div>
          </Reveal>
        )}
        {children && <Reveal delay={0.15}>{children}</Reveal>}
      </Container>
    </section>
  );
}
