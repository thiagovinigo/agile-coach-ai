# Design: Portal Dinâmico de Agilidade, Glossário Vivo & Mapa Mestre de Temas

**Data:** 2026-12-03
**Projeto:** Agile Coach AI Portal (`index.html` — SPA estático em HTML/CSS/JS vanilla)
**Abordagem Escolhida:** Abordagem C (Híbrida) + Registro Automático & Mapa Mestre de Temas para Apresentações

---

## 1. Intenção e Porquê

O objetivo do **Agile Coach AI** é consolidar-se como o maior portal prático de referência — **principalmente nos temas de Agilidade** — quebrando o padrão de "paredes de texto puro" para entregar conhecimento voltado a **entender rápido, fixar na memória e executar passo a passo** no dia a dia com times e empresas.

Além disso, o portal cresceu para **59 seções** e centenas de tópicos distribuídos em vários arquivos JS. É essencial contar com uma **lista mestra unificada de todos os tópicos e temas existentes hoje** para planejar apresentações, workshops, aulas ou detalhamentos maiores sem precisar caçar conteúdo módulo por módulo.

---

## 2. Metas, Não-Metas e Anti-Metas

### Metas
1. **Decodificação instantânea de termos complicados de Agilidade (~100+ termos):** em qualquer página, termos técnicos ficam clicáveis (auto-destaque discreto) e qualquer trecho selecionado exibe a ação **"💡 Explicar"** — abrindo um painel lateral estruturado em **Entenda → Fixe → Execute Passo a Passo**.
2. **Busca Global (`Ctrl+K`) no cabeçalho:** encontra instantaneamente termos complicados, mini-laboratórios interativos e qualquer tópico/dinâmica das 59 seções do portal, levando direto ao ponto exato.
3. **Leitura & Execução Dinâmica (Zero Parede de Texto) nos 14 módulos de Agilidade:** barra universal acima do conteúdo oferecendo **Modo Passo a Passo** (navegação por etapas com checklist de progresso), **Flashcards de Fixação Rápida**, **Busca dentro da página** e **Mini-Labs práticos**.
4. **6 Mini-Laboratórios Interativos:** permitem experimentar os conceitos mais difíceis de Agilidade na prática (sliders, calculadoras e seletores guiados).
5. **Mapa Mestre de Todos os Temas & Montador de Apresentações:** inventário completo auto-atualizado dentro do portal + geração de roteiro/briefing em Markdown (copiável e baixável) + versão estática `MAPA_MESTRE_TEMAS.md` na raiz do repositório.

### Não-Metas
- Não reescrever manualmente o conteúdo textual de todos os 59 módulos ou migrar o portal para um framework com build step (React/Vite/Next).
- Não depender de chamadas pagas de LLM/API externa para o glossário ou flashcards (tudo funciona 100% offline/estático e instantâneo no navegador).
- Não alterar ou remover vídeos, anexos locais, quadros Miro, recortes PNG ou o Estúdio Memorex existentes.

### Anti-Metas (O que caracterizaria falha)
- Poluir textos com dezenas de links repetidos no mesmo parágrafo (o auto-destaque deve marcar apenas a 1ª ocorrência de cada termo por bloco e ignorar código/títulos/botões/SVGs).
- Quebrar HTML existente, listeners de clique, gráficos SVG ou players de vídeo quando o Modo Passo a Passo ou o auto-destaque estiverem ativos.
- Criar um catálogo manual de tópicos que fique desatualizado assim que novos módulos forem adicionados.

---

## 3. Restrições Técnicas do Projeto

- **Arquitetura atual:** SPA estático servido diretamente via `index.html` (sem bundler), com scripts globais carregados em ordem e cache-busting por query string (`?v=YYYYMMDDvN`).
- **Motor compartilhado:** 49 das 59 seções passam por `window.createStandardToolView(config)` em `shared_tool_view.js` e renderizam o conteúdo principal dentro de `.tool-doc-content`.
- **14 módulos prioritários de Agilidade:**
  - `oraculo-practitioner-view`, `oraculo-specialist-view`, `discovery-view`, `estimativas-view`, `tfs-view`, `agil-view`, `kanban-view`, `scrum-view`, `scrumban-view`, `po-view`, `metricas-view`, `elite-view`, `facilitador-dinamicas-view`, `tecnicas-facilitacao-view`.
