// =============================================================================
// Devs Against the Machine — Catálogo de alternativas às big techs
// -----------------------------------------------------------------------------
// Lista 100% ESTÁTICA (sem backend). A página de Alternativas filtra/autocompleta
// no FRONTEND a partir destes dados (ver docs/CONTENT.md §7 e docs/SPEC.md §5.1).
//
// Critérios de preferência (nesta ordem):
//   1. Soberana  — sediada fora do eixo das big techs dos EUA (UE, Brasil, etc.)
//   2. Self-host — você roda na sua máquina/servidor (controle total dos dados)
//   3. FOSS      — software livre / código aberto
//   4. Comercial — empresa privada, mas independente das big techs
//
// ⚠️ VERIFICAR antes de publicar: nomes, URLs, jurisdição e status de cada item
//    mudam com o tempo. Cada entrada deve ser checada contra a fonte oficial.
//
// Para o autocomplete: a busca casa contra `category`, `bigTech` (produtos) e
// `keywords` (nomes de empresa + termos), além do nome de cada alternativa.
// =============================================================================

export type AltType = 'Soberana' | 'Self-host' | 'FOSS' | 'Comercial';

export interface Alternative {
  name: string;
  country: string;   // país / jurisdição
  type: AltType[];
  url: string;
  note: string;
}

export interface AltCategory {
  id: string;
  category: string;        // ex.: "Mensageria"
  bigTech: string[];       // produtos que se quer substituir
  keywords: string[];      // empresas + termos extras p/ o autocomplete
  alternatives: Alternative[];
  /** Preenchido quando NÃO há alternativa madura: convite para construir a sua. */
  createYourOwn?: { reason: string };
}

// Mensagem padrão de convite (usada quando createYourOwn está presente).
export const CREATE_YOUR_OWN_CTA =
  'Não há (ainda) uma boa alternativa soberana/livre. Esta é uma oportunidade: ' +
  'construa a sua. A infraestrutura e a demanda existem — veja "Como Resistir".';

