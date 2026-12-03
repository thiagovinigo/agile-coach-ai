// Mapa Mestre de Todos os Tópicos do Portal & Montador de Apresentações / Pautas
(function () {
    const CUSTOM_PORTAL_SECTIONS = [
        {
            sectionId: 'agents-view', sectionTitle: 'AI Agents (Catálogo de Agentes)', sectionIcon: '🤖',
            pillar: 'IA & Agentes', isAgility: false, itemId: 'agents-overview',
            title: 'Catálogo de AI Agents Especialistas (Scrum Master, PO, Kanban, QA, Dev)',
            category: 'Portal Principal',
            description: 'Biblioteca de agentes de IA especializados em agilidade e engenharia com prompts prontos e cards de ativação.'
        },
        {
            sectionId: 'fluxo-ia-view', sectionTitle: 'Simulador Kanban (IA)', sectionIcon: '⚙️',
            pillar: 'Agilidade & Fluxo', isAgility: true, itemId: 'sim-kanban',
            title: 'Simulador Interativo de Quadro Kanban e Fluxo com IA',
            category: 'Simuladores',
            description: 'Simulação prática de colunas, WIP e fluxo de entregas assistido por IA.'
        },
        {
            sectionId: 'live-sim-view', sectionTitle: 'Simulador Vivo (IA)', sectionIcon: '💬',
            pillar: 'IA & Agentes', isAgility: false, itemId: 'sim-vivo',
            title: 'Simulador Vivo de Conversas e Cenários Ágeis com IA',
            category: 'Simuladores',
            description: 'Ambiente interativo para simular conversas difíceis, cerimônias e cenários reais de facilitação.'
        },
        {
            sectionId: 'labs-view', sectionTitle: 'Laboratórios Práticos', sectionIcon: '🔬',
            pillar: 'IA & Agentes', isAgility: false, itemId: 'labs-overview',
            title: 'Laboratórios Práticos de Engenharia e Agentes (Hands-on)',
            category: 'Laboratórios',
            description: 'Coleção de laboratórios práticos passo a passo cobrindo automação, IA e workflows reais.'
        },
        {
            sectionId: 'n8n-templates-view', sectionTitle: 'Templates n8n (1.508 Workflows)', sectionIcon: '⚙️',
            pillar: 'IA & Agentes', isAgility: false, itemId: 'n8n-catalog',
            title: 'Acervo Completo de 1.508 Templates JSON de Automação n8n',
            category: 'Automações',
            description: 'Catálogo pesquisável de 1.508 workflows n8n cobrindo agentes de IA, RAG, WhatsApp, CRM, DevOps e produtividade.'
        },
        {
            sectionId: 'flowgrammers-claude-view', sectionTitle: 'Apresentação: Claude Code (Flowgrammers)', sectionIcon: '🧠',
            pillar: 'Apresentações', isAgility: false, itemId: 'deck-claude',
            title: 'Deck Interativo: Arquitetura Claude Code (Flowgrammers)',
            category: 'Apresentações HTML',
            description: 'Apresentação visual completa em slides HTML sobre arquitetura e fluxo de trabalho com Claude Code.'
        },
        {
            sectionId: 'flowgrammers-jev-view', sectionTitle: 'Apresentação: Jev — IA que Decide', sectionIcon: '⚡',
            pillar: 'Apresentações', isAgility: false, itemId: 'deck-jev',
            title: 'Deck Interativo: Jev — Sistema 1 & IA que Decide (Flowgrammers)',
            category: 'Apresentações HTML',
            description: 'Slides completos sobre modelos de decisão rápida (Sistema 1) e arquitetura Jev.'
        },
        {
            sectionId: 'flowgrammers-discovery-view', sectionTitle: 'Apresentação: Discovery de IA', sectionIcon: '🧭',
            pillar: 'Apresentações', isAgility: true, itemId: 'deck-discovery',
            title: 'Deck Interativo: Discovery que Vira Projeto de IA (Flow Mastermind)',
            category: 'Apresentações HTML',
            description: 'Apresentação visual sobre como conduzir Discovery de IA e transformar hipóteses em projetos reais.'
        },
        {
            sectionId: 'slides-3d-demo-view', sectionTitle: 'Apresentação 3D (Atlas Galáctico)', sectionIcon: '🎬',
            pillar: 'Apresentações', isAgility: false, itemId: 'deck-3d',
            title: 'Experiência de Apresentação 3D Interativa (Three.js)',
            category: 'Apresentações 3D',
            description: 'Demonstração visual de slides 3D interativos rodando direto no navegador.'
        }
    ];

    function norm(str) {
        return String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    }
    function esc(str) {
        return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    window.navigateToPortalTopic = function (sectionId, itemId) {
        const navLink = document.querySelector(`.nav-item[data-target="${sectionId}"]`);
        if (navLink) navLink.click();
        if (itemId) {
            setTimeout(() => {
                const ctrl = window.PORTAL_VIEW_CONTROLLERS && window.PORTAL_VIEW_CONTROLLERS[sectionId];
                if (ctrl && typeof ctrl.openItemById === 'function') {
                    ctrl.openItemById(itemId);
                }
            }, 60);
        }
    };

    function getAllMasterTopics() {
        const reg = Array.isArray(window.PORTAL_TOPICS_REGISTRY) ? window.PORTAL_TOPICS_REGISTRY : [];
        const seen = new Set(reg.map(r => r.uid));
        const merged = [...reg];
        CUSTOM_PORTAL_SECTIONS.forEach(c => {
            const uid = `${c.sectionId}::${c.itemId}`;
            if (!seen.has(uid)) {
                merged.push({ ...c, uid });
                seen.add(uid);
            }
        });
        return merged;
    }

    function injectMasterStyles() {
        if (document.getElementById('portal-master-styles')) return;
        const st = document.createElement('style');
        st.id = 'portal-master-styles';
        st.textContent = `
            .mm-wrap { padding: 18px 24px 90px; max-width: 1220px; margin: 0 auto; font-family: 'Inter', 'Segoe UI', system-ui, sans-serif; }
            .mm-hero {
                background: linear-gradient(135deg, #0b1e49 0%, #0f172a 55%, #1e1b4b 100%);
                color: #f8fafc; border-radius: 18px; padding: 26px 28px; margin-bottom: 20px;
                border: 1px solid rgba(56, 189, 248, 0.35); box-shadow: 0 12px 32px rgba(2, 6, 23, 0.18);
            }
            .mm-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); gap: 12px; margin-top: 18px; }
            .mm-stat {
                background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.14);
                border-radius: 12px; padding: 12px 15px;
            }
            .mm-stat-num { font-size: 1.55rem; font-weight: 900; color: #38bdf8; line-height: 1.1; }
            .mm-stat-lbl { font-size: 0.76rem; color: #cbd5e1; margin-top: 3px; font-weight: 600; }

            .mm-toolbar {
                background: #fff; border: 1.5px solid #cbd5e1; border-radius: 14px; padding: 14px 16px;
                margin-bottom: 18px; display: flex; flex-direction: column; gap: 12px;
                box-shadow: 0 4px 12px rgba(15, 23, 42, 0.04);
            }
            .mm-row { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
            .mm-pill {
                background: #f1f5f9; color: #334155; border: 1px solid #cbd5e1;
                padding: 7px 13px; border-radius: 999px; font-size: 0.8rem; font-weight: 700; cursor: pointer;
            }
            .mm-pill.active { background: #2563eb; border-color: #2563eb; color: #fff; }
            .mm-input, .mm-select {
                border: 1.5px solid #cbd5e1; border-radius: 9px; padding: 8px 12px;
                font-size: 0.88rem; color: #0f172a; background: #f8fafc; font-family: inherit;
            }
            .mm-input { flex: 1 1 260px; }
            .mm-input:focus, .mm-select:focus { outline: none; border-color: #2563eb; background: #fff; }

            .mm-group {
                background: #fff; border: 1.5px solid #cbd5e1; border-radius: 14px;
                margin-bottom: 14px; overflow: hidden; box-shadow: 0 3px 10px rgba(15, 23, 42, 0.04);
            }
            .mm-group-head {
                background: #f8fafc; padding: 13px 16px; border-bottom: 1px solid #e2e8f0;
                display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
                cursor: pointer;
            }
            .mm-group-head:hover { background: #eff6ff; }
            .mm-item {
                display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;
                padding: 12px 16px; border-bottom: 1px solid #f1f5f9; transition: background 0.12s ease;
            }
            .mm-item:last-child { border-bottom: none; }
            .mm-item:hover { background: #f8fafc; }
            .mm-item.selected { background: #eff6ff; }
            .mm-badge {
                display: inline-block; font-size: 0.7rem; font-weight: 800; padding: 2px 8px;
                border-radius: 999px; background: #e2e8f0; color: #334155;
            }
            .mm-badge.ag { background: #dbeafe; color: #1d4ed8; }
            .mm-badge.vid { background: #ffe4e6; color: #be123c; }
            .mm-badge.miro { background: #ede9fe; color: #6d28d9; }

            .mm-floating-deck {
                position: fixed; bottom: 20px; right: 24px; z-index: 9500;
                background: #0f172a; color: #f8fafc; border: 2px solid #38bdf8;
                border-radius: 14px; padding: 12px 18px; box-shadow: 0 16px 40px rgba(2, 6, 23, 0.42);
                display: flex; align-items: center; gap: 12px; flex-wrap: wrap;
            }
            .mm-btn {
                border: none; border-radius: 8px; padding: 8px 13px; font-size: 0.8rem; font-weight: 700;
                cursor: pointer; display: inline-flex; align-items: center; gap: 5px; font-family: inherit;
            }
            .mm-btn-primary { background: #2563eb; color: #fff; }
            .mm-btn-primary:hover { background: #1d4ed8; }
            .mm-btn-green { background: #10b981; color: #fff; }
            .mm-btn-dark { background: #1e293b; color: #f8fafc; border: 1px solid #475569; }
        `;
        document.head.appendChild(st);
    }

    const selectedUids = new Set();
    let activePillar = 'ALL';
    let selectedModule = 'ALL';
    let onlyVideo = false;
    let searchQuery = '';
    const collapsedGroups = new Set();
    const expandedFullGroups = new Set();

    function openPresentationBuilderModal(allTopics) {
        const picked = allTopics.filter(t => selectedUids.has(t.uid));
        if (!picked.length) return;

        const old = document.getElementById('mm-deck-modal');
        if (old) old.remove();

        const modal = document.createElement('div');
        modal.id = 'mm-deck-modal';
        modal.className = 'ag-modal-backdrop';
        modal.innerHTML = `
            <div class="ag-modal-box" style="max-width:860px;" role="dialog" aria-modal="true">
                <div style="background:linear-gradient(135deg,#0b1e49,#1e1b4b); color:#fff; padding:16px 20px; display:flex; justify-content:space-between; align-items:center; gap:10px;">
                    <div>
                        <div style="font-size:1.05rem; font-weight:900;">🎤 Montador de Apresentação / Briefing Detalhado (${picked.length} tópicos)</div>
                        <div style="font-size:0.8rem; color:#cbd5e1;">Pronto para colar no gerador de slides, criar vídeo-aula ou detalhar um treinamento</div>
                    </div>
                    <button type="button" id="mm-dm-close" style="background:#ef4444; color:#fff; border:none; padding:6px 12px; border-radius:7px; font-weight:700; cursor:pointer;">✖ Fechar</button>
                </div>
                <div style="padding:18px 22px; overflow-y:auto; flex:1; background:#f8fafc;">
                    <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:10px; margin-bottom:14px;">
                        <div>
                            <label style="display:block; font-size:0.78rem; font-weight:800; color:#334155; margin-bottom:4px;">Título da Apresentação / Aula</label>
                            <input id="mm-dm-title" class="mm-input" style="width:100%;" value="Treinamento Prático de Agilidade — Agile Coach AI" />
                        </div>
                        <div>
                            <label style="display:block; font-size:0.78rem; font-weight:800; color:#334155; margin-bottom:4px;">Público-Alvo</label>
                            <select id="mm-dm-aud" class="mm-select" style="width:100%;">
                                <option value="Time / Squad (Foco em Execução Passo a Passo)">Time / Squad (Execução Passo a Passo)</option>
                                <option value="Liderança & C-Level (Foco em Fluxo, Valor e Métricas)">Liderança &amp; C-Level (Valor e Métricas)</option>
                                <option value="Workshop Prático / Facilitação com Dinâmicas">Workshop Prático com Dinâmicas</option>
                            </select>
                        </div>
                        <div>
                            <label style="display:block; font-size:0.78rem; font-weight:800; color:#334155; margin-bottom:4px;">Duração Total (min)</label>
                            <input id="mm-dm-mins" type="number" min="15" max="480" step="15" class="mm-input" style="width:100%;" value="60" />
                        </div>
                    </div>
                    <pre id="mm-dm-preview" style="background:#0f172a; color:#e2e8f0; padding:16px; border-radius:12px; font-size:0.82rem; line-height:1.55; white-space:pre-wrap; max-height:46vh; overflow-y:auto; margin:0 0 14px;"></pre>
                    <div style="display:flex; gap:10px; flex-wrap:wrap;">
                        <button type="button" id="mm-dm-copy" class="mm-btn mm-btn-primary">📋 Copiar Roteiro (Markdown)</button>
                        <button type="button" id="mm-dm-download" class="mm-btn mm-btn-green">⬇️ Baixar Pauta (.md)</button>
                        <button type="button" id="mm-dm-clear" class="mm-btn mm-btn-dark">🗑️ Limpar Seleção</button>
                    </div>
                </div>
            </div>
        `;
        modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });
        document.body.appendChild(modal);

        const preview = modal.querySelector('#mm-dm-preview');
        const buildMd = () => {
            const title = modal.querySelector('#mm-dm-title').value.trim() || 'Apresentação Agile Coach AI';
            const aud = modal.querySelector('#mm-dm-aud').value;
            const mins = Math.max(15, Number(modal.querySelector('#mm-dm-mins').value) || 60);
            const perItem = Math.max(3, Math.round((mins - 10) / picked.length));

            let md = `# ${title}\n\n`;
            md += `- **Público-Alvo:** ${aud}\n`;
            md += `- **Duração Estimada:** ${mins} minutos (${picked.length} blocos · ~${perItem} min/bloco + 10 min abertura/fechamento)\n`;
            md += `- **Fonte:** Agile Coach AI Portal\n\n`;
            md += `## 🗺️ Agenda & Detalhamento por Bloco\n\n`;

            picked.forEach((t, i) => {
                const badges = [];
                if (t.hasVideo) badges.push('Vídeo-Aula disponível');
                if (t.hasMiroCanvas) badges.push('Quadro Visual Miro');
                if (t.hasInfographic) badges.push('Infográfico SVG');
                md += `### Bloco ${i + 1} (~${perItem} min) — ${t.title}\n`;
                md += `- **Módulo de Origem:** ${t.sectionTitle} › ${t.category || 'Geral'}\n`;
                if (t.description) md += `- **Resumo / Detalhamento:** ${t.description}\n`;
                if (badges.length) md += `- **Recursos no Portal:** ${badges.join(' · ')}\n`;
                md += `- **Estrutura sugerida no slide:** 1) Problema real → 2) Conceito simples (Feynman) → 3) Passo a passo prático (1-2-3) → 4) Erro clássico a evitar\n\n`;
            });

            md += `## ✅ Fechamento & Próximo Passo Prático\n`;
            md += `- Escolher **1 experimento concreto** com dono e prazo para rodar já na próxima semana.\n`;
            preview.textContent = md;
            return md;
        };

        modal.querySelector('#mm-dm-close').addEventListener('click', () => modal.remove());
        ['#mm-dm-title', '#mm-dm-aud', '#mm-dm-mins'].forEach(sel => {
            modal.querySelector(sel).addEventListener('input', buildMd);
            modal.querySelector(sel).addEventListener('change', buildMd);
        });
        modal.querySelector('#mm-dm-copy').addEventListener('click', (e) => {
            navigator.clipboard.writeText(buildMd()).then(() => {
                e.target.textContent = '✅ Roteiro Copiado!';
                setTimeout(() => { e.target.textContent = '📋 Copiar Roteiro (Markdown)'; }, 1800);
            });
        });
        modal.querySelector('#mm-dm-download').addEventListener('click', () => {
            const md = buildMd();
            const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'Pauta_Apresentacao_Agile_Coach_AI.md';
            a.click();
            URL.revokeObjectURL(a.href);
        });
        modal.querySelector('#mm-dm-clear').addEventListener('click', () => {
            selectedUids.clear();
            modal.remove();
            window.renderPortalMasterIndex();
        });

        buildMd();
    }

    window.renderPortalMasterIndex = function () {
        const container = document.getElementById('mapa-mestre-view');
        if (!container) return;
        injectMasterStyles();

        const allTopics = getAllMasterTopics();
        const agilityTopics = allTopics.filter(t => t.isAgility);
        const sectionsSet = new Set(allTopics.map(t => t.sectionId));

        // Módulos únicos ordenados (Agilidade primeiro!)
        const moduleMeta = new Map();
        allTopics.forEach(t => {
            if (!moduleMeta.has(t.sectionId)) {
                moduleMeta.set(t.sectionId, {
                    sectionId: t.sectionId,
                    sectionTitle: t.sectionTitle,
                    sectionIcon: t.sectionIcon || '📘',
                    pillar: t.pillar || 'Portal',
                    isAgility: !!t.isAgility,
                    count: 0
                });
            }
            moduleMeta.get(t.sectionId).count++;
        });
        const sortedModules = Array.from(moduleMeta.values()).sort((a, b) => {
            if (a.isAgility !== b.isAgility) return a.isAgility ? -1 : 1;
            return a.sectionTitle.localeCompare(b.sectionTitle);
        });

        // Filtragem
        const q = norm(searchQuery);
        const filtered = allTopics.filter(t => {
            if (activePillar === 'AGILITY' && !t.isAgility) return false;
            if (activePillar === 'PRESENTATIONS' && t.pillar !== 'Apresentações' && t.sectionId !== 'facilitador-dinamicas-view' && t.sectionId !== 'tecnicas-facilitacao-view') return false;
            if (activePillar === 'AI' && t.isAgility) return false;
            if (selectedModule !== 'ALL' && t.sectionId !== selectedModule) return false;
            if (onlyVideo && !t.hasVideo) return false;
            if (q) {
                const hay = norm([t.title, t.description, t.sectionTitle, t.category, (t.triggers || []).join(' ')].join(' '));
                if (!hay.includes(q)) return false;
            }
            return true;
        });

        // Agrupamento por módulo
        const grouped = new Map();
        filtered.forEach(t => {
            if (!grouped.has(t.sectionId)) grouped.set(t.sectionId, []);
            grouped.get(t.sectionId).push(t);
        });
        const orderedGroupIds = Array.from(grouped.keys()).sort((a, b) => {
            const ma = moduleMeta.get(a), mb = moduleMeta.get(b);
            if (ma.isAgility !== mb.isAgility) return ma.isAgility ? -1 : 1;
            return ma.sectionTitle.localeCompare(mb.sectionTitle);
        });

        let groupsHtml = '';
        orderedGroupIds.forEach(sId => {
            const meta = moduleMeta.get(sId);
            const list = grouped.get(sId);
            const isCollapsed = collapsedGroups.has(sId);
            const showAll = expandedFullGroups.has(sId) || q.length > 0 || list.length <= 35;
            const visibleList = showAll ? list : list.slice(0, 35);

            groupsHtml += `
                <div class="mm-group">
                    <div class="mm-group-head" data-toggle-group="${sId}">
                        <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
                            <span style="font-size:1.25rem;">${meta.sectionIcon}</span>
                            <strong style="font-size:0.98rem; color:#0f172a;">${esc(meta.sectionTitle)}</strong>
                            <span class="mm-badge ${meta.isAgility ? 'ag' : ''}">${meta.isAgility ? '⚡ Agilidade' : esc(meta.pillar)} · ${list.length} tópicos</span>
                        </div>
                        <div style="display:flex; gap:8px; align-items:center;">
                            <button type="button" class="mm-btn mm-btn-dark" style="padding:5px 10px; font-size:0.74rem;" data-open-sec="${sId}">↗ Abrir Módulo</button>
                            <span style="font-size:0.82rem; color:#64748b; font-weight:700;">${isCollapsed ? '▸ Expandir' : '▾ Recolher'}</span>
                        </div>
                    </div>
                    ${!isCollapsed ? `
                        <div>
                            ${visibleList.map(t => {
                                const checked = selectedUids.has(t.uid);
                                return `
                                    <div class="mm-item ${checked ? 'selected' : ''}">
                                        <label style="display:flex; align-items:flex-start; gap:11px; flex:1; cursor:pointer;">
                                            <input type="checkbox" data-pick-uid="${esc(t.uid)}" ${checked ? 'checked' : ''} style="margin-top:4px; accent-color:#2563eb; cursor:pointer;" />
                                            <div>
                                                <div style="font-weight:700; color:#0f172a; font-size:0.92rem; line-height:1.35;">${esc(t.title)}</div>
                                                ${t.description ? `<div style="font-size:0.82rem; color:#475569; margin-top:2px; line-height:1.4;">${esc(t.description.slice(0, 200))}</div>` : ''}
                                                <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:6px;">
                                                    <span class="mm-badge">${esc(t.category || 'Geral')}</span>
                                                    ${t.hasVideo ? '<span class="mm-badge vid">🎬 Vídeo-Aula</span>' : ''}
                                                    ${t.hasMiroCanvas ? '<span class="mm-badge miro">🧩 Quadro Miro</span>' : ''}
                                                    ${t.hasInfographic ? '<span class="mm-badge ag">🧠 Infográfico</span>' : ''}
                                                </div>
                                            </div>
                                        </label>
                                        <button type="button" class="mm-btn mm-btn-primary" style="padding:6px 11px; font-size:0.76rem; flex-shrink:0;" data-go-sec="${t.sectionId}" data-go-item="${esc(t.itemId || '')}">↗ Abrir</button>
                                    </div>
                                `;
                            }).join('')}
                            ${!showAll ? `
                                <div style="padding:12px 16px; text-align:center; background:#f8fafc;">
                                    <button type="button" class="mm-btn mm-btn-dark" data-expand-full="${sId}">➕ Mostrar todos os ${list.length} tópicos deste módulo</button>
                                </div>
                            ` : ''}
                        </div>
                    ` : ''}
                </div>
            `;
        });

        container.innerHTML = `
            <div class="mm-wrap">
                <div class="mm-hero">
                    <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px;">
                        <div>
                            <div style="font-size:0.74rem; font-weight:800; letter-spacing:0.12em; text-transform:uppercase; color:#7dd3fc;">Inventário Vivo do Portal + Montador de Apresentações</div>
                            <h2 style="margin:4px 0 6px; font-size:1.65rem; font-weight:900; color:#fff;">📋 Mapa Mestre de Todos os Tópicos &amp; Temas</h2>
                            <p style="margin:0; font-size:0.94rem; color:#cbd5e1; max-width:780px;">Todos os temas e subtópicos existentes hoje no portal em uma única lista filtrável. Marque os tópicos desejados para gerar na hora um <strong>Roteiro/Briefing detalhado em Markdown</strong> para suas apresentações ou aulas!</p>
                        </div>
                        <div style="display:flex; gap:8px; flex-wrap:wrap;">
                            <a href="MAPA_MESTRE_TEMAS.md" download="MAPA_MESTRE_TEMAS.md" class="mm-btn mm-btn-green" style="text-decoration:none;">⬇️ Baixar Mapa Completo (.md)</a>
                            <button type="button" id="mm-open-glossary" class="mm-btn mm-btn-primary">📖 Glossário (${(window.AGILE_GLOSSARY || []).length})</button>
                        </div>
                    </div>
                    <div class="mm-stats">
                        <div class="mm-stat"><div class="mm-stat-num">${sectionsSet.size}</div><div class="mm-stat-lbl">Módulos Indexados</div></div>
                        <div class="mm-stat"><div class="mm-stat-num">${allTopics.length}</div><div class="mm-stat-lbl">Tópicos &amp; Dinâmicas Totais</div></div>
                        <div class="mm-stat"><div class="mm-stat-num">${agilityTopics.length}</div><div class="mm-stat-lbl">Tópicos de Agilidade (14 módulos)</div></div>
                        <div class="mm-stat"><div class="mm-stat-num" style="color:#34d399;">${selectedUids.size}</div><div class="mm-stat-lbl">Selecionados para Apresentação</div></div>
                    </div>
                </div>

                <div class="mm-toolbar">
                    <div class="mm-row">
                        <button type="button" class="mm-pill ${activePillar === 'ALL' ? 'active' : ''}" data-pillar="ALL">🌟 Todos (${allTopics.length})</button>
                        <button type="button" class="mm-pill ${activePillar === 'AGILITY' ? 'active' : ''}" data-pillar="AGILITY">⚡ Agilidade (${agilityTopics.length})</button>
                        <button type="button" class="mm-pill ${activePillar === 'PRESENTATIONS' ? 'active' : ''}" data-pillar="PRESENTATIONS">🎤 Facilitação &amp; Apresentações</button>
                        <button type="button" class="mm-pill ${activePillar === 'AI' ? 'active' : ''}" data-pillar="AI">🤖 Ecossistema IA &amp; Agentes</button>
                    </div>
                    <div class="mm-row">
                        <input id="mm-search" class="mm-input" type="text" placeholder="🔍 Filtrar qualquer tópico, dinâmica, framework ou palavra-chave..." value="${esc(searchQuery)}" />
                        <select id="mm-module-sel" class="mm-select">
                            <option value="ALL">Todos os Módulos (${sortedModules.length})</option>
                            ${sortedModules.map(m => `<option value="${m.sectionId}" ${selectedModule === m.sectionId ? 'selected' : ''}>${m.sectionIcon} ${esc(m.sectionTitle)} (${m.count})</option>`).join('')}
                        </select>
                        <label style="display:inline-flex; align-items:center; gap:6px; font-size:0.82rem; font-weight:700; color:#334155; cursor:pointer;">
                            <input type="checkbox" id="mm-only-video" ${onlyVideo ? 'checked' : ''} style="accent-color:#e11d48;" /> 🎬 Com Vídeo
                        </label>
                    </div>
                    <div style="font-size:0.8rem; color:#64748b;">Exibindo <strong>${filtered.length}</strong> tópicos em <strong>${orderedGroupIds.length}</strong> módulos.</div>
                </div>

                <div id="mm-groups-host">${groupsHtml || '<div style="text-align:center; padding:40px; color:#64748b; background:#fff; border-radius:14px;">Nenhum tópico encontrado com os filtros atuais.</div>'}</div>
            </div>

            ${selectedUids.size > 0 ? `
                <div class="mm-floating-deck">
                    <span style="font-weight:800; font-size:0.9rem;">🎤 ${selectedUids.size} tópico(s) na pauta</span>
                    <button type="button" id="mm-build-deck-btn" class="mm-btn mm-btn-green">✨ Gerar Roteiro de Apresentação</button>
                    <button type="button" id="mm-clear-deck-btn" class="mm-btn mm-btn-dark">Limpar</button>
                </div>
            ` : ''}
        `;

        // Listeners
        container.querySelector('#mm-open-glossary').addEventListener('click', () => window.openAgileTermSearch && window.openAgileTermSearch(''));
        container.querySelectorAll('[data-pillar]').forEach(b => {
            b.addEventListener('click', () => {
                activePillar = b.getAttribute('data-pillar');
                selectedModule = 'ALL';
                window.renderPortalMasterIndex();
            });
        });
        const sInput = container.querySelector('#mm-search');
        sInput.addEventListener('input', () => {
            searchQuery = sInput.value;
            const pos = sInput.selectionStart;
            window.renderPortalMasterIndex();
            const again = document.getElementById('mm-search');
            if (again) { again.focus(); try { again.setSelectionRange(pos, pos); } catch (_) {} }
        });
        container.querySelector('#mm-module-sel').addEventListener('change', (e) => {
            selectedModule = e.target.value;
            window.renderPortalMasterIndex();
        });
        container.querySelector('#mm-only-video').addEventListener('change', (e) => {
            onlyVideo = e.target.checked;
            window.renderPortalMasterIndex();
        });
        container.querySelectorAll('[data-toggle-group]').forEach(h => {
            h.addEventListener('click', (e) => {
                if (e.target.closest('[data-open-sec]')) return;
                const sId = h.getAttribute('data-toggle-group');
                if (collapsedGroups.has(sId)) collapsedGroups.delete(sId); else collapsedGroups.add(sId);
                window.renderPortalMasterIndex();
            });
        });
        container.querySelectorAll('[data-open-sec]').forEach(b => {
            b.addEventListener('click', (e) => {
                e.stopPropagation();
                window.navigateToPortalTopic(b.getAttribute('data-open-sec'));
            });
        });
        container.querySelectorAll('[data-go-sec]').forEach(b => {
            b.addEventListener('click', () => {
                window.navigateToPortalTopic(b.getAttribute('data-go-sec'), b.getAttribute('data-go-item'));
            });
        });
        container.querySelectorAll('[data-expand-full]').forEach(b => {
            b.addEventListener('click', () => {
                expandedFullGroups.add(b.getAttribute('data-expand-full'));
                window.renderPortalMasterIndex();
            });
        });
        container.querySelectorAll('[data-pick-uid]').forEach(cb => {
            cb.addEventListener('change', () => {
                const uid = cb.getAttribute('data-pick-uid');
                if (cb.checked) selectedUids.add(uid); else selectedUids.delete(uid);
                window.renderPortalMasterIndex();
            });
        });
        const deckBtn = container.querySelector('#mm-build-deck-btn');
        if (deckBtn) deckBtn.addEventListener('click', () => openPresentationBuilderModal(allTopics));
        const clrBtn = container.querySelector('#mm-clear-deck-btn');
        if (clrBtn) clrBtn.addEventListener('click', () => { selectedUids.clear(); window.renderPortalMasterIndex(); });
    };

    // Re-renderiza o Mapa Mestre quando módulos assíncronos (kb_modern_views) terminam de registrar
    let _rerenderTimer = null;
    window.addEventListener('portal:registry-updated', () => {
        const view = document.getElementById('mapa-mestre-view');
        if (!view) return;
        clearTimeout(_rerenderTimer);
        _rerenderTimer = setTimeout(() => window.renderPortalMasterIndex(), 180);
    });

    // Conecta os botões globais da topbar no DOMContentLoaded
    function initGlobalTopbar() {
        const btnSearch = document.getElementById('global-omnibox-btn');
        const btnGloss = document.getElementById('global-glossary-btn');
        const btnLabs = document.getElementById('global-labs-btn');
        const btnMap = document.getElementById('global-map-btn');
        if (btnSearch) btnSearch.addEventListener('click', () => window.openAgileTermSearch && window.openAgileTermSearch(''));
        if (btnGloss) {
            const c = (window.AGILE_GLOSSARY || []).length;
            btnGloss.textContent = `📖 Glossário (${c})`;
            btnGloss.addEventListener('click', () => window.openAgileTermSearch && window.openAgileTermSearch(''));
        }
        if (btnLabs) {
            const lc = (window.AGILE_LABS_CATALOG || []).length;
            btnLabs.textContent = `🎛️ ${lc} Labs`;
            btnLabs.addEventListener('click', () => window.openAgileLab && window.openAgileLab('little-law'));
        }
        if (btnMap) {
            btnMap.addEventListener('click', () => window.navigateToPortalTopic('mapa-mestre-view'));
        }
        window.renderPortalMasterIndex();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initGlobalTopbar);
    } else {
        initGlobalTopbar();
    }
})();
