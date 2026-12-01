import slugify from "@sindresorhus/slugify";
import tools from "~/tools.json";

export const SITE_URL = "https://bluesky.garden";
export const SITE_NAME = "Bluesky.Garden";

export const toSlug = (value: string) => slugify(value, { decamelize: true });

/** Tool slug: the optional `slug` field in tools.json, otherwise derived from the name. */
const slugOverrides = new Map(
  (tools as { name: string; slug?: string }[])
    .filter((tool) => tool.slug)
    .map((tool) => [tool.name, tool.slug as string])
);
export const toolSlugFromName = (name: string) => slugOverrides.get(name) ?? toSlug(name);

export const toolPath = (name: string) => `/tools/${toolSlugFromName(name)}`;
export const categoryPath = (name: string) => `/categories/${toSlug(name)}`;
export const guidePath = (slug: string) => `/guides/${slug}`;
export const alternativesPath = (name: string) => `/alternatives/${toolSlugFromName(name)}`;

/** Absolute URL without a trailing slash (except for the site root). */
export const absoluteUrl = (path: string) => {
  const normalized = path.replace(/\/+$/, "").replace(/\.html$/, "");
  return normalized ? `${SITE_URL}${normalized}` : `${SITE_URL}/`;
};

export const truncate = (value: string, max: number) => {
  const clean = value.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  // Japanese text has no spaces: cut at the character limit.
  const head = lastSpace > max / 2 ? cut.slice(0, lastSpace) : cut;
  return `${head.replace(/[,.;:、。\s]+$/, "")}…`;
};

export type Crumb = { name: string; path: string };

export const breadcrumbJsonLd = (crumbs: Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((crumb, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: crumb.name,
    item: absoluteUrl(crumb.path),
  })),
});

export type Faq = { question: string; answer: string };

export const faqJsonLd = (faq: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});
