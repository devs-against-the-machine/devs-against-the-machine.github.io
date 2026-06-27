# CHECKLIST — Construção passo a passo

Roteiro do zero ao deploy. Marque cada item ao concluir. Detalhes em
[SPEC.md](./SPEC.md) · [CONTENT.md](./CONTENT.md) · [SEO.md](./SEO.md) · [I18N.md](./I18N.md).

---

## Fase 0 — Setup do projeto
- [ ] Criar projeto Astro em `devs-against-the-machine.github.io/` (`npm create astro@latest`).
- [ ] Adicionar integrações: `@astrojs/tailwind`, `@astrojs/sitemap`, `@astrojs/react` (ilha do autocomplete) e `astro-icon` (opcional).
- [ ] Configurar `astro.config.mjs`: `site`, bloco `i18n` (pt/en/es, `prefixDefaultLocale: true`), sitemap i18n. Ver [I18N.md §1](./I18N.md).
- [ ] Copiar `tailwind.config.js` do `instagram-generator` (cores + fontes). Ver [SPEC.md §5](./SPEC.md).
- [ ] Self-host das fontes via `@fontsource` (Space Grotesk, Inter, JetBrains Mono).
- [ ] Configurar `tsconfig.json`, `.gitignore`, scripts `dev/build/preview/check` no `package.json`.

## Fase 1 — Fundação (layout, i18n, design)
- [ ] `src/data/nav.ts` com as 9 entradas (home + 8 páginas) e slugs pt/en/es. Ver [I18N.md §2](./I18N.md).
- [ ] `src/i18n/ui.ts` (strings de UI) e `src/i18n/utils.ts` (`getLangFromUrl`, `useTranslations`, `localizePath`).
- [ ] `src/layouts/BaseLayout.astro` (`<html lang>`, slot, Header, Footer, Seo).
- [ ] `src/components/Seo.astro` (title, description, canonical, OG/Twitter, hreflang, JSON-LD `Organization`). Ver [SEO.md](./SEO.md).
- [ ] `src/components/Header.astro` (logo + nav das 6 páginas + LangSwitcher).
- [ ] `src/components/LangSwitcher.astro` (linka para a mesma página no outro idioma).
- [ ] `src/components/Footer.astro` (links dos 2 Instagram + GitHub + frase-manifesto + aviso de fontes).
- [ ] `src/components/InstagramCTA.astro` — **CTA destacado de seguir o Instagram** (notícias + como agir). Ver [SEO.md §6](./SEO.md).
- [ ] Componentes reutilizáveis: `Section.astro`, `Card.astro`, `ShameCard.astro`, `CommunityCard.astro`.
- [ ] `src/components/AltFilter.tsx` — autocomplete/busca client-side de Alternativas (ilha). Ver [SPEC.md §5.1](./SPEC.md).
- [ ] `src/components/NewsList.astro` — lista + filtro por tag das Notícias.
- [ ] `src/pages/index.astro` → redirect para `/pt/`. `src/pages/404.astro`.

## Fase 2 — Dados
- [ ] Portar `instagram-generator/src/data/companies.js` → `src/data/companies.ts` (tipar).
- [ ] `src/data/news.ts` — feed de notícias por eixo/tag (**já criado**; revalidar fontes e adicionar casos de segurança/vazamento).
- [ ] `src/data/alternatives.ts` — catálogo de alternativas (**já criado**; revisar URLs/jurisdições).
- [ ] `src/data/facts.ts` — estatísticas com fonte (energia, água, perdas, financiamento circular). Ver [REFERENCES.md](./REFERENCES.md).
- [ ] `src/data/community.ts` — produtos/integrações da comunidade (ver [CONTENT.md §10](./CONTENT.md)).
- [ ] **Verificar todas as fontes** (data + link primário) antes de usar — cruzar com [REFERENCES.md](./REFERENCES.md).

