document.addEventListener('DOMContentLoaded', () => {
    // Funções globais de apoio para tabs (injetadas para resolver perda de escopo no innerHTML)
    window.switchPhase = function(prefix, idx, el) {
        const allBtns = el.parentElement.querySelectorAll('.phase-btn');
        allBtns.forEach(b => b.classList.remove('on'));
        el.classList.add('on');
        const container = el.closest('.section') || el.closest('.extracted-content') || document;
        container.querySelectorAll('.phase-panel').forEach(p => p.classList.remove('on'));
        const target = container.querySelector('#' + prefix + '-' + idx);
        if (target) target.classList.add('on');
    };
    window.toggleAcc = function(header) { header.parentElement.classList.toggle('open'); };
    window.show = function(id, el) {
        const container = el.closest('.section') || el.closest('.extracted-content') || document;
        container.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('on'));
        container.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('on'));
        const t = container.querySelector('#' + id);
        if(t) t.classList.add('on');
        el.classList.add('on');
    };

    // O portal agora é aberto.
    // Apenas os simuladores exigirão autenticação (tratado dentro da view).

    // Função global para subir a página ao clicar em menus e submenus
    window.scrollPortalToTop = function(smooth = true) {
        const mainContentArea = document.getElementById('content-area');
        if (mainContentArea) {
            if (smooth && typeof mainContentArea.scrollTo === 'function') {
                mainContentArea.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                mainContentArea.scrollTop = 0;
            }
        }
        const activeView = document.querySelector('.view.active');
        if (activeView) {
            activeView.querySelectorAll('.kb-page-content').forEach(el => {
                if (smooth && typeof el.scrollTo === 'function') {
                    el.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                    el.scrollTop = 0;
                }
            });
        }
        if (typeof window.scrollTo === 'function') {
            window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
        }
    };

    // Listener global para qualquer clique real do usuário em itens de menu, submenu ou abas
    document.addEventListener('click', (e) => {
        if (!e.isTrusted) return;
        const clickedNav = e.target.closest(
            '.kb-nav-btn, .nav-item, .tool-tab-btn, .ruflo-tab-btn, .fr-mode-btn, .dr-mode-btn, .dc-mode-btn, .ds-mode-btn, .pn-mode-btn'
        );
        if (clickedNav) {
            window.scrollPortalToTop(true);
            setTimeout(() => window.scrollPortalToTop(true), 60);
            setTimeout(() => window.scrollPortalToTop(true), 180);
        }
    });

    const navItems = document.querySelectorAll('.nav-item');
    const views = document.querySelectorAll('.view');
    const sectionTitle = document.getElementById('current-section-title');

    // Navegação lateral
    function activateNav(item, updateHash = true) {
        const targetId = item.getAttribute('data-target');
        if (!targetId) return;

        // Update nav active state
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');

        // Update title
        sectionTitle.textContent = item.textContent.trim();

        // Toggle views
        views.forEach(view => {
            view.classList.remove('active');
        });
        const targetEl = document.getElementById(targetId);
        if(targetEl) {
            targetEl.classList.add('active');
            if (targetId === 'agents-view' && typeof window.initAgentsView === 'function') {
                if (targetEl.children.length === 0) {
                    window.initAgentsView();
                }
            }
        }
        if (window.scrollPortalToTop) {
            window.scrollPortalToTop(false);
        }

        const href = item.getAttribute('href');
        if (updateHash && href && href.startsWith('#')) {
            history.replaceState(null, '', href);
        }
    }

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const targetId = item.getAttribute('data-target');
            if (!targetId) return;
            e.preventDefault();
            activateNav(item, true);
        });
    });

    function checkInitialHash() {
        const hash = window.location.hash;
        if (!hash) return;
        const matching = Array.from(navItems).find(n => n.getAttribute('href') === hash);
        if (matching) {
            activateNav(matching, false);
        }
    }

    window.addEventListener('hashchange', checkInitialHash);
    setTimeout(checkInitialHash, 50);

    // Função para carregar o conteúdo legado HTML e extrair as seções
    loadAndMigrateContent();
    initSkillsView();
    if (typeof initFluxoIaView === 'function') initFluxoIaView();
    if (typeof initKiroDocView === 'function') initKiroDocView();
    if (typeof initClaudeCodeDocView === 'function') initClaudeCodeDocView();
    if (typeof initLabsView === 'function') initLabsView();
    if (typeof initLiveSimView === 'function') initLiveSimView();
    if (typeof initRufloView === 'function') initRufloView();
});

