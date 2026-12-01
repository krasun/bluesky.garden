import fs from "node:fs";
import path from "node:path";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";
import stats from "~/data/bluesky-stats.json";
import { LOCALES, type Locale, formatNumber, localizePath, t } from "~/i18n/ui";
import { alternativesPath, categoryPath, guidePath, toolPath, truncate } from "~/lib/seo";
import {
  ALTERNATIVES_PAGE_LIMIT,
  allCategories,
  allTools,
  getAlternatives,
  getCategoryText,
  getToolText,
} from "~/lib/tools";

export type OgGuide = { slug: string; title: string; description: string };

export type OgPage = { path: string; locale: Locale; eyebrow: string; title: string; subtitle: string };

/** `/ja/tools/x` → `ja/tools/x`, `/` → `index`. Mirrors the image URL built in Layout.astro. */
export const ogParam = (pagePath: string) => pagePath.replace(/^\//, "") || "index";

/** Guides are passed in so this runs outside Astro (no astro:content). */
export const getOgPages = async (
  getGuides: (locale: Locale) => Promise<OgGuide[]>
): Promise<OgPage[]> => {
  const pages: OgPage[] = [];

  for (const locale of LOCALES) {
    const l = (p: string) => localizePath(p, locale);
    const push = (p: string, eyebrow: string, title: string, subtitle: string) =>
      pages.push({ path: ogParam(l(p)), locale, eyebrow, title, subtitle });

    push("/", "Bluesky.Garden", t(locale, "home.title").split(" — ")[0], t(locale, "home.description", { count: allTools.filter((tool) => !tool.archived).length }));
    push("/categories", "Bluesky.Garden", t(locale, "categories.heading"), t(locale, "categories.description"));
    push("/guides", "Bluesky.Garden", t(locale, "guides.heading"), t(locale, "guides.intro"));
    push(
      "/bluesky-statistics",
      t(locale, "stats.nav"),
      `${formatNumber(stats.totals.totalUsers, locale)}`,
      t(locale, "home.stats.text", { users: formatNumber(stats.totals.totalUsers, locale) })
    );

    for (const category of allCategories) {
      const text = getCategoryText(category, locale);
      push(categoryPath(category.name), t(locale, "nav.categories"), text.heading, text.description);
    }

    for (const guide of await getGuides(locale)) {
      push(guidePath(guide.slug), t(locale, "nav.guides"), guide.title, guide.description);
    }

    for (const tool of allTools) {
      const { description } = getToolText(tool, locale);
      push(toolPath(tool.name), "Bluesky.Garden", tool.name, description);

      const alternatives = getAlternatives(tool, ALTERNATIVES_PAGE_LIMIT);
      if (alternatives.length >= 3) {
        push(
          alternativesPath(tool.name),
          t(locale, "breadcrumb.alternatives"),
          t(locale, "alt.heading", { name: tool.name }),
          alternatives.slice(0, 6).map(({ name }) => name).join(locale === "en" ? ", " : "、")
        );
      }
    }
  }

  return pages;
};

const fontDir = path.join(process.cwd(), "src/assets/fonts");
const fonts = [
  { name: "Inter", data: fs.readFileSync(path.join(fontDir, "Inter-Regular.ttf")), weight: 400 as const, style: "normal" as const },
  { name: "Inter", data: fs.readFileSync(path.join(fontDir, "Inter-Bold.ttf")), weight: 700 as const, style: "normal" as const },
  // Japanese glyphs (also used as fallback for any non-Latin text).
  { name: "Noto Sans JP", data: fs.readFileSync(path.join(fontDir, "NotoSansJP-Bold.ttf")), weight: 700 as const, style: "normal" as const },
];

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
  type,
  props: { style, children },
});

export const renderOgImage = async ({ eyebrow, title, subtitle }: OgPage) => {
  const svg = await satori(
    h(
      "div",
      {
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: "#ffffff",
        borderTop: "16px solid #0085ff",
        fontFamily: "Inter, Noto Sans JP",
        color: "#212121",
      },
      [
        h("div", { display: "flex", fontSize: 30, fontWeight: 700, color: "#0085ff" }, eyebrow),
        h("div", { display: "flex", flexDirection: "column", gap: 24 }, [
          h(
            "div",
            { display: "flex", fontSize: title.length > 60 ? 54 : 68, fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.02em" },
            truncate(title, 90)
          ),
          h("div", { display: "flex", fontSize: 30, color: "#5c5c5c", lineHeight: 1.35 }, truncate(subtitle, 150)),
        ]),
        h("div", { display: "flex", fontSize: 28, fontWeight: 700, color: "#212121" }, "bluesky.garden"),
      ]
    ) as never,
    { width: 1200, height: 630, fonts }
  );

  return new Resvg(svg, { fitTo: { mode: "width", value: 1200 } }).render().asPng();
};

