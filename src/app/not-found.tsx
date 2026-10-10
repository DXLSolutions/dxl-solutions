import { VertexMark } from "@/components/brand/VertexMark";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80svh] items-center overflow-hidden pt-32 pb-20">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
      <div className="pointer-events-none absolute -top-40 left-1/2 size-[520px] -translate-x-1/2 rounded-full bg-electric/40 blur-[120px]" aria-hidden />
      <Container className="relative text-center">
        <VertexMark className="mx-auto size-16" title="" />
        <p className="mt-10 font-display text-[clamp(6rem,22vw,14rem)] leading-[0.8] font-semibold tracking-[-0.06em] text-gradient">
          404
        </p>
        <h1 className="mt-8 text-3xl sm:text-5xl">This page does not exist.</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-mist">
          The link may be old or mistyped. Everything we do is one click away from here.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/services" variant="ghost">
            View services
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
