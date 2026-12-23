import { locales, languageNames, ui } from '../i18n/ui';
import { siteLinks } from '../lib/navigation';
import archiveNavigation from '../lib/archive-navigation.js?raw';

// Static archive documents use the same site links and translations as Astro.
export function GET() {
  const sites = Object.fromEntries(locales.map(locale => [locale, {
    home: locale === 'zh' ? '/' : '/' + locale + '/',
    name: ui[locale]['site.name'], menu: ui[locale]['nav.menu'],
    archive: ui[locale]['nav.archive'], langLabel: ui[locale]['lang.label'], language: languageNames[locale],
    links: siteLinks(locale),
  }]));
  return new Response('(' + archiveNavigation + ')(' + JSON.stringify(sites) + ')', {
    headers: { 'Content-Type': 'text/javascript; charset=utf-8' },
  });
}
