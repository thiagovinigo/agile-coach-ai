// Modern Flagship Tool-View for Oráculo Specialist (Acervo Completo do Board Miro — 677 Frames)
document.addEventListener('DOMContentLoaded', () => {
    initOraculoSpecialistView();
});

function initOraculoSpecialistView() {
    if (typeof window.oraculoSpecialistData === 'undefined' || typeof window.createStandardToolView !== 'function') return;

    const cheatsheetHtml = `
        <div style="padding:16px 24px 40px; background:#fff; min-height:100%; border-radius:12px;">
            <div style="margin-bottom:22px; border-bottom:2px solid #e2e8f0; padding-bottom:14px;">
                <h2 style="color:#0f172a; margin:0 0 6px 0;">🎯 Oráculo Specialist — Mapa Rápido das 10 Trilhas &amp; Frameworks</h2>
                <p style="color:#64748b; margin:0; font-size:15px;">Consolidação dos 677 frames do Miro em 10 playbooks pesquisáveis + backup bruto em CSV.</p>
            </div>
            <div class="ruflo-cheatsheet-card" style="border-left:4px solid #0d9488;">
                <div class="ruflo-cheatsheet-title">🗺️ Fluxo Ponta a Ponta do Oráculo Specialist</div>
                <pre class="tool-code-block"><code>1. Descoberta &amp; Empatia  → Product Discovery + JTBD + Teste da Mãe + Design Thinking + Design Sprint
2. Alinhamento de MVP    → Lean Inception (Visão → É/Não É → Personas → Jornadas → Sequencer → MVP Canvas)
3. Construção de Backlog → PBB + User Story Mapping + 3C's + INVEST + BDD/Gherkin + DoR/DoD (Jira/Azure)
4. Priorização &amp; Metas   → WSJF (Cost of Delay ÷ Duração) + OKRs de Produto + Diagrama de Stacey
5. Escala &amp; Cadências    → SAFe + Kanban + PI Planning + Cadências Estratégia/Entrega + Planning Executivos
6. Valor &amp; Métricas      → Árvore de Métricas + North Star Metric + Amplitude/MRR + Métricas DORA</code></pre>
            </div>
            <div class="ruflo-cheatsheet-card" style="border-left:4px solid #0284c7;">
                <div class="ruflo-cheatsheet-title">⬇️ Backup Bruto Original do Miro (CSV)</div>
                <p style="color:#475569; margin:0 0 12px 0;">Arquivo integral exportado diretamente do board Miro (601 KB · 13.648 linhas) preservado no repositório:</p>
                <a href="oraculo-specialist/Oraculo_Specialist_raw.csv" download="Oraculo_Specialist_raw.csv" style="display:inline-flex; align-items:center; gap:8px; background:#0284c7; color:#fff; padding:9px 18px; border-radius:8px; text-decoration:none; font-weight:700; font-size:0.9rem;">
                    ⬇️ Baixar Exportação Bruta (.csv)
                </a>
            </div>
        </div>
    `;

    window.createStandardToolView({
        containerId: 'oraculo-specialist-view',
        kbColorKey: 'oraculo-specialist-view',
        enablePerItemInfographic: true,
        title: 'Oráculo Specialist — Produto, Discovery, Escala & Métricas (677 Frames)',
        badge: '10 Trilhas · 677 Frames · 14+ Aulas · 10 Livros',
        icon: '🎯',
        tagline: 'Acervo avançado do Miro: Projetos do Zero, Discovery, JTBD, Design Thinking/Sprint, Lean Inception, PBB, WSJF, OKRs, SAFe e DORA',
        description: 'Documentação integral extraída dos <strong>677 frames (13.648 registros)</strong> do board Miro <strong>Oraculo Specialist</strong>: <strong>10 playbooks Markdown (~416 KB)</strong> pesquisáveis + <strong>Infográfico SVG individual por trilha</strong> + <strong>Estúdio Memorex completo</strong>.',
        themeColor: '#0d9488',
        themeGradient: 'linear-gradient(135deg, #042f2e 0%, #0f172a 58%, #115e59 100%)',
        itemType: 'Oráculo Specialist',
        pills: [
            { text: '🧠 Infográfico & Memorex' },
            { text: '🔍 Discovery, JTBD & Design Sprint' },
            { text: '⚡ Lean Inception & MVP Canvas' },
            { text: '🗺️ PBB & User Story Mapping' },
            { text: '⚖️ WSJF, OKRs & SAFe + Kanban' },
            { text: '📊 Árvore de Métricas, North Star & DORA' }
        ],
        tabs: [
            { id: 'memorex', label: '🧠 Infográfico, Highlights & Memorex' },
            { id: 'all', label: '🌟 Acervo Completo (11)' },
            { id: '1. Projetos', label: '🔍 Projetos & Discovery (4)' },
            { id: '2. Lean Inception', label: '⚡ Lean Inception & Backlog (3)' },
            { id: '3. Priorização', label: '⚖️ WSJF, SAFe & Métricas (3)' },
            { id: '4. Aulas', label: '📚 Aulas, Livros & Links (1)' },
            { id: 'cheatsheet', label: '⚡ Mapa Rápido & CSV' }
        ],
        data: window.oraculoSpecialistData,
        cheatsheetHtml
    });
}

window.initOraculoSpecialistView = initOraculoSpecialistView;
