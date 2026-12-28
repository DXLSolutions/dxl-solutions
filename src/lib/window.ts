/* The public address of the site. Used for canonical links, share tags, schema and the sitemap, so it must be the same on the server and in the browser. */
export const getOrigin = (): string => {
  return (
    process.env.NEXT_PUBLIC_SITE_URL || "https://solutions.dxl.global"
  ).replace(/\/+$/, "");
};
