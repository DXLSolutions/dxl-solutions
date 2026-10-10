import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";

const POINTS = [
  "Meet us in person in Karachi",
  "Work in English or Urdu",
  "Quotes in PKR or USD",
  "Local market knowledge, international finish",
];

export function PakistanNote() {
  return (
    <section className="py-8 sm:py-12" aria-labelledby="pakistan-title">
      <Container>
        <Reveal>
          <div className="relative grid gap-10 overflow-hidden rounded-[2rem] border border-line bg-[linear-gradient(135deg,var(--ink-panel),var(--ink))] p-7 sm:p-12 lg:grid-cols-12 lg:items-center lg:p-16">
            <p
              aria-hidden
              className="pointer-events-none absolute -right-6 -bottom-10 select-none font-display text-[clamp(5rem,16vw,13rem)] leading-none font-semibold tracking-[-0.06em] text-paper/[0.04]"
            >
              Karachi
            </p>
            <div className="relative lg:col-span-6">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-signal">Pakistan</p>
              <h2 id="pakistan-title" className="mt-4 text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.02]">
                Based in Karachi, building for Pakistani businesses too.
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-mist">
                Pakistani companies get the same team and the same standard we bring to international briefs, with the convenience
                of a partner in your city.
              </p>
            </div>
            <div className="relative lg:col-span-6">
              <ul className="grid gap-3 sm:grid-cols-2">
                {POINTS.map((p) => (
                  <li key={p} className="flex items-start gap-3 rounded-2xl border border-line bg-ink/60 p-4">
                    <Check className="mt-0.5 size-5 shrink-0 text-signal" aria-hidden />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <ButtonLink href="/contact" variant="ghost" className="mt-6">
                Talk to us in Karachi
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
