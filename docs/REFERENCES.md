# REFERENCES — Dados e fontes

Base factual do site. Cada afirmação publicada deve apontar para uma destas fontes (ou outra primária),
**com data**. Os dados abaixo foram levantados em **jun/2026**; revalide antes de publicar e ao atualizar.

> Convenção: nos arquivos `src/data/*.ts`, cada item carrega `source` (outlet + url). Nas páginas de
> prosa (`A Grande Mentira`, `O Custo Oculto`, `O Desastre Anunciado`), usar nota com link e data.

Relacionados: [CONTENT.md](./CONTENT.md) · [SEO.md](./SEO.md)

---

## 1. A bolha e o financiamento circular (Nvidia ↔ IA)

Diagrama: [`public/diagrams/ciclo-do-dinheiro.svg`](../public/diagrams/ciclo-do-dinheiro.svg).

- Nvidia anunciou investir **até US$ 100 bi** na OpenAI, que se compromete a comprar chips Nvidia.
- OpenAI fechou contrato de nuvem com a **Oracle (~US$ 300 bi)**; a Oracle compra chips da Nvidia.
- Nvidia detém **~7%** da **CoreWeave**, que aluga GPUs Nvidia — e fornece infraestrutura à OpenAI
  (compromissos da OpenAI com a CoreWeave somam **~US$ 22,4 bi**).
- **AMD**: warrants de 160 mi de ações para a OpenAI, que se compromete a 6 GW de chips AMD.
- **Microsoft**: investiu na OpenAI; a OpenAI lhe pagou **~US$ 17,2 bi** em 2025.
- Somados, os acordos de chips e nuvem da OpenAI podem **passar de US$ 1 trilhão**.
- Analistas comparam ao **"vendor financing"** da bolha ponto-com (oculta a real demanda).

