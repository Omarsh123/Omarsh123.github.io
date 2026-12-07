/**
 * Locale registry. To add a language (e.g. Turkish):
 *   1. add an entry to `locales` below,
 *   2. add `src/i18n/ui/tr.json` (copy en.json and translate),
 *   3. add `src/content/site/tr.json` and `src/content/projects/tr/*.md`.
 * Routes, the language switcher, hreflang tags and the sitemap pick it up automatically
 * (also add it to the sitemap `locales` map in astro.config.mjs).
 */
import en from './ui/en.json';

export const locales = {
  en: { label: 'English', short: 'EN', dir: 'ltr', htmlLang: 'en', ogLocale: 'en_US' },
} as const;

export type Locale = keyof typeof locales;
export const defaultLocale: Locale = 'en';
export const localeList = Object.keys(locales) as Locale[];

/** Every locale except `locale` (empty while the site has one language). */
export function otherLocales(locale: Locale): Locale[] {
  return localeList.filter((l) => (l as string) !== locale);
}

export type UI = typeof en;
const dictionaries: Record<Locale, UI> = { en };

export function t(locale: Locale): UI {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}

export function isLocale(value: string | undefined): value is Locale {
  return !!value && value in locales;
}

/** Route param for `[...lang]`: undefined for the default locale (served at /). */
export function langParam(locale: Locale): string | undefined {
  return locale === defaultLocale ? undefined : locale;
}

/** Build an internal URL for a locale. `path` is locale-neutral, e.g. "/work/smile-time/". */
export function localePath(locale: Locale, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return locale === defaultLocale ? clean : `/${locale}${clean}`;
}

/** Remove the locale prefix from a pathname, giving the locale-neutral path. */
export function stripLocale(pathname: string): string {
  const parts = pathname.split('/');
  if (isLocale(parts[1]) && parts[1] !== defaultLocale) {
    const rest = '/' + parts.slice(2).join('/');
    return rest === '/' ? '/' : rest;
  }
  return pathname || '/';
}

export function getLocaleFromPath(pathname: string): Locale {
  const seg = pathname.split('/')[1];
  return isLocale(seg) ? seg : defaultLocale;
}
