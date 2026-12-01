/**
 * Generates social preview images for every page into public/og/<page path>.png.
 * Run locally and commit the images: `npm run generate-og-images` (add `-- --force` to redo all).
 *
 * Only images whose text changed are re-rendered (tracked in public/og/manifest.json).
 */
import { createHash } from "node:crypto";
import * as fs from "node:fs";
import * as path from "node:path";
import type { Locale } from "~/i18n/ui";
import { type OgGuide, getOgPages, renderOgImage } from "~/lib/og";

const OUT_DIR = "./public/og";
const MANIFEST_PATH = path.join(OUT_DIR, "manifest.json");
const GUIDES_DIR = "./src/content/guides";
const force = process.argv.includes("--force");

/** Reads title/description from guide frontmatter (same layout as the content collection). */
const getGuides = async (locale: Locale): Promise<OgGuide[]> => {
  const dir = locale === "en" ? GUIDES_DIR : path.join(GUIDES_DIR, locale);
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const frontmatter = fs.readFileSync(path.join(dir, file), "utf8").split(/^---$/m)[1] ?? "";
      const field = (key: string) =>
        frontmatter.match(new RegExp(`^${key}:\\s*"?(.*?)"?\\s*$`, "m"))?.[1] ?? "";
      return { slug: file.replace(/\.md$/, ""), title: field("title"), description: field("description") };
    });
};

const pages = await getOgPages(getGuides);
const manifest: Record<string, string> =
  !force && fs.existsSync(MANIFEST_PATH) ? JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8")) : {};
const nextManifest: Record<string, string> = {};

let rendered = 0;
for (const page of pages) {
  const file = path.join(OUT_DIR, `${page.path}.png`);
  const hash = createHash("sha1")
    .update(JSON.stringify([page.eyebrow, page.title, page.subtitle]))
    .digest("hex")
    .slice(0, 12);
  nextManifest[page.path] = hash;

  if (manifest[page.path] === hash && fs.existsSync(file)) continue;

  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, await renderOgImage(page));
  rendered++;
}

// Remove images for pages that no longer exist.
let removed = 0;
for (const pagePath of Object.keys(manifest)) {
  if (!(pagePath in nextManifest)) {
    fs.rmSync(path.join(OUT_DIR, `${pagePath}.png`), { force: true });
    removed++;
  }
}

fs.writeFileSync(MANIFEST_PATH, `${JSON.stringify(nextManifest, null, 2)}\n`);
console.log(`OG images: ${rendered} rendered, ${pages.length - rendered} unchanged, ${removed} removed.`);
