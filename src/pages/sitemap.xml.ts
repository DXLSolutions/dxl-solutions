import type { GetServerSideProps } from "next";

import { absoluteUrl } from "@/lib/schema";
import { liveProjects } from "@/constants/work";
import { serviceSlugs } from "@/constants/services";

const escapeXml = (value: string): string => {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
};

/* No lastmod: search engines ignore the whole field once it is found to be wrong, and nothing here records real edit dates. */
export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const pages: { path: string; images?: string[] }[] = [
    { path: "/" },
    { path: "/services" },
    ...serviceSlugs.map((slug) => ({ path: `/services/${slug}` })),
    { path: "/work", images: liveProjects.map((project) => project.photo.src) },
    { path: "/about" },
    { path: "/contact" },
    { path: "/privacy" },
  ];

  const urls = pages.map(({ path, images = [] }) => {
    const imageTags = images
      .map(
        (src) =>
          `<image:image><image:loc>${escapeXml(absoluteUrl(src))}</image:loc></image:image>`,
      )
      .join("");

    return `  <url><loc>${escapeXml(absoluteUrl(path))}</loc>${imageTags}</url>`;
  });

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader(
    "Cache-Control",
    "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800",
  );
  res.end(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join("\n")}\n</urlset>\n`,
  );

  return { props: {} };
};

const Sitemap = (): null => null;

export default Sitemap;
