// Novas Views Oficiais (Onda 3 — P1 & P2):
// 1. 📈 Product Growth, PLG & Analytics (growth-analytics-view)
// 2. 🧭 Liderança Ágil, Coaching (PACC) & Modern Agile (lideranca-pacc-view)
// 3. 🔄 Requisitos & Gestão Híbrida — RUP/PMBOK/ITIL/ROAM × Ágil (gestao-hibrida-view)
// 4. 🎓 Hub de Workshops Autorais & Inception (hub-workshops-view)
document.addEventListener('DOMContentLoaded', () => {
    if (typeof window.createStandardToolView !== 'function') return;

    // 1. PRODUCT GROWTH, PLG & ANALYTICS
    window.createStandardToolView({
        containerId: 'growth-analytics-view',
        kbColorKey: 'growth-analytics-view',
        enablePerItemInfographic: true,
        title: 'Product Growth, PLG & Product Analytics',
        badge: 'Novo Módulo P1 · Crescimento & Dados',
        icon: '📈',
        tagline: 'Feche o ciclo de Produto: Aquisição, Ativação (Aha Moment), Retenção, PLG, Funil AARRR, CRO e Testes A/B',
        description: 'O guia completo para unir Engenharia de Produto e Crescimento sustentável: <strong>Funil Pirata (AARRR)</strong>, <strong>Product-Led Growth (PLG)</strong>, <strong>North Star & Cohort Retention</strong>, <strong>Otimização de Conversão (CRO)</strong> e rigor estatístico em <strong>Testes A/B</strong>.',
        themeColor: '#db2777',
        themeGradient: 'linear-gradient(135deg, #831843 0%, #0f172a 58%, #4c0519 100%)',
        itemType: 'Growth & Analytics',
        pills: [
            { text: '📈 Funil AARRR & Growth Loops' },
            { text: '🚀 Product-Led Growth (PLG)' },
            { text: '🧪 Testes A/B & CRO' },
            { text: '📥 7 PDFs & Planilhas de Growth' }
        ],
        tabs: [
            { id: 'all', label: '🌟 Guia Completo (4)' },
            { id: '1. Growth & PLG', label: '🚀 Growth & PLG' },
            { id: '2. Analytics & A/B', label: '🧪 Analytics & A/B' },
            { id: 'cheatsheet', label: '🧭 Mapa Rápido AARRR' }
        ],
        data: {
            '1. Growth, Modelos & PLG': [
                {
                    id: 'growth-aarrr-loops',
                    title: 'Funil Pirata (AARRR) vs. Growth Loops & Retenção Primeiro',
                    icon: '📈',
                    description: 'Por que investir em aquisição antes de consertar retenção cria o "balde furado" — e como desenhar Growth Loops compostos.',
                    content: `# 📈 Funil Pirata (AARRR) vs. Growth Loops

Crescimento sustentável não é "queimar verba em anúncio" — é conectar **Aquisição, Ativação, Retenção, Receita e Recomendação (AARRR)** em loops retroalimentados.

## 1. A Ordem Certa de Ataque (Retenção → Ativação → Aquisição)
- **Retenção (Cohort D30/D90):** Se a curva de retenção cai a zero, aumentar tráfego só queima dinheiro mais rápido ("balde furado").
- **Ativação (Aha Moment):** O primeiro instante em que o usuário sente o valor real do produto sem precisar de manual (ex.: criar o 1º board e convidar 1 colega).
- **Growth Loops:** Ao contrário de funis lineares, num loop a saída de um usuário gera a entrada do próximo (ex.: compartilhamento de links, templates públicos, convites de equipe).`
                },
                {
                    id: 'growth-plg-aquisicao',
                    title: 'Product-Led Growth (PLG), Canais de Aquisição & Psicologia da Persuasão',
                    icon: '🚀',
                    description: 'Como usar o próprio produto como principal motor de aquisição, conversão self-service (Freemium / Free Trial) e expansão.',
                    content: `# 🚀 Product-Led Growth (PLG) na Prática

No modelo **PLG (Product-Led Growth)**, o usuário experimenta o valor **antes** de falar com vendas (ex.: Figma, Slack, Miro, Notion).

## Os 3 Pilares do PLG
1. **Time-to-Value (TTV) ultracurto:** eliminar fricção desnecessária no cadastro e entregar uma vitória rápida nos primeiros 3 minutos.
2. **Product-Qualified Leads (PQLs):** acionar o time comercial apenas quando o uso real dentro do produto sinaliza intenção de compra/escala.
3. **Expansão Orgânica:** times começam com 1 squad gratuita e expandem naturalmente para a empresa inteira.`
                }
            ],
            '2. Product Analytics, CRO & Testes A/B': [
                {
                    id: 'growth-analytics-metricas',
                    title: 'Product Analytics: North Star Metric, Input Metrics & Análise de Cohort',
                    icon: '📊',
                    description: 'Como sair de métricas de vaidade (cadastros totais) para métricas acionáveis de retenção, LTV/CAC e frequência de uso.',
                    content: `# 📊 Product Analytics & Análise de Cohort

## Métricas que Realmente Importam
- **Cohort Retention:** acompanha grupos de usuários que entraram na mesma semana ao longo do tempo — revela se a versão nova realmente retém melhor.
- **LTV ÷ CAC:** relação entre valor gerado no ciclo de vida do cliente e custo para adquiri-lo (saudável: **≥ 3x** com payback < 12 meses).
- **Stickiness (DAU / MAU):** frequência de hábito real de uso do produto.`
                },
                {
                    id: 'growth-cro-ab-testing',
                    title: 'CRO & Testes A/B: Hipótese, Tamanho de Amostra & Significância',
                    icon: '🧪',
                    description: 'Como rodar experimentos de conversão (CRO) com rigor científico sem cair no erro de encerrar o teste cedo demais ("peeking").',
                    content: `# 🧪 Otimização de Conversão (CRO) & Testes A/B

## Checklist para um Teste A/B Confiável
1. **Hipótese Falsificável:** *"Se trocarmos X por Y para o segmento Z, a conversão vai subir de A% para B% porque..."*
2. **Tamanho de Amostra Calculado Antes:** definir MDE (Minimum Detectable Effect), poder estatístico (80%) e confiança (95%).
3. **Proibido Peeking:** não pare o teste no Dia 2 só porque deu "verde" — rode pelo menos 1–2 ciclos semanais completos para diluir sazonalidade.`
                }
            ]
        },
        cheatsheetHtml: `<div style="padding:18px 24px 36px; background:#fff; border-radius:12px;"><h2 style="margin:0 0 12px;">🧭 Ordem de Prioridade em Growth</h2><pre class="tool-code-block"><code>1. Retenção (Cohort)  → A curva estabiliza (achata) acima de zero?
2. Ativação (TTV)     → O usuário atinge o Aha Moment em < 5 min?
3. Monetização (LTV)  → LTV / CAC >= 3x e Payback saudável?
4. Aquisição & Loops  → Só acelere tráfego depois dos 3 acima saudáveis!</code></pre></div>`
    });

    // 2. LIDERANÇA ÁGIL, COACHING (PACC) & MODERN AGILE
    window.createStandardToolView({
        containerId: 'lideranca-pacc-view',
        kbColorKey: 'lideranca-pacc-view',
        enablePerItemInfographic: true,
        title: 'Liderança Ágil, Coaching (PACC) & Modern Agile',
        badge: 'Novo Módulo P1 · Coaching & Escala',
        icon: '🧭',
        tagline: 'Toolkit de liderança servidora, PACC (Alinhamento Executivo, Papéis & Talent Canvas), Modern Agile e Governança em Escala (RTE)',
        description: 'Consolide sua atuação como <strong>Agile Coach, Líder Ágil ou RTE</strong>: os 4 princípios do <strong>Modern Agile</strong>, os 6 Canvas práticos do <strong>PACC</strong> (5W2H, Job Description, Agile Project Canvas, Alinhamento de Papéis, Alinhamento Executivo e Talent Canvas), postura de Coaching Executivo e regras de coordenação em escala.',
        themeColor: '#7c3aed',
        themeGradient: 'linear-gradient(135deg, #4c1d95 0%, #0f172a 58%, #312e81 100%)',
        itemType: 'Liderança & Coaching',
        pills: [
            { text: '🧭 6 Canvas Visuais PACC' },
            { text: '🛡️ Modern Agile (4 Princípios)' },
            { text: '🚀 Agilidade em Escala (RTE)' },
            { text: '📥 9 Templates & Assessments' }
        ],
        tabs: [
            { id: 'all', label: '🌟 Guia Completo (4)' },
            { id: '1. PACC & Coaching', label: '🧭 PACC & Coaching' },
            { id: '2. Modern Agile & Escala', label: '🚀 Modern Agile & RTE' },
            { id: 'cheatsheet', label: '🧭 Mapa dos 6 Canvas PACC' }
        ],
        data: {
            '1. PACC & Coaching Executivo': [
                {
                    id: 'pacc-6-canvas',
                    title: 'Os 6 Canvas do PACC: Do Alinhamento Executivo ao Talent Canvas',
                    icon: '🧭',
                    description: 'Como aplicar na prática os 6 quadros essenciais do Programa Agile Coach Completo para diagnosticar, alinhar e desenvolver lideranças e squads.',
                    content: `# 🧭 Os 6 Canvas Práticos do PACC

1. **5W2H Ágil:** tira ações estratégicas do abstrato definindo O quê, Por quê, Quem, Onde, Quando, Como e Quanto.
2. **Job Description Vivo:** alinha expectativas reais de cada papel sem engessar colaboração.
3. **Agile Project Canvas:** sintetiza visão, escopo, premissas, riscos e entregas em 1 mural visual.
4. **Alinhamento de Papéis:** elimina zonas cinzentas entre PO, Agile Coach, Tech Lead e Gestor de Pessoas.
5. **Alinhamento Executivo:** conecta patrocínio da diretoria com objetivos claros da transformação ágil.
6. **Assessment Talent Canvas:** mapeia fortalezas, gaps e plano de desenvolvimento (PDI) individual e do time.`
                },
                {
                    id: 'pacc-postura-coaching',
                    title: 'As 4 Posturas do Agile Coach: Ensinar, Mentorar, Facilitar & Coaching',
                    icon: '🧠',
                    description: 'Saber exatamente quando alternar entre ensinar um conceito, dar mentoria de experiência, facilitar o grupo ou fazer perguntas de coaching.',
                    content: `# 🧠 As 4 Posturas do Agile Coach (Lyssa Adkins)

| Postura | Quando Usar | Exemplo Prático |
| :--- | :--- | :--- |
| **Ensinar (Teaching)** | O time desconhece a base teórica | Explicar Lei de Little ou INVEST para time novo |
| **Mentorar (Mentoring)** | O time pede atalho baseado em experiência | Compartilhar como outra squad resolveu WIP travado |
| **Facilitar (Facilitating)** | O grupo precisa decidir com neutralidade | Conduzir Retrospectiva, Inception ou Alinhamento de Papéis |
| **Coaching Profissional** | A pessoa/líder precisa descobrir sua própria resposta | Sessão 1:1 com perguntas poderosas (GROW / Autoconhecimento) |`
                }
            ],
            '2. Modern Agile & Liderança em Escala (RTE)': [
                {
                    id: 'modern-agile-4-principios',
                    title: 'Modern Agile: Os 4 Princípios Universais (Joshua Kerievsky)',
                    icon: '🛡️',
                    description: 'Como aplicar Make People Awesome, Make Safety a Prerequisite, Experiment & Learn Rapidly e Deliver Value Continuously além do TI.',
                    content: `# 🛡️ Modern Agile (4 Princípios)

1. **Faça as Pessoas Incríveis (Make People Awesome):** foque em encantar clientes, usuários e o próprio time.
2. **Faça da Segurança um Pré-Requisito (Make Safety a Prerequisite):** segurança psicológica, física e técnica (rollback/testes) vem antes de velocidade.
3. **Experimente e Aprenda Rapidamente:** falhar barato e cedo vence planos gigantes que falham tarde.
4. **Entregue Valor Continuamente:** fatias pequenas em produção constante.`
                },
                {
                    id: 'lideranca-escala-rte',
                    title: 'Governança em Escala: Papel do RTE, Cadências Multi-Squad & Alinhamento',
                    icon: '🚀',
                    description: 'Como coordenar 4 a 10 squads (tribo / trem ágil) sincronizando dependências, riscos ROAM e entregas trimestrais sem recriar burocracia.',
                    content: `# 🚀 Liderança em Escala & Papel do RTE

Ao escalar de 1 squad para uma tribo (5–10 squads), o desafio deixa de ser a Sprint isolada e passa a ser **coordenação de dependências, arquitetura compartilhada e alinhamento de portfólio**:
- **Sincronização Leve (Scrum of Scrums / Sync Semanal):** foco exclusivo em bloqueios cross-squad e riscos ROAM (máx. 30 min).
- **Planejamento Trimestral (Big Room / PI Planning):** todas as squads alinham objetivos, dependências e capacidade num mural único.
- **Inspect & Adapt:** revisão sistêmica trimestral com dados reais de fluxo e A3 de melhorias estruturais.`
                }
            ]
        },
        cheatsheetHtml: `<div style="padding:18px 24px 36px; background:#fff; border-radius:12px;"><h2 style="margin:0 0 12px;">🧭 Guia Rápido: Qual Canvas PACC Usar Agora?</h2><pre class="tool-code-block"><code>- Falta patrocínio / clareza da diretoria? → 05 Alinhamento Executivo
- Conflito entre PO, SM, Tech Lead e Gestor? → 04 Alinhamento de Papéis + 02 Job Description
- Novo projeto ou iniciativa confusa?       → 03 Agile Project Canvas + 01 5W2H
- Evolução de carreira e PDI da squad?      → 06 Assessment Talent Canvas</code></pre></div>`
    });

    // 3. REQUISITOS & GESTÃO HÍBRIDA (RUP / PMBOK / ITIL / ROAM × ÁGIL)
    window.createStandardToolView({
        containerId: 'gestao-hibrida-view',
        kbColorKey: 'gestao-hibrida-view',
        enablePerItemInfographic: true,
        title: 'Requisitos & Gestão Híbrida (PMBOK · ITIL · ROAM × Ágil)',
        badge: 'Novo Módulo P2 · Corporativo & Regulado',
        icon: '🔄',
        tagline: 'Como traduzir Engenharia de Requisitos (RUP/Use Case), PMBOK, ITIL, Infraestrutura e Gestão de Riscos ROAM para o mundo Ágil',
        description: 'O manual de sobrevivência para agilistas em empresas tradicionais, reguladas ou de infraestrutura crítica: mapa comparativo <strong>Engenharia de Requisitos (RUP/Casos de Uso) × Épicos/Features/Stories</strong>, <strong>Gestão de Riscos em 4 Etapas (ROAM Board)</strong>, ponte com <strong>PMBOK 7ª Edição & ITIL</strong> e agilidade para times de <strong>Infra, Telecom e Segurança</strong>.',
        themeColor: '#0284c7',
        themeGradient: 'linear-gradient(135deg, #075985 0%, #0f172a 58%, #1e3a8a 100%)',
        itemType: 'Gestão Híbrida & Requisitos',
        pills: [
            { text: '📐 RUP / Use Case × User Stories' },
            { text: '🛡️ ROAM Board (4 Etapas de Risco)' },
            { text: '🏛️ Ponte PMBOK 7 & ITIL' },
            { text: '🖥️ Ágil em Infra, Telecom & Sec' }
        ],
        tabs: [
            { id: 'all', label: '🌟 Guia Completo (4)' },
            { id: '1. Requisitos & ROAM', label: '📐 Requisitos & ROAM' },
            { id: '2. Híbrido & Infra', label: '🏛️ PMBOK, ITIL & Infra' },
            { id: 'cheatsheet', label: '🧭 Tabela Tradutora Tradicional ↔ Ágil' }
        ],
        data: {
            '1. Engenharia de Requisitos × Ágil & ROAM Board': [
                {
                    id: 'hibrido-requisitos-vs-agil',
                    title: 'Engenharia de Requisitos (RUP / Casos de Uso) × Épicos, Features & Stories',
                    icon: '📐',
                    description: 'Comparativo objetivo mostrando o que muda (e o que se preserva) ao migrar especificações pesadas de requisitos para backlog evolutivo ágil.',
                    content: `# 📐 Engenharia de Requisitos × Backlog Ágil

| Engenharia Tradicional (RUP / Waterfall) | Abordagem Ágil Moderna | Quando Combinar (Híbrido) |
| :--- | :--- | :--- |
| Documento de Visão (50 págs.) | Product Vision Box / PRD enxuto (1–2 págs.) | Projetos regulados / auditoria |
| Especificação de Caso de Uso (UC) | Épico → Feature → User Story + Cenários BDD | Fluxos críticos fiscais/legais |
| Aprovação congelada em fase inicial | Refinamento contínuo (Just-in-Time) | Sempre que houver alta incerteza |
| Matriz de Rastreabilidade manual | Vínculo automático Issue ↔ PR ↔ Teste no Git/TFS | Compliance ISO / SOX / BACEN |`
                },
                {
                    id: 'hibrido-roam-board',
                    title: 'ROAM Board: Gestão Visual de Riscos em 4 Etapas (Resolved · Owned · Accepted · Mitigated)',
                    icon: '🛡️',
                    description: 'Como abandonar planilhas mortas de risco e classificar cada ameaça em tempo real no ROAM Board durante planejamentos e cadências.',
                    content: `# 🛡️ ROAM Board — Gestão de Riscos sem Burocracia

O **ROAM Board** classifica todo risco identificado em exatamente 4 quadrantes acionáveis:
- **R — Resolved (Resolvido):** já foi eliminado durante o próprio planejamento; não é mais risco.
- **O — Owned (Com Dono):** não dá para resolver na hora, mas alguém assumiu explicitamente a responsabilidade e prazo de ação.
- **A — Accepted (Aceito):** risco conhecido e consciente (baixo impacto ou custo de mitigação inviável) — monitorado sem travar a entrega.
- **M — Mitigated (Mitigado):** plano concreto de contingência ou redução de impacto/probabilidade já em andamento.`
                }
            ],
            '2. PMBOK 7, ITIL & Agilidade em Infraestrutura': [
                {
                    id: 'hibrido-pmbok-itil',
                    title: 'Ponte Corporativa: PMBOK 7ª Edição & ITIL v4 Conversando com Agilidade',
                    icon: '🏛️',
                    description: 'Como falar a língua de PMOs, auditorias e áreas de governança mostrando que PMBOK 7 e ITIL v4 já abraçaram Entrega de Valor e Fluxo.',
                    content: `# 🏛️ PMBOK 7 & ITIL v4 × Agilidade

- **PMBOK 7ª Edição:** abandonou a prescrição rígida de 49 processos em cascata e adotou **12 Princípios + 8 Domínios de Desempenho** (Valor, Equipe, Stakeholders, Incerteza, Entrega) — 100% compatível com Scrum/Kanban!
- **ITIL v4:** trouxe o conceito de **Cadeia de Valor de Serviço** e melhoria contínua — encaixa perfeitamente com **Kanban + Classes de Serviço** (Incidentes = Expedite; Mudanças = Padrão/Data Fixa).`
                },
                {
                    id: 'hibrido-infra-telecom-sec',
                    title: 'Agilidade na Prática para Times de Infraestrutura, Telecom & Segurança',
                    icon: '🖥️',
                    description: 'Por que forçar Scrum de 2 semanas falha em times de Infra/Sec — e como Kanban + Classes de Serviço + WIP Limit transformam a operação.',
                    content: `# 🖥️ Agilidade para Infra, Telecom & Segurança

Times de Infraestrutura, Redes, Telecom e InfoSec vivem alta interrupção (chamados urgentes, incidentes, vulnerabilidades). Tentar travar escopo por 15 dias (Scrum puro) gera frustração constante.
- **Receita vencedora:** **Kanban + Classes de Serviço** (Expedite com limite WIP=1, Data Fixa para janelas regulatórias, Padrão para projetos, Intangível para automação/dívida técnica) + cadência semanal de reabastecimento e métricas de SLA/Lead Time.`
                }
            ]
        },
        cheatsheetHtml: `<div style="padding:18px 24px 36px; background:#fff; border-radius:12px;"><h2 style="margin:0 0 12px;">🧭 Tradutor Rápido PMO / Tradicional ↔ Ágil</h2><pre class="tool-code-block"><code>EAP / WBS               ↔  Épicos → Features → User Stories
Cronograma Gantt Fixo   ↔  Roadmap em Ondas + Previsão P85 (Throughput)
Matriz de Riscos Excel  ↔  ROAM Board vivo (Resolved · Owned · Accepted · Mitigated)
CAB / Mudança Lenta     ↔  CI/CD + Change Enablement automatizado (ITIL v4)</code></pre></div>`
    });

    // 4. HUB DE WORKSHOPS AUTORAIS & INCEPTION
    window.createStandardToolView({
        containerId: 'hub-workshops-view',
        kbColorKey: 'hub-workshops-view',
        enablePerItemInfographic: true,
        title: 'Hub de Workshops Autorais & Inception',
        badge: 'Novo Módulo P2 · Playbooks Prontos de Sala',
        icon: '🎓',
        tagline: 'Seus 4 grandes workshops prontos para rodar: O Papel do Agilista, Cadências Ágeis, Gestão Visual e Facilitação de Inception',
        description: 'Centralize e aplique em minutos os seus <strong>4 playbooks autorais de workshop</strong> (além do Workshop Gestor de Fluxo): estrutura cronometrada, objetivos pedagógicos, roteiros de fala, dinâmicas práticas e <strong>PDFs/PPTX prontos para download</strong>.',
        themeColor: '#ea580c',
        themeGradient: 'linear-gradient(135deg, #9a3412 0%, #0f172a 58%, #431407 100%)',
        itemType: 'Workshops & Inception',
        pills: [
            { text: '🎓 O Papel do Agilista (v67)' },
            { text: '🔄 Workshop Cadências (v9)' },
            { text: '🎨 Gestão Visual na Prática' },
            { text: '🚀 Facilitação de Inception' }
        ],
        tabs: [
            { id: 'all', label: '🌟 Os 4 Workshops (4)' },
            { id: '1. Cultura & Cadências', label: '🎓 Agilista & Cadências' },
            { id: '2. Visual & Inception', label: '🚀 Gestão Visual & Inception' },
            { id: 'cheatsheet', label: '🧭 Checklist de Preparação de Workshop' }
        ],
        data: {
            '1. Papel do Agilista & Cadências': [
                {
                    id: 'ws-papel-agilista',
                    title: 'Workshop: O Papel do Agilista (v67 + Roteiro de Fala)',
                    icon: '🎓',
                    description: 'Desmistifica o papel estratégico do Agile Master / Agile Coach — saindo de "secretário de ata e Jira" para agente de fluxo, valor e cultura.',
                    content: `# 🎓 Workshop: O Papel do Agilista

- **Público:** Squads, Lideranças, POs e Agilistas em formação.
- **Duração sugerida:** 90 a 120 minutos (com dinâmica de alinhamento de expectativas).
- **Blocos Centrais:** (1) Mitos vs. Realidade do Agilista, (2) As 4 Posturas (Ensinar, Mentorar, Facilitar, Coach), (3) Foco em Sistema de Entrega & Fluxo, (4) Acordo Prático de Expectativas com o Time.
- **Material pronto:** baixe o deck completo na aba **📥 Materiais & Downloads**.`
                },
                {
                    id: 'ws-cadencias-ageis',
                    title: 'Workshop: Cadências Ágeis que Geram Valor (v9)',
                    icon: '🔄',
                    description: 'Como transformar reuniões cansativas em cadências curtas, orientadas a decisão e com saída clara (Daily, Refino, Replenishment, Review, Retro e SDR).',
                    content: `# 🔄 Workshop: Cadências Ágeis (v9)

- **Dor que resolve:** "Temos reunião o dia inteiro e nada sai do lugar!"
- **Estrutura:** Mapa das 7 Cadências (Operacionais × Táticas × Estratégicas), propósito de cada rito, entradas/saídas obrigatórias, anti-padrões clássicos e plano de enxugamento de agenda da squad.`
                }
            ],
            '2. Gestão Visual & Facilitação de Inception': [
                {
                    id: 'ws-gestao-visual',
                    title: 'Workshop: Gestão Visual & Boas Práticas de Boards',
                    icon: '🎨',
                    description: 'Como projetar quadros (Miro, Jira, Azure DevOps/TFS ou físicos) que comunicam gargalos, bloqueios, aging e prioridades em menos de 10 segundos.',
                    content: `# 🎨 Workshop: Gestão Visual na Prática

Um quadro bem desenhado responde em **10 segundos** sem perguntar para ninguém:
1. Qual é a prioridade nº 1 agora?
2. Onde está o gargalo ou fila travada?
3. Quais itens estão bloqueados ou envelhecendo (aging)?
4. Estamos respeitando os limites de WIP e as classes de serviço?`
                },
                {
                    id: 'ws-facilitacao-inception',
                    title: 'Playbook: Facilitar Inceptions (Caderno do Facilitador + Roteiro)',
                    icon: '🚀',
                    description: 'Roteiro ponta a ponta de preparação, abertura, divergência, convergência, MVP e fechamento de uma Inception com alinhamento total entre negócio e TI.',
                    content: `# 🚀 Facilitação de Inception (Passo a Passo)

1. **Pré-Inception (Preparação):** alinhar objetivo com sponsor, confirmar participantes-chave (negócio + UX + tech), montar mural e cronograma.
2. **Alinhamento & Visão:** Visão do Produto, É/Não É/Faz/Não Faz, Objetivos de Negócio e Personas.
3. **Descoberta & Jornadas:** Jornadas de Usuário, Brainstorming de Funcionalidades e Revisão Técnica/UX/Negócio (Semáforo).
4. **Sequenciador & MVP Canvas:** fatiar o 1º MVP validável, mapear riscos (ROAM) e fechar o plano da Onda 1.`
                }
            ]
        },
        cheatsheetHtml: `<div style="padding:18px 24px 36px; background:#fff; border-radius:12px;"><h2 style="margin:0 0 12px;">🧭 Checklist de Ouro 24h Antes de Facilitar um Workshop</h2><pre class="tool-code-block"><code>1. Objetivo Claro : Em 1 frase, qual decisão/saída concreta precisa existir no fim?
2. Timing Real    : Reserve 20% de margem para debates ricos (nunca lote 100% dos minutos).
3. Mural Testado  : Link do Miro/Slides + acesso dos participantes validados 24h antes.
4. Quebra-Gelo    : 5 min iniciais para soltar a voz de todos (inclusão imediata).
5. Fechamento     : 10 min finais obrigatórios para Próximos Passos + Donos + Datas.</code></pre></div>`
    });
});
