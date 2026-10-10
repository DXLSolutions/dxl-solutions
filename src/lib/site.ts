/**
 * Single source of truth for contact details and site wide settings.
 * Change the email here (planned: solutions@dxl.global) and it updates
 * everywhere: header, footer, contact page, privacy notice and JSON-LD.
 */
const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

export const site = {
  name: "DXL Solutions",
  parent: "DXL",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://solutions.dxl.global").replace(/\/$/, ""),
  email: "info@dxl.global",
  /** Digits only, international format. Empty string hides WhatsApp everywhere. */
  whatsapp: whatsappNumber,
  location: "Karachi, Pakistan",
  description:
    "DXL Solutions is a creative and technology team in Karachi building websites, mobile apps, brands and marketing for companies in the UK, the Gulf, the US and Pakistan.",
  nav: [
    { href: "/services", label: "Services" },
    { href: "/work", label: "Work" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export function whatsappHref(text = "Hello DXL Solutions, I would like to discuss a project.") {
  if (!site.whatsapp) return null;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