async function loadAndMigrateContent() {
    try {
        const response = await fetch('./contexto/scrumban_guia.html?v=' + new Date().getTime());
        const text = await response.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(text, 'text/html');

        // Extração de conteúdo
        const extractSection = (groupId, viewId) => {
            const container = document.getElementById(viewId);
            if(!container) return;
            container.innerHTML = ''; // Clear loading

            let sectionsToExtract = [];
            if(viewId === 'kb-scrumban') {
                sectionsToExtract = [
                    { title: 'O que é (Visão KCP)', parts: [ { id: 's-oque', context: 'Teoria Base' } ] },
                    { title: 'Scrum vs Kanban vs Scrumban', parts: [ { id: 's-vs', context: 'Teoria Base' } ] },
                    { title: 'Board Completo', parts: [ { id: 's-board', context: 'Teoria Base' } ] },
                    { title: 'Commitment Point', parts: [ { id: 's-commitment', context: 'Teoria Base' }, { id: 's-teach-commitment', context: 'Para Ensinar' } ] },
                    { title: 'Fluxo de Trabalho', parts: [ { id: 's-fluxo', context: 'Teoria Base' } ] },
                    { title: 'Simulação Pull Flow', parts: [ { id: 's-scrumban-simulacao', context: 'Teoria Base' } ] },
                    { title: 'Cadências', parts: [ { id: 's-cadencias', context: 'Teoria Base' }, { id: 's-fac-replenishment', context: 'Facilitador em Campo (Replenishment)' } ] },
                    { title: 'Políticas Explícitas', parts: [ { id: 's-politicas', context: 'Kanban (Teoria Base)' }, { id: 's-teach-politicas', context: 'Para Ensinar' } ] },
                    { title: 'Limites de WIP', parts: [ { id: 's-wip', context: 'Teoria Base' }, { id: 's-teach-wip', context: 'Para Ensinar' }, { id: 's-fac-wip', context: 'Facilitador em Campo' } ] },
                    { title: 'Daily', parts: [ { id: 's-daily', context: 'Teoria Base' }, { id: 's-teach-daily', context: 'Para Ensinar' }, { id: 's-fac-daily', context: 'Facilitador em Campo' } ] },
                    { title: 'Demo', parts: [ { id: 's-demo', context: 'Teoria Base' } ] },
                    { title: 'Retrospectiva', parts: [ { id: 's-retro', context: 'Teoria Base' } ] },
                    { title: 'Bloqueios', parts: [ { id: 's-bloqueios', context: 'Teoria Base' }, { id: 's-fac-bloqueio', context: 'Facilitador em Campo' } ] },
                    { title: 'Classes de Serviço / Expedite', parts: [ { id: 's-cos', context: 'Teoria Base' }, { id: 's-teach-cos', context: 'Para Ensinar' }, { id: 's-fac-expedite', context: 'Facilitador em Campo' } ] },
                    { title: 'Métricas / Fluxo', parts: [ { id: 's-teach-fluxo', context: 'Para Ensinar (Fluxo vs Pessoas)' }, { id: 's-teach-metricas', context: 'Para Ensinar (Métricas)' }, { id: 's-fac-retro', context: 'Facilitador em Campo (Retro de Fluxo)' } ] },
                    { title: 'Trade-offs', parts: [ { id: 's-tradeoffs', context: 'Teoria Base' } ] },
                    { title: 'Itens Avançados', parts: [ { id: 's-avancado', context: 'Teoria Base' } ] },
                    { title: 'Quando Usar', parts: [ { id: 's-quando', context: 'Teoria Base' } ] },
                    { title: 'Anti-Padrões', parts: [ { id: 's-anti', context: 'Teoria Base' } ] },
                    { title: 'Papéis & Responsabilidades', parts: [ { id: 's-scrumban-papeis', context: 'Teoria Base' } ] },
                    { title: 'Primeiros 30 Dias', parts: [ { id: 's-scrumban-start', context: 'Teoria Base' } ] },
                    { title: 'Guia de Transição', parts: [ { id: 's-scrumban-transicao', context: 'Teoria Base' } ] },
                    { title: 'Maturidade do Time', parts: [ { id: 's-scrumban-maturidade', context: 'Teoria Base' }, { id: 's-teach-cultura', context: 'Para Ensinar (Cultura de Melhoria)' } ] },
                    { title: 'Scrumban + OKRs', parts: [ { id: 's-scrumban-okr', context: 'Teoria Base' } ] },
                    { title: 'Times Remotos', parts: [ { id: 's-scrumban-remotos', context: 'Teoria Base' } ] }
                ];
            } else if(viewId === 'kb-elite') {
                sectionsToExtract = [
                    // 0. Fundamentos
                    { title: 'O que é Kanban & Scrumban', parts: [ { id: 's-oque', context: 'Time de Elite' } ] },
                    // 1. Fundação e Acordos
                    { title: 'Tudo Sobre o Board (Regras)', parts: [ { id: 's-elite-politicas', context: 'Time de Elite' } ] },
                    { title: 'SLA por Classe de Serviço', parts: [ { id: 's-elite-sla', context: 'Time de Elite' } ] },
                    { title: 'Tamanho & Previsibilidade', parts: [ { id: 's-elite-tamanho', context: 'Time de Elite' } ] },
                    // 2. Upstream: Produto e Engenharia
                    { title: 'Visão de Produto (Story Map)', parts: [ { id: 's-po-storymap', context: 'Product Owner' } ] },
                    { title: 'Quebrando Features (PBB)', parts: [ { id: 's-po-pbb', context: 'Product Owner' } ] },
                    { title: 'Refinamentos (Upstream)', parts: [ { id: 's-apresentacao-refinamentos', context: 'Time de Elite' } ] },
                    { title: 'Sim. Ref. Funcional', parts: [ { id: 's-elite-sim-func', context: 'Time de Elite' } ] },
                    { title: 'Sim. Ref. Técnico', parts: [ { id: 's-elite-sim-tec', context: 'Time de Elite' } ] },
                    { title: 'Fluxo Git (TST → HML → PROD)', parts: [ { id: 's-elite-gitflow', context: 'Engenharia / CI/CD' } ] },
                    
                    // 3. Operação e Execução
                    { title: 'Board Completo', parts: [ { id: 's-elite-board', context: 'Time de Elite' } ] },
                    { title: 'Cadências do Scrumban', parts: [ { id: 's-elite-cadencias', context: 'Time de Elite' } ] },
                    { title: 'O Guia do Replenishment', parts: [ { id: 's-replenishment', context: 'Time de Elite' } ] },
                    { title: 'A Retrospectiva de Elite', parts: [ { id: 's-elite-retro', context: 'Time de Elite' } ] },
                    { title: 'Templates de Retrospectivas', parts: [ { id: 's-retro-templates', context: 'Time de Elite' } ] },
                    // 4. Avaliação e Melhoria Contínua
                    { title: 'Gestão de Resistência & IA', parts: [ { id: 's-elite-resistencia', context: 'Time de Elite' } ] },
                    { title: 'Touch Time vs Wait Time', parts: [ { id: 's-elite-flow', context: 'Time de Elite' } ] },
                    { title: 'Métricas Avançadas', parts: [ { id: 's-elite-metricas', context: 'Time de Elite' } ] },
                    { title: 'Scrumban Avançado', parts: [ { id: 's-scrumban-avancado', context: 'Time de Elite' } ] },
                    { title: 'Métricas DORA', parts: [ { id: 's-metricas-dora', context: 'Engenharia / Métricas' } ] },
                    { title: 'Health Check do Time', parts: [ { id: 's-healthcheck', context: 'Agile Coach / Métricas' } ] }
                ];
            } else if(viewId === 'kb-arquitetura-ia') {
                sectionsToExtract = [
                    { title: 'Harness & Ambientes da IA', parts: [ { id: 's-elite-harness', context: 'Engenharia / AI' } ] },
                    { title: 'Engenharia e IA no PRD', parts: [ { id: 's-po-ia-dev', context: 'Engenharia / PO' } ] },
                    { title: 'Documentos (PRD, SDD, TDD...)', parts: [ { id: 's-elite-docs', context: 'Engenharia / Arquitetura' } ] },
                    { title: '🎮 Simulador do Orquestrador', parts: [ { id: 's-elite-orchestrator', context: 'Engenharia / Arquitetura' } ] },
                    { title: 'Kiro: Simulador Hands-on', parts: [ { id: 's-kiro-hub', context: 'Engenharia / PO' } ] }
                ];
            } else if(viewId === 'kb-tfs') {
                sectionsToExtract = [
                    { title: 'Hierarquia e Links', parts: [ { id: 's-tfs-links', context: 'Especialista TFS' } ] },
                    { title: 'Configuração de Boards Kanban', parts: [ { id: 's-tfs-boards', context: 'Especialista TFS' } ] },
                    { title: 'Migração TFS para Cloud', parts: [ { id: 's-tfs-cloud', context: 'Especialista TFS' } ] }
                ];
            } else if(viewId === 'kb-agil') {
                sectionsToExtract = [
                    { title: 'Transformação Ágil', parts: [ { id: 's-agil', context: 'Transf. Ágil' } ] },
                    { title: 'Transformação Digital', parts: [ { id: 's-digital', context: 'Transf. Digital' } ] },
                    { title: 'Diferenças Lado a Lado', parts: [ { id: 's-diff', context: 'Diferenças' } ] },
                    { title: 'Fases da Transformação Ágil', parts: [ { id: 's-passo-agil', context: 'Jornada' } ] },
                    { title: 'Fases da Transformação Digital', parts: [ { id: 's-passo-digital', context: 'Jornada' } ] },
                    { title: 'O Case Nubank', parts: [ { id: 's-nubank', context: 'Estudo de Caso' } ] }
                ];
            } else if(viewId === 'kb-kanban') {
                sectionsToExtract = [
                    { title: 'O que é Kanban', parts: [ { id: 's-kanban', context: 'Guia Profundo' } ] },
                    { title: 'Os 9 Valores', parts: [ { id: 's-kanban-valores', context: 'Guia Profundo' } ] },
                    { title: 'Os 6 Princípios', parts: [ { id: 's-kanban-principios', context: 'Guia Profundo' } ] },
                    { title: 'As 6 Práticas', parts: [ { id: 's-kanban-praticas', context: 'Guia Profundo' },
                    { title: 'Papéis do Fluxo', parts: [ { id: 's-kanban-papeis', context: 'Kanban' } ] } ] },
                    { title: 'As 3 Agendas', parts: [ { id: 's-kanban-agendas', context: 'Guia Profundo' } ] },
                    { title: 'Upstream & Downstream', parts: [ { id: 's-kanban-upstream', context: 'Guia Profundo' } ] },
                    { title: 'O Framework STATIK', parts: [ { id: 's-kanban-statik', context: 'Guia Profundo' } ] },
                    { title: 'Classes de Serviço', parts: [ { id: 's-kanban-classes', context: 'Guia Profundo' } ] },
                    { title: 'Previsão & Monte Carlo', parts: [ { id: 's-kanban-previsao', context: 'Guia Profundo' } ] },
                    { title: 'Kanban em Escala', parts: [ { id: 's-kanban-escala', context: 'Guia Profundo' } ] },
                    { title: 'Casos Reais', parts: [ { id: 's-kanban-casos', context: 'Guia Profundo' } ] }
                ];
            } else if(viewId === 'kb-scrum') {
                sectionsToExtract = [
                    { title: 'Scrum Refinado', parts: [ { id: 's-scrum', context: 'Scrum' } ] }
                ];
            } else if(viewId === 'kb-po') {
                sectionsToExtract = [
                    { title: 'O Papel do PO', parts: [ { id: 's-po', context: 'Gestão de Produto' } ] },
                    { title: 'Lean Inception', parts: [ { id: 's-po-lean-inception', context: 'Descoberta de Produto' } ] },
                    { title: 'Continuous Discovery', parts: [ { id: 's-po-continuous-discovery', context: 'Descoberta de Produto' } ] },
                    { title: 'Visão de Produto (Story Map)', parts: [ { id: 's-po-storymap', context: 'Product Owner' } ] },
                    { title: 'Quebrando Features (PBB)', parts: [ { id: 's-po-pbb', context: 'Product Owner' } ] },
                    { title: 'Quebrando Histórias', parts: [ { id: 's-po-quebrando', context: 'Gestão de Produto' } ] },
                    { title: 'Refinamento Eficaz', parts: [ { id: 's-po-refinamento', context: 'Gestão de Produto' } ] },
                    { title: 'Priorização do Backlog', parts: [ { id: 's-po-priorizacao', context: 'Gestão de Produto' } ] },
                    { title: 'Formatos de Histórias', parts: [ { id: 's-po-formatos', context: 'Gestão de Produto' } ] },
                    { title: 'Roadmap Ágil', parts: [ { id: 's-po-roadmap', context: 'Gestão de Produto' } ] },
                    { title: 'Critérios de Aceite & BDD', parts: [ { id: 's-po-ac', context: 'Gestão de Produto' } ] },
                    { title: 'Engenharia e IA no PRD', parts: [ { id: 's-po-ia-dev', context: 'Engenharia / PO' } ] }
                ];
            } else if(viewId === 'kb-apresentacao') {
                sectionsToExtract = [
                    { title: 'O que é Scrumban', parts: [ { id: 's-oque', context: 'Apresentação' } ] },
                    { title: 'Scrum vs Kanban vs Scrumban', parts: [ { id: 's-vs', context: 'Apresentação' } ] },
                    { title: 'Touch Time vs Wait Time', parts: [ { id: 's-elite-flow', context: 'Apresentação' } ] },
                    { title: 'Regras do Board', parts: [ { id: 's-elite-politicas', context: 'Apresentação' } ] },
                    { title: 'SLA por Classe de Serviço', parts: [ { id: 's-elite-sla', context: 'Apresentação' } ] },
                    { title: 'Board Completo', parts: [ { id: 's-elite-board', context: 'Apresentação' } ] },
                    { title: 'Cadências do Scrumban', parts: [ { id: 's-elite-cadencias', context: 'Apresentação' } ] },
                    { title: 'Refinamentos (Upstream)', parts: [ { id: 's-apresentacao-refinamentos', context: 'Apresentação' } ] },
                    { title: 'Scrumban Avançado', parts: [ { id: 's-scrumban-avancado', context: 'Apresentação' } ] }
                ];
            } else if(viewId === 'kb-metricas') {
                sectionsToExtract = [
                    { title: 'Métricas de Fluxo', parts: [ { id: 's-metricas-fluxo', context: 'Métricas' } ] },
                    { title: 'Gráficos Kanban', parts: [ { id: 's-metricas-graficos', context: 'Métricas' } ] },
                    { title: 'Visão Executiva (C-Level)', parts: [ { id: 's-metricas-clevel', context: 'Métricas' } ] }
                ];

            }            // Create layout structure for Light Mode + SubNav
            
            const layout = document.createElement('div');
            layout.className = 'kb-layout';

            const sidebar = document.createElement('div');
            sidebar.className = 'kb-sidebar';

            const contentArea = document.createElement('div');
            contentArea.className = 'kb-page-content';

            const hybridVideoConfigs = {"kb-scrum": {"title": "Estúdio Híbrido de Scrum (Motion 30fps + Formação 12 Slides)", "accent": "#2563eb", "hf": {"src": "assets/videos/Videoaula_Scrum_HyperFrames.mp4", "btn": "🎬 Resumo Motion 30fps (HyperFrames · 1m27s)", "head": "🎬 Resumo Executivo em Motion Graphics (HyperFrames 1080p · 30fps · Voz Neural pt-BR)", "dl": "⬇️ Baixar Motion (2.9 MB)", "chaps": [{"slide": 1, "title": "Ato 01 · Mito da Metodologia Rígida vs. Framework Empírico", "start": 0.0, "takeaway": "Animação 30fps: risca o mito engessado e gira o ciclo adaptativo de valor."}, {"slide": 2, "title": "Ato 02 · Templo do Empirismo: 3 Pilares + 5 Valores na Voz", "start": 27.26, "takeaway": "Cada pilar ergue-se e cada um dos 5 Valores acende no segundo falado."}, {"slide": 3, "title": "Ato 03 · PO + SM + Developers → 1 Único Scrum Team (2020)", "start": 56.8, "takeaway": "Convergência visual eliminando subtimes separados em uma unidade auto-gerenciável."}]}, "full": {"src": "assets/videos/Videoaula_Completa_Scrum.mp4", "btn": "📚 Aula Completa (12 Slides · 5m49s)", "head": "📚 Formação Completa de Scrum (12 Slides · 5m49s · Voz Neural pt-BR)", "dl": "⬇️ Baixar Completa (3.97 MB)", "chaps": [{"slide": 1, "title": "S01 · O Que Realmente é o Scrum (Scrum Guide 2020)", "start": 0.0, "duration": 26.03, "takeaway": "Scrum não é metodologia rígida: é um framework leve e adaptativo para resolver problemas complexos."}, {"slide": 2, "title": "S02 · Empirismo, Os 3 Pilares e Os 5 Valores", "start": 26.03, "duration": 28.91, "takeaway": "3 Pilares do Empirismo: Transparência + Inspeção + Adaptação (sustentados pelos 5 Valores do Scrum)."}, {"slide": 3, "title": "S03 · As 3 Responsabilidades do Scrum Team (2020)", "start": 54.94, "duration": 29.06, "takeaway": "Scrum Team único e sem hierarquia: PO (valor e ordem) + Scrum Master (eficácia) + Developers (incremento)."}, {"slide": 4, "title": "S04 · The Sprint e as 3 Perguntas da Sprint Planning", "start": 84.0, "duration": 26.32, "takeaway": "Sprint Planning responde 3 tópicos: 1. Por quê? (Sprint Goal) → 2. O quê? (Itens) → 3. Como? (Plano)."}, {"slide": 5, "title": "S05 · Daily Scrum, Sprint Review e Sprint Retrospective", "start": 110.32, "duration": 25.46, "takeaway": "Daily = 15m fixos dos Developers; Review = inspeciona Produto c/ stakeholders; Retro = melhora o Time."}, {"slide": 6, "title": "S06 · Os 3 Artefatos e Seus 3 Compromissos Oficiais", "start": 135.78, "duration": 28.72, "takeaway": "Casamentos oficiais: Product Backlog=Product Goal • Sprint Backlog=Sprint Goal • Increment=DoD!"}, {"slide": 7, "title": "S07 · Estrutura Clássica de um Board Scrum na Prática", "start": 164.5, "duration": 25.0, "takeaway": "Diferença prática: o Board Kanban é fluxo contínuo perpétuo; o Board Scrum reseta a cada nova Sprint."}, {"slide": 8, "title": "S08 · Raio-X de um Board Scrum Saudável (Alta Performance)", "start": 189.5, "duration": 28.07, "takeaway": "Scrum saudável: itens refinados antes, poucas frentes abertas e entregas fechando ao longo de toda a Sprint!"}, {"slide": 9, "title": "S09 · Os 5 Sinais de um Scrum Disfuncional ('Zombie Scrum')", "start": 217.57, "duration": 30.5, "takeaway": "Fuja da mini-cascata na Sprint: 'Em Progresso' lotado e tudo 'quase pronto' no fim = zero agilidade real."}, {"slide": 10, "title": "S10 · Quando Usar Scrum vs. Kanban vs. Scrumban", "start": 248.06, "duration": 27.5, "takeaway": "Demanda planejável em ciclos = Scrum brilha; fila volátil diária = Kanban ou híbrido Scrumban c/ limite de WIP!"}, {"slide": 11, "title": "S11 · Dinâmicas Práticas para Turbinar as Cerimônias", "start": 275.56, "duration": 29.85, "takeaway": "Dica prática: conduza a Daily da direita para a esquerda no quadro ('Pare de começar e comece a terminar!')."}, {"slide": 12, "title": "S12 · Cola Mental 3-5-3: Como Nunca Mais Esquecer o Scrum", "start": 305.41, "duration": 31.96, "takeaway": "Código Mental 3-3-5-3: 3 Pilares • 3 Papéis • 5 Eventos • 3 Artefatos (+ seus 3 Compromissos oficiais)!"}]}}, "kb-kanban": {"title": "Estúdio Híbrido de Kanban (Motion 30fps + Formação 12 Slides)", "accent": "#0284c7", "hf": {"src": "assets/videos/Videoaula_Kanban_HyperFrames.mp4", "btn": "🎬 Resumo Motion 30fps (HyperFrames · 0m54s)", "head": "🎬 Quadro Puxado Vivo em Motion Graphics (HyperFrames 1080p · 30fps · Voz Neural pt-BR)", "dl": "⬇️ Baixar Motion (2.0 MB)", "chaps": [{"slide": 1, "title": "Ato 01 · Mito dos Post-its vs. Mudança Evolutiva (Anderson)", "start": 0.0, "takeaway": "Comece com o que você faz hoje: zero ruptura de cargos e foco onde o valor trava."}, {"slide": 2, "title": "Ato 02 · Quadro Puxado Vivo: Limite de WIP 2/2 em Movimento", "start": 17.7, "takeaway": "Veja o excesso de WIP travar o quadro e o card concluído puxar o próximo da fila!"}, {"slide": 3, "title": "Ato 03 · Lei de Little (WIP ÷ Throughput) & Case Encoparts", "start": 37.15, "takeaway": "Gráfico animado real: eficiência de fluxo saltando de 34% para 67% em 2 meses."}]}, "full": {"src": "assets/videos/Videoaula_Completa_Kanban.mp4", "btn": "📚 Aula Completa (12 Slides · 4m02s)", "head": "📚 Formação Completa de Kanban (12 Slides · 4m02s · STATIK, WIP & Lei de Little)", "dl": "⬇️ Baixar Completa (2.89 MB)", "chaps": [{"slide": 1, "title": "S01 · O Que Realmente é o Método Kanban (Anderson, 2010)", "start": 0.0, "duration": 22.91, "takeaway": "Kanban é um método de mudança evolutiva sem choque: comece com o que você já faz hoje!"}, {"slide": 2, "title": "S02 · Os 9 Valores do Kanban (Essential Kanban Condensed)", "start": 22.91, "duration": 20.92, "takeaway": "9 Valores com Respeito ao centro: equilibrar demanda e capacidade sem microgerenciar pessoas."}, {"slide": 3, "title": "S03 · Os 6 Princípios Fundamentais (Mudança + Serviço)", "start": 43.83, "duration": 21.42, "takeaway": "Regra de ouro: gerencie o trabalho (filas e bloqueios), nunca microgerencie as pessoas!"}, {"slide": 4, "title": "S04 · As 6 Práticas Essenciais do Método Kanban", "start": 65.26, "duration": 19.34, "takeaway": "Sem Limite de WIP e Políticas Explícitas você não tem sistema puxado: tem só lista de tarefas!"}, {"slide": 5, "title": "S05 · Papéis de Fluxo: SRM, SDM e Flow Manager", "start": 84.59, "duration": 17.13, "takeaway": "SRM cuida da entrada certa (Demanda); SDM cuida da vazão rápida e limpa (Entrega)."}, {"slide": 6, "title": "S06 · As 3 Agendas Estratégicas do Kanban", "start": 101.72, "duration": 15.04, "takeaway": "3 Agendas: Sustentabilidade (Time) + Orientação a Serviços (Cliente) + Sobrevivência (Mercado)."}, {"slide": 7, "title": "S07 · Upstream, Downstream e o Commitment Point", "start": 116.76, "duration": 18.52, "takeaway": "Antes do Commitment Point existem Opções (Upstream); depois dele existe Compromisso de Entrega!"}, {"slide": 8, "title": "S08 · STATIK: Os 8 Passos para Desenhar um Sistema Kanban", "start": 135.28, "duration": 19.41, "takeaway": "STATIK: 8 passos sistêmicos para desenhar um Kanban sob medida a partir das insatisfações reais."}, {"slide": 9, "title": "S09 · Classes de Serviço e Custo do Atraso (Cost of Delay)", "start": 154.69, "duration": 18.16, "takeaway": "4 Classes de Serviço (Expedite, Data Fixa, Standard, Intangível) guiadas pelo Custo do Atraso."}, {"slide": 10, "title": "S10 · Lei de Little, Métricas de Fluxo e Simulação Monte Carlo", "start": 172.85, "duration": 20.13, "takeaway": "Lei de Little (Lead Time = WIP ÷ Throughput): menos WIP aberto = entregas muito mais rápidas!"}, {"slide": 11, "title": "S11 · Escalando Kanban: Largura, Altura e Profundidade", "start": 192.98, "duration": 16.62, "takeaway": "Escala orgânica em 3 Eixos: Largura (ponta a ponta), Altura (portfólio) e Profundidade (maturidade)."}, {"slide": 12, "title": "S12 · Casos Reais Comprovados (Encoparts & Aerosud) e Resumo", "start": 209.6, "duration": 22.7, "takeaway": "Cola Mental 9-6-6-3: 9 Valores • 6 Princípios • 6 Práticas • 3 Agendas (Eficiência Encoparts: 34%→67%!)."}]}}};
            if (hybridVideoConfigs[viewId]) {
                const cfg = hybridVideoConfigs[viewId];
                const fmtSec = (sec) => String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(Math.floor(sec % 60)).padStart(2, '0');
                const vidId = viewId + '-video';
                const gridId = viewId + '-chap-grid';
                const headId = viewId + '-vid-head';
                const dlId = viewId + '-vid-dl';
                const btnHfId = viewId + '-btn-hf';
                const btnFullId = viewId + '-btn-full';

                const vidBanner = document.createElement('div');
                vidBanner.style.cssText = 'margin-bottom:26px; background:#090e1c; border:1px solid #1e293b; border-radius:12px; overflow:hidden; box-shadow:0 8px 24px rgba(15,23,42,0.16);';
                vidBanner.innerHTML = `
                    <div style="padding:12px 18px; background:#0b1324; border-bottom:1px solid #1e293b; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">
                        <div style="display:flex; gap:8px; flex-wrap:wrap;">
                            <button id="${btnHfId}" type="button" style="background:${cfg.accent}; color:#fff; border:1px solid #38bdf8; padding:6px 13px; border-radius:8px; font-size:12px; font-weight:700; cursor:pointer;">${cfg.hf.btn}</button>
                            <button id="${btnFullId}" type="button" style="background:#162036; color:#cbd5e1; border:1px solid #334155; padding:6px 13px; border-radius:8px; font-size:12px; font-weight:700; cursor:pointer;">${cfg.full.btn}</button>
                        </div>
                        <a id="${dlId}" href="${cfg.hf.src}" download style="background:#10b981; color:#052e16; text-decoration:none; padding:5px 12px; border-radius:6px; font-size:12px; font-weight:800;">${cfg.hf.dl}</a>
                    </div>
                    <div id="${headId}" style="padding:8px 18px; background:#0f172a; border-bottom:1px solid #1e293b; font-size:12.5px; font-weight:700; color:#e2e8f0;">${cfg.hf.head}</div>
                    <video id="${vidId}" src="${cfg.hf.src}" controls preload="metadata" style="width:100%; display:block; background:#000; aspect-ratio:16/9;"></video>
                    <div style="padding:14px 16px; background:#0f172a; border-top:1px solid #1e293b;">
                        <div style="font-size:11.5px; font-weight:700; color:#94a3b8; text-transform:uppercase; margin-bottom:9px;">
                            📑 Índice Interativo (Clique para pular direto na explicação):
                        </div>
                        <div id="${gridId}" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(250px, 1fr)); gap:8px; max-height:240px; overflow-y:auto;"></div>
                    </div>
                `;
                contentArea.appendChild(vidBanner);

                const renderMode = (modeKey) => {
                    const m = cfg[modeKey];
                    const vEl = vidBanner.querySelector('#' + vidId);
                    const gEl = vidBanner.querySelector('#' + gridId);
                    const hEl = vidBanner.querySelector('#' + headId);
                    const dEl = vidBanner.querySelector('#' + dlId);
                    const bHf = vidBanner.querySelector('#' + btnHfId);
                    const bFl = vidBanner.querySelector('#' + btnFullId);
                    if (vEl && vEl.getAttribute('src') !== m.src) {
                        vEl.pause();
                        vEl.setAttribute('src', m.src);
                    }
                    if (hEl) hEl.textContent = m.head;
                    if (dEl) { dEl.href = m.src; dEl.textContent = m.dl; }
                    if (bHf) {
                        bHf.style.background = modeKey === 'hf' ? cfg.accent : '#162036';
                        bHf.style.color = modeKey === 'hf' ? '#fff' : '#cbd5e1';
                    }
                    if (bFl) {
                        bFl.style.background = modeKey === 'full' ? cfg.accent : '#162036';
                        bFl.style.color = modeKey === 'full' ? '#fff' : '#cbd5e1';
                    }
                    if (gEl) {
                        gEl.innerHTML = m.chaps.map(ch => `
                            <button type="button" data-seek="${ch.start}" style="text-align:left; background:#162036; border:1px solid #293856; border-radius:8px; padding:8px 10px; color:#e2e8f0; cursor:pointer; font-size:12px;">
                                <div style="font-weight:700; color:#f8fafc;"><span style="font-family:monospace; color:#38bdf8; margin-right:6px;">${fmtSec(ch.start)}</span>${ch.title}</div>
                                <div style="color:#94a3b8; font-size:11px; margin-top:2px;">${ch.takeaway}</div>
                            </button>
                        `).join('');
                        gEl.querySelectorAll('button[data-seek]').forEach(btn => {
                            btn.addEventListener('click', () => {
                                const sec = parseFloat(btn.getAttribute('data-seek')) || 0;
                                if (vEl) { vEl.currentTime = sec + 0.05; vEl.play().catch(() => {}); }
                            });
                        });
                    }
                };

                vidBanner.querySelector('#' + btnHfId).addEventListener('click', () => renderMode('hf'));
                vidBanner.querySelector('#' + btnFullId).addEventListener('click', () => renderMode('full'));
                renderMode('hf');
            }

            layout.appendChild(sidebar);
            layout.appendChild(contentArea);
            container.appendChild(layout);

            let firstPage = true;

            sectionsToExtract.forEach((item, index) => {
                const wrapper = document.createElement('div');
                wrapper.className = 'section-group sub-page';
                wrapper.id = 'sub-topic-' + index;
                wrapper.style.display = firstPage ? 'block' : 'none';
                
                let hasContent = false;

                // Aggregate parts
                item.parts.forEach(part => {
                    const sectionHtml = doc.getElementById(part.id);
                    if(sectionHtml) {
                        hasContent = true;
                        sectionHtml.classList.remove('active');
                        sectionHtml.style.display = 'block';

                        const partContainer = document.createElement('div');
                        partContainer.className = 'aggregated-part';
                        
                        // Context Badge
                        const badge = document.createElement('div');
                        badge.className = 'context-badge';
                        badge.innerHTML = `<span>📌 Origem:</span> <strong>${part.context}</strong>`;
                        partContainer.appendChild(badge);

                        // Content
                        const contentWrapper = document.createElement('div');
                        contentWrapper.innerHTML = sectionHtml.innerHTML;
                        partContainer.appendChild(contentWrapper);

                        wrapper.appendChild(partContainer);
                    }
                });

                if(hasContent) {
                    if (window.mountSubtopicMemorex) {
                        window.mountSubtopicMemorex(wrapper, item.title, item.parts[0] && item.parts[0].id, viewId);
                    }
                    contentArea.appendChild(wrapper);

                    // Create nav button
                    const btn = document.createElement('button');
                    btn.className = 'kb-nav-btn' + (firstPage ? ' active' : '');
                    btn.innerText = item.title;
                    btn.onclick = () => {
                        // Hide all pages in this section
                        contentArea.querySelectorAll('.sub-page').forEach(p => p.style.display = 'none');
                        // Deactivate all buttons
                        sidebar.querySelectorAll('.kb-nav-btn').forEach(b => b.classList.remove('active'));
                        // Activate current
                        btn.classList.add('active');
                        wrapper.style.display = 'block';
                        // Scroll to top of content
                        contentArea.scrollTop = 0;
                    };

                    sidebar.appendChild(btn);
                    firstPage = false;
                }
            });

            if(sidebar.innerHTML === '') {
                container.innerHTML = '<p>Conteúdo não encontrado ou em extração.</p>';
            }
        };

        // Popula as views
        extractSection('ng-scrumban', 'kb-scrumban');
        extractSection('ng-elite', 'kb-elite');
        extractSection('kb-arquitetura-ia', 'kb-arquitetura-ia');
        extractSection('kb-agil', 'kb-agil');
        extractSection('kb-kanban', 'kb-kanban');
        extractSection('kb-scrum', 'kb-scrum');
        extractSection('kb-po', 'kb-po');
        extractSection('kb-apresentacao', 'kb-apresentacao');
        extractSection('kb-metricas', 'kb-metricas');


        extractSection('kb-tfs', 'kb-tfs');

    } catch (error) {
        console.error('Erro ao carregar o conteúdo HTML:', error);
        document.querySelectorAll('.kb-content-container').forEach(el => {
            el.innerHTML = '<div class="alert alert-danger">Erro ao carregar os dados de contexto. Verifique se o arquivo está na pasta correta.</div>';
        });
    }
}











