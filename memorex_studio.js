// Universal Infográfico + Highlights + Memorex Studio Engine for Agile Coach AI Portal
(function () {
    function injectMemorexStyles() {
        if (document.getElementById('memorex-studio-styles')) return;
        const style = document.createElement('style');
        style.id = 'memorex-studio-styles';
        style.textContent = `
            .mx-root {
                background: #070d19;
                color: #f1f5f9;
                border-radius: 16px;
                padding: 28px 28px 42px;
                border: 1px solid rgba(148, 163, 184, 0.16);
                font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
            }
            .mx-header {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                justify-content: space-between;
                gap: 16px;
                padding-bottom: 20px;
                border-bottom: 1px solid rgba(148, 163, 184, 0.14);
                margin-bottom: 26px;
            }
            .mx-kicker {
                font-size: 11px;
                font-weight: 800;
                letter-spacing: 0.1em;
                text-transform: uppercase;
                padding: 4px 10px;
                border-radius: 999px;
                display: inline-block;
                margin-bottom: 8px;
            }
            .mx-root .mx-title {
                font-size: 24px !important;
                font-weight: 800 !important;
                color: #f8fafc !important;
                letter-spacing: -0.02em;
                margin: 0 !important;
                border: none !important;
                padding: 0 !important;
            }
            .mx-subtitle {
                font-size: 14px;
                color: #94a3b8;
                margin-top: 4px;
            }
            .mx-subnav {
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
            }
            .mx-subnav-btn {
                background: #0f172a;
                color: #cbd5e1;
                border: 1px solid rgba(148, 163, 184, 0.22);
                border-radius: 999px;
                padding: 7px 14px;
                font-size: 12.5px;
                font-weight: 700;
                cursor: pointer;
                transition: all 0.16s ease;
            }
            .mx-subnav-btn:hover {
                border-color: var(--mx-accent, #14b8a6);
                color: #fff;
            }
            .mx-subnav-btn.active {
                background: var(--mx-accent, #14b8a6);
                border-color: var(--mx-accent, #14b8a6);
                color: #042f2e;
            }
            .mx-section {
                margin-bottom: 34px;
            }
            .mx-section-head {
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-wrap: wrap;
                gap: 10px;
                margin-bottom: 16px;
            }
            .mx-root .mx-section-title {
                font-size: 17px !important;
                font-weight: 800 !important;
                color: #f8fafc !important;
                display: flex;
                align-items: center;
                gap: 8px;
                margin: 0 !important;
                border: none !important;
                padding: 0 !important;
            }
            .mx-section-hint {
                font-size: 12px;
                color: #94a3b8;
            }
            .mx-infographic-box {
                background: linear-gradient(155deg, #0b1324 0%, #091826 100%);
                border: 1px solid rgba(20, 184, 166, 0.28);
                border-radius: 16px;
                padding: 24px;
                overflow-x: auto;
            }
            .mx-highlights-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
                gap: 14px;
            }
            .mx-hl-card {
                background: #0f172a;
                border: 1px solid rgba(148, 163, 184, 0.18);
                border-top: 3px solid var(--mx-accent, #14b8a6);
                border-radius: 14px;
                padding: 18px;
                display: flex;
                flex-direction: column;
                gap: 8px;
                transition: transform 0.16s ease, border-color 0.16s ease;
            }
            .mx-hl-card:hover {
                transform: translateY(-2px);
                border-color: rgba(45, 212, 191, 0.55);
            }
            .mx-hl-tag {
                font-size: 10.5px;
                font-weight: 800;
                letter-spacing: 0.08em;
                text-transform: uppercase;
                color: var(--mx-accent-light, #5eead4);
            }
            .mx-hl-title {
                font-size: 15.5px;
                font-weight: 800;
                color: #f8fafc;
                line-height: 1.3;
            }
            .mx-hl-desc {
                font-size: 13.5px;
                color: #cbd5e1;
                line-height: 1.55;
            }
            .mx-hl-proof {
                margin-top: auto;
                padding-top: 10px;
                border-top: 1px dashed rgba(148, 163, 184, 0.18);
                font-size: 12px;
                font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
                color: #94a3b8;
            }
            .mx-antipattern-grid {
                display: grid;
                grid-template-columns: 1fr;
                gap: 10px;
            }
            .mx-ap-row {
                display: grid;
                grid-template-columns: 1fr 1fr;
                gap: 12px;
                background: #0f172a;
                border: 1px solid rgba(148, 163, 184, 0.16);
                border-radius: 12px;
                padding: 14px 16px;
            }
            @media (max-width: 780px) {
                .mx-ap-row { grid-template-columns: 1fr; }
            }
            .mx-ap-bad {
                color: #fca5a5;
                font-size: 13px;
                line-height: 1.45;
            }
            .mx-ap-good {
                color: #6ee7b7;
                font-size: 13px;
                line-height: 1.45;
                border-left: 2px solid rgba(16, 185, 129, 0.4);
                padding-left: 12px;
            }
            .mx-mnemonics-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
                gap: 12px;
                margin-bottom: 22px;
            }
            .mx-mn-card {
                background: linear-gradient(145deg, rgba(15, 23, 42, 0.96), rgba(19, 78, 74, 0.25));
                border: 1px solid rgba(45, 212, 191, 0.3);
                border-radius: 12px;
                padding: 14px 16px;
            }
            .mx-mn-code {
                font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
                font-size: 15px;
                font-weight: 800;
                color: #5eead4;
                margin-bottom: 4px;
            }
            .mx-mn-title {
                font-size: 13px;
                font-weight: 700;
                color: #f8fafc;
                margin-bottom: 4px;
            }
            .mx-mn-rule {
                font-size: 12.5px;
                color: #cbd5e1;
                line-height: 1.45;
            }
            .mx-progress-wrap {
                display: flex;
                align-items: center;
                gap: 12px;
                margin-bottom: 14px;
            }
            .mx-progress-bar {
                flex: 1;
                height: 8px;
                border-radius: 999px;
                background: #1e293b;
                overflow: hidden;
            }
            .mx-progress-fill {
                height: 100%;
                width: 0%;
                background: linear-gradient(90deg, #0d9488, #2dd4bf);
                transition: width 0.25s ease;
            }
            .mx-flash-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
                gap: 14px;
            }
            .mx-fc {
                background: #0f172a;
                border: 1px solid rgba(148, 163, 184, 0.22);
                border-radius: 14px;
                padding: 18px;
                cursor: pointer;
                display: flex;
                flex-direction: column;
                justify-content: space-between;
                min-height: 195px;
                transition: border-color 0.16s ease, box-shadow 0.16s ease;
            }
            .mx-fc:hover {
                border-color: var(--mx-accent, #14b8a6);
                box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
            }
            .mx-fc.mastered {
                border-color: #10b981;
                background: linear-gradient(145deg, #0f172a, rgba(6, 78, 59, 0.3));
            }
            .mx-fc-badge {
                font-size: 11px;
                font-weight: 800;
                text-transform: uppercase;
                letter-spacing: 0.06em;
                color: #38bdf8;
                margin-bottom: 8px;
            }
            .mx-fc-body {
                font-size: 14.5px;
                font-weight: 700;
                color: #f8fafc;
                line-height: 1.45;
            }
            .mx-fc-ans {
                font-size: 13.5px;
                color: #e2e8f0;
                line-height: 1.5;
                margin-top: 8px;
                padding-top: 10px;
                border-top: 1px solid rgba(148, 163, 184, 0.18);
                display: none;
            }
            .mx-fc.flipped .mx-fc-ans {
                display: block;
            }
            .mx-fc-foot {
                margin-top: 14px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
            }
            .mx-fc-hint {
                font-size: 11.5px;
                color: #94a3b8;
            }
            .mx-fc-check {
                font-size: 11.5px;
                font-weight: 700;
                padding: 5px 10px;
                border-radius: 8px;
                border: 1px solid rgba(148, 163, 184, 0.25);
                background: #1e293b;
                color: #e2e8f0;
                cursor: pointer;
            }
            .mx-fc.mastered .mx-fc-check {
                background: #10b981;
                border-color: #10b981;
                color: #052e16;
            }
        `;
        document.head.appendChild(style);
    }

    function escHtml(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    window.renderMemorexStudio = function (targetEl, cfg) {
        if (!targetEl || !cfg) return;
        injectMemorexStyles();

        const accent = cfg.accent || '#14b8a6';
        const accentLight = cfg.accentLight || '#5eead4';
        const flashcards = (cfg.memorex && cfg.memorex.flashcards) || [];
        const mnemonics = (cfg.memorex && cfg.memorex.mnemonics) || [];
        const antiPatterns = cfg.antiPatterns || [];
        const highlights = cfg.highlights || [];

        targetEl.innerHTML = `
            <div class="mx-root" style="--mx-accent:${accent}; --mx-accent-light:${accentLight};">
                <div class="mx-header">
                    <div>
                        <span class="mx-kicker" style="background:${accent}22; color:${accentLight}; border:1px solid ${accent}55;">
                            ${escHtml(cfg.kicker || 'CENTRAL VISUAL DE RETENÇÃO · INFOGRÁFICO + HIGHLIGHTS + MEMOREX')}
                        </span>
                        <h2 class="mx-title">${escHtml(cfg.title || 'Resumo Visual & Memorex')}</h2>
                        <div class="mx-subtitle">${escHtml(cfg.subtitle || 'Absorva a arquitetura, os pontos críticos e teste sua memória em 60 segundos.')}</div>
                    </div>
                    <div class="mx-subnav">
                        <button type="button" class="mx-subnav-btn active" data-mx-view="all">Tudo</button>
                        <button type="button" class="mx-subnav-btn" data-mx-view="infographic">🗺️ Infográfico</button>
                        <button type="button" class="mx-subnav-btn" data-mx-view="highlights">⚡ Highlights (${highlights.length})</button>
                        <button type="button" class="mx-subnav-btn" data-mx-view="memorex">🧠 Memorex &amp; Cards (${flashcards.length})</button>
                    </div>
                </div>

                ${cfg.infographicHtml ? `
                <div class="mx-section" data-mx-sec="infographic">
                    <div class="mx-section-head">
                        <h3 class="mx-section-title"><span>🗺️</span> Infográfico de Arquitetura &amp; Regras Visuais</h3>
                        <span class="mx-section-hint">SVG nativo · 100% extraído do conteúdo real deste módulo</span>
                    </div>
                    <div class="mx-infographic-box">${cfg.infographicHtml}</div>
                </div>
                ` : ''}

                ${highlights.length ? `
                <div class="mx-section" data-mx-sec="highlights">
                    <div class="mx-section-head">
                        <h3 class="mx-section-title"><span>⚡</span> Highlights — Os ${highlights.length} Pontos de Ouro</h3>
                        <span class="mx-section-hint">Leitura escaneável em 30 segundos</span>
                    </div>
                    <div class="mx-highlights-grid">
                        ${highlights.map(h => `
                            <div class="mx-hl-card">
                                <div class="mx-hl-tag">${escHtml(h.tag || 'HIGHLIGHT')}</div>
                                <div class="mx-hl-title">${escHtml(h.title)}</div>
                                <div class="mx-hl-desc">${escHtml(h.summary)}</div>
                                ${h.proof ? `<div class="mx-hl-proof">${escHtml(h.proof)}</div>` : ''}
                            </div>
                        `).join('')}
                    </div>
                </div>
                ` : ''}

                ${antiPatterns.length ? `
                <div class="mx-section" data-mx-sec="highlights">
                    <div class="mx-section-head">
                        <h3 class="mx-section-title"><span>🛡️</span> Armadilhas Clássicas vs. Vacina do Método</h3>
                        <span class="mx-section-hint">Por que o resultado sai de estúdio e não genérico</span>
                    </div>
                    <div class="mx-antipattern-grid">
                        ${antiPatterns.map(ap => `
                            <div class="mx-ap-row">
                                <div class="mx-ap-bad"><strong>❌ Erro Comum:</strong> ${escHtml(ap.bad)}</div>
                                <div class="mx-ap-good"><strong>✅ Vacina do Kit:</strong> ${escHtml(ap.good)}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                ` : ''}

                <div class="mx-section" data-mx-sec="memorex">
                    <div class="mx-section-head">
                        <h3 class="mx-section-title"><span>🧠</span> Memorex — Cola Mental &amp; Flashcards Ativos</h3>
                        <span class="mx-section-hint">Clique em qualquer card para revelar a resposta e marque quando dominar</span>
                    </div>

                    ${mnemonics.length ? `
                        <div class="mx-mnemonics-grid">
                            ${mnemonics.map(m => `
                                <div class="mx-mn-card">
                                    <div class="mx-mn-code">${escHtml(m.code)}</div>
                                    <div class="mx-mn-title">${escHtml(m.title)}</div>
                                    <div class="mx-mn-rule">${escHtml(m.rule)}</div>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}

                    ${flashcards.length ? `
                        <div class="mx-progress-wrap">
                            <span id="mx-prog-label" style="font-size:12.5px; font-weight:700; color:#cbd5e1; white-space:nowrap;">Dominados: 0 / ${flashcards.length}</span>
                            <div class="mx-progress-bar"><div id="mx-prog-fill" class="mx-progress-fill"></div></div>
                            <button type="button" id="mx-reveal-all" class="mx-fc-check">👁️ Revelar Todos</button>
                        </div>
                        <div class="mx-flash-grid">
                            ${flashcards.map((fc, idx) => `
                                <div class="mx-fc" data-fc-idx="${idx}">
                                    <div>
                                        <div class="mx-fc-badge">FLASHCARD 0${idx + 1} · CLIQUE PARA VIRAR</div>
                                        <div class="mx-fc-body">${escHtml(fc.q)}</div>
                                        <div class="mx-fc-ans">
                                            <div style="color:#5eead4; font-weight:700; margin-bottom:4px;">Resposta:</div>
                                            <div>${escHtml(fc.a)}</div>
                                            ${fc.tip ? `<div style="margin-top:6px; font-size:12px; color:#94a3b8;">💡 ${escHtml(fc.tip)}</div>` : ''}
                                        </div>
                                    </div>
                                    <div class="mx-fc-foot">
                                        <span class="mx-fc-hint">Toque no card para ver a resposta</span>
                                        <button type="button" class="mx-fc-check" data-master-btn="${idx}">Marcar Dominado</button>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    ` : ''}
                </div>
            </div>
        `;

        // Sub-navigation filter (All / Infographic / Highlights / Memorex)
        const navBtns = targetEl.querySelectorAll('.mx-subnav-btn');
        const sections = targetEl.querySelectorAll('[data-mx-sec]');
        navBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                navBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const v = btn.getAttribute('data-mx-view');
                sections.forEach(sec => {
                    sec.style.display = (v === 'all' || sec.getAttribute('data-mx-sec') === v) ? '' : 'none';
                });
            });
        });

        // Interactive flashcards
        const mastered = new Set();
        const progLabel = targetEl.querySelector('#mx-prog-label');
        const progFill = targetEl.querySelector('#mx-prog-fill');
        const revealBtn = targetEl.querySelector('#mx-reveal-all');
        let allRevealed = false;

        function updateProgress() {
            if (!progLabel || !progFill) return;
            progLabel.textContent = `Dominados: ${mastered.size} / ${flashcards.length}`;
            progFill.style.width = `${flashcards.length ? Math.round((mastered.size / flashcards.length) * 100) : 0}%`;
        }

        targetEl.querySelectorAll('.mx-fc').forEach(card => {
            const idx = card.getAttribute('data-fc-idx');
            card.addEventListener('click', (e) => {
                if (e.target.closest('[data-master-btn]')) return;
                card.classList.toggle('flipped');
                const hint = card.querySelector('.mx-fc-hint');
                if (hint) hint.textContent = card.classList.contains('flipped') ? 'Clique para ocultar' : 'Toque no card para ver a resposta';
            });
            const mBtn = card.querySelector('[data-master-btn]');
            if (mBtn) {
                mBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    if (mastered.has(idx)) {
                        mastered.delete(idx);
                        card.classList.remove('mastered');
                        mBtn.textContent = 'Marcar Dominado';
                    } else {
                        mastered.add(idx);
                        card.classList.add('mastered');
                        card.classList.add('flipped');
                        mBtn.textContent = '✓ Dominado';
                    }
                    updateProgress();
                });
            }
        });

        if (revealBtn) {
            revealBtn.addEventListener('click', () => {
                allRevealed = !allRevealed;
                targetEl.querySelectorAll('.mx-fc').forEach(c => c.classList.toggle('flipped', allRevealed));
                revealBtn.textContent = allRevealed ? '🙈 Ocultar Todos' : '👁️ Revelar Todos';
            });
        }
    };

    // Auto-generator strictly grounded in real catalog data (zero hallucination)
    window.buildAutoMemorexFromCatalog = function (config, normalizedData) {
        if (!config || !normalizedData) return null;
        const accent = config.themeColor || '#38bdf8';
        const cats = Object.keys(normalizedData).filter(k => (normalizedData[k] || []).length > 0);
        const allItems = [];
        cats.forEach(cat => {
            (normalizedData[cat] || []).forEach(it => allItems.push({ cat, ...it }));
        });
        if (!allItems.length) return null;

        // Build clean SVG Hub-and-Spoke Architecture Diagram of the real categories
        const shownCats = cats.slice(0, 6);
        const W = 1040;
        const boxW = Math.min(280, Math.floor((W - 48 - (Math.min(shownCats.length, 3) - 1) * 18) / Math.max(1, Math.min(shownCats.length, 3))));
        const rows = shownCats.length > 3 ? 2 : 1;
        const H = rows === 2 ? 290 : 196;
        let svg = `<svg viewBox="0 0 ${W} ${H}" style="width:100%; max-width:${W}px; height:auto; display:block; margin:0 auto;">`;
        svg += `<rect x="24" y="14" width="${W - 48}" height="48" rx="12" fill="${accent}" fill-opacity="0.2" stroke="${accent}" stroke-width="1.6" />`;
        svg += `<text x="${W / 2}" y="43" fill="#f8fafc" font-size="16" font-weight="800" text-anchor="middle">${escHtml(config.title || 'Mapa do Módulo')}  •  ${allItems.length} Itens em ${cats.length} Categorias</text>`;

        shownCats.forEach((cat, idx) => {
            const row = idx < 3 ? 0 : 1;
            const col = idx % 3;
            const rowItems = row === 0 ? Math.min(3, shownCats.length) : shownCats.length - 3;
            const totalRowW = rowItems * boxW + (rowItems - 1) * 18;
            const startX = Math.floor((W - totalRowW) / 2);
            const x = startX + col * (boxW + 18);
            const y = row === 0 ? 80 : 186;
            const cnt = (normalizedData[cat] || []).length;
            const sample = ((normalizedData[cat] || [])[0] || {}).title || '';
            const shortCat = cat.length > 30 ? cat.slice(0, 28) + '…' : cat;
            const shortSample = sample.length > 34 ? sample.slice(0, 32) + '…' : sample;
            svg += `<rect x="${x}" y="${y}" width="${boxW}" height="90" rx="12" fill="#0f172a" stroke="${accent}" stroke-opacity="0.55" stroke-width="1.4" />`;
            svg += `<text x="${x + 14}" y="${y + 24}" fill="${accent}" font-size="10.5" font-weight="800">BLOCO 0${idx + 1}  •  ${cnt} ${cnt === 1 ? 'ITEM' : 'ITENS'}</text>`;
            svg += `<text x="${x + 14}" y="${y + 48}" fill="#f8fafc" font-size="13.5" font-weight="800">${escHtml(shortCat)}</text>`;
            svg += `<text x="${x + 14}" y="${y + 70}" fill="#94a3b8" font-size="11">${escHtml(shortSample)}</text>`;
        });
        svg += `</svg>`;

        // Extract up to 6 Highlights directly from distinct items
        const highlights = allItems.slice(0, 6).map((it, idx) => ({
            tag: `0${idx + 1} · ${(it.cat || 'DESTAQUE').toUpperCase().slice(0, 28)}`,
            title: it.title || it.id || 'Item',
            summary: it.description || 'Recurso prático integrado no acervo deste módulo do portal.',
            proof: it.path ? `Arquivo: ${it.path}` : (it.triggers && it.triggers.length ? `Tags: ${it.triggers.slice(0, 4).join(' · ')}` : '')
        }));

        const mnemonics = shownCats.slice(0, 4).map((cat, idx) => ({
            code: `0${idx + 1} · ${(normalizedData[cat] || []).length} ITENS`,
            title: cat,
            rule: (normalizedData[cat] || []).slice(0, 2).map(x => x.title).join(' • ')
        }));

        const flashcards = allItems.slice(0, 4).map(it => ({
            q: `Para que serve "${it.title}" dentro de ${config.title || 'este módulo'}?`,
            a: it.description || 'Consulte a documentação completa na aba principal deste módulo para o roteiro detalhado.',
            tip: it.cat ? `Categoria: ${it.cat}` : ''
        }));

        return {
            kicker: `CENTRAL DE MEMORIZAÇÃO · ${(config.badge || config.itemType || 'MÓDULO DO PORTAL').toUpperCase()}`,
            title: `Mapa Visual, Highlights & Memorex: ${config.title || ''}`,
            subtitle: config.tagline || 'Visão estruturada extraída 100% do conteúdo real cadastrado neste menu.',
            accent: accent,
            accentLight: '#e2e8f0',
            infographicHtml: svg,
            highlights,
            memorex: { mnemonics, flashcards }
        };
    };

    // Universal bar mounted on non-createStandardToolView sections (KB views in app.js, Kiro, Claude, Workshop, Agents, etc.)
    function buildFallbackDomMemorex(viewEl, title) {
        const heads = Array.from(viewEl.querySelectorAll('h1, h2, h3, .kb-nav-btn, .section-title, .card-title'))
            .map(el => (el.textContent || '').replace(/\s+/g, ' ').trim())
            .filter(t => t.length >= 4 && t.length <= 90 && !t.includes('Infográfico'));
        const uniqueHeads = [...new Set(heads)].slice(0, 6);
        const pseudoData = {
            'Tópicos Principais Deste Menu': (uniqueHeads.length ? uniqueHeads : [title]).map((t, i) => ({
                id: 'topic-' + i,
                title: t,
                description: `Seção ativa disponível diretamente no menu "${title}" para estudo prático e consulta rápida.`
            }))
        };
        return window.buildAutoMemorexFromCatalog({
            title: title,
            tagline: `Visão executiva dos ${uniqueHeads.length || 1} blocos principais presentes em ${title}.`,
            themeColor: '#38bdf8',
            badge: 'RESUMO VISUAL DO MENU'
        }, pseudoData);
    }

    function ensureUniversalMemorexBar(viewEl) {
        if (!viewEl || !viewEl.id) return;
        // Skip views that already have the integrated Memorex tab inside createStandardToolView
        if (viewEl.querySelector('.tool-tab-btn[data-filter="memorex"]')) return;
        if (viewEl.id === 'favorites-view') return;
        if (viewEl.querySelector('.mx-universal-bar')) return;

        const directIframe = viewEl.querySelector(':scope > iframe');
        const navLink = document.querySelector(`.nav-item[data-target="${viewEl.id}"]`);
        const cleanTitle = navLink ? navLink.textContent.replace(/\s+/g, ' ').trim() : viewEl.id;
        const catalogCfg = window.MEMOREX_CATALOG && window.MEMOREX_CATALOG[viewEl.id];
        const accent = (catalogCfg && catalogCfg.accent) || '#38bdf8';

        const bar = document.createElement('div');
        bar.className = 'mx-universal-bar';

        if (directIframe) {
            // Fullscreen iframe presentation mode (Flowgrammers & Slides 3D): slim top bar that cleanly swaps iframe <-> Memorex Studio
            bar.style.cssText = `
                padding: 10px 20px;
                background: linear-gradient(90deg, #070d19 0%, #0f172a 100%);
                border-bottom: 1px solid ${accent}66;
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-wrap: wrap;
                gap: 10px;
                position: relative;
                z-index: 20;
            `;
            bar.innerHTML = `
                <div style="display:flex; align-items:center; gap:10px;">
                    <span style="font-size:17px;">🧠</span>
                    <span style="font-size:13px; font-weight:800; color:#f8fafc;">${escHtml(cleanTitle)}</span>
                    <span style="font-size:11.5px; color:#94a3b8;">· Infográfico SVG, Highlights &amp; Memorex dos Slides</span>
                </div>
                <button type="button" class="mx-toggle-btn" style="background:${accent}; color:#04111d; border:none; border-radius:8px; padding:7px 14px; font-size:12px; font-weight:800; cursor:pointer;">
                    🧠 Abrir Infográfico &amp; Memorex
                </button>
            `;
            directIframe.style.height = 'calc(100% - 52px)';

            const panel = document.createElement('div');
            panel.className = 'mx-universal-panel';
            panel.style.cssText = 'display:none; height:calc(100% - 52px); overflow-y:auto; padding:22px 28px; background:#050a14;';

            viewEl.insertBefore(panel, directIframe);
            viewEl.insertBefore(bar, panel);

            const btn = bar.querySelector('.mx-toggle-btn');
            btn.addEventListener('click', () => {
                const isOpen = panel.style.display !== 'none';
                if (isOpen) {
                    panel.style.display = 'none';
                    directIframe.style.display = 'block';
                    btn.textContent = '🧠 Abrir Infográfico & Memorex';
                } else {
                    const cfg = (window.MEMOREX_CATALOG && window.MEMOREX_CATALOG[viewEl.id]) || buildFallbackDomMemorex(viewEl, cleanTitle);
                    if (cfg) window.renderMemorexStudio(panel, cfg);
                    directIframe.style.display = 'none';
                    panel.style.display = 'block';
                    btn.textContent = '🎬 Voltar aos Slides';
                }
            });
            return;
        }

        bar.style.cssText = `
            margin: 0 0 18px 0;
            padding: 12px 18px;
            background: linear-gradient(135deg, #0b1324 0%, #0f172a 100%);
            border: 1px solid ${accent}55;
            border-left: 4px solid ${accent};
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            flex-wrap: wrap;
            gap: 12px;
        `;
        bar.innerHTML = `
            <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                <span style="font-size:18px;">🧠</span>
                <div>
                    <div style="font-size:13.5px; font-weight:800; color:#f8fafc;">Central de Memorização: ${escHtml(cleanTitle)}</div>
                    <div style="font-size:12px; color:#94a3b8;">${catalogCfg ? 'Infográfico SVG curado + Highlights + Memorex & Flashcards ativos' : 'Mapa visual + Highlights & Flashcards extraídos deste menu'}</div>
                </div>
            </div>
            <button type="button" class="mx-toggle-btn" style="background:${accent}; color:#04111d; border:none; border-radius:9px; padding:8px 16px; font-size:12.5px; font-weight:800; cursor:pointer;">
                🧠 Abrir Infográfico &amp; Memorex
            </button>
        `;

        const panel = document.createElement('div');
        panel.className = 'mx-universal-panel';
        panel.style.display = 'none';
        panel.style.marginBottom = '22px';

        // Insert inside the inner kb-* container if present so layout stays aligned, else top of viewEl
        const innerTarget = viewEl.querySelector('.kb-container') || viewEl;
        innerTarget.insertBefore(panel, innerTarget.firstChild);
        innerTarget.insertBefore(bar, panel);

        const btn = bar.querySelector('.mx-toggle-btn');
        btn.addEventListener('click', () => {
            const isOpen = panel.style.display !== 'none';
            if (isOpen) {
                panel.style.display = 'none';
                btn.textContent = '🧠 Abrir Infográfico & Memorex';
            } else {
                const cfg = (window.MEMOREX_CATALOG && window.MEMOREX_CATALOG[viewEl.id]) || buildFallbackDomMemorex(viewEl, cleanTitle);
                if (cfg) window.renderMemorexStudio(panel, cfg);
                panel.style.display = 'block';
                btn.textContent = '✕ Recolher Infográfico & Memorex';
            }
        });
    }

    window.mountUniversalMemorexBars = function () {
        document.querySelectorAll('.view').forEach(ensureUniversalMemorexBar);
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => setTimeout(window.mountUniversalMemorexBars, 350));
    } else {
        setTimeout(window.mountUniversalMemorexBars, 350);
    }
    window.addEventListener('hashchange', () => setTimeout(window.mountUniversalMemorexBars, 150));
    document.addEventListener('click', (e) => {
        if (e.target && e.target.closest && e.target.closest('.nav-item[data-target]')) {
            setTimeout(window.mountUniversalMemorexBars, 150);
        }
    });
})();
