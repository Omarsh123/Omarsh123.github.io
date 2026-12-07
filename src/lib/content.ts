import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { defaultLocale, type Locale } from '@/i18n/config';

export type Project = CollectionEntry<'projects'> & { slug: string; locale: Locale };
export const groups = ['dental', 'retail', 'graduation'] as const;
export type Group = (typeof groups)[number];

function split(id: string): { locale: string; slug: string } {
  const [locale, ...rest] = id.split('/');
  return { locale, slug: rest.join('/').replace(/\.md$/, '') };
}

/**
 * All published projects for a locale, sorted by group then order.
 * Projects missing a translation fall back to the default locale.
 */
export async function getProjects(locale: Locale): Promise<Project[]> {
  const all = await getCollection('projects', ({ data }) => !data.draft);
  const bySlug = new Map<string, Project>();
  for (const entry of all) {
    const { locale: l, slug } = split(entry.id);
    if (l === defaultLocale && !bySlug.has(slug)) bySlug.set(slug, { ...entry, slug, locale: defaultLocale });
  }
  for (const entry of all) {
    const { locale: l, slug } = split(entry.id);
    if (l === locale) bySlug.set(slug, { ...entry, slug, locale });
  }
  return [...bySlug.values()].sort(
    (a, b) => groups.indexOf(a.data.group) - groups.indexOf(b.data.group) || a.data.order - b.data.order,
  );
}

export async function getSite(locale: Locale) {
  const entry = (await getEntry('site', locale)) ?? (await getEntry('site', defaultLocale));
  if (!entry) throw new Error(`Missing src/content/site/${locale}.json`);
  return entry.data;
}

/** "[PLACEHOLDER: …]" values are treated as gaps. */
export function isPlaceholder(value: string | undefined): boolean {
  return !!value && value.includes('PLACEHOLDER');
}
