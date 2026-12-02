// Modern Flagship Tool-View for Oráculo Specialist — Visual Miro Canvases + Raw Backup + Memorex
document.addEventListener('DOMContentLoaded', () => {
    initOraculoSpecialistView();
});

function initOraculoSpecialistView() {
    if (typeof window.getOraculoSpecialistData !== 'function' || typeof window.createStandardToolView !== 'function') return;

    const data = window.getOraculoSpecialistData();
    const cheatsheetHtml = `
        <div style="padding:16px 24px 40px; background:#fff; min-height:100%; border-radius:12px;">
            <div style="margin-bottom:22px; border-bottom:2px solid #e2e8f0; padding-bottom:14px;">
                <h2 style="color:#0f172a; margin:0 0 6px 0;">🎯 Oráculo Specialist — Mapa dos Canvases Miro &amp; Backups</h2>
                <p style="color:#64748b; margin:0; font-size:15px;">Todos os quadros visuais reconstruídos fielmente a partir dos 677 frames + downloads brutos.</p>
            </div>
            <div class="ruflo-cheatsheet-card" style="border-left:4px solid #0d9488;">
                <div class="ruflo-cheatsheet-title">🗺️ Fluxo Visual Ponta a Ponta do Specialist</div>
                <pre class="tool-code-block"><code>1. Lean Inception &amp; MVP Canvas  → Visão, É/Não É/Faz/Não Faz, Personas, Jornadas, Sequencer, MVP Canvas
2. Discovery, JTBD &amp; Mom Test   → 3 Etapas Discovery + Fórmula JTBD + Entrevistas sem viés
3. Design Thinking &amp; Sprint 5d  → 5 Fases DT + Cronograma Segunda a Sexta (Jake Knapp)
4. PBB &amp; User Story Mapping 2D  → Quadro 2D (App de Viagens &amp; Adestramento) + Agora/Depois/Não Fazer
5. WSJF, OKRs &amp; Stacey          → Tabela WSJF (Cost of Delay ÷ Duração) + OKRs + Complexidade
6. Escala SAFe + Kanban &amp; DORA  → Case ACME (110 pessoas) + Cadências + North Star + 4 Métricas DORA</code></pre>
            </div>
            <div class="ruflo-cheatsheet-card" style="border-left:4px solid #0284c7;">
                <div class="ruflo-cheatsheet-title">⬇️ Downloads do Acervo Integral (CSV + Índice Markdown)</div>
                <div style="display:flex; gap:10px; flex-wrap:wrap;">
                    <a href="oraculo-specialist/Oraculo_Specialist_raw.csv" download="Oraculo_Specialist_raw.csv" style="background:#0284c7; color:#fff; padding:9px 18px; border-radius:8px; text-decoration:none; font-weight:700; font-size:0.9rem;">⬇️ Baixar CSV Bruto (601 KB)</a>
                    <a href="oraculo-specialist/README.md" download="Oraculo_Specialist_README.md" style="background:#0d9488; color:#fff; padding:9px 18px; border-radius:8px; text-decoration:none; font-weight:700; font-size:0.9rem;">📄 Baixar Índice (.md)</a>
                </div>
            </div>
        </div>
    `;

    window.createStandardToolView({
        containerId: 'oraculo-specialist-view',
        kbColorKey: 'oraculo-specialist-view',
        cleanKbHeader: true,
        enablePerItemInfographic: true,
        title: 'Oráculo Specialist — Canvases Visuais do Miro (677 Frames)',
        badge: '10 Canvases Miro · Lean Inception · WSJF · SAFe · DORA',
        icon: '🎯',
        tagline: 'Quadros visuais refeitos fielmente no estilo Miro (post-its, matrizes, Story Map 2D e MVP Canvas) + notas brutas expansíveis',
        description: 'Todo o conhecimento do board Miro <strong>Oraculo Specialist</strong> reconstruído em <strong>quadros visuais interativos estilo Miro</strong> prontos para facilitar workshops e decisões estratégicas — com <strong>Infográfico SVG individual</strong>, <strong>Estúdio Memorex</strong> e <strong>backup integral das notas</strong>.',
        themeColor: '#0d9488',
        themeGradient: 'linear-gradient(135deg, #042f2e 0%, #0f172a 58%, #115e59 100%)',
        itemType: 'Oráculo Specialist',
        pills: [
            { text: '🧩 Quadros Visuais Estilo Miro' },
            { text: '⚡ Lean Inception & MVP Canvas' },
            { text: '🗺️ User Story Mapping 2D & PBB' },
            { text: '⚖️ Matriz WSJF, OKRs & Stacey' },
            { text: '🏛️ SAFe + Kanban (Case ACME)' },
            { text: '📊 North Star & Métricas DORA' }
        ],
        tabs: [
            { id: 'all', label: '🧩 Quadros Miro (10)' },
            { id: 'recortes', label: '🖼️ Recortes Miro (14)' },
            { id: 'anexos', label: '📎 Anexos Locais (6)' },
            { id: 'memorex', label: '🧠 Infográfico & Memorex' },
            { id: '1. Projetos', label: '⚡ Lean Inception & Discovery (4)' },
            { id: '2. PBB', label: '🗺️ PBB, Story Map & BDD (2)' },
            { id: '3. WSJF', label: '⚖️ WSJF, SAFe & DORA (3)' },
            { id: '4. Aulas', label: '📚 Aulas, Livros & Links (1)' },
            { id: 'cheatsheet', label: '⚡ Mapa & Downloads' }
        ],
        customTabs: {
            recortes: {
                fullWidth: true,
                render: (area) => {
                    area.innerHTML = window.renderOraculoRecortesTab ? window.renderOraculoRecortesTab('specialist', '#0d9488') : '';
                }
            },
            anexos: {
                fullWidth: true,
                render: (area) => {
                    area.innerHTML = window.renderOraculoAnexosTab ? window.renderOraculoAnexosTab('specialist', '#0d9488') : '';
                }
            }
        },
        data,
        cheatsheetHtml
    });
}

window.initOraculoSpecialistView = initOraculoSpecialistView;
