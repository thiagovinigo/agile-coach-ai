// Modern Tool-View for Técnicas de Facilitação (205 Técnicas Comportamentais & Estruturas)
document.addEventListener('DOMContentLoaded', () => {
    initTecnicasFacilitacaoView();
});

function initTecnicasFacilitacaoView() {
    if (typeof tecnicasData === 'undefined' || typeof window.createStandardToolView !== 'function') return;

    if (!document.getElementById('tecnicas-style')) {
        const style = document.createElement('style');
        style.id = 'tecnicas-style';
        style.innerHTML = `
            .din-execution-list ol { padding-left: 20px; margin: 0; }
            .din-execution-list li { margin-bottom: 10px; }
            .din-execution-list li strong { color: #0f172a; }
        `;
        document.head.appendChild(style);
    }

    const renderTecnicaHtml = (tec, category) => `
        <div style="background:#fff; border:1px solid #e2e8f0; border-radius:12px; overflow:hidden; box-shadow:0 4px 10px rgba(0,0,0,0.03);">
            <div style="background:linear-gradient(135deg, #2e1065, #4c1d95); padding:24px 28px; color:#fff;">
                <div style="display:flex; align-items:center; gap:14px;">
                    <span style="font-size:2.4rem; background:rgba(255,255,255,0.12); padding:10px 14px; border-radius:12px;">${tec.icon || '🧠'}</span>
                    <div>
                        <span style="color:#c4b5fd; font-weight:800; text-transform:uppercase; font-size:0.78rem; letter-spacing:1px;">${category}</span>
                        <h3 style="margin:4px 0 0 0; font-size:1.65rem; color:#fff;">${tec.title}</h3>
                    </div>
                </div>
            </div>

            <div style="padding:26px 28px;">
                <div style="display:flex; gap:18px; flex-wrap:wrap; margin-bottom:22px;">
                    <div style="flex:1; min-width:260px;">
                        <h4 style="color:#334155; font-size:1.1rem; border-bottom:2px solid #f1f5f9; padding-bottom:8px; margin:0 0 10px 0;">🧠 O que é e por que fazer esta técnica?</h4>
                        <p style="color:#475569; font-size:1.02rem; line-height:1.65; margin:0;">${tec.detail || ''}</p>
                    </div>
                    <div style="flex:1; min-width:260px; background:#faf5ff; padding:16px 20px; border-left:4px solid #8b5cf6; border-radius:0 8px 8px 0;">
                        <h4 style="color:#5b21b6; font-size:1.05rem; margin:0 0 8px 0;">🎯 Qual problema ajuda a solucionar?</h4>
                        <p style="color:#4c1d95; font-size:1rem; line-height:1.6; margin:0; font-style:italic;">${tec.examples || ''}</p>
                    </div>
                </div>

                <div style="margin-bottom:22px;">
                    <h4 style="color:#334155; font-size:1.1rem; border-bottom:2px solid #f1f5f9; padding-bottom:8px; margin:0 0 12px 0;">⚙️ Passo a Passo do Facilitador</h4>
                    <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; padding:18px 20px;">
                        <div style="color:#334155; font-size:1rem; line-height:1.7;" class="din-execution-list">${tec.execution || ''}</div>
                    </div>
                </div>

                <div>
                    <h4 style="color:#334155; font-size:1.1rem; border-bottom:2px solid #f1f5f9; padding-bottom:8px; margin:0 0 12px 0;">🏆 Resultado &amp; Visual da Técnica</h4>
                    <div style="background:#f0fdf4; border:1px solid #bbf7d0; padding:14px 18px; border-radius:8px; margin-bottom:18px;">
                        <p style="color:#166534; font-size:1.02rem; line-height:1.6; margin:0; font-weight:500;">${tec.result || 'Melhor facilitação das interações e segurança psicológica do time.'}</p>
                    </div>
                    ${tec.board_html ? `
                    <div style="border:2px solid #e2e8f0; border-radius:12px; padding:18px; background:#fff; overflow-x:auto;">
                        ${tec.board_html}
                    </div>` : ''}
                </div>
            </div>
        </div>
    `;

    const data = {};
    let totalCount = 0;
    Object.keys(tecnicasData).forEach((cat, cIdx) => {
        const arr = tecnicasData[cat] || [];
        totalCount += arr.length;
        data[cat] = arr.map((tec, iIdx) => ({
            id: `tec-${cIdx}-${iIdx}`,
            title: tec.title,
            icon: tec.icon || '🧠',
            description: (tec.detail || '').replace(/<[^>]+>/g, '').slice(0, 140),
            renderHtml: () => renderTecnicaHtml(tec, cat)
        }));
    });

    window.createStandardToolView({
        containerId: 'tecnicas-facilitacao-view',
        kbColorKey: 'tecnicas-facilitacao-view',
        cleanKbHeader: true,
        enablePerItemInfographic: true,
        title: 'Técnicas de Facilitação — Liderança, Estruturas & Conflitos',
        badge: `${totalCount} Técnicas Comportamentais`,
        icon: '🧠',
        tagline: 'Liberating Structures, Management 3.0, Facilitação Remota e Sensemaking para destravar grupos complexos',
        description: `Acervo completo com <strong>${totalCount} técnicas de facilitação</strong> organizadas em 4 pilares comportamentais — agora com <strong>Infográfico &amp; Memorex</strong> no topo + <strong>Canvas Visual e mapa SVG</strong> em cada técnica.`,
        themeColor: '#8b5cf6',
        themeGradient: 'linear-gradient(135deg, #2e1065 0%, #0f172a 58%, #4c1d95 100%)',
        itemType: 'Técnicas de Facilitação',
        pills: [
            { text: '🧠 Infográfico & Memorex' },
            { text: '🕊️ Liberating Structures (50)' },
            { text: '⚡ Management 3.0 (55)' },
            { text: '🌐 Facilitação Remota (50)' },
            { text: '🧭 Sensemaking & Conflitos (50)' }
        ],
        tabs: [
            { id: 'memorex', label: '🧠 Infográfico, Highlights & Memorex' },
            { id: 'all', label: `🌟 Todas (${totalCount})` },
            { id: 'Liberating', label: '🕊️ Liberating Structures (50)' },
            { id: 'Management', label: '⚡ Management 3.0 (55)' },
            { id: 'Remota', label: '🌐 Remota (50)' },
            { id: 'Sensemaking', label: '🧭 Sensemaking (50)' }
        ],
        data
    });
}

window.initTecnicasFacilitacaoView = initTecnicasFacilitacaoView;
