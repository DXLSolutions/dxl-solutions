import { Clock3, Layers, MapPin, UserCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

const REASONS = [
  {
    icon: UserCheck,
    title: "Senior people on your project",
    body: "The people you meet on the call are the people who do the work. No handover to a junior team once the contract is signed.",
  },
  {
    icon: Layers,
    title: "One team for brand, product and growth",
    body: "Designers, engineers and marketers sit together. Fewer briefs, fewer meetings and nothing lost between suppliers.",
  },
  {
    icon: MapPin,
    title: "A Karachi team with an international standard",
    body: "We build to the same standard whether the client is in London, Dubai, New York or down the road in Clifton.",
  },
  {
    icon: Clock3,
    title: "Comfortable across time zones",
    body: "Karachi overlaps the Gulf for the whole working day and the UK for most of it. For the US we plan clear async updates and overlap where it matters.",
  },
];

export function WhyUs() {
  return (
    <section className="py-24 sm:py-32" aria-labelledby="why-title">
      <Container className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <Eyebrow index="04">Why DXL Solutions</Eyebrow>
              <h2 id="why-title" className="mt-6 text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.02]">
                We did it for ourselves before we offered it to you.
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-mist">
                DXL built its own brand, platforms and marketing in house. DXL Solutions puts that same team and standard
                to work for other companies.
              </p>
            </Reveal>
          </div>
        </div>
        <ul className="grid gap-4 lg:col-span-7">
          {REASONS.map((r, i) => (
            <Reveal as="li" key={r.title} delay={i * 0.06}>
              <div className="flex gap-6 rounded-[1.5rem] border border-line bg-ink-raised p-6 sm:p-8">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-line-strong text-signal">
                  <r.icon className="size-5" aria-hidden />
                </span>
                <div>
                  <h3 className="text-xl sm:text-2xl">{r.title}</h3>
                  <p className="mt-2 leading-relaxed text-mist">{r.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