export const alternatives: AltCategory[] = [
  // ───────────────────────── Comunicação ─────────────────────────
  {
    id: 'mensageria',
    category: 'Mensageria',
    bigTech: ['WhatsApp', 'Facebook Messenger', 'Telegram', 'iMessage', 'Google Messages'],
    keywords: ['Meta', 'Apple', 'Google', 'chat', 'mensagem', 'cripto', 'e2e'],
    alternatives: [
      { name: 'Signal', country: 'EUA (sem fins lucrativos)', type: ['FOSS'], url: 'https://signal.org', note: 'Cripto E2E, padrão-ouro de privacidade.' },
      { name: 'Threema', country: 'Suíça', type: ['Soberana', 'Comercial'], url: 'https://threema.ch', note: 'Pago, sem número de telefone.' },
      { name: 'Wire', country: 'Suíça/Alemanha', type: ['Soberana', 'FOSS'], url: 'https://wire.com', note: 'E2E, usado por governos.' },
      { name: 'Element / Matrix', country: 'Reino Unido (protocolo aberto)', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://element.io', note: 'Federado; França roda deployment próprio.' },
      { name: 'SimpleX Chat', country: 'Reino Unido', type: ['FOSS', 'Self-host'], url: 'https://simplex.chat', note: 'Sem identificadores de usuário.' },
      { name: 'Delta Chat', country: 'Alemanha', type: ['FOSS'], url: 'https://delta.chat', note: 'Usa e-mail como transporte.' },
      { name: 'Session', country: 'Austrália', type: ['FOSS'], url: 'https://getsession.org', note: 'Onion routing, sem telefone.' },
      { name: 'Jami', country: 'Canadá (GNU)', type: ['FOSS', 'Self-host'], url: 'https://jami.net', note: 'P2P, sem servidor central.' },
      { name: 'Briar', country: 'Internacional', type: ['FOSS'], url: 'https://briarproject.org', note: 'P2P via Tor, funciona offline.' },
    ],
  },
  {
    id: 'chat-equipe',
    category: 'Chat de equipe',
    bigTech: ['Slack', 'Microsoft Teams', 'Discord'],
    keywords: ['Salesforce', 'Microsoft', 'colaboração', 'trabalho'],
    alternatives: [
      { name: 'Mattermost', country: 'EUA', type: ['FOSS', 'Self-host'], url: 'https://mattermost.com', note: 'Clone de Slack self-host; usado por NASA e DoD.' },
      { name: 'Rocket.Chat', country: 'EUA/Brasil', type: ['FOSS', 'Self-host'], url: 'https://rocket.chat', note: 'Origem brasileira; foco em governo.' },
      { name: 'Zulip', country: 'EUA', type: ['FOSS', 'Self-host'], url: 'https://zulip.com', note: 'Conversas em tópicos (threading).' },
      { name: 'Element / Matrix', country: 'Reino Unido', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://element.io', note: 'Federado e soberano.' },
      { name: 'Revolt', country: 'Reino Unido', type: ['FOSS', 'Self-host'], url: 'https://revolt.chat', note: 'Alternativa ao Discord.' },
    ],
  },
  {
    id: 'videoconferencia',
    category: 'Videoconferência',
    bigTech: ['Zoom', 'Google Meet', 'Microsoft Teams', 'Skype'],
    keywords: ['Google', 'Microsoft', 'chamada', 'reunião', 'vídeo'],
    alternatives: [
      { name: 'Jitsi Meet', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://meet.jit.si', note: 'Sem conta; self-host fácil.' },
      { name: 'BigBlueButton', country: 'Canadá', type: ['FOSS', 'Self-host'], url: 'https://bigbluebutton.org', note: 'Focado em ensino.' },
      { name: 'Nextcloud Talk', country: 'Alemanha', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://nextcloud.com/talk/', note: 'Parte da suíte Nextcloud.' },
      { name: 'Galène', country: 'França', type: ['FOSS', 'Self-host'], url: 'https://galene.org', note: 'Leve, baixo consumo.' },
      { name: 'Wire', country: 'Suíça/Alemanha', type: ['Soberana', 'FOSS'], url: 'https://wire.com', note: 'Chamadas E2E.' },
    ],
  },
  {
    id: 'email',
    category: 'E-mail',
    bigTech: ['Gmail', 'Outlook', 'Yahoo Mail', 'iCloud Mail'],
    keywords: ['Google', 'Microsoft', 'Apple', 'correio', 'caixa de entrada'],
    alternatives: [
      { name: 'Proton Mail', country: 'Suíça', type: ['Soberana', 'Comercial'], url: 'https://proton.me/mail', note: 'E2E, jurisdição suíça.' },
      { name: 'Tuta (Tutanota)', country: 'Alemanha', type: ['Soberana', 'FOSS'], url: 'https://tuta.com', note: 'Criptografia integral.' },
      { name: 'Mailbox.org', country: 'Alemanha', type: ['Soberana', 'Comercial'], url: 'https://mailbox.org', note: 'Foco em privacidade e padrões abertos.' },
      { name: 'Posteo', country: 'Alemanha', type: ['Soberana', 'Comercial'], url: 'https://posteo.de', note: 'Anônimo, energia verde.' },
      { name: 'Infomaniak Mail', country: 'Suíça', type: ['Soberana', 'Comercial'], url: 'https://www.infomaniak.com', note: 'Data centers próprios na Suíça.' },
      { name: 'Mailfence', country: 'Bélgica', type: ['Soberana', 'Comercial'], url: 'https://mailfence.com', note: 'OpenPGP integrado.' },
      { name: 'Disroot', country: 'Holanda', type: ['FOSS', 'Soberana'], url: 'https://disroot.org', note: 'Coletivo sem fins lucrativos.' },
    ],
  },

  // ───────────────────────── Busca & navegação ─────────────────────────
  {
    id: 'busca',
    category: 'Busca na web',
    bigTech: ['Google Search', 'Bing'],
    keywords: ['Google', 'Microsoft', 'buscador', 'pesquisa', 'search'],
    alternatives: [
      { name: 'Qwant', country: 'França', type: ['Soberana'], url: 'https://www.qwant.com', note: 'Índice europeu próprio (Staan).' },
      { name: 'Ecosia', country: 'Alemanha', type: ['Soberana'], url: 'https://www.ecosia.org', note: 'Lucros plantam árvores.' },
      { name: 'Startpage', country: 'Holanda', type: ['Soberana'], url: 'https://www.startpage.com', note: 'Resultados do Google sem rastreio.' },
      { name: 'Mojeek', country: 'Reino Unido', type: ['Soberana'], url: 'https://www.mojeek.com', note: 'Índice 100% próprio.' },
      { name: 'Brave Search', country: 'EUA', type: ['Comercial'], url: 'https://search.brave.com', note: 'Índice independente.' },
      { name: 'SearXNG', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://searxng.org', note: 'Metabusca self-host.' },
      { name: 'Swisscows', country: 'Suíça', type: ['Soberana'], url: 'https://swisscows.com', note: 'Foco em privacidade familiar.' },
      { name: 'Kagi', country: 'EUA', type: ['Comercial'], url: 'https://kagi.com', note: 'Pago, sem anúncios.' },
    ],
  },
  {
    id: 'navegador',
    category: 'Navegador',
    bigTech: ['Google Chrome', 'Microsoft Edge', 'Safari'],
    keywords: ['Google', 'Microsoft', 'Apple', 'browser', 'chromium'],
    alternatives: [
      { name: 'Firefox', country: 'EUA (Mozilla)', type: ['FOSS'], url: 'https://www.mozilla.org/firefox/', note: 'Motor próprio (Gecko), não-Chromium.' },
      { name: 'LibreWolf', country: 'Internacional', type: ['FOSS'], url: 'https://librewolf.net', note: 'Firefox endurecido p/ privacidade.' },
      { name: 'Mullvad Browser', country: 'Suécia', type: ['FOSS', 'Soberana'], url: 'https://mullvad.net/browser', note: 'Anti-fingerprinting.' },
      { name: 'Vivaldi', country: 'Noruega', type: ['Soberana', 'Comercial'], url: 'https://vivaldi.com', note: 'Recursos avançados.' },
      { name: 'Brave', country: 'EUA', type: ['FOSS'], url: 'https://brave.com', note: 'Bloqueio de anúncios nativo.' },
      { name: 'Waterfox', country: 'Reino Unido', type: ['FOSS'], url: 'https://www.waterfox.net', note: 'Baseado no Firefox.' },
      { name: 'Ungoogled Chromium', country: 'Internacional', type: ['FOSS'], url: 'https://github.com/ungoogled-software/ungoogled-chromium', note: 'Chromium sem serviços Google.' },
    ],
  },
  {
    id: 'traducao',
    category: 'Tradução',
    bigTech: ['Google Translate'],
    keywords: ['Google', 'traduzir', 'idioma'],
    alternatives: [
      { name: 'DeepL', country: 'Alemanha', type: ['Soberana', 'Comercial'], url: 'https://www.deepl.com', note: 'Qualidade superior em muitos pares.' },
      { name: 'LibreTranslate', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://libretranslate.com', note: 'API de tradução self-host.' },
      { name: 'Mozhi', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://codeberg.org/aryak/mozhi', note: 'Front-end de privacidade p/ tradutores.' },
    ],
  },
  {
    id: 'mapas',
    category: 'Mapas e navegação',
    bigTech: ['Google Maps', 'Apple Maps', 'Waze'],
    keywords: ['Google', 'Apple', 'GPS', 'rotas', 'mapa'],
    alternatives: [
      { name: 'OpenStreetMap', country: 'Internacional', type: ['FOSS'], url: 'https://www.openstreetmap.org', note: 'Base de mapas colaborativa.' },
      { name: 'Organic Maps', country: 'Europa', type: ['FOSS'], url: 'https://organicmaps.app', note: 'Offline, sem rastreio.' },
      { name: 'OsmAnd', country: 'Holanda', type: ['FOSS'], url: 'https://osmand.net', note: 'Navegação rica baseada em OSM.' },
      { name: 'Magic Earth', country: 'Holanda', type: ['Soberana', 'Comercial'], url: 'https://www.magicearth.com', note: 'Navegação com trânsito.' },
    ],
  },

  // ───────────────────────── Nuvem & produtividade ─────────────────────────
  {
    id: 'cloud-iaas',
    category: 'Nuvem / Infraestrutura (IaaS)',
    bigTech: ['AWS', 'Microsoft Azure', 'Google Cloud (GCP)'],
    keywords: ['Amazon', 'Microsoft', 'Google', 'hospedagem', 'servidor', 'vps', 'cloud'],
    alternatives: [
      { name: 'Hetzner', country: 'Alemanha', type: ['Soberana', 'Comercial'], url: 'https://www.hetzner.com', note: 'Custo-benefício excelente.' },
      { name: 'OVHcloud', country: 'França', type: ['Soberana', 'Comercial'], url: 'https://www.ovhcloud.com', note: 'Maior provedor europeu.' },
      { name: 'Scaleway', country: 'França', type: ['Soberana', 'Comercial'], url: 'https://www.scaleway.com', note: 'Foco em soberania de dados.' },
      { name: 'IONOS', country: 'Alemanha', type: ['Soberana', 'Comercial'], url: 'https://www.ionos.com', note: 'Cloud + domínios.' },
      { name: 'Exoscale', country: 'Suíça', type: ['Soberana', 'Comercial'], url: 'https://www.exoscale.com', note: 'Data centers na UE.' },
      { name: 'UpCloud', country: 'Finlândia', type: ['Soberana', 'Comercial'], url: 'https://upcloud.com', note: 'Alto desempenho.' },
      { name: 'Magalu Cloud', country: 'Brasil', type: ['Soberana', 'Comercial'], url: 'https://magalu.cloud', note: 'Nuvem soberana brasileira.' },
      { name: 'Locaweb', country: 'Brasil', type: ['Soberana', 'Comercial'], url: 'https://www.locaweb.com.br', note: 'Hospedagem nacional.' },
      { name: 'Contabo', country: 'Alemanha', type: ['Soberana', 'Comercial'], url: 'https://contabo.com', note: 'VPS barato.' },
    ],
  },
  {
    id: 'cdn-dns',
    category: 'CDN / DNS',
    bigTech: ['Cloudflare', 'Amazon CloudFront', 'Akamai'],
    keywords: ['Cloudflare', 'Amazon', 'dns', 'cdn', 'proxy'],
    alternatives: [
      { name: 'Bunny.net', country: 'Eslovênia', type: ['Soberana', 'Comercial'], url: 'https://bunny.net', note: 'CDN europeu acessível.' },
      { name: 'Gcore', country: 'Luxemburgo', type: ['Soberana', 'Comercial'], url: 'https://gcore.com', note: 'CDN + edge.' },
      { name: 'deSEC', country: 'Alemanha', type: ['FOSS', 'Soberana'], url: 'https://desec.io', note: 'DNS gratuito sem fins lucrativos.' },
      { name: 'Quad9', country: 'Suíça', type: ['Soberana'], url: 'https://quad9.net', note: 'DNS com bloqueio de malware.' },
      { name: 'NextDNS', country: 'EUA/França', type: ['Comercial'], url: 'https://nextdns.io', note: 'DNS configurável.' },
    ],
  },
  {
    id: 'armazenamento',
    category: 'Armazenamento / Drive',
    bigTech: ['Google Drive', 'Dropbox', 'OneDrive', 'iCloud'],
    keywords: ['Google', 'Microsoft', 'Apple', 'arquivos', 'backup', 'sync'],
    alternatives: [
      { name: 'Nextcloud', country: 'Alemanha', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://nextcloud.com', note: 'Suíte completa self-host.' },
      { name: 'Proton Drive', country: 'Suíça', type: ['Soberana', 'Comercial'], url: 'https://proton.me/drive', note: 'E2E.' },
      { name: 'kDrive (Infomaniak)', country: 'Suíça', type: ['Soberana', 'Comercial'], url: 'https://www.infomaniak.com/kdrive', note: 'Dados na Suíça.' },
      { name: 'pCloud', country: 'Suíça', type: ['Soberana', 'Comercial'], url: 'https://www.pcloud.com', note: 'Opção de pagamento vitalício.' },
      { name: 'Filen', country: 'Alemanha', type: ['Soberana', 'Comercial'], url: 'https://filen.io', note: 'E2E por padrão.' },
      { name: 'Seafile', country: 'Alemanha/China', type: ['FOSS', 'Self-host'], url: 'https://www.seafile.com', note: 'Sync rápido self-host.' },
      { name: 'Tresorit', country: 'Suíça/Hungria', type: ['Soberana', 'Comercial'], url: 'https://tresorit.com', note: 'E2E corporativo.' },
    ],
  },
  {
    id: 'office',
    category: 'Escritório (documentos, planilhas)',
    bigTech: ['Microsoft Office 365', 'Google Workspace (Docs)'],
    keywords: ['Microsoft', 'Google', 'word', 'excel', 'powerpoint', 'docs', 'planilha'],
    alternatives: [
      { name: 'LibreOffice', country: 'Alemanha (TDF)', type: ['FOSS'], url: 'https://www.libreoffice.org', note: 'Suíte desktop completa.' },
      { name: 'OnlyOffice', country: 'Letônia', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://www.onlyoffice.com', note: 'Compatível com formatos MS.' },
      { name: 'Collabora Online', country: 'Reino Unido', type: ['FOSS', 'Self-host'], url: 'https://www.collaboraonline.com', note: 'LibreOffice no navegador.' },
      { name: 'CryptPad', country: 'França', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://cryptpad.org', note: 'Colaboração E2E.' },
      { name: 'Etherpad', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://etherpad.org', note: 'Editor colaborativo simples.' },
    ],
  },
  {
    id: 'notas',
    category: 'Notas / Wiki / Base de conhecimento',
    bigTech: ['Notion', 'Evernote', 'Google Keep', 'OneNote'],
    keywords: ['Notion', 'Google', 'Microsoft', 'anotações', 'wiki', 'conhecimento'],
    alternatives: [
      { name: 'Obsidian', country: 'Internacional', type: ['Comercial'], url: 'https://obsidian.md', note: 'Local-first, markdown.' },
      { name: 'Logseq', country: 'Internacional', type: ['FOSS'], url: 'https://logseq.com', note: 'Outliner local-first.' },
      { name: 'AppFlowy', country: 'Canadá', type: ['FOSS', 'Self-host'], url: 'https://appflowy.io', note: 'Clone open source do Notion.' },
      { name: 'Anytype', country: 'Internacional', type: ['Self-host'], url: 'https://anytype.io', note: 'Local-first, E2E.' },
      { name: 'Joplin', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://joplinapp.org', note: 'Notas E2E sincronizáveis.' },
      { name: 'Standard Notes', country: 'EUA', type: ['FOSS', 'Self-host'], url: 'https://standardnotes.com', note: 'E2E, foco em longevidade.' },
      { name: 'Outline', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://www.getoutline.com', note: 'Wiki de equipe.' },
      { name: 'Trilium / Notes', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://github.com/TriliumNext/Notes', note: 'Base hierárquica self-host.' },
      { name: 'SiYuan', country: 'China', type: ['FOSS', 'Self-host'], url: 'https://b3log.org/siyuan/en/', note: 'Local-first, blocos.' },
    ],
  },
  {
    id: 'gestao-projetos',
    category: 'Gestão de projetos / tarefas',
    bigTech: ['ClickUp', 'Jira', 'Asana', 'Trello', 'Monday.com'],
    keywords: ['ClickUp', 'Atlassian', 'Jira', 'kanban', 'tarefas', 'projeto', 'scrum'],
    alternatives: [
      { name: 'Plane', country: 'Índia', type: ['FOSS', 'Self-host'], url: 'https://plane.so', note: 'Alternativa moderna a Jira/Linear.' },
      { name: 'OpenProject', country: 'Alemanha', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://www.openproject.org', note: 'Gestão clássica + Gantt.' },
      { name: 'Taiga', country: 'Espanha', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://taiga.io', note: 'Ágil/Scrum/Kanban.' },
      { name: 'Vikunja', country: 'Alemanha', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://vikunja.io', note: 'Lista de tarefas self-host.' },
      { name: 'Focalboard', country: 'EUA', type: ['FOSS', 'Self-host'], url: 'https://www.focalboard.com', note: 'Quadro estilo Trello (Mattermost).' },
      { name: 'Wekan', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://wekan.github.io', note: 'Kanban simples.' },
      { name: 'Kanboard', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://kanboard.org', note: 'Leve e direto.' },
      { name: 'Leantime', country: 'EUA', type: ['FOSS', 'Self-host'], url: 'https://leantime.io', note: 'Foco em pequenas equipes.' },
      { name: 'Huly', country: 'Canadá', type: ['FOSS', 'Self-host'], url: 'https://huly.io', note: 'All-in-one (projetos + chat + docs).' },
    ],
  },
  {
    id: 'formularios',
    category: 'Formulários / Pesquisas',
    bigTech: ['Google Forms', 'Typeform', 'SurveyMonkey'],
    keywords: ['Google', 'formulário', 'enquete', 'survey'],
    alternatives: [
      { name: 'LimeSurvey', country: 'Alemanha', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://www.limesurvey.org', note: 'Pesquisas avançadas.' },
      { name: 'Framaforms', country: 'França', type: ['FOSS', 'Self-host'], url: 'https://framaforms.org', note: 'Baseado em Drupal/YesWiki.' },
      { name: 'Formbricks', country: 'Alemanha', type: ['FOSS', 'Self-host'], url: 'https://formbricks.com', note: 'Pesquisas e experiência.' },
      { name: 'Nextcloud Forms', country: 'Alemanha', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://apps.nextcloud.com/apps/forms', note: 'App da suíte Nextcloud.' },
    ],
  },
  {
    id: 'agendamento',
    category: 'Agendamento',
    bigTech: ['Calendly'],
    keywords: ['agenda', 'marcar reunião', 'booking'],
    alternatives: [
      { name: 'Cal.com', country: 'Alemanha/EUA', type: ['FOSS', 'Self-host'], url: 'https://cal.com', note: 'Open source, self-host.' },
      { name: 'Easy!Appointments', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://easyappointments.org', note: 'Agendamento simples.' },
    ],
  },

  // ───────────────────────── Redes sociais & mídia ─────────────────────────
  {
    id: 'rede-foto',
    category: 'Rede social de fotos',
    bigTech: ['Instagram'],
    keywords: ['Meta', 'fotos', 'feed', 'stories'],
    alternatives: [
      { name: 'Pixelfed', country: 'Canadá (fediverso)', type: ['FOSS', 'Self-host'], url: 'https://pixelfed.org', note: 'Compartilhamento de fotos federado.' },
      { name: 'Mastodon', country: 'Alemanha (fediverso)', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://joinmastodon.org', note: 'Posts com mídia, federado.' },
    ],
  },
  {
    id: 'microblog',
    category: 'Microblog (estilo Twitter/X)',
    bigTech: ['X (Twitter)', 'Threads'],
    keywords: ['X', 'Twitter', 'Meta', 'tweet', 'posts'],
    alternatives: [
      { name: 'Mastodon', country: 'Alemanha (fediverso)', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://joinmastodon.org', note: 'Federado, sem dono único.' },
      { name: 'Bluesky', country: 'EUA', type: ['FOSS'], url: 'https://bsky.app', note: 'Protocolo AT, aberto.' },
      { name: 'Nostr', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://nostr.com', note: 'Protocolo descentralizado por relays.' },
    ],
  },
  {
    id: 'rede-social',
    category: 'Rede social (estilo Facebook)',
    bigTech: ['Facebook'],
    keywords: ['Meta', 'grupos', 'perfil', 'amigos'],
    alternatives: [
      { name: 'Friendica', country: 'Internacional (fediverso)', type: ['FOSS', 'Self-host'], url: 'https://friendi.ca', note: 'Conecta com Mastodon, Diaspora etc.' },
      { name: 'Diaspora', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://diasporafoundation.org', note: 'Rede descentralizada por "pods".' },
      { name: 'Hubzilla', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://hubzilla.org', note: 'Identidade nômade.' },
    ],
  },
  {
    id: 'video',
    category: 'Vídeo (estilo YouTube)',
    bigTech: ['YouTube'],
    keywords: ['Google', 'vídeos', 'streaming', 'canal'],
    alternatives: [
      { name: 'PeerTube', country: 'França (fediverso)', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://joinpeertube.org', note: 'Vídeo federado P2P.' },
      { name: 'Nebula', country: 'EUA', type: ['Comercial'], url: 'https://nebula.tv', note: 'De criadores, sem anúncios.' },
    ],
  },
  {
    id: 'video-curto',
    category: 'Vídeo curto (estilo TikTok)',
    bigTech: ['TikTok', 'Instagram Reels', 'YouTube Shorts'],
    keywords: ['ByteDance', 'Meta', 'Google', 'reels', 'shorts'],
    alternatives: [
      { name: 'Loops', country: 'Internacional (fediverso)', type: ['FOSS'], url: 'https://loops.video', note: 'Vídeo curto federado (em desenvolvimento).' },
    ],
    createYourOwn: { reason: 'O espaço de vídeo curto soberano/livre é incipiente e dominado por algoritmos viciantes — há lugar para uma alternativa ética e descentralizada.' },
  },
  {
    id: 'streaming-musica',
    category: 'Streaming de música',
    bigTech: ['Spotify', 'Apple Music', 'YouTube Music', 'Amazon Music'],
    keywords: ['Spotify', 'Apple', 'Google', 'Amazon', 'música', 'playlist'],
    alternatives: [
      { name: 'Funkwhale', country: 'França (fediverso)', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://funkwhale.audio', note: 'Servidor de música federado.' },
      { name: 'Navidrome', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://www.navidrome.org', note: 'Servidor da sua coleção.' },
      { name: 'Qobuz', country: 'França', type: ['Soberana', 'Comercial'], url: 'https://www.qobuz.com', note: 'Alta fidelidade, paga melhor artistas.' },
      { name: 'Deezer', country: 'França', type: ['Soberana', 'Comercial'], url: 'https://www.deezer.com', note: 'Streaming francês.' },
    ],
  },
  {
    id: 'media-server',
    category: 'Servidor de mídia (estilo Netflix/Plex)',
    bigTech: ['Plex', 'Netflix (biblioteca própria)'],
    keywords: ['Plex', 'filmes', 'séries', 'biblioteca'],
    alternatives: [
      { name: 'Jellyfin', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://jellyfin.org', note: 'Servidor de mídia 100% livre.' },
      { name: 'Kodi', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://kodi.tv', note: 'Centro de mídia.' },
    ],
  },
  {
    id: 'fotos-app',
    category: 'Backup e galeria de fotos',
    bigTech: ['Google Photos', 'iCloud Photos', 'Amazon Photos'],
    keywords: ['Google', 'Apple', 'Amazon', 'galeria', 'backup fotos'],
    alternatives: [
      { name: 'Immich', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://immich.app', note: 'Clone self-host do Google Photos.' },
      { name: 'PhotoPrism', country: 'Alemanha', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://www.photoprism.app', note: 'IA local p/ organizar fotos.' },
      { name: 'Ente', country: 'Índia', type: ['FOSS', 'Comercial'], url: 'https://ente.io', note: 'E2E, hospedado ou self-host.' },
      { name: 'Nextcloud Memories', country: 'Alemanha', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://memories.gallery', note: 'App de fotos do Nextcloud.' },
    ],
  },

  // ───────────────────────── Dev, IA & negócios ─────────────────────────
  {
    id: 'ia',
    category: 'IA / chatbots (use IA LOCAL)',
    bigTech: ['ChatGPT (OpenAI)', 'Gemini (Google)', 'Copilot (Microsoft)', 'Claude na nuvem'],
    keywords: ['OpenAI', 'Google', 'Microsoft', 'Anthropic', 'llm', 'modelo', 'chatbot', 'ia local'],
    alternatives: [
      { name: 'Ollama', country: 'EUA', type: ['FOSS', 'Self-host'], url: 'https://ollama.com', note: 'Rode modelos abertos na sua máquina.' },
      { name: 'llama.cpp', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://github.com/ggml-org/llama.cpp', note: 'Inferência local eficiente.' },
      { name: 'LM Studio', country: 'EUA', type: ['Self-host'], url: 'https://lmstudio.ai', note: 'App desktop p/ modelos locais.' },
      { name: 'Jan', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://jan.ai', note: 'ChatGPT offline, open source.' },
      { name: 'GPT4All', country: 'EUA', type: ['FOSS', 'Self-host'], url: 'https://www.nomic.ai/gpt4all', note: 'Modelos locais fáceis.' },
      { name: 'LocalAI', country: 'Itália', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://localai.io', note: 'API compatível com OpenAI, local.' },
      { name: 'Open WebUI', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://openwebui.com', note: 'Interface self-host p/ LLMs.' },
      { name: 'Mistral / Le Chat', country: 'França', type: ['Soberana'], url: 'https://mistral.ai', note: 'Modelos abertos europeus.' },
      { name: 'Hugging Face', country: 'França/EUA', type: ['FOSS'], url: 'https://huggingface.co', note: 'Hub de modelos abertos.' },
      { name: 'Aleph Alpha', country: 'Alemanha', type: ['Soberana'], url: 'https://aleph-alpha.com', note: 'IA soberana europeia.' },
    ],
  },
  {
    id: 'codigo',
    category: 'Hospedagem de código',
    bigTech: ['GitHub', 'GitLab.com', 'Bitbucket'],
    keywords: ['Microsoft', 'GitHub', 'Atlassian', 'git', 'repositório', 'código'],
    alternatives: [
      { name: 'Codeberg', country: 'Alemanha', type: ['FOSS', 'Soberana'], url: 'https://codeberg.org', note: 'Sem fins lucrativos, roda Forgejo.' },
      { name: 'Forgejo', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://forgejo.org', note: 'Forja self-host (fork do Gitea).' },
      { name: 'Gitea', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://gitea.io', note: 'Leve e fácil de hospedar.' },
      { name: 'GitLab CE', country: 'EUA', type: ['FOSS', 'Self-host'], url: 'https://gitlab.com', note: 'DevOps completo self-host.' },
      { name: 'SourceHut', country: 'EUA', type: ['FOSS', 'Self-host'], url: 'https://sourcehut.org', note: 'Minimalista, sem JS.' },
    ],
  },
  {
    id: 'analytics',
    category: 'Analytics de site',
    bigTech: ['Google Analytics'],
    keywords: ['Google', 'métricas', 'estatísticas', 'tracking'],
    alternatives: [
      { name: 'Matomo', country: 'Nova Zelândia', type: ['FOSS', 'Self-host'], url: 'https://matomo.org', note: 'Analytics self-host, sem cookies.' },
      { name: 'Plausible', country: 'Estônia', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://plausible.io', note: 'Leve, privacy-first.' },
      { name: 'Umami', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://umami.is', note: 'Simples e self-host.' },
      { name: 'Pirsch', country: 'Alemanha', type: ['Soberana', 'Comercial'], url: 'https://pirsch.io', note: 'Sem cookies, alemão.' },
      { name: 'GoatCounter', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://www.goatcounter.com', note: 'Minimalista, open source.' },
    ],
  },
  {
    id: 'crm',
    category: 'CRM',
    bigTech: ['Salesforce', 'HubSpot'],
    keywords: ['Salesforce', 'HubSpot', 'vendas', 'clientes', 'crm'],
    alternatives: [
      { name: 'Twenty', country: 'França', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://twenty.com', note: 'CRM open source moderno.' },
      { name: 'EspoCRM', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://www.espocrm.com', note: 'CRM self-host completo.' },
      { name: 'SuiteCRM', country: 'Reino Unido', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://suitecrm.com', note: 'Alternativa robusta ao Salesforce.' },
      { name: 'Odoo', country: 'Bélgica', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://www.odoo.com', note: 'ERP/CRM modular europeu.' },
    ],
  },
  {
    id: 'ecommerce',
    category: 'E-commerce',
    bigTech: ['Shopify', 'Wix Stores', 'BigCommerce'],
    keywords: ['Shopify', 'loja', 'vender online', 'carrinho'],
    alternatives: [
      { name: 'WooCommerce', country: 'EUA (WordPress)', type: ['FOSS', 'Self-host'], url: 'https://woocommerce.com', note: 'Plugin de loja para WordPress.' },
      { name: 'PrestaShop', country: 'França', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://www.prestashop.com', note: 'Plataforma de loja francesa.' },
      { name: 'Sylius', country: 'Polônia', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://sylius.com', note: 'E-commerce headless (Symfony).' },
      { name: 'Medusa', country: 'Dinamarca', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://medusajs.com', note: 'Backend de e-commerce em Node.' },
      { name: 'Saleor', country: 'Polônia', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://saleor.io', note: 'GraphQL-first.' },
    ],
  },
  {
    id: 'email-mkt',
    category: 'E-mail marketing / Newsletter',
    bigTech: ['Mailchimp', 'Constant Contact'],
    keywords: ['Mailchimp', 'newsletter', 'campanha', 'lista de e-mail'],
    alternatives: [
      { name: 'Listmonk', country: 'Internacional', type: ['FOSS', 'Self-host'], url: 'https://listmonk.app', note: 'Newsletter self-host, alto volume.' },
      { name: 'phpList', country: 'Reino Unido', type: ['FOSS', 'Self-host'], url: 'https://www.phplist.org', note: 'Veterano open source.' },
      { name: 'Sendy', country: 'Internacional', type: ['Self-host', 'Comercial'], url: 'https://sendy.co', note: 'Self-host via Amazon SES.' },
    ],
  },
  {
    id: 'design',
    category: 'Design / Imagem',
    bigTech: ['Figma', 'Adobe Photoshop', 'Adobe Illustrator', 'Canva'],
    keywords: ['Adobe', 'Figma', 'Canva', 'design', 'edição de imagem', 'vetor'],
    alternatives: [
      { name: 'Penpot', country: 'Espanha', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://penpot.app', note: 'Alternativa ao Figma, open source.' },
      { name: 'GIMP', country: 'Internacional', type: ['FOSS'], url: 'https://www.gimp.org', note: 'Edição de imagem.' },
      { name: 'Krita', country: 'Internacional', type: ['FOSS'], url: 'https://krita.org', note: 'Pintura digital.' },
      { name: 'Inkscape', country: 'Internacional', type: ['FOSS'], url: 'https://inkscape.org', note: 'Vetores (estilo Illustrator).' },
      { name: 'Photopea', country: 'Rep. Tcheca', type: ['Comercial'], url: 'https://www.photopea.com', note: 'Editor estilo Photoshop no navegador.' },
    ],
  },
  {
    id: 'senhas',
    category: 'Gerenciador de senhas',
    bigTech: ['LastPass', 'Google Password Manager', '1Password'],
    keywords: ['Google', 'senhas', 'cofre', 'password'],
    alternatives: [
      { name: 'Bitwarden / Vaultwarden', country: 'EUA / Self-host', type: ['FOSS', 'Self-host'], url: 'https://bitwarden.com', note: 'Open source; Vaultwarden é o servidor self-host.' },
      { name: 'KeePassXC', country: 'Internacional', type: ['FOSS'], url: 'https://keepassxc.org', note: 'Cofre local, sem nuvem.' },
      { name: 'Proton Pass', country: 'Suíça', type: ['Soberana', 'FOSS'], url: 'https://proton.me/pass', note: 'E2E, jurisdição suíça.' },
      { name: 'Psono', country: 'Alemanha', type: ['FOSS', 'Self-host', 'Soberana'], url: 'https://psono.com', note: 'Cofre de equipe self-host.' },
    ],
  },
  {
    id: 'vpn',
    category: 'VPN',
    bigTech: ['(VPNs de big tech / gratuitas que vendem dados)'],
    keywords: ['vpn', 'privacidade', 'túnel', 'ip'],
    alternatives: [
      { name: 'Mullvad VPN', country: 'Suécia', type: ['Soberana', 'FOSS'], url: 'https://mullvad.net', note: 'Anônimo, sem conta de e-mail.' },
      { name: 'Proton VPN', country: 'Suíça', type: ['Soberana', 'FOSS'], url: 'https://protonvpn.com', note: 'Plano gratuito sem logs.' },
      { name: 'IVPN', country: 'Gibraltar', type: ['FOSS'], url: 'https://www.ivpn.net', note: 'Sem logs, auditado.' },
    ],
  },
  {
    id: 'so-mobile',
    category: 'Sistema mobile / Loja de apps',
    bigTech: ['Android (Google)', 'iOS (Apple)', 'Google Play', 'App Store'],
    keywords: ['Google', 'Apple', 'android', 'celular', 'app store', 'play store'],
    alternatives: [
      { name: 'GrapheneOS', country: 'Canadá', type: ['FOSS'], url: 'https://grapheneos.org', note: 'Android endurecido (Pixel).' },
      { name: 'CalyxOS', country: 'EUA', type: ['FOSS'], url: 'https://calyxos.org', note: 'Android com privacidade.' },
      { name: 'LineageOS', country: 'Internacional', type: ['FOSS'], url: 'https://lineageos.org', note: 'Android livre p/ muitos aparelhos.' },
      { name: '/e/OS (Murena)', country: 'França', type: ['FOSS', 'Soberana'], url: 'https://e.foundation', note: 'Android desgoogleado, soberano.' },
      { name: 'F-Droid', country: 'Internacional', type: ['FOSS'], url: 'https://f-droid.org', note: 'Loja de apps livres.' },
      { name: 'Aurora Store', country: 'Internacional', type: ['FOSS'], url: 'https://auroraoss.com', note: 'Acesso à Play Store sem conta Google.' },
    ],
  },
  {
    id: 'so-desktop',
    category: 'Sistema operacional desktop',
    bigTech: ['Windows', 'macOS'],
    keywords: ['Microsoft', 'Apple', 'windows', 'mac', 'sistema operacional', 'linux'],
    alternatives: [
      { name: 'Linux (geral)', country: 'Internacional', type: ['FOSS'], url: 'https://www.linux.org', note: 'Famílias: Debian, Fedora, Arch, etc.' },
      { name: 'Ubuntu', country: 'Reino Unido', type: ['FOSS', 'Soberana'], url: 'https://ubuntu.com', note: 'Amigável p/ iniciantes.' },
      { name: 'Fedora', country: 'EUA', type: ['FOSS'], url: 'https://fedoraproject.org', note: 'Atualizado e estável.' },
      { name: 'Linux Mint', country: 'Irlanda', type: ['FOSS', 'Soberana'], url: 'https://linuxmint.com', note: 'Transição fácil do Windows.' },
    ],
  },
];

export default alternatives;
