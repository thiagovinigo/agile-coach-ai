// Motor Dinâmico de Agilidade: Glossário Vivo (Entenda → Fixe → Execute), Busca de Termos, Passo a Passo & Flashcards
(function () {
    // Todos os 14 módulos de Agilidade & Facilitação habilitados com Glossário Vivo, Passo a Passo, Flashcards e Labs!
    window.AGILE_DYNAMIC_ENABLED_VIEWS = [
        'scrum-view',
        'kanban-view',
        'scrumban-view',
        'po-view',
        'metricas-view',
        'agil-view',
        'elite-view',
        'discovery-view',
        'estimativas-view',
        'tfs-view',
        'oraculo-practitioner-view',
        'oraculo-specialist-view',
        'facilitador-dinamicas-view',
        'tecnicas-facilitacao-view'
    ];

    const STORAGE_KEY = 'agile_coach_dynamic_progress_v1';

    function loadProgress() {
        try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch (_) { return {}; }
    }
    function saveProgress(obj) {
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(obj)); } catch (_) {}
    }
    function norm(str) {
        return String(str || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    }
    function escHtml(str) {
        return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }
    function escRegex(str) {
        return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    function injectEngineStyles() {
        if (document.getElementById('agile-dynamic-engine-styles')) return;
        const st = document.createElement('style');
        st.id = 'agile-dynamic-engine-styles';
        st.textContent = `
            .ag-hero-quickbar {
                margin-top: 14px;
                display: flex;
                align-items: center;
                gap: 10px;
                flex-wrap: wrap;
                background: rgba(15, 23, 42, 0.58);
                border: 1px solid rgba(148, 163, 184, 0.32);
                border-radius: 12px;
                padding: 10px 12px;
                backdrop-filter: blur(6px);
            }
            .ag-hero-search-btn {
                flex: 1 1 280px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 10px;
                background: rgba(255, 255, 255, 0.96);
                color: #334155;
                border: 1px solid #cbd5e1;
                border-radius: 9px;
                padding: 9px 13px;
                font-size: 0.88rem;
                cursor: pointer;
                text-align: left;
                font-family: inherit;
            }
            .ag-hero-search-btn:hover { background: #fff; border-color: #60a5fa; }
            .ag-kbd {
                background: #e2e8f0; color: #334155; font-family: monospace;
                font-size: 0.74rem; font-weight: 800; padding: 2px 7px; border-radius: 5px;
            }
            .ag-hero-action {
                background: #2563eb; color: #fff; border: 1px solid rgba(255,255,255,0.2);
                padding: 9px 14px; border-radius: 9px; font-size: 0.83rem; font-weight: 700;
                cursor: pointer; display: inline-flex; align-items: center; gap: 6px;
            }
            .ag-hero-action:hover { filter: brightness(1.1); }
            .ag-hero-action.secondary { background: #0f766e; }

            /* Termo clicável inline no texto */
            .ag-term {
                display: inline;
                background: rgba(37, 99, 235, 0.08);
                color: #1d4ed8;
                border: none;
                border-bottom: 2px dotted #3b82f6;
                border-radius: 4px;
                padding: 0 4px;
                margin: 0 1px;
                font: inherit;
                font-weight: 700;
                cursor: pointer;
                transition: background 0.15s ease, color 0.15s ease;
            }
            .ag-term:hover {
                background: #2563eb;
                color: #ffffff;
                border-bottom-color: #2563eb;
            }
            .ag-term::after {
                content: ' 💡';
                font-size: 0.78em;
                opacity: 0.72;
            }

            /* Barra de Estudo Dinâmico acima do documento */
            .ag-study-bar {
                max-width: 980px;
                margin: 0 auto 18px;
                background: linear-gradient(135deg, #f8fafc 0%, #eff6ff 100%);
                border: 1.5px solid #bfdbfe;
                border-radius: 14px;
                padding: 12px 14px;
                display: flex;
                flex-direction: column;
                gap: 10px;
                box-shadow: 0 4px 14px rgba(37, 99, 235, 0.07);
            }
            .ag-study-row {
                display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
            }
            .ag-mode-group {
                display: inline-flex; background: #e2e8f0; padding: 3px; border-radius: 9px; gap: 3px;
            }
            .ag-mode-btn {
                border: none; background: transparent; color: #334155;
                padding: 7px 12px; border-radius: 7px; font-size: 0.82rem; font-weight: 700;
                cursor: pointer; transition: all 0.15s ease;
            }
            .ag-mode-btn.active {
                background: #2563eb; color: #fff; box-shadow: 0 2px 6px rgba(37,99,235,0.28);
            }
            .ag-tool-chip {
                background: #fff; color: #0f172a; border: 1px solid #cbd5e1;
                padding: 7px 12px; border-radius: 8px; font-size: 0.81rem; font-weight: 700;
                cursor: pointer; display: inline-flex; align-items: center; gap: 5px;
            }
            .ag-tool-chip:hover { border-color: #2563eb; color: #1d4ed8; background: #f8fafc; }
            .ag-tool-chip.accent { background: #0f172a; color: #f8fafc; border-color: #0f172a; }
            .ag-tool-chip.accent:hover { background: #1e293b; color: #fff; }
            .ag-page-find {
                display: flex; align-items: center; gap: 6px; background: #fff;
                border: 1px solid #cbd5e1; border-radius: 8px; padding: 4px 10px;
            }
            .ag-page-find input {
                border: none; outline: none; font-size: 0.82rem; width: 170px; color: #0f172a; background: transparent;
            }
            .ag-find-mark {
                background: #fde047; color: #0f172a; padding: 0 2px; border-radius: 3px; font-weight: 700;
            }

            /* Container Passo a Passo */
            .ag-step-shell {
                background: #ffffff;
                border: 1.5px solid #cbd5e1;
                border-radius: 14px;
                padding: 20px 22px;
                box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
                margin-bottom: 18px;
            }
            .ag-step-progress-track {
                height: 8px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin: 10px 0 14px;
            }
            .ag-step-progress-fill {
                height: 100%; background: linear-gradient(90deg, #2563eb, #10b981); transition: width 0.25s ease;
            }
            .ag-step-pills {
                display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 16px;
            }
            .ag-step-dot {
                border: 1px solid #cbd5e1; background: #f8fafc; color: #475569;
                padding: 5px 10px; border-radius: 999px; font-size: 0.77rem; font-weight: 700; cursor: pointer;
            }
            .ag-step-dot.active { background: #2563eb; border-color: #2563eb; color: #fff; }
            .ag-step-dot.done { background: #ecfdf5; border-color: #10b981; color: #047857; }
            .ag-step-dot.active.done { background: #059669; border-color: #059669; color: #fff; }
            .ag-step-nav {
                display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
                border-top: 1px solid #e2e8f0; margin-top: 18px; padding-top: 14px;
            }

            /* Card de Execução Prática & Checklists interativos */
            .ag-action-card {
                background: linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%);
                border: 1.5px solid #86efac;
                border-left: 5px solid #10b981;
                border-radius: 12px;
                padding: 16px 18px;
                margin-top: 22px;
            }
            .ag-check-row {
                display: flex; align-items: flex-start; gap: 10px;
                background: #fff; border: 1px solid #cbd5e1; border-radius: 9px;
                padding: 10px 12px; margin-bottom: 8px; cursor: pointer;
                font-size: 0.92rem; color: #1e293b; line-height: 1.45;
                transition: border-color 0.15s ease, background 0.15s ease;
            }
            .ag-check-row.checked {
                background: #ecfdf5; border-color: #34d399; color: #065f46;
            }
            .ag-check-row input { margin-top: 4px; accent-color: #10b981; cursor: pointer; }

            /* Drawer Lateral Entenda -> Fixe -> Execute */
            .ag-drawer-backdrop {
                position: fixed; inset: 0; z-index: 100000;
                background: rgba(2, 6, 23, 0.55); backdrop-filter: blur(3px);
                display: flex; justify-content: flex-end;
                font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
            }
            .ag-drawer {
                width: 100%; max-width: 490px; height: 100%;
                background: #ffffff; color: #0f172a;
                display: flex; flex-direction: column;
                box-shadow: -12px 0 40px rgba(2, 6, 23, 0.3);
            }
            .ag-drawer-head {
                background: linear-gradient(135deg, #0b1e49 0%, #1e3a8a 100%);
                color: #f8fafc; padding: 18px 20px;
                display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;
            }
            .ag-drawer-body {
                padding: 18px 20px 28px; overflow-y: auto; flex: 1; background: #f8fafc;
            }
            .ag-drawer-block {
                background: #fff; border: 1px solid #cbd5e1; border-radius: 12px;
                padding: 14px 16px; margin-bottom: 13px;
            }
            .ag-drawer-block h4 {
                margin: 0 0 8px; font-size: 0.86rem; text-transform: uppercase; letter-spacing: 0.4px; color: #1e3a8a;
            }

            /* Modal Busca / Glossário / Flashcards */
            .ag-modal-backdrop {
                position: fixed; inset: 0; z-index: 100010;
                background: rgba(2, 6, 23, 0.72); backdrop-filter: blur(4px);
                display: flex; align-items: flex-start; justify-content: center;
                padding: 36px 16px; box-sizing: border-box;
                font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
            }
            .ag-modal-box {
                width: 100%; max-width: 760px; max-height: 85vh;
                background: #fff; border-radius: 16px; overflow: hidden;
                display: flex; flex-direction: column;
                box-shadow: 0 24px 60px rgba(2, 6, 23, 0.45);
            }
            .ag-search-input-wrap {
                display: flex; align-items: center; gap: 10px;
                padding: 14px 18px; border-bottom: 1.5px solid #e2e8f0; background: #fff;
            }
            .ag-search-input-wrap input {
                flex: 1; border: none; outline: none; font-size: 1rem; color: #0f172a;
            }
            .ag-search-results {
                padding: 14px 18px 22px; overflow-y: auto; flex: 1; background: #f8fafc;
            }
            .ag-result-item {
                width: 100%; text-align: left; background: #fff; border: 1px solid #cbd5e1;
                border-radius: 10px; padding: 11px 14px; margin-bottom: 8px;
                cursor: pointer; display: flex; flex-direction: column; gap: 3px;
                transition: border-color 0.14s ease, transform 0.14s ease;
            }
            .ag-result-item:hover { border-color: #2563eb; transform: translateY(-1px); background: #eff6ff; }

            /* Pílula flutuante ao selecionar texto */
            .ag-sel-pill {
                position: fixed; z-index: 100030;
                background: #0f172a; color: #f8fafc; border: 1.5px solid #38bdf8;
                padding: 7px 13px; border-radius: 999px; font-size: 0.82rem; font-weight: 700;
                cursor: pointer; box-shadow: 0 10px 26px rgba(2, 6, 23, 0.35);
                display: inline-flex; align-items: center; gap: 6px;
            }
            .ag-sel-pill:hover { background: #1d4ed8; border-color: #93c5fd; }

            /* Flashcard focado */
            .ag-fc-card {
                background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%);
                color: #f8fafc; border-radius: 14px; padding: 26px 24px;
                min-height: 210px; display: flex; flex-direction: column; justify-content: center;
                cursor: pointer; box-shadow: 0 12px 30px rgba(15, 23, 42, 0.25);
            }
            .ag-fc-card.flipped {
                background: linear-gradient(135deg, #064e3b 0%, #0f766e 100%);
            }
        `;
        document.head.appendChild(st);
    }

    // Índice compilado de termos e aliases (recompila automaticamente se o glossário crescer/carregar depois)
    let _compiledGlossary = null;
    function getGlossaryIndex() {
        const list = window.AGILE_GLOSSARY || [];
        if (_compiledGlossary && _compiledGlossary.list.length === list.length && list.length > 0) return _compiledGlossary;
        const byId = {};
        const matchEntries = [];
        list.forEach(item => {
            byId[item.id] = item;
            const forms = [item.term].concat(item.aliases || []);
            forms.forEach(f => {
                if (!f || f.trim().length < 2) return;
                matchEntries.push({ text: f.trim(), normText: norm(f.trim()), id: item.id, len: f.trim().length });
            });
        });
        matchEntries.sort((a, b) => b.len - a.len);
        const pattern = matchEntries.map(m => escRegex(m.text)).join('|');
        const regex = pattern ? new RegExp(pattern, 'gi') : null;
        const formToId = new Map();
        matchEntries.forEach(m => { if (!formToId.has(m.normText)) formToId.set(m.normText, m.id); });
        _compiledGlossary = { list, byId, regex, formToId };
        return _compiledGlossary;
    }

    function isWordChar(ch) {
        return ch ? /[A-Za-z0-9À-ÖØ-öø-ÿ_]/.test(ch) : false;
    }

    // Auto-Destaque Seguro de Termos Complicados no DOM (1ª ocorrência por termo no container)
    window.decorateAgileTerms = function (rootEl) {
        injectEngineStyles();
        if (!rootEl) return [];
        const idx = getGlossaryIndex();
        if (!idx.regex) return [];

        const SKIP_TAGS = new Set(['CODE', 'PRE', 'A', 'BUTTON', 'H1', 'H2', 'H3', 'H4', 'SVG', 'SCRIPT', 'STYLE', 'INPUT', 'TEXTAREA', 'SELECT', 'OPTION']);
        const seenIds = new Set();
        const walker = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT, {
            acceptNode(node) {
                if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
                let p = node.parentElement;
                while (p && p !== rootEl) {
                    if (SKIP_TAGS.has(p.tagName) || p.classList.contains('ag-term') || p.classList.contains('mxs-card') || p.classList.contains('ag-study-bar')) {
                        return NodeFilter.FILTER_REJECT;
                    }
                    p = p.parentElement;
                }
                return NodeFilter.FILTER_ACCEPT;
            }
        });

        const textNodes = [];
        let n;
        while ((n = walker.nextNode())) textNodes.push(n);

        textNodes.forEach(node => {
            const text = node.nodeValue;
            idx.regex.lastIndex = 0;
            let match;
            const parts = [];
            let lastPos = 0;
            let changed = false;

            while ((match = idx.regex.exec(text)) !== null) {
                const start = match.index;
                const end = start + match[0].length;
                const prevCh = start > 0 ? text[start - 1] : '';
                const nextCh = end < text.length ? text[end] : '';
                if (isWordChar(prevCh) || isWordChar(nextCh)) continue;

                const termId = idx.formToId.get(norm(match[0]));
                if (!termId || seenIds.has(termId)) continue;
                seenIds.add(termId);
                changed = true;

                if (start > lastPos) parts.push(document.createTextNode(text.slice(lastPos, start)));
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'ag-term';
                btn.setAttribute('data-term-id', termId);
                btn.setAttribute('title', `Clique para entender, fixar e executar: ${idx.byId[termId].term}`);
                btn.textContent = match[0];
                btn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    window.openAgileTermDrawer(termId);
                });
                parts.push(btn);
                lastPos = end;
            }

            if (changed) {
                if (lastPos < text.length) parts.push(document.createTextNode(text.slice(lastPos)));
                const frag = document.createDocumentFragment();
                parts.forEach(p => frag.appendChild(p));
                node.parentNode.replaceChild(frag, node);
            }
        });

        return Array.from(seenIds).map(id => idx.byId[id]).filter(Boolean);
    };

    // Drawer Lateral: Entenda -> Fixe -> Execute Passo a Passo
    function onDrawerEsc(e) {
        if (e.key === 'Escape') window.closeAgileTermDrawer();
    }
    window.closeAgileTermDrawer = function () {
        const el = document.getElementById('ag-term-drawer-backdrop');
        if (el) el.remove();
        document.removeEventListener('keydown', onDrawerEsc);
    };

    window.openAgileTermDrawer = function (termId) {
        injectEngineStyles();
        const idx = getGlossaryIndex();
        const item = idx.byId[termId];
        if (!item) return;

        window.closeAgileTermDrawer();
        const prog = loadProgress();
        const doneMap = (prog.termSteps && prog.termSteps[termId]) || {};

        const backdrop = document.createElement('div');
        backdrop.id = 'ag-term-drawer-backdrop';
        backdrop.className = 'ag-drawer-backdrop';

        const renderStepsHtml = () => {
            const total = (item.steps || []).length;
            const doneCount = (item.steps || []).filter((_, i) => doneMap[i]).length;
            return `
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                    <h4 style="margin:0;">🛠️ Passo a Passo de Execução</h4>
                    <span id="ag-term-step-count" style="font-size:0.78rem; font-weight:800; color:#059669;">${doneCount}/${total} aplicados</span>
                </div>
                ${(item.steps || []).map((st, i) => `
                    <label class="ag-check-row ${doneMap[i] ? 'checked' : ''}" data-step-idx="${i}">
                        <input type="checkbox" ${doneMap[i] ? 'checked' : ''} />
                        <div><strong>Passo ${i + 1}:</strong> ${escHtml(st)}</div>
                    </label>
                `).join('')}
            `;
        };

        const labObj = item.labId && window.AGILE_LABS_CATALOG && window.AGILE_LABS_CATALOG.find(l => l.id === item.labId);
        const feynman = window.getFeynmanForTerm ? window.getFeynmanForTerm(item) : null;

        backdrop.innerHTML = `
            <div class="ag-drawer" role="dialog" aria-modal="true">
                <div class="ag-drawer-head">
                    <div>
                        <span style="display:inline-block; background:rgba(96,165,250,0.22); color:#bfdbfe; border:1px solid rgba(147,197,253,0.4); font-size:0.72rem; font-weight:800; padding:2px 9px; border-radius:999px; margin-bottom:6px;">${escHtml(item.category)}</span>
                        <h3 style="margin:0; font-size:1.3rem; font-weight:900; color:#fff;">💡 ${escHtml(item.term)}</h3>
                        ${item.aliases && item.aliases.length ? `<div style="font-size:0.78rem; color:#cbd5e1; margin-top:3px;">Também chamado de: ${escHtml(item.aliases.join(' · '))}</div>` : ''}
                    </div>
                    <button type="button" onclick="closeAgileTermDrawer()" style="background:rgba(255,255,255,0.16); color:#fff; border:1px solid rgba(255,255,255,0.28); border-radius:8px; padding:6px 11px; font-weight:800; cursor:pointer;">✖</button>
                </div>
                <div class="ag-drawer-body">
                    <div class="ag-drawer-block" style="border-left:4px solid #2563eb;">
                        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px; margin-bottom:8px;">
                            <h4 style="margin:0;">1. Entenda — Técnica de Feynman</h4>
                        </div>
                        ${feynman ? `
                        <div style="display:flex; gap:5px; flex-wrap:wrap; margin-bottom:10px;" id="ag-feynman-tabs">
                            <button type="button" class="ag-step-dot active" data-flvl="simple">⚡ 1 Frase</button>
                            <button type="button" class="ag-step-dot" data-flvl="child">👶 5 anos</button>
                            <button type="button" class="ag-step-dot" data-flvl="teen">🧑 Jovem</button>
                            <button type="button" class="ag-step-dot" data-flvl="college">🎓 Prático</button>
                            <button type="button" class="ag-step-dot" data-flvl="expert">⭐ Sênior</button>
                        </div>` : ''}
                        <p id="ag-feynman-text" style="margin:0; font-size:0.95rem; color:#0f172a; line-height:1.58; font-weight:500;">${escHtml(item.simple)}</p>
                    </div>
                    <div class="ag-drawer-block" style="border-left:4px solid #7c3aed; background:#faf5ff;">
                        <h4 style="color:#6d28d9;">2. 🧠 Para Fixar na Memória (Analogia &amp; Macete)</h4>
                        <p style="margin:0; font-size:0.92rem; color:#3b0764; line-height:1.55;">${escHtml(item.fixation)}</p>
                    </div>
                    <div class="ag-drawer-block" style="border-left:4px solid #10b981;" id="ag-drawer-steps-box">
                        ${renderStepsHtml()}
                    </div>
                    ${labObj ? `
                    <div class="ag-drawer-block" style="background:linear-gradient(135deg,#0f172a,#1e3a8a); color:#f8fafc; border:none;">
                        <div style="font-size:0.76rem; font-weight:800; color:#93c5fd; text-transform:uppercase; margin-bottom:4px;">🎛️ Aprender Fazendo</div>
                        <div style="font-weight:800; font-size:0.98rem; margin-bottom:6px;">${labObj.icon} ${escHtml(labObj.title)}</div>
                        <div style="font-size:0.84rem; color:#cbd5e1; margin-bottom:12px;">${escHtml(labObj.desc)}</div>
                        <button type="button" id="ag-drawer-open-lab" style="background:#38bdf8; color:#0f172a; border:none; padding:9px 15px; border-radius:8px; font-weight:800; font-size:0.84rem; cursor:pointer;">🚀 Abrir Mini-Lab Interativo</button>
                    </div>` : ''}
                    <div class="ag-drawer-block" style="border-left:4px solid #ef4444; background:#fef2f2;">
                        <h4 style="color:#b91c1c;">⚠️ Erro Clássico (O Que Evitar)</h4>
                        <p style="margin:0; font-size:0.89rem; color:#7f1d1d; line-height:1.5;">${escHtml(item.pitfall)}</p>
                    </div>
                    <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:12px;">
                        <button type="button" onclick="closeAgileTermDrawer(); openAgileTermSearch('');" style="flex:1; background:#0f172a; color:#fff; border:none; padding:10px 14px; border-radius:9px; font-weight:700; font-size:0.84rem; cursor:pointer;">📖 Explorar Todos os ${(idx.list || []).length} Termos</button>
                        <button type="button" onclick="closeAgileTermDrawer()" style="background:#e2e8f0; color:#0f172a; border:none; padding:10px 14px; border-radius:9px; font-weight:700; font-size:0.84rem; cursor:pointer;">Fechar</button>
                    </div>
                </div>
            </div>
        `;

        backdrop.addEventListener('click', (e) => { if (e.target === backdrop) window.closeAgileTermDrawer(); });
        document.body.appendChild(backdrop);
        document.addEventListener('keydown', onDrawerEsc);

        const stepsBox = backdrop.querySelector('#ag-drawer-steps-box');
        stepsBox.querySelectorAll('.ag-check-row').forEach(row => {
            const cb = row.querySelector('input');
            const sIdx = Number(row.getAttribute('data-step-idx'));
            cb.addEventListener('change', () => {
                doneMap[sIdx] = cb.checked;
                row.classList.toggle('checked', cb.checked);
                const p = loadProgress();
                p.termSteps = p.termSteps || {};
                p.termSteps[termId] = doneMap;
                saveProgress(p);
                const doneCount = (item.steps || []).filter((_, i) => doneMap[i]).length;
                const badge = stepsBox.querySelector('#ag-term-step-count');
                if (badge) badge.textContent = `${doneCount}/${item.steps.length} aplicados`;
            });
        });

        const labBtn = backdrop.querySelector('#ag-drawer-open-lab');
        if (labBtn && labObj) {
            labBtn.addEventListener('click', () => {
                window.closeAgileTermDrawer();
                if (window.openAgileLab) window.openAgileLab(labObj.id);
            });
        }

        if (feynman) {
            const fText = backdrop.querySelector('#ag-feynman-text');
            backdrop.querySelectorAll('#ag-feynman-tabs button').forEach(btn => {
                btn.addEventListener('click', () => {
                    backdrop.querySelectorAll('#ag-feynman-tabs button').forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    const lvl = btn.getAttribute('data-flvl');
                    fText.textContent = lvl === 'simple' ? item.simple : (feynman[lvl] || item.simple);
                });
            });
        }
    };

    // Modal Busca Rápida de Termos Complicados, Mini-Labs & Tópicos do Scrum (Ctrl+K)
    function onSearchEsc(e) {
        if (e.key === 'Escape') window.closeAgileTermSearch();
    }
    window.closeAgileTermSearch = function () {
        const el = document.getElementById('ag-search-modal');
        if (el) el.remove();
        document.removeEventListener('keydown', onSearchEsc);
    };

    window.openAgileTermSearch = function (initialQuery) {
        injectEngineStyles();
        window.closeAgileTermSearch();
        const idx = getGlossaryIndex();
        const cats = Array.from(new Set(idx.list.map(i => i.category)));
        let activeCat = 'ALL';

        const modal = document.createElement('div');
        modal.id = 'ag-search-modal';
        modal.className = 'ag-modal-backdrop';
        modal.innerHTML = `
            <div class="ag-modal-box" role="dialog" aria-modal="true">
                <div class="ag-search-input-wrap">
                    <span style="font-size:1.25rem;">🔍</span>
                    <input id="ag-search-input" type="text" placeholder="Digite qualquer termo complicado (ex: Empirismo, DoD, WIP, Zombie Scrum, WSJF, Cynefin)..." value="${escHtml(initialQuery || '')}" />
                    <button type="button" onclick="closeAgileTermSearch()" style="background:#f1f5f9; border:1px solid #cbd5e1; color:#334155; padding:5px 10px; border-radius:7px; font-weight:700; cursor:pointer;">ESC</button>
                </div>
                <div style="display:flex; gap:6px; flex-wrap:wrap; padding:10px 18px; background:#fff; border-bottom:1px solid #e2e8f0;" id="ag-search-cats">
                    <button type="button" class="ag-step-dot active" data-cat="ALL">Todos (${idx.list.length})</button>
                    ${cats.map(c => `<button type="button" class="ag-step-dot" data-cat="${escHtml(c)}">${escHtml(c)}</button>`).join('')}
                </div>
                <div class="ag-search-results" id="ag-search-results"></div>
            </div>
        `;
        modal.addEventListener('click', (e) => { if (e.target === modal) window.closeAgileTermSearch(); });
        document.body.appendChild(modal);
        document.addEventListener('keydown', onSearchEsc);

        const input = modal.querySelector('#ag-search-input');
        const resultsEl = modal.querySelector('#ag-search-results');

        const render = () => {
            const q = norm(input.value);
            const terms = idx.list.filter(item => {
                if (activeCat !== 'ALL' && item.category !== activeCat) return false;
                if (!q) return true;
                const hay = norm([item.term, (item.aliases || []).join(' '), item.category, item.simple, item.fixation].join(' '));
                return hay.includes(q);
            });

            const labs = (window.AGILE_LABS_CATALOG || []).filter(l => {
                if (activeCat !== 'ALL') return false;
                if (!q) return true;
                return norm(l.title + ' ' + l.desc + ' ' + l.category).includes(q);
            });

            // Tópicos de TODO o portal via PORTAL_TOPICS_REGISTRY (priorizando módulos de Agilidade!)
            const portalTopics = [];
            if (activeCat === 'ALL') {
                const reg = window.PORTAL_TOPICS_REGISTRY || [];
                if (reg.length) {
                    reg.forEach(t => {
                        const hay = norm([t.title, t.description, t.sectionTitle, t.category, (t.triggers || []).join(' ')].join(' '));
                        if (!q || hay.includes(q)) {
                            portalTopics.push(t);
                        }
                    });
                    // Prioriza Agilidade e match no título
                    portalTopics.sort((a, b) => {
                        const aTitle = q && norm(a.title).includes(q) ? 2 : 0;
                        const bTitle = q && norm(b.title).includes(q) ? 2 : 0;
                        const aAg = a.isAgility ? 1 : 0;
                        const bAg = b.isAgility ? 1 : 0;
                        return (bTitle + bAg) - (aTitle + aAg);
                    });
                } else if (window.PORTAL_VIEW_CONTROLLERS) {
                    Object.keys(window.PORTAL_VIEW_CONTROLLERS).forEach(vId => {
                        const ctrl = window.PORTAL_VIEW_CONTROLLERS[vId];
                        if (!ctrl || !ctrl.config || !ctrl.config.data) return;
                        const vTitle = ctrl.config.itemType || ctrl.config.title || vId;
                        const vIcon = ctrl.config.icon || '📘';
                        const d = ctrl.config.data;
                        const catsObj = Array.isArray(d) ? { Geral: d } : d;
                        Object.keys(catsObj).forEach(cat => {
                            (catsObj[cat] || []).forEach(t => {
                                if (!q || norm((t.title || '') + ' ' + (t.description || '') + ' ' + vTitle).includes(q)) {
                                    portalTopics.push({ ...t, itemId: t.id, cat, sectionId: vId, sectionTitle: vTitle, sectionIcon: vIcon });
                                }
                            });
                        });
                    });
                }
            }

            let html = '';
            if (terms.length) {
                html += `<div style="font-size:0.75rem; font-weight:800; color:#64748b; text-transform:uppercase; margin:4px 0 8px;">💡 Termos Complicados — Entenda (Feynman) · Fixe · Execute (${terms.length})</div>`;
                terms.slice(0, 14).forEach(t => {
                    html += `
                        <button type="button" class="ag-result-item" data-open-term="${t.id}">
                            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong style="color:#0f172a; font-size:0.95rem;">💡 ${escHtml(t.term)}</strong>
                                <span style="font-size:0.72rem; font-weight:800; color:#2563eb; background:#dbeafe; padding:2px 8px; border-radius:999px;">${escHtml(t.category)}</span>
                            </div>
                            <div style="font-size:0.84rem; color:#475569;">${escHtml(t.simple)}</div>
                        </button>
                    `;
                });
            }

            if (labs.length) {
                html += `<div style="font-size:0.75rem; font-weight:800; color:#64748b; text-transform:uppercase; margin:14px 0 8px;">🎛️ Mini-Laboratórios Interativos (${labs.length})</div>`;
                labs.forEach(l => {
                    html += `
                        <button type="button" class="ag-result-item" data-open-lab="${l.id}" style="border-left:4px solid #0d9488;">
                            <strong style="color:#0f172a; font-size:0.94rem;">${l.icon} ${escHtml(l.title)}</strong>
                            <div style="font-size:0.83rem; color:#475569;">${escHtml(l.desc)}</div>
                        </button>
                    `;
                });
            }

            if (q && portalTopics.length) {
                html += `<div style="font-size:0.75rem; font-weight:800; color:#64748b; text-transform:uppercase; margin:14px 0 8px;">📚 Tópicos &amp; Dinâmicas do Portal (${portalTopics.length})</div>`;
                portalTopics.slice(0, 12).forEach(t => {
                    html += `
                        <button type="button" class="ag-result-item" data-open-view="${t.sectionId}" data-open-item="${t.itemId || ''}" style="border-left:4px solid ${t.isAgility ? '#2563eb' : '#64748b'};">
                            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                                <strong style="color:#0f172a; font-size:0.92rem;">${escHtml(t.title)}</strong>
                                <span style="font-size:0.72rem; font-weight:800; color:#0f172a; background:#e2e8f0; padding:2px 8px; border-radius:999px; white-space:nowrap;">${t.sectionIcon || '📘'} ${escHtml(t.sectionTitle || t.sectionId)}</span>
                            </div>
                            <div style="font-size:0.82rem; color:#475569;">${escHtml((t.description || t.category || '').slice(0, 150))}</div>
                        </button>
                    `;
                });
            }

            if (!html) {
                html = `<div style="text-align:center; padding:34px; color:#64748b;">Nenhum resultado para "<strong>${escHtml(input.value)}</strong>". Tente <em>STATIK, Lei de Little, WIP, WSJF, OKR, DORA, Lean Inception, Empirismo, CNV</em> ou limpe o filtro.</div>`;
            }

            resultsEl.innerHTML = html;
            resultsEl.querySelectorAll('[data-open-term]').forEach(b => {
                b.addEventListener('click', () => {
                    const id = b.getAttribute('data-open-term');
                    window.closeAgileTermSearch();
                    window.openAgileTermDrawer(id);
                });
            });
            resultsEl.querySelectorAll('[data-open-lab]').forEach(b => {
                b.addEventListener('click', () => {
                    const id = b.getAttribute('data-open-lab');
                    window.closeAgileTermSearch();
                    if (window.openAgileLab) window.openAgileLab(id);
                });
            });
            resultsEl.querySelectorAll('[data-open-view]').forEach(b => {
                b.addEventListener('click', () => {
                    const vId = b.getAttribute('data-open-view');
                    const itemId = b.getAttribute('data-open-item');
                    window.closeAgileTermSearch();
                    if (window.navigateToPortalTopic) {
                        window.navigateToPortalTopic(vId, itemId);
                    } else {
                        const navLink = document.querySelector(`.nav-item[data-target="${vId}"]`);
                        if (navLink) navLink.click();
                        const ctrl = window.PORTAL_VIEW_CONTROLLERS && window.PORTAL_VIEW_CONTROLLERS[vId];
                        if (ctrl && ctrl.openItemById && itemId) ctrl.openItemById(itemId);
                    }
                });
            });
        };

        modal.querySelectorAll('#ag-search-cats button').forEach(btn => {
            btn.addEventListener('click', () => {
                modal.querySelectorAll('#ag-search-cats button').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                activeCat = btn.getAttribute('data-cat');
                render();
            });
        });

        input.addEventListener('input', render);
        render();
        setTimeout(() => { input.focus(); input.select(); }, 30);
    };

    // Modal Focado de Flashcards de Fixação (unifica termos da página + flashcards oficiais do Scrum)
    function openFocusedFlashcardsModal(topicTitle, pageTerms, scrumFlashcards) {
        injectEngineStyles();
        const existing = document.getElementById('ag-fc-modal');
        if (existing) existing.remove();

        const cards = [];
        (pageTerms || []).slice(0, 6).forEach(t => {
            cards.push({
                tag: `💡 TERMO DESTA PÁGINA · ${t.category}`,
                q: `O que é "${t.term}" e como você executa na prática?`,
                a: t.simple,
                tip: `🧠 Fixação: ${t.fixation}`,
                step: t.steps && t.steps[0] ? `🛠️ 1º Passo: ${t.steps[0]}` : ''
            });
        });
        (scrumFlashcards || []).forEach(fc => {
            cards.push({
                tag: '🔵 SCRUM GUIDE 2020 · REVISÃO ATIVA',
                q: fc.q,
                a: fc.a,
                tip: fc.tip ? `🧠 Dica: ${fc.tip}` : '',
                step: ''
            });
        });
        if (!cards.length) return;

        let idx = 0;
        let flipped = false;
        const mastered = new Set();

        const modal = document.createElement('div');
        modal.id = 'ag-fc-modal';
        modal.className = 'ag-modal-backdrop';
        const closeFc = () => { modal.remove(); document.removeEventListener('keydown', onFcKey); };
        const onFcKey = (e) => {
            if (e.key === 'Escape') closeFc();
            else if (e.key === 'ArrowRight') { idx = (idx + 1) % cards.length; flipped = false; renderFc(); }
            else if (e.key === 'ArrowLeft') { idx = (idx - 1 + cards.length) % cards.length; flipped = false; renderFc(); }
            else if (e.key === ' ') { e.preventDefault(); flipped = !flipped; renderFc(); }
        };
        document.addEventListener('keydown', onFcKey);
        modal.addEventListener('click', (e) => { if (e.target === modal) closeFc(); });
        document.body.appendChild(modal);

        function renderFc() {
            const c = cards[idx];
            const isMastered = mastered.has(idx);
            modal.innerHTML = `
                <div class="ag-modal-box" style="max-width:680px;">
                    <div style="background:#0f172a; color:#f8fafc; padding:15px 20px; display:flex; align-items:center; justify-content:space-between; gap:10px;">
                        <div>
                            <div style="font-weight:800; font-size:1rem;">🧠 Revisão Ativa &amp; Fixação — ${escHtml(topicTitle)}</div>
                            <div style="font-size:0.78rem; color:#94a3b8;">Cartão ${idx + 1} de ${cards.length} · Dominados: ${mastered.size}/${cards.length}</div>
                        </div>
                        <button type="button" id="ag-fc-close" style="background:#ef4444; color:#fff; border:none; padding:6px 12px; border-radius:7px; font-weight:700; cursor:pointer;">✖ Fechar</button>
                    </div>
                    <div style="padding:20px 22px; background:#f8fafc;">
                        <div class="ag-fc-card ${flipped ? 'flipped' : ''}" id="ag-fc-surface">
                            <div style="font-size:0.72rem; font-weight:800; letter-spacing:0.5px; color:${flipped ? '#a7f3d0' : '#93c5fd'}; margin-bottom:10px;">${escHtml(c.tag)}</div>
                            ${!flipped ? `
                                <div style="font-size:1.18rem; font-weight:800; line-height:1.45;">${escHtml(c.q)}</div>
                                <div style="margin-top:18px; font-size:0.82rem; color:#cbd5e1;">👆 Clique no cartão (ou aperte Espaço) para revelar a resposta</div>
                            ` : `
                                <div style="font-size:1.05rem; font-weight:700; line-height:1.5; margin-bottom:12px;">${escHtml(c.a)}</div>
                                ${c.tip ? `<div style="font-size:0.86rem; color:#d1fae5; background:rgba(0,0,0,0.2); padding:9px 12px; border-radius:8px; margin-bottom:8px;">${escHtml(c.tip)}</div>` : ''}
                                ${c.step ? `<div style="font-size:0.86rem; color:#ecfdf5; background:rgba(0,0,0,0.2); padding:9px 12px; border-radius:8px;">${escHtml(c.step)}</div>` : ''}
                            `}
                        </div>
                        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-top:16px;">
                            <button type="button" id="ag-fc-prev" class="ag-tool-chip">◀ Anterior</button>
                            <button type="button" id="ag-fc-master" style="background:${isMastered ? '#10b981' : '#2563eb'}; color:#fff; border:none; padding:8px 15px; border-radius:8px; font-weight:700; font-size:0.84rem; cursor:pointer;">${isMastered ? '✅ Dominado!' : '🎯 Marcar como Dominado'}</button>
                            <button type="button" id="ag-fc-next" class="ag-tool-chip">Próximo ▶</button>
                        </div>
                    </div>
                </div>
            `;
            modal.querySelector('#ag-fc-close').addEventListener('click', closeFc);
            modal.querySelector('#ag-fc-surface').addEventListener('click', () => { flipped = !flipped; renderFc(); });
            modal.querySelector('#ag-fc-prev').addEventListener('click', () => { idx = (idx - 1 + cards.length) % cards.length; flipped = false; renderFc(); });
            modal.querySelector('#ag-fc-next').addEventListener('click', () => { idx = (idx + 1) % cards.length; flipped = false; renderFc(); });
            modal.querySelector('#ag-fc-master').addEventListener('click', () => {
                if (mastered.has(idx)) mastered.delete(idx); else mastered.add(idx);
                renderFc();
            });
        }
        renderFc();
    }

    // Converte listas "- [ ] ..." em Checklists Interativos com Placar de Diagnóstico ao vivo
    function upgradeMarkdownChecklists(docBody, topicId) {
        const lis = Array.from(docBody.querySelectorAll('li')).filter(li => /^\s*\[[ xX]?\]\s*/.test(li.textContent || ''));
        if (lis.length < 2) return;

        const prog = loadProgress();
        const saved = (prog.audit && prog.audit[topicId]) || {};
        const wrapper = document.createElement('div');
        wrapper.className = 'ag-audit-box';
        wrapper.style.marginTop = '12px';

        const header = document.createElement('div');
        header.style.cssText = 'background:#0f172a; color:#f8fafc; padding:12px 16px; border-radius:10px; margin-bottom:12px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;';
        wrapper.appendChild(header);

        const updateHeader = () => {
            const checked = lis.filter((_, i) => saved[i]).length;
            const pct = Math.round((checked / lis.length) * 100);
            const label = pct >= 80 ? '🚀 Scrum Real & Saudável' : (pct >= 50 ? '⚠️ Atenção: Ajustes Necessários' : '🧟 Alerta de Teatro / Zombie Scrum');
            const color = pct >= 80 ? '#34d399' : (pct >= 50 ? '#fbbf24' : '#f87171');
            header.innerHTML = `<span style="font-weight:800; color:${color};">${label}</span><strong style="font-size:0.95rem;">${checked} / ${lis.length} (${pct}%)</strong>`;
        };

        lis.forEach((li, i) => {
            const row = document.createElement('label');
            row.className = 'ag-check-row' + (saved[i] ? ' checked' : '');
            const cleanHtml = li.innerHTML.replace(/^\s*\[[ xX]?\]\s*/, '');
            row.innerHTML = `<input type="checkbox" ${saved[i] ? 'checked' : ''} /><div>${cleanHtml}</div>`;
            row.querySelector('input').addEventListener('change', (e) => {
                saved[i] = e.target.checked;
                row.classList.toggle('checked', e.target.checked);
                const p = loadProgress();
                p.audit = p.audit || {};
                p.audit[topicId] = saved;
                saveProgress(p);
                updateHeader();
            });
            wrapper.appendChild(row);
        });

        lis[0].parentNode.insertBefore(wrapper, lis[0]);
        lis.forEach(li => li.remove());
        updateHeader();
    }

    // Divide o conteúdo da página em blocos lógicos (suporta Markdown direto e seções .aggregated-part / .st do Guia Kanban/KB)
    function extractLogicalSteps(docBody) {
        // Se o conteúdo veio encapsulado em .aggregated-part (ex.: Guia Kanban / Base de Conhecimento),
        // desempacota mantendo ordem e event handlers originais para dividir pelos subtítulos .st / h2 / h3!
        Array.from(docBody.children).forEach(ch => {
            if (ch.classList && ch.classList.contains('aggregated-part')) {
                const frag = document.createDocumentFragment();
                Array.from(ch.childNodes).forEach(sub => frag.appendChild(sub));
                ch.parentNode.replaceChild(frag, ch);
            }
        });

        const allNodes = Array.from(docBody.childNodes).filter(nd => {
            if (nd.nodeType === 3) return nd.nodeValue && nd.nodeValue.trim().length > 0;
            if (nd.nodeType === 1) return !nd.classList.contains('mxs-card') && !nd.classList.contains('ag-step-shell') && !nd.classList.contains('ag-step-nav');
            return false;
        });
        if (!allNodes.length) return [];

        const rawSteps = [];
        let current = { title: '🎯 Visão & Conceito Central', nodes: [] };

        allNodes.forEach(node => {
            const isEl = node.nodeType === 1;
            const tag = isEl ? node.tagName : '';
            const isSectionTitle = isEl && (tag === 'H2' || tag === 'H3' || node.classList.contains('st'));
            const isNewPartHeader = isEl && node.classList.contains('page-header') && current.nodes.length >= 2;

            if (isEl && node.classList.contains('ag-action-card')) {
                if (current.nodes.length) rawSteps.push(current);
                rawSteps.push({ title: '🛠️ Executar Passo a Passo', nodes: [node] });
                current = { title: '📌 Detalhes', nodes: [] };
            } else if (isSectionTitle) {
                if (current.nodes.length) rawSteps.push(current);
                current = { title: node.textContent.trim().slice(0, 48), nodes: [node] };
            } else if (isNewPartHeader) {
                if (current.nodes.length) rawSteps.push(current);
                const h2 = node.querySelector('h2');
                current = { title: (h2 ? h2.textContent : '📌 Parte 2').trim().slice(0, 48), nodes: [node] };
            } else if (tag === 'TABLE' && current.nodes.length >= 2) {
                rawSteps.push(current);
                current = { title: '📊 Quadro Comparativo', nodes: [node] };
            } else {
                current.nodes.push(node);
            }
        });
        if (current.nodes.length) rawSteps.push(current);

        // Embrulha cada passo em um <div class="ag-step-section"> autocontido preservando listeners
        return rawSteps.map(step => {
            const sec = document.createElement('div');
            sec.className = 'ag-step-section';
            const firstNode = step.nodes[0];
            if (firstNode && firstNode.parentNode === docBody) {
                docBody.insertBefore(sec, firstNode);
            } else {
                docBody.appendChild(sec);
            }
            step.nodes.forEach(nd => sec.appendChild(nd));
            return { title: step.title, nodes: [sec] };
        });
    }

    // Injeção da Faixa Rápida no Hero das páginas habilitadas (Scrum, Kanban, etc.)
    window.mountAgileHeroBar = function (heroEl, config) {
        if (!heroEl || !config || !window.AGILE_DYNAMIC_ENABLED_VIEWS.includes(config.containerId)) return;
        injectEngineStyles();
        if (heroEl.querySelector('.ag-hero-quickbar')) return;

        const count = (window.AGILE_GLOSSARY || []).length;
        const labCount = (window.AGILE_LABS_CATALOG || []).length;
        const vid = config.containerId;
        const isKanban = vid === 'kanban-view';
        const labByView = {
            'kanban-view': 'little-law',
            'scrumban-view': 'little-law',
            'scrum-view': 'scrum-health',
            'po-view': 'wsjf',
            'oraculo-specialist-view': 'wsjf',
            'metricas-view': 'wsjf',
            'discovery-view': 'story-checker',
            'estimativas-view': 'story-checker',
            'tfs-view': 'story-checker',
            'agil-view': 'cynefin-stacey',
            'elite-view': 'cynefin-stacey',
            'facilitador-dinamicas-view': 'dynamic-picker',
            'tecnicas-facilitacao-view': 'dynamic-picker',
            'oraculo-practitioner-view': 'dynamic-picker'
        };
        const examples = isKanban
            ? 'ex: STATIK, Lei de Little, WIP, Commitment Point, Monte Carlo'
            : (vid === 'po-view' || vid === 'discovery-view' || vid === 'oraculo-specialist-view')
                ? 'ex: Lean Inception, WSJF, OST, JTBD, Story Mapping, PBB, MVP'
                : (vid === 'facilitador-dinamicas-view' || vid === 'tecnicas-facilitacao-view' || vid === 'oraculo-practitioner-view')
                    ? 'ex: CNV, Delegation Poker, Health Check, TRIZ, Feedback Wrap, PDCA'
                    : 'ex: Empirismo, DoD, WIP, WSJF, DORA, OKR, Cynefin, STATIK';
        const defaultLab = labByView[vid] || 'scrum-health';

        const bar = document.createElement('div');
        bar.className = 'ag-hero-quickbar';
        bar.innerHTML = `
            <button type="button" class="ag-hero-search-btn" id="ag-hero-search-trigger">
                <span>🔍 <strong>Buscar termo complicado</strong> (${examples})...</span>
                <span class="ag-kbd">Ctrl+K</span>
            </button>
            <button type="button" class="ag-hero-action" id="ag-hero-glossary-btn">📖 Glossário Vivo (${count})</button>
            <button type="button" class="ag-hero-action secondary" id="ag-hero-labs-btn">🎛️ ${labCount} Mini-Labs Práticos</button>
            ${isKanban ? `<a href="demo_ensina_kanban.html" class="ag-hero-action" style="background:#4f46e5; text-decoration:none;">🚀 Imersão Kanban (9 Lentes)</a>` : ''}
        `;
        const tabsNav = heroEl.querySelector('.tool-tabs-nav');
        if (tabsNav) heroEl.insertBefore(bar, tabsNav);
        else heroEl.appendChild(bar);

        bar.querySelector('#ag-hero-search-trigger').addEventListener('click', () => window.openAgileTermSearch(''));
        bar.querySelector('#ag-hero-glossary-btn').addEventListener('click', () => window.openAgileTermSearch(''));
        bar.querySelector('#ag-hero-labs-btn').addEventListener('click', () => {
            if (window.openAgileLab) window.openAgileLab(defaultLab);
        });
    };

    // Monta a Experiência Dinâmica completa dentro de cada tópico habilitado (Scrum, Kanban, etc.)
    window.mountAgileDynamicExperience = function (contentArea, ctx) {
        if (!contentArea || !ctx || !ctx.config) return;
        if (!window.AGILE_DYNAMIC_ENABLED_VIEWS.includes(ctx.config.containerId)) return;
        injectEngineStyles();

        const skill = ctx.skill || {};
        const docBody = contentArea.querySelector('.tool-doc-content');
        if (!docBody || skill.videoUrl) return;

        // 1. Converte checklists markdown em checkboxes interativos reais
        upgradeMarkdownChecklists(docBody, skill.id || 'topic');

        // 2. Adiciona o bloco prático "Executar Passo a Passo no Time" específico do tópico
        const guidesMap = window.AGILE_ACTION_GUIDES || window.SCRUM_ACTION_GUIDES || {};
        const guide = guidesMap[skill.id];
        if (guide && !docBody.querySelector('.ag-action-card')) {
            const prog = loadProgress();
            const savedGuide = (prog.guides && prog.guides[skill.id]) || {};
            const card = document.createElement('div');
            card.className = 'ag-action-card';
            card.innerHTML = `
                <div style="font-size:0.96rem; font-weight:800; color:#065f46; margin-bottom:10px;">${escHtml(guide.title)}</div>
                ${guide.steps.map((s, i) => `
                    <label class="ag-check-row ${savedGuide[i] ? 'checked' : ''}" data-gidx="${i}">
                        <input type="checkbox" ${savedGuide[i] ? 'checked' : ''} />
                        <div><strong>Passo ${i + 1}:</strong> ${escHtml(s)}</div>
                    </label>
                `).join('')}
            `;
            card.querySelectorAll('.ag-check-row').forEach(row => {
                const i = Number(row.getAttribute('data-gidx'));
                row.querySelector('input').addEventListener('change', (e) => {
                    savedGuide[i] = e.target.checked;
                    row.classList.toggle('checked', e.target.checked);
                    const p = loadProgress();
                    p.guides = p.guides || {};
                    p.guides[skill.id] = savedGuide;
                    saveProgress(p);
                });
            });
            docBody.appendChild(card);
        }

        // 3. Auto-destaque de termos complicados direto no texto
        const detectedTerms = window.decorateAgileTerms(docBody);

        // 4. Escolhe o Mini-Lab contextual para qualquer um dos 14 módulos de Agilidade
        const cId = ctx.config.containerId;
        let labForTopic = 'scrum-health';
        if (cId === 'kanban-view' || cId === 'scrumban-view') {
            if (skill.id === 's-kanban-classes' || skill.id === 's-cos') labForTopic = 'cost-of-delay';
            else if (skill.id === 's-kanban-agendas' || skill.id === 's-kanban-escala' || skill.id === 's-vs') labForTopic = 'cynefin-stacey';
            else labForTopic = 'little-law';
        } else if (cId === 'po-view' || cId === 'oraculo-specialist-view' || cId === 'metricas-view') {
            labForTopic = 'wsjf';
        } else if (cId === 'facilitador-dinamicas-view' || cId === 'tecnicas-facilitacao-view' || cId === 'oraculo-practitioner-view') {
            labForTopic = 'dynamic-picker';
        } else if (cId === 'discovery-view' || cId === 'estimativas-view' || cId === 'tfs-view') {
            labForTopic = 'story-checker';
        } else if (cId === 'agil-view' || cId === 'elite-view') {
            labForTopic = 'cynefin-stacey';
        } else {
            labForTopic = (skill.id === 'scrum-quando-escolher')
                ? 'cynefin-stacey'
                : ((skill.id === 'scrum-artefatos-compromissos' || skill.id === 'scrum-papeis-2020') ? 'story-checker' : 'scrum-health');
        }

        // Flashcards do módulo (config.memorex ou MEMOREX_CATALOG[containerId])
        const moduleMemorex = (ctx.config.memorex && ctx.config.memorex.memorex && ctx.config.memorex.memorex.flashcards)
            || (window.MEMOREX_CATALOG && window.MEMOREX_CATALOG[ctx.config.containerId] && window.MEMOREX_CATALOG[ctx.config.containerId].memorex && window.MEMOREX_CATALOG[ctx.config.containerId].memorex.flashcards)
            || [];

        // 5. Extrai os passos lógicos preservando .mxs-card intacto
        // Em canvases visuais Miro (.mc-board), inicia em Visão Completa por padrão (mantendo toggle Passo a Passo disponível!)
        const isVisualCanvas = !!docBody.querySelector('.mc-board');
        const steps = extractLogicalSteps(docBody);
        const canStep = steps.length >= 2;
        let currentMode = (canStep && !isVisualCanvas) ? 'step' : 'full';
        let activeStep = 0;

        const prog = loadProgress();
        const doneSteps = (prog.doneSteps && prog.doneSteps[skill.id]) || {};

        const raioXData = (ctx.config.containerId === 'kanban-view' && window.getKanbanRaioXForTopic)
            ? window.getKanbanRaioXForTopic(skill.id)
            : null;

        // 6. Cria a Barra de Estudo Dinâmico acima de docBody
        const studyBar = document.createElement('div');
        studyBar.className = 'ag-study-bar';
        studyBar.innerHTML = `
            <div class="ag-study-row">
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    ${canStep ? `
                    <div class="ag-mode-group">
                        <button type="button" class="ag-mode-btn active" data-mode="step">👣 Passo a Passo (${steps.length})</button>
                        <button type="button" class="ag-mode-btn" data-mode="full">📄 Ver Completo</button>
                    </div>` : ''}
                    ${raioXData ? `<button type="button" class="ag-tool-chip" id="ag-btn-raiox" style="background:#eef2ff; border-color:#818cf8; color:#3730a3;">⚡ Raio-X (Porquê · Trade-offs · Caso)</button>` : ''}
                    <button type="button" class="ag-tool-chip" id="ag-btn-flashcards">🧠 Fixar (Flashcards)</button>
                    <button type="button" class="ag-tool-chip accent" id="ag-btn-lab">🎛️ Praticar no Lab</button>
                </div>
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <div class="ag-page-find">
                        <span>🔎</span>
                        <input type="text" id="ag-inpage-find" placeholder="Buscar nesta página..." />
                        <span id="ag-inpage-count" style="font-size:0.74rem; font-weight:800; color:#64748b;"></span>
                    </div>
                    <button type="button" class="ag-tool-chip" id="ag-btn-terms">💡 ${detectedTerms.length} Termos na pág.</button>
                </div>
            </div>
            <div style="font-size:0.79rem; color:#475569; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px;">
                <span>💡 <strong>Dica:</strong> clique em qualquer <span style="color:#1d4ed8; font-weight:700; border-bottom:2px dotted #3b82f6;">termo destacado</span> (agora com <strong>Feynman 4 níveis</strong>!) ou selecione qualquer palavra para explicar.</span>
                <span id="ag-infog-toggle-slot"></span>
            </div>
        `;
        docBody.parentNode.insertBefore(studyBar, docBody);

        // Painel Expansível Caminho 2: Raio-X (O Porquê 2x2 · Trade-offs · Falhas · Caso Prático)
        if (raioXData) {
            const rxWrap = document.createElement('div');
            rxWrap.id = 'ag-raiox-panel';
            rxWrap.style.cssText = 'display:none; max-width:980px; margin:0 auto 20px; background:#0f172a; color:#e2e8f0; border:1px solid #334155; border-radius:16px; overflow:hidden; box-shadow:0 14px 36px rgba(2,6,23,0.22);';
            rxWrap.innerHTML = `
                <div style="padding:14px 18px; background:linear-gradient(135deg,#1e1b4b,#0f172a); border-bottom:1px solid #334155; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
                    <div>
                        <span style="font-size:0.7rem; font-weight:900; letter-spacing:0.12em; text-transform:uppercase; color:#818cf8;">⚡ CAMINHO 2 · FUSÃO ENXUTA ENSINA-TUDO</span>
                        <div style="font-size:1.05rem; font-weight:800; color:#fff;">${escHtml(raioXData.title)}</div>
                    </div>
                    <button type="button" id="ag-rx-close" style="background:rgba(255,255,255,0.12); color:#fff; border:1px solid rgba(255,255,255,0.25); padding:5px 11px; border-radius:8px; font-weight:700; cursor:pointer; font-size:0.78rem;">🔼 Recolher</button>
                </div>
                <div style="display:flex; gap:6px; flex-wrap:wrap; padding:10px 18px; background:#020617; border-bottom:1px solid #1e293b;" id="ag-rx-tabs">
                    <button type="button" class="ag-step-dot active" data-rx="why">🎯 O Porquê (2×2)</button>
                    <button type="button" class="ag-step-dot" data-rx="tradeoffs">⚖️ Trade-offs</button>
                    <button type="button" class="ag-step-dot" data-rx="failures">💥 Casos de Falha</button>
                    <button type="button" class="ag-step-dot" data-rx="lab">▶️ Caso Prático (Passos)</button>
                </div>
                <div id="ag-rx-stage" style="padding:18px 20px;"></div>
            `;
            docBody.parentNode.insertBefore(rxWrap, docBody);

            const rxStage = rxWrap.querySelector('#ag-rx-stage');
            const renderRx = (tab) => {
                if (tab === 'why') {
                    const w = raioXData.why;
                    rxStage.innerHTML = `
                        <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(260px,1fr)); gap:12px;">
                            <div style="background:rgba(239,68,68,0.1); border:1px solid rgba(248,113,113,0.35); border-radius:12px; padding:14px;"><strong style="color:#f87171; font-size:0.82rem; display:block; margin-bottom:4px;">⚠️ O PROBLEMA ORIGINAL</strong><div style="font-size:0.88rem; color:#e2e8f0;">${escHtml(w.problem)}</div></div>
                            <div style="background:rgba(249,115,22,0.1); border:1px solid rgba(251,146,60,0.35); border-radius:12px; padding:14px;"><strong style="color:#fb923c; font-size:0.82rem; display:block; margin-bottom:4px;">🕰️ COMO ERA FEITO ANTES</strong><div style="font-size:0.88rem; color:#e2e8f0;">${escHtml(w.oldWay)}</div></div>
                            <div style="background:rgba(16,185,129,0.1); border:1px solid rgba(52,211,153,0.35); border-radius:12px; padding:14px;"><strong style="color:#34d399; font-size:0.82rem; display:block; margin-bottom:4px;">💡 A SOLUÇÃO KANBAN</strong><div style="font-size:0.88rem; color:#e2e8f0;">${escHtml(w.solution)}</div></div>
                            <div style="background:rgba(99,102,241,0.16); border:1px solid rgba(129,140,248,0.45); border-radius:12px; padding:14px;"><strong style="color:#a5b4fc; font-size:0.82rem; display:block; margin-bottom:4px;">🚀 VIRADA DE CHAVE (PARADIGM SHIFT)</strong><div style="font-size:0.88rem; color:#e2e8f0;">${escHtml(w.shift)}</div></div>
                        </div>
                    `;
                } else if (tab === 'tradeoffs') {
                    rxStage.innerHTML = `
                        <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(260px,1fr)); gap:12px;">
                            ${raioXData.tradeoffs.map(t => `
                                <div style="background:#1e293b; border:1px solid #334155; border-radius:12px; padding:14px;">
                                    <div style="font-weight:800; color:#f8fafc; margin-bottom:8px;">⚖️ ${escHtml(t.factor)}</div>
                                    <div style="background:rgba(16,185,129,0.12); border:1px solid rgba(52,211,153,0.3); border-radius:9px; padding:9px 11px; margin-bottom:8px; font-size:0.84rem; color:#d1fae5;"><strong>🟢 Vantagem:</strong> ${escHtml(t.pro)}</div>
                                    <div style="background:rgba(244,63,94,0.12); border:1px solid rgba(251,113,133,0.3); border-radius:9px; padding:9px 11px; font-size:0.84rem; color:#ffe4e6;"><strong>🔴 Desvantagem:</strong> ${escHtml(t.con)}</div>
                                </div>
                            `).join('')}
                        </div>
                    `;
                } else if (tab === 'failures') {
                    rxStage.innerHTML = raioXData.failures.map(f => `
                        <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:12px; background:#1e293b; border:1px solid #334155; border-radius:12px; padding:14px; margin-bottom:10px; font-size:0.85rem;">
                            <div><strong style="color:#f87171; display:block; font-size:0.74rem;">💥 CENÁRIO DE FALHA</strong>${escHtml(f.scenario)}</div>
                            <div><strong style="color:#fbbf24; display:block; font-size:0.74rem;">🔍 CAUSA RAIZ</strong>${escHtml(f.cause)}</div>
                            <div><strong style="color:#34d399; display:block; font-size:0.74rem;">🛡️ PREVENÇÃO</strong>${escHtml(f.fix)}</div>
                        </div>
                    `).join('');
                } else if (tab === 'lab') {
                    const l = raioXData.lab;
                    rxStage.innerHTML = `
                        <div style="font-weight:800; color:#e0e7ff; margin-bottom:10px;">▶️ Cenário Real: ${escHtml(l.scenario)}</div>
                        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
                            ${l.inputs.map(inp => `<span style="background:#020617; border:1px solid #334155; color:#93c5fd; font-family:monospace; font-size:0.79rem; font-weight:700; padding:5px 10px; border-radius:8px;">${escHtml(inp)}</span>`).join('')}
                        </div>
                        ${l.steps.map(st => `
                            <div style="display:grid; grid-template-columns:1.1fr 2fr 1.1fr; gap:10px; background:#1e293b; border:1px solid #334155; border-radius:10px; padding:10px 12px; margin-bottom:8px; font-size:0.84rem; align-items:center;">
                                <strong style="color:#34d399;">${escHtml(st.step)}</strong>
                                <span style="color:#cbd5e1;">${escHtml(st.action)}</span>
                                <span style="background:#020617; color:#7dd3fc; font-family:monospace; padding:5px 8px; border-radius:7px; font-size:0.78rem; font-weight:700;">${escHtml(st.result)}</span>
                            </div>
                        `).join('')}
                        <div style="margin-top:10px; display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:10px; font-size:0.85rem;">
                            <div style="background:rgba(16,185,129,0.14); border:1px solid rgba(52,211,153,0.4); border-radius:10px; padding:11px;"><strong style="color:#34d399;">✅ Resultado:</strong> ${escHtml(l.output)}</div>
                            <div style="background:rgba(59,130,246,0.14); border:1px solid rgba(96,165,250,0.4); border-radius:10px; padding:11px;"><strong style="color:#93c5fd;">📈 Impacto:</strong> ${escHtml(l.impact)}</div>
                        </div>
                    `;
                }
                if (window.decorateAgileTerms) window.decorateAgileTerms(rxStage);
            };

            rxWrap.querySelectorAll('#ag-rx-tabs button').forEach(b => {
                b.addEventListener('click', () => {
                    rxWrap.querySelectorAll('#ag-rx-tabs button').forEach(x => x.classList.remove('active'));
                    b.classList.add('active');
                    renderRx(b.getAttribute('data-rx'));
                });
            });
            const rxBtn = studyBar.querySelector('#ag-btn-raiox');
            const toggleRx = () => {
                const open = rxWrap.style.display === 'none';
                rxWrap.style.display = open ? 'block' : 'none';
                rxBtn.textContent = open ? '🔼 Ocultar Raio-X' : '⚡ Raio-X (Porquê · Trade-offs · Caso)';
                if (open && !rxStage.innerHTML) renderRx('why');
            };
            rxBtn.addEventListener('click', toggleRx);
            rxWrap.querySelector('#ag-rx-close').addEventListener('click', toggleRx);
        }

        // Coexistência limpa com .mxs-card (se existir): botão rápido para mostrar/recolher no modo passo a passo
        const mxsCard = docBody.querySelector('.mxs-card');
        let mxsManualShown = false;
        const mxsToggleSlot = studyBar.querySelector('#ag-infog-toggle-slot');
        if (mxsCard) {
            const btnMxs = document.createElement('button');
            btnMxs.type = 'button';
            btnMxs.className = 'ag-tool-chip';
            btnMxs.style.padding = '4px 9px';
            btnMxs.style.fontSize = '0.75rem';
            btnMxs.addEventListener('click', () => {
                mxsManualShown = !mxsManualShown;
                applyLayoutMode();
            });
            mxsToggleSlot.appendChild(btnMxs);
        }

        // Container visual do Modo Passo a Passo
        const stepHeaderBox = document.createElement('div');
        stepHeaderBox.className = 'ag-step-shell';
        stepHeaderBox.style.display = 'none';
        docBody.insertBefore(stepHeaderBox, mxsCard ? mxsCard.nextSibling : docBody.firstChild);

        const stepFooterBox = document.createElement('div');
        stepFooterBox.className = 'ag-step-nav';
        stepFooterBox.style.display = 'none';
        docBody.appendChild(stepFooterBox);

        function applyLayoutMode() {
            studyBar.querySelectorAll('.ag-mode-btn').forEach(b => {
                b.classList.toggle('active', b.getAttribute('data-mode') === currentMode);
            });

            if (mxsCard) {
                const btnMxs = mxsToggleSlot.querySelector('button');
                if (currentMode === 'step' && !mxsManualShown) {
                    mxsCard.style.display = 'none';
                    if (btnMxs) btnMxs.textContent = '🎨 Mostrar Infográfico SVG';
                } else {
                    mxsCard.style.display = '';
                    if (btnMxs) btnMxs.textContent = currentMode === 'step' ? '🔼 Ocultar Infográfico' : '🎨 Infográfico Visível';
                }
            }

            if (currentMode === 'full' || !canStep) {
                stepHeaderBox.style.display = 'none';
                stepFooterBox.style.display = 'none';
                steps.forEach(s => s.nodes.forEach(nd => { nd.style.display = ''; }));
                return;
            }

            // Modo Passo a Passo ativo
            steps.forEach((s, idx) => {
                const show = idx === activeStep;
                s.nodes.forEach(nd => { nd.style.display = show ? '' : 'none'; });
            });

            const doneCount = steps.filter((_, i) => doneSteps[i]).length;
            const pct = Math.round(((activeStep + 1) / steps.length) * 100);
            const isDone = !!doneSteps[activeStep];

            stepHeaderBox.style.display = 'block';
            stepHeaderBox.style.padding = '14px 18px';
            stepHeaderBox.style.marginBottom = '16px';
            stepHeaderBox.innerHTML = `
                <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px;">
                    <div style="font-size:0.86rem; font-weight:800; color:#1e3a8a;">👣 PASSO ${activeStep + 1} DE ${steps.length} — ${escHtml(steps[activeStep].title)}</div>
                    <span style="font-size:0.78rem; font-weight:800; color:#059669;">Progresso fixado: ${doneCount}/${steps.length}</span>
                </div>
                <div class="ag-step-progress-track"><div class="ag-step-progress-fill" style="width:${pct}%;"></div></div>
                <div class="ag-step-pills">
                    ${steps.map((s, i) => `
                        <button type="button" class="ag-step-dot ${i === activeStep ? 'active' : ''} ${doneSteps[i] ? 'done' : ''}" data-go-step="${i}">
                            ${doneSteps[i] ? '✅ ' : `${i + 1}. `}${escHtml(s.title)}
                        </button>
                    `).join('')}
                </div>
            `;
            stepHeaderBox.querySelectorAll('[data-go-step]').forEach(b => {
                b.addEventListener('click', () => {
                    activeStep = Number(b.getAttribute('data-go-step'));
                    applyLayoutMode();
                });
            });

            stepFooterBox.style.display = 'flex';
            stepFooterBox.innerHTML = `
                <button type="button" id="ag-step-prev" class="ag-tool-chip" ${activeStep === 0 ? 'disabled style="opacity:0.45; cursor:not-allowed;"' : ''}>◀ Passo Anterior</button>
                <button type="button" id="ag-step-done" style="background:${isDone ? '#10b981' : '#0f172a'}; color:#fff; border:none; padding:9px 16px; border-radius:9px; font-weight:700; font-size:0.84rem; cursor:pointer;">${isDone ? '✅ Passo Concluído!' : '☑️ Marcar como Entendido / Aplicado'}</button>
                <button type="button" id="ag-step-next" style="background:#2563eb; color:#fff; border:none; padding:9px 16px; border-radius:9px; font-weight:700; font-size:0.84rem; cursor:pointer;">${activeStep === steps.length - 1 ? '🧠 Revisar em Flashcards ▶' : 'Próximo Passo ▶'}</button>
            `;
            stepFooterBox.querySelector('#ag-step-prev').addEventListener('click', () => {
                if (activeStep > 0) { activeStep--; applyLayoutMode(); }
            });
            stepFooterBox.querySelector('#ag-step-done').addEventListener('click', () => {
                doneSteps[activeStep] = !doneSteps[activeStep];
                const p = loadProgress();
                p.doneSteps = p.doneSteps || {};
                p.doneSteps[skill.id] = doneSteps;
                saveProgress(p);
                applyLayoutMode();
            });
            stepFooterBox.querySelector('#ag-step-next').addEventListener('click', () => {
                if (activeStep < steps.length - 1) {
                    activeStep++;
                    applyLayoutMode();
                } else {
                    openFocusedFlashcardsModal(skill.title, detectedTerms, moduleMemorex);
                }
            });
        }

        // Eventos dos botões da Barra Dinâmica
        studyBar.querySelectorAll('.ag-mode-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                currentMode = btn.getAttribute('data-mode');
                applyLayoutMode();
            });
        });

        studyBar.querySelector('#ag-btn-flashcards').addEventListener('click', () => {
            openFocusedFlashcardsModal(skill.title, detectedTerms, moduleMemorex);
        });

        studyBar.querySelector('#ag-btn-lab').addEventListener('click', () => {
            if (window.openAgileLab) window.openAgileLab(labForTopic);
        });

        studyBar.querySelector('#ag-btn-terms').addEventListener('click', () => {
            if (detectedTerms.length === 1) window.openAgileTermDrawer(detectedTerms[0].id);
            else window.openAgileTermSearch('');
        });

        // Busca inline na página atual
        const findInput = studyBar.querySelector('#ag-inpage-find');
        const findCount = studyBar.querySelector('#ag-inpage-count');
        findInput.addEventListener('input', () => {
            // Limpa marcações anteriores
            docBody.querySelectorAll('mark.ag-find-mark').forEach(m => {
                m.replaceWith(document.createTextNode(m.textContent));
            });
            const q = findInput.value.trim();
            if (q.length < 2) { findCount.textContent = ''; return; }
            if (currentMode === 'step') {
                currentMode = 'full';
                applyLayoutMode();
            }
            const re = new RegExp(escRegex(q), 'gi');
            const walker = document.createTreeWalker(docBody, NodeFilter.SHOW_TEXT);
            const nodes = [];
            let nd;
            while ((nd = walker.nextNode())) {
                if (nd.parentElement && !nd.parentElement.closest('.mxs-card, .ag-step-shell, .ag-step-nav, script, style')) {
                    nodes.push(nd);
                }
            }
            let hits = 0;
            let firstMark = null;
            nodes.forEach(tn => {
                const txt = tn.nodeValue;
                if (!re.test(txt)) return;
                re.lastIndex = 0;
                const frag = document.createDocumentFragment();
                let last = 0, m;
                while ((m = re.exec(txt)) !== null) {
                    if (m.index > last) frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
                    const mk = document.createElement('mark');
                    mk.className = 'ag-find-mark';
                    mk.textContent = m[0];
                    if (!firstMark) firstMark = mk;
                    frag.appendChild(mk);
                    hits++;
                    last = m.index + m[0].length;
                }
                if (last < txt.length) frag.appendChild(document.createTextNode(txt.slice(last)));
                tn.parentNode.replaceChild(frag, tn);
            });
            findCount.textContent = hits ? `${hits}x` : '0x';
            if (firstMark) firstMark.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });

        applyLayoutMode();
    };

    // Listeners globais universais: Ctrl+K funciona em TODAS as 59 páginas + pílula "💡 Explicar" em todo #content-area!
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            window.openAgileTermSearch('');
        }
    });

    function removeSelectionPill() {
        const old = document.getElementById('ag-sel-pill');
        if (old) old.remove();
    }

    document.addEventListener('mouseup', (e) => {
        if (e.target && e.target.closest('#ag-sel-pill, .ag-drawer, .ag-modal-box, .ag-lab-modal, input, textarea, button, select')) return;
        removeSelectionPill();

        const sel = window.getSelection();
        if (!sel || sel.isCollapsed) return;
        const text = sel.toString().trim().replace(/\s+/g, ' ');
        if (text.length < 2 || text.length > 45) return;

        const anchorEl = sel.anchorNode && (sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentElement);
        if (!anchorEl) return;
        const inContent = anchorEl.closest('#content-area, #et-pilot-root');
        if (!inContent) return;

        const rect = sel.getRangeAt(0).getBoundingClientRect();
        if (!rect || (!rect.width && !rect.height)) return;

        injectEngineStyles();
        const pill = document.createElement('button');
        pill.id = 'ag-sel-pill';
        pill.type = 'button';
        pill.className = 'ag-sel-pill';
        const shortTxt = text.length > 22 ? text.slice(0, 22) + '…' : text;
        pill.textContent = `💡 Explicar "${shortTxt}"`;
        pill.style.top = Math.max(10, rect.top - 42) + 'px';
        pill.style.left = Math.min(window.innerWidth - 220, Math.max(12, rect.left)) + 'px';
        pill.addEventListener('click', (ev) => {
            ev.stopPropagation();
            removeSelectionPill();
            const idx = getGlossaryIndex();
            const nq = norm(text);
            const exactId = idx.formToId.get(nq);
            if (exactId) {
                window.openAgileTermDrawer(exactId);
                return;
            }
            const partial = idx.list.find(it => norm(it.term).includes(nq) || nq.includes(norm(it.term)));
            if (partial && nq.length >= 4) {
                window.openAgileTermDrawer(partial.id);
            } else {
                window.openAgileTermSearch(text);
            }
        });
        document.body.appendChild(pill);
    });

    document.addEventListener('mousedown', (e) => {
        if (e.target && e.target.closest('#ag-sel-pill')) return;
        removeSelectionPill();
    });
})();
