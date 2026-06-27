// Quadro da Vergonha — empresas que demitiram atribuindo a corte a IA.
// Portado de instagram-generator/src/data/companies.js. Campo `source` obrigatório.

export interface Company {
  name: string;
  layoffs: number;
  layoffPercent?: number;
  reason: string;
  year: number;
  sector: string;
  aiProduct: string;
  source: string;
}

export const companies: Company[] = [
  // ── 2026 ──────────────────────────────────────────────────────────────────
  { name: 'ClickUp', layoffs: 290, layoffPercent: 22, reason: 'Demitiu 22% do time e deployou 3.000 agentes de IA no lugar', year: 2026, sector: 'Produtividade / SaaS', aiProduct: '3.000 agentes internos de IA', source: 'TechCrunch, mai/2026' },
  { name: 'Oracle', layoffs: 30000, layoffPercent: 18, reason: 'Agentes de IA assumiram 94% das tarefas de administração de banco de dados', year: 2026, sector: 'Tecnologia / Cloud', aiProduct: 'Oracle AI Agents', source: 'CNBC / The Next Web, mar/2026' },
  { name: 'Block (Square)', layoffs: 4000, layoffPercent: 40, reason: 'Maior redução de força de trabalho explicitamente atribuída a IA da história', year: 2026, sector: 'Fintech', aiProduct: 'Automação de fraude, atendimento e risco com IA', source: 'Darden / Josh Bersin, mar/2026' },
  { name: 'Amazon', layoffs: 16000, reason: 'Segunda onda de cortes corporativos atribuída a automação com IA', year: 2026, sector: 'E-commerce / Cloud', aiProduct: 'Amazon Q / Bedrock', source: 'NYT, jan/2026' },
  { name: 'Meta', layoffs: 8000, reason: 'Cortes na mesma semana que ClickUp — parte da onda de mai/2026', year: 2026, sector: 'Redes Sociais', aiProduct: 'LLaMA 4 / Meta AI', source: 'Reuters, mai/2026' },

  // ── 2024 ──────────────────────────────────────────────────────────────────
  { name: 'Klarna', layoffs: 700, reason: 'Substituiu atendimento ao cliente por chatbot de IA', year: 2024, sector: 'Fintech', aiProduct: 'Chatbot próprio', source: 'Reuters, 2024' },
  { name: 'Duolingo', layoffs: 600, reason: 'Substituiu criadores de conteúdo e tradutores por IA generativa', year: 2024, sector: 'Edtech', aiProduct: 'GPT-4 / modelos internos', source: 'TechCrunch, 2024' },
  { name: 'Salesforce', layoffs: 8000, reason: 'Demissões seguidas de anúncio de contratação de "agentes de IA"', year: 2024, sector: 'CRM / SaaS', aiProduct: 'Agentforce', source: 'Forbes, 2024' },
  { name: 'Intuit', layoffs: 1800, reason: 'Reestruturação para foco em IA generativa', year: 2024, sector: 'Fintech', aiProduct: 'Intuit Assist', source: 'Reuters, 2024' },
  { name: 'Cisco', layoffs: 4000, reason: 'Segunda rodada de cortes com pivot para IA e segurança', year: 2024, sector: 'Infraestrutura', aiProduct: 'Cisco AI Assistant', source: 'Reuters, 2024' },
  { name: 'Chegg', layoffs: 1600, reason: 'Modelo de negócio destruído pela concorrência do ChatGPT', year: 2024, sector: 'Edtech', aiProduct: 'N/A (afetado por terceiros)', source: 'WSJ, 2024' },

  // ── 2023 ──────────────────────────────────────────────────────────────────
  { name: 'IBM', layoffs: 8000, reason: 'CEO anunciou substituição de RH e back-office por IA', year: 2023, sector: 'Tecnologia', aiProduct: 'IBM Watsonx', source: 'Bloomberg, 2023' },
  { name: 'Google', layoffs: 12000, reason: 'Reestruturação para focar investimentos em IA', year: 2023, sector: 'Tecnologia', aiProduct: 'Gemini / Bard', source: 'Reuters, 2023' },
  { name: 'Meta', layoffs: 21000, reason: '"Ano da eficiência" com investimento maciço em IA generativa', year: 2023, sector: 'Redes Sociais', aiProduct: 'LLaMA / Meta AI', source: 'Meta Newsroom, 2023' },
  { name: 'Microsoft', layoffs: 10000, reason: 'Reestruturação + aposta bilionária no OpenAI / Copilot', year: 2023, sector: 'Tecnologia', aiProduct: 'Copilot / Azure OpenAI', source: 'Bloomberg, 2023' },
  { name: 'Dropbox', layoffs: 500, reason: 'CEO citou IA como razão direta dos cortes (16% da empresa)', year: 2023, sector: 'Armazenamento', aiProduct: 'Dash AI', source: 'The Verge, 2023' },
  { name: 'BT Group', layoffs: 55000, reason: 'Automação e IA substituindo atendimento e operações até 2030', year: 2023, sector: 'Telecom', aiProduct: 'Plataformas internas', source: 'BBC, 2023' },
  { name: 'IKEA', layoffs: 10000, reason: 'Atendentes substituídos pelo chatbot "Billie"', year: 2023, sector: 'Varejo', aiProduct: 'Chatbot Billie', source: 'Bloomberg, 2023' },
  { name: 'Buzzfeed', layoffs: 180, reason: 'Jornalistas substituídos por conteúdo gerado por IA', year: 2023, sector: 'Mídia', aiProduct: 'OpenAI / ChatGPT', source: 'WSJ, 2023' },
];

export const formatLayoffs = (n: number): string => {
  if (n >= 1000) return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k`;
  return String(n);
};

export const totalLayoffs = companies.reduce((sum, c) => sum + c.layoffs, 0);
