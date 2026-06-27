# Devs Against the Machine — Site

> Site institucional e de conscientização do projeto **Devs Against the Machine**.

**A tese:** a IA foi vendida como progresso, mas por trás dela há **mão de obra análoga à escravidão**
em países pobres treinando os modelos, uma **bolha especulativa** que ameaça a economia e a
**destruição da natureza e dos recursos do computador pessoal** — tudo para **substituir pessoas**.
O resultado: menos poder de compra, mais desigualdade e uma população mais dependente e menos crítica.
No fim, **os prós são suprimidos pelos contras**. Este site documenta isso e mostra como resistir.

Publicado em **GitHub Pages**: <https://devs-against-the-machine.github.io/>

---

## Visão geral

Este é um site **estático, multilíngue (pt-BR / en / es) e otimizado para SEO**, construído com
[Astro](https://astro.build/). Faz parte do monorepo do projeto, ao lado do
[`instagram-generator/`](../instagram-generator), do qual reaproveita o design system (cores, fontes)
e os dados de empresas/demissões.

### Páginas

| Página | Rota (pt) | Tema |
|---|---|---|
| **Início** | `/pt/` | Manifesto da tese ("no fim, só restam os contras"), navegação, CTA Instagram |
| **A Grande Mentira da IA** | `/pt/a-grande-mentira/` | Limitações técnicas + bolha especulativa que ameaça a economia |
| **O Custo Oculto** | `/pt/o-custo-oculto/` | Mão de obra análoga à escravidão (países pobres), dados roubados, destruição da natureza e dos recursos do PC |
| **O Desastre Anunciado** | `/pt/o-desastre-anunciado/` | Substituir pessoas → perda de poder de compra, desigualdade, emburrecimento |
| **Quadro da Vergonha** | `/pt/quadro-da-vergonha/` | Demissões por IA, com fontes |
| **Notícias** | `/pt/noticias/` | Feed curado do lado negativo da IA: recontratações, IA washing, ambiente, data centers barrados, vazamentos, bolha, internet/ciência apodrecendo |
| **Alternativas** | `/pt/alternativas/` | Catálogo com autocomplete; soberanas/locais/FOSS; crie a sua se não existir; use IA local |
| **Como Resistir** | `/pt/como-resistir/` | Dicas práticas, conscientização, data poisoning, IA local sem pagar |
| **A Comunidade** | `/pt/comunidade/` | Devs Against The Machine: comunidade que cria, divulga e integra alternativas às big techs |

> As mesmas páginas existem em `/en/...` e `/es/...` com slugs traduzidos.

---

## Desenvolvimento

O site já está implementado em Astro. Requer **Node 20+**.

```bash
npm install        # instala dependências
npm run dev        # http://localhost:4321
npm run build      # gera ./dist (28 páginas: 9 × pt/en/es + 404 + redirect)
npm run preview    # serve o build localmente
npm run check      # type-check (astro check)
```

**Idiomas:** UI, navegação, SEO e o **corpo de todas as páginas** estão traduzidos em **pt / en / es**.
As **listas de dados** (notícias, motivos das demissões, notas das alternativas) seguem em pt-BR —
traduzi-las é o próximo passo opcional. Dados editáveis em [`src/data/`](./src/data).

**Marca:** capa Open Graph gerada em `public/og/cover.png` (regenere com `npm run gen:og`),
emblema em `public/brand/emblem.svg` e favicon roxo da marca. Troque pelas imagens oficiais do
Instagram quando quiser (mantendo os mesmos caminhos).

---

## Documentação

Toda a especificação está em [`docs/`](./docs):

| Documento | Conteúdo |
|---|---|
| [`docs/SPEC.md`](./docs/SPEC.md) | Especificação técnica: stack, arquitetura, roteamento, design system, build e deploy |
| [`docs/CONTENT.md`](./docs/CONTENT.md) | Especificação de conteúdo: estrutura, copy e dados de cada página |
| [`docs/SEO.md`](./docs/SEO.md) | Estratégia de SEO: palavras-chave, metadados, sitemap, dados estruturados, autoria |
| [`docs/I18N.md`](./docs/I18N.md) | Estratégia de internacionalização: idiomas, estrutura de traduções, hreflang |
| [`docs/REFERENCES.md`](./docs/REFERENCES.md) | Dados e fontes verificadas que embasam o conteúdo |
| [`docs/CHECKLIST.md`](./docs/CHECKLIST.md) | Checklist passo a passo para construir o site do zero ao deploy |

**Comece por [`docs/CHECKLIST.md`](./docs/CHECKLIST.md).**

---

## Stack

- [Astro](https://astro.build/) (SSG — HTML pré-renderizado, ótimo para SEO)
- [Tailwind CSS](https://tailwindcss.com/) (mesmo design system do `instagram-generator`)
- i18n nativo do Astro (rotas `/pt`, `/en`, `/es`)
- `@astrojs/sitemap` (sitemap + hreflang automáticos)
- Deploy via **GitHub Actions** → GitHub Pages

---

## Links do projeto

- Site: <https://devs-against-the-machine.github.io/>
- Instagram (projeto): <https://www.instagram.com/devs_against_the_machine/>
- Instagram (arte / Paradoxical Patterns): <https://www.instagram.com/paradoxicalpatterns/>

---

*"They took our jobs so the shareholders could take our futures."*
