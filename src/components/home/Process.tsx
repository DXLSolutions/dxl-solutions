import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

const STEPS = [
  {
    title: "Discover",
    body: "A short call, then a focused discovery: your goals, your audience and what success looks like. You receive a written scope and quote.",
  },
  {
    title: "Design",
    body: "Strategy becomes something you can see and click. We test the important parts early, while change is still easy.",
  },
  {
    title: "Build",
    body: "Engineering and production in short cycles, with a live link you can review every week. No black box, no surprises.",
  },
  {
    title: "Grow",
    body: "Launch is the start. We measure what happens, improve what matters and keep the brand and product moving together.",
  },
];

export function Process({ index = "02" }: { index?: string }) {
  return (
    <section className="relative overflow-hidden bg-ink-raised py-24 sm:py-32" aria-labelledby="process-title">
      <Container>
        <Reveal>
          <Eyebrow index={index}>How we work</Eyebrow>
          <h2 id="process-title" className="mt-6 max-w-3xl text-[clamp(2.2rem,5vw,4.25rem)] leading-[1]">
            Discover, design, build, grow.
          </h2>
        </Reveal>
        <ol className="mt-16 grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.08} className="group relative bg-ink-raised p-7 sm:p-8">
              <span aria-hidden className="font-display text-[5.5rem] leading-none font-semibold tracking-[-0.06em] text-paper/[0.08] transition-colors duration-500 group-hover:text-signal/40">
                0{i + 1}
              </span>
              <h3 className="mt-6 text-2xl">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-mist">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
