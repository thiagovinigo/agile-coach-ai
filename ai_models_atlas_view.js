document.addEventListener('DOMContentLoaded', () => {
    initAiModelsAtlasView();
});

function initAiModelsAtlasView() {
    if (typeof window.aiModelsAtlasData === 'undefined' || !window.createStandardToolView) return;

    function esc(str) {
        return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function formatBillions(b) {
        if (b == null) return 'Não divulgado';
        if (b >= 1000) {
            const t = (b / 1000).toLocaleString('pt-BR', { maximumFractionDigits: 1 });
            return `${b.toLocaleString('pt-BR')}B (${t}T)`;
        }
        return `${b.toLocaleString('pt-BR')}B`;
    }

    function buildTokensSvgChart(models) {
        const disclosed = models
            .filter(m => typeof m.trainingTokensBillions === 'number' && m.trainingTokensBillions > 0)
            .sort((a, b) => b.trainingTokensBillions - a.trainingTokensBillions);

        const maxVal = disclosed.length > 0 ? disclosed[0].trainingTokensBillions : 40000;
        const rowH = 30;
        const padTop = 18;
        const padBottom = 18;
        const labelW = 215;
        const barMaxW = 470;
        const valueW = 195;
        const svgW = labelW + barMaxW + valueW;
        const svgH = padTop + disclosed.length * rowH + padBottom;

        const bars = disclosed.map((m, i) => {
            const y = padTop + i * rowH;
            const w = Math.max(8, Math.round((m.trainingTokensBillions / maxVal) * barMaxW));
            const color = m.region === 'China' ? '#e11d48'
                : (m.region === 'Europa' ? '#7c3aed'
                : (m.id === 'model-gpt3' || m.id === 'model-llama2' ? '#64748b' : '#0284c7'));
            const year = (m.releaseDate || '').slice(0, 4);
            const labelTxt = `${m.name.replace(/ \(.*\)/, '')} (${year})`;
            const valTxt = `${formatBillions(m.trainingTokensBillions)} · ${m.lab.split(' ')[0]}`;
            return `
                <g>
                    <text x="${labelW - 10}" y="${y + 16}" text-anchor="end" font-size="11.8" font-weight="700" fill="#1e293b">${esc(labelTxt)}</text>
                    <rect x="${labelW}" y="${y + 4}" width="${barMaxW}" height="18" rx="5" fill="#f1f5f9"/>
                    <rect x="${labelW}" y="${y + 4}" width="${w}" height="18" rx="5" fill="${color}"/>
                    <text x="${labelW + barMaxW + 10}" y="${y + 16}" text-anchor="start" font-size="11.2" font-weight="700" fill="#334155">${esc(valTxt)}</text>
                </g>
            `;
        }).join('');

        return `
            <svg viewBox="0 0 ${svgW} ${svgH}" style="width:100%; max-width:960px; height:auto; display:block; margin:0 auto;" role="img" aria-label="Gráfico comparativo de bilhões e trilhões de tokens de treinamento">
                ${bars}
            </svg>
        `;
    }

    function renderAtlasDashboard(targetEl, helpers) {
        const list = Array.isArray(window.aiModelsAtlasFlatList) ? window.aiModelsAtlasFlatList : [];
        const openItemById = helpers && typeof helpers.openItemById === 'function' ? helpers.openItemById : null;

        const freeCount = list.filter(m => m.accessBucket === 'free').length;
        const paidCount = list.filter(m => m.accessBucket === 'paid' || m.accessBucket === 'freemium').length;
        const disclosedCount = list.filter(m => typeof m.trainingTokensBillions === 'number').length;

        let filterMode = 'ALL';
        let sortMode = 'tokens';
        let query = '';

        const FILTERS = [
            { id: 'ALL', label: `🌟 Todos (${list.length})`, color: '#0f172a' },
            { id: 'free', label: `🆓 Free / Open-Weight (${freeCount})`, color: '#059669' },
            { id: 'paid', label: `💳 Pagos / API (${paidCount})`, color: '#2563eb' },
            { id: 'freetier', label: '🎁 Com Tier Grátis', color: '#7c3aed' },
            { id: 'disclosed', label: `📊 Tokens Divulgados (${disclosedCount})`, color: '#d97706' },
            { id: 'EUA', label: '🇺🇸 EUA', color: '#0284c7' },
            { id: 'China', label: '🇨🇳 China', color: '#e11d48' },
            { id: 'Europa', label: '🇪🇺 Europa', color: '#6d28d9' }
        ];

        targetEl.innerHTML = `
            <div style="padding:14px 20px 44px; background:#fff; min-height:100%; border-radius:12px;">
                <!-- KPI Cards -->
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(185px, 1fr)); gap:10px; margin-bottom:20px;">
                    <div style="background:linear-gradient(135deg,#f0f9ff,#e0f2fe); border:1px solid #7dd3fc; border-radius:12px; padding:12px 14px;">
                        <div style="font-size:11px; font-weight:700; color:#0369a1; text-transform:uppercase;">Recorde Divulgado</div>
                        <div style="font-size:21px; font-weight:800; color:#0c4a6e; margin-top:2px;">40.000B (40T)</div>
                        <div style="font-size:11.5px; color:#0369a1;">Llama 4 Scout (Abr/2025)</div>
                    </div>
                    <div style="background:linear-gradient(135deg,#fdf2f8,#fce7f3); border:1px solid #f9a8d4; border-radius:12px; padding:12px 14px;">
                        <div style="font-size:11px; font-weight:700; color:#9d174d; text-transform:uppercase;">Explosão 2020 → 2025</div>
                        <div style="font-size:21px; font-weight:800; color:#831843; margin-top:2px;">133× mais dados</div>
                        <div style="font-size:11.5px; color:#9d174d;">300B (GPT-3) → 40.000B (Llama 4)</div>
                    </div>
                    <div style="background:linear-gradient(135deg,#ecfdf5,#d1fae5); border:1px solid #6ee7b7; border-radius:12px; padding:12px 14px;">
                        <div style="font-size:11px; font-weight:700; color:#065f46; text-transform:uppercase;">Free / Open-Weight</div>
                        <div style="font-size:21px; font-weight:800; color:#064e3b; margin-top:2px;">${freeCount} famílias</div>
                        <div style="font-size:11.5px; color:#065f46;">Apache 2.0, MIT, Llama & Gemma</div>
                    </div>
                    <div style="background:linear-gradient(135deg,#eef2ff,#e0e7ff); border:1px solid #a5b4fc; border-radius:12px; padding:12px 14px;">
                        <div style="font-size:11px; font-weight:700; color:#3730a3; text-transform:uppercase;">Pagos & Freemium API</div>
                        <div style="font-size:21px; font-weight:800; color:#312e81; margin-top:2px;">${paidCount} modelos</div>
                        <div style="font-size:11.5px; color:#3730a3;">OpenAI · Anthropic · Google · xAI · AWS</div>
                    </div>
                </div>

                <!-- Gráfico SVG de Bilhões/Trilhões de Tokens -->
                <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:14px; padding:18px; margin-bottom:22px;">
                    <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:10px;">
                        <div>
                            <h3 style="margin:0; font-size:1.12rem; color:#0f172a; font-weight:800;">
                                📈 Ranking Oficial: Bilhões &amp; Trilhões de Tokens de Treinamento (2020 → 2026)
                            </h3>
                            <div style="font-size:12.5px; color:#64748b; margin-top:3px;">
                                Apenas números <strong>publicados oficialmente</strong> nos papers/blogs dos laboratórios (1T = 1.000 bilhões de tokens).
                            </div>
                        </div>
                        <div style="display:flex; flex-wrap:wrap; gap:10px; font-size:11.5px; font-weight:700;">
                            <span style="color:#0284c7;">■ EUA (Open)</span>
                            <span style="color:#e11d48;">■ China (Open)</span>
                            <span style="color:#7c3aed;">■ Europa/Global</span>
                            <span style="color:#64748b;">■ Marco Histórico</span>
                        </div>
                    </div>
                    ${buildTokensSvgChart(list)}
                    <div style="margin-top:12px; background:#fffbeb; border:1px solid #fde68a; border-left:4px solid #d97706; border-radius:8px; padding:10px 13px; font-size:12.4px; color:#78350f; line-height:1.5;">
                        <strong>💡 Por que GPT-5, Claude 4.6, Gemini 2.5 e Grok 4 aparecem como "Não divulgado"?</strong>
                        Desde 2023, OpenAI, Anthropic, Google (Gemini) e xAI tratam o tamanho exato do corpus (em trilhões de tokens) e os parâmetros como <strong>segredo industrial</strong>.
                        Já os laboratórios abertos (Meta, Alibaba Qwen, DeepSeek, Moonshot, NVIDIA, Google Gemma, IBM, Microsoft Phi, Hugging Face e AI2) publicam os números reais em seus relatórios técnicos — e mostram a transição de <strong>300 bilhões (2020)</strong> para até <strong>40.000 bilhões / 40 trilhões (2025)</strong> + dados sintéticos e RL!
                    </div>
                </div>

                <!-- Controles de Busca, Filtro e Ordenação -->
                <div style="margin-bottom:14px; display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px;">
                    <div style="position:relative; flex:1; min-width:250px; max-width:420px;">
                        <span style="position:absolute; left:12px; top:50%; transform:translateY(-50%); font-size:14px; pointer-events:none;">🔍</span>
                        <input id="atlas-model-search" type="text" placeholder="Buscar modelo, lab, licença ou uso (ex: apache, mit, 2025, vídeo, código)..."
                            style="width:100%; box-sizing:border-box; padding:9px 14px 9px 36px; border:1.5px solid #cbd5e1; border-radius:10px; font-size:13.2px; color:#0f172a; background:#f8fafc;">
                    </div>
                    <div style="display:flex; align-items:center; gap:8px;">
                        <label for="atlas-model-sort" style="font-size:12.5px; font-weight:700; color:#475569;">Ordenar por:</label>
                        <select id="atlas-model-sort" style="padding:8px 10px; border:1.5px solid #cbd5e1; border-radius:9px; font-size:12.8px; font-weight:600; color:#0f172a; background:#fff;">
                            <option value="tokens">🔥 Mais Tokens de Treino (Bilhões)</option>
                            <option value="date">📅 Mais Recentes Primeiro (Data)</option>
                            <option value="oldest">🏛️ Linha do Tempo (2020 → 2026)</option>
                            <option value="name">🔤 Ordem Alfabética</option>
                        </select>
                    </div>
                </div>

                <!-- Pills de Filtro -->
                <div id="atlas-filter-pills" style="display:flex; flex-wrap:wrap; gap:7px; margin-bottom:12px;"></div>
                <div id="atlas-count-status" style="font-size:12.3px; color:#64748b; font-weight:600; margin-bottom:10px;"></div>

                <!-- Tabela Completa Pagos & Free -->
                <div style="overflow-x:auto; border:1px solid #e2e8f0; border-radius:12px;">
                    <table style="width:100%; border-collapse:collapse; font-size:12.6px;">
                        <thead>
                            <tr style="background:#0f172a; color:#f8fafc; text-align:left;">
                                <th style="padding:10px 11px;">Modelo &amp; Lab</th>
                                <th style="padding:10px 11px;">Acesso / Licença</th>
                                <th style="padding:10px 11px;">Data</th>
                                <th style="padding:10px 11px;">Tokens de Treino (Bilhões / Trilhões)</th>
                                <th style="padding:10px 11px;">Parâmetros &amp; Contexto</th>
                                <th style="padding:10px 11px;">Preço / Hardware</th>
                                <th style="padding:10px 11px; text-align:center;">Guia</th>
                            </tr>
                        </thead>
                        <tbody id="atlas-models-tbody"></tbody>
                    </table>
                </div>
            </div>
        `;

        const pillsEl = targetEl.querySelector('#atlas-filter-pills');
        const tbodyEl = targetEl.querySelector('#atlas-models-tbody');
        const statusEl = targetEl.querySelector('#atlas-count-status');
        const searchEl = targetEl.querySelector('#atlas-model-search');
        const sortEl = targetEl.querySelector('#atlas-model-sort');

        function renderPills() {
            pillsEl.innerHTML = FILTERS.map(f => {
                const act = filterMode === f.id;
                return `<button type="button" data-filter-id="${f.id}" class="atlas-pill"
                    style="padding:5px 11px; border-radius:999px; font-size:12px; font-weight:700; cursor:pointer; border:1.5px solid ${act ? f.color : '#cbd5e1'}; background:${act ? f.color : '#fff'}; color:${act ? '#fff' : '#334155'};">
                    ${f.label}
                </button>`;
            }).join('');
            pillsEl.querySelectorAll('.atlas-pill').forEach(btn => {
                btn.addEventListener('click', () => {
                    filterMode = btn.getAttribute('data-filter-id');
                    renderPills();
                    renderTable();
                });
            });
        }

        function renderTable() {
            const q = query.trim().toLowerCase();
            let items = list.filter(m => {
                if (filterMode === 'free' && m.accessBucket !== 'free') return false;
                if (filterMode === 'paid' && !(m.accessBucket === 'paid' || m.accessBucket === 'freemium')) return false;
                if (filterMode === 'freetier' && !m.hasFreeTier) return false;
                if (filterMode === 'disclosed' && typeof m.trainingTokensBillions !== 'number') return false;
                if ((filterMode === 'EUA' || filterMode === 'China' || filterMode === 'Europa') && m.region !== filterMode) return false;
                if (!q) return true;
                return [m.name, m.lab, m.country, m.accessType, m.license, m.releaseLabel, m.params, m.trainingTokensLabel, m.pricing, m.specialty, m.description].join(' ').toLowerCase().includes(q);
            });

            items = [...items].sort((a, b) => {
                if (sortMode === 'tokens') {
                    const av = typeof a.trainingTokensBillions === 'number' ? a.trainingTokensBillions : -1;
                    const bv = typeof b.trainingTokensBillions === 'number' ? b.trainingTokensBillions : -1;
                    if (bv !== av) return bv - av;
                    return (b.releaseDate || '').localeCompare(a.releaseDate || '');
                }
                if (sortMode === 'date') return (b.releaseDate || '').localeCompare(a.releaseDate || '');
                if (sortMode === 'oldest') return (a.releaseDate || '').localeCompare(b.releaseDate || '');
                return a.name.localeCompare(b.name);
            });

            statusEl.textContent = `Exibindo ${items.length} de ${list.length} modelos verificados — clique em "📖 Guia" para ver comandos, prós/contras e os 5 pilares.`;

            if (items.length === 0) {
                tbodyEl.innerHTML = `<tr><td colspan="7" style="padding:28px; text-align:center; color:#64748b;">Nenhum modelo encontrado para esse filtro/busca.</td></tr>`;
                return;
            }

            tbodyEl.innerHTML = items.map((m, idx) => {
                const badgeBg = m.accessBucket === 'free' ? '#ecfdf5' : (m.accessBucket === 'freemium' ? '#f5f3ff' : '#eff6ff');
                const badgeCol = m.accessBucket === 'free' ? '#047857' : (m.accessBucket === 'freemium' ? '#6d28d9' : '#1d4ed8');
                const badgeBdr = m.accessBucket === 'free' ? '#a7f3d0' : (m.accessBucket === 'freemium' ? '#ddd6fe' : '#bfdbfe');
                const badgeTxt = m.accessBucket === 'free' ? '🆓 Free / Open-Weight' : (m.accessBucket === 'freemium' ? '🎁 Freemium (Tier Free)' : '💳 Pago (API)');
                const tokHtml = typeof m.trainingTokensBillions === 'number'
                    ? `<div style="font-weight:800; color:#0f172a;">${formatBillions(m.trainingTokensBillions)}</div><div style="font-size:11px; color:#059669; font-weight:600;">Oficial divulgado</div>`
                    : `<div style="font-weight:700; color:#64748b;">Não divulgado</div><div style="font-size:11px; color:#94a3b8;">Proprietário fechado</div>`;

                return `
                    <tr style="border-bottom:1px solid #e2e8f0; background:${idx % 2 === 1 ? '#f8fafc' : '#fff'};">
                        <td style="padding:10px 11px; min-width:175px;">
                            <div style="font-weight:800; color:#0f172a; font-size:13px;">${m.icon} ${esc(m.name)}</div>
                            <div style="font-size:11.5px; color:#64748b; margin-top:2px;">${esc(m.lab)} · ${esc(m.country)}</div>
                        </td>
                        <td style="padding:10px 11px; min-width:140px;">
                            <span style="display:inline-block; font-size:11px; font-weight:700; color:${badgeCol}; background:${badgeBg}; border:1px solid ${badgeBdr}; padding:2px 8px; border-radius:999px; white-space:nowrap;">${badgeTxt}</span>
                            <div style="font-size:11px; color:#475569; margin-top:3px;">${esc(m.license)}</div>
                        </td>
                        <td style="padding:10px 11px; white-space:nowrap; font-weight:700; color:#334155;">${esc(m.releaseLabel)}</td>
                        <td style="padding:10px 11px; min-width:155px;">${tokHtml}</td>
                        <td style="padding:10px 11px; min-width:170px; font-size:12px; color:#334155; line-height:1.4;">
                            <div><strong>Params:</strong> ${esc(m.params)}</div>
                            <div style="color:#0284c7; font-weight:600;">Ctx: ${esc(m.contextWindow)}</div>
                        </td>
                        <td style="padding:10px 11px; min-width:165px; font-size:12px; color:#334155; line-height:1.4;">${esc(m.pricing)}</td>
                        <td style="padding:10px 11px; text-align:center;">
                            <button type="button" class="atlas-open-btn" data-id="${esc(m.id)}"
                                style="background:#0f172a; color:#fff; border:none; border-radius:7px; padding:6px 10px; font-size:11.8px; font-weight:700; cursor:pointer; white-space:nowrap;">
                                📖 Guia
                            </button>
                        </td>
                    </tr>
                `;
            }).join('');

            tbodyEl.querySelectorAll('.atlas-open-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    if (openItemById) openItemById(btn.getAttribute('data-id'));
                });
            });
        }

        if (searchEl) searchEl.addEventListener('input', e => { query = e.target.value || ''; renderTable(); });
        if (sortEl) sortEl.addEventListener('change', e => { sortMode = e.target.value; renderTable(); });

        renderPills();
        renderTable();
    }

    const total = Array.isArray(window.aiModelsAtlasFlatList) ? window.aiModelsAtlasFlatList.length : 26;

    window.createStandardToolView({
        containerId: 'ai-models-atlas-view',
        title: `Atlas Global de Modelos de IA — Pagos & Free (${total} Modelos)`,
        badge: 'Bilhões/Trilhões de Tokens · Datas Oficiais · EUA · China · Europa',
        icon: '🌐',
        tagline: 'Enciclopédia mundial dos principais LLMs pagos (API) e gratuitos (Open-Weight) com datas de lançamento, bilhões/trilhões de tokens de treinamento, parâmetros e preços',
        description: `Compare lado a lado <strong>${total} modelos de IA do mundo inteiro</strong> — dos proprietários de fronteira (<strong>GPT-5, o3, Claude 4.5/4.6, Gemini 2.5, Grok 4, Amazon Nova</strong>) aos gigantes abertos gratuitos (<strong>Llama 4 40T, Qwen 3 36T, Nemotron 3 25T, Kimi K2 15,5T, DeepSeek V3/R1 14,8T, Gemma 3 14T, Granite 3 12T, SmolLM2 11T, Phi-4 9,8T, OLMo 2 6T, Mistral Large 3</strong>) — além dos marcos históricos (GPT-3 300B e Llama 2 2T).`,
        themeColor: '#6366f1',
        themeGradient: 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 55%, #064e3b 100%)',
        itemType: 'Modelos de IA Globais',
        pills: [
            { text: '💳 Pagos & API Fronteira (10)' },
            { text: '🆓 Open-Weight Gigantes MoE (8)' },
            { text: '🖥️ Locais Leves & Open Data (6)' },
            { text: '🏛️ Marcos Históricos 2020–2023 (2)' },
            { text: '📈 300B → 40.000B Tokens (133×)' }
        ],
        tabs: [
            { id: 'atlas', label: `📊 Painel Visual, Gráfico de Tokens & Tabela (${total})` },
            { id: 'all', label: `📚 Todos os Modelos (${total})` },
            { id: '1. Pagos', label: '💳 Pagos & API EUA (10)' },
            { id: '2. Free / Open-Weight Gigantes', label: '🆓 Open-Weight Gigantes (8)' },
            { id: '3. Free / Open-Weight Leves', label: '🖥️ Locais & Open Data (6)' },
            { id: '4. Marcos', label: '🏛️ Marcos Históricos (2)' }
        ],
        customTabs: {
            atlas: {
                fullWidth: true,
                render: renderAtlasDashboard
            }
        },
        data: window.aiModelsAtlasData
    });
}

window.initAiModelsAtlasView = initAiModelsAtlasView;
