import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell DXL Solutions about your website, app, brand or marketing project. Every project is scoped and quoted after a short call.",
  alternates: { canonical: "/contact" },
};

const NEXT_STEPS = [
  "We read every enquiry and reply within two working days.",
  "A short call to understand your goals, timeline and budget.",
  "A written scope and quote, with no obligation.",
];

export default function ContactPage() {
  const wa = whatsappHref();
  return (
    <section className="relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <div className="pointer-events-none absolute -top-40 -left-40 size-[520px] rounded-full bg-electric/40 blur-[120px]" aria-hidden />
      <Container className="relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow>Contact</Eyebrow>
            <h1 className="mt-6 text-[clamp(2.6rem,6.5vw,5.25rem)] leading-[0.98]">
              Tell us what you are <span className="text-gradient">building</span>.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-mist">
              Every project is scoped and quoted after a short call. Share as much or as little as you like and we will
              take it from there.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="mt-10 space-y-3">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-ink-raised p-4 transition-colors hover:border-signal/60"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-electric/30 text-signal">
                    <Mail className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-sm text-mist">Email</span>
                    <span className="block font-medium break-all">{site.email}</span>
                  </span>
                </a>
              </li>
              {wa && (
                <li>
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-line bg-ink-raised p-4 transition-colors hover:border-signal/60"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-electric/30 text-signal">
                      <MessageCircle className="size-5" aria-hidden />
                    </span>
                    <span>
                      <span className="block text-sm text-mist">WhatsApp</span>
                      <span className="block font-medium">Message us on WhatsApp</span>
                    </span>
                  </a>
                </li>
              )}
              <li className="flex items-center gap-4 rounded-2xl border border-line p-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-electric/30 text-signal">
                  <MapPin className="size-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-sm text-mist">Based in</span>
                  <span className="block font-medium">{site.location}. Working worldwide.</span>
                </span>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.15}>
            <h2 className="mt-12 text-sm font-medium uppercase tracking-[0.2em] text-mist">What happens next</h2>
            <ol className="mt-5 space-y-4">
              {NEXT_STEPS.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line-strong font-display text-sm font-semibold text-signal">
                    {i + 1}
                  </span>
                  <span className="pt-1 leading-relaxed text-mist">{step}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={0.05}>
            <Suspense fallback={<div className="min-h-[760px] rounded-[1.75rem] border border-line bg-ink-raised" aria-hidden />}>
              <EnquiryForm />
            </Suspense>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
