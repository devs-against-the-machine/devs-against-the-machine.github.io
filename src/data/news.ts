// =============================================================================
// Devs Against the Machine — Feed de notícias sobre IA
// -----------------------------------------------------------------------------
// Lista ESTÁTICA (sem backend) de notícias recentes que mostram o lado negativo
// da corrida da IA. Usada na página "Notícias" (ver docs/CONTENT.md §6).
//
// Curadoria: priorizar fatos verificáveis e fontes primárias/reputadas.
// ⚠️ VERIFICAR cada item (título, data, número, URL) antes de publicar.
//
// `date` em ISO (YYYY-MM-DD) para ordenação. `tag` agrupa/fitra na UI.
// =============================================================================

export type NewsTag =
  | 'boomerang'      // empresas recontratando quem demitiram por IA
  | 'ai-washing'     // exagero/fraude sobre capacidades de IA
  | 'environment'    // estragos ambientais (energia, água, carbono)
  | 'datacenter-ban' // cidades/estados barrando data centers
  | 'security-leak'  // falhas de segurança e vazamentos ligados a IA
  | 'bubble'         // bolha financeira / financiamento circular
  | 'labor'          // mão de obra precarizada / análoga à escravidão
  | 'internet'       // poluição da web: AI slop, dead internet, colapso de modelo
  | 'science';       // dano à ciência: paper mills, fraude, peer review

export interface NewsItem {
  date: string;          // ISO
  title: string;
  summary: string;
  tag: NewsTag;
  source: { outlet: string; url: string };
}

export const newsTags: { id: NewsTag; label: string; blurb: string }[] = [
  { id: 'boomerang',      label: 'Recontratação (boomerang)', blurb: 'Demitiram por IA — e estão recontratando humanos.' },
  { id: 'ai-washing',     label: 'IA washing',                blurb: 'Empresas mentindo sobre o que a IA faz.' },
  { id: 'environment',    label: 'Estrago ambiental',         blurb: 'Energia, água e carbono da IA.' },
  { id: 'datacenter-ban', label: 'Data centers barrados',     blurb: 'Cidades e estados dizendo não.' },
  { id: 'security-leak',  label: 'Segurança e vazamentos',    blurb: 'Falhas e dados expostos por causa da IA.' },
  { id: 'bubble',         label: 'A bolha',                   blurb: 'Financiamento circular e perdas bilionárias.' },
  { id: 'labor',          label: 'Trabalho precarizado',      blurb: 'O humano explorado por trás da máquina.' },
  { id: 'internet',       label: 'A internet apodrecendo',    blurb: 'AI slop, "dead internet" e colapso de modelo.' },
  { id: 'science',        label: 'Dano à ciência',            blurb: 'Papers falsos, paper mills e peer review em crise.' },
];

