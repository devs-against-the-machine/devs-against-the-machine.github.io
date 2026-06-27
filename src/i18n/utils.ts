import { ui, type UIKey } from './ui';
import { locales, defaultLang, pages, localizePath, type Lang } from '../data/nav';

export { localizePath };
export type { Lang };

/** Lê o idioma do 1º segmento da URL; cai no default. */
export function getLangFromUrl(url: URL): Lang {
  const [, seg] = url.pathname.split('/');
  if ((locales as readonly string[]).includes(seg)) return seg as Lang;
  return defaultLang;
}

/** Retorna uma função de tradução de strings de UI para o idioma dado. */
export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/** Links alternativos (hreflang) de uma página em todos os idiomas. */
export function altLinks(pageKey: string) {
  return locales.map((lang) => ({ lang, path: localizePath(pageKey, lang) }));
}

/** Itens do menu principal, já localizados. */
export function navItems(lang: Lang, t: (k: UIKey) => string) {
  return pages
    .filter((p) => p.inNav)
    .map((p) => ({ key: p.key, href: localizePath(p.key, lang), label: t(`nav.${p.key}` as UIKey) }));
}
