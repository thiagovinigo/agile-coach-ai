// Motor Oficial da Aba "📥 Materiais & Downloads" — Agile Coach AI Portal
(function () {
    function injectDownloadsStyles() {
        if (document.getElementById('portal-downloads-styles')) return;
        const st = document.createElement('style');
        st.id = 'portal-downloads-styles';
        st.textContent = `
            .pdl-wrap { padding: 12px 6px 48px; max-width: 1180px; margin: 0 auto; font-family: 'Inter', 'Segoe UI', system-ui, sans-serif; }
            .pdl-banner {
                background: linear-gradient(135deg, #0f172a 0%, #1e293b 60%, #1e1b4b 100%);
                color: #f8fafc; border-radius: 16px; padding: 22px 24px; margin-bottom: 18px;
                border: 1px solid rgba(56, 189, 248, 0.3); box-shadow: 0 10px 28px rgba(2, 6, 23, 0.14);
                display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap;
            }
            .pdl-banner-title { font-size: 1.25rem; font-weight: 800; margin: 0 0 6px; color: #fff; }
            .pdl-banner-sub { font-size: 0.88rem; color: #cbd5e1; margin: 0; line-height: 1.5; max-width: 720px; }
            .pdl-stats { display: flex; gap: 10px; flex-wrap: wrap; }
            .pdl-stat {
                background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.14);
                border-radius: 12px; padding: 10px 14px; text-align: center; min-width: 92px;
            }
            .pdl-stat-num { font-size: 1.3rem; font-weight: 900; color: #38bdf8; line-height: 1.1; }
            .pdl-stat-lbl { font-size: 0.72rem; color: #cbd5e1; font-weight: 700; margin-top: 2px; text-transform: uppercase; letter-spacing: 0.04em; }

            .pdl-toolbar {
                display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
                background: #fff; border: 1.5px solid #e2e8f0; border-radius: 12px; padding: 12px 14px; margin-bottom: 18px;
            }
            .pdl-filters { display: flex; gap: 8px; flex-wrap: wrap; }
            .pdl-pill {
                border: 1px solid #cbd5e1; background: #f8fafc; color: #334155;
                padding: 6px 12px; border-radius: 999px; font-size: 0.78rem; font-weight: 700; cursor: pointer;
                transition: all 0.15s ease; font-family: inherit;
            }
            .pdl-pill:hover { background: #eff6ff; border-color: #93c5fd; color: #1d4ed8; }
            .pdl-pill.active { background: #0f172a; border-color: #0f172a; color: #fff; }
            .pdl-search {
                border: 1.5px solid #cbd5e1; border-radius: 9px; padding: 7px 12px; font-size: 0.85rem;
                min-width: 220px; flex: 0 1 280px; background: #f8fafc; color: #0f172a; font-family: inherit;
            }
            .pdl-search:focus { outline: none; border-color: #2563eb; background: #fff; }

            .pdl-grid {
                display: grid; grid-template-columns: repeat(auto-fill, minmax(310px, 1fr)); gap: 14px;
            }
            .pdl-card {
                background: #fff; border: 1.5px solid #e2e8f0; border-radius: 14px; padding: 16px;
                display: flex; flex-direction: column; justify-content: space-between; gap: 12px;
                box-shadow: 0 3px 10px rgba(15, 23, 42, 0.04); transition: transform 0.14s ease, border-color 0.14s ease, box-shadow 0.14s ease;
            }
            .pdl-card:hover { transform: translateY(-2px); border-color: #94a3b8; box-shadow: 0 8px 22px rgba(15, 23, 42, 0.08); }
            .pdl-card-top { display: flex; align-items: flex-start; gap: 12px; }
            .pdl-ext-icon {
                width: 44px; height: 44px; border-radius: 11px; flex-shrink: 0;
                display: flex; align-items: center; justify-content: center; font-size: 1.3rem; font-weight: 800;
            }
            .pdl-card-title { font-size: 0.96rem; font-weight: 800; color: #0f172a; line-height: 1.3; margin: 0 0 4px; }
            .pdl-badges { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }
            .pdl-badge {
                font-size: 0.68rem; font-weight: 800; padding: 2px 8px; border-radius: 999px;
                text-transform: uppercase; letter-spacing: 0.04em;
            }
            .pdl-card-desc { font-size: 0.84rem; color: #475569; line-height: 1.5; margin: 0; }
            .pdl-when {
                font-size: 0.78rem; color: #334155; background: #f8fafc; border-left: 3px solid #38bdf8;
                padding: 7px 10px; border-radius: 0 8px 8px 0; line-height: 1.4;
            }
            .pdl-actions { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 2px; }
            .pdl-btn {
                display: inline-flex; align-items: center; justify-content: center; gap: 6px;
                padding: 8px 13px; border-radius: 9px; font-size: 0.8rem; font-weight: 800;
                text-decoration: none; cursor: pointer; border: none; transition: filter 0.14s ease; font-family: inherit;
            }
            .pdl-btn:hover { filter: brightness(0.94); }
            .pdl-btn-primary { background: #0f172a; color: #fff; flex: 1; }
            .pdl-btn-secondary { background: #f1f5f9; color: #1e293b; border: 1px solid #cbd5e1; }
            .pdl-btn-drive { background: #1d4ed8; color: #fff; flex: 1; }
            .pdl-empty {
                text-align: center; padding: 36px 16px; color: #64748b; background: #f8fafc;
                border-radius: 12px; border: 1.5px dashed #cbd5e1; font-size: 0.9rem;
            }
        `;
        document.head.appendChild(st);
    }

    function extMeta(ext, isDrive) {
        if (isDrive) return { icon: '☁️', label: 'Google Drive', bg: '#eff6ff', fg: '#1d4ed8', group: 'drive' };
        const e = String(ext || '').toLowerCase();
        if (e === 'xlsx' || e === 'xls' || e === 'csv') return { icon: '📊', label: e.toUpperCase(), bg: '#ecfdf5', fg: '#047857', group: 'sheet' };
        if (e === 'pptx' || e === 'ppt') return { icon: '📽️', label: e.toUpperCase(), bg: '#fff7ed', fg: '#c2410c', group: 'slide' };
        if (e === 'html' || e === 'htm') return { icon: '🌐', label: 'HTML', bg: '#f0fdfa', fg: '#0f766e', group: 'slide' };
        if (e === 'pdf') return { icon: '📕', label: 'PDF', bg: '#fef2f2', fg: '#b91c1c', group: 'pdf' };
        if (e === 'png' || e === 'jpg' || e === 'jpeg' || e === 'svg') return { icon: '🖼️', label: e.toUpperCase(), bg: '#f5f3ff', fg: '#6d28d9', group: 'visual' };
        if (e === 'docx' || e === 'doc' || e === 'md') return { icon: '📝', label: e.toUpperCase(), bg: '#eff6ff', fg: '#1d4ed8', group: 'doc' };
        return { icon: '📄', label: (e || 'ARQ').toUpperCase(), bg: '#f1f5f9', fg: '#334155', group: 'other' };
    }

    function esc(s) {
        return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    window.renderPortalDownloadsTab = function (targetEl, bundle, config) {
        if (!targetEl || !bundle || !Array.isArray(bundle.items)) return;
        injectDownloadsStyles();

        const themeColor = (config && config.themeColor) || '#0284c7';
        const items = bundle.items;
        const localCount = items.filter(i => i.path).length;
        const driveCount = items.filter(i => !i.path && i.driveUrl).length;

        let activeGroup = 'all';
        let query = '';

        const groups = [
            { id: 'all', label: `🌟 Todos (${items.length})` },
            { id: 'sheet', label: '📊 Planilhas' },
            { id: 'slide', label: '📽️ Slides / Dashboards' },
            { id: 'pdf', label: '📕 PDFs & Guias' },
            { id: 'visual', label: '🖼️ Boards & Canvas' },
            { id: 'doc', label: '📝 Docs' },
            { id: 'drive', label: '☁️ Links Vivos (Drive)' }
        ].filter(g => g.id === 'all' || items.some(it => extMeta(it.ext, !it.path && !!it.driveUrl).group === g.id));

        targetEl.innerHTML = `
            <div class="pdl-wrap">
                <div class="pdl-banner" style="border-color:${themeColor}55;">
                    <div>
                        <h2 class="pdl-banner-title">📥 ${esc(bundle.title || 'Materiais Prontos & Templates para Download')}</h2>
                        <p class="pdl-banner-sub">${esc(bundle.subtitle || 'Planilhas editáveis, dashboards, templates visuais e guias práticos curados do acervo oficial para uso imediato com seus times.')}</p>
                    </div>
                    <div class="pdl-stats">
                        <div class="pdl-stat">
                            <div class="pdl-stat-num">${items.length}</div>
                            <div class="pdl-stat-lbl">Materiais</div>
                        </div>
                        <div class="pdl-stat">
                            <div class="pdl-stat-num">${localCount}</div>
                            <div class="pdl-stat-lbl">Download 1-Clique</div>
                        </div>
                        ${driveCount > 0 ? `
                        <div class="pdl-stat">
                            <div class="pdl-stat-num">${driveCount}</div>
                            <div class="pdl-stat-lbl">Vivos no Drive</div>
                        </div>` : ''}
                    </div>
                </div>

                <div class="pdl-toolbar">
                    <div class="pdl-filters" data-role="pdl-filters">
                        ${groups.map(g => `<button type="button" class="pdl-pill ${g.id === 'all' ? 'active' : ''}" data-group="${g.id}">${g.label}</button>`).join('')}
                    </div>
                    <input type="search" class="pdl-search" data-role="pdl-search" placeholder="Filtrar material por nome ou uso..." />
                </div>

                <div class="pdl-grid" data-role="pdl-grid"></div>
            </div>
        `;

        const grid = targetEl.querySelector('[data-role="pdl-grid"]');
        const filtersEl = targetEl.querySelector('[data-role="pdl-filters"]');
        const searchInput = targetEl.querySelector('[data-role="pdl-search"]');

        function renderCards() {
            const q = query.trim().toLowerCase();
            const filtered = items.filter(it => {
                const meta = extMeta(it.ext, !it.path && !!it.driveUrl);
                if (activeGroup !== 'all' && meta.group !== activeGroup) return false;
                if (q) {
                    const hay = `${it.title || ''} ${it.desc || ''} ${it.when || ''} ${it.tag || ''} ${it.ext || ''}`.toLowerCase();
                    if (!hay.includes(q)) return false;
                }
                return true;
            });

            if (!filtered.length) {
                grid.innerHTML = `<div class="pdl-empty" style="grid-column:1/-1;">Nenhum material encontrado com esse filtro.</div>`;
                return;
            }

            grid.innerHTML = filtered.map(it => {
                const isDriveOnly = !it.path && !!it.driveUrl;
                const meta = extMeta(it.ext, isDriveOnly);
                const filename = it.path ? it.path.split('/').pop() : '';
                const canPreview = it.path && /\.(pdf|png|jpg|jpeg|svg)$/i.test(it.path);

                return `
                    <div class="pdl-card">
                        <div style="display:flex; flex-direction:column; gap:10px;">
                            <div class="pdl-card-top">
                                <div class="pdl-ext-icon" style="background:${meta.bg}; color:${meta.fg}; border:1px solid ${meta.fg}25;">
                                    ${meta.icon}
                                </div>
                                <div style="min-width:0; flex:1;">
                                    <h3 class="pdl-card-title">${esc(it.title)}</h3>
                                    <div class="pdl-badges">
                                        <span class="pdl-badge" style="background:${meta.bg}; color:${meta.fg};">${meta.label}</span>
                                        ${it.size ? `<span class="pdl-badge" style="background:#f1f5f9; color:#475569;">${esc(it.size)}</span>` : ''}
                                        ${it.tag ? `<span class="pdl-badge" style="background:${themeColor}18; color:${themeColor};">${esc(it.tag)}</span>` : ''}
                                    </div>
                                </div>
                            </div>
                            <p class="pdl-card-desc">${esc(it.desc)}</p>
                            ${it.when ? `<div class="pdl-when" style="border-left-color:${themeColor};"><strong>Quando usar:</strong> ${esc(it.when)}</div>` : ''}
                        </div>
                        <div class="pdl-actions">
                            ${it.path ? `
                                <a class="pdl-btn pdl-btn-primary" style="background:${themeColor};" href="${esc(it.path)}" download="${esc(filename)}">⬇️ Baixar ${meta.label}</a>
                                ${canPreview ? `<a class="pdl-btn pdl-btn-secondary" href="${esc(it.path)}" target="_blank" rel="noopener">👁️ Abrir</a>` : ''}
                            ` : ''}
                            ${it.driveUrl ? `
                                <a class="pdl-btn ${isDriveOnly ? 'pdl-btn-drive' : 'pdl-btn-secondary'}" href="${esc(it.driveUrl)}" target="_blank" rel="noopener">☁️ ${isDriveOnly ? 'Abrir no Google Drive ↗' : 'Drive ↗'}</a>
                            ` : ''}
                        </div>
                    </div>
                `;
            }).join('');
        }

        filtersEl.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-group]');
            if (!btn) return;
            activeGroup = btn.getAttribute('data-group');
            filtersEl.querySelectorAll('.pdl-pill').forEach(b => b.classList.toggle('active', b === btn));
            renderCards();
        });

        searchInput.addEventListener('input', () => {
            query = searchInput.value;
            renderCards();
        });

        renderCards();
    };

    // Hub Unificado de TODOS os downloads não-.md do portal (para Templates Oficiais)
    window.renderAllPortalDownloadsHub = function (targetEl, config) {
        if (!targetEl) return;
        injectDownloadsStyles();

        const cat = window.PORTAL_DOWNLOADS_CATALOG || {};
        const topicLabels = {
            'scrum-view': '🔵 Scrum',
            'kanban-view': '🩵 Kanban',
            'scrumban-view': '🔀 Scrumban',
            'metricas-view': '📊 Métricas C-Level',
            'po-view': '🧑‍💼 Product Owner',
            'discovery-view': '🔍 Discovery',
            'estimativas-view': '📏 Estimativas',
            'agil-view': '🔄 Transf. Ágil',
            'elite-view': '🏆 Time de Elite',
            'facilitador-dinamicas-view': '📖 Facilitação',
            'okrs-view': '🎯 OKRs',
            'lean-pdca-view': '⚙️ Lean & PDCA',
            'growth-analytics-view': '📈 Growth & Analytics',
            'lideranca-pacc-view': '🧭 Liderança & PACC',
            'gestao-hibrida-view': '🔄 Gestão Híbrida',
            'hub-workshops-view': '🎓 Workshops Autorais'
        };

        const seenPaths = new Set();
        const allItems = [];
        Object.entries(cat).forEach(([vid, bundle]) => {
            if (vid === 'tecnicas-facilitacao-view') return; // evita duplicar itens idênticos de facilitador-dinamicas-view
            const topicName = topicLabels[vid] || vid;
            (bundle.items || []).forEach(it => {
                const key = it.path || it.driveUrl || it.title;
                if (seenPaths.has(key)) return;
                seenPaths.add(key);
                allItems.push(Object.assign({}, it, { topicId: vid, topicName }));
            });
        });

        const themeColor = (config && config.themeColor) || '#0078d4';
        const localItems = allItems.filter(i => i.path);
        const extCounts = { xlsx: 0, pptx: 0, pdf: 0, png: 0, docx: 0 };
        localItems.forEach(i => {
            const e = (i.ext || '').toLowerCase();
            if (e === 'xlsx' || e === 'xls') extCounts.xlsx++;
            else if (e === 'pptx' || e === 'ppt') extCounts.pptx++;
            else if (e === 'pdf') extCounts.pdf++;
            else if (e === 'png' || e === 'jpg') extCounts.png++;
            else if (e === 'docx' || e === 'doc') extCounts.docx++;
        });

        let activeTopic = 'all';
        let activeExt = 'all';
        let query = '';

        const topics = Object.keys(topicLabels).filter(id => allItems.some(i => i.topicId === id));

        targetEl.innerHTML = `
            <div class="pdl-wrap">
                <div class="pdl-banner" style="border-color:${themeColor}66;">
                    <div>
                        <h2 class="pdl-banner-title">📦 Biblioteca Central de Downloads (Além dos .md)</h2>
                        <p class="pdl-banner-sub">Todos os arquivos práticos reais prontos para baixar em 1 clique — <strong>planilhas Excel (.xlsx)</strong>, <strong>apresentações e dashboards (.pptx)</strong>, <strong>playbooks (.pdf)</strong>, <strong>boards visuais (.png)</strong> e <strong>documentos (.docx)</strong> organizados por tema.</p>
                    </div>
                    <div class="pdl-stats">
                        <div class="pdl-stat"><div class="pdl-stat-num">${localItems.length}</div><div class="pdl-stat-lbl">Arquivos Reais</div></div>
                        <div class="pdl-stat"><div class="pdl-stat-num">${extCounts.xlsx}</div><div class="pdl-stat-lbl">Excel</div></div>
                        <div class="pdl-stat"><div class="pdl-stat-num">${extCounts.pptx}</div><div class="pdl-stat-lbl">PowerPoint</div></div>
                        <div class="pdl-stat"><div class="pdl-stat-num">${extCounts.pdf}</div><div class="pdl-stat-lbl">PDFs</div></div>
                        <div class="pdl-stat"><div class="pdl-stat-num">${extCounts.png + extCounts.docx}</div><div class="pdl-stat-lbl">Boards/Docs</div></div>
                    </div>
                </div>

                <div class="pdl-toolbar" style="flex-direction:column; align-items:stretch;">
                    <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center; justify-content:space-between;">
                        <div class="pdl-filters" data-role="hub-ext-filters">
                            <button type="button" class="pdl-pill active" data-ext="all">🌟 Todos os Formatos (${allItems.length})</button>
                            <button type="button" class="pdl-pill" data-ext="sheet">📊 Planilhas Excel (${extCounts.xlsx})</button>
                            <button type="button" class="pdl-pill" data-ext="slide">📽️ Slides & Dashboards (${extCounts.pptx})</button>
                            <button type="button" class="pdl-pill" data-ext="pdf">📕 PDFs & Playbooks (${extCounts.pdf})</button>
                            <button type="button" class="pdl-pill" data-ext="visual">🖼️ Boards & Canvas PNG (${extCounts.png})</button>
                            <button type="button" class="pdl-pill" data-ext="doc">📝 Word (.docx) (${extCounts.docx})</button>
                            <button type="button" class="pdl-pill" data-ext="drive">☁️ Links Drive</button>
                        </div>
                        <input type="search" class="pdl-search" data-role="hub-search" placeholder="Buscar por nome, formato ou tema..." />
                    </div>
                    <div class="pdl-filters" data-role="hub-topic-filters" style="padding-top:6px; border-top:1px solid #f1f5f9;">
                        <button type="button" class="pdl-pill active" data-topic="all">Todos os Temas</button>
                        ${topics.map(tid => `<button type="button" class="pdl-pill" data-topic="${tid}">${topicLabels[tid]}</button>`).join('')}
                    </div>
                </div>

                <div class="pdl-grid" data-role="hub-grid"></div>
            </div>
        `;

        const grid = targetEl.querySelector('[data-role="hub-grid"]');
        const extFilters = targetEl.querySelector('[data-role="hub-ext-filters"]');
        const topicFilters = targetEl.querySelector('[data-role="hub-topic-filters"]');
        const searchEl = targetEl.querySelector('[data-role="hub-search"]');

        function renderHub() {
            const q = query.trim().toLowerCase();
            const filtered = allItems.filter(it => {
                const isDriveOnly = !it.path && !!it.driveUrl;
                const meta = extMeta(it.ext, isDriveOnly);
                if (activeExt !== 'all' && meta.group !== activeExt) return false;
                if (activeTopic !== 'all' && it.topicId !== activeTopic) return false;
                if (q) {
                    const hay = `${it.title || ''} ${it.desc || ''} ${it.when || ''} ${it.tag || ''} ${it.topicName || ''} ${it.ext || ''}`.toLowerCase();
                    if (!hay.includes(q)) return false;
                }
                return true;
            });

            if (!filtered.length) {
                grid.innerHTML = `<div class="pdl-empty" style="grid-column:1/-1;">Nenhum arquivo encontrado para esse filtro.</div>`;
                return;
            }

            grid.innerHTML = filtered.map(it => {
                const isDriveOnly = !it.path && !!it.driveUrl;
                const meta = extMeta(it.ext, isDriveOnly);
                const filename = it.path ? it.path.split('/').pop() : '';
                const canPreview = it.path && /\.(pdf|png|jpg|jpeg|svg)$/i.test(it.path);
                return `
                    <div class="pdl-card">
                        <div style="display:flex; flex-direction:column; gap:10px;">
                            <div class="pdl-card-top">
                                <div class="pdl-ext-icon" style="background:${meta.bg}; color:${meta.fg}; border:1px solid ${meta.fg}25;">${meta.icon}</div>
                                <div style="min-width:0; flex:1;">
                                    <h3 class="pdl-card-title">${esc(it.title)}</h3>
                                    <div class="pdl-badges">
                                        <span class="pdl-badge" style="background:${meta.bg}; color:${meta.fg};">${meta.label}</span>
                                        <span class="pdl-badge" style="background:#e0f2fe; color:#0369a1;">${esc(it.topicName)}</span>
                                        ${it.size ? `<span class="pdl-badge" style="background:#f1f5f9; color:#475569;">${esc(it.size)}</span>` : ''}
                                    </div>
                                </div>
                            </div>
                            <p class="pdl-card-desc">${esc(it.desc)}</p>
                            ${it.when ? `<div class="pdl-when" style="border-left-color:${themeColor};"><strong>Quando usar:</strong> ${esc(it.when)}</div>` : ''}
                        </div>
                        <div class="pdl-actions">
                            ${it.path ? `
                                <a class="pdl-btn pdl-btn-primary" style="background:${themeColor};" href="${esc(it.path)}" download="${esc(filename)}">⬇️ Baixar ${meta.label}</a>
                                ${canPreview ? `<a class="pdl-btn pdl-btn-secondary" href="${esc(it.path)}" target="_blank" rel="noopener">👁️ Abrir</a>` : ''}
                            ` : ''}
                            ${it.driveUrl ? `<a class="pdl-btn ${isDriveOnly ? 'pdl-btn-drive' : 'pdl-btn-secondary'}" href="${esc(it.driveUrl)}" target="_blank" rel="noopener">☁️ Drive ↗</a>` : ''}
                        </div>
                    </div>
                `;
            }).join('');
        }

        extFilters.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-ext]');
            if (!btn) return;
            activeExt = btn.getAttribute('data-ext');
            extFilters.querySelectorAll('.pdl-pill').forEach(b => b.classList.toggle('active', b === btn));
            renderHub();
        });
        topicFilters.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-topic]');
            if (!btn) return;
            activeTopic = btn.getAttribute('data-topic');
            topicFilters.querySelectorAll('.pdl-pill').forEach(b => b.classList.toggle('active', b === btn));
            renderHub();
        });
        searchEl.addEventListener('input', () => {
            query = searchEl.value;
            renderHub();
        });

        renderHub();
    };
})();