## Fase 3 — Páginas (conteúdo pt-BR primeiro)
> Cada página: `<h1>` único, seções do [CONTENT.md](./CONTENT.md), links internos, `InstagramCTA`, JSON-LD adequado.
- [ ] **Início** (`/pt/`) — manifesto da tese ("no fim, só restam os contras") + grade das 6 frentes + números + CTA Instagram.
- [ ] **A Grande Mentira da IA** — limitações técnicas + bolha especulativa que ameaça a economia.
- [ ] **O Custo Oculto** — mão de obra análoga à escravidão (países pobres), dados roubados, destruição da natureza e dos recursos do computador pessoal.
- [ ] **O Desastre Anunciado** — substituir pessoas → perda de poder de compra, desigualdade, emburrecimento; "prós suprimidos pelos contras".
- [ ] **Quadro da Vergonha** — tabela de empresas (filtros) + CTA "atualizações saem primeiro no Instagram".
- [ ] **Notícias** — lista por eixo (recontratação, IA washing, ambiente, data centers barrados, segurança, bolha, trabalho, internet, ciência) com filtro por tag + links de fonte.
- [ ] **Alternativas** — **autocomplete client-side** (busca por produto/empresa, sem backend) + **busque soluções próprias locais, crie a sua se não existir, use IA local** + convite "crie a sua" onde faltar opção.
- [ ] **Como Resistir** — mente, IA local sem pagar, data poisoning defensivo (Glaze/Nightshade), conscientização/organização + checklist do usuário.
- [ ] **A Comunidade** — manifesto, vitrine de produtos, integrações, como participar (em destaque também no Início).

## Fase 4 — Internacionalização (en + es)
- [ ] Traduzir `ui.ts` (en, es).
- [ ] Emitir slugs traduzidos via `getStaticPaths` em cada página. Ver [I18N.md §4](./I18N.md).
- [ ] Traduzir o conteúdo das 8 páginas + Início para en e es (revisão humana, não tradução automática crua).
- [ ] Validar `hreflang` + `x-default` em todas as páginas.
- [ ] LangSwitcher levando à página equivalente no outro idioma.

## Fase 5 — SEO técnico
- [ ] `public/robots.txt` apontando o sitemap.
- [ ] Sitemap gerado e válido (com alternates dos 3 idiomas).
- [ ] Metadados únicos por página/idioma (title/description/OG). Ver [SEO.md §1–2](./SEO.md).
- [x] OG image (1200×630) em `public/og/cover.png` (gerada por `npm run gen:og`).
- [x] Favicon (SVG + PNG 32), `apple-touch-icon`, ícones PWA (192/512/maskable) e `site.webmanifest`.
- [ ] JSON-LD: `Organization` global (com `sameAs` + descrição), `Article`/`NewsArticle`/`ItemList`/`HowTo`/`Dataset` por página. Ver [SEO.md §4](./SEO.md).
- [ ] **Autoria**: `author`/`publisher` = Devs Against The Machine; crédito de arte à Paradoxical Patterns; `<meta name="author">`. Ver [SEO.md §4.1](./SEO.md).
- [ ] Confirmar com o time o **texto exato das bios** do Instagram e aplicar como descrição oficial.
- [ ] Autoridade temática sobre IA: interligação, cauda longa, FAQ opcional. Ver [SEO.md §3.1](./SEO.md).
- [ ] **Conferir o CTA do Instagram em todas as páginas** (proeminente, com a dupla promessa). Ver [SEO.md §6](./SEO.md).

## Fase 6 — Qualidade
- [ ] `astro check` sem erros.
- [ ] Lighthouse ≥ 95 em Performance / SEO / Best Practices / Acessibilidade (mobile e desktop).
- [ ] Acessibilidade: contraste AA, foco visível, navegação por teclado, landmarks, `alt` em imagens.
- [ ] Revisão de links (internos e externos) e de fontes.
- [ ] Teste responsivo (mobile/tablet/desktop) nos 3 idiomas.

## Fase 7 — Deploy (GitHub Pages)
- [ ] `.github/workflows/deploy.yml` com `withastro/action` + `actions/deploy-pages`.
- [ ] **Settings → Pages → Source: GitHub Actions**.
- [ ] (Se houver domínio próprio) `public/CNAME` + DNS; senão, servir em `devs-against-the-machine.github.io`.
- [ ] Push para `main` → confirmar build verde e site no ar.

## Fase 8 — Pós-lançamento
- [ ] Google Search Console + Bing Webmaster: submeter sitemap (3 idiomas) e verificar `hreflang`.
- [ ] Testar rich results (HowTo/Article/ItemList).
- [ ] Divulgar nos perfis do Instagram (`devs_against_the_machine` e `paradoxicalpatterns`).
- [ ] Definir rotina de atualização do *Quadro da Vergonha* e do feed de notícias (via PR/issue, com fonte).
- [ ] (Opcional) Analytics sem cookies (Plausible/Umami self-host).
