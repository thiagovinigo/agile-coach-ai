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
            .ets-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
            .ets-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
            @media (max-width: 900px) { .ets-grid-3 { grid-template-columns: 1fr; } }
            @media (max-width: 760px) { .ets-grid-2 { grid-template-columns: 1fr; } }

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

            /* Camada 2: Estúdio de Imersão 9 Lentes (Visual Fiel ao Ensina-Tudo v12 Dark Studio) */
            .ets-back-btn {
                background: #eef2ff; color: #4338ca; border: 1px solid #c7d2fe;
                padding: 10px 16px; border-radius: 12px; font-size: 0.76rem; font-weight: 900;
                text-transform: uppercase; letter-spacing: 0.08em; cursor: pointer; margin-bottom: 18px;
                display: inline-flex; align-items: center; gap: 7px; font-family: inherit;
                transition: all 0.16s ease;
            }
            .ets-back-btn:hover { background: #e0e7ff; transform: translateX(-2px); }
            .ets-dark-hero {
                background: #0f172a;
                border: 1px solid #1e293b; border-radius: 20px; padding: 30px 32px; color: #fff;
                margin-bottom: 22px; box-shadow: 0 22px 50px rgba(2, 6, 23, 0.35);
                position: relative; overflow: hidden;
            }
            .ets-dark-hero::before {
                content: ''; position: absolute; top: -70px; right: -70px; width: 260px; height: 260px;
                background: radial-gradient(circle, rgba(99, 102, 241, 0.28) 0%, rgba(15, 23, 42, 0) 70%);
                pointer-events: none;
            }
            .ets-dark-hero h2 { color: #ffffff !important; border: none !important; padding: 0 !important; font-size: 1.75rem; letter-spacing: -0.02em; }
            .ets-dark-studio {
                background: #0f172a; border: 1px solid #1e293b; border-radius: 20px;
                overflow: hidden; color: #e2e8f0; box-shadow: 0 22px 54px rgba(2, 6, 23, 0.38);
            }
            .ets-dark-studio h3 { color: #ffffff !important; font-size: 1.4rem; font-weight: 800; letter-spacing: -0.01em; }
            /* Barra das 9 lentes sem scrollbar feia — todas visíveis em pílulas elegantes */
            .ets-lens-tabs {
                display: flex; flex-wrap: wrap; gap: 6px; padding: 14px 18px;
                border-bottom: 1px solid #1e293b; background: rgba(2, 6, 23, 0.65);
            }
            .ets-lens-btn {
                border: 1px solid rgba(51, 65, 85, 0.7); background: rgba(15, 23, 42, 0.85); color: #94a3b8;
                padding: 9px 14px; border-radius: 10px; font-size: 0.8rem; font-weight: 700; white-space: nowrap;
                cursor: pointer; transition: all 0.16s ease; font-family: inherit;
                display: inline-flex; align-items: center; gap: 6px;
            }
            .ets-lens-btn:hover { color: #f8fafc; border-color: #475569; background: rgba(30, 41, 59, 0.9); }
            .ets-lens-btn.active {
                color: #c7d2fe; border-color: #6366f1;
                background: linear-gradient(135deg, rgba(79, 70, 229, 0.32), rgba(59, 130, 246, 0.22));
                box-shadow: 0 4px 14px rgba(79, 70, 229, 0.28);
            }
            .ets-lens-stage { padding: 30px 32px 36px; }
            .ets-dark-card {
                background: rgba(30, 41, 59, 0.55); border: 1px solid #334155; border-radius: 16px;
                padding: 22px 24px; position: relative; overflow: hidden;
                transition: border-color 0.18s ease, transform 0.18s ease;
            }
            .ets-dark-card:hover { border-color: #475569; }
            .ets-dark-card h4 { margin: 0 0 11px; font-size: 1.02rem; font-weight: 800; color: #f8fafc; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
            .ets-dark-card p { margin: 0; color: #cbd5e1; font-size: 0.94rem; line-height: 1.68; }
            .ets-lvl-pill {
                display: inline-block; font-size: 0.72rem; font-weight: 800; padding: 3px 9px;
                border-radius: 7px; letter-spacing: 0.03em;
            }
            .ets-mech-card {
                background: rgba(30, 41, 59, 0.5); border: 1px solid #334155; border-radius: 16px;
                overflow: hidden; margin-bottom: 18px;
            }
            .ets-mech-head {
                background: #1e293b; padding: 15px 22px; border-bottom: 1px solid #334155;
                display: flex; align-items: center; gap: 14px;
            }
            .ets-mech-num {
                width: 34px; height: 34px; border-radius: 999px;
                background: rgba(99, 102, 241, 0.22); color: #818cf8; border: 1px solid rgba(129, 140, 248, 0.35);
                display: inline-flex; align-items: center; justify-content: center; font-weight: 900; font-size: 0.95rem; flex-shrink: 0;
            }
            .ets-mech-body { padding: 20px 22px; display: flex; flex-direction: column; gap: 14px; }
            .ets-map-row {
                display: grid; grid-template-columns: 1.15fr 2fr; gap: 14px; align-items: center;
                background: rgba(2, 6, 23, 0.58); border: 1px solid #1e293b; border-radius: 12px; padding: 14px 16px; margin-top: 10px;
            }
            .ets-lab-row {
                display: grid; grid-template-columns: 1.2fr 2fr 1.2fr; gap: 14px; align-items: center;
                background: rgba(2, 6, 23, 0.58); border: 1px solid #1e293b; border-radius: 12px; padding: 14px 16px; margin-bottom: 10px;
            }
            @media (max-width: 760px) { .ets-map-row, .ets-lab-row { grid-template-columns: 1fr; } }
            .ets-recall-item {
                background: rgba(30, 41, 59, 0.65); border: 1px solid #334155; border-radius: 14px; overflow: hidden; margin-bottom: 12px;
            }
            .ets-recall-q {
                width: 100%; background: transparent; border: none; color: #f8fafc; padding: 17px 20px;
                text-align: left; font-size: 0.96rem; font-weight: 700; cursor: pointer;
                display: flex; align-items: center; justify-content: space-between; gap: 12px; font-family: inherit;
                transition: background 0.16s ease;
            }
            .ets-recall-q:hover { background: rgba(51, 65, 85, 0.55); }
            .ets-recall-chev { color: #94a3b8; transition: transform 0.2s ease; display: inline-flex; flex-shrink: 0; }
            .ets-recall-item.open .ets-recall-chev { transform: rotate(180deg); color: #818cf8; }
            .ets-recall-a { padding: 14px 20px 20px; border-top: 1px solid rgba(51, 65, 85, 0.7); display: none; }
            .ets-recall-item.open .ets-recall-a { display: block; }
            .ets-lens-title {
                margin: 0 0 22px; color: #ffffff !important; font-size: 1.42rem; font-weight: 700;
                display: flex; align-items: center; gap: 11px; letter-spacing: -0.01em;
                border: none !important; padding: 0 !important;
            }
            .ets-flow-strip {
                display: flex; flex-wrap: wrap; align-items: center; gap: 8px;
                background: rgba(2, 6, 23, 0.52); border: 1px solid #1e293b; border-radius: 12px;
                padding: 10px 14px; margin-bottom: 20px; font-size: 0.76rem; font-weight: 700; color: #94a3b8;
            }
            .ets-flow-chip {
                display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px;
                border-radius: 999px; font-size: 0.73rem; font-weight: 800;
            }
            .ets-step-badge {
                width: 24px; height: 24px; border-radius: 999px;
                background: rgba(52, 211, 153, 0.14); color: #34d399; border: 1px solid rgba(52, 211, 153, 0.28);
                display: inline-flex; align-items: center; justify-content: center;
                font-size: 0.72rem; font-weight: 900; flex-shrink: 0;
            }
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

            const stripNum = (s) => String(s || '').replace(/^\s*\d+[\.\)\-]\s*/, '');
            const svgIcon = (name, size, color) => {
                const sz = size || 16;
                const col = color || 'currentColor';
                const paths = {
                    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
                    brain: '<path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-1.54"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-1.54"/>',
                    bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
                    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
                    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
                    play: '<circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>',
                    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
                    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
                    help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
                    chevron: '<path d="m6 9 6 6 6-6"/>'
                };
                return `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;">${paths[name] || ''}</svg>`;
            };

            const lenses = [
                { id: 'feynman', icon: 'book', label: 'Técnica de Feynman' },
                { id: 'models', icon: 'brain', label: 'Modelos Mentais' },
                { id: 'principles', icon: 'bulb', label: 'Primeiros Princípios' },
                { id: 'context', icon: 'target', label: 'O Porquê' },
                { id: 'mechanics', icon: 'wrench', label: 'Mecânica (Under the Hood)' },
                { id: 'application', icon: 'play', label: 'Aplicação Prática' },
                { id: 'pitfalls', icon: 'alert', label: 'Armadilhas' },
                { id: 'expert', icon: 'star', label: 'Nuances de Especialista' },
                { id: 'recall', icon: 'help', label: 'Active Recall' }
            ];

            immLayer.innerHTML = `
                <button type="button" class="ets-back-btn" id="ets-back-btn">← Retornar à Visão dos Módulos</button>
                <div class="ets-dark-hero">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px; position:relative; z-index:2;">
                        <span style="background:rgba(99,102,241,0.18); color:#c7d2fe; border:1px solid rgba(129,140,248,0.35); padding:4px 12px; border-radius:999px; font-size:0.7rem; font-weight:800; text-transform:uppercase; letter-spacing:0.08em;">Protocolo de Imersão Profunda · 9 Lentes</span>
                        <span style="font-size:0.78rem; color:#7dd3fc; background:rgba(15,23,42,0.7); border:1px solid #1e293b; padding:4px 11px; border-radius:999px;">💡 Termos destacados são clicáveis aqui dentro</span>
                    </div>
                    <h2 style="margin:2px 0 8px; font-size:1.75rem; font-weight:800; position:relative; z-index:2;">${esc(m.moduleTitle)}</h2>
                    <p style="margin:0; color:#94a3b8; font-size:1rem; position:relative; z-index:2;">Deep Dive Didático &amp; Aprendizado Profundo em ${esc(data.subject)}</p>
                </div>
                <div class="ets-dark-studio">
                    <div class="ets-lens-tabs">
                        ${lenses.map((l, i) => `<button type="button" class="ets-lens-btn ${i === 0 ? 'active' : ''}" data-lens="${l.id}">${svgIcon(l.icon, 15)}<span>${l.label}</span></button>`).join('')}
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
                        <h3 class="ets-lens-title">${svgIcon('book', 24, '#818cf8')}<span>A Essência (Técnica de Feynman)</span></h3>
                        <div class="ets-flow-strip">
                            <span style="color:#64748b; text-transform:uppercase; font-size:0.68rem; letter-spacing:0.08em;">Progressão de Profundidade:</span>
                            <span class="ets-flow-chip" style="background:rgba(52,211,153,0.12); color:#34d399;">N1 · Intuição</span>
                            <span>→</span>
                            <span class="ets-flow-chip" style="background:rgba(96,165,250,0.12); color:#60a5fa;">N2 · Cotidiano</span>
                            <span>→</span>
                            <span class="ets-flow-chip" style="background:rgba(129,140,248,0.12); color:#818cf8;">N3 · Fundamento</span>
                            <span>→</span>
                            <span class="ets-flow-chip" style="background:rgba(192,132,252,0.12); color:#c084fc;">N4 · Maestria</span>
                        </div>
                        <div class="ets-grid-2">
                            <div class="ets-dark-card" style="border-top:3px solid rgba(52,211,153,0.65);">
                                <h4 style="color:#34d399;"><span class="ets-lvl-pill" style="background:rgba(52,211,153,0.12); color:#34d399; border:1px solid rgba(52,211,153,0.25);">Nível 1</span> Para uma Criança (5 anos)</h4>
                                <p>${esc(m.feynmanExplanation.child)}</p>
                            </div>
                            <div class="ets-dark-card" style="border-top:3px solid rgba(96,165,250,0.65);">
                                <h4 style="color:#60a5fa;"><span class="ets-lvl-pill" style="background:rgba(96,165,250,0.12); color:#60a5fa; border:1px solid rgba(96,165,250,0.25);">Nível 2</span> Para um Adolescente</h4>
                                <p>${esc(m.feynmanExplanation.teen)}</p>
                            </div>
                            <div class="ets-dark-card" style="border-top:3px solid rgba(129,140,248,0.65);">
                                <h4 style="color:#818cf8;"><span class="ets-lvl-pill" style="background:rgba(129,140,248,0.12); color:#818cf8; border:1px solid rgba(129,140,248,0.25);">Nível 3</span> Para um Universitário</h4>
                                <p>${esc(m.feynmanExplanation.college)}</p>
                            </div>
                            <div class="ets-dark-card" style="border-top:3px solid rgba(192,132,252,0.65);">
                                <h4 style="color:#c084fc;"><span class="ets-lvl-pill" style="background:rgba(192,132,252,0.12); color:#c084fc; border:1px solid rgba(192,132,252,0.25);">Nível 4</span> Para um Especialista</h4>
                                <p>${esc(m.feynmanExplanation.expert)}</p>
                            </div>
                        </div>
                    `;
                } else if (lensId === 'models') {
                    stage.innerHTML = `<h3 class="ets-lens-title">${svgIcon('brain', 24, '#818cf8')}<span>Modelos Mentais &amp; Analogias</span></h3>` +
                        m.mentalModels.map(mm => `
                            <div class="ets-dark-card" style="margin-bottom:18px;">
                                <h4 style="font-size:1.15rem; margin-bottom:8px;">${esc(mm.title)}</h4>
                                <p style="color:#a5b4fc; font-style:italic; margin-bottom:18px; border-left:3px solid #6366f1; padding-left:14px;">"${esc(mm.analogy)}"</p>
                                <div style="font-size:0.74rem; font-weight:800; color:#94a3b8; text-transform:uppercase; letter-spacing:0.08em; margin-bottom:6px;">Mapeamento da Analogia</div>
                                ${mm.mapping.map(mp => `<div class="ets-map-row"><div><span style="color:#34d399; font-weight:700;">${esc(mp.source)}</span> <span style="color:#64748b; margin:0 6px;">→</span> <span style="color:#60a5fa; font-weight:700;">${esc(mp.target)}</span></div><div style="color:#cbd5e1; font-size:0.88rem; line-height:1.55;">${esc(mp.explanation)}</div></div>`).join('')}
                            </div>
                        `).join('');
                } else if (lensId === 'principles') {
                    stage.innerHTML = `<h3 class="ets-lens-title">${svgIcon('bulb', 24, '#818cf8')}<span>Primeiros Princípios (Desconstrução)</span></h3><div class="ets-grid-3">` +
                        m.firstPrinciples.map((fp, i) => `
                            <div class="ets-dark-card" style="display:flex; flex-direction:column; gap:10px; height:100%;">
                                <div style="width:40px; height:40px; border-radius:999px; background:rgba(99,102,241,0.2); color:#818cf8; border:1px solid rgba(129,140,248,0.3); display:flex; align-items:center; justify-content:center; font-weight:800; font-size:1.05rem;">${i + 1}</div>
                                <h4 style="font-size:1.05rem; margin:2px 0 4px;">${esc(fp.principle)}</h4>
                                <p style="flex:1; font-size:0.88rem;">${esc(fp.explanation)}</p>
                                <div style="background:rgba(15,23,42,0.65); border:1px solid #1e293b; border-radius:10px; padding:12px; margin-top:6px;">
                                    <div style="font-size:0.7rem; font-weight:800; color:#34d399; text-transform:uppercase; letter-spacing:0.06em; margin-bottom:4px;">Por que importa?</div>
                                    <div style="font-size:0.82rem; color:#94a3b8; line-height:1.5;">${esc(fp.whyItMatters)}</div>
                                </div>
                            </div>
                        `).join('') + '</div>';
                } else if (lensId === 'context') {
                    const pc = m.problemContext;
                    stage.innerHTML = `
                        <h3 class="ets-lens-title">${svgIcon('target', 24, '#818cf8')}<span>O Porquê (Contexto do Problema)</span></h3>
                        <div class="ets-flow-strip">
                            <span style="color:#64748b; text-transform:uppercase; font-size:0.68rem; letter-spacing:0.08em;">Virada de Chave:</span>
                            <span class="ets-flow-chip" style="background:rgba(239,68,68,0.12); color:#f87171;">01 · Problema</span>
                            <span>→</span>
                            <span class="ets-flow-chip" style="background:rgba(249,115,22,0.12); color:#fb923c;">02 · Jeito Antigo</span>
                            <span>→</span>
                            <span class="ets-flow-chip" style="background:rgba(16,185,129,0.12); color:#34d399;">03 · A Solução</span>
                            <span>→</span>
                            <span class="ets-flow-chip" style="background:rgba(99,102,241,0.16); color:#a5b4fc;">04 · Paradigm Shift</span>
                        </div>
                        <div class="ets-grid-2">
                            <div class="ets-dark-card" style="border-color:rgba(239,68,68,0.28); background:rgba(239,68,68,0.06);">
                                <h4 style="color:#f87171;">${svgIcon('alert', 18, '#f87171')} O Problema Original</h4>
                                <p>${esc(pc.theProblem)}</p>
                            </div>
                            <div class="ets-dark-card" style="border-color:rgba(249,115,22,0.28); background:rgba(249,115,22,0.06);">
                                <h4 style="color:#fb923c;"><span>🕰️</span> Como era feito antes (The Old Way)</h4>
                                <p>${esc(pc.theOldWay)}</p>
                            </div>
                            <div class="ets-dark-card" style="border-color:rgba(16,185,129,0.28); background:rgba(16,185,129,0.06);">
                                <h4 style="color:#34d399;"><span>💡</span> A Solução</h4>
                                <p>${esc(pc.theSolution)}</p>
                            </div>
                            <div class="ets-dark-card" style="border-color:rgba(99,102,241,0.34); background:rgba(99,102,241,0.08);">
                                <h4 style="color:#818cf8;"><span>🚀</span> Paradigm Shift (A Mudança)</h4>
                                <p>${esc(pc.paradigmShift)}</p>
                            </div>
                        </div>
                    `;
                } else if (lensId === 'mechanics') {
                    stage.innerHTML = `<h3 class="ets-lens-title">${svgIcon('wrench', 24, '#818cf8')}<span>Mecânica (Under the Hood)</span></h3>` +
                        m.mechanics.map((mc, i) => `
                            <div class="ets-mech-card">
                                <div class="ets-mech-head">
                                    <span class="ets-mech-num">${i + 1}</span>
                                    <h4 style="margin:0; font-size:1.08rem; font-weight:700; color:#ffffff;">${esc(stripNum(mc.phase))}</h4>
                                </div>
                                <div class="ets-mech-body">
                                    <p style="margin:0; color:#cbd5e1; font-size:0.94rem; line-height:1.65;">${esc(mc.description)}</p>
                                    <div style="background:rgba(15,23,42,0.65); border:1px solid #1e293b; border-radius:10px; padding:14px 16px;">
                                        <div style="font-size:0.72rem; font-weight:800; color:#94a3b8; text-transform:uppercase; letter-spacing:0.07em; margin-bottom:6px;">Detalhes Técnicos</div>
                                        <div style="font-size:0.88rem; color:#cbd5e1; line-height:1.6;">${esc(mc.technicalDetails)}</div>
                                    </div>
                                    ${mc.codeOrConfigExample ? `
                                        <div>
                                            <div style="font-size:0.72rem; font-weight:800; color:#94a3b8; text-transform:uppercase; letter-spacing:0.07em; margin-bottom:6px;">Exemplo / Configuração</div>
                                            <pre style="background:#0d1117; color:#cbd5e1; padding:14px 16px; border-radius:10px; border:1px solid #1e293b; font-size:0.84rem; overflow-x:auto; margin:0; font-family:ui-monospace,SFMono-Regular,Menlo,monospace; line-height:1.6;"><code>${esc(mc.codeOrConfigExample)}</code></pre>
                                        </div>
                                    ` : ''}
                                </div>
                            </div>
                        `).join('');
                } else if (lensId === 'application') {
                    stage.innerHTML = `<h3 class="ets-lens-title">${svgIcon('play', 24, '#818cf8')}<span>Aplicações Práticas (Laboratórios)</span></h3>` +
                        m.practicalApplications.map((app, ai) => `
                            <div class="ets-dark-card" style="margin-bottom:20px;">
                                <h4 style="font-size:1.15rem; margin-bottom:18px; color:#ffffff;"><span style="color:#818cf8;">#${ai + 1}</span> Cenário: ${esc(app.scenario)}</h4>
                                <div style="font-size:0.72rem; font-weight:800; color:#94a3b8; text-transform:uppercase; letter-spacing:0.07em; margin-bottom:10px;">Inputs Iniciais</div>
                                <div class="ets-grid-3" style="margin-bottom:22px;">
                                    ${app.inputs.map(inp => `<div style="background:rgba(15,23,42,0.65); border:1px solid #1e293b; border-radius:10px; padding:12px 14px;"><div style="font-size:0.74rem; color:#94a3b8; margin-bottom:4px;">${esc(inp.name)}</div><div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:0.9rem; font-weight:700; color:#a5b4fc;">${esc(inp.value)}</div></div>`).join('')}
                                </div>
                                <div style="font-size:0.72rem; font-weight:800; color:#94a3b8; text-transform:uppercase; letter-spacing:0.07em; margin-bottom:10px;">Execução Passo a Passo</div>
                                <div style="margin-bottom:20px;">
                                    ${app.stepByStepExecution.map((st, si) => `<div class="ets-lab-row"><div style="color:#34d399; font-weight:700; font-size:0.86rem; display:flex; align-items:center; gap:9px;"><span class="ets-step-badge">${si + 1}</span><span>${esc(stripNum(st.step))}</span></div><div style="color:#cbd5e1; font-size:0.88rem; line-height:1.55;">${esc(st.action)}</div><div style="background:rgba(2,6,23,0.75); color:#a5b4fc; border:1px solid rgba(30,41,59,0.9); border-radius:8px; padding:7px 10px; font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:0.8rem; font-weight:600;">${esc(st.result)}</div></div>`).join('')}
                                </div>
                                <div class="ets-grid-2">
                                    <div style="background:rgba(16,185,129,0.07); border:1px solid rgba(52,211,153,0.28); border-radius:12px; padding:16px 18px;">
                                        <div style="font-size:0.72rem; font-weight:800; color:#34d399; text-transform:uppercase; letter-spacing:0.07em; margin-bottom:6px;">✅ Output Final</div>
                                        <div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:0.88rem; color:#e2e8f0; line-height:1.55;">${esc(app.finalOutput)}</div>
                                    </div>
                                    <div style="background:rgba(59,130,246,0.07); border:1px solid rgba(96,165,250,0.28); border-radius:12px; padding:16px 18px;">
                                        <div style="font-size:0.72rem; font-weight:800; color:#60a5fa; text-transform:uppercase; letter-spacing:0.07em; margin-bottom:6px;">📈 Impacto no Negócio</div>
                                        <div style="font-size:0.88rem; color:#cbd5e1; line-height:1.55;">${esc(app.businessImpact)}</div>
                                    </div>
                                </div>
                            </div>
                        `).join('');
                } else if (lensId === 'pitfalls') {
                    stage.innerHTML = `<h3 class="ets-lens-title">${svgIcon('alert', 24, '#f87171')}<span>Armadilhas &amp; Concepções Erradas</span></h3><div class="ets-grid-2">` +
                        m.pitfalls.map(pf => `
                            <div class="ets-dark-card" style="padding-left:26px;">
                                <div style="position:absolute; top:0; left:0; width:4px; height:100%; background:#ef4444;"></div>
                                <div style="margin-bottom:14px;">
                                    <div style="font-size:0.7rem; font-weight:800; color:#f87171; text-transform:uppercase; letter-spacing:0.07em; margin-bottom:4px;">Mito / Erro Comum</div>
                                    <div style="color:#ffffff; font-weight:600; font-size:0.98rem;">"${esc(pf.misconception)}"</div>
                                </div>
                                <div style="margin-bottom:14px;">
                                    <div style="font-size:0.7rem; font-weight:800; color:#34d399; text-transform:uppercase; letter-spacing:0.07em; margin-bottom:4px;">A Realidade</div>
                                    <p style="font-size:0.88rem;">${esc(pf.reality)}</p>
                                </div>
                                <div style="background:rgba(15,23,42,0.65); border:1px solid #1e293b; border-radius:10px; padding:13px 14px;">
                                    <div style="font-size:0.7rem; font-weight:800; color:#60a5fa; text-transform:uppercase; letter-spacing:0.07em; margin-bottom:4px;">Como Evitar</div>
                                    <div style="font-size:0.85rem; color:#cbd5e1; line-height:1.55;">${esc(pf.howToAvoid)}</div>
                                    ${pf.example ? `<div style="background:#020617; border:1px solid #1e293b; border-radius:8px; padding:10px 12px; margin-top:10px;"><div style="font-size:0.64rem; font-weight:800; color:#64748b; text-transform:uppercase; letter-spacing:0.07em; margin-bottom:5px;">Exemplo Prático</div><code style="color:#a5b4fc; font-size:0.78rem; font-family:ui-monospace,SFMono-Regular,Menlo,monospace; white-space:pre-wrap; display:block; line-height:1.55;">${esc(pf.example)}</code></div>` : ''}
                                </div>
                            </div>
                        `).join('') + '</div>';
                } else if (lensId === 'expert') {
                    stage.innerHTML = `<h3 class="ets-lens-title">${svgIcon('star', 24, '#facc15')}<span>Nuances de Especialista (O 1%)</span></h3>` +
                        m.expertNuances.map(nu => `
                            <div class="ets-dark-card" style="margin-bottom:16px; background:linear-gradient(135deg, rgba(30,41,59,0.85), rgba(15,23,42,0.92));">
                                <div style="position:absolute; top:-40px; right:-40px; width:150px; height:150px; background:radial-gradient(circle, rgba(250,204,21,0.12) 0%, rgba(250,204,21,0) 70%); pointer-events:none;"></div>
                                <h4 style="color:#facc15; font-size:1.1rem; margin-bottom:10px;">${esc(nu.nuance)}</h4>
                                <div style="margin-bottom:14px;">
                                    <div style="font-size:0.7rem; font-weight:800; color:#94a3b8; text-transform:uppercase; letter-spacing:0.07em; margin-bottom:4px;">Cenário (Edge Case)</div>
                                    <p style="font-size:0.89rem;">${esc(nu.scenario)}</p>
                                </div>
                                <div style="background:rgba(0,0,0,0.32); border:1px solid rgba(51,65,85,0.65); border-radius:10px; padding:14px 16px;">
                                    <div style="font-size:0.7rem; font-weight:800; color:#34d399; text-transform:uppercase; letter-spacing:0.07em; margin-bottom:6px; display:flex; align-items:center; gap:5px;">${svgIcon('star', 12, '#34d399')} Abordagem Sênior</div>
                                    <div style="color:#e2e8f0; font-size:0.9rem; line-height:1.65;">${esc(nu.expertApproach)}</div>
                                </div>
                            </div>
                        `).join('');
                } else if (lensId === 'recall') {
                    stage.innerHTML = `<h3 class="ets-lens-title">${svgIcon('help', 24, '#818cf8')}<span>Active Recall (Auto-Teste)</span></h3><p style="margin:0 0 18px; color:#94a3b8; font-size:0.92rem;">A melhor forma de aprender é tentar lembrar ativamente antes de ver a resposta. Teste seus conhecimentos abaixo.</p>` +
                        m.activeRecall.map((rc, ri) => `
                            <div class="ets-recall-item">
                                <button type="button" class="ets-recall-q"><span>Q${ri + 1}: ${esc(rc.question)}</span><span class="ets-recall-chev">${svgIcon('chevron', 20)}</span></button>
                                <div class="ets-recall-a">
                                    <div style="margin-bottom:12px;">
                                        <div style="font-size:0.7rem; font-weight:800; color:#facc15; text-transform:uppercase; letter-spacing:0.07em; margin-bottom:3px;">Dica</div>
                                        <div style="font-size:0.86rem; color:#94a3b8; font-style:italic;">${esc(rc.hint)}</div>
                                    </div>
                                    <div style="background:rgba(99,102,241,0.11); border:1px solid rgba(99,102,241,0.26); border-radius:10px; padding:14px 16px;">
                                        <div style="font-size:0.7rem; font-weight:800; color:#818cf8; text-transform:uppercase; letter-spacing:0.07em; margin-bottom:5px;">Resposta</div>
                                        <div style="color:#e2e8f0; font-size:0.9rem; line-height:1.62;">${esc(rc.answer).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</div>
                                    </div>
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
