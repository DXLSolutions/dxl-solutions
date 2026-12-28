/*
 * Checks every page in the sitemap: search tags, share tags, keywords, schema, robots.txt and llms.txt.
 * Usage: npm run check:seo -- http://localhost:3000   (any running copy of the site)
 */
const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/+$/, "");
const problems = [];
const seen = { title: new Map(), description: new Map() };

const decode = (text) =>
  text
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
const attributes = (tag) =>
  Object.fromEntries(
    [...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map((match) => [
      match[1],
      decode(match[2]),
    ]),
  );
const normalise = (text) => decode(text).toLowerCase().replace(/\s+/g, " ");

const load = async (path) => {
  const response = await fetch(base + path);
  return {
    status: response.status,
    type: response.headers.get("content-type") ?? "",
    body: await response.text(),
  };
};

/* Every node in the graph, however deep. */
const walk = (value, visit) => {
  if (Array.isArray(value)) value.forEach((item) => walk(item, visit));
  else if (value && typeof value === "object") {
    visit(value);
    Object.values(value).forEach((item) => walk(item, visit));
  }
};

const checkPage = async (url, origin) => {
  const path = url.slice(origin.length) || "/";
  const { status, body } = await load(path);
  const fail = (message) => problems.push(`${path}: ${message}`);

  if (status !== 200) return fail(`returned ${status}`);

  const [head, rest] = body.split("</head>");
  const content = rest.replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, " ");
  const joined = normalise(content.replace(/<[^>]+>/g, ""));
  const spaced = normalise(content.replace(/<[^>]+>/g, " "));
  const tags = [...head.matchAll(/<meta [^>]*>/g)].map((match) =>
    attributes(match[0]),
  );
  const metas = (name) =>
    tags.filter((tag) => tag.name === name || tag.property === name);
  const title = decode(
    head.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1] ?? "",
  );

  const single = [
    "description",
    "keywords",
    "robots",
    "og:site_name",
    "og:locale",
    "og:title",
    "og:description",
    "og:type",
    "og:url",
    "og:image",
    "og:image:alt",
    "twitter:card",
    "twitter:title",
    "twitter:description",
    "twitter:image",
    "geo.region",
    "geo.placename",
    "geo.position",
    "ICBM",
  ];
  const get = (name) => metas(name)[0]?.content ?? "";

  for (const name of single) {
    if (metas(name).length !== 1)
      fail(`${name} appears ${metas(name).length} times`);
    else if (!get(name)) fail(`${name} is empty`);
  }

  const canonicals = [
    ...head.matchAll(/<link [^>]*rel="canonical"[^>]*>/g),
  ].map((match) => attributes(match[0]).href);

  if (canonicals.length !== 1 || canonicals[0] !== url)
    fail(`canonical is ${canonicals.join(", ") || "missing"}, expected ${url}`);
  if (get("og:url") !== url) fail(`og:url is ${get("og:url")}`);
  if (get("robots").includes("noindex"))
    fail("is in the sitemap but set to noindex");
  if (title.length < 15 || title.length > 60)
    fail(`title is ${title.length} characters`);
  if (get("description").length < 70 || get("description").length > 160)
    fail(`description is ${get("description").length} characters`);
  if (get("og:title") !== title || get("twitter:title") !== title)
    fail("share titles differ from the title");
  if ((body.match(/<h1[\s>]/g) ?? []).length !== 1)
    fail("needs exactly one h1");
  if (/<img (?![^>]*\balt=)[^>]*>/.test(body)) fail("has an image without alt");

  for (const [kind, value] of [
    ["title", title],
    ["description", get("description")],
  ]) {
    if (seen[kind].has(value))
      fail(`${kind} is the same as ${seen[kind].get(value)}`);
    seen[kind].set(value, path);
  }

  for (const image of new Set([get("og:image"), get("twitter:image")])) {
    if (!image.startsWith(origin))
      fail(`share image is not a full address: ${image}`);
    else if ((await fetch(base + image.slice(origin.length))).status !== 200)
      fail(`share image does not load: ${image}`);
  }

  const keywords = get("keywords").split(", ").filter(Boolean);
  const text = `${joined} ${spaced}`;
  const hasWord = (word) =>
    new RegExp(
      `(^|[^\\p{L}\\p{N}])${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}($|[^\\p{L}\\p{N}])`,
      "u",
    ).test(text);
  const missing = keywords.filter(
    (keyword) => !normalise(keyword).split(/,? /).every(hasWord),
  );

  if (missing.length) fail(`keywords not on the page: ${missing.join(", ")}`);
  if (new Set(keywords.map(normalise)).size !== keywords.length)
    fail("has a repeated keyword");

  const types = [];

  for (const [, json] of body.matchAll(
    /<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g,
  )) {
    let schema;
    try {
      schema = JSON.parse(json);
    } catch {
      fail("has schema that is not valid JSON");
      continue;
    }

    if (schema["@context"] !== "https://schema.org")
      fail("has schema without a context");

    walk(schema, (node) => {
      if (node["@type"]) types.push(node["@type"]);
      for (const key of ["@id", "url", "item", "image", "logo"]) {
        if (typeof node[key] === "string" && !node[key].startsWith("https://"))
          fail(`schema ${key} is not a full address: ${node[key]}`);
      }
      if (node["@type"] === "ProfessionalService" && !node.address)
        fail("schema has a ProfessionalService without an address");
      /* An answer in the schema has to be readable on the page. */
      if (
        node["@type"] === "Question" &&
        !(
          text.includes(normalise(node.name)) &&
          text.includes(normalise(node.acceptedAnswer.text))
        )
      )
        fail(`FAQ is not on the page: ${node.name}`);
    });
  }

  for (const type of [
    "WebSite",
    ...(path === "/" ? ["ProfessionalService"] : ["BreadcrumbList"]),
  ]) {
    if (!types.includes(type)) fail(`schema has no ${type}`);
  }

  console.log(
    `${path}\n  title (${title.length}) ${title}\n  description (${get("description").length}) ${get("description")}\n  keywords ${keywords.length - missing.length}/${keywords.length} found on the page\n  schema ${[...new Set(types)].join(", ")}`,
  );
};

