"use client";

import { m } from "framer-motion";
import { VertexMark } from "@/components/brand/VertexMark";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WorldClocks } from "./WorldClocks";

const ease = [0.16, 1, 0.3, 1] as const;

const lines = [
  { text: "We build brands,", accent: false },
  { text: "products and growth", accent: true },
  { text: "for ambitious companies.", accent: false },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 sm:pt-44 sm:pb-24" aria-labelledby="hero-title">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
      <div className="pointer-events-none absolute -top-48 -right-40 size-[640px] rounded-full bg-electric/50 blur-[140px]" aria-hidden />
      <div className="pointer-events-none absolute top-1/3 -left-40 size-[380px] rounded-full bg-signal/20 blur-[120px]" aria-hidden />
      <m.div
        className="pointer-events-none absolute top-24 -right-24 hidden size-[560px] opacity-[0.07] lg:block"
        initial={{ opacity: 0, rotate: -8 }}
        animate={{ opacity: 0.07, rotate: 0 }}
        transition={{ duration: 1.6, ease }}
        aria-hidden
      >
        <VertexMark className="size-full animate-drift" animated={false} title="" />
      </m.div>

      <Container className="relative">
        <m.p
          className="inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-ink/60 px-4 py-2 text-sm text-mist backdrop-blur"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          <span className="size-2 animate-pulse-dot rounded-full bg-ember" aria-hidden />
          Based in Karachi. Working worldwide.
        </m.p>

        <h1 id="hero-title" className="mt-8 text-[clamp(2.75rem,9.2vw,8.75rem)] leading-[0.92] tracking-[-0.05em]">
          {lines.map((line, i) => (
            <span key={line.text} className="block overflow-hidden pb-[0.08em]">
              <m.span
                className={line.accent ? "text-gradient block" : "block"}
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.1 + i * 0.1, ease }}
              >
                {line.text}
              </m.span>
            </span>
          ))}
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
          <m.p
            className="max-w-xl text-lg leading-relaxed text-mist sm:text-xl lg:col-span-6"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease }}
          >
            DXL Solutions is one senior team for strategy, design, engineering and marketing. Websites, mobile apps,
            brands and campaigns for companies in the UK, the Gulf, the US and Pakistan.
          </m.p>
          <m.div
            className="flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:justify-end"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease }}
          >
            <ButtonLink href="/contact">Start a project</ButtonLink>
            <ButtonLink href="/work" variant="ghost">
              See concept work
            </ButtonLink>
          </m.div>
        </div>

        <m.div
          className="mt-16 sm:mt-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
        >
          <WorldClocks />
        </m.div>
      </Container>
    </section>
  );
}
