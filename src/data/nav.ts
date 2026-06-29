// Mapa central de páginas: chave estável + slug por idioma.
// Usado para navegação, roteamento (getStaticPaths), hreflang e LangSwitcher.

export const locales = ['pt', 'en', 'es'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'pt';

export interface PageDef {
  key: string;
  slug: Record<Lang, string>;
  /** aparece no menu principal */
  inNav: boolean;
}

export const pages: PageDef[] = [
  { key: 'home',      inNav: false, slug: { pt: '',                   en: '',                  es: '' } },
  { key: 'lie',       inNav: true,  slug: { pt: 'a-grande-mentira',   en: 'the-great-lie',     es: 'la-gran-mentira' } },
  { key: 'collapse',  inNav: true,  slug: { pt: 'o-desastre-anunciado', en: 'the-coming-collapse', es: 'el-desastre-anunciado' } },
  { key: 'shame',     inNav: true,  slug: { pt: 'quadro-da-vergonha', en: 'wall-of-shame',     es: 'muro-de-la-verguenza' } },
  // Mantida publicada para SEO, mas oculta da navegação (inNav: false).
  { key: 'news',      inNav: false, slug: { pt: 'noticias',           en: 'news',              es: 'noticias' } },
  { key: 'alts',      inNav: true,  slug: { pt: 'alternativas',       en: 'alternatives',      es: 'alternativas' } },
  { key: 'resist',    inNav: true,  slug: { pt: 'como-resistir',      en: 'how-to-resist',     es: 'como-resistir' } },
  { key: 'community', inNav: true,  slug: { pt: 'comunidade',         en: 'community',         es: 'comunidad' } },
];

export const pageByKey = (key: string) => pages.find((p) => p.key === key);

/** Caminho absoluto (com prefixo de idioma e barra final) para uma página. */
export function localizePath(key: string, lang: Lang): string {
  const page = pageByKey(key);
  const slug = page ? page.slug[lang] : '';
  return slug ? `/${lang}/${slug}/` : `/${lang}/`;
}
