// @ts-check
import { defineConfig } from "astro/config";

import tailwind from "@astrojs/tailwind";

import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
    site: "https://bluesky.garden",
    // Canonical URLs have no trailing slash. With `format: "file"` every page is
    // emitted as `/tools/foo.html`, which the host serves at `/tools/foo` and
    // redirects `/tools/foo/` to it.
    trailingSlash: "never",
    build: {
        format: "file",
    },
    i18n: {
        defaultLocale: "en",
        locales: ["en", "ja"],
        routing: {
            prefixDefaultLocale: false,
        },
    },
    integrations: [
        tailwind(),
        sitemap({
            filter: (page) => !page.includes("/404") && !page.includes("/og/"),
            i18n: {
                defaultLocale: "en",
                locales: { en: "en", ja: "ja" },
            },
        }),
    ],
});
