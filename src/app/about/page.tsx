import type { Metadata } from "next";
import { CtaBand } from "@/components/layout/CtaBand";
import { VertexMark } from "@/components/brand/VertexMark";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "DXL Solutions is the creative and technology arm of DXL, based in Karachi and working with companies worldwide on fixed scope projects and monthly retainers.",
  alternates: { canonical: "/about" },
};

const PRINCIPLES = [
  {
    title: "Senior from start to finish",
    body: "Experienced people lead and do the work. You always know who is responsible and you can always reach them.",
  },
  {
    title: "One team, one plan",
    body: "Brand, product and marketing decisions are made together, so nothing is lost between disciplines or suppliers.",
  },
  {
    title: "Clarity over volume",
    body: "Fewer, better ideas, explained plainly. Clear scopes, honest timelines and no jargon in our reports.",
  },
  {
    title: "Built for you to own",
    body: "Code, files, accounts and data belong to you. We document everything, so you are never locked in.",
  },
  {
    title: "Craft in the details",
    body: "Accessibility, performance and the small interactions people notice without knowing why.",
  },
  {
    title: "Measured, then improved",
    body: "We set up measurement before launch and use what we learn to decide what comes next.",
  },
];

const ENGAGEMENTS = [
  {
    label: "Fixed scope projects",
    body: "For a defined outcome: a website, an app release, a brand identity or a launch campaign. We agree a written scope, timeline and quote before work begins, and you review progress every week.",
    points: ["Written scope and quote", "Dated plan with milestones", "Weekly reviews on a live link", "Full handover at the end"],
  },
  {
    label: "Monthly retainers",
    body: "For ongoing work: content and campaigns, product improvements or design support. You reserve a share of the team each month and we plan the work together.",
    points: ["Monthly plan and priorities", "Consistent team who knows your brand", "Monthly review and report", "Flexible as your needs change"],
  },
];

const STEPS = [
  { title: "A short call", body: "Thirty minutes to understand what you need, your timeline and whether we are the right fit." },
  { title: "Scope and quote", body: "A written proposal with deliverables, timeline and cost, usually within a few working days." },
  { title: "Kickoff", body: "Once agreed, we schedule a kickoff, set up shared channels and get to work." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title={
          <>
            The team that built DXL, now <span className="text-gradient">building for you</span>.
          </>
        }
        intro="DXL Solutions is the creative and technology arm of DXL. We are based in Karachi and work with companies in the UK, the Gulf, the US and across Pakistan."
      />

      <section className="py-16 sm:py-24" aria-labelledby="who-title">
        <Container className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Who we are</Eyebrow>
            <h2 id="who-title" className="mt-6 text-[clamp(2.2rem,5vw,4rem)] leading-[1.02]">
              Part of DXL. Karachi based. Working worldwide.
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-mist">
              <p>
                DXL designed its own identity, built its own platforms and runs its own marketing. Doing that in house
                gave us a team that understands how brand, product and growth depend on each other.
              </p>
              <p>
                DXL Solutions offers that team to other companies: founders and established businesses who want one
                accountable partner rather than a chain of freelancers and agencies.
              </p>
              <p>
                Karachi is home. Our working day overlaps the Gulf completely and the UK for most of it, and we plan
                clear updates for clients in the US.
              </p>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <div className="relative mx-auto aspect-square max-w-md overflow-hidden rounded-[2rem] border border-line bg-electric">
              <div className="absolute -top-20 -left-20 size-72 rounded-full bg-signal/70 blur-[90px]" aria-hidden />
              <VertexMark className="absolute inset-[18%] size-[64%]" title="DXL Vertex mark" />
              <p className="absolute right-6 bottom-6 left-6 flex justify-between text-sm font-medium text-paper/80">
                <span>DXL Solutions</span>
                <span>24.86° N, 67.01° E</span>
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-ink-raised py-24 sm:py-32" aria-labelledby="principles-title">
        <Container>
          <Reveal>
            <Eyebrow>Principles</Eyebrow>
            <h2 id="principles-title" className="mt-6 max-w-3xl text-[clamp(2.2rem,5vw,4rem)] leading-[1.02]">
              How we hold ourselves to account.
            </h2>
          </Reveal>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.map((p, i) => (
              <Reveal as="li" key={p.title} delay={(i % 3) * 0.06} className="bg-ink-raised p-7 sm:p-9">
                <span className="font-display text-sm font-semibold text-signal">0{i + 1}</span>
                <h3 className="mt-5 text-2xl">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-mist">{p.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-24 sm:py-32" aria-labelledby="engagements-title">
        <Container>
          <Reveal>
            <Eyebrow>How engagements work</Eyebrow>
            <h2 id="engagements-title" className="mt-6 max-w-3xl text-[clamp(2.2rem,5vw,4rem)] leading-[1.02]">
              Projects with a clear end, or a team on call every month.
            </h2>
            <p className="mt-6 max-w-2xl text-lg text-mist">Every project is scoped and quoted after a short call.</p>
          </Reveal>
          <ul className="mt-14 grid gap-4 lg:grid-cols-2">
            {ENGAGEMENTS.map((e, i) => (
              <Reveal as="li" key={e.label} delay={i * 0.08} className="flex flex-col rounded-[1.75rem] border border-line p-8 sm:p-10">
                <h3 className="text-3xl">{e.label}</h3>
                <p className="mt-4 text-lg leading-relaxed text-mist">{e.body}</p>
                <ul className="mt-8 grid gap-2 sm:grid-cols-2">
                  {e.points.map((p) => (
                    <li key={p} className="rounded-xl bg-ink-panel px-4 py-3 text-[15px]">
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-20">
            <h3 className="text-sm font-medium uppercase tracking-[0.2em] text-mist">How a project starts</h3>
            <ol className="mt-6 grid gap-4 md:grid-cols-3">
              {STEPS.map((s, i) => (
                <li key={s.title} className="relative rounded-[1.5rem] border border-line p-7">
                  <span className="grid size-10 place-items-center rounded-full bg-signal font-display font-semibold text-ink">
                    {i + 1}
                  </span>
                  <h4 className="mt-5 text-xl">{s.title}</h4>
                  <p className="mt-2 leading-relaxed text-mist">{s.body}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
