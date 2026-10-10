import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { VertexMark } from "@/components/brand/VertexMark";
import { whatsappHref } from "@/lib/site";

export function CtaBand({
  title = "Have something to build?",
  body = "Tell us what you are planning. Every project is scoped and quoted after a short call.",
}: {
  title?: string;
  body?: string;
}) {
  const wa = whatsappHref();
  return (
    <section className="py-24 sm:py-32" aria-labelledby="cta-title">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-electric px-6 py-16 sm:px-12 sm:py-20 lg:px-20 lg:py-24">
            <div className="pointer-events-none absolute -right-24 -bottom-32 size-[420px] opacity-25 sm:-right-10 sm:size-[520px]" aria-hidden>
              <VertexMark className="size-full animate-spin-slow" animated={false} title="" />
            </div>
            <div
              className="pointer-events-none absolute -left-32 -top-32 size-[420px] rounded-full bg-signal/60 blur-[100px]"
              aria-hidden
            />
            <div className="relative max-w-3xl">
              <h2 id="cta-title" className="text-[clamp(2.4rem,6vw,5rem)] leading-[0.98]">
                {title}
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/85 sm:text-xl">{body}</p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/contact">Start a project</ButtonLink>
                {wa && (
                  <ButtonLink href={wa} external variant="ghost" className="border-paper/40">
                    Message us on WhatsApp
                  </ButtonLink>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
