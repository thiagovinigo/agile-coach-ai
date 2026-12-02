// Modern Tool-View Architecture for ALL Base de Conhecimento modules backed by contexto/scrumban_guia.html
(function () {
    const KANBAN_HF_CHAPS = [
        { slide: 1, title: "Ato 01 · Mito dos Post-its vs. Mudança Evolutiva (Anderson)", start: 0.0, takeaway: "Comece com o que você faz hoje: zero ruptura de cargos e foco onde o valor trava." },
        { slide: 2, title: "Ato 02 · Quadro Puxado Vivo: Limite de WIP 2/2 em Movimento", start: 17.7, takeaway: "Veja o excesso de WIP travar o quadro e o card concluído puxar o próximo da fila!" },
        { slide: 3, title: "Ato 03 · Lei de Little (WIP ÷ Throughput) & Case Encoparts", start: 37.15, takeaway: "Gráfico animado real: eficiência de fluxo saltando de 34% para 67% em 2 meses." }
    ];
    const KANBAN_FULL_CHAPS = [
        { slide: 1, title: "S01 · O Que Realmente é o Método Kanban (Anderson, 2010)", start: 0.0, takeaway: "Kanban é um método de mudança evolutiva sem choque: comece com o que você já faz hoje!" },
        { slide: 2, title: "S02 · Os 9 Valores do Kanban (Essential Kanban Condensed)", start: 22.91, takeaway: "9 Valores com Respeito ao centro: equilibrar demanda e capacidade sem microgerenciar pessoas." },
        { slide: 3, title: "S03 · Os 6 Princípios Fundamentais (Mudança + Serviço)", start: 43.83, takeaway: "Regra de ouro: gerencie o trabalho (filas e bloqueios), nunca microgerencie as pessoas!" },
        { slide: 4, title: "S04 · As 6 Práticas Essenciais do Método Kanban", start: 65.26, takeaway: "Sem Limite de WIP e Políticas Explícitas você não tem sistema puxado: tem só lista de tarefas!" },
        { slide: 5, title: "S05 · Papéis de Fluxo: SRM, SDM e Flow Manager", start: 84.59, takeaway: "SRM cuida da entrada certa (Demanda); SDM cuida da vazão rápida e limpa (Entrega)." },
        { slide: 6, title: "S06 · As 3 Agendas Estratégicas do Kanban", start: 101.72, takeaway: "3 Agendas: Sustentabilidade (Time) + Orientação a Serviços (Cliente) + Sobrevivência (Mercado)." },
        { slide: 7, title: "S07 · Upstream, Downstream e o Commitment Point", start: 116.76, takeaway: "Antes do Commitment Point existem Opções (Upstream); depois dele existe Compromisso de Entrega!" },
        { slide: 8, title: "S08 · STATIK: Os 8 Passos para Desenhar um Sistema Kanban", start: 135.28, takeaway: "STATIK: 8 passos sistêmicos para desenhar um Kanban sob medida a partir das insatisfações reais." },
        { slide: 9, title: "S09 · Classes de Serviço e Custo do Atraso (Cost of Delay)", start: 154.69, takeaway: "4 Classes de Serviço (Expedite, Data Fixa, Standard, Intangível) guiadas pelo Custo do Atraso." },
        { slide: 10, title: "S10 · Lei de Little, Métricas de Fluxo e Simulação Monte Carlo", start: 172.85, takeaway: "Lei de Little (Lead Time = WIP ÷ Throughput): menos WIP aberto = entregas muito mais rápidas!" },
        { slide: 11, title: "S11 · Escalando Kanban: Largura, Altura e Profundidade", start: 192.98, takeaway: "Escala orgânica em 3 Eixos: Largura (ponta a ponta), Altura (portfólio) e Profundidade (maturidade)." },
        { slide: 12, title: "S12 · Casos Reais Comprovados (Encoparts & Aerosud) e Resumo", start: 209.6, takeaway: "Cola Mental 9-6-6-3: 9 Valores • 6 Princípios • 6 Práticas • 3 Agendas (Encoparts: 34%→67%!)." }
    ];

    function buildPartHtml(doc, parts) {
        let html = '';
        let previewDesc = '';
        parts.forEach(part => {
            const el = doc.getElementById(part.id);
            if (!el) return;
            const clone = el.cloneNode(true);
            clone.classList.remove('active');
            clone.style.display = 'block';
            if (!previewDesc) {
                const firstP = clone.querySelector('p');
                if (firstP) previewDesc = firstP.textContent.replace(/\s+/g, ' ').trim().slice(0, 140);
            }
            html += `<div class="aggregated-part" style="margin-bottom:24px;"><div class="context-badge" style="margin-bottom:12px;"><span>📌 Origem:</span> <strong>${part.context}</strong></div>${clone.innerHTML}</div>`;
        });
        return { html, previewDesc };
    }

    function buildCategorizedData(doc, categoriesSpec) {
        const result = {};
        Object.keys(categoriesSpec).forEach(catName => {
            const items = [];
            categoriesSpec[catName].forEach((entry, idx) => {
                if (entry.videoUrl) {
                    items.push(entry);
                    return;
                }
                const { html, previewDesc } = buildPartHtml(doc, entry.parts);
                if (!html) return;
                items.push({
                    id: (entry.parts[0] && entry.parts[0].id) || ('kb-item-' + idx),
                    subtopicId: entry.parts[0] && entry.parts[0].id,
                    title: entry.title,
                    icon: entry.icon || '📘',
                    description: entry.desc || previewDesc || `Guia aprofundado sobre ${entry.title}.`,
                    rawHtml: html
                });
            });
            if (items.length) result[catName] = items;
        });
        return result;
    }

    function cheatsheetCard(title, subtitle, accent, blocks) {
        return `
            <div style="padding:10px 20px 40px; background:#fff; min-height:100%; border-radius:12px;">
                <div style="margin-bottom:24px; border-bottom:2px solid #e2e8f0; padding-bottom:16px;">
                    <h2 style="color:#0f172a; margin:0 0 6px 0;">${title}</h2>
                    <p style="color:#64748b; margin:0; font-size:15px;">${subtitle}</p>
                </div>
                ${blocks.map(b => `
                    <div class="ruflo-cheatsheet-card" style="border-left: 4px solid ${b.color || accent};">
                        <div class="ruflo-cheatsheet-title">${b.heading}</div>
                        <pre class="tool-code-block"><code>${b.code}</code></pre>
                    </div>
                `).join('')}
            </div>
        `;
    }

    window.initModernKbViews = function (doc) {
        if (!doc || !window.createStandardToolView) return;

        // 1. GUIA KANBAN
        window.createStandardToolView({
            containerId: 'kanban-view',
            kbColorKey: 'kb-kanban',
            cleanKbHeader: true,
            enablePerItemInfographic: true,
            title: 'Guia Kanban — Método Completo (Kanban University)',
            badge: '9 Valores · 6 Princípios · 6 Práticas · 3 Agendas',
            icon: '🩵',
            tagline: 'Método de mudança evolutiva sem choque — Pull Flow, Limite de WIP, STATIK, Classes de Serviço e Lei de Little',
            description: 'Guia definitivo do <strong>Método Kanban (David J. Anderson &amp; Mike Burrows)</strong> no padrão das ferramentas do portal: <strong>Infográfico &amp; Memorex 9-6-6-3</strong>, <strong>Vídeo Motion 30fps (HyperFrames) + Formação 12 Slides</strong> e <strong>Infográfico SVG individual em cada um dos 11 tópicos</strong>.',
            themeColor: '#0ea5e9',
            themeGradient: 'linear-gradient(135deg, #082f49 0%, #0f172a 58%, #0c4a6e 100%)',
            itemType: 'Guia Kanban',
            pills: [
                { text: '🧠 Infográfico & Memorex 9-6-6-3' },
                { text: '🎬 Vídeo Motion 30fps (0m54s)' },
                { text: '📚 Formação Completa (12 Slides)' },
                { text: '🧩 STATIK (8 Passos)' },
                { text: '📐 Lei de Little & Monte Carlo' }
            ],
            tabs: [
                { id: 'memorex', label: '🧠 Infográfico, Highlights & Memorex' },
                { id: 'all', label: '🌟 Guia Completo (13)' },
                { id: '0. Vídeo-Aulas', label: '🎬 Vídeo-Aulas (2)' },
                { id: '1. Fundamentos', label: '💎 Fundamentos (3)' },
                { id: '2. Práticas', label: '🛠️ Práticas & STATIK (4)' },
                { id: '3. Métricas', label: '📊 Classes, Little & Escala (4)' },
                { id: 'cheatsheet', label: '⚡ Cheatsheet 9-6-6-3' }
            ],
            data: buildCategorizedData(doc, {
                '0. Vídeo-Aulas Narradas (Híbrido)': [
                    {
                        id: 'kanban-video-motion',
                        title: '🎬 Quadro Puxado Vivo Motion 30fps (HyperFrames · 0m54s)',
                        icon: '🎬',
                        videoUrl: 'assets/videos/Videoaula_Kanban_HyperFrames.mp4',
                        chapters: KANBAN_HF_CHAPS,
                        description: 'Resumo cinematográfico 30fps com quadro Kanban vivo travando WIP em 2/2, Lei de Little e gráfico animado da Encoparts (34% → 67%).',
                        rawHtml: '<p style="color:#334155;">Assista acima ao resumo animado 30fps com voz bilíngue mostrando na prática um <strong>Pull System com Limite de WIP 2/2</strong> e a Lei de Little.</p>'
                    },
                    {
                        id: 'kanban-video-completo',
                        title: '📚 Formação Completa de Kanban (12 Slides · 3m54s)',
                        icon: '📚',
                        videoUrl: 'assets/videos/Videoaula_Completa_Kanban.mp4',
                        chapters: KANBAN_FULL_CHAPS,
                        description: 'Formação completa cobrindo todas as 12 seções do Guia Kanban com voz neural bilíngue e salto por capítulo.',
                        rawHtml: '<p style="color:#334155;">Clique em qualquer capítulo acima do player para pular direto ao tópico desejado da formação completa de Kanban.</p>'
                    }
                ],
                '1. Fundamentos (Valores & Princípios)': [
                    { title: 'O que é Kanban', icon: '🩵', parts: [{ id: 's-kanban', context: 'Guia Profundo' }] },
                    { title: 'Os 9 Valores', icon: '💎', parts: [{ id: 's-kanban-valores', context: 'Essential Kanban Condensed' }] },
                    { title: 'Os 6 Princípios', icon: '⚙️', parts: [{ id: 's-kanban-principios', context: 'Mudança + Serviço' }] }
                ],
                '2. Práticas, Fluxo & STATIK': [
                    { title: 'As 6 Práticas & Papéis do Fluxo', icon: '🛠️', parts: [{ id: 's-kanban-praticas', context: 'Guia Profundo' }, { id: 's-kanban-papeis', context: 'Papéis KMM' }] },
                    { title: 'As 3 Agendas', icon: '🎯', parts: [{ id: 's-kanban-agendas', context: 'Estratégia Kanban' }] },
                    { title: 'Upstream & Downstream', icon: '⬆️', parts: [{ id: 's-kanban-upstream', context: 'Discovery → Delivery' }] },
                    { title: 'O Framework STATIK', icon: '🧩', parts: [{ id: 's-kanban-statik', context: '8 Passos Sistêmicos' }] }
                ],
                '3. Métricas, Classes, Escala & Casos': [
                    { title: 'Classes de Serviço', icon: '💸', parts: [{ id: 's-kanban-classes', context: 'Cost of Delay' }] },
                    { title: 'Previsão & Monte Carlo', icon: '🎲', parts: [{ id: 's-kanban-previsao', context: 'Lei de Little' }] },
                    { title: 'Kanban em Escala', icon: '🌐', parts: [{ id: 's-kanban-escala', context: '3 Eixos de Escala' }] },
                    { title: 'Casos Reais', icon: '🏭', parts: [{ id: 's-kanban-casos', context: 'Encoparts & Aerosud' }] }
                ]
            }),
            cheatsheetHtml: cheatsheetCard('🩵 Kanban — Cheatsheet Oficial 9-6-6-3', 'Resumo rápido baseado em Essential Kanban Condensed (Anderson & Carmichael) e Mike Burrows.', '#0ea5e9', [
                { heading: '💎 Fórmula Oficial 9-6-6-3', code: '• 9 Valores      : Transparência, Equilíbrio, Colaboração, Foco no Cliente, Fluxo, Liderança, Entendimento, Acordo + RESPEITO\n• 6 Princípios   : 3 de Mudança (Comece hoje, Evolua, Liderança) + 3 de Serviço (Cliente, Gerencie o Trabalho, Políticas)\n• 6 Práticas     : Visualizar • Limitar WIP • Gerenciar Fluxo • Políticas Explícitas • Loops de Feedback • Melhorar c/ Modelos\n• 3 Agendas      : Sustentabilidade (Interna) • Orientação a Serviços (Cliente) • Sobrevivência (Mercado)' },
                { heading: '📐 Lei de Little & Classes de Serviço', code: '• Lei de Little  : Lead Time = WIP ÷ Throughput (reduza WIP para derrubar Lead Time!)\n• 4 Classes      : Expedite (Urgente) • Data Fixa • Standard • Intangível (Dívida Técnica)\n• STATIK (8)     : Propósito → Insatisfações → Demanda → Capacidade → Fluxo → Classes → Design → Rollout' }
            ])
        });

        // 2. SCRUMBAN
        window.createStandardToolView({
            containerId: 'scrumban-view',
            kbColorKey: 'kb-scrumban',
            cleanKbHeader: true,
            enablePerItemInfographic: true,
            title: 'Scrumban — Guia Completo (Visão KCP)',
            badge: 'Pull Flow · Limite de WIP · Replenishment Sob Demanda',
            icon: '🔀',
            tagline: 'O híbrido real que combina a disciplina colaborativa do Scrum com fluxo puxado, WIP controlado e cadências enxutas',
            description: 'Todos os <strong>25 tópicos práticos de Scrumban</strong> organizados em 4 trilhas pesquisáveis, com <strong>Infográfico &amp; Memorex widescreen</strong> e <strong>mapa SVG individual em cada sub-tópico</strong>.',
            themeColor: '#8b5cf6',
            themeGradient: 'linear-gradient(135deg, #2e1065 0%, #0f172a 58%, #4c1d95 100%)',
            itemType: 'Scrumban',
            pills: [
                { text: '🧠 Infográfico & Memorex Scrumban' },
                { text: '🔀 Scrum vs. Kanban vs. Scrumban' },
                { text: '⚙️ Simulação Pull Flow & WIP' },
                { text: '📚 25 Tópicos Pesquisáveis' }
            ],
            tabs: [
                { id: 'memorex', label: '🧠 Infográfico, Highlights & Memorex' },
                { id: 'all', label: '🌟 Guia Completo (25)' },
                { id: '1. Fundamentos', label: '📐 Fundamentos & Board (6)' },
                { id: '2. Cadências', label: '🔁 Cadências & WIP (7)' },
                { id: '3. Métricas', label: '📊 Métricas & Prática (6)' },
                { id: '4. Adoção', label: '🚀 Adoção & Escala (6)' },
                { id: 'cheatsheet', label: '⚡ Cheatsheet Scrumban' }
            ],
            data: buildCategorizedData(doc, {
                '1. Fundamentos, Board & Pull Flow': [
                    { title: 'O que é (Visão KCP)', icon: '🔀', parts: [{ id: 's-oque', context: 'Teoria Base' }] },
                    { title: 'Scrum vs Kanban vs Scrumban', icon: '⚖️', parts: [{ id: 's-vs', context: 'Comparativo' }] },
                    { title: 'Board Completo', icon: '📋', parts: [{ id: 's-board', context: 'Teoria Base' }] },
                    { title: 'Commitment Point', icon: '🚧', parts: [{ id: 's-commitment', context: 'Teoria Base' }, { id: 's-teach-commitment', context: 'Para Ensinar' }] },
                    { title: 'Fluxo de Trabalho', icon: '🌊', parts: [{ id: 's-fluxo', context: 'Teoria Base' }] },
                    { title: 'Simulação Pull Flow', icon: '🎮', parts: [{ id: 's-scrumban-simulacao', context: 'Simulação' }] }
                ],
                '2. Cadências, Políticas, WIP & Ritos': [
                    { title: 'Cadências & Replenishment', icon: '🔁', parts: [{ id: 's-cadencias', context: 'Teoria Base' }, { id: 's-fac-replenishment', context: 'Facilitador em Campo' }] },
                    { title: 'Políticas Explícitas', icon: '📜', parts: [{ id: 's-politicas', context: 'Kanban' }, { id: 's-teach-politicas', context: 'Para Ensinar' }] },
                    { title: 'Limites de WIP', icon: '🚦', parts: [{ id: 's-wip', context: 'Teoria Base' }, { id: 's-teach-wip', context: 'Para Ensinar' }, { id: 's-fac-wip', context: 'Facilitador em Campo' }] },
                    { title: 'Daily', icon: '☀️', parts: [{ id: 's-daily', context: 'Teoria Base' }, { id: 's-teach-daily', context: 'Para Ensinar' }, { id: 's-fac-daily', context: 'Facilitador em Campo' }] },
                    { title: 'Demo', icon: '🎬', parts: [{ id: 's-demo', context: 'Teoria Base' }] },
                    { title: 'Retrospectiva', icon: '🔄', parts: [{ id: 's-retro', context: 'Teoria Base' }] },
                    { title: 'Bloqueios', icon: '🛑', parts: [{ id: 's-bloqueios', context: 'Teoria Base' }, { id: 's-fac-bloqueio', context: 'Facilitador em Campo' }] }
                ],
                '3. Métricas, Classes, Trade-offs & Anti-Padrões': [
                    { title: 'Classes de Serviço / Expedite', icon: '💸', parts: [{ id: 's-cos', context: 'Teoria Base' }, { id: 's-teach-cos', context: 'Para Ensinar' }, { id: 's-fac-expedite', context: 'Facilitador em Campo' }] },
                    { title: 'Métricas / Fluxo', icon: '📊', parts: [{ id: 's-teach-fluxo', context: 'Fluxo vs Pessoas' }, { id: 's-teach-metricas', context: 'Métricas' }, { id: 's-fac-retro', context: 'Retro de Fluxo' }] },
                    { title: 'Trade-offs', icon: '⚖️', parts: [{ id: 's-tradeoffs', context: 'Teoria Base' }] },
                    { title: 'Itens Avançados', icon: '🚀', parts: [{ id: 's-avancado', context: 'Teoria Base' }] },
                    { title: 'Quando Usar', icon: '🧭', parts: [{ id: 's-quando', context: 'Teoria Base' }] },
                    { title: 'Anti-Padrões', icon: '⚠️', parts: [{ id: 's-anti', context: 'Teoria Base' }] }
                ],
                '4. Adoção, Maturidade, OKRs & Times Remotos': [
                    { title: 'Papéis & Responsabilidades', icon: '👥', parts: [{ id: 's-scrumban-papeis', context: 'Teoria Base' }] },
                    { title: 'Primeiros 30 Dias', icon: '🗓️', parts: [{ id: 's-scrumban-start', context: 'Adoção' }] },
                    { title: 'Guia de Transição', icon: '🌉', parts: [{ id: 's-scrumban-transicao', context: 'Transição' }] },
                    { title: 'Maturidade do Time', icon: '📈', parts: [{ id: 's-scrumban-maturidade', context: 'Maturidade' }, { id: 's-teach-cultura', context: 'Cultura de Melhoria' }] },
                    { title: 'Scrumban + OKRs', icon: '🎯', parts: [{ id: 's-scrumban-okr', context: 'Estratégia' }] },
                    { title: 'Times Remotos', icon: '🌎', parts: [{ id: 's-scrumban-remotos', context: 'Remoto' }] }
                ]
            }),
            cheatsheetHtml: cheatsheetCard('🔀 Scrumban — Cheatsheet Operacional', 'Combina fluxo contínuo puxado (Kanban) com cadências enxutas de alinhamento e melhoria.', '#8b5cf6', [
                { heading: '⚡ Mecânica Central do Scrumban', code: '• Replenishment Sob Demanda : Dispara quando a fila Ready atinge o Order Point mínimo.\n• Commitment Point          : Separa opções descartáveis do compromisso de entrega.\n• Limites de WIP            : Protegem foco e impedem o "tudo 90% pronto".\n• Daily de Fluxo            : Leitura da direita para a esquerda atacando bloqueios e Aging!' }
            ])
        });

        // 3. PRODUCT OWNER
        window.createStandardToolView({
            containerId: 'po-view',
            kbColorKey: 'kb-po',
            cleanKbHeader: true,
            enablePerItemInfographic: true,
            title: 'Product Owner — Gestão de Produto de Alta Performance',
            badge: 'Valor > Output · Lean Inception · OST · Story Map · PBB · BDD',
            icon: '🧑‍💼',
            tagline: 'Do Discovery contínuo ao Backlog impecável: Lean Inception, Continuous Discovery, Story Mapping, PBB, BDD e IA no PRD',
            description: 'Trilha completa de <strong>12 guias práticos de Product Ownership</strong> no padrão das ferramentas: <strong>Infográfico &amp; Memorex</strong> no topo + <strong>Infográfico SVG individual</strong> em cada técnica (Lean Inception 5 Dias, OST, Story Map 2D, PBB, Critérios BDD).',
            themeColor: '#2563eb',
            themeGradient: 'linear-gradient(135deg, #172554 0%, #0f172a 58%, #1e40af 100%)',
            itemType: 'Product Owner',
            pills: [
                { text: '🧠 Infográfico & Memorex PO' },
                { text: '🚀 Lean Inception (5 Dias)' },
                { text: '🌳 Continuous Discovery (OST)' },
                { text: '🗺️ Story Map & PBB' },
                { text: '🧪 Critérios BDD & IA no PRD' }
            ],
            tabs: [
                { id: 'memorex', label: '🧠 Infográfico, Highlights & Memorex' },
                { id: 'all', label: '🌟 Guia Completo (12)' },
                { id: '1. Discovery', label: '🧭 Discovery & Visão (4)' },
                { id: '2. Backlog', label: '📦 Backlog & Refinamento (5)' },
                { id: '3. Roadmap', label: '🎯 Roadmap, BDD & IA (3)' },
                { id: 'cheatsheet', label: '⚡ Cheatsheet PO' }
            ],
            data: buildCategorizedData(doc, {
                '1. Discovery, Estratégia & Visão de Produto': [
                    { title: 'O Papel do PO', icon: '🧑‍💼', parts: [{ id: 's-po', context: 'Gestão de Produto' }] },
                    { title: 'Lean Inception', icon: '🚀', parts: [{ id: 's-po-lean-inception', context: 'Paulo Caroli (5 Dias)' }] },
                    { title: 'Continuous Discovery', icon: '🌳', parts: [{ id: 's-po-continuous-discovery', context: 'Teresa Torres (OST)' }] },
                    { title: 'Visão de Produto (Story Map)', icon: '🗺️', parts: [{ id: 's-po-storymap', context: 'Jeff Patton' }] }
                ],
                '2. Backlog, Quebra & Priorização': [
                    { title: 'Quebrando Features (PBB)', icon: '🧩', parts: [{ id: 's-po-pbb', context: 'Fábio Aguiar' }] },
                    { title: 'Quebrando Histórias', icon: '✂️', parts: [{ id: 's-po-quebrando', context: 'SPIDR / Fatiamento' }] },
                    { title: 'Refinamento Eficaz', icon: '🔍', parts: [{ id: 's-po-refinamento', context: 'Gestão de Produto' }] },
                    { title: 'Priorização do Backlog', icon: '⚖️', parts: [{ id: 's-po-priorizacao', context: 'RICE / WSJF / MoSCoW' }] },
                    { title: 'Formatos de Histórias', icon: '📝', parts: [{ id: 's-po-formatos', context: 'Mike Cohn / INVEST' }] }
                ],
                '3. Roadmap, Critérios BDD & IA no PRD': [
                    { title: 'Roadmap Ágil', icon: '🛣️', parts: [{ id: 's-po-roadmap', context: 'Now / Next / Later' }] },
                    { title: 'Critérios de Aceite & BDD', icon: '🧪', parts: [{ id: 's-po-ac', context: 'Given / When / Then' }] },
                    { title: 'Engenharia e IA no PRD', icon: '🤖', parts: [{ id: 's-po-ia-dev', context: 'Engenharia / PO' }] }
                ]
            }),
            cheatsheetHtml: cheatsheetCard('🧑‍💼 Product Owner — Cheatsheet de Valor', 'Ferramentas essenciais para maximizar impacto (Outcome) e fugir da fábrica de features (Output).', '#2563eb', [
                { heading: '🧭 Fluxo de Ouro do Produto', code: '• Lean Inception (5 dias)  : Visão/É-Não-É → Personas/Jornada → Features → Sequenciador → Canvas MVP\n• Árvore OST (Contínuo)    : Outcome → Oportunidades (Entrevistas) → Soluções → Experimentos\n• Story Map + PBB + BDD    : Backbone 2D → Features → PBIs Finos → Dado / Quando / Então' }
            ])
        });

        // 4. MÉTRICAS C-LEVEL
        window.createStandardToolView({
            containerId: 'metricas-view',
            kbColorKey: 'kb-metricas',
            cleanKbHeader: true,
            enablePerItemInfographic: true,
            title: 'Métricas C-Level — Fluxo, DORA & Valor de Negócio',
            badge: 'DORA · Flow Metrics · CFD · Scatterplot · Percentil 85%',
            icon: '📊',
            tagline: 'Saia das métricas de vaidade (horas e Story Points comparados) para previsibilidade estatística e impacto real no negócio',
            description: 'Guia completo de <strong>Métricas de Fluxo, Gráficos Kanban e Visão Executiva C-Level</strong> no padrão moderno das ferramentas com <strong>Infográfico da Pirâmide de Métricas + Flashcards</strong>.',
            themeColor: '#10b981',
            themeGradient: 'linear-gradient(135deg, #064e3b 0%, #0f172a 58%, #065f46 100%)',
            itemType: 'Métricas C-Level',
            pills: [
                { text: '🧠 Infográfico & Memorex Métricas' },
                { text: '📊 CFD · Scatterplot · Aging' },
                { text: '🚀 4 Métricas DORA' },
                { text: '🎯 Percentil 85% (SLE)' }
            ],
            tabs: [
                { id: 'memorex', label: '🧠 Infográfico, Highlights & Memorex' },
                { id: 'all', label: '🌟 Guia Completo (3)' },
                { id: 'cheatsheet', label: '⚡ Cheatsheet DORA & Flow' }
            ],
            data: buildCategorizedData(doc, {
                '1. Métricas de Fluxo, Gráficos & Visão C-Level': [
                    { title: 'Métricas de Fluxo', icon: '🌊', parts: [{ id: 's-metricas-fluxo', context: 'Flow Metrics' }] },
                    { title: 'Gráficos Kanban (CFD, Scatterplot & Aging)', icon: '📈', parts: [{ id: 's-metricas-graficos', context: 'Gráficos' }] },
                    { title: 'Visão Executiva (C-Level)', icon: '🏛️', parts: [{ id: 's-metricas-clevel', context: 'Executivo' }] }
                ]
            }),
            cheatsheetHtml: cheatsheetCard('📊 Métricas C-Level — Cheatsheet DORA & Flow', 'Meça o sistema (nunca pessoas) usando percentis reais em vez de médias enganosas.', '#10b981', [
                { heading: '🚀 4 Métricas DORA + 4 Flow Metrics', code: '• DORA (Velocidade)  : Deployment Frequency • Lead Time for Changes\n• DORA (Estabilidade): Change Failure Rate (CFR) • Mean Time to Restore (MTTR)\n• Flow Metrics       : WIP • Throughput • Lead/Cycle Time (P85) • Work Item Age (Alerta Hoje!)' }
            ])
        });

        // 5. TRANSFORMAÇÃO ÁGIL & DIGITAL
        window.createStandardToolView({
            containerId: 'agil-view',
            kbColorKey: 'kb-agil',
            cleanKbHeader: true,
            enablePerItemInfographic: true,
            title: 'Transformação Ágil & Digital — Jornada & Case Nubank',
            badge: 'Manifesto Ágil 4V·12P · Cultura · Digital · Case Real',
            icon: '🔄',
            tagline: 'Entenda a diferença real entre Transformação Ágil e Transformação Digital, suas fases de maturidade e o Case Nubank',
            description: 'Todos os <strong>6 capítulos de Transformação Ágil &amp; Digital</strong> no padrão moderno das ferramentas com <strong>Infográfico do Manifesto Ágil + Highlights + Flashcards</strong>.',
            themeColor: '#06b6d4',
            themeGradient: 'linear-gradient(135deg, #083344 0%, #0f172a 58%, #155e75 100%)',
            itemType: 'Transf. Ágil & Digital',
            pills: [
                { text: '🧠 Infográfico Manifesto 4V·12P' },
                { text: '⚖️ Ágil vs. Digital Lado a Lado' },
                { text: '💜 Case Nubank' }
            ],
            tabs: [
                { id: 'memorex', label: '🧠 Infográfico, Highlights & Memorex' },
                { id: 'all', label: '🌟 Guia Completo (6)' },
                { id: '1. Conceitos', label: '🔄 Conceitos & Diferenças (3)' },
                { id: '2. Jornada', label: '🗺️ Fases & Case Nubank (3)' },
                { id: 'cheatsheet', label: '⚡ Cheatsheet Manifesto' }
            ],
            data: buildCategorizedData(doc, {
                '1. Conceitos & Diferenças Lado a Lado': [
                    { title: 'Transformação Ágil', icon: '🔄', parts: [{ id: 's-agil', context: 'Transf. Ágil' }] },
                    { title: 'Transformação Digital', icon: '💻', parts: [{ id: 's-digital', context: 'Transf. Digital' }] },
                    { title: 'Diferenças Lado a Lado', icon: '⚖️', parts: [{ id: 's-diff', context: 'Comparativo' }] }
                ],
                '2. Jornada de Fases & Estudo de Caso': [
                    { title: 'Fases da Transformação Ágil', icon: '🗺️', parts: [{ id: 's-passo-agil', context: 'Jornada Ágil' }] },
                    { title: 'Fases da Transformação Digital', icon: '🚀', parts: [{ id: 's-passo-digital', context: 'Jornada Digital' }] },
                    { title: 'O Case Nubank', icon: '💜', parts: [{ id: 's-nubank', context: 'Estudo de Caso' }] }
                ]
            }),
            cheatsheetHtml: cheatsheetCard('🔄 Transformação Ágil & Digital — Cheatsheet', 'Agilidade real = entrega frequente de valor com autonomia + alinhamento (nunca teatro de post-its).', '#06b6d4', [
                { heading: '🧭 4 Valores do Manifesto Ágil (2001)', code: '1. Indivíduos e interações    > Processos e ferramentas\n2. Software em funcionamento  > Documentação abrangente\n3. Colaboração com o cliente  > Negociação de contratos\n4. Responder a mudanças       > Seguir um plano rígido' }
            ])
        });

        // 6. ESPECIALISTA TFS / AZURE DEVOPS
        window.createStandardToolView({
            containerId: 'tfs-view',
            kbColorKey: 'kb-tfs',
            cleanKbHeader: true,
            enablePerItemInfographic: true,
            title: 'Especialista TFS & Azure DevOps',
            badge: 'Epic → Feature → Story → Task · Boards · Cloud Migration',
            icon: '⚙️',
            tagline: 'Hierarquia de Work Items, configuração profissional de Boards Kanban, Branch Policies e Migração TFS para Cloud',
            description: 'Guia prático de <strong>TFS / Azure DevOps</strong> no padrão moderno com <strong>Infográfico da Hierarquia E→F→S→T</strong>, Highlights, Flashcards e 3 módulos completos.',
            themeColor: '#0078d4',
            themeGradient: 'linear-gradient(135deg, #002050 0%, #0f172a 58%, #004e8c 100%)',
            itemType: 'Especialista TFS',
            pills: [
                { text: '🧠 Infográfico Hierarquia E→F→S→T' },
                { text: '📋 Boards Kanban & WIP' },
                { text: '☁️ Migração TFS → Azure DevOps' }
            ],
            tabs: [
                { id: 'memorex', label: '🧠 Infográfico, Highlights & Memorex' },
                { id: 'all', label: '🌟 Guia Completo (3)' },
                { id: 'cheatsheet', label: '⚡ Cheatsheet TFS/DevOps' }
            ],
            data: buildCategorizedData(doc, {
                '1. Engenharia de Processos no TFS / Azure DevOps': [
                    { title: 'Hierarquia e Links', icon: '🔗', parts: [{ id: 's-tfs-links', context: 'Especialista TFS' }] },
                    { title: 'Configuração de Boards Kanban', icon: '📋', parts: [{ id: 's-tfs-boards', context: 'Boards & WIP' }] },
                    { title: 'Migração TFS para Cloud', icon: '☁️', parts: [{ id: 's-tfs-cloud', context: 'Azure DevOps Cloud' }] }
                ]
            }),
            cheatsheetHtml: cheatsheetCard('⚙️ TFS / Azure DevOps — Cheatsheet', 'Rastreabilidade ponta a ponta do portfólio executivo até o commit em produção.', '#0078d4', [
                { heading: '🔗 Boas Práticas Essenciais', code: '• Hierarquia      : Epic → Feature → User Story / PBI → Task / Bug\n• Branch Policies : Exigir Revisores + Build CI Verde + Linked Work Item (#ID)\n• Boards          : Colunas reais (Split Doing/Done) + WIP Limits + Definition of Done por coluna' }
            ])
        });

        // 7. TIME DE ELITE
        window.createStandardToolView({
            containerId: 'elite-view',
            kbColorKey: 'kb-elite',
            cleanKbHeader: true,
            enablePerItemInfographic: true,
            title: 'Time de Elite — Playbook Completo de Engenharia & Fluxo',
            badge: '21 Guias · Segurança Psicológica · Upstream · GitFlow · DORA',
            icon: '🏆',
            tagline: 'Da fundação cultural (Aristóteles, Lencioni, Tuckman) à operação de elite: SLA, Story Map, PBB, GitFlow, Retros e DORA',
            description: 'Todo o playbook operacional do <strong>Time de Elite (21 módulos)</strong> modernizado em 4 trilhas pesquisáveis com <strong>Infográfico &amp; Memorex widescreen</strong> e <strong>Infográfico SVG individual em cada tópico</strong>.',
            themeColor: '#eab308',
            themeGradient: 'linear-gradient(135deg, #422006 0%, #0f172a 58%, #713f12 100%)',
            itemType: 'Time de Elite',
            pills: [
                { text: '🧠 Infográfico Segurança & Lencioni' },
                { text: '🧱 Fundação, Regras & SLA (4)' },
                { text: '⬆️ Upstream & GitFlow (6)' },
                { text: '⚙️ Operação & Retros (5)' },
                { text: '📈 Touch vs Wait, DORA & Health Check (6)' }
            ],
            tabs: [
                { id: 'memorex', label: '🧠 Infográfico, Highlights & Memorex' },
                { id: 'all', label: '🌟 Playbook Completo (21)' },
                { id: '1. Fundação', label: '🧱 Fundação & SLA (4)' },
                { id: '2. Upstream', label: '⬆️ Upstream & GitFlow (6)' },
                { id: '3. Operação', label: '⚙️ Operação & Retros (5)' },
                { id: '4. Métricas', label: '📈 Fluxo, DORA & Health (6)' },
                { id: 'cheatsheet', label: '⚡ Cheatsheet Time de Elite' }
            ],
            data: buildCategorizedData(doc, {
                '1. Fundação, Acordos & SLA': [
                    { title: 'O que é Kanban & Scrumban', icon: '🏆', parts: [{ id: 's-oque', context: 'Time de Elite' }] },
                    { title: 'Tudo Sobre o Board (Regras)', icon: '📜', parts: [{ id: 's-elite-politicas', context: 'Políticas' }] },
                    { title: 'SLA por Classe de Serviço', icon: '⏱️', parts: [{ id: 's-elite-sla', context: 'SLA / SLE' }] },
                    { title: 'Tamanho & Previsibilidade', icon: '📏', parts: [{ id: 's-elite-tamanho', context: 'Right-Sizing' }] }
                ],
                '2. Upstream: Produto, Refinamentos & GitFlow': [
                    { title: 'Visão de Produto (Story Map)', icon: '🗺️', parts: [{ id: 's-po-storymap', context: 'Product Owner' }] },
                    { title: 'Quebrando Features (PBB)', icon: '🧩', parts: [{ id: 's-po-pbb', context: 'Product Owner' }] },
                    { title: 'Refinamentos (Upstream)', icon: '🔍', parts: [{ id: 's-apresentacao-refinamentos', context: 'Upstream' }] },
                    { title: 'Sim. Ref. Funcional', icon: '🎭', parts: [{ id: 's-elite-sim-func', context: 'Simulação' }] },
                    { title: 'Sim. Ref. Técnico', icon: '💻', parts: [{ id: 's-elite-sim-tec', context: 'Simulação' }] },
                    { title: 'Fluxo Git (TST → HML → PROD)', icon: '🌿', parts: [{ id: 's-elite-gitflow', context: 'Engenharia / CI/CD' }] }
                ],
                '3. Operação, Cadências & Retrospectivas': [
                    { title: 'Board Completo', icon: '📋', parts: [{ id: 's-elite-board', context: 'Operação' }] },
                    { title: 'Cadências do Scrumban', icon: '🔁', parts: [{ id: 's-elite-cadencias', context: 'Cadências' }] },
                    { title: 'O Guia do Replenishment', icon: '📥', parts: [{ id: 's-replenishment', context: 'Replenishment' }] },
                    { title: 'A Retrospectiva de Elite', icon: '🔄', parts: [{ id: 's-elite-retro', context: 'Melhoria' }] },
                    { title: 'Templates de Retrospectivas', icon: '🧰', parts: [{ id: 's-retro-templates', context: 'Templates' }] }
                ],
                '4. Fluxo, DORA, Resistência & Health Check': [
                    { title: 'Gestão de Resistência & IA', icon: '🤝', parts: [{ id: 's-elite-resistencia', context: 'Cultura & IA' }] },
                    { title: 'Touch Time vs Wait Time', icon: '⏳', parts: [{ id: 's-elite-flow', context: 'Eficiência de Fluxo' }] },
                    { title: 'Métricas Avançadas', icon: '📊', parts: [{ id: 's-elite-metricas', context: 'Métricas' }] },
                    { title: 'Scrumban Avançado', icon: '🚀', parts: [{ id: 's-scrumban-avancado', context: 'Avançado' }] },
                    { title: 'Métricas DORA', icon: '⚡', parts: [{ id: 's-metricas-dora', context: 'Engenharia / DORA' }] },
                    { title: 'Health Check do Time', icon: '💚', parts: [{ id: 's-healthcheck', context: 'Agile Coach' }] }
                ]
            }),
            cheatsheetHtml: cheatsheetCard('🏆 Time de Elite — Cheatsheet Cultural & Operacional', 'Segurança Psicológica + Fluxo Puxado + Engenharia de Excelência.', '#eab308', [
                { heading: '🏆 Os 3 Pilares de Um Time de Elite', code: '• Cultura     : Segurança Psicológica (Aristóteles) + Confiança (Lencioni) + Curva de Tuckman\n• Fluxo       : Ataque o Wait Time (75%+ do prazo!), SLA por Classe de Serviço e Right-Sizing\n• Engenharia  : GitFlow limpo (TST→HML→PROD) + DORA Metrics + Health Check periódico' }
            ])
        });

        // 8. ARQUITETURA DE AGENTES (Ecossistema Kiro & IA)
        window.createStandardToolView({
            containerId: 'arquitetura-ia-view',
            kbColorKey: 'kb-arquitetura-ia',
            cleanKbHeader: true,
            enablePerItemInfographic: true,
            title: 'Arquitetura de Agentes — Harness, Specs & Orquestração',
            badge: 'AI Engineering · PRD · SDD · TDD · Kiro',
            icon: '🏗️',
            tagline: 'Harness e ambientes da IA, Engenharia no PRD, Árvore de Documentos (PRD/SDD/TDD), Orquestrador e Kiro Hands-on',
            description: 'Arquitetura completa de engenharia agêntica no padrão das ferramentas: <strong>Infográfico &amp; Memorex</strong> no topo + <strong>5 módulos aprofundados com simuladores interativos e infográfico SVG individual por item</strong>.',
            themeColor: '#6366f1',
            themeGradient: 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 58%, #312e81 100%)',
            itemType: 'Arquitetura de Agentes',
            pills: [
                { text: '🧠 Infográfico & Memorex' },
                { text: '🛡️ Harness & Sandboxes' },
                { text: '📄 PRD → SDD → TDD' },
                { text: '🎮 Simulador do Orquestrador' },
                { text: '⚡ Kiro Hands-on' }
            ],
            tabs: [
                { id: 'memorex', label: '🧠 Infográfico, Highlights & Memorex' },
                { id: 'all', label: '🌟 Todos os Módulos (5)' },
                { id: '1. Engenharia', label: '📐 Harness & Specs (3)' },
                { id: '2. Simuladores', label: '🎮 Simuladores Interativos (2)' },
                { id: 'cheatsheet', label: '⚡ Cheatsheet Arquitetura IA' }
            ],
            data: buildCategorizedData(doc, {
                '1. Engenharia, Harness & Documentação': [
                    { title: 'Harness & Ambientes da IA', icon: '🛡️', parts: [{ id: 's-elite-harness', context: 'Engenharia / AI' }] },
                    { title: 'Engenharia e IA no PRD', icon: '📝', parts: [{ id: 's-po-ia-dev', context: 'Engenharia / PO' }] },
                    { title: 'Documentos (PRD, SDD, TDD...)', icon: '📄', parts: [{ id: 's-elite-docs', context: 'Engenharia / Arquitetura' }] }
                ],
                '2. Simuladores Interativos (Orquestrador & Kiro)': [
                    { title: '🎮 Simulador do Orquestrador', icon: '🎮', parts: [{ id: 's-elite-orchestrator', context: 'Engenharia / Arquitetura' }] },
                    { title: 'Kiro: Simulador Hands-on', icon: '⚡', parts: [{ id: 's-kiro-hub', context: 'Engenharia / PO' }] }
                ]
            }),
            cheatsheetHtml: cheatsheetCard('🏗️ Arquitetura de Agentes — Cheatsheet', 'Separação de responsabilidades entre Harness, Documentos de Verdade e Orquestração.', '#6366f1', [
                { heading: '🧩 Pilares da Arquitetura Agêntica', code: '• Harness        : Controla ferramentas, permissões, sandboxes e context window.\n• Specs (SSOT)   : PRD (O quê/Por quê) → SDD (Como/Contratos) → TDD (Provas/Testes).\n• Orquestração   : Supervisor divide tarefas → Workers executam isolados → Auditor valida build & testes.\n• Guardrails     : Cost Guards, Human-in-the-Loop em produção e Audit Trails imutáveis.' }
            ])
        });
    };
})();
