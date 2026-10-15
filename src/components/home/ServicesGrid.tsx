import Link from "next/link";
import { ArrowUpRight, Code2, Megaphone, PenTool, Smartphone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { services, type ServiceSlug } from "@/lib/services";

export const serviceIcons: Record<ServiceSlug, typeof Code2> = {
  web: Code2,
  apps: Smartphone,
  marketing: Megaphone,
  brand: PenTool,
};

export function ServicesGrid({ heading = true }: { heading?: boolean }) {
  return (
    <section className="py-24 sm:py-32" aria-labelledby="services-title">
      <Container>
        {!heading && (
          <h2 id="services-title" className="sr-only">
            Services
          </h2>
        )}
        {heading && (
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <Eyebrow index="01">Services</Eyebrow>
              <h2 id="services-title" className="mt-6 text-[clamp(2.2rem,5vw,4.25rem)] leading-[1]">
                Four disciplines. One team that talks to itself.
              </h2>
            </Reveal>
            <Reveal className="lg:col-span-5" delay={0.1}>
              <p className="text-lg leading-relaxed text-mist">
                Brand, product and growth usually live with three different suppliers. We keep them together, so the
                thinking behind your identity carries through to your app and your next campaign.
              </p>
            </Reveal>
          </div>
        )}

        <ul className={heading ? "mt-16 grid gap-4 md:grid-cols-2" : "grid gap-4 md:grid-cols-2"}>
          {services.map((s, i) => {
            const Icon = serviceIcons[s.slug];
            return (
              <Reveal as="li" key={s.slug} delay={(i % 2) * 0.08}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-ink-raised p-7 transition-colors duration-500 hover:border-signal/60 sm:p-10"
                >
                  <div
                    className="pointer-events-none absolute -right-20 -bottom-20 size-72 rounded-full bg-signal/0 blur-[80px] transition-colors duration-700 group-hover:bg-signal/30"
                    aria-hidden
                  />
                  <div className="relative flex items-center justify-between">
                    <span className="grid size-12 place-items-center rounded-2xl bg-electric/30 text-signal transition-colors duration-500 group-hover:bg-signal group-hover:text-ink">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="font-display text-sm text-mist-deep">0{i + 1}</span>
                  </div>
                  <h3 className="relative mt-14 text-3xl leading-tight sm:text-[2.6rem]">{s.title}</h3>
                  <p className="relative mt-4 max-w-md text-[17px] leading-relaxed text-mist">{s.summary}</p>
                  <ul className="relative mt-8 flex flex-wrap gap-2">
                    {s.highlights.map((h) => (
                      <li key={h} className="rounded-full border border-line px-3 py-1 text-sm text-mist">
                        {h}
                      </li>
                    ))}
                  </ul>
                  <span className="relative mt-10 inline-flex items-center gap-2 text-[15px] font-medium">
                    Explore {s.short.toLowerCase()}
                    <ArrowUpRight
                      className="size-4 text-signal transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
