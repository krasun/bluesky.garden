export const LOCALES = ["en", "ja"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export const HTML_LANG: Record<Locale, string> = { en: "en", ja: "ja" };
export const OG_LOCALE: Record<Locale, string> = { en: "en_US", ja: "ja_JP" };
export const LOCALE_NAME: Record<Locale, string> = { en: "English", ja: "日本語" };

/** Prefixes a root-relative path with the locale (`/tools/x` → `/ja/tools/x`). */
export const localizePath = (path: string, locale: Locale) => {
  if (locale === DEFAULT_LOCALE || /^https?:/.test(path)) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
};

/** Strips a locale prefix (`/ja/tools/x` → `/tools/x`). */
export const stripLocale = (path: string) =>
  path.replace(/^\/(ja)(?=\/|$)/, "") || "/";

export const getLocaleFromPath = (path: string): Locale =>
  /^\/ja(\/|$)/.test(path) ? "ja" : "en";

const en = {
  "nav.home": "Home",
  "nav.categories": "Categories",
  "nav.guides": "Guides",
  "nav.stats": "Stats",
  "nav.submit": "Submit",
  "footer.archived": "Archived tools",
  "footer.analytics": "Analytics",
  "footer.madeBy": "Made by",
  "footer.and": "and",
  "home.title": "Bluesky Tools Directory: Analytics, Schedulers & More — Bluesky.Garden",
  "home.description":
    "An open directory of {count}+ Bluesky tools: analytics, post schedulers, custom feeds, label checkers, starter packs and browser extensions.",
  "home.heading.before": "An open directory of",
  "home.heading.after": "applications, tools, and resources.",
  "home.viewAll": "View all",
  "home.guides": "Bluesky Guides",
  "home.archived.before": "Looking for a tool that's gone?",
  "home.archived.link": "See {count} archived tools",
  "home.archived.after": "that have shut down, with active alternatives.",
  "home.stats": "Bluesky statistics",
  "home.stats.text": "{users} registered users.",
  "card.readMore": "Read more",
  "card.readGuide": "Read guide",
  "breadcrumb.home": "Home",
  "breadcrumb.categories": "Categories",
  "breadcrumb.guides": "Guides",
  "breadcrumb.alternatives": "Alternatives",
  "tool.visit": "Visit {name}",
  "tool.faq": "{name} FAQ",
  "tool.relatedGuides": "Related guides",
  "tool.alternatives": "Alternatives to {name}",
  "tool.allAlternatives": "Compare all {count} alternatives to {name} →",
  "tool.archived.title": "This tool is archived.",
  "tool.archived.text":
    "{name} appears to be discontinued: its website no longer works, so we removed the link. See the alternatives below or browse",
  "tool.archived.link": "all archived tools",
  "tool.screenshot": "Screenshot of {name}",
  "tool.metaSuffix": " FAQ and {count} alternatives on Bluesky.Garden.",
  "tool.metaSuffixNoFaq": " See {count} alternatives on Bluesky.Garden.",
  "tool.archivedPrefix": "Archived: ",
  "category.count": "{count} tools",
  "category.countOne": "1 tool",
  "categories.title": "Bluesky Tool Categories — Bluesky.Garden",
  "categories.description":
    "Browse Bluesky tools by category: analytics, schedulers, custom feeds, moderation, handles, followers, extensions and more.",
  "categories.heading": "Categories",
  "guides.title": "Bluesky Guides: How-Tos, Limits & Tips — Bluesky.Garden",
  "guides.description":
    "Practical Bluesky guides: character limits, image sizes, search operators, custom handles, feeds, scheduling, self-hosting a PDS and more.",
  "guides.heading": "Bluesky Guides",
  "guides.intro": "Practical how-tos and reference pages for using and building on Bluesky.",
  "guide.updated": "Updated",
  "guide.tools": "Tools mentioned in this guide",
  "alt.title": "{count} Best {name} Alternatives ({year}) — Bluesky.Garden",
  "alt.titleArchived": "{name} Alternatives: {count} Tools to Use Instead ({year})",
  "alt.heading": "{name} alternatives",
  "alt.description":
    "Looking for a {name} alternative? Compare {count} similar Bluesky tools: {list}.",
  "alt.intro":
    "{name} is {description} These {count} tools do similar jobs on Bluesky, ranked by how many categories they share with {name}.",
  "alt.introArchived":
    "{name} appears to be discontinued. These {count} active tools do similar jobs on Bluesky, ranked by how many categories they share with it.",
  "alt.table.tool": "Tool",
  "alt.table.what": "What it does",
  "alt.table.categories": "Categories",
  "alt.back": "← Back to {name}",
  "stats.nav": "Bluesky statistics",
  "notFound.title": "Page not found — Bluesky.Garden",
  "notFound.description": "This page doesn't exist. Browse the directory of Bluesky tools instead.",
  "notFound.heading": "Page not found",
  "notFound.text": "This page doesn't exist or was removed. Try the directory or the guides instead.",
  "notFound.tools": "Browse tools",
  "notFound.guides": "Read guides",
  "lang.switch": "日本語",
} as const;

export type UiKey = keyof typeof en;

const ja: Record<UiKey, string> = {
  "nav.home": "ホーム",
  "nav.categories": "カテゴリー",
  "nav.guides": "ガイド",
  "nav.stats": "統計",
  "nav.submit": "掲載申請",
  "footer.archived": "アーカイブ済みツール",
  "footer.analytics": "アクセス解析",
  "footer.madeBy": "制作:",
  "footer.and": "、",
  "home.title": "Blueskyツール集：アナリティクス・予約投稿など — Bluesky.Garden",
  "home.description":
    "{count}以上のBlueskyツールを掲載するオープンなディレクトリ。アナリティクス、予約投稿、カスタムフィード、ラベル確認、スターターパック、ブラウザ拡張機能など。",
  "home.heading.before": "",
  "home.heading.after": "のアプリ・ツール・リソースのオープンなディレクトリ",
  "home.viewAll": "すべて見る",
  "home.guides": "Blueskyガイド",
  "home.archived.before": "見つからないツールがありますか？",
  "home.archived.link": "サービス終了した{count}件のツール",
  "home.archived.after": "と、その代替ツールを確認できます。",
  "home.stats": "Bluesky統計",
  "home.stats.text": "登録ユーザー数{users}人。",
  "card.readMore": "詳しく見る",
  "card.readGuide": "ガイドを読む",
  "breadcrumb.home": "ホーム",
  "breadcrumb.categories": "カテゴリー",
  "breadcrumb.guides": "ガイド",
  "breadcrumb.alternatives": "代替ツール",
  "tool.visit": "{name}を開く",
  "tool.faq": "{name}のよくある質問",
  "tool.relatedGuides": "関連ガイド",
  "tool.alternatives": "{name}の代替ツール",
  "tool.allAlternatives": "{name}の代替ツール{count}件を比較 →",
  "tool.archived.title": "このツールはアーカイブ済みです。",
  "tool.archived.text":
    "{name}はサービスを終了したようです。サイトにアクセスできないため、リンクを削除しました。下の代替ツールをご覧いただくか、",
  "tool.archived.link": "アーカイブ済みツールの一覧",
  "tool.screenshot": "{name}のスクリーンショット",
  "tool.metaSuffix": "よくある質問と代替ツール{count}件。",
  "tool.metaSuffixNoFaq": "代替ツール{count}件も紹介。",
  "tool.archivedPrefix": "アーカイブ済み：",
  "category.count": "{count}件のツール",
  "category.countOne": "1件のツール",
  "categories.title": "Blueskyツールのカテゴリー — Bluesky.Garden",
  "categories.description":
    "Blueskyツールをカテゴリー別に探せます：アナリティクス、予約投稿、カスタムフィード、モデレーション、ハンドル、フォロワー管理、拡張機能など。",
  "categories.heading": "カテゴリー",
  "guides.title": "Blueskyガイド：使い方・制限・コツ — Bluesky.Garden",
  "guides.description":
    "Blueskyの実用ガイド：文字数制限、画像サイズ、検索コマンド、独自ドメインのハンドル、カスタムフィード、予約投稿、PDSのセルフホストなど。",
  "guides.heading": "Blueskyガイド",
  "guides.intro": "Blueskyを使う人・Bluesky上で開発する人のための実用ガイドとリファレンス。",
  "guide.updated": "更新日",
  "guide.tools": "このガイドで紹介したツール",
  "alt.title": "{name}の代替ツール{count}選（{year}年） — Bluesky.Garden",
  "alt.titleArchived": "{name}の代替ツール{count}選（{year}年）",
  "alt.heading": "{name}の代替ツール",
  "alt.description": "{name}の代わりになるBlueskyツールを{count}件比較：{list}。",
  "alt.intro":
    "{name}は「{description}」というツールです。以下の{count}件は、Blueskyで似た用途に使えるツールで、{name}と共通するカテゴリーが多い順に並べています。",
  "alt.introArchived":
    "{name}はサービスを終了したようです。以下の{count}件は、Blueskyで似た用途に使える現役のツールで、共通するカテゴリーが多い順に並べています。",
  "alt.table.tool": "ツール",
  "alt.table.what": "できること",
  "alt.table.categories": "カテゴリー",
  "alt.back": "← {name}に戻る",
  "stats.nav": "Bluesky統計",
  "notFound.title": "ページが見つかりません — Bluesky.Garden",
  "notFound.description": "このページは存在しません。Blueskyツールのディレクトリをご覧ください。",
  "notFound.heading": "ページが見つかりません",
  "notFound.text": "このページは存在しないか、削除されました。ディレクトリかガイドをご覧ください。",
  "notFound.tools": "ツールを探す",
  "notFound.guides": "ガイドを読む",
  "lang.switch": "English",
};

const dictionaries: Record<Locale, Record<UiKey, string>> = { en, ja };

export const t = (
  locale: Locale,
  key: UiKey,
  vars: Record<string, string | number> = {}
) =>
  dictionaries[locale][key].replace(/\{(\w+)\}/g, (_, name) =>
    String(vars[name] ?? `{${name}}`)
  );

export const formatNumber = (value: number, locale: Locale) =>
  value.toLocaleString(locale === "ja" ? "ja-JP" : "en-US");

export const formatDate = (date: Date, locale: Locale) =>
  date.toLocaleDateString(locale === "ja" ? "ja-JP" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