- **Módulos não gerenciados por `createStandardToolView` (~10 seções):** `agents-view`, `fluxo-ia-view`, `live-sim-view`, `labs-view`, `n8n-templates-view`, `favorites-view` e os 4 decks em `<iframe>` (`flowgrammers-claude-view`, `flowgrammers-jev-view`, `flowgrammers-discovery-view`, `slides-3d-demo-view`).
- **Performance:** o auto-destaque de glossário deve rodar em < 15 ms por renderização de página usando uma única regex compilada sobre nós de texto (`TreeWalker`).

---

## 4. Abordagens Consideradas

| Abordagem | Resumo | Trade-off | Decisão |
|---|---|---|---|
| **A — Motor Universal** | Busca `Ctrl+K` + Glossário Vivo + Modo Passo a Passo automático sobre páginas atuais | Cobre rápido 100% das telas, mas sem mini-simuladores práticos | Base aproveitada |
| **B — Reescrita Artesanal + Enciclopédia** | Nova aba Enciclopédia + reescrever HTML de cada módulo manualmente | Muito extenso e não resolve termos difíceis inline em qualquer página aberta | Descartada |
| **C — Híbrida + Mapa Mestre** | Tudo da **A** + **6 Mini-Labs Interativos** + **Mapa Mestre Auto-Indexado & Montador de Apresentações** | Escopo modular um pouco maior que A, mas entrega fixação, prática passo a passo e inventário para apresentações | **Escolhida** |

---

## 5. Arquitetura da Solução (4 Pilares)

### Pilar 1 — Registro Automático & Mapa Mestre de Temas (`portal_master_index.js`)

1. **Coleta Automática em `shared_tool_view.js`:**
   - Expor `window.PORTAL_TOPICS_REGISTRY = window.PORTAL_TOPICS_REGISTRY || []` e um mapa `window.PORTAL_VIEW_CONTROLLERS = window.PORTAL_VIEW_CONTROLLERS || {}`.
   - Ao final de cada chamada `window.createStandardToolView(config)`, registrar:
     - O controlador `{ openItemById, config }` em `PORTAL_VIEW_CONTROLLERS[config.containerId]`.
     - Todos os itens de `normalizedData` (com `sectionId`, `sectionTitle`, `sectionIcon`, `pillar`, `category`, `itemId`, `title`, `description`, `hasVideo`, `hasInfographic`, `hasExternalLink`, `path`, `triggers`).
   - O `pillar` é inferido automaticamente a partir do grupo do menu lateral em `index.html` (`Base de Conhecimento`, `Apresentações`, `Ecossistema Kiro & IA`, `Agentes & Ferramentas`, `Portal Principal`) com flag booleana `isAgility` para os 14 módulos de Agilidade.
   - **Escopo de granularidade (decisão arquitetural):**
     - **49 módulos `createStandardToolView`:** indexados automaticamente em nível de item com deep-linking direto (`sectionId` + `openItemById`). Os **14 módulos de Agilidade** recebem prioridade de ranqueamento na Busca Global `Ctrl+K`.
     - **~10 módulos customizados** (`agents-view`, `fluxo-ia-view`, `live-sim-view`, `labs-view`, `n8n-templates-view` [1.508 templates], `favorites-view` e 4 decks `<iframe>`): registrados em **nível de seção** em `portal_master_index.js` (resumo detalhado + contagem + navegação para a view), sem modificar `agents.js`, `labs_doc.js` ou `n8n_templates_view.js` e evitando que 1.508 JSONs de n8n poluam a busca de Agilidade.
   - **Atenção ao boot assíncrono:** `kb_modern_views.js` inicializa suas views após o `fetch('contexto/scrumban_guia.html')`. Portanto, o Mapa Mestre e a Busca Global devem ler `window.PORTAL_TOPICS_REGISTRY` dinamicamente ao abrir/renderizar e escutar um evento customizado `portal:registry-updated` disparado sempre que uma view terminar seu registro.

