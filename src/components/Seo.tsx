import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { compMap } from '../lib/data';
import { parseLocaleFromPath, useI18n } from '../lib/i18n';
import { LOCALES } from '../lib/types';
import type { Locale } from '../lib/types';
import { absoluteUrl, buildSeo } from '../lib/seo';

const OG_LOCALE: Record<Locale, string> = { ar: 'ar_AR', en: 'en_US', ja: 'ja_JP' };

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  const selector = `meta[${attr}="${key}"]`;
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function setLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]`;
  let element = document.head.querySelector<HTMLLinkElement>(selector);
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', rel);
    if (hreflang) element.setAttribute('hreflang', hreflang);
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
  if (hreflang) element.setAttribute('hreflang', hreflang);
}

/**
 * Keeps <html lang/dir>, the title and every social/SEO tag in sync with the
 * route. The site is a SPA, so without this every locale keeps the Arabic shell
 * that index.html ships with.
 */
export function Seo() {
  const location = useLocation();
  const { locale, dir } = useI18n();
  const { rest } = parseLocaleFromPath(location.pathname);
  const comp = rest.startsWith('/comp/') ? compMap.get(rest.slice('/comp/'.length)) : undefined;
  const entry = buildSeo(locale, rest, comp ? comp.name[locale] || comp.name.en : undefined);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    document.title = entry.title;

    const canonical = absoluteUrl(locale, entry.path);
    setLink('canonical', canonical);
    for (const code of LOCALES) setLink('alternate', absoluteUrl(code, entry.path), code);
    setLink('alternate', absoluteUrl('ar', entry.path), 'x-default');

    setMeta('name', 'description', entry.description);
    setMeta('name', 'robots', entry.noindex ? 'noindex, follow' : 'index, follow');
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', 'MokaTroy TFT');
    setMeta('property', 'og:title', entry.title);
    setMeta('property', 'og:description', entry.description);
    setMeta('property', 'og:url', canonical);
    setMeta('property', 'og:locale', OG_LOCALE[locale]);
    for (const element of document.head.querySelectorAll('meta[property="og:locale:alternate"]')) {
      element.remove();
    }
    for (const code of LOCALES.filter((value) => value !== locale)) {
      const element = document.createElement('meta');
      element.setAttribute('property', 'og:locale:alternate');
      element.setAttribute('content', OG_LOCALE[code]);
      document.head.appendChild(element);
    }
    setMeta('name', 'twitter:card', 'summary');
    setMeta('name', 'twitter:title', entry.title);
    setMeta('name', 'twitter:description', entry.description);
  }, [entry.title, entry.description, entry.path, entry.noindex, locale, dir]);

  return null;
}
