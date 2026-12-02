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
            .mc-gallery-grid {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
                gap: 18px;
            }
            .mc-crop-card {
                background: #fff;
                border: 1.5px solid #cbd5e1;
                border-radius: 14px;
                overflow: hidden;
                display: flex;
                flex-direction: column;
                box-shadow: 0 4px 14px rgba(15,23,42,0.06);
                transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
            }
            .mc-crop-card:hover {
                transform: translateY(-3px);
                box-shadow: 0 12px 26px rgba(15,23,42,0.12);
                border-color: #94a3b8;
            }
            .mc-crop-thumb-wrap {
                position: relative;
                aspect-ratio: 16 / 10;
                background: #0f172a;
                overflow: hidden;
                cursor: zoom-in;
            }
            .mc-crop-thumb {
                width: 100%;
                height: 100%;
                object-fit: cover;
                display: block;
                transition: transform 0.25s ease;
            }
            .mc-crop-card:hover .mc-crop-thumb { transform: scale(1.04); }
            .mc-crop-badge {
                position: absolute;
                top: 10px;
                left: 10px;
                background: rgba(15,23,42,0.82);
                color: #f8fafc;
                font-size: 0.72rem;
                font-weight: 800;
                padding: 3px 9px;
                border-radius: 999px;
                backdrop-filter: blur(4px);
            }
            .mc-crop-num {
                position: absolute;
                top: 10px;
                right: 10px;
                background: rgba(255,255,255,0.92);
                color: #0f172a;
                font-size: 0.72rem;
                font-weight: 800;
                padding: 3px 8px;
                border-radius: 999px;
            }
            .mc-crop-body {
                padding: 14px 16px;
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                flex: 1;
                gap: 12px;
            }
            .mc-lightbox-overlay {
                position: fixed;
                inset: 0;
                z-index: 99999;
                background: rgba(2, 6, 23, 0.92);
                backdrop-filter: blur(6px);
                display: flex;
                flex-direction: column;
                padding: 18px 22px;
                box-sizing: border-box;
                color: #f8fafc;
                font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
            }
            .mc-lightbox-topbar {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 12px;
                flex-wrap: wrap;
                padding-bottom: 12px;
                border-bottom: 1px solid rgba(148,163,184,0.22);
            }
            .mc-lightbox-stage {
                flex: 1;
                display: flex;
                align-items: center;
                justify-content: center;
                overflow: auto;
                padding: 16px 0;
                position: relative;
            }
            .mc-lightbox-img {
                max-width: 96%;
                max-height: 76vh;
                border-radius: 10px;
                box-shadow: 0 20px 50px rgba(0,0,0,0.55);
                background: #fff;
                cursor: zoom-in;
                transition: transform 0.2s ease;
            }
            .mc-lightbox-img.zoomed {
                max-width: none;
                max-height: none;
                cursor: zoom-out;
            }
            .mc-lightbox-btn {
                background: #1e293b;
                color: #f8fafc;
                border: 1px solid #475569;
                padding: 7px 13px;
                border-radius: 8px;
                font-size: 0.82rem;
                font-weight: 700;
                cursor: pointer;
                text-decoration: none;
                display: inline-flex;
                align-items: center;
                gap: 5px;
            }
            .mc-lightbox-btn:hover { background: #334155; }
            .mc-filter-bar {
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
                margin-bottom: 18px;
            }
            .mc-filter-pill {
                background: #f1f5f9;
                color: #334155;
                border: 1px solid #cbd5e1;
                padding: 6px 13px;
                border-radius: 999px;
                font-size: 0.8rem;
                font-weight: 700;
                cursor: pointer;
            }
            .mc-filter-pill.active {
                color: #fff;
                border-color: transparent;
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

    window.openLocalPdfPreview = function (viewerId, filePath, fileName) {
        const box = document.getElementById(viewerId);
        if (!box) return;
        const safeUrl = encodeURI(filePath);
        box.style.display = 'block';
        box.innerHTML = `
            <div style="background:#0f172a; color:#f8fafc; padding:12px 16px; border-radius:12px 12px 0 0; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">
                <strong style="font-size:0.95rem;">📄 Visualizando: ${fileName}</strong>
                <div style="display:flex; gap:8px;">
                    <a href="${safeUrl}" target="_blank" style="background:#0284c7; color:#fff; padding:6px 12px; border-radius:6px; text-decoration:none; font-size:0.8rem; font-weight:700;">↗ Nova Aba</a>
                    <a href="${safeUrl}" download="${fileName}" style="background:#10b981; color:#fff; padding:6px 12px; border-radius:6px; text-decoration:none; font-size:0.8rem; font-weight:700;">⬇️ Baixar</a>
                    <button type="button" onclick="document.getElementById('${viewerId}').style.display='none'" style="background:#334155; color:#fff; border:none; padding:6px 12px; border-radius:6px; cursor:pointer; font-size:0.8rem; font-weight:700;">✖ Fechar</button>
                </div>
            </div>
            <iframe src="${safeUrl}" style="width:100%; height:640px; border:2px solid #0f172a; border-top:none; border-radius:0 0 12px 12px; background:#fff; display:block;"></iframe>
        `;
        box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    window.renderOraculoAnexosTab = function (key, accent) {
        injectMiroStyles();
        const bundle = window.ORACULO_ANEXOS && window.ORACULO_ANEXOS[key];
        if (!bundle) return '<div style="padding:30px; color:#64748b;">Nenhum anexo encontrado.</div>';
        const dl = bundle.downloaded || [];
        const ext = bundle.external_large_or_video || [];
        const viewerId = 'pdf-viewer-' + key;

        const grouped = {};
        dl.forEach(f => {
            const g = f.group + (f.subfolder ? ' · ' + f.subfolder.replace(/\/$/, '') : '');
            (grouped[g] = grouped[g] || []).push(f);
        });

        const iconFor = (e) => e === 'pdf' ? '📕' : (e === 'xlsx' ? '📗' : (e === 'zip' ? '🗜️' : '📄'));
        const fmtSize = (kb) => kb >= 1024 ? (kb / 1024).toFixed(1) + ' MB' : Math.round(kb) + ' KB';

        let html = `
            <div style="padding:16px 24px 40px; background:#fff; border-radius:12px;">
                <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px; border-bottom:2px solid #e2e8f0; padding-bottom:14px; margin-bottom:20px;">
                    <div>
                        <h2 style="margin:0 0 4px; color:#0f172a;">📎 Biblioteca de Anexos Locais (${dl.length} arquivos baixados no site)</h2>
                        <p style="margin:0; color:#64748b; font-size:0.94rem;">PDFs abrem direto aqui no portal (preview embutido) e Planilhas/Canvases PACC/ZIPs estão prontos para download imediato.</p>
                    </div>
                    <span style="background:${accent || '#7c3aed'}18; color:${accent || '#7c3aed'}; border:1px solid ${accent || '#7c3aed'}55; padding:6px 14px; border-radius:999px; font-size:0.82rem; font-weight:800;">✅ 100% Hospedado Localmente</span>
                </div>

                <div id="${viewerId}" style="display:none; margin-bottom:24px;"></div>
        `;

        Object.keys(grouped).forEach(gName => {
            const files = grouped[gName];
            html += `
                <div class="mc-frame" style="border-top:4px solid ${accent || '#7c3aed'};">
                    <div class="mc-frame-title"><span>📂 ${gName}</span><span>${files.length} arquivos</span></div>
                    <div class="mc-grid-3">
                        ${files.map(f => {
                            const safeUrl = encodeURI(f.path);
                            const safeName = (f.name || '').replace(/'/g, "\\'");
                            return `
                                <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:10px; padding:13px; display:flex; flex-direction:column; justify-content:space-between; gap:10px;">
                                    <div>
                                        <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; margin-bottom:6px;">
                                            <span style="font-size:1.3rem;">${iconFor(f.ext)}</span>
                                            <span style="font-size:0.72rem; font-weight:800; text-transform:uppercase; background:#e2e8f0; color:#334155; padding:2px 8px; border-radius:999px;">${(f.ext || 'file').toUpperCase()} · ${fmtSize(f.size_kb || 0)}</span>
                                        </div>
                                        <div style="font-weight:700; color:#0f172a; font-size:0.88rem; line-height:1.35; word-break:break-word;">${f.name}</div>
                                    </div>
                                    <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                        ${f.ext === 'pdf' ? `<button type="button" onclick="openLocalPdfPreview('${viewerId}', '${f.path.replace(/'/g, "\\'")}', '${safeName}')" style="flex:1; background:${accent || '#7c3aed'}; color:#fff; border:none; padding:7px 10px; border-radius:6px; font-size:0.78rem; font-weight:700; cursor:pointer;">👀 Ler PDF Aqui</button>` : ''}
                                        <a href="${safeUrl}" download="${f.name}" style="flex:1; text-align:center; background:#0f172a; color:#fff; padding:7px 10px; border-radius:6px; text-decoration:none; font-size:0.78rem; font-weight:700;">⬇️ Baixar</a>
                                        ${f.driveUrl ? `<a href="${f.driveUrl}" target="_blank" title="Abrir original no Google Drive" style="background:#fff; color:#334155; border:1px solid #cbd5e1; padding:7px 9px; border-radius:6px; text-decoration:none; font-size:0.78rem; font-weight:700;">☁️</a>` : ''}
                                    </div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        });

        if (ext.length > 0) {
            html += `
                <div class="mc-frame" style="border-top:4px solid #f59e0b;">
                    <div class="mc-frame-title"><span>🎬 Vídeos &amp; Arquivos Pesados (&gt; 45 MB) no Google Drive</span><span>${ext.length} itens</span></div>
                    <div class="mc-grid-3">
                        ${ext.map(e => `
                            <a href="${e.url}" target="_blank" rel="noopener" style="text-decoration:none; background:#fffbeb; border:1px solid #fde68a; border-radius:10px; padding:12px; display:flex; flex-direction:column; gap:6px; color:#0f172a;">
                                <div style="display:flex; justify-content:space-between; align-items:center;">
                                    <span>${(e.mimeType || '').startsWith('video/') || (e.name || '').match(/\.(mp4|mkv)$/i) ? '🎬' : '📦'}</span>
                                    <span style="font-size:0.72rem; font-weight:800; color:#b45309;">${e.size_mb ? e.size_mb + ' MB' : 'Drive'} ↗</span>
                                </div>
                                <div style="font-weight:700; font-size:0.86rem; line-height:1.35; word-break:break-word;">${e.name}</div>
                                <div style="font-size:0.76rem; color:#64748b;">${e.group}${e.subfolder ? ' · ' + e.subfolder.replace(/\/$/, '') : ''}</div>
                            </a>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        html += '</div>';
        return html;
    };

    let _lbState = { key: null, index: 0, zoomed: false };

    function _renderLightboxContent() {
        const list = (window.ORACULO_RECORTES && window.ORACULO_RECORTES[_lbState.key]) || [];
        const item = list[_lbState.index];
        const modal = document.getElementById('mc-miro-lightbox');
        if (!modal || !item) return;

        const safeUrl = encodeURI(item.path);
        const fileName = item.path.split('/').pop();
        const counter = `${_lbState.index + 1} / ${list.length}`;

        modal.innerHTML = `
            <div class="mc-lightbox-topbar">
                <div>
                    <div style="font-size:1.05rem; font-weight:800; color:#f8fafc;">🖼️ ${item.title} <span style="font-weight:600; color:#94a3b8; font-size:0.86rem;">(${counter})</span></div>
                    <div style="font-size:0.84rem; color:#cbd5e1; margin-top:2px;">${item.category} — ${item.desc}</div>
                </div>
                <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
                    <button type="button" class="mc-lightbox-btn" onclick="stepMiroLightbox(-1)">◀ Anterior</button>
                    <button type="button" class="mc-lightbox-btn" onclick="stepMiroLightbox(1)">Próximo ▶</button>
                    <button type="button" class="mc-lightbox-btn" onclick="toggleMiroLightboxZoom()">${_lbState.zoomed ? '🔎 Ajustar à Tela' : '🔍 Zoom 1:1'}</button>
                    <a href="${safeUrl}" target="_blank" class="mc-lightbox-btn" style="background:#0284c7; border-color:#0284c7;">↗ Nova Aba</a>
                    <a href="${safeUrl}" download="${fileName}" class="mc-lightbox-btn" style="background:#10b981; border-color:#10b981;">⬇️ Baixar PNG</a>
                    <button type="button" class="mc-lightbox-btn" onclick="closeMiroLightbox()" style="background:#ef4444; border-color:#ef4444;">✖ Fechar</button>
                </div>
            </div>
            <div class="mc-lightbox-stage" onclick="if(event.target===this) closeMiroLightbox()">
                <img src="${safeUrl}" alt="${item.title.replace(/"/g, '&quot;')}" class="mc-lightbox-img ${_lbState.zoomed ? 'zoomed' : ''}" onclick="toggleMiroLightboxZoom()" />
            </div>
            <div style="text-align:center; font-size:0.78rem; color:#94a3b8; padding-top:4px;">
                Dica: clique na imagem para alternar Zoom 1:1 · use as setas ⬅️ ➡️ para navegar · pressione ESC para fechar
            </div>
        `;
    }

    function _handleLightboxKey(e) {
        if (!document.getElementById('mc-miro-lightbox')) return;
        if (e.key === 'Escape') window.closeMiroLightbox();
        else if (e.key === 'ArrowLeft') window.stepMiroLightbox(-1);
        else if (e.key === 'ArrowRight') window.stepMiroLightbox(1);
    }

    window.openMiroLightbox = function (key, index) {
        injectMiroStyles();
        const list = (window.ORACULO_RECORTES && window.ORACULO_RECORTES[key]) || [];
        if (!list.length) return;
        _lbState = { key, index: Math.max(0, Math.min(index, list.length - 1)), zoomed: false };
        let modal = document.getElementById('mc-miro-lightbox');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'mc-miro-lightbox';
            modal.className = 'mc-lightbox-overlay';
            document.body.appendChild(modal);
            document.addEventListener('keydown', _handleLightboxKey);
        }
        _renderLightboxContent();
    };

    window.stepMiroLightbox = function (delta) {
        const list = (window.ORACULO_RECORTES && window.ORACULO_RECORTES[_lbState.key]) || [];
        if (!list.length) return;
        _lbState.index = (_lbState.index + delta + list.length) % list.length;
        _lbState.zoomed = false;
        _renderLightboxContent();
    };

    window.toggleMiroLightboxZoom = function () {
        _lbState.zoomed = !_lbState.zoomed;
        _renderLightboxContent();
    };

    window.closeMiroLightbox = function () {
        const modal = document.getElementById('mc-miro-lightbox');
        if (modal) modal.remove();
        document.removeEventListener('keydown', _handleLightboxKey);
    };

    window.filterOraculoRecortes = function (gridId, cat, btn, accent) {
        const grid = document.getElementById(gridId);
        if (!grid) return;
        const bar = btn && btn.parentElement;
        if (bar) {
            bar.querySelectorAll('.mc-filter-pill').forEach(p => {
                p.classList.remove('active');
                p.style.background = '#f1f5f9';
                p.style.color = '#334155';
            });
            btn.classList.add('active');
            btn.style.background = accent || '#7c3aed';
            btn.style.color = '#fff';
        }
        grid.querySelectorAll('.mc-crop-card').forEach(card => {
            const c = card.getAttribute('data-cat');
            card.style.display = (cat === 'ALL' || c === cat) ? 'flex' : 'none';
        });
    };

    window.renderOraculoRecortesTab = function (key, accent) {
        injectMiroStyles();
        const items = (window.ORACULO_RECORTES && window.ORACULO_RECORTES[key]) || [];
        if (!items.length) return '<div style="padding:30px; color:#64748b;">Nenhum recorte visual disponível.</div>';

        const color = accent || '#7c3aed';
        const gridId = 'mc-recortes-grid-' + key;
        const cats = Array.from(new Set(items.map(i => i.category)));

        const filterPills = `
            <div class="mc-filter-bar">
                <button type="button" class="mc-filter-pill active" style="background:${color}; color:#fff;" onclick="filterOraculoRecortes('${gridId}', 'ALL', this, '${color}')">Todos (${items.length})</button>
                ${cats.map(cat => {
                    const count = items.filter(i => i.category === cat).length;
                    const safeCat = cat.replace(/'/g, "\\'");
                    return `<button type="button" class="mc-filter-pill" onclick="filterOraculoRecortes('${gridId}', '${safeCat}', this, '${color}')">${cat} (${count})</button>`;
                }).join('')}
            </div>
        `;

        const cards = items.map((item, idx) => {
            const safeUrl = encodeURI(item.path);
            const fileName = item.path.split('/').pop();
            const num = String(idx + 1).padStart(2, '0');
            return `
                <div class="mc-crop-card" data-cat="${item.category.replace(/"/g, '&quot;')}">
                    <div class="mc-crop-thumb-wrap" onclick="openMiroLightbox('${key}', ${idx})" title="Clique para ampliar em tela cheia">
                        <img class="mc-crop-thumb" src="${safeUrl}" alt="${item.title.replace(/"/g, '&quot;')}" loading="lazy" />
                        <span class="mc-crop-badge">${item.category}</span>
                        <span class="mc-crop-num">#${num}</span>
                    </div>
                    <div class="mc-crop-body">
                        <div>
                            <div style="font-weight:800; color:#0f172a; font-size:0.96rem; line-height:1.35; margin-bottom:6px;">${item.title}</div>
                            <div style="font-size:0.83rem; color:#475569; line-height:1.45;">${item.desc}</div>
                        </div>
                        <div style="display:flex; gap:8px; flex-wrap:wrap;">
                            <button type="button" onclick="openMiroLightbox('${key}', ${idx})" style="flex:1; background:${color}; color:#fff; border:none; padding:8px 11px; border-radius:7px; font-size:0.8rem; font-weight:700; cursor:pointer;">🔍 Ampliar</button>
                            <a href="${safeUrl}" download="${fileName}" style="flex:1; text-align:center; background:#0f172a; color:#fff; padding:8px 11px; border-radius:7px; text-decoration:none; font-size:0.8rem; font-weight:700;">⬇️ Baixar PNG</a>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        return `
            <div style="padding:16px 24px 40px; background:#fff; border-radius:12px;">
                <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px; border-bottom:2px solid #e2e8f0; padding-bottom:14px; margin-bottom:18px;">
                    <div>
                        <h2 style="margin:0 0 4px; color:#0f172a;">🖼️ Galeria de Recortes Originais do Miro (${items.length} capturas em alta resolução)</h2>
                        <p style="margin:0; color:#64748b; font-size:0.94rem;">Capturas fiéis dos quadros diretamente do board original — clique em qualquer imagem para abrir o Lightbox com Zoom 1:1 e navegação por teclado.</p>
                    </div>
                    <span style="background:${color}18; color:${color}; border:1px solid ${color}55; padding:6px 14px; border-radius:999px; font-size:0.82rem; font-weight:800;">📸 PNG Original · Hospedado Localmente</span>
                </div>
                ${filterPills}
                <div id="${gridId}" class="mc-gallery-grid">
                    ${cards}
                </div>
            </div>
        `;
    };
})();
