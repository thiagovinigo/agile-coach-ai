// Modern Flagship Tool-View for Oráculo Practitioner — Visual Miro Canvases + Raw Backup + Memorex
document.addEventListener('DOMContentLoaded', () => {
    initOraculoPractitionerView();
});

function initOraculoPractitionerView() {
    if (typeof window.getOraculoPractitionerData !== 'function' || typeof window.createStandardToolView !== 'function') return;

    const data = window.getOraculoPractitionerData();
    const cheatsheetHtml = `
        <div style="padding:16px 24px 40px; background:#fff; min-height:100%; border-radius:12px;">
            <div style="margin-bottom:22px; border-bottom:2px solid #e2e8f0; padding-bottom:14px;">
                <h2 style="color:#0f172a; margin:0 0 6px 0;">🔮 Oráculo Practitioner — Mapa dos Canvases Miro &amp; Backups</h2>
                <p style="color:#64748b; margin:0; font-size:15px;">Todos os quadros visuais reconstruídos fielmente a partir dos 529 frames + downloads brutos.</p>
            </div>
            <div class="ruflo-cheatsheet-card" style="border-left:4px solid #7c3aed;">
                <div class="ruflo-cheatsheet-title">🗺️ Os 11 Canvases Visuais Reconstruídos</div>
                <pre class="tool-code-block"><code>1. Acordos de Time (Modelos 01, 02 e 03)  → 8 categorias + exemplos reais TFS/ELK + fluxo da Sprint
2. Fundamentos Ágeis &amp; Liderança          → 4 Valores + Comando-Controle vs. Ágil + Scrum vs. Kanban
3. Histórias, 3C's, INVEST, BDD &amp; DoR/DoD → 6 formatos de itens + Gherkin + Checklists interativos
4. Kanban, STATIK A3 &amp; VSM                → 8 passos STATIK + As-Is/To-Be + Pizza &amp; Board Game
5. Métricas, Reports &amp; Stakeholders       → 4 métricas de fluxo + Report O/T/E + Matriz Poder×Interesse
6. Assessment 4Q, Mapa de Calor &amp; Retros  → Consolidado 4Q + Health Check + Diretiva Primária + MasterChef
7. CNV, Feedback Wrap, M3.0 &amp; GROW/PDI    → Casos reais (João/Maria) + 7 Níveis Delegation + 9 Google Drives</code></pre>
            </div>
            <div class="ruflo-cheatsheet-card" style="border-left:4px solid #10b981;">
                <div class="ruflo-cheatsheet-title">⬇️ Downloads do Acervo Integral (CSV + Índice Markdown)</div>
                <div style="display:flex; gap:10px; flex-wrap:wrap;">
                    <a href="oraculo-practitioner/Oraculo_Praticioner_raw.csv" download="Oraculo_Praticioner_raw.csv" style="background:#10b981; color:#fff; padding:9px 18px; border-radius:8px; text-decoration:none; font-weight:700; font-size:0.9rem;">⬇️ Baixar CSV Bruto (655 KB)</a>
                    <a href="oraculo-practitioner/README.md" download="Oraculo_Practitioner_README.md" style="background:#7c3aed; color:#fff; padding:9px 18px; border-radius:8px; text-decoration:none; font-weight:700; font-size:0.9rem;">📄 Baixar Índice (.md)</a>
                </div>
            </div>
        </div>
    `;

    window.createStandardToolView({
        containerId: 'oraculo-practitioner-view',
        kbColorKey: 'oraculo-practitioner-view',
        cleanKbHeader: true,
        enablePerItemInfographic: true,
        title: 'Oráculo Practitioner — Canvases Visuais do Miro (529 Frames)',
        badge: '12 Canvases Miro · Post-its · Checklists · 9 Drives',
        icon: '🔮',
        tagline: 'Quadros visuais refeitos fielmente no estilo Miro (post-its, quadrantes, matrizes e checklists) + backup integral das notas',
        description: 'Todo o conhecimento do board Miro <strong>Oraculo Praticioner</strong> reconstruído em <strong>quadros visuais interativos estilo Miro</strong> prontos para facilitar e projetar em reunião — com <strong>Infográfico SVG individual</strong>, <strong>Estúdio Memorex</strong> e <strong>notas brutas expansíveis</strong> em cada quadro.',
        themeColor: '#7c3aed',
        themeGradient: 'linear-gradient(135deg, #2e1065 0%, #0f172a 58%, #4c1d95 100%)',
        itemType: 'Oráculo Practitioner',
        pills: [
            { text: '🧩 Quadros Visuais Estilo Miro' },
            { text: '🤝 Acordos Modelos 01/02/03' },
            { text: '📝 3C’s, INVEST, BDD, DoR & DoD' },
            { text: '🩺 Assessment 4Q & Health Check' },
            { text: '💬 CNV, Feedback Wrap & M3.0' },
            { text: '📁 9 Google Drives & 81 Links' }
        ],
        tabs: [
            { id: 'all', label: '🧩 Quadros Miro (12)' },
            { id: 'recortes', label: '🖼️ Recortes Miro (14)' },
            { id: 'anexos', label: '📎 Anexos Locais (54)' },
            { id: 'memorex', label: '🧠 Infográfico & Memorex' },
            { id: '1. Acordos', label: '🤝 Acordos & Base (3)' },
            { id: '2. Histórias', label: '📝 Histórias & Kanban (4)' },
            { id: '3. Métricas', label: '📊 Métricas & Retros (3)' },
            { id: '4. Pessoas', label: '💬 CNV, M3.0 & Drives (2)' },
            { id: 'cheatsheet', label: '⚡ Mapa & Downloads' }
        ],
        customTabs: {
            recortes: {
                fullWidth: true,
                render: (area) => {
                    area.innerHTML = window.renderOraculoRecortesTab ? window.renderOraculoRecortesTab('practitioner', '#7c3aed') : '';
                }
            },
            anexos: {
                fullWidth: true,
                render: (area) => {
                    area.innerHTML = window.renderOraculoAnexosTab ? window.renderOraculoAnexosTab('practitioner', '#7c3aed') : '';
                }
            }
        },
        data,
        cheatsheetHtml
    });
}

window.initOraculoPractitionerView = initOraculoPractitionerView;
