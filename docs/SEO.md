# SEO — Estratégia de Otimização

Site estático (Astro) = HTML pré-renderizado, a melhor base para SEO. Este documento define
palavras-chave, metadados, dados estruturados e a chamada recorrente de **seguir o Instagram**.

Relacionados: [SPEC.md](./SPEC.md) · [CONTENT.md](./CONTENT.md) · [I18N.md](./I18N.md)

---

## 1. Metadados por página (componente `Seo.astro`)

Toda página recebe, via props:
- `title` — único, ≤ 60 caracteres, com a palavra-chave principal.
- `description` — ≤ 155 caracteres, persuasiva, com chamada à ação.
- `canonical` — URL absoluta da página no idioma atual.
- `hreflang` — alternates pt/en/es + `x-default` (ver [I18N.md](./I18N.md)).
- `og:*` e `twitter:*` — título, descrição, imagem (`/og/<pagina>-<lang>.png`, 1200×630), `og:locale`.
- `og:type` = `website`; `twitter:card` = `summary_large_image`.
- `robots` = `index,follow`.

## 2. Palavras-chave por página

> Pesquisar volume/concorrência antes; estas são sementes alinhadas à tese do projeto.

| Página | Palavras-chave (pt) |
|---|---|
| Início | devs against the machine, verdade sobre a IA, IA e demissões, resistência à IA |
| A Grande Mentira da IA | mentira da IA, bolha da IA, bolha especulativa IA, limitações da IA, IA não pensa, hype da inteligência artificial |
| O Custo Oculto | custo oculto da IA, trabalho análogo à escravidão IA, rotuladores de dados, consumo de água data center, energia data center IA, dados roubados treino IA |
| O Desastre Anunciado | IA tira empregos, IA e desigualdade, perda de poder de compra IA, automação e desemprego, IA emburrece, consequências da IA |
| Quadro da Vergonha | empresas que demitiram por IA, layoffs IA, demissões inteligência artificial, hall da vergonha tech |
| Notícias | notícias IA, IA washing, recontratação após IA, cidades barrando data centers, AI slop, dead internet, papers falsos IA, vazamento de dados IA |
| Alternativas | alternativas big tech, alternativas open source, alternativa ao WhatsApp, alternativa à AWS, soberania digital, IA local, self-host |
| Como Resistir | como se proteger da IA, data poisoning, Glaze Nightshade, IA sem pagar, proteger dados big tech, software livre |
| A Comunidade | devs against the machine, comunidade de devs, alternativas open source à big tech, quebrar hegemonia big tech |

> Versões en/es: traduzir e adaptar (ex.: "AI bubble", "AI layoffs", "burbuja de la IA", "despidos por IA").

## 3. Conteúdo on-page

- Um único `<h1>` por página = título/palavra-chave principal; `<h2>/<h3>` na hierarquia do [CONTENT.md](./CONTENT.md).
- **Links internos** entre as frentes (a tese se conecta: mentira → custo → desastre → vergonha → alternativas → resistir).
- `alt` descritivo em toda imagem; texto âncora descritivo (evitar "clique aqui").
- URLs curtas e semânticas (slugs do [I18N.md](./I18N.md)).
- Conteúdo factual com **fontes linkadas** → sinal de E-E-A-T (confiabilidade).

### 3.1 Aparecer quando se pesquisa sobre "IA" (autoridade temática)

Para o site ranquear em buscas amplas sobre inteligência artificial, e não só pela marca:
- **Cobertura temática (topic cluster):** as páginas formam um *cluster* sobre IA (mentira/limitações,
  bolha, custo ambiental, trabalho, demissões, notícias, alternativas, proteção). Interligá-las com
  âncoras descritivas reforça a autoridade no tema "IA".
- **Termos de cauda longa** com intenção crítica: "a IA é uma bolha?", "IA consome quanta água",
  "empresas que demitiram por IA", "IA washing o que é", "alternativas de IA local", "IA destruindo empregos".
- **Conteúdo datado e atualizado** (Notícias) sinaliza frescor; usar `datePublished`/`dateModified`.
- **Glossário/FAQ** opcional com `FAQPage` JSON-LD respondendo perguntas comuns sobre IA (rich results).
- **Dados e números citáveis** (de [REFERENCES.md](./REFERENCES.md)) aumentam chance de citação/backlinks.

## 4. Dados estruturados (JSON-LD)

- **Todas as páginas:** `Organization` (ver §4.1) — autor/publisher do site.
- **Início:** `WebSite` (+ potencial `SearchAction` se houver busca — opcional).
- **A Grande Mentira / O Custo / O Desastre:** `Article` (`headline`, `inLanguage`, `datePublished`,
  `dateModified`, `author` e `publisher` = a `Organization`, `about` com termos de IA).
