// Modern Tool-View for Material do Facilitador: Dinâmicas (209 Dinâmicas com Canvas Visual)
document.addEventListener('DOMContentLoaded', () => {
    initFacilitadorDinamicasView();
});

function initFacilitadorDinamicasView() {
    if (typeof facilitadorDinamicasData === 'undefined' || typeof window.createStandardToolView !== 'function') return;

    if (!document.getElementById('dinamicas-style')) {
        const style = document.createElement('style');
        style.id = 'dinamicas-style';
        style.innerHTML = `
            .din-execution-list ol { padding-left: 20px; margin: 0; }
            .din-execution-list li { margin-bottom: 10px; }
            .din-execution-list li strong { color: #0f172a; }
        `;
        document.head.appendChild(style);
    }

    const renderDinamicaHtml = (din, category) => `
        <div style="background:#fff; border:1px solid #e2e8f0; border-radius:12px; overflow:hidden; box-shadow:0 4px 10px rgba(0,0,0,0.03);">
            <div style="background:linear-gradient(135deg, #0f172a, #1e293b); padding:24px 28px; color:#fff;">
                <div style="display:flex; align-items:center; gap:14px;">
                    <span style="font-size:2.4rem; background:rgba(255,255,255,0.1); padding:10px 14px; border-radius:12px;">${din.icon || '📌'}</span>
                    <div>
                        <span style="color:#fb923c; font-weight:800; text-transform:uppercase; font-size:0.78rem; letter-spacing:1px;">${category}</span>
                        <h3 style="margin:4px 0 0 0; font-size:1.65rem; color:#fff;">${din.title}</h3>
                    </div>
                </div>
            </div>

            <div style="padding:26px 28px;">
                <div style="display:flex; gap:18px; flex-wrap:wrap; margin-bottom:22px;">
                    <div style="flex:1; min-width:260px;">
                        <h4 style="color:#334155; font-size:1.1rem; border-bottom:2px solid #f1f5f9; padding-bottom:8px; margin:0 0 10px 0;">🧠 O que é e por que fazer?</h4>
                        <p style="color:#475569; font-size:1.02rem; line-height:1.65; margin:0;">${din.detail || ''}</p>
                    </div>
                    <div style="flex:1; min-width:260px; background:#fff7ed; padding:16px 20px; border-left:4px solid #f97316; border-radius:0 8px 8px 0;">
                        <h4 style="color:#9a3412; font-size:1.05rem; margin:0 0 8px 0;">🎯 O problema que soluciona</h4>
                        <p style="color:#7c2d12; font-size:1rem; line-height:1.6; margin:0; font-style:italic;">${din.examples || ''}</p>
                    </div>
                </div>

                <div style="margin-bottom:22px; background:#f0f9ff; padding:14px 18px; border-left:4px solid #0ea5e9; border-radius:0 8px 8px 0;">
                    <h4 style="color:#0369a1; font-size:1rem; margin:0 0 6px 0;">🛠️ Material Necessário / Preparação</h4>
                    <p style="color:#0c4a6e; font-size:0.98rem; line-height:1.6; margin:0;">${din.materials || 'Post-its, canetas e quadro branco (ou board virtual no Miro/Mural).'}</p>
                </div>

                <div style="margin-bottom:22px;">
                    <h4 style="color:#334155; font-size:1.1rem; border-bottom:2px solid #f1f5f9; padding-bottom:8px; margin:0 0 12px 0;">⚙️ Passo a Passo na Sessão</h4>
                    <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:18px 20px;">
                        <div style="color:#334155; font-size:1rem; line-height:1.7;" class="din-execution-list">${din.execution || ''}</div>
                    </div>
                </div>

                <div>
                    <h4 style="color:#334155; font-size:1.1rem; border-bottom:2px solid #f1f5f9; padding-bottom:8px; margin:0 0 12px 0;">🏆 Resultado Esperado &amp; Canvas Visual</h4>
                    ${din.result ? `
                    <div style="background:#f0fdf4; border:1px solid #bbf7d0; padding:14px 18px; border-radius:8px; margin-bottom:18px;">
                        <p style="color:#166534; font-size:1.02rem; line-height:1.6; margin:0; font-weight:500;">${din.result}</p>
                    </div>` : ''}
                    ${din.board_html ? `
                    <div style="border:2px solid #e2e8f0; border-radius:12px; padding:18px; background:#fff; overflow-x:auto;">
                        ${din.board_html}
                    </div>` : ''}
                </div>
            </div>
        </div>
    `;

    const data = {};
    let totalCount = 0;
    Object.keys(facilitadorDinamicasData).forEach((cat, cIdx) => {
        const arr = facilitadorDinamicasData[cat] || [];
        totalCount += arr.length;
        data[cat] = arr.map((din, iIdx) => ({
            id: `din-${cIdx}-${iIdx}`,
            title: din.title,
            icon: din.icon || '📌',
            description: (din.detail || '').replace(/<[^>]+>/g, '').slice(0, 140),
            renderHtml: () => renderDinamicaHtml(din, cat)
        }));
    });

    window.createStandardToolView({
        containerId: 'facilitador-dinamicas-view',
        kbColorKey: 'facilitador-dinamicas-view',
        cleanKbHeader: true,
        enablePerItemInfographic: true,
        title: 'Playbook do Facilitador — Catálogo de Dinâmicas Ágeis',
        badge: `${totalCount} Dinâmicas c/ Canvas Visual`,
        icon: '📖',
        tagline: 'Lean Inception, Scrum & Retrospectivas, Kanban & Fluxo e Design Thinking com passo a passo e quadros prontos',
        description: `Biblioteca completa com <strong>${totalCount} dinâmicas facilitadas</strong> no padrão das ferramentas: <strong>Infográfico &amp; Memorex</strong> no topo + <strong>Canvas Visual interativo + Infográfico SVG individual</strong> em cada dinâmica.`,
        themeColor: '#f97316',
        themeGradient: 'linear-gradient(135deg, #431407 0%, #0f172a 58%, #9a3412 100%)',
        itemType: 'Dinâmicas Facilitador',
        pills: [
            { text: '🧠 Infográfico & Memorex' },
            { text: '🚀 Lean Inception & Produto (50)' },
            { text: '🔄 Scrum & Retros (59)' },
            { text: '🩵 Kanban & Fluxo (50)' },
            { text: '🎨 Design Thinking (50)' }
        ],
        tabs: [
            { id: 'memorex', label: '🧠 Infográfico, Highlights & Memorex' },
            { id: 'all', label: `🌟 Todas (${totalCount})` },
            { id: 'Lean Inception', label: '🚀 Lean Inception (50)' },
            { id: 'Scrum', label: '🔄 Scrum & Retros (59)' },
            { id: 'Kanban', label: '🩵 Kanban & Fluxo (50)' },
            { id: 'Design Thinking', label: '🎨 Design Thinking (50)' }
        ],
        data
    });
}

window.initFacilitadorDinamicasView = initFacilitadorDinamicasView;