function initSkillsView() {
    if (typeof skillsData === 'undefined' || !window.createStandardToolView) return;

    const normalizedSkillsData = {};
    for (const [cat, list] of Object.entries(skillsData)) {
        normalizedSkillsData[cat] = list.map(s => {
            const path = s.path && !s.path.startsWith('flowgrammers-skills-main') 
                ? 'flowgrammers-skills-main/flowgrammers-skills-main/' + s.path 
                : s.path;
            return {
                ...s,
                path: path
            };
        });
    }

    window.createStandardToolView({
        containerId: 'skills-view',
        title: 'Flowgrammers Skills',
        badge: 'Engineering Skills Suite',
        icon: '💻',
        tagline: 'Biblioteca de centenas de playbooks de engenharia para Claude Code, Cursor e Windsurf',
        description: 'As <strong>Flowgrammers Skills</strong> são manuais avançados de instrução (arquivos <code>.md</code>). Ao referenciar esses playbooks no seu prompt ou ambiente local, o assistente adota diretrizes e melhores práticas comprovadas de engenharia de software.',
        themeColor: '#ec4899',
        themeGradient: 'linear-gradient(135deg, #500724 0%, #0f172a 60%, #1e1b4b 100%)',
        commandPrefix: '/read',
        itemType: 'Flowgrammers Skills',
        pills: [
            { text: '💻 Centenas de Skills Ativas' },
            { text: '🧩 Claude Code & Cursor' },
            { text: '🛡️ Engenharia Disciplinada' },
            { text: '⚡ Otimização & Refatoração' }
        ],
        tabs: [
            { id: 'all', label: '🌟 Todas as Skills' }
        ],
        data: normalizedSkillsData
    });
}

