// Modern Flagship Tool-View for Oráculo Practitioner (Acervo Completo do Board Miro)
document.addEventListener('DOMContentLoaded', () => {
    initOraculoPractitionerView();
});

function initOraculoPractitionerView() {
    if (typeof window.oraculoPractitionerData === 'undefined' || typeof window.createStandardToolView !== 'function') return;

    const cheatsheetHtml = `
        <div style="padding:16px 24px 40px; background:#fff; min-height:100%; border-radius:12px;">
            <div style="margin-bottom:22px; border-bottom:2px solid #e2e8f0; padding-bottom:14px;">
                <h2 style="color:#0f172a; margin:0 0 6px 0;">🔮 Oráculo Practitioner — Mapa Rápido das 10 Trilhas &amp; Drives</h2>
                <p style="color:#64748b; margin:0; font-size:15px;">Consolidação dos 529 frames do Miro em 10 playbooks pesquisáveis + backup bruto em CSV.</p>
            </div>
            <div class="ruflo-cheatsheet-card" style="border-left:4px solid #7c3aed;">
                <div class="ruflo-cheatsheet-title">🗺️ Mapa das 10 Trilhas Documentadas</div>
                <pre class="tool-code-block"><code>01. Fundamentos Ágeis, Lean &amp; Scrum     → Manifesto, Lean, Agile Clock, Papéis, Scrum vs. Kanban
02. Acordos de Time &amp; Teambuilding      → Modelos 01, 02 e 03, Regras, Agenda, Identidade &amp; Missão
03. Refinamento, Histórias &amp; BDD        → 3C's, INVEST, Job/Tech Story, Gherkin, Protótipo, DoR &amp; DoD
04. Kanban, STATIK (A3) &amp; VSM           → STATIK passo a passo, VSM As-Is/To-Be, Classes de Serviço
05. Workshops &amp; Simulações              → Kanban Pizza Game, Board Game, Rounds 1–20, Conhecendo o Miro
06. Métricas, Reports &amp; Stakeholders    → Lead/Cycle Time, Throughput, CFD, NoEstimates, Report 3 níveis
07. Assessment, Radar &amp; Health Check    → Leitura de Ambiente, Consolidado 4Q, Mapa de Calor, PDCA, eNPS
08. Retrospectivas &amp; Facilitação        → Diretiva Primária, MasterChef, Futurospectiva, Happiness Door
09. CNV, Feedback, M3.0 &amp; GROW/PDI      → Casos CNV, Feedback Wrap, Q12, Delegation Poker, Personal Map, 1:1
10. Aulas, Drives &amp; 81 Referências      → 22+ aulas, 9 pastas Google Drive (KSD, KSI, PM3, PACC) &amp; livros</code></pre>
            </div>
            <div class="ruflo-cheatsheet-card" style="border-left:4px solid #10b981;">
                <div class="ruflo-cheatsheet-title">⬇️ Backup Bruto Original do Miro (CSV)</div>
                <p style="color:#475569; margin:0 0 12px 0;">Arquivo integral exportado diretamente do board Miro (655 KB · 15.804 linhas) preservado no repositório:</p>
                <a href="oraculo-practitioner/Oraculo_Praticioner_raw.csv" download="Oraculo_Praticioner_raw.csv" style="display:inline-flex; align-items:center; gap:8px; background:#10b981; color:#fff; padding:9px 18px; border-radius:8px; text-decoration:none; font-weight:700; font-size:0.9rem;">
                    ⬇️ Baixar Exportação Bruta (.csv)
                </a>
            </div>
        </div>
    `;

    window.createStandardToolView({
        containerId: 'oraculo-practitioner-view',
        kbColorKey: 'oraculo-practitioner-view',
        enablePerItemInfographic: true,
        title: 'Oráculo Practitioner — Base Completa do Miro (529 Frames)',
        badge: '10 Trilhas · 22+ Aulas · 9 Drives · 81 Referências',
        icon: '🔮',
        tagline: 'Todo o conhecimento prático de Agile Coaching, Dinâmicas, Canvases, Workshops, Métricas, CNV e Management 3.0 documentado',
        description: 'Acervo integral extraído e organizado a partir dos <strong>529 frames (15.804 registros)</strong> do board Miro <strong>Oraculo Praticioner</strong>: <strong>10 playbooks em Markdown</strong> pesquisáveis e baixáveis + <strong>Infográfico SVG individual em cada trilha</strong> + <strong>Estúdio Memorex completo</strong>.',
        themeColor: '#7c3aed',
        themeGradient: 'linear-gradient(135deg, #2e1065 0%, #0f172a 58%, #4c1d95 100%)',
        itemType: 'Oráculo Practitioner',
        pills: [
            { text: '🧠 Infográfico & Memorex' },
            { text: '📚 10 Playbooks Markdown (~495 KB)' },
            { text: '🤝 Acordos Modelos 01/02/03' },
            { text: '📝 INVEST, BDD, DoR & DoD' },
            { text: '🩺 Radar, Mapa de Calor & Health Check' },
            { text: '📁 9 Google Drives & 81 Links' }
        ],
        tabs: [
            { id: 'memorex', label: '🧠 Infográfico, Highlights & Memorex' },
            { id: 'all', label: '🌟 Acervo Completo (11)' },
            { id: '1. Fundamentos', label: '🧭 Fundamentos & Time (3)' },
            { id: '2. Backlog', label: '📝 Backlog, Kanban & Jogos (3)' },
            { id: '3. Métricas', label: '📊 Métricas & Retros (3)' },
            { id: '4. Pessoas', label: '💬 CNV, M3.0 & Drives (2)' },
            { id: 'cheatsheet', label: '⚡ Mapa Rápido & CSV' }
        ],
        data: window.oraculoPractitionerData,
        cheatsheetHtml
    });
}

window.initOraculoPractitionerView = initOraculoPractitionerView;
