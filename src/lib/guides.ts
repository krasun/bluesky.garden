import { type CollectionEntry, getCollection } from "astro:content";
import type { Locale } from "~/i18n/ui";

export type Guide = CollectionEntry<"guides"> & { slug: string };

/** English guides live in `src/content/guides/*.md`, translations in `src/content/guides/<locale>/*.md`. */
export const getGuides = async (locale: Locale): Promise<Guide[]> => {
  const prefix = locale === "en" ? "" : `${locale}/`;
  const entries = await getCollection("guides", ({ id }) =>
    locale === "en" ? !id.includes("/") : id.startsWith(prefix)
  );
  return entries.map((entry) => ({ ...entry, slug: entry.id.slice(prefix.length) }));
};

export const hasTranslation = async (slug: string, locale: Locale) =>
  (await getGuides(locale)).some((guide) => guide.slug === slug);
