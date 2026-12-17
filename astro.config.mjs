// @ts-check

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig, fontProviders } from "astro/config";
import { rehypeHeadingIds, unified } from "@astrojs/markdown-remark";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import AutoImport from "astro-auto-import";

function resolveSiteAndBase() {
  if (process.env.SITE_URL || process.env.BASE_PATH) {
    return {
      site: process.env.SITE_URL || "https://tosuthien.org",
      base: process.env.BASE_PATH || "/",
    };
  }

  const repoSlug = process.env.GITHUB_REPOSITORY;
  if (repoSlug && repoSlug.includes("/")) {
    const [owner, repo] = repoSlug.split("/");
    const isUserSite =
      repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;
    return {
      site: `https://${owner.toLowerCase()}.github.io`,
      base: isUserSite ? "/" : `/${repo}`,
    };
  }

  return {
    site: "https://tosuthien.org",
    base: "/",
  };
}

const { site, base } = resolveSiteAndBase();

// https://astro.build/config
export default defineConfig({
  site,
  base,
  integrations: [
    AutoImport({
      imports: [
        // Hoặc bạn cũng có thể dùng alias (nếu project đã setup alias @/)
        "@/components/expressive/ExpressiveFlex.astro",
        "@/components/expressive/ExpressiveItalic.astro",
        "@/components/expressive/ExpressiveBadge.astro",
        "@/components/expressive/ExpressiveHighlight.astro",
        "@/components/inlines/NavigationTile.astro",
        "@/components/inlines/ArticleNavigationTile.astro",
        "@/components/ui/SutraFieldset.astro",
        "@/components/ui/DharmaFieldset.astro",
        "@/components/ui/DialogueBubble.astro",
        "@/components/ui/Link2Post.astro",
      ],
    }),
    mdx(),
    sitemap(),
    icon({
      include: {
        mdi: ["*"],
      },
    }),
  ],
  image: {
    domains: ["avatars.githubusercontent.com"],
  },
  markdown: {
    shikiConfig: {
      theme: "css-variables",
    },
    processor: unified({
      rehypePlugins: [
        rehypeHeadingIds,
        [
          rehypeAutolinkHeadings,
          {
            behavior: "prepend",
            properties: {
              className: ["anchor"],
              ariaHidden: "true",
              ariaLabel: "Link to this section",
            },
          },
        ],
      ],
    }),
  },
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "Be Vietnam Pro",
      cssVariable: "--font-lato",
      fallbacks: ["sans-serif"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Lora",
      cssVariable: "--font-lora",
      fallbacks: ["serif"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "JetBrains Mono",
      cssVariable: "--font-fira-code",
      fallbacks: ["monospace"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Pacifico",
      cssVariable: "--font-dancing-script",
      fallbacks: ["cursive"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Plus Jakarta Sans",
      cssVariable: "--font-flex",
      weights: ["200 800"],
      styles: ["normal"],
      fallbacks: ["sans-serif"],
    },
    {
      provider: fontProviders.fontsource(),
      name: "Playfair Display",
      cssVariable: "--font-serif-flex",
      weights: ["400 900"],
      styles: ["normal", "italic"],
      fallbacks: ["serif"],
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
