import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { serviceIcons } from "@/components/home/ServicesGrid";
import { CtaBand } from "@/components/layout/CtaBand";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Faq } from "@/components/ui/Faq";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { getService, services } from "@/lib/services";

export const dynamicParams = false;

const CTA_TITLES = {
  web: "Planning a new website or web app?",
  apps: "Have an app idea worth building properly?",
  marketing: "Ready for marketing that is measured properly?",
  brand: "Is your brand ready for where you are going?",
} as const;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | DXL Solutions`,
      description: service.metaDescription,
      url: `/services/${service.slug}`,
      images: "/opengraph-image",
    },
    twitter: { card: "summary_large_image", images: "/opengraph-image" },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const Icon = serviceIcons[service.slug];
  const others = services.filter((s) => s.slug !== service.slug);
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        // Static, developer authored content from services.ts. Not user input.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <PageHero eyebrow={service.title} title={service.headline} intro={service.intro}>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={`/contact?service=${service.slug}`}>Discuss your project</ButtonLink>
          <ButtonLink href="/work" variant="ghost">
            See concept work
          </ButtonLink>
        </div>
      </PageHero>

      {/* What we do */}
      <section className="py-20 sm:py-28" aria-labelledby="what-title">
        <Container>
          <Reveal className="flex items-center gap-4">
            <span className="grid size-12 place-items-center rounded-2xl bg-signal text-ink">
              <Icon className="size-5" aria-hidden />
            </span>
            <h2 id="what-title" className="text-[clamp(2rem,4.5vw,3.5rem)] leading-none">
              What we do
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-[1.75rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {service.whatWeDo.map((item, i) => (
              <Reveal as="li" key={item.title} delay={(i % 3) * 0.06} className="bg-ink p-7 sm:p-8">
                <h3 className="text-xl sm:text-2xl">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-mist">{item.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Deliverables */}
      <section className="bg-ink-raised py-20 sm:py-28" aria-labelledby="deliverables-title">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Deliverables</Eyebrow>
            <h2 id="deliverables-title" className="mt-6 text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.02]">
              What you receive.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-mist">
              The exact list depends on your scope. These are the pieces most projects include.
            </p>
          </Reveal>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {service.deliverables.map((d, i) => (
              <Reveal as="li" key={d} delay={(i % 2) * 0.05} className="flex items-start gap-3 rounded-2xl border border-line bg-ink p-5">
                <Check className="mt-0.5 size-5 shrink-0 text-signal" aria-hidden />
                <span className="leading-snug">{d}</span>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Process */}
      <section className="py-20 sm:py-28" aria-labelledby="process-title">
        <Container>
          <Reveal>
            <Eyebrow>Process</Eyebrow>
            <h2 id="process-title" className="mt-6 text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.02]">
              From the opening conversation to launch and beyond.
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step, i) => (
              <Reveal as="li" key={step.title} delay={i * 0.06} className="relative rounded-[1.5rem] border border-line p-7">
                <span className="font-display text-sm font-semibold text-signal">Step 0{i + 1}</span>
                <h3 className="mt-4 text-2xl">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-mist">{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Stack */}
      <section className="pb-20 sm:pb-28" aria-labelledby="stack-title">
        <Container>
          <Reveal className="rounded-[2rem] border border-line bg-[linear-gradient(135deg,var(--ink-panel),var(--ink))] p-7 sm:p-12">
            <h2 id="stack-title" className="text-[clamp(1.8rem,3.6vw,2.75rem)] leading-[1.05]">
              Typical stack and tools
            </h2>
            <p className="mt-3 max-w-2xl text-mist">
              We choose tools to suit the project and your team, not the other way round. These are the ones we reach for
              most often.
            </p>
            <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {service.stack.map((g) => (
                <div key={g.group}>
                  <dt className="text-sm font-medium uppercase tracking-[0.16em] text-mist-deep">{g.group}</dt>
                  <dd className="mt-4 flex flex-wrap gap-2">
                    {g.items.map((item) => (
                      <span key={item} className="rounded-full border border-line-strong px-3 py-1.5 text-sm">
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </section>

      {/* FAQ */}
      <section className="pb-12" aria-labelledby="faq-title">
        <Container className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Eyebrow>FAQ</Eyebrow>
            <h2 id="faq-title" className="mt-6 text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.02]">
              Good questions.
            </h2>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={0.05}>
            <Faq items={service.faq} />
          </Reveal>
        </Container>
      </section>

      <CtaBand title={CTA_TITLES[service.slug]} />

      {/* Other services */}
      <section className="pb-24" aria-labelledby="other-title">
        <Container>
          <h2 id="other-title" className="text-sm font-medium uppercase tracking-[0.2em] text-mist">
            Other services
          </h2>
          <ul className="mt-6 grid gap-3 md:grid-cols-3">
            {others.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex items-center justify-between rounded-2xl border border-line p-5 transition-colors hover:border-signal/60"
                >
                  <span className="text-lg font-medium">{s.title}</span>
                  <ArrowUpRight className="size-4 text-signal transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
