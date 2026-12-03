// Motor Reutilizável "Ensina-Tudo Studio" (8 Abas + Gráficos SVG ao Vivo + Estúdio de Imersão 9 Lentes + Glossário Vivo)
(function () {
    function esc(str) {
        return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function injectStudioStyles() {
        if (document.getElementById('ensina-tudo-studio-styles')) return;
        const st = document.createElement('style');
        st.id = 'ensina-tudo-studio-styles';
        st.textContent = `
            .ets-root {
                padding: 12px 20px 60px;
                background: #f1f5f9;
                border-radius: 14px;
                font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
                color: #0f172a;
                line-height: 1.6;
            }
            .ets-hero {
                background: #fff; border-radius: 26px; padding: 30px 32px;
                border: 1px solid #e2e8f0; box-shadow: 0 8px 26px rgba(15, 23, 42, 0.05);
                margin-bottom: 28px;
            }
            .ets-hero-top { display: flex; align-items: center; gap: 14px; margin-bottom: 18px; flex-wrap: wrap; }
            .ets-hero-icon {
                width: 52px; height: 52px; border-radius: 16px; background: #0f172a; color: #38bdf8;
                display: flex; align-items: center; justify-content: center; font-size: 26px;
                box-shadow: 0 8px 20px rgba(15, 23, 42, 0.22);
            }
            .ets-kicker { font-size: 0.7rem; font-weight: 900; letter-spacing: 0.16em; text-transform: uppercase; color: #64748b; }
            .ets-hero h2 { margin: 2px 0 0; font-size: 1.65rem; font-weight: 900; text-transform: uppercase; color: #0f172a; letter-spacing: -0.02em; }
            .ets-quote {
                border-left: 5px solid #4f46e5; background: #f8fafc; padding: 15px 20px;
                border-radius: 0 18px 18px 0; font-size: 1rem; font-style: italic; color: #334155; margin-bottom: 18px;
            }
            .ets-philosophy {
                background: #0f172a; color: #cbd5e1; padding: 20px 24px; border-radius: 20px; border: 1px solid #1e293b;
            }
            .ets-sec-head {
                display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
                margin: 30px 0 14px;
            }
            .ets-sec-head h3 {
                margin: 0; font-size: 1.35rem; font-weight: 900; text-transform: uppercase; color: #1e293b;
            }
            .ets-grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(265px, 1fr)); gap: 16px; }
            .ets-grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; }

            .ets-pillar-card {
                background: #fff; border-radius: 22px; padding: 20px; border: 1px solid #e2e8f0;
                box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04);
            }
            .ets-pillar-item {
                background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 10px 12px; margin-top: 9px;
            }
            .ets-pillar-item strong { display: block; font-size: 0.81rem; text-transform: uppercase; color: #0f172a; margin-bottom: 2px; }
            .ets-pillar-item span { font-size: 0.81rem; color: #475569; }

            .ets-mod-card {
                background: #fff; border-radius: 26px; border: 1px solid #e2e8f0;
                box-shadow: 0 8px 24px rgba(15, 23, 42, 0.05); overflow: hidden; margin-bottom: 28px;
                transition: box-shadow 0.2s ease, border-color 0.2s ease;
            }
            .ets-mod-card:hover { box-shadow: 0 16px 38px rgba(79, 70, 229, 0.11); border-color: #c7d2fe; }
            .ets-mod-head {
                background: linear-gradient(135deg, #0b1e49 0%, #0f172a 60%, #1e1b4b 100%);
                color: #fff; padding: 20px 24px;
                display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap;
            }
            .ets-mod-num {
                width: 42px; height: 42px; border-radius: 13px; background: #2563eb; color: #fff;
                display: flex; align-items: center; justify-content: center; font-size: 1.15rem; font-weight: 900;
                flex-shrink: 0; box-shadow: 0 6px 14px rgba(37, 99, 235, 0.45);
            }
            .ets-immersion-btn {
                background: #fff; color: #2563eb; border: none; padding: 10px 18px; border-radius: 12px;
                font-size: 0.76rem; font-weight: 900; letter-spacing: 0.07em; text-transform: uppercase;
                cursor: pointer; display: inline-flex; align-items: center; gap: 7px;
                box-shadow: 0 6px 16px rgba(0, 0, 0, 0.25); transition: all 0.16s ease; font-family: inherit;
            }
            .ets-immersion-btn:hover { background: #2563eb; color: #fff; transform: translateY(-1px); }

            .ets-mod-body { padding: 22px 24px 26px; }
            .ets-tabs {
                display: flex; flex-wrap: wrap; gap: 5px; background: #f1f5f9;
                padding: 5px; border-radius: 14px; margin-bottom: 20px;
            }
            .ets-tab {
                border: none; background: transparent; color: #64748b; padding: 7px 11px;
                border-radius: 10px; font-size: 0.73rem; font-weight: 800; text-transform: uppercase;
                cursor: pointer; transition: all 0.14s ease; font-family: inherit;
            }
            .ets-tab:hover { color: #0f172a; }
            .ets-tab.active { background: #fff; color: #2563eb; box-shadow: 0 2px 6px rgba(15, 23, 42, 0.08); }

            .ets-subbox { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 18px; padding: 18px; }
            .ets-subbox h4 { margin: 0 0 9px; font-size: 0.74rem; font-weight: 900; text-transform: uppercase; letter-spacing: 0.1em; }
            .ets-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 8px; }
            .ets-list li { display: flex; gap: 8px; font-size: 0.87rem; color: #334155; }

            .ets-readiness-row {
                display: flex; align-items: flex-start; gap: 11px; padding: 12px 14px; border-radius: 12px;
                border: 1.5px solid #e2e8f0; background: #fff; margin-bottom: 9px; cursor: pointer;
            }
            .ets-readiness-row.done { background: #ecfdf5; border-color: #34d399; }
            .ets-readiness-row input { margin-top: 4px; accent-color: #10b981; cursor: pointer; }

            /* Camada 2: Estúdio de Imersão 9 Lentes (Dark Mode) */
            .ets-back-btn {
                background: #dbeafe; color: #1e40af; border: 1px solid #93c5fd;
                padding: 9px 15px; border-radius: 11px; font-size: 0.77rem; font-weight: 900;
                text-transform: uppercase; letter-spacing: 0.06em; cursor: pointer; margin-bottom: 16px;
                display: inline-flex; align-items: center; gap: 7px; font-family: inherit;
            }
            .ets-back-btn:hover { background: #bfdbfe; }
            .ets-dark-hero {
                background: linear-gradient(135deg, #0b1e49 0%, #0f172a 60%, #1e3a8a 100%);
                border: 1px solid #1e293b; border-radius: 20px; padding: 24px 28px; color: #fff;
                margin-bottom: 18px; box-shadow: 0 16px 40px rgba(2, 6, 23, 0.22);
            }
            .ets-dark-hero h2 { color: #ffffff !important; border: none !important; padding: 0 !important; }
            .ets-dark-studio h3 { color: #ffffff !important; }
            .ets-dark-studio {
                background: #0f172a; border: 1px solid #1e293b; border-radius: 20px;
                overflow: hidden; color: #e2e8f0; box-shadow: 0 18px 44px rgba(2, 6, 23, 0.25);
            }
            .ets-lens-tabs {
                display: flex; overflow-x: auto; border-bottom: 1px solid #1e293b; background: #020617;
            }
            .ets-lens-btn {
                border: none; background: transparent; color: #94a3b8;
                padding: 14px 16px; font-size: 0.8rem; font-weight: 700; white-space: nowrap;
                cursor: pointer; border-bottom: 3px solid transparent; transition: all 0.14s ease; font-family: inherit;
            }
            .ets-lens-btn:hover { color: #f8fafc; background: rgba(30, 41, 59, 0.5); }
            .ets-lens-btn.active { color: #60a5fa; border-bottom-color: #60a5fa; background: rgba(37, 99, 235, 0.14); }
            .ets-lens-stage { padding: 24px 26px 30px; }
            .ets-dark-card {
                background: rgba(30, 41, 59, 0.68); border: 1px solid #334155; border-radius: 15px; padding: 18px;
            }
            .ets-dark-card h4 { margin: 0 0 9px; font-size: 0.98rem; font-weight: 800; color: #f8fafc; }
            .ets-dark-card p { margin: 0; color: #cbd5e1; font-size: 0.9rem; line-height: 1.62; }
            .ets-map-row {
                display: grid; grid-template-columns: 1fr 2fr; gap: 12px; align-items: start;
                background: rgba(2, 6, 23, 0.55); border: 1px solid #1e293b; border-radius: 11px; padding: 12px 14px; margin-top: 9px;
            }
            .ets-lab-row {
                display: grid; grid-template-columns: 1.1fr 2fr 1.2fr; gap: 12px; align-items: center;
                background: rgba(2, 6, 23, 0.55); border: 1px solid #1e293b; border-radius: 11px; padding: 12px 14px; margin-bottom: 8px;
            }
            @media (max-width: 720px) { .ets-map-row, .ets-lab-row { grid-template-columns: 1fr; } }
            .ets-recall-item {
                background: rgba(30, 41, 59, 0.72); border: 1px solid #334155; border-radius: 13px; overflow: hidden; margin-bottom: 11px;
            }
            .ets-recall-q {
                width: 100%; background: transparent; border: none; color: #f8fafc; padding: 15px 18px;
                text-align: left; font-size: 0.94rem; font-weight: 700; cursor: pointer;
                display: flex; align-items: center; justify-content: space-between; gap: 10px; font-family: inherit;
            }
            .ets-recall-q:hover { background: rgba(51, 65, 85, 0.5); }
            .ets-recall-a { padding: 0 18px 16px; border-top: 1px solid #334155; display: none; }
            .ets-recall-item.open .ets-recall-a { display: block; }
            .ets-dark-studio .ag-term {
                background: rgba(56, 189, 248, 0.16); color: #7dd3fc; border-bottom-color: #38bdf8;
            }
            .ets-dark-studio .ag-term:hover { background: #38bdf8; color: #020617; }
        `;
        document.head.appendChild(st);
    }

    function buildAreaSvg(points, unit, accent, gradId) {
        const W = 440, H = 185, padL = 44, padR = 16, padT = 18, padB = 28;
        const maxY = Math.max(1, ...points.map(p => p.y)) * 1.15;
        const iW = W - padL - padR, iH = H - padT - padB;
        const coords = points.map((p, i) => ({
            x: padL + (points.length > 1 ? (i / (points.length - 1)) * iW : iW / 2),
            y: padT + iH - (p.y / maxY) * iH,
            label: p.x,
            val: p.y
        }));
        const line = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ');
        const area = `${line} L ${coords[coords.length - 1].x.toFixed(1)} ${(padT + iH).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padT + iH).toFixed(1)} Z`;
        const grid = [0, 0.25, 0.5, 0.75, 1].map(f => {
            const y = padT + iH * (1 - f);
            const v = (maxY * f).toFixed(maxY >= 10 ? 0 : 1);
            return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-dasharray="3 3" />
                    <text x="${padL - 6}" y="${(y + 3).toFixed(1)}" text-anchor="end" fill="#64748b" font-size="10">${v}</text>`;
        }).join('');
        const xLbl = coords.filter((_, i) => i % Math.max(1, Math.floor(coords.length / 6)) === 0 || i === coords.length - 1).map(c =>
            `<text x="${c.x.toFixed(1)}" y="${H - 8}" text-anchor="middle" fill="#64748b" font-size="10">${c.label}</text>`
        ).join('');
        const dots = coords.map(c =>
            `<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="3.5" fill="${accent}" stroke="#fff" stroke-width="1.5"><title>${c.label} → ${c.val.toFixed(1)} ${unit || ''}</title></circle>`
        ).join('');
        return `
            <svg viewBox="0 0 ${W} ${H}" style="width:100%; height:auto; display:block;">
                <defs>
                    <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stop-color="${accent}" stop-opacity="0.34" />
                        <stop offset="95%" stop-color="${accent}" stop-opacity="0.02" />
                    </linearGradient>
                </defs>
                ${grid}
                <path d="${area}" fill="url(#${gradId})" />
                <path d="${line}" fill="none" stroke="${accent}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
                ${dots}
                ${xLbl}
            </svg>
        `;
    }

    function mountCalculator(container, formula, accent) {
        const values = {};
        formula.variables.forEach(v => { values[v.id] = v.defaultValue; });
        const varying = formula.variables.find(v => v.id === formula.chartConfig.varyingVariableId) || formula.variables[0];
        const gradId = 'etsGrad' + Math.random().toString(36).slice(2, 8);

        container.innerHTML = `
            <div style="background:#fff; border:1.5px solid #bfdbfe; border-radius:20px; padding:22px;">
                <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
                    <div style="display:flex; align-items:center; gap:10px;">
                        <div style="width:34px; height:34px; border-radius:999px; background:#eff6ff; color:${accent}; display:flex; align-items:center; justify-content:center; font-family:serif; font-style:italic; font-weight:900; font-size:1.2rem;">ƒ</div>
                        <strong style="font-size:0.98rem; color:#0f172a; text-transform:uppercase;">${esc(formula.name)}</strong>
                    </div>
                    <code style="background:#0f172a; color:#34d399; padding:5px 13px; border-radius:999px; font-weight:800; font-size:0.82rem;">${esc(formula.formulaExpression)}</code>
                </div>
                <p style="margin:0 0 12px; color:#475569; font-size:0.9rem;">${esc(formula.explanation)}</p>
                <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:12px; padding:11px 14px; font-size:0.84rem; color:#1e3a8a; margin-bottom:14px;">
                    <strong>🎯 Contexto de Aplicação:</strong> ${esc(formula.applicationContext)}
                </div>
                <div class="ets-grid-2" style="align-items:start;">
                    <div style="display:flex; flex-direction:column; gap:11px;">
                        <div style="font-size:0.72rem; font-weight:900; color:#64748b; text-transform:uppercase; letter-spacing:0.1em;">Variáveis (ajuste ao vivo)</div>
                        ${formula.variables.map(v => `
                            <div>
                                <label style="display:flex; justify-content:space-between; font-size:0.78rem; font-weight:800; color:#334155; margin-bottom:4px;">
                                    <span>${esc(v.name)}</span>
                                    <span data-vl="${v.id}" style="color:${accent}; font-family:monospace;">${v.defaultValue}</span>
                                </label>
                                <input type="range" min="${v.min}" max="${v.max}" step="${v.step}" value="${v.defaultValue}" data-var="${v.id}" style="width:100%; accent-color:${accent};" />
                            </div>
                        `).join('')}
                        <div style="border-top:1px solid #e2e8f0; padding-top:10px;">
                            <div style="font-size:0.7rem; font-weight:800; color:#64748b; text-transform:uppercase;">Resultado Atual</div>
                            <div id="ets-calc-res" style="font-size:1.85rem; font-weight:900; color:#059669;">—</div>
                            <div id="ets-calc-note" style="font-size:0.81rem; color:#475569; margin-top:3px;"></div>
                        </div>
                    </div>
                    <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:14px; padding:14px;">
                        <div style="font-size:0.72rem; font-weight:900; color:#64748b; text-transform:uppercase; margin-bottom:8px;">📈 Projeção Variando: ${esc(varying.name)}</div>
                        <div id="ets-calc-svg"></div>
                    </div>
                </div>
            </div>
        `;

        const update = () => {
            const res = formula.evalFn(values);
            container.querySelector('#ets-calc-res').textContent = `${res.toFixed(res >= 10 ? 1 : 2)} ${formula.unit || ''}`;
            const noteEl = container.querySelector('#ets-calc-note');
            if (noteEl) noteEl.textContent = typeof formula.noteFn === 'function' ? formula.noteFn(values, res) : '';
            const pts = [];
            for (let x = formula.chartConfig.min; x <= formula.chartConfig.max; x += formula.chartConfig.step) {
                pts.push({ x: String(x), y: formula.evalFn({ ...values, [formula.chartConfig.varyingVariableId]: x }) });
            }
            container.querySelector('#ets-calc-svg').innerHTML = buildAreaSvg(pts, formula.unit, accent, gradId);
        };
        container.querySelectorAll('input[data-var]').forEach(inp => {
            inp.addEventListener('input', () => {
                const id = inp.getAttribute('data-var');
                values[id] = Number(inp.value);
                const lbl = container.querySelector(`[data-vl="${id}"]`);
                if (lbl) lbl.textContent = String(values[id]);
                update();
            });
        });
        update();
    }

    window.renderEnsinaTudoStudio = function (hostEl, data) {
        if (!hostEl || !data) return;
        injectStudioStyles();
        const accent = data.accent || '#2563eb';

        hostEl.innerHTML = `<div class="ets-root"><div class="ets-path-layer"></div><div class="ets-immersion-layer" style="display:none;"></div></div>`;
        const pathLayer = hostEl.querySelector('.ets-path-layer');
        const immLayer = hostEl.querySelector('.ets-immersion-layer');

        function renderPath() {
            pathLayer.style.display = 'block';
            immLayer.style.display = 'none';
            pathLayer.innerHTML = `
                <section class="ets-hero">
                    <div class="ets-hero-top">
                        <div class="ets-hero-icon">${data.icon || '🚀'}</div>
                        <div>
                            <div class="ets-kicker">Estúdio de Maestria Ensina-Tudo · 8 Abas + 9 Lentes + Glossário Vivo</div>
                            <h2>Estrutura: ${esc(data.subject)}</h2>
                        </div>
                    </div>
                    <div class="ets-quote">${esc(data.overview)}</div>
                    <div class="ets-philosophy">
                        <div style="font-size:0.7rem; font-weight:900; letter-spacing:0.18em; text-transform:uppercase; color:#60a5fa; margin-bottom:6px;">🛡️ Mentalidade do Especialista</div>
                        <p style="margin:0; font-size:0.95rem; line-height:1.65;">${esc(data.philosophy)}</p>
                    </div>
                    <div style="margin-top:14px; font-size:0.81rem; color:#475569;">
                        💡 <strong>Integrado ao portal:</strong> termos sublinhados com <span style="color:#1d4ed8; font-weight:700; border-bottom:2px dotted #3b82f6;">💡</span> abrem o Drawer <em>Feynman 4 Níveis + Passo a Passo</em> sem sair da tela!
                    </div>
                </section>

                <div class="ets-sec-head">
                    <h3>🏛️ ${esc(data.foundationsTitle || 'Pilares Fundamentais')}</h3>
                </div>
                <div class="ets-grid-3">
                    ${(data.foundations || []).map(f => `
                        <div class="ets-pillar-card">
                            <div style="display:inline-block; background:${f.bg}; color:${f.color}; font-weight:900; font-size:0.82rem; padding:6px 13px; border-radius:10px; text-transform:uppercase; margin-bottom:6px;">${esc(f.category)}</div>
                            ${f.items.map(it => `<div class="ets-pillar-item"><strong>${esc(it.name)}</strong><span>${esc(it.description)}</span></div>`).join('')}
                        </div>
                    `).join('')}
                </div>

                <div class="ets-sec-head">
                    <h3>📚 Módulos de Maestria (8 Abas + Imersão 9 Lentes)</h3>
                    <span style="background:#ecfdf5; color:#047857; border:1px solid #a7f3d0; padding:4px 12px; border-radius:999px; font-size:0.72rem; font-weight:900; text-transform:uppercase;">⚡ Instantâneo · Zero API Key</span>
                </div>
                <div class="ets-mods-host"></div>

                <div class="ets-grid-2" style="margin-top:28px;">
                    <div style="background:#0f172a; color:#fff; border-radius:24px; padding:24px;">
                        <h3 style="margin:0 0 14px; font-size:1.05rem; font-weight:900; text-transform:uppercase;">🔧 Arsenal Prático &amp; Técnicas</h3>
                        <div style="display:flex; flex-wrap:wrap; gap:8px;">
                            ${(data.essentialTools || []).map(t => `<span style="background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.14); padding:7px 12px; border-radius:10px; font-size:0.79rem; font-weight:700;">${esc(t)}</span>`).join('')}
                        </div>
                    </div>
                    <div style="background:#fff; border:1px solid #e2e8f0; border-radius:24px; padding:24px;">
                        <h3 style="margin:0 0 12px; font-size:1.05rem; font-weight:900; text-transform:uppercase; color:#0f172a;">⚡ Heurísticas Críticas</h3>
                        ${(data.expertTips || []).map(tip => `<div style="display:flex; gap:9px; background:#f8fafc; border:1px solid #e2e8f0; padding:10px 12px; border-radius:12px; margin-bottom:8px; font-size:0.83rem; font-weight:600; color:#334155;"><span style="color:#f59e0b;">★</span><div>${esc(tip)}</div></div>`).join('')}
                    </div>
                </div>
            `;

            const modsHost = pathLayer.querySelector('.ets-mods-host');
            (data.modules || []).forEach((mod, idx) => {
                const card = document.createElement('article');
                card.className = 'ets-mod-card';
                const tabs = [
                    { id: 'overview', label: '📋 Visão Geral' },
                    { id: 'knowledge', label: '📖 Conhecimento Base' },
                    { id: 'tradeoffs', label: '⚖️ Trade-offs' },
                    { id: 'failures', label: '💥 Casos de Falha' },
                    { id: 'readiness', label: '✅ Readiness' },
                    { id: 'calculator', label: '🧮 Calculadora + Gráfico' },
                    { id: 'risks', label: '🛡️ Riscos e Erros' },
                    { id: 'expert', label: '✨ Visão de Mestre' }
                ];

                card.innerHTML = `
                    <div class="ets-mod-head">
                        <div style="display:flex; align-items:center; gap:14px;">
                            <div class="ets-mod-num" style="background:${accent};">${idx + 1}</div>
                            <div>
                                <div style="font-size:0.67rem; font-weight:900; letter-spacing:0.22em; text-transform:uppercase; color:#93c5fd;">Unidade de Especialização</div>
                                <h3 style="margin:2px 0 0; font-size:1.15rem; font-weight:900; text-transform:uppercase; color:#fff;">${esc(mod.title)}</h3>
                            </div>
                        </div>
                        <button type="button" class="ets-immersion-btn" data-imm="${mod.id}">🚀 Iniciar Imersão (9 Lentes) →</button>
                    </div>
                    <div class="ets-mod-body">
                        <div class="ets-tabs">
                            ${tabs.map((t, ti) => `<button type="button" class="ets-tab ${ti === 0 ? 'active' : ''}" data-tab="${t.id}">${t.label}</button>`).join('')}
                        </div>
                        <div class="ets-tab-panel"></div>
                    </div>
                `;

                const panel = card.querySelector('.ets-tab-panel');
                const renderTab = (tabId) => {
                    if (tabId === 'overview') {
                        panel.innerHTML = `
                            <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:18px; padding:18px 20px; margin-bottom:16px;">
                                <div style="font-size:0.7rem; font-weight:900; color:#1e40af; text-transform:uppercase; letter-spacing:0.1em; margin-bottom:5px;">📖 Resumo Executivo</div>
                                <p style="margin:0; font-size:0.96rem; color:#1e293b; font-weight:500;">${esc(mod.executiveSummary)}</p>
                            </div>
                            <div class="ets-grid-3">
                                <div class="ets-subbox"><h4 style="color:#059669;">🎯 Casos de Uso Core</h4><ul class="ets-list">${mod.coreUseCases.map(u => `<li><span style="color:#10b981;font-weight:900;">→</span><span>${esc(u)}</span></li>`).join('')}</ul></div>
                                <div class="ets-subbox"><h4 style="color:#d97706;">🚧 Gargalos de Implementação</h4><ul class="ets-list">${mod.implementationBottlenecks.map(b => `<li><span style="color:#f59e0b;font-weight:900;">→</span><span>${esc(b)}</span></li>`).join('')}</ul></div>
                                <div class="ets-subbox"><h4 style="color:#2563eb;">📊 Métricas de Sucesso</h4><ul class="ets-list">${mod.successMetrics.map(m => `<li><span style="color:#3b82f6;font-weight:900;">→</span><span>${esc(m)}</span></li>`).join('')}</ul></div>
                            </div>
                        `;
                    } else if (tabId === 'knowledge') {
                        panel.innerHTML = `<div class="ets-subbox" style="font-size:0.96rem; color:#1e293b; line-height:1.75;"><h4 style="color:${accent};">📖 Conhecimento Base Essencial</h4><p style="margin:0;">${esc(mod.didacticExplanation)}</p></div>`;
                    } else if (tabId === 'tradeoffs') {
                        panel.innerHTML = `<div class="ets-grid-3">${mod.tradeOffs.map(t => `
                            <div style="background:#fff; border:1px solid #e2e8f0; border-radius:18px; padding:16px; display:flex; flex-direction:column; gap:9px;">
                                <div style="font-weight:900; font-size:0.88rem; color:#0f172a; border-bottom:1px solid #e2e8f0; padding-bottom:7px;">⚖️ ${esc(t.factor)}</div>
                                <div style="background:#ecfdf5; border:1px solid #a7f3d0; border-radius:11px; padding:10px; font-size:0.83rem; color:#064e3b;"><strong style="display:block; font-size:0.68rem; color:#059669;">🟢 VANTAGEM</strong>${esc(t.advantage)}</div>
                                <div style="background:#fff1f2; border:1px solid #fecdd3; border-radius:11px; padding:10px; font-size:0.83rem; color:#881337;"><strong style="display:block; font-size:0.68rem; color:#e11d48;">🔴 DESVANTAGEM</strong>${esc(t.disadvantage)}</div>
                            </div>
                        `).join('')}</div>`;
                    } else if (tabId === 'failures') {
                        panel.innerHTML = mod.failureCases.map(f => `
                            <div style="background:#fff; border:1px solid #e2e8f0; border-radius:18px; padding:16px 18px; display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:14px; margin-bottom:11px;">
                                <div><div style="font-size:0.68rem; font-weight:900; color:#e11d48; text-transform:uppercase; margin-bottom:3px;">💥 Cenário de Falha</div><div style="font-weight:700; font-size:0.88rem; color:#0f172a;">${esc(f.scenario)}</div></div>
                                <div><div style="font-size:0.68rem; font-weight:900; color:#d97706; text-transform:uppercase; margin-bottom:3px;">🔍 Causa Raiz</div><div style="font-size:0.86rem; color:#475569;">${esc(f.failureReason)}</div></div>
                                <div><div style="font-size:0.68rem; font-weight:900; color:#059669; text-transform:uppercase; margin-bottom:3px;">🛡️ Prevenção</div><div style="font-size:0.86rem; color:#065f46; font-weight:500;">${esc(f.prevention)}</div></div>
                            </div>
                        `).join('');
                    } else if (tabId === 'readiness') {
                        panel.innerHTML = `<div style="margin-bottom:9px; font-size:0.84rem; color:#475569;">Marque cada requisito já ativo no seu time:</div>` +
                            mod.readinessChecklist.map(r => `
                                <label class="ets-readiness-row">
                                    <input type="checkbox" />
                                    <div><div style="font-weight:800; font-size:0.9rem; color:#0f172a;">${esc(r.check)}</div><div style="font-size:0.81rem; color:#64748b; margin-top:2px;">Por quê: ${esc(r.rationale)}</div></div>
                                </label>
                            `).join('');
                        panel.querySelectorAll('.ets-readiness-row input').forEach(cb => {
                            cb.addEventListener('change', () => cb.parentElement.classList.toggle('done', cb.checked));
                        });
                    } else if (tabId === 'calculator') {
                        panel.innerHTML = '';
                        mountCalculator(panel, mod.metricFormulas[0], accent);
                    } else if (tabId === 'risks') {
                        panel.innerHTML = `<div style="background:#fff1f2; border:1px solid #fecdd3; border-radius:18px; padding:18px;">${mod.antipatterns.map(ap => `<div style="display:flex; gap:10px; background:#fff; border:1px solid #ffe4e6; padding:11px 14px; border-radius:11px; margin-bottom:8px; font-size:0.88rem; font-weight:700; color:#9f1239;"><span style="color:#e11d48; font-weight:900;">!</span><div>${esc(ap)}</div></div>`).join('')}</div>`;
                    } else if (tabId === 'expert') {
                        panel.innerHTML = `<div style="background:#0f172a; border-radius:20px; padding:20px;" class="ets-grid-2">${mod.expertInsights.map(ins => `<div style="background:rgba(30,41,59,0.85); border:1px solid #334155; border-radius:14px; padding:16px; display:flex; gap:11px; color:#e2e8f0; font-style:italic; font-size:0.89rem;"><span style="color:#60a5fa; font-size:1.15rem;">✦</span><div>${esc(ins)}</div></div>`).join('')}</div>`;
                    }
                    if (window.decorateAgileTerms) window.decorateAgileTerms(panel);
                };

                card.querySelectorAll('.ets-tab').forEach(btn => {
                    btn.addEventListener('click', () => {
                        card.querySelectorAll('.ets-tab').forEach(b => b.classList.remove('active'));
                        btn.classList.add('active');
                        renderTab(btn.getAttribute('data-tab'));
                    });
                });
                card.querySelector('[data-imm]').addEventListener('click', () => openImmersion(mod));
                renderTab('overview');
                modsHost.appendChild(card);
            });

            if (window.decorateAgileTerms) {
                window.decorateAgileTerms(pathLayer.querySelector('.ets-hero'));
                pathLayer.querySelectorAll('.ets-pillar-card').forEach(pc => window.decorateAgileTerms(pc));
            }
        }

        function openImmersion(mod) {
            const m = mod.mastery;
            pathLayer.style.display = 'none';
            immLayer.style.display = 'block';

            const lenses = [
                { id: 'feynman', label: '👶 Técnica de Feynman (4 Níveis)' },
                { id: 'models', label: '🧠 Modelos Mentais' },
                { id: 'principles', label: '💡 Primeiros Princípios' },
                { id: 'context', label: '🎯 O Porquê (2×2)' },
                { id: 'mechanics', label: '🔧 Mecânica (Under the Hood)' },
                { id: 'application', label: '▶️ Aplicação Prática (Lab)' },
                { id: 'pitfalls', label: '⚠️ Armadilhas' },
                { id: 'expert', label: '⭐ Nuances do 1%' },
                { id: 'recall', label: '❓ Active Recall' }
            ];

            immLayer.innerHTML = `
                <button type="button" class="ets-back-btn" id="ets-back-btn">← Retornar à Visão dos Módulos</button>
                <div class="ets-dark-hero">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:6px;">
                        <span style="background:rgba(96,165,250,0.2); color:#bfdbfe; border:1px solid rgba(147,197,253,0.4); padding:3px 10px; border-radius:999px; font-size:0.7rem; font-weight:800; text-transform:uppercase;">Protocolo de Imersão Profunda · 9 Lentes</span>
                        <span style="font-size:0.78rem; color:#7dd3fc;">💡 Termos com 💡 continuam clicáveis aqui dentro!</span>
                    </div>
                    <h2 style="margin:4px 0 5px; font-size:1.55rem; font-weight:900;">${esc(m.moduleTitle)}</h2>
                    <p style="margin:0; color:#94a3b8; font-size:0.92rem;">Deep Dive Didático &amp; Aprendizado Profundo em ${esc(data.subject)}</p>
                </div>
                <div class="ets-dark-studio">
                    <div class="ets-lens-tabs">
                        ${lenses.map((l, i) => `<button type="button" class="ets-lens-btn ${i === 0 ? 'active' : ''}" data-lens="${l.id}">${l.label}</button>`).join('')}
                    </div>
                    <div class="ets-lens-stage" id="ets-lens-stage"></div>
                </div>
            `;

            immLayer.querySelector('#ets-back-btn').addEventListener('click', () => {
                renderPath();
                if (window.scrollPortalToTop) window.scrollPortalToTop(true);
            });

            const stage = immLayer.querySelector('#ets-lens-stage');
            const renderLens = (lensId) => {
                if (lensId === 'feynman') {
                    stage.innerHTML = `
                        <h3 style="margin:0 0 16px; color:#fff; font-size:1.2rem;">👶 A Essência — Técnica de Feynman em 4 Níveis</h3>
                        <div class="ets-grid-2">
                            <div class="ets-dark-card" style="border-top:4px solid #34d399;"><h4 style="color:#34d399;">Nível 1 · Para uma Criança (5 anos)</h4><p>${esc(m.feynmanExplanation.child)}</p></div>
                            <div class="ets-dark-card" style="border-top:4px solid #60a5fa;"><h4 style="color:#60a5fa;">Nível 2 · Para um Adolescente</h4><p>${esc(m.feynmanExplanation.teen)}</p></div>
                            <div class="ets-dark-card" style="border-top:4px solid #818cf8;"><h4 style="color:#818cf8;">Nível 3 · Para um Universitário</h4><p>${esc(m.feynmanExplanation.college)}</p></div>
                            <div class="ets-dark-card" style="border-top:4px solid #c084fc;"><h4 style="color:#c084fc;">Nível 4 · Para um Especialista</h4><p>${esc(m.feynmanExplanation.expert)}</p></div>
                        </div>
                    `;
                } else if (lensId === 'models') {
                    stage.innerHTML = `<h3 style="margin:0 0 16px; color:#fff; font-size:1.2rem;">🧠 Modelos Mentais &amp; Mapeamento de Analogias</h3>` +
                        m.mentalModels.map(mm => `
                            <div class="ets-dark-card" style="margin-bottom:14px;">
                                <h4 style="font-size:1.08rem;">${esc(mm.title)}</h4>
                                <p style="color:#a5b4fc; font-style:italic; margin-bottom:14px;">"${esc(mm.analogy)}"</p>
                                <div style="font-size:0.72rem; font-weight:800; color:#94a3b8; text-transform:uppercase;">Mapeamento Direto</div>
                                ${mm.mapping.map(mp => `<div class="ets-map-row"><div><span style="color:#34d399; font-weight:700;">${esc(mp.source)}</span> <span style="color:#64748b;">→</span> <span style="color:#60a5fa; font-weight:700;">${esc(mp.target)}</span></div><div style="color:#cbd5e1; font-size:0.86rem;">${esc(mp.explanation)}</div></div>`).join('')}
                            </div>
                        `).join('');
                } else if (lensId === 'principles') {
                    stage.innerHTML = `<h3 style="margin:0 0 16px; color:#fff; font-size:1.2rem;">💡 Primeiros Princípios (Desconstrução)</h3><div class="ets-grid-3">` +
                        m.firstPrinciples.map((fp, i) => `
                            <div class="ets-dark-card" style="display:flex; flex-direction:column; gap:9px;">
                                <div style="width:34px; height:34px; border-radius:999px; background:rgba(96,165,250,0.2); color:#60a5fa; display:flex; align-items:center; justify-content:center; font-weight:900;">${i + 1}</div>
                                <h4>${esc(fp.principle)}</h4>
                                <p style="flex:1;">${esc(fp.explanation)}</p>
                                <div style="background:rgba(2,6,23,0.6); border:1px solid #1e293b; border-radius:9px; padding:10px;"><div style="font-size:0.68rem; font-weight:800; color:#34d399; text-transform:uppercase; margin-bottom:2px;">Por que importa?</div><div style="font-size:0.82rem; color:#94a3b8;">${esc(fp.whyItMatters)}</div></div>
                            </div>
                        `).join('') + '</div>';
                } else if (lensId === 'context') {
                    const pc = m.problemContext;
                    stage.innerHTML = `
                        <h3 style="margin:0 0 16px; color:#fff; font-size:1.2rem;">🎯 O Porquê — Contexto &amp; Virada de Chave</h3>
                        <div class="ets-grid-2">
                            <div class="ets-dark-card" style="border-color:rgba(248,113,113,0.4); background:rgba(239,68,68,0.08);"><h4 style="color:#f87171;">⚠️ O Problema Original</h4><p>${esc(pc.theProblem)}</p></div>
                            <div class="ets-dark-card" style="border-color:rgba(251,146,60,0.4); background:rgba(249,115,22,0.08);"><h4 style="color:#fb923c;">🕰️ Como Era Feito Antes</h4><p>${esc(pc.theOldWay)}</p></div>
                            <div class="ets-dark-card" style="border-color:rgba(52,211,153,0.4); background:rgba(16,185,129,0.08);"><h4 style="color:#34d399;">💡 A Solução</h4><p>${esc(pc.theSolution)}</p></div>
                            <div class="ets-dark-card" style="border-color:rgba(129,140,248,0.45); background:rgba(99,102,241,0.12);"><h4 style="color:#a5b4fc;">🚀 Paradigm Shift</h4><p>${esc(pc.paradigmShift)}</p></div>
                        </div>
                    `;
                } else if (lensId === 'mechanics') {
                    stage.innerHTML = `<h3 style="margin:0 0 16px; color:#fff; font-size:1.2rem;">🔧 Mecânica (Under the Hood) — Passo a Passo</h3>` +
                        m.mechanics.map((mc, i) => `
                            <div class="ets-dark-card" style="margin-bottom:13px;">
                                <div style="display:flex; align-items:center; gap:11px; margin-bottom:9px;">
                                    <span style="width:28px; height:28px; border-radius:999px; background:${accent}; color:#fff; display:inline-flex; align-items:center; justify-content:center; font-weight:900;">${i + 1}</span>
                                    <h4 style="margin:0;">${esc(mc.phase)}</h4>
                                </div>
                                <p style="margin-bottom:9px;">${esc(mc.description)}</p>
                                <div style="background:rgba(2,6,23,0.6); border:1px solid #1e293b; border-radius:9px; padding:11px; font-size:0.85rem; color:#94a3b8;"><strong style="color:#cbd5e1;">Detalhes Técnicos:</strong> ${esc(mc.technicalDetails)}</div>
                                ${mc.codeOrConfigExample ? `<pre style="background:#020617; color:#7dd3fc; padding:12px 14px; border-radius:9px; border:1px solid #1e293b; font-size:0.82rem; overflow-x:auto; margin:10px 0 0;"><code>${esc(mc.codeOrConfigExample)}</code></pre>` : ''}
                            </div>
                        `).join('');
                } else if (lensId === 'application') {
                    stage.innerHTML = `<h3 style="margin:0 0 16px; color:#fff; font-size:1.2rem;">▶️ Aplicação Prática — Laboratório Guiado</h3>` +
                        m.practicalApplications.map((app, ai) => `
                            <div class="ets-dark-card" style="margin-bottom:14px;">
                                <h4 style="color:#bfdbfe; margin-bottom:12px;">#${ai + 1} Cenário: ${esc(app.scenario)}</h4>
                                <div class="ets-grid-3" style="margin-bottom:16px;">
                                    ${app.inputs.map(inp => `<div style="background:rgba(2,6,23,0.65); border:1px solid #1e293b; border-radius:9px; padding:10px 12px;"><div style="font-size:0.72rem; color:#94a3b8;">${esc(inp.name)}</div><div style="font-family:monospace; font-size:0.9rem; font-weight:800; color:#93c5fd;">${esc(inp.value)}</div></div>`).join('')}
                                </div>
                                ${app.stepByStepExecution.map((st, si) => `<div class="ets-lab-row"><div style="color:#34d399; font-weight:800; font-size:0.85rem;">${si + 1}. ${esc(st.step)}</div><div style="color:#cbd5e1; font-size:0.86rem;">${esc(st.action)}</div><div style="background:#020617; color:#7dd3fc; border:1px solid #1e293b; border-radius:8px; padding:6px 9px; font-family:monospace; font-size:0.8rem; font-weight:700;">${esc(st.result)}</div></div>`).join('')}
                                <div class="ets-grid-2" style="margin-top:14px;">
                                    <div style="background:rgba(16,185,129,0.1); border:1px solid rgba(52,211,153,0.35); border-radius:11px; padding:12px;"><div style="font-size:0.7rem; font-weight:900; color:#34d399; text-transform:uppercase; margin-bottom:3px;">✅ Output Final</div><div style="font-family:monospace; font-size:0.88rem; color:#ecfdf5; font-weight:700;">${esc(app.finalOutput)}</div></div>
                                    <div style="background:rgba(59,130,246,0.1); border:1px solid rgba(96,165,250,0.35); border-radius:11px; padding:12px;"><div style="font-size:0.7rem; font-weight:900; color:#60a5fa; text-transform:uppercase; margin-bottom:3px;">📈 Impacto no Negócio</div><div style="font-size:0.86rem; color:#e0f2fe;">${esc(app.businessImpact)}</div></div>
                                </div>
                            </div>
                        `).join('');
                } else if (lensId === 'pitfalls') {
                    stage.innerHTML = `<h3 style="margin:0 0 16px; color:#fff; font-size:1.2rem;">⚠️ Armadilhas &amp; Concepções Erradas</h3><div class="ets-grid-2">` +
                        m.pitfalls.map(pf => `
                            <div class="ets-dark-card" style="border-left:4px solid #ef4444;">
                                <div style="font-size:0.68rem; font-weight:900; color:#f87171; text-transform:uppercase; margin-bottom:3px;">❌ Mito / Erro Comum</div>
                                <div style="color:#fff; font-weight:700; margin-bottom:10px;">"${esc(pf.misconception)}"</div>
                                <div style="font-size:0.68rem; font-weight:900; color:#34d399; text-transform:uppercase; margin-bottom:3px;">✅ A Realidade</div>
                                <p style="margin-bottom:10px;">${esc(pf.reality)}</p>
                                <div style="background:rgba(2,6,23,0.6); border:1px solid #1e293b; border-radius:9px; padding:11px;"><div style="font-size:0.68rem; font-weight:900; color:#60a5fa; text-transform:uppercase; margin-bottom:3px;">🛡️ Como Evitar</div><div style="font-size:0.84rem; color:#cbd5e1;">${esc(pf.howToAvoid)}</div>${pf.example ? `<pre style="background:#020617; color:#a5b4fc; padding:8px 10px; border-radius:7px; font-size:0.77rem; margin:8px 0 0; white-space:pre-wrap;">${esc(pf.example)}</pre>` : ''}</div>
                            </div>
                        `).join('') + '</div>';
                } else if (lensId === 'expert') {
                    stage.innerHTML = `<h3 style="margin:0 0 16px; color:#fff; font-size:1.2rem;">⭐ Nuances de Especialista (O 1%)</h3>` +
                        m.expertNuances.map(nu => `
                            <div class="ets-dark-card" style="margin-bottom:13px; border-left:4px solid #facc15;">
                                <h4 style="color:#facc15;">${esc(nu.nuance)}</h4>
                                <div style="font-size:0.7rem; font-weight:800; color:#94a3b8; text-transform:uppercase; margin-bottom:3px;">Cenário (Edge Case)</div>
                                <p style="margin-bottom:10px;">${esc(nu.scenario)}</p>
                                <div style="background:rgba(2,6,23,0.65); border:1px solid #1e293b; border-radius:9px; padding:12px;"><div style="font-size:0.7rem; font-weight:900; color:#34d399; text-transform:uppercase; margin-bottom:3px;">⭐ Abordagem Sênior</div><div style="color:#f1f5f9; font-size:0.88rem;">${esc(nu.expertApproach)}</div></div>
                            </div>
                        `).join('');
                } else if (lensId === 'recall') {
                    stage.innerHTML = `<h3 style="margin:0 0 8px; color:#fff; font-size:1.2rem;">❓ Active Recall — Auto-Teste de Fixação</h3><p style="margin:0 0 16px; color:#94a3b8; font-size:0.88rem;">Tente responder antes de abrir cada cartão para consolidar o conhecimento na memória de longo prazo.</p>` +
                        m.activeRecall.map((rc, ri) => `
                            <div class="ets-recall-item">
                                <button type="button" class="ets-recall-q"><span>Q${ri + 1}: ${esc(rc.question)}</span><span style="color:#60a5fa; font-size:0.8rem;">▾ Ver resposta</span></button>
                                <div class="ets-recall-a">
                                    <div style="margin:11px 0 9px; font-size:0.83rem; color:#fde047; font-style:italic;">💡 Dica: ${esc(rc.hint)}</div>
                                    <div style="background:rgba(37,99,235,0.16); border:1px solid rgba(96,165,250,0.35); border-radius:9px; padding:12px; color:#f8fafc; font-size:0.9rem;">${esc(rc.answer).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</div>
                                </div>
                            </div>
                        `).join('');
                    stage.querySelectorAll('.ets-recall-q').forEach(b => b.addEventListener('click', () => b.parentElement.classList.toggle('open')));
                }
                if (window.decorateAgileTerms) window.decorateAgileTerms(stage);
            };

            immLayer.querySelectorAll('.ets-lens-btn').forEach(b => {
                b.addEventListener('click', () => {
                    immLayer.querySelectorAll('.ets-lens-btn').forEach(x => x.classList.remove('active'));
                    b.classList.add('active');
                    renderLens(b.getAttribute('data-lens'));
                });
            });
            renderLens('feynman');
            if (window.scrollPortalToTop) window.scrollPortalToTop(true);
        }

        renderPath();
    };
})();
