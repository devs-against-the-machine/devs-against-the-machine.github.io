// =============================================================================
// Devs Against the Machine — Fatos e números com fonte
// Estatísticas citáveis usadas nas páginas de prosa. Espelha docs/REFERENCES.md.
// ⚠️ VERIFICAR cada número contra a fonte primária (com data) antes de publicar.
// =============================================================================

export type FactTopic = 'bubble' | 'environment' | 'labor' | 'collapse' | 'internet' | 'science';
type L = { pt: string; en: string; es: string };

export interface Fact {
  topic: FactTopic;
  value: string;
  label: L;
  source: { outlet: string; url: string; date: string };
}

export const facts: Fact[] = [
  {
    topic: 'bubble', value: '~US$ 21 bi',
    label: {
      pt: 'Prejuízo operacional da OpenAI em 2025 (receita ~US$ 13 bi, custos ~US$ 34 bi).',
      en: 'OpenAI’s 2025 operating loss (revenue ~$13B, costs ~$34B).',
      es: 'Pérdida operativa de OpenAI en 2025 (ingresos ~US$ 13 mil M, costos ~US$ 34 mil M).',
    },
    source: { outlet: 'Fortune', url: 'https://fortune.com/2025/11/12/openai-cash-burn-rate-annual-losses-2028-profitable-2030-financial-documents/', date: '2025-11-12' },
  },
  {
    topic: 'bubble', value: '> US$ 1 tri',
    label: {
      pt: 'Soma potencial dos acordos de chips e nuvem da OpenAI (Nvidia, AMD, Oracle) — financiamento circular.',
      en: 'Potential total of OpenAI’s chip and cloud deals (Nvidia, AMD, Oracle) — circular financing.',
      es: 'Suma potencial de los acuerdos de chips y nube de OpenAI (Nvidia, AMD, Oracle) — financiamiento circular.',
    },
    source: { outlet: 'The Register', url: 'https://www.theregister.com/special-features/2025/11/04/nvidia-openai-and-the-trillion-dollar-loop/353799', date: '2025-11-04' },
  },
  {
    topic: 'environment', value: '~448 TWh',
    label: {
      pt: 'Eletricidade dos data centers em 2025 — mais que a Arábia Saudita; projeção de 945 TWh até 2030.',
      en: 'Data-center electricity in 2025 — more than Saudi Arabia; projected 945 TWh by 2030.',
      es: 'Electricidad de los data centers en 2025 — más que Arabia Saudita; proyección de 945 TWh para 2030.',
    },
    source: { outlet: 'Earth.org', url: 'https://earth.org/9-3-trillion-liters-of-water-un-report-exposes-unfathomable-footprint-of-data-centers-as-ai-booms/', date: '2025-12-01' },
  },
  {
    topic: 'environment', value: '9,3 tri L',
    label: {
      pt: 'Água que os data centers podem consumir por ano até 2030 (pior cenário) — ONU.',
      en: 'Water data centers could consume per year by 2030 (worst case) — UN.',
      es: 'Agua que los data centers podrían consumir por año para 2030 (peor escenario) — ONU.',
    },
    source: { outlet: 'TIME', url: 'https://time.com/article/2026/06/03/ai-global-water-resources-un-report/', date: '2026-06-03' },
  },
  {
    topic: 'labor', value: 'US$ 1,32–2/h',
    label: {
      pt: 'Pago a rotuladores no Quênia para "limpar" o ChatGPT (OpenAI pagava US$ 12,50/h à terceirizada).',
      en: 'Paid to labelers in Kenya to "clean" ChatGPT (OpenAI paid the outsourcer $12.50/h).',
      es: 'Pagado a etiquetadores en Kenia para "limpiar" ChatGPT (OpenAI pagaba US$ 12,50/h a la tercerizada).',
    },
    source: { outlet: 'TIME', url: 'https://time.com/6247678/openai-chatgpt-kenya-workers/', date: '2023-01-18' },
  },
  {
    topic: 'collapse', value: '55%',
    label: {
      pt: 'Dos executivos se arrependeram de demitir por IA; 29% já recontrataram; 73% não saíram à frente.',
      en: 'Of executives regret laying off for AI; 29% already rehired; 73% came out worse financially.',
      es: 'De los ejecutivos se arrepintió de despedir por IA; 29% ya recontrató; 73% no salió ganando.',
    },
    source: { outlet: 'Harvard Business Review', url: 'https://hbr.org/2026/01/companies-are-laying-off-workers-because-of-ais-potential-not-its-performance', date: '2026-01-01' },
  },
  {
    topic: 'internet', value: '> 52%',
    label: {
      pt: 'Dos novos artigos em inglês na web já são "AI slop"; bots superaram o tráfego humano (51% x 49%).',
      en: 'Of new English web articles are now "AI slop"; bots overtook human traffic (51% vs 49%).',
      es: 'De los nuevos artículos en inglés ya son "AI slop"; los bots superaron el tráfico humano (51% vs 49%).',
    },
    source: { outlet: 'FinancialContent', url: 'https://www.financialcontent.com/article/tokenring-2025-12-29-the-great-digital-decay-new-2025-report-warns-ai-slop-now-comprises-over-half-of-the-internet', date: '2025-12-29' },
  },
  {
    topic: 'science', value: '≥ 53',
    label: {
      pt: 'Papers do NeurIPS 2025 com citações inventadas por IA que passaram pela revisão por pares.',
      en: 'NeurIPS 2025 papers with AI-fabricated citations that slipped through peer review.',
      es: 'Papers de NeurIPS 2025 con citas inventadas por IA que pasaron la revisión por pares.',
    },
    source: { outlet: 'arXiv', url: 'https://arxiv.org/pdf/2602.05930', date: '2025-12-01' },
  },
];

export default facts;
