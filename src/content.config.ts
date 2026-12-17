import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const TODAY = () => new Date();

const abhidharma = defineCollection({
  // Load Markdown and MDX files in the `src/content/blog/` directory.
  loader: glob({ base: "./src/content/abhidharma", pattern: "**/*.{md,mdx}" }),
  // Type-check frontmatter using a schema
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      tags: z.array(z.string()).optional(),
      // Transform string to Date object
      pubDate: z.coerce.date().optional().default(TODAY),
      updatedDate: z.coerce.date().optional(),
      heroImage: z.optional(image()),
      wip: z.boolean().optional(),
      draft: z.boolean().default(false),
      hidden: z.boolean().default(false),
    }),
});

const blog = defineCollection({
  // Load Markdown and MDX files in the `src/content/blog/` directory.
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  // Type-check frontmatter using a schema
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      tags: z.array(z.string()).optional(),
      // Transform string to Date object
      pubDate: z.coerce.date().optional().default(TODAY),
      updatedDate: z.coerce.date().optional(),
      heroImage: z.optional(image()),
      wip: z.boolean().optional(),
      draft: z.boolean().default(false),
      hidden: z.boolean().default(false),
    }),
});

const enlighteners = defineCollection({
  // Load Markdown and MDX files in the `src/content/blog/` directory.
  loader: glob({ base: "./src/content/enlighteners", pattern: "**/*.{md,mdx}" }),
  // Type-check frontmatter using a schema
  schema: ({ image }) =>
    z.object({
      schemaType: z.string().default("Person"),
      title: z.string(),
      description: z.string().optional(),
      category: z.string().optional(),
      order: z.number().default(0).optional(),
      publishedDate: z.coerce.date().optional(),
      lastUpdated: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]).optional(),
      tabLabels: z.array(z.string()).default([]).optional(),
      audio: z.boolean().default(true),
      journeys: z
        .array(
          z.object({
            title: z.string(),
            description: z.string().optional(),
            year: z.string().optional(),
            age: z.string().optional() || z.number().optional(),
            location: z.string().optional(),
          }),
        )
        .optional(),
      image: z.string().optional(),
      tableOfContents: z.boolean().default(true),
      birthDeath: z.string().optional(),
      extraNames: z.string().optional(),
      nameEn: z.string().optional(),
      zenSchool: z.array(z.string()).optional(),
      places: z.array(z.string()).optional(),
      teachers: z.array(z.string()).optional(),
    })
});

const koans = defineCollection({
  // Load Markdown and MDX files in the `src/content/blog/` directory.
  loader: glob({ base: "./src/content/koans", pattern: "**/*.{md,mdx}" }),
  // Type-check frontmatter using a schema
  schema: ({ image }) =>
    z.object({
      schemaType: z.string().default("CreativeWork"),
      title: z.string(),
      description: z.string().optional(),
      category: z.string().optional(),
      order: z.number().default(0).optional(),
      publishedDate: z.coerce.date().optional(),
      lastUpdated: z.coerce.date().optional(),
      tags: z.array(z.string()).default([]).optional(),
      tabLabels: z.array(z.string()).default([]).optional(),
      audio: z.boolean().default(true),
      image: z.string().optional(),
      tableOfContents: z.boolean().default(true),
      koanScroll: z.string().optional(),
      extraKoanScrolls: z.array(z.string()).optional(),
    })
});

export const collections = { blog, abhidharma, enlighteners, koans };