2. **Navegação Direta para Qualquer Tópico (`window.navigateToPortalTopic(sectionId, itemId)`):**
   - Ativa o link correspondente no menu lateral (`[data-target="..."]`) para trocar de view e atualizar o título.
   - Em seguida chama `PORTAL_VIEW_CONTROLLERS[sectionId].openItemById(itemId)` se `itemId` for informado.

3. **Nova View `#mapa-mestre` (`mapa-mestre-view`) no grupo `Portal Principal`:**
   - **Cabeçalho com métricas reais:** total de seções, total de tópicos indexados, total de tópicos de Agilidade e contagem de itens selecionados para apresentação.
   - **Filtros:** abas rápidas por pilar (`🌟 Todos`, `⚡ Agilidade`, `🎤 Facilitação & Apresentações`, `🤖 IA & Agentes`), dropdown de módulo específico, filtro por recurso (`🎬 Com Vídeo`, `🧩 Com Canvas/Miro`) e campo de busca livre.
   - **Lista estruturada:** agrupada por módulo (expansível/recolhível), exibindo título, categoria, resumo detalhado, badges de recursos, botão **`↗ Abrir`** e checkbox **`+ Incluir na Pauta`**.
   - **Montador de Apresentação / Detalhamento (Painel / Modal):**
     - Lista os tópicos selecionados (com opção de reordenar ou limpar).
     - Campos: *Título da Apresentação/Treinamento*, *Público-alvo* (Time, Liderança/C-Level, Workshop Prático) e *Tempo total desejado*.
     - Gera instantaneamente um **Roteiro Estruturado em Markdown** contendo: objetivo, agenda com tempos sugeridos, detalhamento de cada tópico (resumo + fonte no portal + recursos disponíveis) e sugestões de dinâmicas/termos-chave.
     - Botões: **`📋 Copiar Roteiro (Markdown)`** e **`⬇️ Baixar Pauta (.md)`**.

4. **Exportação Estática para o Repositório (`tools/export_master_catalog.js`):**
   - Script Node que varre `index.html`, `kb_modern_views.js`, `contexto/scrumban_guia.html` e os arquivos `*-data.js` e gera/atualiza **`MAPA_MESTRE_TEMAS.md`** na raiz do projeto, para consulta offline ou uso direto como briefing de apresentações.
   - **Organização do `MAPA_MESTRE_TEMAS.md` (decisão arquitetural):** lista **100% item por item com detalhamento** todos os **14 módulos de Agilidade e Apresentações/Facilitação**; para catálogos gigantes não-ágeis (> 60 itens, como `n8n` [1.508], `Flowgrammers Skills` [401] e `ECC Skills` [246]), resume por módulo e categorias com contagens e destaques — mantendo o documento enxuto, legível e pronto para criar apresentações.

---

### Pilar 2 — Glossário Vivo de Agilidade (`agile_glossary_data.js` + `agile_glossary_engine.js`)

1. **Base Curada (`window.AGILE_GLOSSARY`, mínimo 100 termos):**
   - Categorias: `Scrum & Empirismo`, `Kanban & Fluxo`, `Métricas & Previsibilidade`, `Discovery & Produto`, `Escala & Estratégia`, `Facilitação & Pessoas`, `Engenharia Ágil & Qualidade`.
   - Estrutura de cada termo:
     ```js
     {
       id: 'lei-de-little',
       term: 'Lei de Little',
       aliases: ["Little's Law", 'WIP / Throughput'],
       category: 'Métricas & Previsibilidade',
       simple: 'Quanto mais coisas você começa ao mesmo tempo (WIP), mais tempo cada entrega demora para ficar pronta.',
       fixation: 'Analogia do pedágio: se 20 carros entram na fila e passam 2 por minuto, cada carro espera 10 minutos. Reduzir a fila (WIP) acelera tudo sem precisar correr.',
       steps: [
         'Conte quantos itens estão em andamento hoje (WIP atual).',
         'Meça quantos itens o time conclui por semana (Throughput médio).',
         'Divida WIP ÷ Throughput para descobrir seu Lead Time médio real.',
         'Defina um limite de WIP menor na etapa gargalo e monitore por 2 semanas.'
       ],
       pitfall: 'Tentar aumentar velocidade abrindo mais tarefas em paralelo — isso piora o Lead Time e gera retrabalho.',
       labId: 'little-law', // opcional
       related: [{ label: 'Guia Kanban · Lei de Little', sectionId: 'kanban-view' }]
     }
     ```

