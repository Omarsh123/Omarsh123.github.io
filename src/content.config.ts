import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Projects: one markdown file per project per locale.
 *   src/content/projects/en/smile-time.md
 *   src/content/projects/ar/smile-time.md
 * The file name (slug) must be the same in every locale.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** One line shown on the card and under the case-study title. */
      summary: z.string(),
      group: z.enum(['dental', 'retail', 'graduation']),
      /** Sort order inside its group (lower first). */
      order: z.number(),
      /** Small label above the title, e.g. "Windows desktop · Commercial". */
      kind: z.string(),
      year: z.string().optional(),
      role: z.string().optional(),
      status: z.string().optional(),
      platform: z.string().optional(),
      price: z.string().optional(),
      /** Length of the free trial in days; shows a trial tag on the card and a "Try it" panel. */
      trialDays: z.number().optional(),
      /** Public demo website to try the features. A [PLACEHOLDER] shows in dev only. */
      demoUrl: z.string().optional(),
      /** Download link for the Windows demo installer (trial). A [PLACEHOLDER] shows in dev only. */
      downloadUrl: z.string().optional(),
      stack: z.array(z.string()).default([]),
      /** Real screenshot. When omitted the illustrated placeholder `art` is shown. */
      cover: image().optional(),
      coverAlt: z.string().optional(),
      art: z.enum(['clinic', 'lab', 'retail', 'scheduler', 'darkroom']).default('clinic'),
      /** Gallery of extra screenshots shown in the case study. */
      gallery: z
        .array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() }))
        .default([]),
      metrics: z
        .array(z.object({ value: z.string(), label: z.string(), todo: z.boolean().default(false) }))
        .default([]),
      links: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
      /** Interactive demo embedded in the case study. */
      demo: z.enum(['darkroom']).optional(),
      /** Set to true to hide a project from the site without deleting it. */
      draft: z.boolean().default(false),
      /** Things still missing for this project. Listed in TODO.md; shown in dev only. */
      todos: z.array(z.string()).default([]),
    }),
});

/** Page copy per locale: src/content/site/<locale>.json */
const site = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/site' }),
  schema: z.object({
    meta: z.object({ title: z.string(), description: z.string(), jobTitle: z.string() }),
    name: z.string(),
    hero: z.object({
      /** Line under the name, e.g. what you do. */
      role: z.string(),
      portraitAlt: z.string(),
      titleLead: z.string(),
      titleAccent: z.string(),
      titleTail: z.string(),
      intro: z.string(),
      ctaWork: z.string(),
      ctaContact: z.string(),
      /** The strip under the hero. `live` adds the pulsing availability dot. */
      facts: z.array(z.object({ label: z.string(), value: z.string(), live: z.boolean().optional() })),
    }),
    work: z.object({ title: z.string(), intro: z.string() }),
    about: z.object({
      title: z.string(),
      pull: z.string(),
      paragraphs: z.array(z.string()),
      portraitAlt: z.string(),
      facts: z.array(z.object({ label: z.string(), value: z.string() })),
    }),
    experience: z.object({
      title: z.string(),
      items: z.array(
        z.object({
          period: z.string(),
          role: z.string(),
          org: z.string(),
          place: z.string().optional(),
          summary: z.string(),
          current: z.boolean().default(false),
        }),
      ),
    }),
    skills: z.object({
      title: z.string(),
      intro: z.string(),
      groups: z.array(z.object({ name: z.string(), blurb: z.string(), items: z.array(z.string()) })),
    }),
    contact: z.object({
      title: z.string(),
      body: z.string(),
    }),
  }),
});

export const collections = { projects, site };
