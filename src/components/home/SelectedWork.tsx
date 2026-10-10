import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { concepts } from "@/lib/work";
import { ConceptCard } from "./ConceptCard";

export function SelectedWork() {
  return (
    <section className="py-24 sm:py-32" aria-labelledby="work-title">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow index="03">Selected work</Eyebrow>
            <h2 id="work-title" className="mt-6 text-[clamp(2.2rem,5vw,4.25rem)] leading-[1]">
              How we think, shown in four briefs.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <p className="text-lg leading-relaxed text-mist">
              These are concept projects: self initiated explorations with invented brands. They are not client work and
              make no claims about results. They show the range and care we bring to a real brief.
            </p>
          </Reveal>
        </div>
        <ul className="mt-16 grid gap-x-6 gap-y-14 md:grid-cols-2">
          {concepts.map((c, i) => (
            <Reveal as="li" key={c.slug} delay={(i % 2) * 0.1} className={i % 2 === 1 ? "md:mt-20" : undefined}>
              <ConceptCard concept={c} />
            </Reveal>
          ))}
        </ul>
        <div className="mt-16 flex justify-center">
          <ButtonLink href="/work" variant="ghost">
            Read the concept studies
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