2. **Auto-Destaque Seguro no DOM (`window.decorateAgileTerms(rootEl)`):**
   - Executado automaticamente após a renderização de `.tool-doc-content` nos módulos de Agilidade (e opcionalmente ativável em qualquer página via toggle).
   - Usa `document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT)` pulando qualquer ancestral `CODE, PRE, A, BUTTON, H1, H2, H3, H4, SVG, SCRIPT, STYLE, INPUT, TEXTAREA, .ag-term, .mc-board-bar, .mxs-card`.
   - Compila uma única `RegExp` ordenada por comprimento decrescente dos termos/aliases com fronteiras de palavra compatíveis com acentos PT-BR.
   - Destaca no máximo a **1ª ocorrência de cada `term.id` por container** (evitando excesso visual), usando `<button type="button" class="ag-term" data-term-id="...">Termo</button>` com sublinhado pontilhado discreto e ícone `💡` no hover.

3. **Seleção de Texto Flutuante ("💡 Explicar"):**
   - Listener global `mouseup` dentro de `#content-area` (cobrindo todas as 55 views nativas do portal; os 4 decks em `<iframe>` mantêm acesso total à Busca Global `Ctrl+K` e ao botão `📖 Glossário` na barra superior, sem injeção intrusiva nos slides): se o usuário selecionar de 2 a 45 caracteres (sem ser dentro de input/botão), posiciona uma pílula flutuante discreta **`💡 Explicar "..."`** acima da seleção.
   - Ao clicar: se houver correspondência exata ou parcial forte em `AGILE_GLOSSARY`, abre o Drawer direto naquele termo; caso contrário, abre a Busca Global (`Ctrl+K`) já preenchida com o texto selecionado exibindo termos e tópicos relacionados.

4. **Drawer Lateral "Entenda → Fixe → Execute" (`window.openAgileTermDrawer(termId)`):**
   - Painel lateral direito (`max-width: 480px`, responsivo em mobile), fecha com `ESC`, clique no backdrop ou botão `✖`.
   - Exibe: Badge de categoria, título, **Em 1 Frase Simples**, **🧠 Para Fixar (Analogia / Macete)**, **🛠️ Passo a Passo de Execução** (checkboxes interativos salvos em `localStorage`), **🎛️ Testar no Mini-Lab** (quando `labId` existe), **⚠️ Erro Clássico** e botões de **Aprofundar no Portal** (`navigateToPortalTopic`) + **Ver Glossário Completo**.

---

### Pilar 3 — Busca Global Omnibox (`Ctrl+K`) no Cabeçalho (`index.html` + `agile_glossary_engine.js`)

- No `<header class="top-header">` de `index.html`, adicionar ao lado do título:
  - Barra/botão de busca global: **`🔍 Buscar termo complicado, tópico ou dinâmica... (Ctrl+K)`**
  - Botão rápido: **`📖 Glossário`** (abre modal/drawer pesquisável dos 100+ termos por categoria)
  - Botão rápido: **`📋 Mapa Mestre`** (navega para `#mapa-mestre`)
