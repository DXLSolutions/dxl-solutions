import Link from "next/link";
import { VertexMark } from "@/components/brand/VertexMark";
import { Container } from "@/components/ui/Container";
import { services } from "@/lib/services";
import { site, whatsappHref } from "@/lib/site";

export function Footer() {
  const wa = whatsappHref();
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-line pt-20 pb-10">
      <Container>
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <VertexMark className="size-12" animated={false} title="" />
            <p className="mt-6 max-w-sm text-lg leading-relaxed text-paper">
              DXL Solutions, part of DXL. Karachi, Pakistan.
            </p>
            <p className="mt-3 max-w-sm text-mist">Brand, product and growth for companies in the UK, the Gulf, the US and Pakistan.</p>
          </div>
          <nav aria-label="Services" className="md:col-span-3">
            <h2 className="text-sm font-medium uppercase tracking-[0.2em] text-mist-deep">Services</h2>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-mist transition-colors hover:text-paper">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-4">
            <h2 className="text-sm font-medium uppercase tracking-[0.2em] text-mist-deep">Contact</h2>
            <ul className="mt-5 space-y-3">
              <li>
                <a href={`mailto:${site.email}`} className="text-paper underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-signal">
                  {site.email}
                </a>
              </li>
              {wa && (
                <li>
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="text-mist transition-colors hover:text-paper">
                    WhatsApp
                  </a>
                </li>
              )}
              <li className="text-mist">{site.location}</li>
              <li>
                <Link href="/work" className="text-mist transition-colors hover:text-paper">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-mist transition-colors hover:text-paper">
                  About
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p
          aria-hidden
          className="pointer-events-none mt-20 select-none font-display text-[clamp(4rem,19vw,17rem)] font-semibold leading-[0.8] tracking-[-0.06em] text-paper/[0.06]"
        >
          Solutions
        </p>

        <div className="mt-8 flex flex-col gap-4 border-t border-line pt-6 text-sm text-mist-deep sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} DXL Solutions. All rights reserved.</p>
          <ul className="flex gap-6">
            <li>
              <Link href="/privacy" className="transition-colors hover:text-paper">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/contact" className="transition-colors hover:text-paper">
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
