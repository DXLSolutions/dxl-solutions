import type { Metadata } from "next";
import Link from "next/link";
import { Info } from "lucide-react";
import { CtaBand } from "@/components/layout/CtaBand";
import { ConceptVisual } from "@/components/mockups/ConceptVisual";
import { ConceptBadge } from "@/components/ui/ConceptBadge";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { getService } from "@/lib/services";
import { concepts } from "@/lib/work";

export const metadata: Metadata = {
  title: "Concept work",
  description:
    "Concept projects by DXL Solutions: self initiated explorations with invented brands across real estate, fintech, hospitality and skincare.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Work"
        title={
          <>
            Four briefs, <span className="text-gradient">imagined</span> and answered properly.
          </>
        }
        intro="We are a new studio, so instead of borrowing logos we show our thinking. Each study below answers an invented brief the way we would answer yours."
      >
        <div className="mt-10 flex max-w-2xl gap-4 rounded-2xl border border-ember/40 bg-ember/[0.06] p-5">
          <Info className="mt-0.5 size-5 shrink-0 text-ember" aria-hidden />
          <p className="text-[15px] leading-relaxed text-paper/90">
            <strong className="font-semibold">Every project on this page is a concept project.</strong> The brands are
            fictional, the work is self initiated, and nothing here represents a real client, real results or a
            testimonial.
          </p>
        </div>
      </PageHero>

      <nav aria-label="Concept projects" className="border-y border-line">
        <Container>
          <ul className="flex gap-2 overflow-x-auto py-4 [scrollbar-width:none]">
            {concepts.map((c) => (
              <li key={c.slug} className="shrink-0">
                <a href={`#${c.slug}`} className="inline-flex rounded-full border border-line px-4 py-2 text-sm text-mist transition-colors hover:border-paper hover:text-paper">
                  {c.name}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      {concepts.map((c, i) => (
        <section key={c.slug} id={c.slug} className="scroll-mt-24 py-20 sm:py-28" aria-labelledby={`${c.slug}-title`}>
          <Container>
            <Reveal className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <ConceptBadge />
                <h2 id={`${c.slug}-title`} className="mt-5 text-[clamp(2.4rem,6vw,5rem)] leading-[0.98]">
                  {c.name}
                </h2>
                <p className="mt-3 text-sm uppercase tracking-[0.18em] text-mist-deep">
                  {c.sector}, {c.market}
                </p>
              </div>
              <span className="font-display text-6xl font-semibold tracking-[-0.06em] text-paper/10 sm:text-8xl" aria-hidden>
                0{i + 1}
              </span>
            </Reveal>

            <Reveal delay={0.05} className="group mt-10 overflow-hidden rounded-[2rem] border border-line">
              <ConceptVisual slug={c.slug} className="sm:aspect-[16/9]" />
            </Reveal>

            <div className="mt-12 grid gap-12 lg:grid-cols-12">
              <Reveal className="lg:col-span-5">
                <h3 className="text-sm font-medium uppercase tracking-[0.2em] text-signal">The imagined brief</h3>
                <p className="mt-4 text-2xl leading-snug sm:text-[1.75rem]">{c.tagline}</p>
                <p className="mt-5 text-lg leading-relaxed text-mist">{c.premise}</p>
              </Reveal>
              <Reveal className="lg:col-span-4" delay={0.05}>
                <h3 className="text-sm font-medium uppercase tracking-[0.2em] text-signal">Our approach</h3>
                <ul className="mt-4 space-y-4">
                  {c.approach.map((a) => (
                    <li key={a} className="flex gap-3 leading-relaxed text-mist">
                      <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-signal" aria-hidden />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal className="lg:col-span-3" delay={0.1}>
                <h3 className="text-sm font-medium uppercase tracking-[0.2em] text-signal">Scope</h3>
                <ul className="mt-4 space-y-2">
                  {c.deliverables.map((d) => (
                    <li key={d} className="border-b border-line pb-2">
                      {d}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-8 text-sm font-medium uppercase tracking-[0.2em] text-signal">Services</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {c.services.map((slug) => {
                    const s = getService(slug)!;
                    return (
                      <li key={slug}>
                        <Link
                          href={`/services/${slug}`}
                          className="inline-flex rounded-full border border-line-strong px-3 py-1.5 text-sm transition-colors hover:border-signal hover:text-signal"
                        >
                          {s.title}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            </div>
          </Container>
        </section>
      ))}

      <CtaBand title="Your brief, answered for real." body="Tell us what you are working on. Every project is scoped and quoted after a short call." />
    </>
  );
}