// --- INJETADO PARA SIMULADOR KIRO ---
window.kiroSim = {
      currentStep: 0,
      columns: [
        { id: 'c1', name: 'New' },
        { id: 'c2', name: 'Ref. Funcional (IA)' },
        { id: 'c3', name: 'Ag. Ref Técnico' },
        { id: 'c4', name: 'Em Ref. (IA)' },
        { id: 'c5', name: 'Aguardando PO' },
        { id: 'c6', name: 'Em Dev (IA)' },
        { id: 'c7', name: 'Em Teste (IA)' },
        { id: 'c8', name: 'Ag. PO (Final)' },
        { id: 'c9', name: 'Lib. Instalar' },
        { id: 'c10', name: 'Done' }
      ],
      steps: [
        { col: 0, cmd: "# Ambiente Kiro Idle", out: "<span style='color:#6b7280;'>// O PO acaba de criar a ideia bruta no TFS.</span><br><span style='color:#6b7280;'>// O Kiro aguarda o item ser puxado para a esteira (Pull).</span>" },
        { col: 1, cmd: "> kiro run ecc/blueprint --work-item=101", out: "<span style='color:#3b82f6;'>[MCP TFS]</span> Lendo Descrição do Work Item 101...<br><span style='color:#a855f7;'>[Steering]</span> Aplicando Política: 'Gerar PRD e Critérios BDD'. <a href='javascript:void(0)' onclick='openInfoModalDirect(&quot;skills/refinamento/SKILL&quot;)' style='color:#fde047; text-decoration:underline;'>[Ver Skill]</a><br><span style='color:#10b981;'>[Kiro]</span> Artefato 'PRD.md' gerado.<br><span style='color:#3b82f6;'>[MCP TFS]</span> PATCH System.State = 'Aguardando Refinamento Técnico'" },
        { col: 2, cmd: "# Fila de Transição", out: "<span style='color:#6b7280;'>// O card está em uma fila (buffer). A IA terminou o trabalho funcional.</span><br><span style='color:#6b7280;'>// O Kiro Architect aguarda capacidade para puxar.</span>" },
        { col: 3, cmd: "> kiro run ecc/architecture-decision-records --work-item=101", out: "<span style='color:#3b82f6;'>[MCP TFS]</span> Lendo PRD.md...<br><span style='color:#10b981;'>[Kiro]</span> Artefato 'Design_Spec.md' gerado. <a href='javascript:void(0)' onclick='openInfoModalDirect(&quot;skills/arquitetura/SKILL&quot;)' style='color:#fde047; text-decoration:underline;'>[Ver Skill]</a><br><span style='color:#3b82f6;'>[MCP TFS]</span> Quebrando Work Item 101 em 3 sub-tasks.<br><span style='color:#3b82f6;'>[MCP TFS]</span> PATCH System.State = 'Aguardando Avaliação PO'" },
        { col: 4, cmd: "@Kiro, aprovar spec.", out: "<span style='color:#f59e0b;'>[Gate Humano]</span> O Kiro parou de processar.<br><span style='color:#a855f7;'>[Usuário]</span> Digita '/approve'.<br><span style='color:#3b82f6;'>[MCP TFS]</span> Movendo para 'Em Desenvolvimento'." },
        { col: 5, cmd: "> kiro run ecc/tdd-workflow", out: "<span style='color:#ef4444;'>[Kiro Test]</span> Executando login.spec.ts -> <b>FALHA</b>.<br><span style='color:#10b981;'>[Kiro Code]</span> Implementando login.ts -> <b>PASSOU</b>. <a href='javascript:void(0)' onclick='openInfoModalDirect(&quot;skills/engenheiro-software/SKILL&quot;)' style='color:#fde047; text-decoration:underline;'>[Ver Skill]</a><br><span style='color:#eab308;'>[Git]</span> Commit automático: 'feat: add OTP login'.<br><span style='color:#3b82f6;'>[MCP TFS]</span> PATCH System.State = 'Em Teste'." },
        { col: 6, cmd: "> kiro run ecc/security-review", out: "<span style='color:#10b981;'>[Kiro QA]</span> Executando testes E2E.<br><span style='color:#a855f7;'>[Kiro Security]</span> Scan OWASP: 0 vulnerabilidades. <a href='javascript:void(0)' onclick='openInfoModalDirect(&quot;skills/engenharia-qa/SKILL&quot;)' style='color:#fde047; text-decoration:underline;'>[Ver Skill]</a><br><span style='color:#3b82f6;'>[MCP TFS]</span> Inserindo evidências no Test Plan.<br><span style='color:#3b82f6;'>[MCP TFS]</span> PATCH System.State = 'Aguardando Avaliação PO'." },
        { col: 7, cmd: "@Kiro, aprovar QA.", out: "<span style='color:#f59e0b;'>[Gate Final]</span> O PO analisa evidências.<br><span style='color:#a855f7;'>[Usuário]</span> Digita '/approve-deploy'.<br><span style='color:#3b82f6;'>[MCP TFS]</span> PATCH System.State = 'Liberado para Instalar'." },
        { col: 8, cmd: "# Azure Pipelines Trigger", out: "<span style='color:#10b981;'>[Pipeline]</span> Gatilho detectado via Webhook.<br><span style='color:#6b7280;'>// Pipeline executando build e deploy.</span><br><span style='color:#3b82f6;'>[MCP TFS]</span> Ao sucesso do deploy, move para 'Done'." },
        { col: 9, cmd: "# Concluído", out: "<span style='color:#10b981;'>✅ Ciclo de vida encerrado.</span><br><span style='color:#6b7280;'>// Métricas de Lead Time registradas nativamente no TFS.</span>" }
      ],
      init() {
        const board = document.getElementById('sim-board');
        if(!board) return;
        board.innerHTML = '';
        this.columns.forEach((c, idx) => {
          board.innerHTML += `
            <div class="sim-col ${idx===this.currentStep ? 'active-col' : ''}" id="col-${idx}">
              <div class="sim-col-title">${c.name}</div>
              ${idx === this.currentStep ? this.getCardHTML() : ''}
            </div>
          `;
        });
        this.renderTerminal();
        this.updateButtons();
      },
      getCardHTML() {
        return `
          <div class="sim-card" id="simulated-card">
            <div style="font-size:10px; color:#94a3b8;">ID: #101</div>
            <strong>Login via OTP</strong>
            <div class="tag">AI-Guided</div>
          </div>
        `;
      },
      renderTerminal() {
        const step = this.steps[this.currentStep];
        document.getElementById('sim-step-num').innerText = (this.currentStep + 1);
        document.getElementById('sim-terminal').innerHTML = `
          <div style="color:#fde047; margin-bottom:10px;">${step.cmd}</div>
          <div>${step.out}</div>
        `;
      },
      updateButtons() {
        const btnNext = document.getElementById('btn-next-step');
        const btnPrev = document.getElementById('btn-prev-step');
        
        if(this.currentStep === this.steps.length - 1) {
          btnNext.innerText = "✅ Concluído";
          btnNext.style.background = "#10b981";
          btnNext.disabled = true;
          btnNext.style.opacity = "0.5";
        } else {
          btnNext.innerText = "▶ Próximo Passo";
          btnNext.style.background = "#3b82f6";
          btnNext.disabled = false;
          btnNext.style.opacity = "1";
        }

        if(this.currentStep === 0) {
          btnPrev.disabled = true;
          btnPrev.style.opacity = "0.5";
        } else {
          btnPrev.disabled = false;
          btnPrev.style.opacity = "1";
        }
      },
      nextStep() {
        if (this.currentStep >= this.steps.length - 1) return;
        this.currentStep++;
        this.init(); // re-render
      },
      prevStep() {
        if (this.currentStep <= 0) return;
        this.currentStep--;
        this.init(); // re-render
      },
      resetStep() {
        this.currentStep = 0;
        this.init();
      }
    };

