// Miro Visual Canvas Kit — Authentic Whiteboard Grid, Colored Frames, Sticky Notes, Quadrants & Raw Backup Viewer
(function () {
    function injectMiroStyles() {
        if (document.getElementById('miro-canvas-kit-styles')) return;
        const st = document.createElement('style');
        st.id = 'miro-canvas-kit-styles';
        st.textContent = `
            .mc-board {
                background-color: #f8fafc;
                background-image: radial-gradient(#cbd5e1 1px, transparent 1px);
                background-size: 18px 18px;
                border: 2px solid #cbd5e1;
                border-radius: 16px;
                padding: 22px;
                margin: 14px 0 24px;
                box-shadow: inset 0 2px 8px rgba(15,23,42,0.04), 0 8px 24px rgba(15,23,42,0.06);
                font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
            }
            .mc-board-bar {
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-wrap: wrap;
                gap: 10px;
                padding: 14px 18px;
                border-radius: 12px;
                color: #fff;
                margin-bottom: 18px;
                box-shadow: 0 4px 12px rgba(15,23,42,0.14);
            }
            .mc-board-bar h3 { margin: 0; font-size: 1.2rem; font-weight: 800; color: #fff !important; letter-spacing: -0.01em; }
            .mc-board-bar p { margin: 3px 0 0; font-size: 0.86rem; color: rgba(255,255,255,0.88); }
            .mc-pill {
                display: inline-flex; align-items: center; gap: 5px;
                background: rgba(255,255,255,0.18); border: 1px solid rgba(255,255,255,0.32);
                color: #fff; padding: 4px 11px; border-radius: 999px; font-size: 0.76rem; font-weight: 700;
            }
            .mc-frame {
                background: #ffffff;
                border: 1.5px solid #cbd5e1;
                border-radius: 12px;
                padding: 16px;
                margin-bottom: 16px;
                box-shadow: 0 3px 10px rgba(15,23,42,0.04);
            }
            .mc-frame-title {
                display: flex; align-items: center; justify-content: space-between; gap: 8px;
                font-size: 0.92rem; font-weight: 800; color: #0f172a;
                text-transform: uppercase; letter-spacing: 0.4px;
                padding-bottom: 10px; margin-bottom: 12px;
                border-bottom: 2px solid #e2e8f0;
            }
            .mc-grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 14px; }
            .mc-grid-3 { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 13px; }
            .mc-grid-4 { display: grid; grid-template-columns: repeat(auto-fit, minmax(185px, 1fr)); gap: 12px; }
            .mc-sticky-wrap { display: flex; flex-wrap: wrap; gap: 10px; }
            .mc-sticky {
                flex: 1 1 170px;
                min-width: 155px;
                padding: 12px 13px;
                border-radius: 6px;
                font-size: 0.86rem;
                line-height: 1.45;
                color: #1e293b;
                box-shadow: 2px 4px 10px rgba(15,23,42,0.10);
                border-top: 4px solid rgba(0,0,0,0.08);
                position: relative;
            }
            .mc-sticky strong { display: block; font-size: 0.88rem; margin-bottom: 4px; color: #0f172a; }
            .mc-sticky.yellow { background: #fef08a; border-top-color: #eab308; }
            .mc-sticky.blue   { background: #dbeafe; border-top-color: #3b82f6; }
            .mc-sticky.green  { background: #dcfce7; border-top-color: #10b981; }
            .mc-sticky.pink   { background: #fce7f3; border-top-color: #ec4899; }
            .mc-sticky.purple { background: #ede9fe; border-top-color: #8b5cf6; }
            .mc-sticky.orange { background: #ffedd5; border-top-color: #f97316; }
            .mc-sticky.teal   { background: #ccfbf1; border-top-color: #0d9488; }
            .mc-sticky.red    { background: #fee2e2; border-top-color: #ef4444; }
            .mc-sticky.dark   { background: #0f172a; border-top-color: #38bdf8; color: #e2e8f0; }
            .mc-sticky.dark strong { color: #f8fafc; }

            .mc-timeline {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(145px, 1fr));
                gap: 10px;
                margin-top: 8px;
            }
            .mc-step {
                background: #f8fafc;
                border: 1px solid #cbd5e1;
                border-top: 4px solid #3b82f6;
                border-radius: 10px;
                padding: 12px;
                font-size: 0.84rem;
                line-height: 1.45;
                color: #334155;
            }
            .mc-step-num {
                display: inline-block;
                font-size: 0.72rem; font-weight: 800; color: #2563eb;
                background: #dbeafe; padding: 2px 8px; border-radius: 999px;
                margin-bottom: 6px; text-transform: uppercase;
            }
            .mc-step strong { display: block; color: #0f172a; font-size: 0.9rem; margin-bottom: 4px; }

            .mc-quad-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
                gap: 14px;
            }
            .mc-quad {
                background: #fff;
                border: 1.5px solid #cbd5e1;
                border-radius: 12px;
                padding: 16px;
                border-top-width: 5px;
            }
            .mc-quad h4 { margin: 0 0 10px 0; font-size: 0.96rem; color: #0f172a; display: flex; align-items: center; gap: 6px; }

            .mc-table {
                width: 100%; border-collapse: collapse; font-size: 0.88rem; background: #fff;
                border-radius: 10px; overflow: hidden; border: 1px solid #cbd5e1;
            }
            .mc-table th { background: #0f172a; color: #f8fafc; padding: 10px 12px; text-align: left; font-weight: 700; font-size: 0.82rem; }
            .mc-table td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; color: #334155; vertical-align: top; }
            .mc-table tr:nth-child(even) td { background: #f8fafc; }

            .mc-check-item {
                display: flex; align-items: flex-start; gap: 10px;
                padding: 8px 10px; border-radius: 8px; background: #f8fafc;
                border: 1px solid #e2e8f0; margin-bottom: 7px; cursor: pointer;
                font-size: 0.88rem; color: #1e293b;
            }
            .mc-check-item input { margin-top: 3px; accent-color: #10b981; cursor: pointer; }

            .mc-backup-bar {
                display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px;
                background: #0f172a; color: #e2e8f0; border-radius: 10px; padding: 12px 16px; margin-top: 16px;
            }
            .mc-backup-btn {
                background: #1e293b; color: #f8fafc; border: 1px solid #475569;
                padding: 7px 14px; border-radius: 7px; font-size: 0.82rem; font-weight: 700;
                cursor: pointer; text-decoration: none; display: inline-flex; align-items: center; gap: 6px;
            }
            .mc-backup-btn:hover { background: #334155; }
            .mc-raw-drawer {
                display: none; margin-top: 14px; background: #fff; border: 1px solid #cbd5e1;
                border-radius: 10px; padding: 20px; max-height: 560px; overflow-y: auto;
                font-size: 0.9rem; line-height: 1.65; color: #334155;
            }
        `;
        document.head.appendChild(st);
    }

    window.toggleMiroRawBackup = function (btn, mdPath, drawerId) {
        const drawer = document.getElementById(drawerId);
        if (!drawer) return;
        if (drawer.style.display === 'block') {
            drawer.style.display = 'none';
            btn.textContent = '📄 Expandir Notas Brutas do Miro (.md)';
            return;
        }
        drawer.style.display = 'block';
        btn.textContent = '🔼 Recolher Notas Brutas';
        if (drawer.getAttribute('data-loaded') === '1') return;
        drawer.innerHTML = '<div style="text-align:center; padding:24px; color:#64748b;">⏳ Carregando transcrição completa do board Miro...</div>';
        fetch(mdPath + '?v=' + Date.now())
            .then(r => r.ok ? r.text() : Promise.reject('Arquivo não encontrado'))
            .then(txt => {
                const escaped = txt.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
                const formatted = escaped
                    .replace(/^### (.*$)/gim, '<h4 style="color:#0f172a; margin:16px 0 6px;">$1</h4>')
                    .replace(/^## (.*$)/gim, '<h3 style="color:#0f172a; border-bottom:1px solid #e2e8f0; padding-bottom:6px; margin:20px 0 10px;">$1</h3>')
                    .replace(/^# (.*$)/gim, '<h2 style="color:#0f172a; margin:0 0 12px;">$1</h2>')
                    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                    .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2" target="_blank" style="color:#2563eb; font-weight:600;">$1 ↗</a>')
                    .replace(/^- (.*$)/gim, '<div style="margin:3px 0 3px 14px;">• $1</div>')
                    .replace(/\n/g, '<br>');
                drawer.innerHTML = formatted;
                drawer.setAttribute('data-loaded', '1');
            })
            .catch(err => {
                drawer.innerHTML = `<div style="color:#b91c1c;">Erro ao carregar backup: ${err}</div>`;
            });
    };

    window.miroBoardWrap = function (opts) {
        injectMiroStyles();
        const drawerId = 'mc-raw-' + (opts.id || Math.random().toString(36).slice(2));
        const backupBar = opts.mdPath ? `
            <div class="mc-backup-bar">
                <div style="font-size:0.84rem;">
                    <strong>🗂️ Acervo Integral do Miro Preservado:</strong> Quadro visual refeito acima + backup completo das notas originais do board.
                </div>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <button type="button" class="mc-backup-btn" onclick="toggleMiroRawBackup(this, '${opts.mdPath}', '${drawerId}')">📄 Expandir Notas Brutas do Miro (.md)</button>
                    <a href="${opts.mdPath}" download="${opts.mdPath.split('/').pop()}" class="mc-backup-btn" style="background:#0284c7; border-color:#0284c7;">⬇️ Baixar .md</a>
                </div>
            </div>
            <div id="${drawerId}" class="mc-raw-drawer"></div>
        ` : '';

        return `
            <div class="mc-board">
                <div class="mc-board-bar" style="background:${opts.gradient || 'linear-gradient(135deg, #0f172a, #1e3a8a)'};">
                    <div>
                        <h3>${opts.icon || '🧩'} ${opts.title}</h3>
                        ${opts.subtitle ? `<p>${opts.subtitle}</p>` : ''}
                    </div>
                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                        ${(opts.badges || []).map(b => `<span class="mc-pill">${b}</span>`).join('')}
                    </div>
                </div>
                ${opts.bodyHtml || ''}
                ${backupBar}
            </div>
        `;
    };

    window.miroSticky = function (color, title, body) {
        return `<div class="mc-sticky ${color || 'yellow'}">${title ? `<strong>${title}</strong>` : ''}${body || ''}</div>`;
    };
})();
