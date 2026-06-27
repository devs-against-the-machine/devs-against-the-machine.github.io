# CONTENT — Especificação de Conteúdo

Estrutura, copy de referência e dados de cada página. O texto aqui é **base em pt-BR**; en/es são
traduções (ver [I18N.md](./I18N.md)). Toda afirmação factual precisa de **fonte verificável** — campos
`source` nos dados, ou nota com link e data. Dados e fontes consolidados em [REFERENCES.md](./REFERENCES.md).

> ⚠️ **Verificação:** os números e exemplos abaixo são ponto de partida. Antes do deploy, **cada dado
> deve ser checado contra uma fonte primária** e marcado com data.

Relacionados: [SPEC.md](./SPEC.md) · [SEO.md](./SEO.md) · [I18N.md](./I18N.md) · [REFERENCES.md](./REFERENCES.md)

---

## 0. Tese central e tom de voz

**A tese que o site inteiro defende (e prova com fontes):**

> A IA foi vendida como progresso, mas o que sustenta esse "progresso" é:
> 1. **Mão de obra análoga à escravidão** em países muito pobres, treinando e moderando os modelos;
> 2. Uma **bolha especulativa** que pode arrastar a economia inteira na queda;
> 3. A **destruição da natureza** e o **esgotamento de recursos do computador pessoal** (energia, água, GPUs/RAM, minerais);
> 4. Tudo para, no fim, **substituir pessoas** — o que **reduz o poder de compra**, **aprofunda a
>    desigualdade** e **emburrece** quem terceiriza o próprio pensamento.
>
> Resultado: os supostos "prós" da IA são **suprimidos pelos contras** que vêm junto. **No fim, só sobram os contras.**

Cada página defende um pedaço dessa tese e remete às outras.

**Tom de voz:**
- Crítico, direto, embasado — **não conspiracionista**. Cada acusação vem com fonte.
- Acessível a não-técnicos, sem diluir o argumento técnico.
- Esperança ativa: além de denunciar, sempre aponta **o que fazer** (Alternativas, Como Resistir, Comunidade).

**Mapa de páginas:** Início · A Grande Mentira da IA · O Custo Oculto · O Desastre Anunciado ·
Quadro da Vergonha · Notícias · Alternativas · Como Resistir · A Comunidade.

---

## 1. Início (`/pt/`)

**Objetivo:** apresentar a tese e ser a porta de entrada para as demais páginas.

