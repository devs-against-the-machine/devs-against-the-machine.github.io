# SPEC — Especificação Técnica

Site estático, multilíngue e SEO-first do projeto **Devs Against the Machine**, publicado em
GitHub Pages: <https://devs-against-the-machine.github.io/>.

Relacionados: [CONTENT.md](./CONTENT.md) · [SEO.md](./SEO.md) · [I18N.md](./I18N.md) · [CHECKLIST.md](./CHECKLIST.md)

---

## 1. Objetivos

1. **SEO máximo** — HTML pré-renderizado (SSG), metadados completos, sitemap, dados estruturados.
2. **Multilíngue** — pt-BR (principal), en, es, com rotas dedicadas e `hreflang`.
3. **Performance** — zero/baixo JS, Lighthouse ≥ 95 em todas as categorias.
4. **Acessibilidade** — semântica correta, contraste AA, navegação por teclado.
5. **Manutenível** — conteúdo separado em dados/traduções; reuso do design system do `instagram-generator`.

## 2. Decisões de stack

| Item | Escolha | Motivo |
|---|---|---|
| Framework | **Astro** (SSG) | Pré-renderiza HTML no build → melhor SEO que SPA; i18n nativo; zero-JS por padrão |
| CSS | **Tailwind CSS 3** | Mesmo design system do `instagram-generator` |
| i18n | i18n nativo do Astro | Roteamento por prefixo de idioma sem dependência extra |
| Sitemap | `@astrojs/sitemap` | Sitemap + alternate links automáticos |
| Ícones | `astro-icon` (opcional) | Ícones SVG inline (sem JS) |
| Deploy | GitHub Actions → Pages | Repositório é `devs-against-the-machine.github.io` (site de organização) |
| Node | 20 LTS | — |

> O repositório `devs-against-the-machine.github.io` é um **site de usuário/organização**,
> portanto servido na raiz (`/`). Não usar `base` no `astro.config.mjs`.

## 3. Estrutura de diretórios

```
devs-against-the-machine.github.io/
├── astro.config.mjs
├── tailwind.config.js          # copiar cores/fontes do instagram-generator
├── tsconfig.json
├── package.json
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── CNAME                    # só se houver domínio próprio (provavelmente não)
│   └── og/                      # imagens Open Graph por página/idioma
├── src/
│   ├── i18n/
│   │   ├── ui.ts                # dicionário de strings (pt/en/es)
│   │   └── utils.ts             # helpers: getLangFromUrl, useTranslations, localizePath
│   ├── data/
│   │   ├── companies.ts         # portado de instagram-generator/src/data/companies.js (Quadro da Vergonha)
│   │   ├── alternatives.ts      # catálogo estático de alternativas (ver CONTENT.md §7)
│   │   ├── news.ts              # feed de notícias sobre IA (ver CONTENT.md §6)
│   │   ├── facts.ts             # estatísticas com fonte (ver REFERENCES.md)
│   │   ├── community.ts         # produtos/integrações da comunidade (ver CONTENT.md §10)
│   │   └── nav.ts               # itens de navegação + slugs por idioma
│   ├── layouts/
│   │   └── BaseLayout.astro     # <html>, <head> via SEO, header, footer, slot
│   ├── components/
│   │   ├── Seo.astro            # title, description, OG, Twitter, hreflang, JSON-LD
│   │   ├── Header.astro         # logo + nav + LangSwitcher
│   │   ├── Footer.astro         # links Instagram/GitHub, créditos
│   │   ├── LangSwitcher.astro
│   │   ├── InstagramCTA.astro   # CTA destacado: seguir p/ acompanhar notícias + saber como agir
│   │   ├── AltFilter.tsx        # autocomplete/busca client-side de Alternativas (ilha)
│   │   ├── NewsList.astro       # lista + filtro por tag da página Notícias
│   │   ├── Card.astro           # card genérico (alternativas, notícias)
│   │   ├── ShameCard.astro      # card de empresa/demissão
│   │   ├── CommunityCard.astro  # card de produto da comunidade
│   │   └── Section.astro        # wrapper de seção com título
│   └── pages/
│       ├── index.astro          # redirect 302→ /pt/ (meta refresh + canonical)
│       ├── 404.astro
│       └── [lang]/
│           ├── index.astro                  # Início
│           ├── a-grande-mentira.astro       # slugs traduzidos via getStaticPaths
│           ├── o-custo-oculto.astro
│           ├── o-desastre-anunciado.astro
│           ├── quadro-da-vergonha.astro
│           ├── noticias.astro
│           ├── alternativas.astro
│           ├── como-resistir.astro
│           └── comunidade.astro
└── .github/workflows/deploy.yml
```