- **Quadro da Vergonha:** `Dataset` ou `ItemList` das empresas.
- **Notícias:** `ItemList` de `NewsArticle`, cada um com `headline`, `datePublished`, `url` e `citation` da fonte.
- **Alternativas:** `ItemList` de `SoftwareApplication`/`Product` (nome, url, `applicationCategory`).
- **Como Resistir:** `HowTo` (passos do checklist) — ótimo para rich results.
- **A Comunidade:** `Organization`/`AboutPage` com a descrição oficial (§4.1).

### 4.1 Autoria e publisher (E-E-A-T)

O **autor e publisher** de todo o conteúdo é a comunidade **Devs Against The Machine**, com crédito de
arte/identidade à **Paradoxical Patterns**. Definir uma vez (componente `Seo.astro`) e reutilizar:

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Devs Against The Machine",
  "alternateName": "DATM",
  "url": "https://devs-against-the-machine.github.io/",
  "logo": "https://devs-against-the-machine.github.io/og/logo.png",
  "description": "Comunidade de desenvolvedores inspirada no Anonymous que cria alternativas aos produtos das Big Techs para quebrar a hegemonia dessas empresas na TI — ajudando seus membros, divulgando os produtos da comunidade, facilitando integrações entre eles e impulsionando as aplicações.",
  "sameAs": [
    "https://www.instagram.com/devs_against_the_machine/",
    "https://www.instagram.com/paradoxicalpatterns/",
    "https://github.com/devs-against-the-machine"
  ]
}
```

- Em cada `Article`/`NewsArticle`: `"author"` e `"publisher"` apontam para essa `Organization`.
- Em metatags: `<meta name="author" content="Devs Against The Machine">` e
  `<meta property="article:publisher" content="https://www.instagram.com/devs_against_the_machine/">`.
- Crédito de design: citar **Paradoxical Patterns** no rodapé e em `creator`/`sameAs`.

> ⚠️ Confirmar com o time o texto **exato** das bios do Instagram (descrição oficial dos grupos) e
> substituir a `description` acima por ele antes de publicar.

## 5. Arquivos técnicos

- **`public/robots.txt`**:
  ```
  User-agent: *
  Allow: /
  Sitemap: https://devs-against-the-machine.github.io/sitemap-index.xml
  ```
- **Sitemap:** gerado por `@astrojs/sitemap` com `i18n` (inclui alternates) → ver [I18N.md](./I18N.md).
- **Favicon / ícones / `site.webmanifest`** (nome, cores do tema, ícones).
- **OG images** em `public/og/` por página e idioma (template reaproveitando a identidade visual).

## 6. Chamada para seguir o Instagram (com destaque) — REQUISITO

Objetivo do usuário: **seguir o Instagram para acompanhar as notícias e saber como agir.**

Implementar em **três níveis**, de forma consistente:

1. **Banner/CTA fixo de seção** em **todas as páginas** (componente `InstagramCTA.astro`):
   - Texto (pt): *"Acompanhe os casos em tempo real e saiba como agir — siga
     [@devs_against_the_machine](https://www.instagram.com/devs_against_the_machine/) no Instagram."*
   - Botão destacado (cor `primary`), ícone do Instagram, `rel="me noopener"`, `target="_blank"`.
   - Subtexto: novas demissões, denúncias e guias de ação são publicados lá primeiro.
2. **Quadro da Vergonha:** CTA reforçado no topo e no fim — "As atualizações saem primeiro no Instagram".
3. **Como Resistir:** CTA conectando "saber como agir" → seguir para receber os guias de ação.
4. **Footer:** links permanentes para os dois perfis (`devs_against_the_machine` e `paradoxicalpatterns`).
5. **SEO/social:** `sameAs` no JSON-LD (acima) + `og`/`twitter` reforçam a presença social.

> O CTA do Instagram deve ser **visualmente proeminente** (não escondido no rodapé) e repetir a
> dupla promessa: *acompanhar as notícias* + *saber como agir*.

## 7. Performance como fator de SEO

- Core Web Vitals no verde (LCP, CLS, INP). Sem JS de bloqueio; fontes self-hosted; imagens otimizadas.
- Pré-render total (SSG); cache de assets com hash de conteúdo (Astro já faz).

## 8. Pós-deploy

- Submeter sitemap no **Google Search Console** e **Bing Webmaster** (para os 3 idiomas).
- Verificar `hreflang` com a ferramenta do Search Console.
- Conferir rich results (teste de resultados aprimorados do Google) para `HowTo`/`Article`/`ItemList`.
