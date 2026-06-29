// =============================================================================
// Devs Against the Machine — A Comunidade
// -----------------------------------------------------------------------------
// Descrição da comunidade + vitrine de produtos desenvolvidos por ela.
// Usado na página "A Comunidade" e no bloco em destaque do Início
// (ver docs/CONTENT.md §10).
//
// ⚠️ Confirmar com o time o texto EXATO das bios do Instagram e ajustar `about`.
// =============================================================================

export const community = {
  name: 'Devs Against The Machine',
  short: 'DATM',
  // Bio curta (estilo Instagram, < 150 caracteres).
  bioShort:
    '⚙️ Devs inspirados no Anonymous criando alternativas às Big Techs. Soberania digital, código aberto e resistência à IA.',
  tagline: 'No fim, a máquina trabalha pra gente — não o contrário.',
  // Descrição oficial.
  about:
    'Comunidade de desenvolvedores inspirada no Anonymous que cria alternativas aos produtos das ' +
    'Big Techs para quebrar a hegemonia dessas empresas na TI. A comunidade ajuda seus membros, ' +
    'divulga os produtos desenvolvidos por ela, facilita integrações entre esses produtos e ' +
    'fomenta e impulsiona as aplicações com tudo o que estiver ao alcance.',
  // Braço de identidade visual e arte do movimento.
  art: {
    name: 'Paradoxical Patterns',
    bio: 'Identidade visual e arte do movimento Devs Against The Machine. Padrões paradoxais para tempos paradoxais.',
  },
  principles: [
    'Quebrar a hegemonia das Big Techs na TI.',
    'Colaboração: a comunidade ajuda e cresce em conjunto.',
    'Divulgar e impulsionar os produtos da comunidade.',
    'Facilitar integrações entre os produtos.',
    'Soberania, software livre e independência tecnológica.',
  ],
  // Versões i18n usadas nas páginas.
  aboutByLang: {
    pt: 'Comunidade de desenvolvedores inspirada no Anonymous que cria alternativas aos produtos das Big Techs para quebrar a hegemonia dessas empresas na TI. A comunidade ajuda seus membros, divulga os produtos desenvolvidos por ela, facilita integrações entre esses produtos e fomenta e impulsiona as aplicações com tudo o que estiver ao alcance.',
    en: 'A developer community inspired by Anonymous that builds alternatives to Big Tech products to break their hegemony in IT. The community helps its members, promotes the products it builds, makes those products integrate with each other, and fosters and boosts applications with everything within reach.',
    es: 'Comunidad de desarrolladores inspirada en Anonymous que crea alternativas a los productos de las Big Tech para romper su hegemonía en la TI. La comunidad ayuda a sus miembros, difunde los productos que desarrolla, facilita la integración entre ellos e impulsa las aplicaciones con todo lo que esté a su alcance.',
  } as Record<'pt' | 'en' | 'es', string>,
  principlesByLang: {
    pt: [
      'Quebrar a hegemonia das Big Techs na TI.',
      'Colaboração: a comunidade ajuda e cresce em conjunto.',
      'Divulgar e impulsionar os produtos da comunidade.',
      'Facilitar integrações entre os produtos.',
      'Soberania, software livre e independência tecnológica.',
    ],
    en: [
      'Break Big Tech hegemony in IT.',
      'Collaboration: the community helps each other and grows together.',
      'Promote and boost the community’s products.',
      'Make the products integrate with one another.',
      'Sovereignty, free software and technological independence.',
    ],
    es: [
      'Romper la hegemonía de las Big Tech en la TI.',
      'Colaboración: la comunidad se ayuda y crece en conjunto.',
      'Difundir e impulsar los productos de la comunidad.',
      'Facilitar la integración entre los productos.',
      'Soberanía, software libre e independencia tecnológica.',
    ],
  } as Record<'pt' | 'en' | 'es', string[]>,
  links: {
    site: 'https://devs-against-the-machine.github.io/',
    instagram: 'https://www.instagram.com/devs_against_the_machine/',
    art: 'https://www.instagram.com/paradoxicalpatterns/',
    github: 'https://github.com/devs-against-the-machine',
    email: 'paradoxicalpatterns@proton.me',
  },
};

export type ProductStatus = 'ativo' | 'em desenvolvimento' | 'ideia';

export interface CommunityProduct {
  name: string;
  description: string;
  url?: string;          // demo/site
  repo?: string;         // código
  status: ProductStatus;
  replaces?: string;     // que produto de big tech ele combate
  integrations?: string[];
}

export const products: CommunityProduct[] = [
  {
    name: 'Gerador de Posts para Instagram',
    description:
      'Ferramenta web para criar posts padronizados do projeto — paleta, fontes e templates prontos ' +
      'para denunciar demissões e o uso irresponsável de IA.',
    url: '../instagram-generator',
    repo: 'https://github.com/devs-against-the-machine',
    status: 'ativo',
    replaces: 'Ferramentas de design fechadas',
    integrations: ['Este site (dados de empresas/demissões compartilhados)'],
  },
  // TODO: adicionar novos produtos da comunidade conforme forem lançados.
];

export default community;