- **Modal Omnibox (`window.openGlobalSearch(initialQuery)`):**
  - Atalho global `Ctrl+K` (ou `Cmd+K` no Mac) e `ESC` para fechar; navegação por setas `↑/↓` + `Enter`.
  - Normaliza acentos (`NFD`) para buscas sem acento funcionarem (`metricas` encontra `Métricas`, `statik` encontra `STATIK`).
  - Agrupa resultados em 3 seções claras:
    1. **💡 Termos Complicados (Entenda → Fixe → Execute)** — máx. 6 resultados imediatos
    2. **🎛️ Mini-Laboratórios Interativos** — máx. 4 resultados
    3. **📚 Tópicos & Dinâmicas do Portal** — máx. 10 resultados com badge do módulo

---

### Pilar 4 — Barra de Estudo Dinâmico (Zero Parede de Texto) & 6 Mini-Labs (`agile_interactive_labs.js`)

1. **Barra de Estudo Dinâmico em `shared_tool_view.js`:**
   - Ativada automaticamente nos **14 módulos de Agilidade** sempre que um tópico não for vídeo-aula e tiver conteúdo em `.tool-doc-content`.
   - Renderiza uma barra compacta no topo do documento com 4 ações:
     - **`👣 Passo a Passo`** / **`📄 Visão Completa`**:
       - Analisa o conteúdo de `.tool-doc-content` (excluindo `.mxs-card` da paginação para nunca quebrar listeners do Infográfico/Memorex) e agrupa os elementos de conteúdo em blocos lógicos divididos por `.aggregated-part`, `.mc-frame`, `h2` ou `h3` (mínimo 2 blocos para ativar paginação).
       - **Coexistência limpa com `.mxs-card` (decisão arquitetural):** quando o Modo Passo a Passo está ativo, `.mxs-card` fica recolhido discretamente acima (com toggle rápido `🎨 Mostrar Infográfico`) para o usuário cair direto no **Passo 1** sem 400px bloqueando a tela; ao voltar para `📄 Visão Completa`, `.mxs-card` retorna ao seu estado original intacto (zero edição em `memorex_subtopics.js`).
       - No modo Passo a Passo, exibe **1 bloco por vez** em um card limpo com cabeçalho `Passo X de Y`, barra de progresso visual, controles **`◀ Passo Anterior`**, **`✅ Marcar como Aplicado/Entendido`** (salvo em `localStorage` por tópico) e **`Próximo Passo ▶`**, além de mini-índice clicável dos passos.
       - **Padrão inteligente:** ativa automaticamente o modo **Passo a Passo** em páginas longas de texto corrido (ex.: módulos oriundos de `scrumban_guia.html` ou `.md` com >= 3 seções e > 1.800 caracteres de texto), e mantém **Visão Completa** por padrão em canvases visuais curtos (ex.: quadros Miro do Oráculo), sempre permitindo alternar com 1 clique.
     - **`🧠 Fixar (Flashcards)`**:
       - Abre um **Modal Focado de Revisão Ativa** (evitando competir visualmente com a aba de Memorex dentro de `.mxs-card`) unificando cards existentes em `window.MEMOREX_SUBTOPICS` para aquele tópico (quando houver) + 3 a 6 flashcards gerados automaticamente dos subtópicos e termos do glossário presentes na página aberta (frente: *"O que é / Como aplicar?"* → clique revela resposta + passo prático + botão *"Dominado ✅"*).
     - **`🔎 Na página`**:
       - Campo inline que destaca ocorrências no conteúdo atual (no modo completo ou indicando em qual passo o termo aparece) e salta entre elas com contador `1/5`.
     - **`🎛️ Praticar (Lab)`**:
       - Abre o mini-laboratório contextual da seção (ex.: `Lei de Little` em Kanban/Métricas, `WSJF` em PO/Specialist, `Cynefin/Stacey` em Transf. Ágil/Scrum, `User Story` em Practitioner/TFS, `Seletor de Dinâmica` em Facilitação/Dinâmicas).