// Auto-init when DOM is ready and elements exist
setInterval(() => {
  if(document.getElementById('sim-board') && !window.kiroSim._initialized) {
    window.kiroSim.init();
    window.kiroSim._initialized = true;
  }
}, 1000);

/* =========================================================================
   Orchestrator vs Worker Simulator Logic
   ========================================================================= */
let simTimeout1, simTimeout2, simTimeout3, simTimeout4, simTimeout5, simTimeout6, simTimeout7;

window.resetOrchestratorSim = function() {
    clearTimeout(simTimeout1); clearTimeout(simTimeout2); clearTimeout(simTimeout3); clearTimeout(simTimeout4); clearTimeout(simTimeout5); clearTimeout(simTimeout6); clearTimeout(simTimeout7);
    const humBox = document.getElementById('sim-hum-box');
    const orqBox = document.getElementById('sim-orq-box');
    const wrkBox = document.getElementById('sim-wrk-box');
    if(!orqBox || !wrkBox || !humBox) return;

    humBox.style.borderColor = '#334155';
    humBox.style.boxShadow = 'none';
    orqBox.style.borderColor = '#334155';
    orqBox.style.boxShadow = 'none';
    wrkBox.style.borderColor = '#334155';
    wrkBox.style.boxShadow = 'none';
    
    document.getElementById('sim-arrow-right-1').style.opacity = '0.2';
    document.getElementById('sim-arrow-left-1').style.opacity = '0.2';
    document.getElementById('sim-arrow-right-2').style.opacity = '0.2';
    document.getElementById('sim-arrow-left-2').style.opacity = '0.2';
    
    document.getElementById('sim-hum-log').innerHTML = '> Pensando...';
    document.getElementById('sim-hum-log').style.color = '#a855f7';
    document.getElementById('sim-orq-log').innerHTML = '> Aguardando comandos...';
    document.getElementById('sim-orq-log').style.color = '#10b981';
    document.getElementById('sim-wrk-log').innerHTML = '> Dormindo...';
    document.getElementById('sim-wrk-log').style.color = '#3b82f6';
};

