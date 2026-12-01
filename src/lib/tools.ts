import { type Locale, t } from "~/i18n/ui";
import jaCategories from "~/i18n/ja/categories.json";
import jaTools from "~/i18n/ja/tools.json";
import { toolSlugFromName, truncate } from "~/lib/seo";
import categories from "~/categories.json";
import tools from "~/tools.json";

export type Faq = { question: string; answer: string };

export type Tool = (typeof tools)[number] & {
  /** Optional URL slug; defaults to the slugified name. */
  slug?: string;
  seoTitle?: string;
  /** Discontinued tools: hidden from listings, shown only on /categories/archived. */
  archived?: boolean;
  faq?: Faq[];
  /** Optional extra links shown under the alternatives (e.g. comparison sites). */
  relatedLinks?: { label: string; labelJa?: string; url: string }[];
};

export type Category = (typeof categories)[number];

type LocalizedTool = { description: string; faq?: Faq[] };
type LocalizedCategory = Pick<Category, "title" | "heading" | "description" | "intro">;

const toolTranslations: Partial<Record<Locale, Record<string, LocalizedTool>>> = {
  ja: jaTools as Record<string, LocalizedTool>,
};
const categoryTranslations: Partial<Record<Locale, Record<string, LocalizedCategory>>> = {
  ja: jaCategories as Record<string, LocalizedCategory>,
};

export const allTools = tools as Tool[];
export const activeTools = allTools.filter((tool) => !tool.archived);
export const archivedTools = allTools.filter((tool) => tool.archived);
export const allCategories = categories as Category[];

export const ARCHIVED_CATEGORY = "Archived";
/** "Tools" is the overview category listing every active tool. */
export const ALL_TOOLS_CATEGORY = "Tools";

export const getToolsInCategory = (category: string) =>
  category === ARCHIVED_CATEGORY
    ? archivedTools
    : category === ALL_TOOLS_CATEGORY
      ? activeTools
      : activeTools.filter(({ categories }) => categories.includes(category));

export const toolSlug = (tool: Tool) => toolSlugFromName(tool.name);

/** Tool text in the given locale, falling back to English. */
export const getToolText = (tool: Tool, locale: Locale) => {
  const translated = toolTranslations[locale]?.[toolSlug(tool)];
  return {
    description: translated?.description ?? tool.description,
    faq: translated?.faq?.length ? translated.faq : (tool.faq ?? []),
  };
};

export const getCategory = (name: string) =>
  allCategories.find((category) => category.name === name);

/** Category text in the given locale, falling back to English. */
export const getCategoryText = (category: Category, locale: Locale) => ({
  ...category,
  ...categoryTranslations[locale]?.[category.name],
});

/** Max tools compared on an /alternatives/<tool> page. */
export const ALTERNATIVES_PAGE_LIMIT = 12;

/**
 * Alternatives are generated from shared categories: tools sharing more
 * categories rank first, then alphabetically.
 */
export const getAlternatives = (tool: Tool, limit = 6) => {
  const weight = (category: string) => (category === "Extensions" ? 1 : 2);

  return activeTools
    .filter((other) => other.url !== tool.url)
    .map((other) => ({
      tool: other,
      score: other.categories
        .filter((category) => tool.categories.includes(category))
        .reduce((sum, category) => sum + weight(category), 0),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.tool.name.localeCompare(b.tool.name))
    .slice(0, limit)
    .map(({ tool }) => tool);
};

const mentionsBluesky = (value: string) => /blue\s?sky|bsky/i.test(value);

const CATEGORY_KIND: Record<string, string> = {
  Extensions: "Browser Extension for Bluesky",
  "Starter Packs": "Bluesky Starter Pack Tool",
  Feeds: "Bluesky Custom Feed Tool",
  Moderation: "Bluesky Moderation Tool",
  Handles: "Bluesky Custom Handle Tool",
  Followers: "Bluesky Follower Tool",
  "Profile Fun": "Fun Bluesky Profile Tool",
  Developer: "Bluesky Developer Tool",
  Discovery: "Bluesky Discovery Tool",
  Cleanup: "Bluesky Post Cleanup Tool",
};

export const getToolTitle = (tool: Tool, locale: Locale = "en") => {
  if (locale === "ja") {
    const description = getToolText(tool, locale).description.split("。")[0];
    const candidate = `${tool.name}とは？${description}`;
    return candidate.length <= 45
      ? candidate
      : `${tool.name}とは？Blueskyツールの特徴と代替ツール`;
  }

  if (tool.seoTitle) return tool.seoTitle;

  const firstSentence = tool.description
    .split(/(?<=[.!?])\s/)[0]
    .replace(/[.!🦋\s]+$/u, "")
    // "A tool to view labels…" → "View labels…"
    .replace(/^(?:A|An)\s(?:simple\s)?(?:tool|platform|service|bot)\s(?:to|for|that)\s/i, "");
  const candidate = `${tool.name}: ${firstSentence.charAt(0).toUpperCase()}${firstSentence.slice(1)}`;

  if (candidate.length <= 70 && mentionsBluesky(candidate)) return candidate;

  const category = tool.categories[0] ?? "";
  const kind =
    CATEGORY_KIND[category] ?? (category ? `Bluesky ${category} Tool` : "Bluesky Tool");

  return `${tool.name}: ${kind}`;
};

export const getToolDescription = (
  tool: Tool,
  alternativesCount: number,
  locale: Locale = "en"
) => {
  const { description, faq } = getToolText(tool, locale);
  const sentence =
    locale === "ja" ? description : description.trim().replace(/([^.!?])$/, "$1.");
  const base = `${tool.archived ? t(locale, "tool.archivedPrefix") : ""}${sentence}`;
  const extra = t(locale, faq.length ? "tool.metaSuffix" : "tool.metaSuffixNoFaq", {
    count: alternativesCount,
  });
  const limit = locale === "ja" ? 120 : 160;

  return truncate(base.length < limit - 40 ? base + extra : base, limit);
};