export const news: NewsItem[] = [
  // ── Recontratação / boomerang ────────────────────────────────────────────
  {
    date: '2026-03-10',
    title: 'Empresas recontratam trabalhadores após fracasso das substituições por IA',
    summary:
      'Reportagem documenta a "marcha à ré": funções de atendimento eliminadas por IA estão sendo ' +
      'reabertas porque os bots não dão conta. Cargos que pagavam US$ 55 mil voltam custando US$ 75 mil+.',
    tag: 'boomerang',
    source: { outlet: 'The Washington Times', url: 'https://www.washingtontimes.com/news/2026/mar/10/ai-layoff-reversal-companies-rehire-customer-roles-eliminated/' },
  },
  {
    date: '2026-01-01',
    title: 'Forrester: 55% dos executivos se arrependem de ter demitido por causa da IA',
    summary:
      'Relatório "Future of Work" estima que 55% dos empregadores se arrependeram de cortes ligados à IA; ' +
      '29% já recontrataram para funções que haviam eliminado. Demissões baseadas em promessas, não em desempenho.',
    tag: 'boomerang',
    source: { outlet: 'Harvard Business Review', url: 'https://hbr.org/2026/01/companies-are-laying-off-workers-because-of-ais-potential-not-its-performance' },
  },
  {
    date: '2025-06-01',
    title: 'McDonald’s desliga IA de pedidos e traz humanos de volta após falhas virais',
    summary:
      'Depois de vídeos expondo erros graves nos drive-thrus, o McDonald’s encerrou o teste de atendimento ' +
      'automatizado e recolocou atendentes humanos nas filas.',
    tag: 'boomerang',
    source: { outlet: 'Tech.co', url: 'https://tech.co/news/companies-replace-workers-with-ai' },
  },
  {
    date: '2025-05-08',
    title: 'Klarna volta a contratar humanos após gabar-se de ter substituído 700 por IA',
    summary:
      'A fintech que anunciou ter trocado 700 atendentes por IA passou a recontratar pessoas em 2025, ' +
      'admitindo perda de qualidade no atendimento.',
    tag: 'boomerang',
    source: { outlet: 'Tech.co', url: 'https://tech.co/news/companies-replace-workers-with-ai' },
  },

  // ── IA washing ─────────────────────────────────────────────────────────────
  {
    date: '2025-01-14',
    title: 'SEC abre primeira ação por "IA washing" contra empresa de capital aberto',
    summary:
      'A Presto Automation foi acusada de exagerar as capacidades do seu "Presto Voice" para drive-thrus. ' +
      'Marca o primeiro caso de IA washing contra uma companhia listada.',
    tag: 'ai-washing',
    source: { outlet: 'Winston & Strawn', url: 'https://www.winston.com/en/blogs-and-podcasts/capital-markets-and-securities-law-watch/sec-targets-ai-washing-by-companies-investment-advisers-and-broker-dealers' },
  },
  {
    date: '2025-04-09',
    title: 'SEC e DOJ acusam fundador da Nate de fraude: "IA" era trabalho manual',
    summary:
      'O app Nate dizia processar compras com IA, mas dependia de trabalhadores humanos. ' +
      'Captou mais de US$ 42 milhões com a alegação falsa.',
    tag: 'ai-washing',
    source: { outlet: 'Darrow', url: 'https://www.darrow.ai/resources/ai-washing' },
  },
  {
    date: '2025-07-01',
    title: '53 ações coletivas relacionadas a IA só no 1º semestre de 2025',
    summary:
      'O "IA washing" virou o novo greenwashing: investidores processam empresas que exageraram ' +
      'capacidades de IA. Reguladores criaram unidade dedicada (CETU) na SEC.',
    tag: 'ai-washing',
    source: { outlet: 'Corporate Compliance Insights', url: 'https://www.corporatecomplianceinsights.com/rising-tide-ai-washing-cases-securities-litigation/' },
  },

  // ── Data centers barrados ───────────────────────────────────────────────────
  {
    date: '2026-04-01',
    title: 'Mais de 75 data centers (US$ 130 bi) barrados em 2026 nos EUA',
    summary:
      'Oposição bipartidária derruba projetos por medo de explosão nas contas de energia e água. ' +
      'Até maio/2026, ao menos 69 governos locais aprovaram bans; 4 deles permanentes.',
    tag: 'datacenter-ban',
    source: { outlet: "Tom's Hardware", url: 'https://www.tomshardware.com/tech-industry/artificial-intelligence/more-than-75-data-center-build-outs-worth-usd130-billion-have-been-successfully-blocked-in-the-first-four-months-of-2026-bipartisan-opposition-mounts-nationwide-over-fears-of-soaring-power-and-water-costs' },
  },
  {
    date: '2026-04-14',
    title: 'Moratórias a data centers se espalham por estados dos EUA',
    summary:
      'Nova York, Oklahoma, Virgínia e o Maine avançam projetos para pausar novos data centers, ' +
      'citando água, tarifas de energia e valor dos imóveis. Preços mensais de energia subiram até 267% (2020–2025) em algumas áreas.',
    tag: 'datacenter-ban',
    source: { outlet: 'MultiState', url: 'https://www.multistate.us/insider/2026/4/14/federal-ai-data-center-policy-meets-resistance-from-state-lawmakers' },
  },

  // ── Estrago ambiental ───────────────────────────────────────────────────────
  {
    date: '2026-06-03',
    title: 'ONU alerta: IA pode consumir tanta água quanto 1,3 bilhão de pessoas até 2030',
    summary:
      'Relatório da ONU projeta pegada hídrica "insondável" dos data centers — até 9,3 trilhões de litros/ano ' +
      'no pior cenário, em meio a regiões já sob estresse hídrico.',
    tag: 'environment',
    source: { outlet: 'TIME', url: 'https://time.com/article/2026/06/03/ai-global-water-resources-un-report/' },
  },
  {
    date: '2025-12-01',
    title: 'Data centers consumiram ~448 TWh em 2025 — mais que a Arábia Saudita',
    summary:
      'A eletricidade dos data centers já supera o consumo de países inteiros; a projeção é chegar a 945 TWh ' +
      'até 2030, puxada pela IA. Reativação de usinas fósseis e nucleares para alimentar a demanda.',
    tag: 'environment',
    source: { outlet: 'Earth.org', url: 'https://earth.org/9-3-trillion-liters-of-water-un-report-exposes-unfathomable-footprint-of-data-centers-as-ai-booms/' },
  },

  // ── A bolha / financiamento circular ────────────────────────────────────────
  {
    date: '2025-11-04',
    title: 'O "deal wheel" de trilhões em torno da Nvidia e da OpenAI',
    summary:
      'Nvidia investe na OpenAI, que compra nuvem da Oracle, que compra chips da Nvidia, que tem fatia na CoreWeave, ' +
      'que aluga GPUs à OpenAI. Analistas comparam ao "vendor financing" da bolha ponto-com.',
    tag: 'bubble',
    source: { outlet: 'The Register', url: 'https://www.theregister.com/special-features/2025/11/04/nvidia-openai-and-the-trillion-dollar-loop/353799' },
  },
  {
    date: '2025-11-12',
    title: 'OpenAI: perdas crescem ~8x em 2025; US$ 34 bi de gastos',
    summary:
      'Receita subiu para US$ 13 bi, mas custos chegaram a US$ 34 bi (prejuízo operacional ~US$ 21 bi). ' +
      'Empresa projeta perdas bilionárias até 2028 — financiamento circular ajuda a mascarar o rombo.',
    tag: 'bubble',
    source: { outlet: 'Fortune', url: 'https://fortune.com/2025/11/12/openai-cash-burn-rate-annual-losses-2028-profitable-2030-financial-documents/' },
  },

  // ── Trabalho precarizado ────────────────────────────────────────────────────
  {
    date: '2023-01-18',
    title: 'OpenAI usou trabalhadores no Quênia ganhando menos de US$ 2/h',
    summary:
      'Para "limpar" o ChatGPT, rotuladores quenianos da Sama leram conteúdo traumático por US$ 1,32–2/h, ' +
      'enquanto a OpenAI pagava US$ 12,50/h à terceirizada. Vários relataram trauma psicológico.',
    tag: 'labor',
    source: { outlet: 'TIME', url: 'https://time.com/6247678/openai-chatgpt-kenya-workers/' },
  },

  // ── A internet apodrecendo ──────────────────────────────────────────────────
  {
    date: '2025-12-29',
    title: '"AI slop" já passa de metade dos novos artigos em inglês da web',
    summary:
      'Relatório de 2025 aponta que conteúdo sintético de baixa qualidade responde por mais de 52% dos novos ' +
      'artigos em inglês; a Ahrefs achou conteúdo gerado por IA em 74,2% das novas páginas. "Slop" virou a palavra do ano da Merriam-Webster.',
    tag: 'internet',
    source: { outlet: 'FinancialContent', url: 'https://www.financialcontent.com/article/tokenring-2025-12-29-the-great-digital-decay-new-2025-report-warns-ai-slop-now-comprises-over-half-of-the-internet' },
  },
  {
    date: '2025-09-01',
    title: 'Até Sam Altman admite: a "dead internet" parece real',
    summary:
      'O CEO da OpenAI reconheceu o volume de contas operadas por LLMs nas redes. O tráfego de bots já superou ' +
      'o humano (51% x 49%); mais de 1.000 sites de "notícias" rodam quase só com IA.',
    tag: 'internet',
    source: { outlet: 'TIME', url: 'https://time.com/7316046/sam-altman-dead-internet-theory/' },
  },
  {
    date: '2025-11-01',
    title: 'Tráfego do Google para publishers caiu 33% em um ano',
    summary:
      'Com respostas geradas por IA, o tráfego de busca para sites despencou (−38% nos EUA). A web que financiava ' +
      'jornalismo e criadores está sendo drenada — enquanto a IA se alimenta justamente desse conteúdo humano.',
    tag: 'internet',
    source: { outlet: 'Live Science', url: 'https://www.livescience.com/technology/artificial-intelligence/it-wont-be-so-much-a-ghost-town-as-a-zombie-apocalypse-how-ai-might-forever-change-how-we-use-the-internet' },
  },
  {
    date: '2024-07-24',
    title: 'Nature: treinar IA com dados de IA leva ao "colapso de modelo"',
    summary:
      'Estudo de Shumailov et al. mostra que, ao aprender com a própria saída sintética que polui a web, ' +
      'os modelos perdem diversidade e degeneram — um ciclo de "endogamia" que ameaça as próximas gerações de IA.',
    tag: 'internet',
    source: { outlet: 'Nature (via KR Institute)', url: 'https://www.krinstitute.org/publications/ai-slop-iii-society-and-model-collapse' },
  },

  // ── Dano à ciência ──────────────────────────────────────────────────────────
  {
    date: '2025-12-01',
    title: 'Literatura científica é inundada por papers fraudulentos em escala industrial',
    summary:
      'Estima-se centenas de milhares de publicações falsas por ano, aceleradas pela IA generativa. ' +
      'Cerca de 1 em 50 papers tem padrões de "paper mill" — fábricas que vendem autoria de artigos forjados.',
    tag: 'science',
    source: { outlet: 'Chemistry World', url: 'https://www.chemistryworld.com/features/ai-tools-tackle-paper-mill-fraud-overwhelming-peer-review/4022253.article' },
  },
  {
    date: '2025-12-01',
    title: 'Ao menos 53 papers do NeurIPS 2025 tinham citações inventadas por IA',
    summary:
      'Referências alucinadas por LLMs passaram pela revisão por pares de uma das maiores conferências de IA. ' +
      'O "Problematic Paper Screener" já detectou +7.500 "tortured phrases" na literatura.',
    tag: 'science',
    source: { outlet: 'arXiv', url: 'https://arxiv.org/pdf/2602.05930' },
  },

  // ── Segurança e vazamentos ──────────────────────────────────────────────────
  {
    date: '2026-06-08',
    title: 'Falha na IA de suporte do Instagram permitiu sequestrar 20.225 contas',
    summary:
      'A ferramenta de recuperação de conta por IA da Meta (“High Touch Support”) não verificava se o e-mail ' +
      'informado pertencia à conta: bastava pedir ao bot um link de redefinição de senha para um e-mail alheio. ' +
      'Sem MFA, a conta era tomada. Exploração ativa de 17/abr a 31/mai antes de a Meta desativar o sistema.',
    tag: 'security-leak',
    source: { outlet: 'Help Net Security', url: 'https://www.helpnetsecurity.com/2026/06/08/instagram-ai-support-vulnerability-account-takeovers/' },
  },
  // TODO: adicionar mais casos de vazamento/segurança ligados a IA (ex.: prompts
  // vazados, código inseguro gerado por IA) sempre com fonte reputada.
];

export default news;
