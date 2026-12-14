// Universal Shared Layout Engine for Tools & Knowledge Base in Agile Coach AI Portal

window.copyToolCodeSnippet = function(btn) {
    const pre = btn.parentElement.nextElementSibling;
    if (!pre) return;
    const code = pre.textContent;
    navigator.clipboard.writeText(code).then(() => {
        const originalText = btn.textContent;
        btn.textContent = '✓ Copiado!';
        btn.style.backgroundColor = '#10b981';
        btn.style.color = '#fff';
        btn.style.borderColor = '#10b981';
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.backgroundColor = '';
            btn.style.color = '';
            btn.style.borderColor = '';
        }, 2000);
    });
};

function resolveToolRelativePath(url, docPath) {
    if (!url) return url;
    if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:') || url.startsWith('/')) {
        return url;
    }
    url = url.replace(/^\.\//, '');
    const lastSlash = docPath.lastIndexOf('/');
    const dir = lastSlash !== -1 ? docPath.substring(0, lastSlash) : '';
    const rootFolder = dir.split('/')[0];
    if (dir && (url.startsWith(dir + '/') || (rootFolder && url.startsWith(rootFolder + '/')))) {
        return url;
    }
    return dir ? `${dir}/${url}` : url;
}

function renderToolMarkdownTable(rows) {
    if (rows.length < 2) return rows.join('\n');
    let html = '<table class="tool-markdown-table"><thead><tr>';
    const headers = rows[0].split('|').slice(1, -1).map(c => c.trim());
    headers.forEach(h => {
        html += `<th>${h}</th>`;
    });
    html += '</tr></thead><tbody>';

    for (let i = 2; i < rows.length; i++) {
        const cells = rows[i].split('|').slice(1, -1).map(c => c.trim());
        html += '<tr>';
        cells.forEach(c => {
            html += `<td>${c}</td>`;
        });
        html += '</tr>';
    }
    html += '</tbody></table>';
    return html;
}

function parseToolMarkdown(text, docPath, themeColor) {
    text = (text || '').replace(/\r\n/g, '\n');
    const looksLikeMarkdown = /^\s*#{1,6}\s/m.test(text);
    if (!looksLikeMarkdown && docPath && /\.(sh|yaml|yml|ts|js|py|sql|json|txt|csv|env)$/i.test(docPath)) {
        const ext = docPath.split('.').pop().toLowerCase();
        const escapedCode = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        return `
            <div class="tool-code-container">
                <div class="tool-code-header">
                    <span>${ext} • ${docPath.split('/').pop()}</span>
                    <button class="tool-copy-btn" onclick="copyToolCodeSnippet(this)">Copiar</button>
                </div>
                <pre class="tool-code-block"><code>${escapedCode}</code></pre>
            </div>
        `;
    }
    text = text.replace(/^---[\s\S]*?---\s*/, '');

    const codeBlocks = [];
    text = text.replace(/```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g, (match, lang, code) => {
        codeBlocks.push({ lang: lang || 'bash', code: code.trim() });
        return `__TOOL_CODE_BLOCK_${codeBlocks.length - 1}__`;
    });

    text = text.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (match, alt, url) => {
        const resolvedUrl = resolveToolRelativePath(url.trim(), docPath);
        return `<div style="text-align:center; margin:24px 0;"><img src="${resolvedUrl}" alt="${alt}" style="max-width:100%; height:auto; border-radius:8px; box-shadow:0 4px 12px rgba(0,0,0,0.1); border:1px solid #e2e8f0;"><div style="font-size:12px; color:#64748b; margin-top:6px; font-style:italic;">${alt}</div></div>`;
    });

    text = text.replace(/<img([^>]+)src=["']([^"']+)["']([^>]*)>/gi, (match, before, src, after) => {
        const resolvedSrc = resolveToolRelativePath(src.trim(), docPath);
        return `<img${before}src="${resolvedSrc}"${after} style="max-width:100%; height:auto; border-radius:8px;">`;
    });

    text = text.replace(/^#### (.*$)/gim, '<h4 style="margin-top:24px; margin-bottom:10px; color:#1e293b; font-size:1.15rem; font-weight:700;">$1</h4>');
    text = text.replace(/^### (.*$)/gim, '<h3 style="margin-top:28px; margin-bottom:12px; color:#0f172a; font-size:1.35rem; font-weight:700;">$1</h3>');
    text = text.replace(/^## (.*$)/gim, '<h2 style="margin-top:36px; margin-bottom:16px; color:#0f172a; border-bottom:1px solid #e2e8f0; padding-bottom:8px; font-size:1.65rem; font-weight:800;">$1</h2>');
    text = text.replace(/^# (.*$)/gim, `<h1 style="color:#0f172a; font-size:2rem; margin-bottom:20px; font-weight:800; border-bottom:2px solid ${themeColor || '#0284c7'}; padding-bottom:10px;">$1</h1>`);

    text = text.replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>');
    text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    text = text.replace(/\*(.*?)\*/g, '<em>$1</em>');

    text = text.replace(/`([^`]+)`/g, `<code style="background:#f1f5f9; color:${themeColor || '#0284c7'}; padding:2px 6px; border-radius:4px; font-family:monospace; font-size:0.9em; border:1px solid #e2e8f0;">$1</code>`);

    text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, `<a href="$2" target="_blank" style="color:${themeColor || '#0284c7'}; text-decoration:none; font-weight:600; border-bottom:1px dotted ${themeColor || '#0284c7'};">$1 ↗</a>`);

    text = text.replace(/^\> (.*$)/gim, `<blockquote style="background:#f8fafc; border-left:4px solid ${themeColor || '#0284c7'}; padding:12px 18px; color:#334155; margin:16px 0; border-radius:0 8px 8px 0; font-size:0.95rem; line-height:1.6;">$1</blockquote>`);

    const lines = text.split('\n');
    const processedLines = [];
    let inTable = false;
    let tableRows = [];

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (line.startsWith('|') && line.endsWith('|')) {
            inTable = true;
            tableRows.push(line);
        } else {
            if (inTable) {
                processedLines.push(renderToolMarkdownTable(tableRows));
                tableRows = [];
                inTable = false;
            }
            processedLines.push(lines[i]);
        }
    }
    if (inTable && tableRows.length > 0) {
        processedLines.push(renderToolMarkdownTable(tableRows));
    }
    text = processedLines.join('\n');

    text = text.replace(/^- (.*$)/gim, '<li style="margin-left:20px; margin-bottom:6px; color:#334155;">$1</li>');
    text = text.replace(/^\* (.*$)/gim, '<li style="margin-left:20px; margin-bottom:6px; color:#334155;">$1</li>');

    text = text.replace(/\n\n/g, '</p><p style="margin-bottom:16px; color:#334155; line-height:1.7;">');

    codeBlocks.forEach((item, idx) => {
        const escapedCode = item.code.replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const snippet = `
            <div class="tool-code-container">
                <div class="tool-code-header">
                    <span>${item.lang || 'bash'}</span>
                    <button class="tool-copy-btn" onclick="copyToolCodeSnippet(this)">Copiar</button>
                </div>
                <pre class="tool-code-block"><code>${escapedCode}</code></pre>
            </div>
        `;
        text = text.replace(`__TOOL_CODE_BLOCK_${idx}__`, snippet);
    });

    return text;
}

