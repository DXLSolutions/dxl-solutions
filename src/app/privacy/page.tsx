import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy notice",
  description: "How DXL Solutions handles the information you send through this website.",
  alternates: { canonical: "/privacy" },
};

const UPDATED = "10 October 2026";

export default function PrivacyPage() {
  return (
    <section className="pt-36 pb-24 sm:pt-44">
      <Container className="max-w-3xl">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-mist">Last updated {UPDATED}</p>
        <h1 className="mt-6 text-[clamp(2.6rem,6vw,4.5rem)] leading-[1]">Privacy notice</h1>
        <div className="mt-12 space-y-10 text-lg leading-relaxed text-mist [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:text-paper [&_a]:text-paper [&_a]:underline [&_a]:underline-offset-4">
          <p>
            This notice explains how DXL Solutions, part of DXL, based in {site.location}, handles personal information
            collected through this website.
          </p>
          <div>
            <h2>What we collect</h2>
            <p>
              When you send an enquiry we receive the details you enter: your name, company, email address, phone or
              WhatsApp number if you choose to give it, the services you are interested in, your budget range, timeline
              and message. We also record basic campaign information from the page address (such as utm tags) so we know
              how you found us.
            </p>
          </div>
          <div>
            <h2>How we use it</h2>
            <p>
              Only to reply to your enquiry, prepare a proposal and keep a record of our conversation. We do not sell your
              information and we do not add you to marketing lists without asking.
            </p>
          </div>
          <div>
            <h2>Where it is stored</h2>
            <p>
              Enquiries are delivered to our internal customer records system and to our team by email through a
              transactional email provider. Our website is hosted on Vercel, which keeps short lived technical logs to
              operate the service securely.
            </p>
          </div>
          <div>
            <h2>Cookies and analytics</h2>
            <p>This website does not use advertising or analytics cookies.</p>
          </div>
          <div>
            <h2>How long we keep it</h2>
            <p>
              We keep enquiry records for as long as needed to respond and, if we work together, for the length of the
              engagement and any period required by law. You can ask us to delete your information at any time.
            </p>
          </div>
          <div>
            <h2>Your rights</h2>
            <p>
              You can ask to see, correct or delete the information we hold about you, or object to how we use it. Email{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a> and we will respond within 30 days.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