Fontes:
- [Bloomberg — AI Circular Deals](https://www.bloomberg.com/graphics/2026-ai-circular-deals/)
- [The Register — the trillion-dollar loop (nov/2025)](https://www.theregister.com/special-features/2025/11/04/nvidia-openai-and-the-trillion-dollar-loop/353799)
- [NBC News — circular deals raise bubble fears](https://www.nbcnews.com/business/economy/openai-nvidia-amd-deals-risks-rcna234806)
- [Morningstar — circular AI chip deals](https://global.morningstar.com/en-ca/stocks/what-are-circular-ai-chip-deals-should-investors-be-worried)

## 2. Perdas bilionárias (a conta não fecha)

- **OpenAI 2025**: receita ~US$ 13 bi, custos ~US$ 34 bi, **prejuízo operacional ~US$ 21 bi**;
  perdas cresceram **~8x** em relação a 2024.
- Projeção de perdas anuais até 2028 (≈US$ 74 bi de prejuízo operacional em 2028); caixa queimado
  acumulado de **~US$ 115 bi até 2029** antes de uma suposta virada de lucro.
- "Gasta US$ 3,30 para cada US$ 1 que arrecada."

Fontes:
- [Fortune — OpenAI cash burn / losses through 2028 (nov/2025)](https://fortune.com/2025/11/12/openai-cash-burn-rate-annual-losses-2028-profitable-2030-financial-documents/)
- [Where's Your Ed At — OpenAI financials](https://www.wheresyoured.at/exclusive-openai-financials/)

## 3. Custo ambiental (natureza e recursos)

- **Água**: data centers consumiram **~264 bilhões de galões (~1 trilhão de litros)** em 2025; IA ≈ 20%.
  ONU projeta até **9,3 trilhões de litros/ano** no pior cenário até 2030 (= necessidade básica de **1,3 bi de pessoas**).
- **Energia**: data centers usaram **~448 TWh** em 2025 (mais que a Arábia Saudita); projeção de **945 TWh até 2030**.
  Reativação de usinas fósseis/nucleares. Em algumas áreas, preço mensal de energia subiu **até 267% (2020–2025)**.
- **Divulgação corporativa**: Amazon revelou **2,5 bilhões de galões** de água em data centers em 2025.
- **Recursos do PC**: a corrida por GPUs/HBM/RAM encarece e escasseia componentes de consumo (verificar com fonte de preços).

Fontes:
- [TIME — UN: AI water as much as 1.3B people (jun/2026)](https://time.com/article/2026/06/03/ai-global-water-resources-un-report/)
- [Earth.org — 9.3 trillion liters / UN report](https://earth.org/9-3-trillion-liters-of-water-un-report-exposes-unfathomable-footprint-of-data-centers-as-ai-booms/)
- [UN University — carbon, water and land footprints](https://unu.edu/inweh/news/environmental-cost-of-AIs-Enrgy-use-carbon-water-and-land-footprints)
- [Tom's Hardware — 600B gallons by 2030](https://www.tomshardware.com/tech-industry/ai-is-set-to-consume-up-to-600-billion-gallons-of-water-by-2030-rising-energy-consumption-primarily-to-blame-as-data-center-power-demands-rise)

## 4. Mão de obra análoga à escravidão

- **OpenAI/Sama no Quênia**: rotuladores ganhavam **US$ 1,32–2/h** filtrando conteúdo traumático
  (abuso, violência) para "limpar" o ChatGPT; OpenAI pagava **US$ 12,50/h** à terceirizada (6–9x mais).
  Vários relataram **trauma psicológico**; a Sama encerrou o contrato 8 meses antes do previsto.

Fontes:
- [TIME — OpenAI used Kenyan workers under $2/h (jan/2023)](https://time.com/6247678/openai-chatgpt-kenya-workers/)
- [CBS News — Kenyan AI workers exploitation (60 Minutes)](https://www.cbsnews.com/news/ai-work-kenya-exploitation-60-minutes/)
- [Business & Human Rights Resource Centre](https://www.business-humanrights.org/en/latest-news/openai-and-sama-hired-underpaid-workers-in-kenia-to-filter-toxic-content-for-chatgpt/)

## 5. O desastre socioeconômico (substituição → arrependimento)

- **Forrester (Future of Work 2026)**: **55%** dos empregadores se arrependeram de cortes ligados a IA;
  **29%** já recontrataram. **73%** dos que cortaram por IA **não** saíram financeiramente à frente.
- Casos: **McDonald's** desligou IA de drive-thru e voltou com humanos; **Klarna** voltou a contratar
  após gabar-se de substituir 700 atendentes por IA. IBM, Salesforce, Google e Meta readicionaram funções.

Fontes:
- [HBR — laying off for AI's potential, not performance (jan/2026)](https://hbr.org/2026/01/companies-are-laying-off-workers-because-of-ais-potential-not-its-performance)
- [Washington Times — AI layoff reversal (mar/2026)](https://www.washingtontimes.com/news/2026/mar/10/ai-layoff-reversal-companies-rehire-customer-roles-eliminated/)
- [Tech.co — companies replacing (and un-replacing) workers with AI](https://tech.co/news/companies-replace-workers-with-ai)

## 6. IA washing (fraude sobre capacidades)

- **SEC criou a unidade CETU** (fev/2025) para IA. **Presto Automation** (jan/2025): 1º caso contra
  empresa listada. **Nate Inc.** (abr/2025): "IA" era trabalho manual; captou **US$ 42 mi**. **53** ações
  coletivas relacionadas a IA no 1º semestre de 2025.

Fontes:
- [Winston & Strawn — SEC targets AI washing](https://www.winston.com/en/blogs-and-podcasts/capital-markets-and-securities-law-watch/sec-targets-ai-washing-by-companies-investment-advisers-and-broker-dealers)
- [Darrow — AI washing suits and SEC scrutiny](https://www.darrow.ai/resources/ai-washing)
- [Corporate Compliance Insights — AI-washing litigation](https://www.corporatecomplianceinsights.com/rising-tide-ai-washing-cases-securities-litigation/)

## 7. Cidades/estados barrando data centers

- **+75 data centers (US$ 130 bi)** barrados em 2026 (EUA); **≥69** governos locais com bans (4 permanentes)
  até maio/2026. Moratórias em NY, Oklahoma, Virgínia, Maine. Instalações chegam a **5 mi de galões/dia** de água.

Fontes:
- [Tom's Hardware — $130B of data centers blocked (2026)](https://www.tomshardware.com/tech-industry/artificial-intelligence/more-than-75-data-center-build-outs-worth-usd130-billion-have-been-successfully-blocked-in-the-first-four-months-of-2026-bipartisan-opposition-mounts-nationwide-over-fears-of-soaring-power-and-water-costs)
- [MultiState — state data center laws tracker](https://www.multistate.us/insider/2026/4/14/federal-ai-data-center-policy-meets-resistance-from-state-lawmakers)
- [Good Jobs First — moratorium bills spreading](https://goodjobsfirst.org/data-center-moratorium-bills-are-spreading-in-2026/)

## 8. A internet apodrecendo (AI slop, dead internet, colapso de modelo)

- **AI slop** > **52%** dos novos artigos em inglês; Ahrefs achou IA em **74,2%** das novas páginas.
  "Slop" = palavra do ano 2025 (Merriam-Webster). Tráfego de bots superou o humano (**51% x 49%**).
- Tráfego do Google para publishers **−33%** em um ano (−38% nos EUA). **Colapso de modelo** (Nature, 2024):
  treinar IA com saída de IA degenera os modelos.

Fontes:
- [FinancialContent — AI slop > half the internet (dez/2025)](https://www.financialcontent.com/article/tokenring-2025-12-29-the-great-digital-decay-new-2025-report-warns-ai-slop-now-comprises-over-half-of-the-internet)
- [TIME — Sam Altman on dead internet theory](https://time.com/7316046/sam-altman-dead-internet-theory/)
- [Live Science — how AI changes the internet](https://www.livescience.com/technology/artificial-intelligence/it-wont-be-so-much-a-ghost-town-as-a-zombie-apocalypse-how-ai-might-forever-change-how-we-use-the-internet)
- [KR Institute — Society and Model Collapse (Nature 2024)](https://www.krinstitute.org/publications/ai-slop-iii-society-and-model-collapse)

## 9. Dano à comunidade científica

- Literatura inundada por **papers fraudulentos em escala industrial**; ~**1 em 50** com padrão de paper mill.
- **≥53** papers do **NeurIPS 2025** com **citações inventadas** por IA passaram pela revisão.
  **+7.500 "tortured phrases"** detectadas; "surface region" no lugar de "surface area" em **42.500** papers.
- **Declaração de Estocolmo** (jun/2025) pede reforma do sistema de publicação.

Fontes:
- [Chemistry World — paper mill fraud overwhelming peer review](https://www.chemistryworld.com/features/ai-tools-tackle-paper-mill-fraud-overwhelming-peer-review/4022253.article)
- [arXiv — fabricated citations at NeurIPS 2025](https://arxiv.org/pdf/2602.05930)
- [Frontiers — retraction trends of AI literature](https://www.frontiersin.org/journals/research-metrics-and-analytics/articles/10.3389/frma.2025.1737168/full)

---

> ⚠️ Muitas destas fontes são reportagens secundárias. Sempre que possível, **suba a cadeia** até o
> documento primário (relatório da ONU, processo da SEC, paper na Nature, balanço financeiro) e cite-o.