Seções:
1. **Hero** — título do projeto + frase-manifesto ("Eles levaram nossos empregos para que os
   acionistas levassem nosso futuro") + a tese em uma frase ("No fim, só sobram os contras") + dois CTAs:
   "Entenda a mentira" → *A Grande Mentira*; "Veja o custo oculto" → *O Custo Oculto*.
2. **A tese em quatro pontos** — escravidão moderna · bolha · natureza/recursos · substituição de pessoas
   (cards curtos, cada um com link para a página que aprofunda).
3. **A Comunidade (em destaque)** — bloco apresentando a *Devs Against The Machine* (ver §10) com CTA para
   conhecer, contribuir e usar os produtos da comunidade.
4. **Grade das frentes** — um card por página com uma frase-resumo.
5. **Números** — destaques do Quadro da Vergonha e das Notícias (ex.: total de demissões catalogadas) com link.
6. **CTA Instagram (destaque)** — `InstagramCTA`: seguir [@devs_against_the_machine](https://www.instagram.com/devs_against_the_machine/)
   para acompanhar as notícias e saber como agir.

---

## 2. A Grande Mentira da IA (`/pt/a-grande-mentira/`)

**Objetivo:** desmontar o hype mostrando as limitações técnicas e a bolha especulativa que ameaça a economia.

### 2.1 Limitações técnicas
- LLMs são **preditores estatísticos de texto**, não raciocínio nem compreensão.
- **Alucinações** estruturais: inventam fatos com confiança; não há "verdade" no modelo.
- **Sem entendimento causal** do mundo real; falham em tarefas longas, em consistência e diante de
  novidades fora da distribuição de treino.
- **Colapso de modelo** (*model collapse*): treinar IA com saída de IA degrada a qualidade — a web está
  sendo poluída por conteúdo sintético (ver *Notícias*).
- **Dependência de trabalho humano novo**: sem ele, o teto é o passado.
- Conclusão: IA é **ferramenta útil em nichos**, não a "inteligência geral" vendida no marketing.

### 2.2 A bolha especulativa (e o risco para a economia)
- Investimento de **centenas de bilhões** (data centers, GPUs) **sem receita proporcional**.
- A OpenAI teve receita de ~US$ 13 bi em 2025, mas custos de ~US$ 34 bi (**prejuízo operacional de ~US$ 21 bi**,
  cerca de **8x** maior que em 2024).
- **Financiamento circular**: o mesmo dinheiro gira entre poucas empresas, inflando a demanda aparente e
  mascarando perdas bilionárias.

> **Diagrama:** incluir [`/diagrams/ciclo-do-dinheiro.svg`](../public/diagrams/ciclo-do-dinheiro.svg) —
> Nvidia investe na OpenAI → OpenAI compra nuvem da Oracle → Oracle compra chips da Nvidia → Nvidia tem
> fatia na CoreWeave → CoreWeave aluga GPUs à OpenAI. Acordos da OpenAI podem passar de **US$ 1 trilhão**.

- Paralelos históricos: ponto-com e telecom. Quando a bolha estourar, o tombo respinga em **bolsas,
  fundos de pensão e empregos** muito além do setor de tecnologia.

### 2.3 Como as big techs alimentam a bolha
- Marketing de medo e FOMO ("fique para trás ou desapareça").
- *Benchmarks* selecionados e demonstrações encenadas — e **IA washing** (exagerar capacidades; ver *Notícias*).
- Subsídio de preços para travar a concorrência e capturar mercado.
- Lobby e captura regulatória; "aberto" só no nome.
- Demissões anunciadas como "eficiência de IA" para agradar acionistas (→ *Quadro da Vergonha*).

> Bloco `src/data/facts.ts` com números e fontes. CTA ao fim: → *O Custo Oculto* e CTA Instagram.

---

## 3. O Custo Oculto (`/pt/o-custo-oculto/`)

**Objetivo:** mostrar **quem e o que pagam a conta** que o marketing esconde — pessoas e planeta.

### 3.1 Mão de obra análoga à escravidão (o humano dentro da máquina)
- Rotuladores de dados e moderadores no **Sul Global** recebem **centavos por tarefa**, expostos a
  conteúdo traumático, sem direitos nem estabilidade.
- Caso emblemático: rotuladores no **Quênia** ganhavam **US$ 1,32 a US$ 2 por hora** para "limpar" o
  ChatGPT, enquanto a OpenAI pagava **US$ 12,50/h** à terceirizada. Muitos relataram trauma psicológico.
- A "mágica" da IA depende dessa **mão de obra invisível e precarizada** — análoga à escravidão moderna.

### 3.2 Dados roubados
- Obras, código, textos e imagens usados no treino **sem consentimento, crédito ou licença**.
- Processos judiciais em curso movidos por artistas, autores, jornais e desenvolvedores.

### 3.3 Destruição da natureza e dos recursos do computador pessoal
- **Energia**: data centers consumiram **~448 TWh** em 2025 (mais que a Arábia Saudita); projeção de
  **945 TWh até 2030**. Reativação de usinas fósseis e nucleares para alimentar a demanda.
- **Água**: refrigeração consumiu **~1 trilhão de litros** em 2025; a ONU projeta até **9,3 trilhões de
  litros/ano** até 2030 no pior cenário — em regiões muitas vezes sob estresse hídrico.
- **Recursos do PC**: a corrida por **GPUs, memória (RAM/HBM) e armazenamento** encarece e escasseia
  componentes para o consumidor comum — o computador pessoal fica mais caro e mais difícil de manter.
- **Hardware e lixo eletrônico**: mineração de minerais, ciclo curto de GPUs, *e-waste*.
- **Lavagem verde** (*greenwashing*): metas de carbono furadas pela expansão dos data centers.

### 3.4 Monopólio, vigilância e poder
- O modelo de negócio **extrai e monetiza comportamento**; impõe *lock-in* e formatos fechados.
- Lobby e captura regulatória; algoritmos que amplificam o engajamento tóxico.

> Estrutura de dado por item: `{ title, summary, details, sources: [{ label, url, date }] }`.
> Conecta com *O Desastre Anunciado* (consequência humana) e *Alternativas* (sair do ecossistema).

---

## 4. O Desastre Anunciado (`/pt/o-desastre-anunciado/`)

**Objetivo:** ligar os pontos — substituir pessoas por IA gera um **efeito dominó socioeconômico**.
É aqui que a tese "no fim, só sobram os contras" se fecha.

### 4.1 Substituição de pessoas
- A meta declarada de muitas empresas é **cortar pessoas**, não ampliar capacidade (→ *Quadro da Vergonha*).
- Sem plano de transição, o trabalhador vira **linha de custo** a ser eliminada.

### 4.2 Perda de poder de compra
- Menos empregos e salários pressionados significam **menos gente consumindo**.
- Paradoxo: as próprias empresas dependem de consumidores com renda — ao demitir em massa, **serram o galho**.

### 4.3 Desigualdade
- Ganhos de produtividade concentrados em **acionistas e donos de capital**; perdas socializadas entre os trabalhadores.
- Concentração de poder em **poucas empresas** que controlam a infraestrutura da IA.

### 4.4 Emburrecimento
- Terceirizar pensamento, escrita e decisão à IA **atrofia habilidades** (*deskilling*) e o senso crítico.
- Dependência cognitiva: gente que não sabe mais fazer sem a máquina — e a máquina erra (→ *A Grande Mentira*).

### 4.5 Os "prós" suprimidos pelos contras
- Quadro comparativo honesto: cada suposto benefício (rapidez, custo) é **anulado** pelo dano que vem
  junto (desemprego, desigualdade, dano ambiental, perda de qualidade).
- Já há sinais do tombo: **55% dos executivos se arrependeram** de demitir por IA e **29% já recontrataram**
  (Forrester, 2026); **73%** dos que cortaram por IA **não** saíram financeiramente à frente (ver *Notícias*).
- Fechamento + CTA: a saída é coletiva → *Alternativas*, *Como Resistir* e *A Comunidade* + seguir o Instagram.

---

## 5. Quadro da Vergonha (`/pt/quadro-da-vergonha/`)

**Objetivo:** registro público de demissões atribuídas a IA.

- **Reaproveitar** [`instagram-generator/src/data/companies.js`](../../instagram-generator/src/data/companies.js)
  → portar para `src/data/companies.ts`.
- Estrutura existente: `{ name, layoffs, layoffPercent?, reason, year, sector, aiProduct, source }`.

UI:
1. **Tabela/lista de empresas** ordenável por ano e número de demissões, com filtro por setor/ano.
2. **Destaques** (cards) das maiores ou mais recentes.
3. **CTA Instagram reforçado** (topo e fim): *"As novas demissões e denúncias saem primeiro no Instagram —
   siga [@devs_against_the_machine](https://www.instagram.com/devs_against_the_machine/) para acompanhar e saber como agir."*
4. **Contribuição:** como enviar um caso (issue/PR no GitHub) — sempre com fonte.

> Casos já catalogados no monorepo (ClickUp, Oracle, Block, Amazon, Meta, IBM, Klarna, Duolingo, etc.).
> O campo `source` é obrigatório.

---

## 6. Notícias (`/pt/noticias/`)

**Objetivo:** feed curado de notícias recentes que mostram o **lado negativo** da corrida da IA. Dados em
`src/data/news.ts`: `{ date, title, summary, tag, source: { outlet, url } }`.

**Eixos (tags) cobertos:**
- **Recontratação (boomerang)** — empresas que demitiram por IA e voltaram a contratar humanos
  (McDonald's, Klarna; Forrester: 55% se arrependeram).
- **IA washing** — fraude/exagero sobre capacidades de IA (casos Presto e Nate na SEC; 53 ações coletivas em 2025).
- **Estrago ambiental** — energia, água e carbono (relatório da ONU; ~448 TWh em 2025).
- **Data centers barrados** — cidades e estados vetando data centers (+75 projetos, US$ 130 bi, barrados em 2026).
- **Segurança e vazamentos** — falhas e dados expostos por causa da IA.
- **A bolha** — financiamento circular e perdas bilionárias.
- **Trabalho precarizado** — a mão de obra explorada por trás da máquina.
- **A internet apodrecendo** — *AI slop* (>52% dos novos artigos em inglês), *dead internet* e colapso de modelo.
- **Dano à ciência** — *paper mills*, papers e citações forjados por IA, revisão por pares em crise.

UI:
1. **Filtro por eixo (tag)** e ordenação por data (mais recentes primeiro).
2. **Lista de cards** com data, título, resumo, eixo e link para a fonte (`rel="noopener"`).
3. **CTA Instagram**: o feed completo e em tempo real sai no Instagram — seguir para acompanhar e saber como agir.
4. **Contribuição:** enviar notícia (issue/PR) sempre com fonte e data.

> Curadoria: priorizar fontes primárias/reputadas; toda notícia com `source`. Atualizar com frequência.

---

## 7. Alternativas (`/pt/alternativas/`)

**Objetivo:** para cada produto de big tech, oferecer saídas — priorizando **soluções soberanas, locais,
de outros países e open source** — e incentivar **construir a própria** quando não houver boa opção.
Dados em `src/data/alternatives.ts` (lista 100% estática).

### 7.0 Princípios (destaque no topo da página)
1. **Prefira soluções próprias e locais** — *self-hosting*, software que roda na sua máquina/servidor, fornecedores do seu país.
2. **Não existe boa alternativa? Crie a sua.** A *Devs Against The Machine* (ver §10) existe justamente para
   isso: construir, divulgar e integrar alternativas da comunidade.
3. **Use IA local no lugar dos grandes provedores** — rode modelos abertos na sua máquina (Ollama,
   llama.cpp, LM Studio, GPT4All, Jan, modelos do Hugging Face/Mistral) em vez de depender de OpenAI/Google/etc.

### 7.1 Busca com autocomplete (frontend, sem backend)
> Requisito: como há muitos produtos, a página tem um **campo de busca com autocomplete** que filtra
> **em tempo real, no navegador**, a partir da lista estática. **Sem backend** — ver [SPEC.md](./SPEC.md).

- Casa o termo contra: **nome do produto da big tech** (`bigTech`), **nome da empresa/termos** (`keywords`),
  **categoria** (`category`) e **nome de cada alternativa**. Busca *case/acento-insensível*.
- Sugestões aparecem conforme o usuário digita (ex.: "whats" → categoria Mensageria; "google" → todas as
  categorias com produtos do Google).
- Filtros adicionais (chips): por **país** e por **tipo** (Soberana / Self-host / FOSS / Comercial).
- Cada resultado mostra: produto da big tech, lista de alternativas com **país**, **tipo**, **nota** e link oficial.
- Acessibilidade: combobox com `aria-expanded`/`aria-activedescendant`, navegação por teclado; funciona
  também sem JavaScript (lista completa renderizada e filtrável por âncoras/categorias).

### 7.2 "Crie a sua" (quando não há alternativa)
- Categorias sem alternativa madura trazem a flag `createYourOwn` no dado e exibem um **convite destacado**
  para construir a solução, com link para *A Comunidade* e *Como Resistir*.
- Mensagem padrão em `CREATE_YOUR_OWN_CTA` (em `alternatives.ts`).

### 7.3 Cobertura (resumo — lista completa em `alternatives.ts`)
Mensageria, chat de equipe, videoconferência, e-mail, busca, navegador, tradução, mapas, nuvem/IaaS,
CDN/DNS, armazenamento, escritório, notas/wiki, gestão de projetos, formulários, agendamento, redes
sociais (foto/microblog/Facebook), vídeo (YouTube/curto), streaming de música, servidor de mídia, fotos,
**IA local**, hospedagem de código, analytics, CRM, e-commerce, e-mail marketing, design, senhas, VPN,
sistema mobile/loja de apps e sistema desktop.

---

## 8. Como Resistir (`/pt/como-resistir/`)

**Objetivo:** ação prática individual e coletiva. Blocos: mente · IA local · soluções próprias · dados · coletivo.

### 8.1 Mantenha a mente afiada
- Continue **praticando habilidades** (escrever, programar, raciocinar) sem delegar tudo à IA.
- Use IA como apoio, **não como substituto do pensamento** — verifique sempre as saídas (→ *O Desastre Anunciado §4.4*).
- Aprenda os fundamentos; não terceirize a competência.

### 8.2 Use IA, mas local e sem pagar aos gigantes
- Prefira **IA local / modelos abertos**: Ollama, llama.cpp, LM Studio, GPT4All, Jan, modelos do Hugging Face e Mistral.
- Rodar na sua máquina garante **privacidade** (seus prompts não viram dado de treino) e **independência** dos grandes provedores.
- Evite assinaturas que financiam o ecossistema que demite; quando usar serviços, minimize dados pessoais.

### 8.3 Busque ou crie soluções próprias e locais
- Prefira **self-hosting** e fornecedores do seu país (→ *Alternativas §7.0*).
- **Não há boa alternativa? Construa.** Junte-se à *Devs Against The Machine* (ver §10) para criar, divulgar e integrar.
- Apoie e contribua com projetos de software livre e cooperativas de tecnologia.

### 8.4 Proteja seus dados (e sabote a coleta não consentida)
- **Data poisoning / defesa de conteúdo** para criadores: **Glaze** e **Nightshade** (proteger arte contra
  treino não consentido), `robots.txt`/`ai.txt`, tags `noai`/`noimageai` e ofuscação de conteúdo público.
- Minimize rastros: uBlock Origin, navegador com privacidade, buscadores sem rastreio.
- Criptografia: mensageria E2E, e-mail criptografado, gerenciador de senhas.

> ⚖️ **Nota ética e legal:** enquadrar *data poisoning* como **defesa do próprio conteúdo** contra coleta
> não consentida, **não** como ataque a sistemas de terceiros. Sem instruções para invadir ou danificar serviços alheios.

### 8.5 Conscientize e organize
- Como conversar com colegas e familiares sem soar alarmista — leve dados e fontes.
- Apoie sindicatos, a regulação do uso de IA no trabalho e a transparência sobre automação.
- Compartilhe casos do *Quadro da Vergonha* e das *Notícias*; use o [gerador de posts](../../instagram-generator) do projeto.
- **Siga e divulgue o Instagram** (CTA destacado): é lá que saem as notícias e os guias de **como agir**.

### 8.6 Checklist do usuário (entregável da página)
Lista marcável (estática): trocar de buscador, instalar bloqueador, migrar de mensageiro, proteger obras
com Glaze/Nightshade, **rodar um modelo de IA local**, migrar para *self-host*, conhecer a comunidade e **seguir o Instagram**.

---

## 9. Elementos globais

- **Header**: logo + navegação + seletor de idioma.
- **Footer**: links para os dois Instagram e para o GitHub; frase-manifesto; descrição da comunidade; aviso de fontes.
- **CTA Instagram (`InstagramCTA.astro`)**: presente e **proeminente em todas as páginas**, com a dupla
  promessa — *acompanhar as notícias* + *saber como agir*. Ver [SEO.md §6](./SEO.md).
- **Cada página termina** com dois ou três links internos relevantes (interligando a tese) e o CTA social.

### Links oficiais (usar em header/footer/SEO/CTA)
- Site: <https://devs-against-the-machine.github.io/>
- Instagram do projeto: <https://www.instagram.com/devs_against_the_machine/>
- Instagram de arte (Paradoxical Patterns): <https://www.instagram.com/paradoxicalpatterns/>

---

## 10. A Comunidade — Devs Against The Machine (em destaque)

**Objetivo:** apresentar e impulsionar a comunidade. Aparece **em destaque no Início** e tem **página
própria** (`/pt/comunidade/`), além de um bloco no rodapé.

**Quem somos (copy base):**
> A **Devs Against The Machine** é uma comunidade de desenvolvedores **inspirada no Anonymous** que cria
> **alternativas aos produtos das Big Techs** para **quebrar a hegemonia** dessas empresas na TI. A comunidade:
> - **ajuda seus membros** e cresce pela colaboração;
> - **divulga os produtos** desenvolvidos pela comunidade;
> - **facilita integrações** entre esses produtos;
> - **fomenta e impulsiona** as aplicações com tudo o que estiver ao alcance.

Seções da página da comunidade:
1. **Manifesto** — propósito (quebrar a hegemonia das big techs) e princípios (colaboração, abertura, soberania).
2. **Produtos da comunidade** — vitrine de aplicações (começando pelo [gerador de posts](../../instagram-generator)),
   com link, descrição e status. Estrutura sugerida: `src/data/community.ts` → `{ name, description, url, repo, status, integrations }`.
3. **Integrações** — como os produtos conversam entre si (destacar o ecossistema).
4. **Como participar** — GitHub, Instagram, como propor/divulgar um produto, como contribuir.
5. **CTA** — seguir o Instagram, entrar na comunidade, criar a sua alternativa (liga com *Alternativas* e *Como Resistir*).

> Esta descrição também alimenta a **autoria/publisher** nos metadados (JSON-LD `Organization`) — ver [SEO.md](./SEO.md).
> ⚠️ Confirmar com o time o texto **exato** das bios do Instagram para usar como descrição oficial.
