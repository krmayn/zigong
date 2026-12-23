import { routes, ui, type Locale } from '../i18n/ui';

export function siteLinks(locale: Locale) {
  const prefix = locale === 'zh' ? '/' : '/' + locale + '/';
  return (['heritage', 'culture', 'industry', 'everyday', 'people', 'archive', 'about'] as const)
    .map(key => ({
      key,
      label: ui[locale][`nav.${key}`],
      href: key === 'archive' ? '/archive/?site=' + locale : prefix + routes[key] + '/',
    }));
}