window.startOrchestratorSim = function() {
    window.resetOrchestratorSim();
    
    const humBox = document.getElementById('sim-hum-box');
    const humLog = document.getElementById('sim-hum-log');
    const orqBox = document.getElementById('sim-orq-box');
    const orqLog = document.getElementById('sim-orq-log');
    const wrkBox = document.getElementById('sim-wrk-box');
    const wrkLog = document.getElementById('sim-wrk-log');
    
    const aR1 = document.getElementById('sim-arrow-right-1');
    const aL1 = document.getElementById('sim-arrow-left-1');
    const aR2 = document.getElementById('sim-arrow-right-2');
    const aL2 = document.getElementById('sim-arrow-left-2');

    if(!orqBox) return;

    // Step 1: Humano escreve a tarefa
    humBox.style.borderColor = '#a855f7';
    humBox.style.boxShadow = '0 0 15px rgba(168,85,247,0.3)';
    humLog.innerHTML = '> Escrevendo PRD no TFS...<br>> Feature: "Criar Tela de Login"<br>> Acionando terminal: `kiro run`';

    // Step 2: Humano manda pro Kiro
    simTimeout1 = setTimeout(() => {
        aR1.style.opacity = '1';
        humLog.innerHTML += '<br><br>> [ENVIANDO] Demanda para o Orquestrador...';
    }, 2000);

    // Step 3: Kiro recebe e atua como Arquiteto
    simTimeout2 = setTimeout(() => {
        aR1.style.opacity = '0.2';
        humBox.style.borderColor = '#334155';
        humBox.style.boxShadow = 'none';
        
        orqBox.style.borderColor = '#10b981';
        orqBox.style.boxShadow = '0 0 15px rgba(16,185,129,0.3)';
        orqLog.innerHTML = '> Lendo TFS...<br>> [SKILL: Arquiteto] Gerando spec.md<br>> Quebrando em 2 Tasks:<br>1. Auth API<br>2. React Form<br>> [Harness] Chamando Claude Code';
    }, 3500);

    // Step 4: Kiro delega pro Claude
    simTimeout3 = setTimeout(() => {
        aR2.style.opacity = '1';
        orqLog.innerHTML += '<br><br>> [DELEGANDO] Task 1: Auth API...';
    }, 6000);

    // Step 5: Claude tenta codar e falha
    simTimeout4 = setTimeout(() => {
        aR2.style.opacity = '0.2';
        orqBox.style.borderColor = '#334155';
        orqBox.style.boxShadow = 'none';
        
        wrkBox.style.borderColor = '#3b82f6';
        wrkBox.style.boxShadow = '0 0 15px rgba(59,130,246,0.3)';
        wrkLog.innerHTML = '> [SKILL: Coder TDD] Lendo spec.md<br>> Rodando testes...<br>> <span style="color:#ef4444;">ERRO: module bcrypt missing</span><br>> Devolvendo para Kiro.';
        aL2.style.opacity = '1';
    }, 8000);

    // Step 6: Kiro resolve e manda de novo
    simTimeout5 = setTimeout(() => {
        aL2.style.opacity = '0.2';
        wrkBox.style.borderColor = '#334155';
        wrkBox.style.boxShadow = 'none';
        
        orqBox.style.borderColor = '#f59e0b';
        orqBox.style.boxShadow = '0 0 15px rgba(245,158,11,0.3)';
        orqLog.innerHTML = '> [ANALISANDO ERRO]<br>> Solução encontrada.<br>> [DELEGANDO] Rode `npm i bcrypt` e prossiga.';
        aR2.style.opacity = '1';
    }, 11000);

    // Step 7: Claude finaliza e devolve pro Kiro
    simTimeout6 = setTimeout(() => {
        aR2.style.opacity = '0.2';
        orqBox.style.borderColor = '#334155';
        orqBox.style.boxShadow = 'none';
        
        wrkBox.style.borderColor = '#10b981';
        wrkBox.style.boxShadow = '0 0 15px rgba(16,185,129,0.3)';
        wrkLog.style.color = '#10b981';
        wrkLog.innerHTML = '> `npm i bcrypt` executado.<br>> Testes passando ✅<br>> Commit efetuado.<br>> [DEVOLVENDO] Task 1 Completa.';
        aL2.style.opacity = '1';
    }, 14000);
    
    // Step 8: Kiro devolve pro Humano
    simTimeout7 = setTimeout(() => {
        aL2.style.opacity = '0.2';
        wrkBox.style.borderColor = '#334155';
        wrkBox.style.boxShadow = 'none';
        
        orqBox.style.borderColor = '#10b981';
        orqBox.style.boxShadow = '0 0 15px rgba(16,185,129,0.3)';
        orqLog.innerHTML = '> [SKILL: Arquiteto] Validando código.<br>> PR gerado.<br>> Atualizando TFS para "Code Review".';
        
        aL1.style.opacity = '1';
        
        setTimeout(() => {
            orqBox.style.borderColor = '#334155';
            orqBox.style.boxShadow = 'none';
            humBox.style.borderColor = '#10b981';
            humBox.style.boxShadow = '0 0 15px rgba(16,185,129,0.3)';
            humLog.style.color = '#10b981';
            humLog.innerHTML = '> Slack: "Chefe, Tela de Login PR enviado!"<br>> Fluxo concluído ✅';
        }, 2000);
    }, 17000);
};

