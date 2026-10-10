import type { Metadata } from "next";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { Process } from "@/components/home/Process";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Websites and web apps, mobile apps, marketing and social, branding and design. One senior team in Karachi working with companies worldwide.",
  alternates: { canonical: "/services" },
};

const ENGAGEMENTS = [
  {
    title: "Fixed scope projects",
    body: "A defined outcome, such as a website, an app release or a brand identity, with a written scope, timeline and quote agreed before work begins.",
  },
  {
    title: "Monthly retainers",
    body: "A reserved share of the team each month for ongoing design, development, content and campaigns, reviewed together every month.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Everything a growing company needs to <span className="text-gradient">look, work and sell</span> better.
          </>
        }
        intro="Four disciplines under one roof. Use one, or bring us in across all four so your brand, product and marketing move together."
      />
      <ServicesGrid heading={false} />
      <Process index="" />
      <section className="py-24 sm:py-32" aria-labelledby="engage-title">
        <Container>
          <Reveal>
            <h2 id="engage-title" className="max-w-3xl text-[clamp(2.2rem,5vw,4.25rem)] leading-[1]">
              Two simple ways to work with us.
            </h2>
            <p className="mt-6 max-w-2xl text-lg text-mist">Every project is scoped and quoted after a short call.</p>
          </Reveal>
          <ul className="mt-12 grid gap-4 md:grid-cols-2">
            {ENGAGEMENTS.map((e, i) => (
              <Reveal as="li" key={e.title} delay={i * 0.08} className="rounded-[1.75rem] border border-line bg-ink-raised p-8 sm:p-10">
                <h3 className="text-2xl sm:text-3xl">{e.title}</h3>
                <p className="mt-4 text-lg leading-relaxed text-mist">{e.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