2. **6 Mini-Laboratórios Interativos (`agile_interactive_labs.js`):**
   - Cada lab renderiza em um modal limpo (`window.openAgileLab(labId)`) **ou** embutido dentro do Drawer do termo:
     1. **`little-law` — Simulador Lei de Little & WIP:** sliders de WIP (1–30) e Vazão semanal (1–15) → calcula Lead Time ao vivo, exibe barra visual de fila/congestionamento e plano de 3 passos para destravar.
     2. **`wsjf` — Calculadora WSJF (SAFe / Reinertsen):** 3–5 itens editáveis com sliders Fibonacci (1, 2, 3, 5, 8, 13, 20) para Valor de Negócio, Criticidade Temporal, Redução de Risco e Tamanho → ordena automaticamente a fila pelo maior WSJF.
     3. **`cynefin-stacey` — Bússola Cynefin & Matriz Stacey:** seleciona *Clareza do Problema (O quê)* e *Certeza da Solução (Como)* → aponta o domínio (Claro, Complicado, Complexo, Caótico), o framework indicado (Cascata, Kanban, Scrum, Experimentação) e o passo a passo inicial.
     4. **`cost-of-delay` — Classes de Serviço & Cost of Delay:** compara visualmente Expedite, Data Fixa, Standard e Intangível com regras de política explícita e alerta quando o Expedite excede 1 item.
     5. **`story-checker` — Validador de User Story (3C's + INVEST + BDD):** campos rápidos (Como / Quero / Para + Dado / Quando / Então) + checklist dos 6 critérios INVEST → gera nota de prontidão (0–100%) e texto formatado pronto para copiar no Jira/Azure DevOps.
     6. **`dynamic-picker` — Seletor de Dinâmica por Dor do Time:** seleciona sintoma (*Time calado*, *Retro repetitiva*, *Conflito/Falta de acordos*, *Backlog sem foco*, *Alinhamento de MVP*, *Baixa confiança*) → recomenda dinâmicas específicas com roteiro passo a passo e link direto para o módulo correspondente do portal.

---

## 6. Arquivos a Criar e Modificar

### Novos arquivos
- `agile_glossary_data.js` — Base curada de ~100+ termos ágeis (Entenda / Fixe / Execute / Erro Clássico / Lab / Links).
- `agile_interactive_labs.js` — Os 6 mini-laboratórios interativos + modal unificado de prática.
- `agile_glossary_engine.js` — Auto-highlight seguro no DOM, botão flutuante de seleção, Drawer Explicativo, Modal Glossário Completo, Omnibox Global `Ctrl+K` e Barra de Estudo Dinâmico (Passo a Passo + Flashcards + Busca na página).
- `portal_master_index.js` — Registro complementar + view `#mapa-mestre` + Montador de Apresentações/Pautas com exportação Markdown.
- `tools/export_master_catalog.js` — Gerador do arquivo estático `MAPA_MESTRE_TEMAS.md`.
- `MAPA_MESTRE_TEMAS.md` — Lista mestra exportada na raiz do projeto.

### Arquivos modificados
- `index.html` — Controles na `.top-header` (Busca `Ctrl+K`, Glossário, Mapa Mestre), item `📋 Mapa Mestre de Temas` na sidebar (`Portal Principal`), `<div id="mapa-mestre-view" class="view kb-view"></div>` e inclusão dos novos `<script>` com cache-busting atualizado.
- `shared_tool_view.js` — Registro automático em `window.PORTAL_TOPICS_REGISTRY` + `PORTAL_VIEW_CONTROLLERS` e hook pós-render chamando a Barra de Estudo Dinâmico e `decorateAgileTerms` nos 14 módulos de Agilidade.

---

## 7. Decisões Deixadas ao Implementador

- Detalhes de estilização CSS (sombras, espaçamentos, cores de badges por categoria e responsividade mobile), mantendo consistência com a paleta atual (`#0f172a`, `#0284c7`, `#7c3aed`, `#0d9488`, `#f8fafc`).
- Debounce de busca (~120 ms), limite de itens renderizados inicialmente no Mapa Mestre se ultrapassar 300 linhas para manter scroll fluido, e textos exatos de cada um dos ~100+ termos mantendo rigor técnico fiel ao Scrum Guide 2020, Kanban University, Lean Inception e SAFe.
