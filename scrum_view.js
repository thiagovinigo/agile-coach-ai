function initScrumView() {
    const data = typeof scrumData !== 'undefined' ? scrumData : window.scrumData;
    if (!data || !window.createStandardToolView) return;

    const scrumInfographicSvg = `
        <div style="display:flex; flex-direction:column; gap:22px;">
            <!-- Main Temple SVG: Scrum Guide 2020 (3-3-5-3 + 5 Values) -->
            <svg viewBox="0 0 1100 286" style="width:100%; max-width:1100px; height:auto; display:block; margin:0 auto;" role="img" aria-label="Arquitetura Oficial Scrum Guide 2020: 3 Pilares, 3 Responsabilidades, 5 Eventos, 3 Artefatos e 5 Valores">
                <!-- Roof: 3 Pillars of Empiricism -->
                <rect x="20" y="14" width="1060" height="48" rx="12" fill="rgba(59,130,246,0.22)" stroke="#3b82f6" stroke-width="1.8" />
                <text x="550" y="43" fill="#f8fafc" font-size="15.5" font-weight="800" text-anchor="middle" letter-spacing="0.8">3 PILARES DO EMPIRISMO:  TRANSPARÊNCIA   •   INSPEÇÃO   •   ADAPTAÇÃO</text>

                <!-- Column 1: 3 Accountabilities -->
                <rect x="20" y="78" width="340" height="134" rx="14" fill="#0f172a" stroke="#60a5fa" stroke-opacity="0.65" stroke-width="1.6" />
                <rect x="36" y="92" width="180" height="22" rx="6" fill="rgba(59,130,246,0.2)" />
                <text x="126" y="107" fill="#93c5fd" font-size="11" font-weight="800" text-anchor="middle">3 RESPONSABILIDADES</text>
                <text x="36" y="138" fill="#f8fafc" font-size="17" font-weight="800">1 Único Scrum Team (≤10)</text>
                <text x="36" y="162" fill="#cbd5e1" font-size="12">• Product Owner (1 pessoa — Valor)</text>
                <text x="36" y="180" fill="#cbd5e1" font-size="12">• Scrum Master (Eficácia &amp; Impedimentos)</text>
                <text x="36" y="198" fill="#cbd5e1" font-size="12">• Developers (Criam o Incremento)</text>

                <!-- Column 2: 5 Events -->
                <rect x="380" y="78" width="340" height="134" rx="14" fill="#0f172a" stroke="#38bdf8" stroke-opacity="0.65" stroke-width="1.6" />
                <rect x="396" y="92" width="166" height="22" rx="6" fill="rgba(56,189,248,0.2)" />
                <text x="479" y="107" fill="#7dd3fc" font-size="11" font-weight="800" text-anchor="middle">5 EVENTOS OFICIAIS</text>
                <text x="396" y="138" fill="#f8fafc" font-size="17" font-weight="800">Cadência Empírica Fixa</text>
                <text x="396" y="162" fill="#cbd5e1" font-size="12">• The Sprint (Container ≤ 1 mês)</text>
                <text x="396" y="180" fill="#cbd5e1" font-size="12">• Planning (8h) · Daily (15m fixos)</text>
                <text x="396" y="198" fill="#cbd5e1" font-size="12">• Review (4h) · Retrospective (3h)</text>

                <!-- Column 3: 3 Artifacts + 3 Commitments -->
                <rect x="740" y="78" width="340" height="134" rx="14" fill="#0f172a" stroke="#34d399" stroke-opacity="0.65" stroke-width="1.6" />
                <rect x="756" y="92" width="218" height="22" rx="6" fill="rgba(16,185,129,0.2)" />
                <text x="865" y="107" fill="#6ee7b7" font-size="11" font-weight="800" text-anchor="middle">3 ARTEFATOS + 3 COMPROMISSOS</text>
                <text x="756" y="138" fill="#f8fafc" font-size="17" font-weight="800">Transparência Mensurável</text>
                <text x="756" y="162" fill="#cbd5e1" font-size="12">• Product Backlog → Product Goal</text>
                <text x="756" y="180" fill="#cbd5e1" font-size="12">• Sprint Backlog → Sprint Goal</text>
                <text x="756" y="198" fill="#cbd5e1" font-size="12">• Increment → Definition of Done</text>

                <!-- Foundation: 5 Human Values -->
                <rect x="20" y="226" width="1060" height="46" rx="12" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-opacity="0.7" stroke-width="1.6" />
                <text x="550" y="254" fill="#fde68a" font-size="14" font-weight="800" text-anchor="middle">ALICERCE DE SEGURANÇA PSICOLÓGICA (5 VALORES):  COMPROMETIMENTO  •  FOCO  •  ABERTURA  •  RESPEITO  •  CORAGEM</text>
            </svg>

            <!-- Bottom Visual Proofs Row: Sprint Orbital Cycle + Board Health Radar -->
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(340px, 1fr)); gap:16px;">
                <div style="background:#0f172a; border:1px solid rgba(59,130,246,0.32); border-radius:14px; padding:18px; display:flex; align-items:center; gap:20px;">
                    <svg viewBox="0 0 156 156" width="136" height="136" style="flex-shrink:0;">
                        <circle cx="78" cy="78" r="58" fill="none" stroke="#1e293b" stroke-width="14" />
                        <circle cx="78" cy="78" r="58" fill="none" stroke="#2563eb" stroke-width="14" stroke-dasharray="120 365" stroke-dashoffset="0" transform="rotate(-90 78 78)" />
                        <circle cx="78" cy="78" r="58" fill="none" stroke="#38bdf8" stroke-width="14" stroke-dasharray="135 365" stroke-dashoffset="-125" transform="rotate(-90 78 78)" />
                        <circle cx="78" cy="78" r="58" fill="none" stroke="#10b981" stroke-width="14" stroke-dasharray="95 365" stroke-dashoffset="-265" transform="rotate(-90 78 78)" />
                        <text x="78" y="72" fill="#93c5fd" font-size="10.5" font-weight="800" text-anchor="middle">THE SPRINT</text>
                        <text x="78" y="90" fill="#f8fafc" font-size="16" font-weight="800" text-anchor="middle">≤ 1 MÊS</text>
                    </svg>
                    <div style="font-size:12.5px; color:#cbd5e1; line-height:1.5;">
                        <div style="font-size:13.5px; font-weight:800; color:#f8fafc; margin-bottom:6px;">Ritmo Empírico da Sprint (3-5-3)</div>
                        <div><strong style="color:#60a5fa;">1. Planning (8h):</strong> Por quê · O quê · Como</div>
                        <div><strong style="color:#38bdf8;">2. Daily (15m):</strong> Adapta plano 24h (Devs)</div>
                        <div><strong style="color:#34d399;">3. Review (4h) + Retro (3h):</strong> Produto + Time</div>
                        <div style="margin-top:5px; color:#94a3b8; font-size:11.5px;">Nova Sprint começa imediatamente após a anterior!</div>
                    </div>
                </div>

                <div style="background:#0f172a; border:1px solid rgba(16,185,129,0.3); border-radius:14px; padding:18px;">
                    <div style="font-size:13.5px; font-weight:800; color:#f8fafc; margin-bottom:10px;">Raio-X do Board Scrum (Saudável vs. Zombie)</div>
                    <div style="display:flex; flex-direction:column; gap:7px; font-size:12px;">
                        <div style="display:flex; align-items:center; gap:10px;">
                            <span style="width:104px; color:#94a3b8;">Sprint Goal</span>
                            <div style="flex:1; background:#1e293b; border-radius:6px; height:16px; overflow:hidden;"><div style="width:100%; height:100%; background:linear-gradient(90deg,#2563eb,#38bdf8);"></div></div>
                            <strong style="width:68px; text-align:right; color:#93c5fd;">Claro</strong>
                        </div>
                        <div style="display:flex; align-items:center; gap:10px;">
                            <span style="width:104px; color:#94a3b8;">Em Progresso</span>
                            <div style="flex:1; background:#1e293b; border-radius:6px; height:16px; overflow:hidden;"><div style="width:32%; height:100%; background:linear-gradient(90deg,#059669,#34d399);"></div></div>
                            <strong style="width:68px; text-align:right; color:#6ee7b7;">Enxuto!</strong>
                        </div>
                        <div style="display:flex; align-items:center; gap:10px;">
                            <span style="width:104px; color:#94a3b8;">Entregas DoD</span>
                            <div style="flex:1; background:#1e293b; border-radius:6px; height:16px; overflow:hidden;"><div style="width:88%; height:100%; background:linear-gradient(90deg,#0d9488,#2dd4bf);"></div></div>
                            <strong style="width:68px; text-align:right; color:#5eead4;">Contínuas</strong>
                        </div>
                        <div style="display:flex; align-items:center; gap:10px;">
                            <span style="width:104px; color:#fca5a5;">Zombie Scrum</span>
                            <div style="flex:1; background:#1e293b; border-radius:6px; height:16px; overflow:hidden;"><div style="width:94%; height:100%; background:linear-gradient(90deg,#b91c1c,#ef4444);"></div></div>
                            <strong style="width:68px; text-align:right; color:#fca5a5;">90% Preso</strong>
                        </div>
                    </div>
                    <div style="margin-top:8px; font-size:11.5px; color:#94a3b8;">Conduza a Daily da <strong style="color:#60a5fa;">direita para a esquerda</strong> para fechar cards cedo!</div>
                </div>
            </div>
        </div>
    `;

    window.createStandardToolView({
        containerId: 'scrum-view',
        title: 'Scrum — Guia Completo (Scrum Guide 2020)',
        badge: 'Framework Empírico 3-3-5-3 · Schwaber & Sutherland',
        icon: '🔵',
        tagline: 'Simples de entender, disciplina real para dominar — 3 Pilares, 3 Responsabilidades, 5 Eventos, 3 Artefatos (+ 3 Compromissos) e 5 Valores',
        description: 'Base completa de <strong>Scrum Guide 2020</strong> modernizada no padrão das Ferramentas do portal: <strong>Central Visual (Infográfico SVG + Highlights + Memorex &amp; Flashcards)</strong>, <strong>Estúdio Híbrido de Vídeo-Aulas</strong> (Motion 30fps HyperFrames + Formação Completa 12 Slides), <strong>Board Saudável vs. Zombie Scrum</strong> e <strong>Cheatsheet 3-3-5-3</strong>.',
        themeColor: '#2563eb',
        themeGradient: 'linear-gradient(135deg, #0b1e49 0%, #0f172a 58%, #1e3a8a 100%)',
        itemType: 'Scrum Guide 2020',
        pills: [
            { text: '🧠 Infográfico, Highlights & Memorex' },
            { text: '🎬 Vídeo Motion 30fps (HyperFrames · 1m27s)' },
            { text: '📚 Formação Completa (12 Slides · 5m38s)' },
            { text: '📐 Código Mental 3-3-5-3' },
            { text: '📋 Board Saudável vs. Zombie Scrum' }
        ],
        tabs: [
            { id: 'memorex', label: '🧠 Infográfico, Highlights & Memorex' },
            { id: 'imersao', label: '🚀 Imersão (Ensina-Tudo)' },
            { id: 'all', label: '🌟 Guia Completo (10)' },
            { id: '0. Vídeo-Aulas', label: '🎬 Vídeo-Aulas (2)' },
            { id: '1. Teoria', label: '📐 Teoria & Papéis (3)' },
            { id: '2. Os 5 Eventos', label: '🔁 Eventos & Board (3)' },
            { id: '3. Facilitação', label: '🧪 Facilitação & Auditoria (2)' },
            { id: 'cheatsheet', label: '⚡ Cheatsheet 3-3-5-3' }
        ],
        customTabs: {
            imersao: {
                fullWidth: true,
                render: (area) => {
                    const dataSet = window.ENSINA_TUDO_DATA && window.ENSINA_TUDO_DATA['scrum-view'];
                    if (window.renderEnsinaTudoStudio && dataSet) {
                        window.renderEnsinaTudoStudio(area, dataSet);
                    }
                }
            }
        },
        data: data,
        memorex: {
            kicker: 'BASE DE CONHECIMENTO · PADRÃO FERRAMENTAS · SCRUM GUIDE 2020',
            title: 'Mapa Visual, Highlights & Memorex: Scrum Refinado (3-3-5-3)',
            subtitle: 'Domine em 60 segundos toda a teoria empírica, papéis 2020, compromissos oficiais e vacinas contra Zombie Scrum.',
            accent: '#3b82f6',
            accentLight: '#93c5fd',
            infographicHtml: scrumInfographicSvg,
            highlights: [
                {
                    tag: '01 · DEFINIÇÃO',
                    title: 'Framework Leve e Propositalmente Incompleto',
                    summary: 'Scrum não é metodologia rígida que dita cada passo: cria apenas a moldura mínima empírica onde o time acopla práticas técnicas (XP, BDD, métricas) e aprende ciclo após ciclo.',
                    proof: 'Ken Schwaber & Jeff Sutherland • Scrum Guide 2020'
                },
                {
                    tag: '02 · VIRADA 2020',
                    title: '1 Único Scrum Team Auto-Gerenciável (Fim dos Subtimes!)',
                    summary: 'Caiu o "Time de Desenvolvimento" separado: PO (1 pessoa física, nunca comitê), Scrum Master (líder servidor) e Developers formam uma única unidade de até 10 pessoas.',
                    proof: 'Zero hierarquia interna • Foco no Product Goal'
                },
                {
                    tag: '03 · PLANNING',
                    title: 'As 3 Perguntas Obrigatórias da Sprint Planning',
                    summary: '1) POR QUÊ esta Sprint é valiosa? (crava o Sprint Goal) · 2) O QUÊ pode ser feito? · 3) COMO o trabalho selecionado será entregue?',
                    proof: 'Timebox máx: 8h para Sprint de 1 mês'
                },
                {
                    tag: '04 · COMPROMISSOS',
                    title: 'Cada Artefato Tem Seu Compromisso Oficial (2020)',
                    summary: 'Product Backlog → Product Goal · Sprint Backlog → Sprint Goal · Increment → Definition of Done. Sem DoD atendida, o trabalho não nasce como Incremento!',
                    proof: '3 Artefatos × 3 Commitments mensuráveis'
                },
                {
                    tag: '05 · DAILY SCRUM',
                    title: '15 Minutos dos Developers (Walk the Board: Direita → Esquerda)',
                    summary: 'Não é prestação de contas para chefe! É o momento diário dos Developers inspecionarem o caminho ao Sprint Goal e adaptarem o plano das próximas 24h.',
                    proof: 'Sempre 15 min — mesmo em Sprints menores!'
                },
                {
                    tag: '06 · ZOMBIE SCRUM',
                    title: 'Fuja da Mini-Cascata e do "90% Pronto" na Sexta-Feira',
                    summary: 'Em Progresso lotado, Sprint Goal vago ("entregar o que der") e Retrospectiva sem ação concreta matam a agilidade real mantendo apenas a aparência dos ritos.',
                    proof: 'Board Scrum reseta a cada Sprint (Kanban é contínuo)'
                }
            ],
            antiPatterns: [
                {
                    bad: 'Daily Scrum virar fila robótica de 3 perguntas reportando status individual para o Scrum Master ou gerente.',
                    good: 'Daily de 15 min conduzida pelos Developers lendo o board da direita para a esquerda focada no Sprint Goal.'
                },
                {
                    bad: 'Product Owner atuar como "comitê" ou mero repassador de pedidos sem autonomia real para ordenar prioridades.',
                    good: 'PO é UMA pessoa física com autoridade respeitada por toda a organização para maximizar o valor do produto.'
                },
                {
                    bad: 'Sprint Backlog virar lista desconexa de tarefas com "Em Progresso" lotado e tudo acumulando "quase pronto" no fim.',
                    good: 'Sprint Goal claro no topo, itens refinados antes, poucas frentes abertas e incrementos fechando ao longo de toda a Sprint.'
                },
                {
                    bad: 'Fazer Sprint Review só com slides de PowerPoint ou Retrospectiva que gera lista de reclamações sem dono nem ação.',
                    good: 'Review inspecionando Incremento real funcionando com stakeholders + Retro gerando 1–2 melhorias concretas na próxima Sprint.'
                }
            ],
            memorex: {
                mnemonics: [
                    { code: '3 · 3 · 5 · 3', title: 'Código Mestre do Scrum', rule: '3 Pilares • 3 Responsabilidades • 5 Eventos • 3 Artefatos (+ 3 Compromissos).' },
                    { code: 'T · I · A', title: '3 Pilares do Empirismo', rule: 'Transparência + Inspeção + Adaptação (decisões por fatos observados!).' },
                    { code: 'C·F·A·R·C', title: '5 Valores Humanos', rule: 'Comprometimento, Foco, Abertura, Respeito e Coragem.' },
                    { code: 'PB·SB·INC', title: 'Casamento dos Compromissos', rule: 'Product Backlog→Product Goal • Sprint Backlog→Sprint Goal • Increment→DoD.' },
                    { code: '8 · 15m · 4 · 3', title: 'Timeboxes (Sprint 1 Mês)', rule: 'Planning 8h • Daily 15 min fixos • Review 4h • Retro 3h.' },
                    { code: 'DIR → ESQ', title: 'Regra de Ouro da Daily', rule: 'Leia o quadro da direita para a esquerda: pare de começar e comece a terminar!' }
                ],
                flashcards: [
                    {
                        q: 'Quais são os 3 Artefatos do Scrum Guide 2020 e os 3 respectivos Compromissos (Commitments) oficiais?',
                        a: 'Product Backlog → Product Goal; Sprint Backlog → Sprint Goal; Increment → Definition of Done (DoD).',
                        tip: 'Se um item não satisfaz a Definition of Done, ele NÃO pode ser apresentado como Incremento na Review.'
                    },
                    {
                        q: 'Qual foi a principal mudança estrutural sobre o time no Scrum Guide 2020?',
                        a: 'Eliminou o conceito de "Time de Desenvolvimento" como subgrupo separado: agora PO, Scrum Master e Developers formam UM único Scrum Team auto-gerenciável, multifuncional e sem hierarquia.',
                        tip: 'O termo "auto-organizável" também evoluiu para "auto-gerenciável".'
                    },
                    {
                        q: 'Quais são os 3 tópicos respondidos na Sprint Planning segundo a revisão 2020?',
                        a: '1) Por quê esta Sprint é valiosa? (define o Sprint Goal) · 2) O quê pode ser feito nesta Sprint? · 3) Como o trabalho selecionado será realizado?',
                        tip: 'O tópico "Por quê" foi introduzido oficialmente em 2020 para reforçar foco no valor.'
                    },
                    {
                        q: 'Qual a duração da Daily Scrum quando o time usa Sprints de 1 semana em vez de 1 mês?',
                        a: 'Continua sendo de exatamente 15 minutos! Planning, Review e Retro encurtam proporcionalmente em Sprints menores, mas a Daily Scrum permanece sempre em 15 minutos fixos.',
                        tip: 'E é um evento dos Developers — não um relatório de status para gestores.'
                    },
                    {
                        q: 'Qual a diferença prática fundamental entre um Board Scrum e um Board Kanban?',
                        a: 'O Board Scrum é esvaziado/resetado a cada nova Sprint para refletir o compromisso do Sprint Goal daquele ciclo; o Board Kanban é um fluxo contínuo perpétuo governado por Limites de WIP.',
                        tip: 'Se a demanda muda todo dia (suporte/filas), Kanban ou Scrumban funcionam melhor.'
                    },
                    {
                        q: 'Por que sem os 5 Valores do Scrum (Comprometimento, Foco, Abertura, Respeito, Coragem) o Empirismo quebra?',
                        a: 'Porque sem segurança psicológica, as pessoas escondem atrasos, impedimentos e erros por medo de punição — destruindo a Transparência e tornando Inspeção e Adaptação inúteis.',
                        tip: 'Transparência sem coragem e respeito vira teatro de métricas.'
                    }
                ]
            }
        },
        cheatsheetHtml: `
            <div style="padding:10px 20px 40px; background:#fff; min-height:100%; border-radius:12px;">
                <div style="margin-bottom:24px; border-bottom:2px solid #e2e8f0; padding-bottom:16px;">
                    <h2 style="color:#0f172a; margin:0 0 6px 0; display:flex; align-items:center; gap:10px;">
                        <span>🔵</span> Scrum Guide 2020 — Cheatsheet Oficial 3-3-5-3
                    </h2>
                    <p style="color:#64748b; margin:0; font-size:15px;">
                        Resumo de parede completo para cerimônias, certificações (PSM I / PSPO I) e coaching de times.
                    </p>
                </div>

                <div class="ruflo-cheatsheet-card" style="border-left: 4px solid #2563eb;">
                    <div class="ruflo-cheatsheet-title"><span>📐</span> Fórmula 3-3-5-3 (+ 5 Valores)</div>
                    <pre class="tool-code-block"><code>• 3 Pilares Empíricos   : Transparência • Inspeção • Adaptação
• 3 Responsabilidades   : Product Owner (1 pessoa) • Scrum Master • Developers (1 único Scrum Team ≤ 10)
• 5 Eventos Oficiais    : The Sprint (≤1m) • Planning (8h) • Daily (15m) • Review (4h) • Retro (3h)
• 3 Artefatos &amp; Metas   : Product Backlog (Product Goal) • Sprint Backlog (Sprint Goal) • Increment (DoD)
• 5 Valores Humanos     : Comprometimento • Foco • Abertura • Respeito • Coragem</code></pre>
                </div>

                <div class="ruflo-cheatsheet-card" style="border-left: 4px solid #10b981;">
                    <div class="ruflo-cheatsheet-title"><span>🎬</span> Vídeos-Aula Integrados</div>
                    <pre class="tool-code-block"><code>• Resumo Motion 30fps (HyperFrames) : assets/videos/Videoaula_Scrum_HyperFrames.mp4 (1m27s · 3 atos)
• Formação Completa (12 Slides)     : assets/videos/Videoaula_Completa_Scrum.mp4 (5m38s · 12 capítulos)</code></pre>
                </div>
            </div>
        `
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrumView);
} else {
    initScrumView();
}