// ==========================================
// REPLENISHMENT SIMULATOR LOGIC
// ==========================================
const repScenarios = [
    {
        title: "Cenário 1: Fome de Downstream",
        board: {
            upstream: ["Épico A", "Épico B", "Épico C"],
            refinement: ["Story 1 (Ready)", "Story 2 (Ready)", "Story 3 (Ready)"],
            readyForDev: ["Story 4"], // Limite 4
            inProgress: ["Story 5"],
            done: ["Story 6", "Story 7", "Story 8", "Story 9"]
        },
        question: "A coluna 'Ready for Dev' (Limite: 4) tem apenas 1 item. A coluna In Progress está tranquila. O que o Flow Master deve fazer agora?",
        options: [
            "Aguardar a próxima Sprint Planning.",
            "Puxar desenvolvedores para ajudar no Refinamento.",
            "Disparar o gatilho do Replenishment imediatamente."
        ],
        correctAnswer: 2,
        explanation: "Exato! O Replenishment não tem data marcada, ele ocorre por 'gatilho'. Como a fila principal de Dev baixou drasticamente do limite (fome), o time deve parar e fazer o Replenishment."
    },
    {
        title: "Cenário 2: O Gargalo no Meio do Fluxo",
        board: {
            upstream: ["Épico D"],
            refinement: ["Story 10", "Story 11"],
            readyForDev: ["Story 12", "Story 13", "Story 14", "Story 15"], // Limite 4 (Cheio)
            inProgress: ["Story 16", "Story 17", "Story 18", "Story 19", "Story 20"], // Limite 3 (Estourado)
            done: ["Story 21"]
        },
        question: "Ready for Dev está cheia (4/4). In Progress está lotada e bloqueada (5/3). Devemos fazer Replenishment para não faltar trabalho futuro?",
        options: [
            "Sim. A esteira não pode parar, o PO precisa priorizar os próximos.",
            "Não. O time deve fazer Swarming (mutirão) para esvaziar o 'In Progress'.",
            "Sim, mas puxando tarefas técnicas em vez de produto."
        ],
        correctAnswer: 1,
        explanation: "Stop starting, start finishing! Fazer Replenishment agora só vai empurrar mais cartões contra um gargalo que já está entupido."
    },
    {
        title: "Cenário 3: Fome de Upstream",
        board: {
            upstream: ["Ideia 1", "Ideia 2"],
            refinement: [], // Vazio!
            readyForDev: ["Story 22"], // Limite 4 (Quase vazio)
            inProgress: ["Story 23", "Story 24"],
            done: ["Story 25", "Story 26"]
        },
        question: "Ready for Dev está acabando e pedindo Replenishment. Porém, não há NADA na coluna de Refinamento pronto. O que fazer na cerimônia?",
        options: [
            "Puxar as Ideias direto do Upstream para o Dev e o time descobre codando.",
            "Acionar o Kiro e o PO urgentemente para Discovery e fatiamento. O Dev terá que focar em dívida técnica ou ajudar o PO por ora.",
            "Fazer o Replenishment normalmente e deixar a coluna vazia."
        ],
        correctAnswer: 1,
        explanation: "Sem itens prontos (DoR), puxar pro Dev é suicídio. A falta de Upstream exige que o fluxo inteiro se desloque para a esquerda temporariamente para reabastecer a 'fábrica'."
    }
];