> **Slugs traduzidos:** as páginas usam `getStaticPaths()` para emitir os três idiomas com slugs
> próprios (ex.: `a-grande-mentira` / `the-great-lie` / `la-gran-mentira`). Ver [I18N.md](./I18N.md).

## 4. Roteamento e i18n (resumo)

- `astro.config.mjs`: `i18n: { defaultLocale: 'pt', locales: ['pt','en','es'], routing: { prefixDefaultLocale: true } }`.
- Todas as rotas têm prefixo de idioma: `/pt/...`, `/en/...`, `/es/...`.
- `/` faz redirect para `/pt/`.
- Cada página gera `<link rel="alternate" hreflang="..">` para as outras línguas + `x-default`.
- Detalhes completos em [I18N.md](./I18N.md).

## 5. Design system

Reaproveitar de [`instagram-generator/tailwind.config.js`](../../instagram-generator/tailwind.config.js):

```js
colors: {
  bg:        '#0A0A0F',  surface: '#13131A', border: '#1E1E2E',
  primary:   '#FF2D55',  secondary: '#0AFF9D', warning: '#FFB800',
  muted:     '#6B7280',  text: '#F0F0F0',
}
fontFamily: {
  display: ['"Space Grotesk"', 'sans-serif'],
  mono:    ['"JetBrains Mono"', 'monospace'],
  body:    ['"Inter"', 'sans-serif'],
}
```

- Tema **escuro** por padrão (identidade do projeto).
- Fontes via `@fontsource` (self-hosted, sem requisição ao Google Fonts → privacidade + performance).
- Tom visual: brutalista/glitch, alto contraste, mono para dados e números.

## 5.1 Interatividade client-side (autocomplete sem backend)

A página **Alternativas** tem busca com **autocomplete** e a página **Notícias** tem filtro por tag.
Ambos rodam **100% no navegador**, sobre listas estáticas importadas no build — **não há backend nem API**.

- Implementar como **ilha** Astro (`client:visible`/`client:load`) — uma pequena ilha React (`AltFilter.tsx`)
  ou um script vanilla. Os dados (`alternatives.ts`, `news.ts`) são embutidos no bundle no build.
- **Busca de Alternativas**: filtra por `category`, `bigTech`, `keywords` e nome de cada alternativa;
  normaliza acentos e caixa (ex.: `String.prototype.normalize('NFD')`). Combobox acessível
  (`role="combobox"`, `aria-expanded`, `aria-activedescendant`), navegável por teclado.
- **Degradação graciosa**: sem JS, a página renderiza a lista completa agrupada por categoria, navegável
  por âncoras — nada essencial depende de JavaScript (bom para SEO e acessibilidade).
- Manter a ilha pequena: só as páginas que precisam carregam JS; o resto do site segue zero-JS.

## 6. SEO (resumo)

- Componente `Seo.astro` em todas as páginas: `<title>`, `meta description`, canonical, OG, Twitter Card, `hreflang`, JSON-LD.
- `@astrojs/sitemap` com `i18n` configurado.
- `robots.txt` liberando tudo + apontando o sitemap.
- **CTA do Instagram** (`InstagramCTA.astro`) presente e proeminente em todas as páginas — seguir para
  acompanhar as notícias e saber como agir. Detalhes em [SEO.md §6](./SEO.md).
- Detalhes e palavras-chave em [SEO.md](./SEO.md).

## 7. Performance & acessibilidade

- Zero JS no carregamento, exceto o mínimo necessário (LangSwitcher pode ser CSS/links puros).
- Imagens via `astro:assets` (`<Image />`) com `width`/`height`, `loading="lazy"`, formatos modernos.
- Contraste mínimo AA; foco visível; landmarks (`header`/`main`/`nav`/`footer`); `lang` correto no `<html>`.
- Sem fontes externas bloqueantes (self-hosted).

## 8. Build & deploy

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # gera ./dist
npm run preview    # serve ./dist
```

Deploy automático via GitHub Actions (`.github/workflows/deploy.yml`) usando as actions oficiais
`withastro/action` + `actions/deploy-pages` no push para `main`. Ativar **Settings → Pages → Source: GitHub Actions**.

## 9. Qualidade

- `astro check` (type-check) no CI.
- Lighthouse CI (opcional) com metas: Performance/SEO/Best Practices/A11y ≥ 95.
- Toda afirmação factual no conteúdo deve ter **fonte** (link/data) — ver [CONTENT.md](./CONTENT.md).

## 10. Fora de escopo (v1)

- Backend/CMS, comentários, busca, analytics invasivo.
- Se quiser métricas, usar solução sem cookies/privacy-friendly (ex.: Plausible/Umami self-host) — opcional.