const sitemap = await load("/sitemap.xml");
const urls = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) =>
  decode(match[1]),
);

if (sitemap.status !== 200 || !sitemap.type.includes("xml") || !urls.length) {
  console.error(`No sitemap at ${base}/sitemap.xml`);
  process.exit(1);
}

const origin = new URL(urls[0]).origin;

for (const url of urls) await checkPage(url, origin);

for (const [, image] of sitemap.body.matchAll(
  /<image:loc>([^<]+)<\/image:loc>/g,
)) {
  if (
    (await fetch(base + decode(image).slice(origin.length), { method: "HEAD" }))
      .status !== 200
  )
    problems.push(`sitemap image does not load: ${image}`);
}

const robots = await load("/robots.txt");
if (
  robots.status !== 200 ||
  !robots.body.includes(`Sitemap: ${origin}/sitemap.xml`)
)
  problems.push("robots.txt is missing or does not point to the sitemap");

const llms = await load("/llms.txt");
if (llms.status !== 200 || !llms.type.includes("text/plain"))
  problems.push("llms.txt is missing");

/* Every page linked from llms.txt, and every page the home page links to, belongs in the sitemap. */
const home = await load("/");
const linked = [...llms.body.matchAll(/\]\((https:[^)#]+)/g)]
  .map((match) => match[1])
  .concat(
    [...home.body.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)].map(
      (match) => origin + match[1],
    ),
  );
for (const link of new Set(linked))
  if (!urls.includes(link))
    problems.push(`linked but not in the sitemap: ${link}`);

const missingPage = await load("/this-page-does-not-exist");
if (missingPage.status !== 404 || !missingPage.body.includes("noindex"))
  problems.push("the 404 page should return 404 and noindex");

console.log(
  problems.length
    ? `\n${problems.length} problems:\n- ${problems.join("\n- ")}`
    : `\nAll ${urls.length} pages pass.`,
);
process.exit(problems.length ? 1 : 0);