let currentRepScenario = 0;

window.loadReplenishmentScenario = function() {
    const s = repScenarios[currentRepScenario];
    
    const titleEl = document.getElementById('rep-sim-title');
    if(!titleEl) return; // Se a página ainda não foi carregada
    
    // Atualizar título e pergunta
    titleEl.innerText = s.title;
    document.getElementById('rep-sim-question').innerText = s.question;
    document.getElementById('rep-sim-feedback').style.display = 'none';

    // Limpar colunas e preencher
    const cols = ['upstream', 'refinement', 'readyForDev', 'inProgress', 'done'];
    cols.forEach(col => {
        const el = document.getElementById('rep-col-' + col);
        if(el) {
            el.innerHTML = '';
            s.board[col].forEach(card => {
                el.innerHTML += '<div style="background:#fff; color:#0f172a; padding:8px; border-radius:4px; margin-bottom:8px; font-size:12px; font-weight:bold; box-shadow:0 1px 3px rgba(0,0,0,0.2); border-left:4px solid #38bdf8;">' + card + '</div>';
            });
        }
    });

    // Limpar e preencher botões de resposta
    const optsDiv = document.getElementById('rep-sim-options');
    optsDiv.innerHTML = '';
    s.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.innerText = opt;
        btn.style.cssText = 'display:block; width:100%; text-align:left; padding:12px; margin-bottom:10px; background:#1e293b; color:#f8fafc; border:1px solid #334155; border-radius:6px; cursor:pointer; transition:all 0.2s; font-size:14px;';
        btn.onmouseover = () => btn.style.background = '#334155';
        btn.onmouseout = () => btn.style.background = '#1e293b';
        btn.onclick = () => window.checkReplenishmentAnswer(idx);
        optsDiv.appendChild(btn);
    });
};

window.checkReplenishmentAnswer = function(answerIdx) {
    const s = repScenarios[currentRepScenario];
    const fb = document.getElementById('rep-sim-feedback');
    fb.style.display = 'block';
    
    if(answerIdx === s.correctAnswer) {
        fb.style.background = '#064e3b';
        fb.style.borderColor = '#059669';
        fb.innerHTML = '<strong>✅ Correto!</strong><br><br>' + s.explanation;
    } else {
        fb.style.background = '#7f1d1d';
        fb.style.borderColor = '#dc2626';
        fb.innerHTML = '<strong>❌ Incorreto.</strong> Tente pensar de forma sistêmica. Lembre-se das regras de puxada do Kanban.';
    }
};

window.nextReplenishmentScenario = function() {
    currentRepScenario = (currentRepScenario + 1) % repScenarios.length;
    window.loadReplenishmentScenario();
};