window.createStandardToolView = function(config) {
    const container = document.getElementById(config.containerId);
    if (!container) return;

    // Normalizing data structure into categories dictionary
    let normalizedData = {};
    if (Array.isArray(config.data)) {
        normalizedData['TODOS'] = config.data;
    } else if (config.data && typeof config.data === 'object') {
        normalizedData = config.data;
    } else {
        return;
    }

    container.innerHTML = '';

    const themeColor = config.themeColor || '#0284c7';
    const themeGradient = config.themeGradient || 'linear-gradient(135deg, #092c4c 0%, #0f172a 60%, #1e1b4b 100%)';

    // Resolve Memorex config automatically: explicit -> curated catalog -> zero-hallucination auto-builder
    const resolvedMemorex = config.memorex
        || (window.MEMOREX_CATALOG && window.MEMOREX_CATALOG[config.containerId])
        || (window.buildAutoMemorexFromCatalog && window.buildAutoMemorexFromCatalog(config, normalizedData))
        || null;

    const effectiveTabs = Array.isArray(config.tabs) ? [...config.tabs] : [];
    if (resolvedMemorex && !effectiveTabs.some(t => t.id === 'memorex')) {
        const memTab = { id: 'memorex', label: '🧠 Infográfico & Memorex' };
        if (effectiveTabs.length > 0) {
            effectiveTabs.splice(1, 0, memTab);
        } else {
            effectiveTabs.push({ id: 'all', label: '🌟 Catálogo Completo' }, memTab);
        }
    }

    // Auto-inject official "🚀 Imersão (Ensina-Tudo)" tab for modules registered in window.ENSINA_TUDO_CATALOG
    const effectiveCustomTabs = Object.assign({}, config.customTabs || {});
    const resolvedImersao = (window.ENSINA_TUDO_CATALOG && window.ENSINA_TUDO_CATALOG[config.containerId]) || null;
    if (resolvedImersao && !effectiveCustomTabs.imersao && window.renderEnsinaTudoStudio) {
        effectiveCustomTabs.imersao = {
            fullWidth: true,
            render: (targetEl) => window.renderEnsinaTudoStudio(targetEl, resolvedImersao)
        };
        if (!effectiveTabs.some(t => t.id === 'imersao')) {
            const immTab = { id: 'imersao', label: '🚀 Imersão (Ensina-Tudo)' };
            const memIdx = effectiveTabs.findIndex(t => t.id === 'memorex');
            if (memIdx !== -1) {
                effectiveTabs.splice(memIdx + 1, 0, immTab);
            } else if (effectiveTabs.length > 0) {
                effectiveTabs.splice(1, 0, immTab);
            } else {
                effectiveTabs.push({ id: 'all', label: '🌟 Catálogo Completo' }, immTab);
            }
        }
    }

    // Auto-inject official "📥 Materiais & Downloads" tab for modules registered in window.PORTAL_DOWNLOADS_CATALOG
    const resolvedDownloads = (window.PORTAL_DOWNLOADS_CATALOG && window.PORTAL_DOWNLOADS_CATALOG[config.containerId]) || null;
    if (resolvedDownloads && resolvedDownloads.items && resolvedDownloads.items.length > 0 && !effectiveCustomTabs.downloads && window.renderPortalDownloadsTab) {
        effectiveCustomTabs.downloads = {
            fullWidth: true,
            render: (targetEl) => window.renderPortalDownloadsTab(targetEl, resolvedDownloads, config)
        };
        if (!effectiveTabs.some(t => t.id === 'downloads')) {
            const dlTab = { id: 'downloads', label: `📥 Materiais & Downloads (${resolvedDownloads.items.length})` };
            effectiveTabs.push(dlTab);
        }
    }

    // Auto-inject "🎬 Fluxo Squad (Git + Actions + Azure + Kiro)" simulator in TFS, Kiro & CI/CD views
    const SQUAD_FLOW_VIEWS = ['tfs-view', 'kiro-doc-view', 'demos-cicd-view'];
    if (SQUAD_FLOW_VIEWS.includes(config.containerId) && !effectiveCustomTabs.squadflow && window.renderSquadCicdFlowSimulator) {
        effectiveCustomTabs.squadflow = {
            fullWidth: true,
            render: (targetEl) => window.renderSquadCicdFlowSimulator(targetEl)
        };
        if (!effectiveTabs.some(t => t.id === 'squadflow')) {
            effectiveTabs.push({ id: 'squadflow', label: '🎬 Fluxo Squad (Git · Actions · Azure · Kiro)' });
        }
    }

    // Auto-inject "🎮 Kanban Game (Jogar Agora)" from thiagovinigo/kanbangame into Kanban & Scrumban views
    const KANBAN_GAME_VIEWS = ['kanban-view', 'scrumban-view'];
    if (KANBAN_GAME_VIEWS.includes(config.containerId) && !effectiveCustomTabs.kanbangame && window.renderKanbanGameEmbed) {
        effectiveCustomTabs.kanbangame = {
            fullWidth: true,
            render: (targetEl) => window.renderKanbanGameEmbed(targetEl, { standalone: false })
        };
        if (!effectiveTabs.some(t => t.id === 'kanbangame')) {
            effectiveTabs.push({ id: 'kanbangame', label: '🎮 Kanban Game (Jogar Agora)' });
        }
    }

    // Auto-inject "📊 Atlas 56 Métricas (Gráficos Simulados)" into Métricas C-Level & Growth Analytics views
    const METRICS_ATLAS_VIEWS = ['metricas-view', 'growth-analytics-view'];
    if (METRICS_ATLAS_VIEWS.includes(config.containerId) && !effectiveCustomTabs.metricsatlas && window.renderMetricsAtlas50) {
        effectiveCustomTabs.metricsatlas = {
            fullWidth: true,
            render: (targetEl) => window.renderMetricsAtlas50(targetEl)
        };
        if (!effectiveTabs.some(t => t.id === 'metricsatlas')) {
            effectiveTabs.splice(1, 0, { id: 'metricsatlas', label: `📊 Atlas ${window.METRICS_ATLAS_50_COUNT || 56} Métricas (Gráficos Simulados)` });
        }
    }

    // Hero Header Component
    const hero = document.createElement('div');
    hero.className = 'tool-hero';
    hero.style.background = themeGradient;
    hero.style.border = `1px solid ${themeColor}40`;

    let pillsHtml = '';
    if (config.pills && Array.isArray(config.pills)) {
        config.pills.forEach(p => {
            if (p.link) {
                pillsHtml += `<a href="${p.link}" target="_blank" class="tool-pill">${p.text}</a>`;
            } else if (p.copyText) {
                pillsHtml += `<span class="tool-pill" style="cursor:pointer;" onclick="navigator.clipboard.writeText('${p.copyText}'); alert('Comando copiado: ${p.copyText}');">${p.text}</span>`;
            } else {
                pillsHtml += `<span class="tool-pill">${p.text}</span>`;
            }
        });
    }

    let tabsHtml = '';
    if (effectiveTabs.length > 0) {
        effectiveTabs.forEach((t, idx) => {
            const activeClass = idx === 0 ? 'active' : '';
            const activeStyle = idx === 0 ? `background:${themeColor}; border-color:${themeColor}; color:#fff;` : '';
            tabsHtml += `<button class="tool-tab-btn ${activeClass}" data-filter="${t.id}" style="${activeStyle}">${t.label}</button>`;
        });
    }

    hero.innerHTML = `
        <div class="tool-hero-header">
            <div class="tool-hero-icon" style="background:${themeColor}20; border:1px solid ${themeColor}60; box-shadow:0 0 15px ${themeColor}40;">
                ${config.icon || '🚀'}
            </div>
            <div>
                <h2 class="tool-hero-title">
                    ${config.title}
                    ${config.badge ? `<span class="tool-hero-badge" style="background:${themeColor}25; color:${themeColor}; border:1px solid ${themeColor}60;">${config.badge}</span>` : ''}
                </h2>
                ${config.tagline ? `<div style="font-size:13px; color:#e2e8f0; font-weight:600; margin-top:2px;">${config.tagline}</div>` : ''}
            </div>
        </div>
        <p class="tool-hero-desc">
            ${config.description || ''}
        </p>
        ${window.renderToolHeroPlaybook ? window.renderToolHeroPlaybook(config.containerId) : ''}
        ${pillsHtml ? `<div class="tool-pill-bar">${pillsHtml}</div>` : ''}
        ${tabsHtml ? `<div class="tool-tabs-nav" id="${config.containerId}-tabs">${tabsHtml}</div>` : ''}
    `;
    container.appendChild(hero);
    if (window.mountAgileHeroBar) {
        try { window.mountAgileHeroBar(hero, config); } catch (e) { console.error(e); }
    }

    // Layout
    const layout = document.createElement('div');
    layout.className = 'kb-layout';

    const sidebar = document.createElement('div');
    sidebar.className = 'kb-sidebar';
    sidebar.style.width = '320px';
    sidebar.style.overflowY = 'auto';

    const contentArea = document.createElement('div');
    contentArea.className = 'kb-page-content';
    contentArea.style.overflowY = 'auto';

    layout.appendChild(sidebar);
    layout.appendChild(contentArea);
    container.appendChild(layout);

    // Search bar inside sidebar
    const searchContainer = document.createElement('div');
    searchContainer.className = 'tool-sidebar-search';
    searchContainer.innerHTML = `
        <span class="tool-search-icon">🔍</span>
        <input type="text" class="tool-search-input" id="${config.containerId}-search" placeholder="Buscar no catálogo...">
    `;
    sidebar.appendChild(searchContainer);

    const categoriesContainer = document.createElement('div');
    categoriesContainer.id = `${config.containerId}-categories-list`;
    sidebar.appendChild(categoriesContainer);

    let activeFilter = effectiveTabs[0] ? effectiveTabs[0].id : 'all';
    let searchQuery = '';
    let firstSelectableBtn = null;

    function renderSidebar() {
        categoriesContainer.innerHTML = '';
        firstSelectableBtn = null;
        let totalRendered = 0;

        const categories = Object.keys(normalizedData);

        categories.forEach(category => {
            if (activeFilter !== 'all' && activeFilter !== 'cheatsheet' && activeFilter !== 'memorex' && !(effectiveCustomTabs && effectiveCustomTabs[activeFilter])) {
                if (typeof config.tabFilterMatch === 'function') {
                    if (!config.tabFilterMatch(category, activeFilter)) return;
                } else if (category.toLowerCase() !== activeFilter.toLowerCase() && !category.toLowerCase().includes(activeFilter.toLowerCase())) {
                    return;
                }
            }

            let items = normalizedData[category] || [];
            if (searchQuery.trim()) {
                const q = searchQuery.toLowerCase().trim();
                items = items.filter(it => 
                    (it.title && it.title.toLowerCase().includes(q)) || 
                    (it.description && it.description.toLowerCase().includes(q)) ||
                    (it.id && it.id.toLowerCase().includes(q))
                );
            }

            if (items.length === 0) return;

            totalRendered += items.length;

            const catHeader = document.createElement('div');
            catHeader.className = 'kb-category-header';
            catHeader.style.padding = '10px 14px';
            catHeader.style.fontWeight = 'bold';
            catHeader.style.color = '#1e293b';
            catHeader.style.backgroundColor = '#f1f5f9';
            catHeader.style.borderLeft = `4px solid ${themeColor}`;
            catHeader.style.cursor = 'pointer';
            catHeader.style.marginTop = '12px';
            catHeader.style.marginBottom = '2px';
            catHeader.style.borderRadius = '0 6px 6px 0';
            catHeader.style.display = 'flex';
            catHeader.style.alignItems = 'center';
            catHeader.style.justifyContent = 'space-between';
            catHeader.innerHTML = `
                <span style="font-size:0.85rem; letter-spacing:0.3px;">${category}</span>
                <span class="tool-cat-count">${items.length}</span>
            `;

            const linkList = document.createElement('div');
            linkList.style.display = 'block';

            catHeader.onclick = () => {
                linkList.style.display = linkList.style.display === 'none' ? 'block' : 'none';
            };

            items.forEach(skill => {
                const btn = document.createElement('div');
                btn.className = 'kb-nav-btn';
                if (skill.id) btn.setAttribute('data-doc-id', skill.id);
                btn.style.padding = '9px 12px';
                btn.style.marginBottom = '4px';
                btn.innerHTML = `
                    <div style="display:flex; align-items:flex-start; gap:8px;">
                        <span style="font-size:1.1rem; flex-shrink:0; margin-top:1px;">${skill.icon || config.icon || '📌'}</span>
                        <div style="min-width:0; flex:1;">
                            <div style="font-weight:600; color:#323130; font-size:0.9rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${skill.title}</div>
                            <div style="font-size:0.78rem; color:#64748b; margin-top:2px; line-height:1.25; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">
                                ${skill.description || 'Documentação detalhada e diretrizes de uso.'}
                            </div>
                        </div>
                    </div>
                `;

                btn.onclick = () => {
                    document.querySelectorAll(`#${config.containerId} .kb-nav-btn`).forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    loadItemContent(skill, category);
                };

                linkList.appendChild(btn);

                if (!firstSelectableBtn) {
                    firstSelectableBtn = { btn, skill, category };
                }
            });

            categoriesContainer.appendChild(catHeader);
            categoriesContainer.appendChild(linkList);
        });

        if (totalRendered === 0) {
            categoriesContainer.innerHTML = `
                <div style="padding:30px 15px; text-align:center; color:#94a3b8; font-size:13px;">
                    Nenhum resultado encontrado para "<strong>${searchQuery}</strong>".
                </div>
            `;
        }
    }

    function loadItemContent(skill, category) {
        contentArea.innerHTML = `
            <div style="padding:60px; text-align:center; color:${themeColor};">
                <div style="font-size:24px; margin-bottom:10px;">⏳</div>
                <div style="font-weight:600; font-size:16px;">Carregando ${skill.title}...</div>
            </div>
        `;

        if (typeof skill.renderHtml === 'function') {
            renderInlineCard(skill, category, skill.renderHtml(skill, category));
            return;
        }

        if (typeof skill.rawHtml === 'string') {
            renderInlineCard(skill, category, skill.rawHtml);
            return;
        }

        if (!skill.path && typeof skill.content !== 'string') {
            // Render card without external file or inline markdown content
            renderInlineCard(skill, category, '');
            return;
        }

        const loadPromise = (typeof skill.content === 'string')
            ? Promise.resolve(skill.content)
            : fetch(skill.path + '?v=' + new Date().getTime()).then(res => {
                if (!res.ok) throw new Error(`Arquivo não encontrado (${res.status})`);
                return res.text();
            });

        loadPromise
            .then(rawText => {
                const htmlContent = parseToolMarkdown(rawText, skill.path || '', themeColor);
                renderInlineCard(skill, category, htmlContent);
            })
            .catch(err => {
                contentArea.innerHTML = `
                    <div style="padding:40px; text-align:center; color:#ef4444;">
                        <h3>Erro ao carregar o arquivo</h3>
                        <p>${err.message}</p>
                        <p style="font-size:12px; color:#64748b;">Arquivo: <code>${skill.path}</code></p>
                    </div>
                `;
            });
    }

    function renderInlineCard(skill, category, htmlContent) {
        let howToUseCommand = config.commandPrefix ? `${config.commandPrefix} ${skill.id}` : (skill.triggers && skill.triggers[0] ? skill.triggers[0] : `Aja seguindo as instruções de ${skill.title}`);

        const headerCard = config.cleanKbHeader ? `
            <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:18px 22px; margin-bottom:20px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
                <div>
                    <span style="font-size:11px; font-weight:800; color:${themeColor}; text-transform:uppercase; letter-spacing:0.6px; display:block; margin-bottom:4px;">${category}</span>
                    <h3 style="margin:0; color:#0f172a; font-size:1.35rem; display:flex; align-items:center; gap:8px;">
                        <span>${skill.icon || config.icon || '📌'}</span>
                        <span>${skill.title}</span>
                    </h3>
                </div>
                <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                    ${skill.externalUrl ? `<a href="${skill.externalUrl}" target="_blank" rel="noopener" style="background:${themeColor}; color:#fff; padding:8px 14px; border-radius:7px; text-decoration:none; font-weight:700; font-size:0.85rem;">↗ Abrir Link</a>` : ''}
                    ${skill.videoUrl ? `<a href="${skill.videoUrl}" download="${skill.videoUrl.split('/').pop()}" style="background:#e11d48; color:#fff; padding:8px 14px; border-radius:7px; text-decoration:none; font-weight:700; font-size:0.85rem;">🎬 Baixar MP4</a>` : ''}
                    ${window.favoritesManager ? window.favoritesManager.renderButton(skill.id || skill.title, skill.title, config.itemType || config.title, skill.path || skill.externalUrl || '') : ''}
                </div>
            </div>
        ` : `
            <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:24px; margin-bottom:28px; box-shadow:0 2px 5px rgba(0,0,0,0.03);">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin-bottom:16px;">
                    <div>
                        <span style="display:inline-block; font-size:11px; font-weight:800; background:${themeColor}15; color:${themeColor}; padding:3px 10px; border-radius:12px; margin-bottom:6px; letter-spacing:0.5px;">
                            ${category}
                        </span>
                        <h2 style="margin:0; font-size:1.6rem; color:#0f172a; display:flex; align-items:center; gap:8px;">
                            <span>${skill.icon || config.icon || '📌'}</span> ${skill.title}
                        </h2>
                    </div>
                    <div>
                        ${window.favoritesManager ? window.favoritesManager.renderButton(skill.id, skill.title, config.itemType || config.title, skill.path || '') : ''}
                    </div>
                </div>

                ${skill.path ? `
                <div style="background:#f1f5f9; border:1px solid #cbd5e1; padding:10px 14px; border-radius:6px; font-family:monospace; font-size:0.85rem; color:#475569; display:flex; align-items:center; justify-content:space-between; margin-bottom:18px;">
                    <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">📂 <strong>Arquivo:</strong> ${skill.path}</span>
                    <button onclick="navigator.clipboard.writeText('${skill.path}'); alert('Caminho copiado!');" style="background:#e2e8f0; border:none; padding:3px 8px; border-radius:4px; font-size:11px; cursor:pointer;">Copiar</button>
                </div>
                ` : ''}

                <div style="display:flex; gap:10px; flex-wrap:wrap; margin-bottom:20px;">
                    ${skill.videoUrl ? `
                    <a href="${skill.videoUrl}" download="${skill.videoUrl.split('/').pop()}" style="background:#e11d48; color:#fff; padding:9px 18px; border-radius:6px; text-decoration:none; font-weight:700; font-size:0.9rem; box-shadow:0 2px 4px rgba(225,29,72,0.35); display:inline-flex; align-items:center; gap:6px;">
                        🎬 Baixar Vídeo-Aula (.mp4)
                    </a>
                    ` : ''}
                    ${skill.path ? `
                    <a href="${skill.path}" download="${skill.path.split('/').pop()}" style="background:${themeColor}; color:#fff; padding:9px 18px; border-radius:6px; text-decoration:none; font-weight:700; font-size:0.9rem; box-shadow:0 2px 4px ${themeColor}40; display:inline-flex; align-items:center; gap:6px;">
                        ⬇️ Baixar Arquivo
                    </a>
                    <a href="${skill.path}" target="_blank" style="background:#fff; color:#334155; padding:9px 18px; border-radius:6px; text-decoration:none; font-weight:700; font-size:0.9rem; border:1px solid #cbd5e1; display:inline-flex; align-items:center; gap:6px;">
                        👀 Abrir no Navegador
                    </a>
                    ` : ''}
                    ${config.githubRepo ? `
                    <a href="${config.githubRepo}" target="_blank" style="background:#fff; color:#334155; padding:9px 18px; border-radius:6px; text-decoration:none; font-weight:700; font-size:0.9rem; border:1px solid #cbd5e1; display:inline-flex; align-items:center; gap:6px;">
                        🔗 Repositório Original
                    </a>
                    ` : ''}
                </div>

                <div style="border-top:1px solid #e2e8f0; padding-top:16px;">
                    <h4 style="margin:0 0 6px 0; color:#0f172a; font-size:0.95rem; display:flex; align-items:center; gap:6px;">
                        <span>🧠</span> O que é & Finalidade
                    </h4>
                    <p style="margin:0 0 12px 0; color:#475569; font-size:0.95rem; line-height:1.5;">
                        ${skill.description || 'Documentação oficial e metodologia recomendada.'}
                    </p>

                    ${window.renderToolItemPlaybook ? window.renderToolItemPlaybook(skill, category, config) : ''}

                    <h4 style="margin:14px 0 6px 0; color:#0f172a; font-size:0.95rem; display:flex; align-items:center; gap:6px;">
                        <span>🛠️</span> Como Executar / Invocação
                    </h4>
                    <div style="background:#0f172a; color:#38bdf8; font-family:monospace; padding:10px 14px; border-radius:6px; font-size:12.5px; display:flex; align-items:center; justify-content:space-between;">
                        <span>${howToUseCommand}</span>
                        <button onclick="navigator.clipboard.writeText('${howToUseCommand.replace(/'/g, "\\'")}'); alert('Comando copiado!');" style="background:#1e293b; color:#cbd5e1; border:1px solid #475569; padding:3px 8px; border-radius:4px; font-size:11px; cursor:pointer;">Copiar</button>
                    </div>
                </div>
            </div>
        `;

        let videoPlayerHtml = '';
        if (skill.videoUrl) {
            const vidId = `tool-vid-${skill.id}`;
            const fmtSec = (sec) => {
                const m = Math.floor(sec / 60);
                const s = Math.floor(sec % 60);
                return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
            };
            let chaptersHtml = '';
            if (Array.isArray(skill.chapters) && skill.chapters.length > 0) {
                chaptersHtml = `
                    <div style="border-top:1px solid #1e293b; padding:14px 16px; background:#0f172a;">
                        <div style="font-size:12px; font-weight:700; color:#94a3b8; text-transform:uppercase; letter-spacing:0.6px; margin-bottom:10px;">
                            📑 Índice de Slides da Vídeo-Aula (${skill.chapters.length} capítulos · clique para pular para o minuto exato)
                        </div>
                        <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(260px, 1fr)); gap:8px; max-height:290px; overflow-y:auto; padding-right:4px;">
                            ${skill.chapters.map((ch, idx) => `
                                <button type="button" class="tool-vid-chap-btn" data-start="${ch.start}" onclick="(function(){ var v=document.getElementById('${vidId}'); if(v){ v.currentTime=${ch.start}+0.05; v.play().catch(function(){}); } })()" style="text-align:left; background:#162036; border:1px solid #293856; border-radius:8px; padding:9px 11px; color:#e2e8f0; cursor:pointer; font-size:12px; line-height:1.35;">
                                    <div style="font-weight:700; color:#f8fafc;">
                                        <span style="font-family:monospace; color:${themeColor}; margin-right:6px;">${fmtSec(ch.start)}</span>${ch.title || ('Slide ' + ch.slide)}
                                    </div>
                                    ${ch.takeaway ? `<div style="color:#94a3b8; font-size:11px; margin-top:3px;">${ch.takeaway}</div>` : ''}
                                </button>
                            `).join('')}
                        </div>
                    </div>
                `;
            }
            videoPlayerHtml = `
                <div style="max-width:980px; margin:0 auto 28px; background:#090e1c; border:1px solid #1e293b; border-radius:12px; overflow:hidden; box-shadow:0 8px 24px rgba(15,23,42,0.18);">
                    <div style="padding:10px 16px; background:#0f172a; border-bottom:1px solid #1e293b; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
                        <span style="font-size:12.5px; font-weight:700; color:#f8fafc;">🎬 Player de Vídeo-Aula Narrada (Full HD 1080p · Voz Neural pt-BR)</span>
                        <span style="font-size:11.5px; color:#94a3b8;">Use os controles de velocidade (1.25x / 1.5x) ou Tela Cheia no player</span>
                    </div>
                    <video id="${vidId}" src="${skill.videoUrl}" controls preload="metadata" style="width:100%; display:block; background:#000; aspect-ratio:16/9;"></video>
                    ${chaptersHtml}
                </div>
            `;
        }

        contentArea.innerHTML = `
            <div style="padding:10px 20px 40px; background:#fff; min-height:100%; border-radius:12px;">
                ${headerCard}
                ${videoPlayerHtml}
                ${htmlContent ? `<div class="tool-doc-content" style="max-width:980px; margin:0 auto; line-height:1.75; font-size:1.05rem;">${htmlContent}</div>` : ''}
            </div>
        `;
        if (config.enablePerItemInfographic && !skill.videoUrl && !skill.skipInfographic && window.mountSubtopicMemorex) {
            const docBody = contentArea.querySelector('.tool-doc-content');
            if (docBody) {
                window.mountSubtopicMemorex(docBody, skill.title, skill.subtopicId || skill.id, config.kbColorKey || config.containerId);
            }
        }
        if (typeof skill.onRender === 'function') {
            try { skill.onRender(contentArea, skill, category); } catch (e) { console.error(e); }
        }
        if (window.mountAgileDynamicExperience) {
            try { window.mountAgileDynamicExperience(contentArea, { config, skill, category }); } catch (e) { console.error(e); }
        }
        if (container.classList.contains('active') && window.scrollPortalToTop) {
            window.scrollPortalToTop(true);
        }
    }

    function openItemById(docId) {
        const allTab = hero.querySelector('.tool-tab-btn[data-filter="all"]');
        if (allTab && activeFilter !== 'all') {
            allTab.click();
        } else {
            sidebar.style.display = '';
        }
        const target = categoriesContainer.querySelector(`.kb-nav-btn[data-doc-id="${docId}"]`);
        if (target) {
            target.click();
            if (window.scrollPortalToTop) window.scrollPortalToTop(true);
            return true;
        }
        return false;
    }

    function activateCustomTab(tabId) {
        const spec = effectiveCustomTabs && effectiveCustomTabs[tabId];
        if (!spec) return false;
        sidebar.style.display = spec.fullWidth ? 'none' : '';
        document.querySelectorAll(`#${config.containerId} .kb-nav-btn`).forEach(b => b.classList.remove('active'));
        if (typeof spec.render === 'function') {
            spec.render(contentArea, { openItemById });
        } else {
            contentArea.innerHTML = spec.html || '';
        }
        return true;
    }

    // Tabs Event
    const tabBtns = hero.querySelectorAll('.tool-tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => {
                b.classList.remove('active');
                b.style.background = '';
                b.style.borderColor = '';
                b.style.color = '';
            });
            btn.classList.add('active');
            btn.style.background = themeColor;
            btn.style.borderColor = themeColor;
            btn.style.color = '#fff';
            activeFilter = btn.getAttribute('data-filter');

            if (activeFilter === 'memorex' && resolvedMemorex && window.renderMemorexStudio) {
                sidebar.style.display = 'none';
                document.querySelectorAll(`#${config.containerId} .kb-nav-btn`).forEach(b => b.classList.remove('active'));
                window.renderMemorexStudio(contentArea, resolvedMemorex);
            } else if (effectiveCustomTabs && effectiveCustomTabs[activeFilter]) {
                activateCustomTab(activeFilter);
            } else if (activeFilter === 'cheatsheet' && config.cheatsheetHtml) {
                sidebar.style.display = 'none';
                document.querySelectorAll(`#${config.containerId} .kb-nav-btn`).forEach(b => b.classList.remove('active'));
                contentArea.innerHTML = config.cheatsheetHtml;
            } else {
                sidebar.style.display = '';
                renderSidebar();
                if (firstSelectableBtn) {
                    firstSelectableBtn.btn.click();
                }
            }
        });
    });

    // Search Input Event
    const searchBox = searchContainer.querySelector(`#${config.containerId}-search`);
    searchBox.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderSidebar();
    });

    renderSidebar();

    if (activeFilter === 'memorex' && resolvedMemorex && window.renderMemorexStudio) {
        sidebar.style.display = 'none';
        window.renderMemorexStudio(contentArea, resolvedMemorex);
    } else if (effectiveCustomTabs && effectiveCustomTabs[activeFilter]) {
        activateCustomTab(activeFilter);
    } else if (firstSelectableBtn) {
        firstSelectableBtn.btn.click();
    }

    window.PORTAL_VIEW_CONTROLLERS = window.PORTAL_VIEW_CONTROLLERS || {};
    window.PORTAL_VIEW_CONTROLLERS[config.containerId] = { openItemById, config };

    // Registro automático no Mapa Mestre (PORTAL_TOPICS_REGISTRY) para Busca Global Ctrl+K & Montador de Apresentações
    window.PORTAL_TOPICS_REGISTRY = window.PORTAL_TOPICS_REGISTRY || [];
    const navEl = document.querySelector(`.nav-item[data-target="${config.containerId}"]`);
    const groupEl = navEl && navEl.closest('.nav-group');
    const groupTitleEl = groupEl && groupEl.querySelector('.nav-group-title');
    const pillar = groupTitleEl ? groupTitleEl.textContent.trim() : 'Portal';
    const isAgility = Array.isArray(window.AGILE_DYNAMIC_ENABLED_VIEWS) && window.AGILE_DYNAMIC_ENABLED_VIEWS.includes(config.containerId);
    const sectionTitle = config.itemType || (navEl ? navEl.textContent.trim() : config.title);

    // Remove registros antigos da mesma view (caso reinicialize)
    window.PORTAL_TOPICS_REGISTRY = window.PORTAL_TOPICS_REGISTRY.filter(r => r.sectionId !== config.containerId);
    Object.keys(normalizedData).forEach(cat => {
        (normalizedData[cat] || []).forEach((item, idx) => {
            const itemId = item.id || `${config.containerId}-${idx}`;
            window.PORTAL_TOPICS_REGISTRY.push({
                uid: `${config.containerId}::${itemId}`,
                sectionId: config.containerId,
                sectionTitle,
                sectionIcon: config.icon || '📘',
                pillar,
                isAgility,
                category: cat,
                itemId,
                title: item.title || itemId,
                description: item.description || '',
                triggers: item.triggers || [],
                hasVideo: !!item.videoUrl,
                hasInfographic: !!(config.enablePerItemInfographic && !item.videoUrl),
                hasMiroCanvas: !!(config.containerId === 'oraculo-practitioner-view' || config.containerId === 'oraculo-specialist-view')
            });
        });
    });
    window.dispatchEvent(new CustomEvent('portal:registry-updated', { detail: { sectionId: config.containerId } }));

    return { openItemById };
};
