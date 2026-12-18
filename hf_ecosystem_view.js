document.addEventListener('DOMContentLoaded', () => {
    initHfEcosystemView();
});

function initHfEcosystemView() {
    if (typeof window.hfEcosystemData === 'undefined' || !window.createStandardToolView) return;

    const LAYER_META = {
        '1. Hugging Face (O Ecossistema Completo)': { short: '🤗 Hugging Face', color: '#d97706', bg: '#fffbeb', border: '#fde68a' },
        '2. Hubs & Registries Concorrentes': { short: '🏛️ Hubs & Registries', color: '#2563eb', bg: '#eff6ff', border: '#bfdbfe' },
        '3. Nuvens de Inferência & Roteadores API': { short: '⚡ Inferência & APIs', color: '#7c3aed', bg: '#f5f3ff', border: '#ddd6fe' },
        '4. GPUs Serverless & Mídia Generativa': { short: '🎬 Serverless & Mídia', color: '#db2777', bg: '#fdf2f8', border: '#fbcfe8' },
        '5. Execução 100% Local & Privacidade Total': { short: '🖥️ Local & Offline', color: '#059669', bg: '#ecfdf5', border: '#a7f3d0' }
    };

    const DECISION_PATHS = [
        { title: '🔍 Achar pesos, datasets e licenças abertas', winner: 'Hugging Face Hub · ModelScope · Kaggle', ids: ['hf-hub-core', 'comp-modelscope', 'comp-kaggle'], color: '#d97706', bg: '#fffbeb', border: '#fde68a' },
        { title: '🔀 Usar pagos + free numa única API sem lock-in', winner: 'OpenRouter · HF Inference Providers', ids: ['comp-openrouter', 'hf-inference-providers'], color: '#7c3aed', bg: '#f5f3ff', border: '#ddd6fe' },
        { title: '⚡ API open-weight mais barata ou mais rápida', winner: 'Groq/Cerebras (velocidade) · Together/Fireworks/DeepInfra (custo)', ids: ['comp-groq-cerebras', 'comp-fireworks', 'comp-together', 'comp-deepinfra'], color: '#2563eb', bg: '#eff6ff', border: '#bfdbfe' },
        { title: '🎬 Imagens, Vídeos, FLUX e LoRAs', winner: 'fal.ai · Replicate · Civitai', ids: ['comp-fal', 'comp-replicate', 'comp-civitai'], color: '#db2777', bg: '#fdf2f8', border: '#fbcfe8' },
        { title: '🏢 Empresa regulada (LGPD / VPC / Compliance)', winner: 'AWS Bedrock · Azure AI Foundry · Vertex · HF Endpoints', ids: ['comp-cloud-gardens', 'hf-endpoints-jobs'], color: '#0f766e', bg: '#f0fdfa', border: '#99f6e4' },
        { title: '🔒 100% Offline, Privado e Custo Zero de API', winner: 'Ollama · LM Studio · vLLM', ids: ['comp-ollama', 'comp-lmstudio-vllm'], color: '#059669', bg: '#ecfdf5', border: '#a7f3d0' }
    ];

    function esc(str) {
        return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function renderCompareDashboard(targetEl, helpers) {
        const list = Array.isArray(window.hfEcosystemFlatList) ? window.hfEcosystemFlatList : [];
        const categories = Object.keys(window.hfEcosystemData || {});
        const openItemById = helpers && typeof helpers.openItemById === 'function' ? helpers.openItemById : null;

        let selectedCat = 'ALL';
        let query = '';

        targetEl.innerHTML = `
            <div style="padding:14px 20px 44px; background:#fff; min-height:100%; border-radius:12px;">
                <!-- KPI Strip do Hugging Face -->
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:10px; margin-bottom:20px;">
                    <div style="background:linear-gradient(135deg,#fffbeb,#fef3c7); border:1px solid #fcd34d; border-radius:12px; padding:12px 14px;">
                        <div style="font-size:11px; font-weight:700; color:#92400e; text-transform:uppercase;">Modelos no HF Hub</div>
                        <div style="font-size:22px; font-weight:800; color:#78350f; margin-top:2px;">3,34M+</div>
                        <div style="font-size:11.5px; color:#92400e;">Maior acervo aberto do mundo</div>
                    </div>
                    <div style="background:linear-gradient(135deg,#eff6ff,#dbeafe); border:1px solid #93c5fd; border-radius:12px; padding:12px 14px;">
                        <div style="font-size:11px; font-weight:700; color:#1e40af; text-transform:uppercase;">Datasets Públicos</div>
                        <div style="font-size:22px; font-weight:800; color:#1e3a8a; margin-top:2px;">1,19M+</div>
                        <div style="font-size:11.5px; color:#1e40af;">Texto, código, ciência e robótica</div>
                    </div>
                    <div style="background:linear-gradient(135deg,#f5f3ff,#ede9fe); border:1px solid #c4b5fd; border-radius:12px; padding:12px 14px;">
                        <div style="font-size:11px; font-weight:700; color:#5b21b6; text-transform:uppercase;">Spaces (Demos)</div>
                        <div style="font-size:22px; font-weight:800; color:#4c1d95; margin-top:2px;">1,56M+</div>
                        <div style="font-size:11.5px; color:#5b21b6;">Gradio, Streamlit, Docker & ZeroGPU</div>
                    </div>
                    <div style="background:linear-gradient(135deg,#ecfdf5,#d1fae5); border:1px solid #6ee7b7; border-radius:12px; padding:12px 14px;">
                        <div style="font-size:11px; font-weight:700; color:#065f46; text-transform:uppercase;">Inference Providers</div>
                        <div style="font-size:22px; font-weight:800; color:#064e3b; margin-top:2px;">50+ · 0%</div>
                        <div style="font-size:11.5px; color:#065f46;">Provedores integrados sem markup</div>
                    </div>
                </div>

                <!-- Header + Busca -->
                <div style="margin-bottom:16px; border-bottom:2px solid #e2e8f0; padding-bottom:14px; display:flex; flex-wrap:wrap; align-items:flex-end; justify-content:space-between; gap:12px;">
                    <div>
                        <h2 style="color:#0f172a; margin:0 0 6px 0; font-size:1.4rem; display:flex; align-items:center; gap:8px;">
                            <span>🗺️</span> Mapa Comparativo: Hugging Face vs. 14 Concorrentes por Camada
                        </h2>
                        <p style="color:#64748b; margin:0; font-size:13.6px; max-width:820px; line-height:1.5;">
                            O Hugging Face atua em <strong>5 camadas diferentes</strong> (Hub, Roteador, Demos, Endpoints e Bibliotecas). Nenhum rival substitui todas juntas — escolha o concorrente certo para a camada exata que você precisa!
                        </p>
                    </div>
                    <div style="position:relative; min-width:260px; flex:1; max-width:360px;">
                        <span style="position:absolute; left:12px; top:50%; transform:translateY(-50%); font-size:14px; pointer-events:none;">🔍</span>
                        <input id="hf-compare-search" type="text" placeholder="Buscar plataforma ou uso (ex: groq, local, vídeo, vpc)..."
                            style="width:100%; box-sizing:border-box; padding:10px 14px 10px 36px; border:1.5px solid #cbd5e1; border-radius:10px; font-size:13.5px; color:#0f172a; background:#f8fafc;">
                    </div>
                </div>

                <!-- Pills de Camada -->
                <div id="hf-compare-pills" style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:14px;"></div>

                <!-- Tabela Comparativa -->
                <div style="overflow-x:auto; border:1px solid #e2e8f0; border-radius:12px; margin-bottom:26px;">
                    <table style="width:100%; border-collapse:collapse; font-size:13px;">
                        <thead>
                            <tr style="background:#0f172a; color:#f8fafc; text-align:left;">
                                <th style="padding:10px 12px;">Plataforma</th>
                                <th style="padding:10px 12px;">Camada</th>
                                <th style="padding:10px 12px;">Modelo de Preço</th>
                                <th style="padding:10px 12px;">Melhor Uso / Diferencial vs. HF</th>
                                <th style="padding:10px 12px; text-align:center;">Ação</th>
                            </tr>
                        </thead>
                        <tbody id="hf-compare-tbody"></tbody>
                    </table>
                </div>

                <!-- Árvore de Decisão Rápida -->
                <div style="background:#f8fafc; border:1px solid #e2e8f0; border-left:4px solid #f59e0b; border-radius:12px; padding:18px;">
                    <div style="font-weight:800; font-size:15px; color:#0f172a; margin-bottom:4px;">
                        🎯 Árvore de Decisão Rápida: Qual Plataforma Escolher Hoje?
                    </div>
                    <div style="font-size:12.8px; color:#64748b; margin-bottom:14px;">
                        Clique em qualquer plataforma recomendada para abrir o guia completo com comandos e 5 pilares:
                    </div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px;">
                        ${DECISION_PATHS.map(dp => `
                            <div style="background:${dp.bg}; border:1px solid ${dp.border}; border-radius:10px; padding:13px;">
                                <div style="font-weight:800; color:${dp.color}; font-size:13.2px; margin-bottom:4px;">${dp.title}</div>
                                <div style="font-size:12.2px; color:#334155; margin-bottom:9px; line-height:1.4;"><strong>Indicação:</strong> ${dp.winner}</div>
                                <div style="display:flex; flex-wrap:wrap; gap:6px;">
                                    ${dp.ids.map(id => {
                                        const found = list.find(x => x.id === id);
                                        if (!found) return '';
                                        return `<button type="button" class="hf-jump-btn" data-id="${esc(id)}"
                                            style="background:#fff; border:1px solid ${dp.border}; color:#0f172a; padding:4px 9px; border-radius:999px; font-size:11.8px; font-weight:700; cursor:pointer;">
                                            ${found.icon} ${esc(found.name)}
                                        </button>`;
                                    }).join('')}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;

        const pillsEl = targetEl.querySelector('#hf-compare-pills');
        const tbodyEl = targetEl.querySelector('#hf-compare-tbody');
        const searchEl = targetEl.querySelector('#hf-compare-search');

        function renderPills() {
            const allAct = selectedCat === 'ALL';
            let html = `<button type="button" data-cat="ALL" class="hf-pill-btn"
                style="padding:6px 12px; border-radius:999px; font-size:12.3px; font-weight:700; cursor:pointer; border:1.5px solid ${allAct ? '#d97706' : '#cbd5e1'}; background:${allAct ? '#d97706' : '#fff'}; color:${allAct ? '#fff' : '#334155'};">
                🌟 Todas (${list.length})
            </button>`;
            categories.forEach(cat => {
                const m = LAYER_META[cat] || { short: cat, color: '#d97706', bg: '#fffbeb', border: '#fde68a' };
                const cnt = (window.hfEcosystemData[cat] || []).length;
                const act = selectedCat === cat;
                html += `<button type="button" data-cat="${esc(cat)}" class="hf-pill-btn"
                    style="padding:6px 12px; border-radius:999px; font-size:12.3px; font-weight:700; cursor:pointer; border:1.5px solid ${act ? m.color : m.border}; background:${act ? m.color : m.bg}; color:${act ? '#fff' : m.color};">
                    ${m.short} (${cnt})
                </button>`;
            });
            pillsEl.innerHTML = html;
            pillsEl.querySelectorAll('.hf-pill-btn').forEach(b => {
                b.addEventListener('click', () => {
                    selectedCat = b.getAttribute('data-cat');
                    renderPills();
                    renderTable();
                });
            });
        }

        function renderTable() {
            const q = query.trim().toLowerCase();
            const filtered = list.filter(item => {
                if (selectedCat !== 'ALL' && item.category !== selectedCat) return false;
                if (!q) return true;
                return [item.name, item.title, item.layer, item.pricing, item.bestFor, item.vsHf, item.description].join(' ').toLowerCase().includes(q);
            });

            if (filtered.length === 0) {
                tbodyEl.innerHTML = `<tr><td colspan="5" style="padding:28px; text-align:center; color:#64748b;">Nenhuma plataforma encontrada para "<strong>${esc(query)}</strong>".</td></tr>`;
                return;
            }

            tbodyEl.innerHTML = filtered.map((it, idx) => {
                const m = LAYER_META[it.category] || { short: it.layer, color: '#d97706', bg: '#fffbeb', border: '#fde68a' };
                return `
                    <tr style="border-bottom:1px solid #e2e8f0; background:${idx % 2 === 1 ? '#f8fafc' : '#fff'};">
                        <td style="padding:10px 12px; font-weight:800; color:#0f172a; min-width:170px;">
                            <div style="display:flex; align-items:center; gap:7px;">
                                <span style="font-size:17px;">${it.icon}</span>
                                <span>${esc(it.name)}</span>
                            </div>
                        </td>
                        <td style="padding:10px 12px; min-width:140px;">
                            <span style="font-size:11.2px; font-weight:700; color:${m.color}; background:${m.bg}; border:1px solid ${m.border}; padding:2px 8px; border-radius:999px; white-space:nowrap;">${m.short}</span>
                        </td>
                        <td style="padding:10px 12px; color:#334155; font-size:12.3px; min-width:170px;">${esc(it.pricing)}</td>
                        <td style="padding:10px 12px; color:#334155; font-size:12.5px; line-height:1.45;">
                            <div><strong>Melhor para:</strong> ${esc(it.bestFor)}</div>
                            <div style="color:#64748b; font-size:12px; margin-top:2px;"><em>Vs. HF:</em> ${esc(it.vsHf)}</div>
                        </td>
                        <td style="padding:10px 12px; text-align:center; white-space:nowrap;">
                            <button type="button" class="hf-open-btn" data-id="${esc(it.id)}"
                                style="background:${m.color}; color:#fff; border:none; border-radius:7px; padding:6px 10px; font-size:12px; font-weight:700; cursor:pointer;">
                                📖 Guia
                            </button>
                        </td>
                    </tr>
                `;
            }).join('');

            tbodyEl.querySelectorAll('.hf-open-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    if (openItemById) openItemById(btn.getAttribute('data-id'));
                });
            });
        }

        targetEl.querySelectorAll('.hf-jump-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                if (openItemById) openItemById(btn.getAttribute('data-id'));
            });
        });

        if (searchEl) {
            searchEl.addEventListener('input', e => {
                query = e.target.value || '';
                renderTable();
            });
        }

        renderPills();
        renderTable();
    }

    const total = Array.isArray(window.hfEcosystemFlatList) ? window.hfEcosystemFlatList.length : 18;

    window.createStandardToolView({
        containerId: 'hf-ecosystem-view',
        title: `Hugging Face & Concorrentes (${total} Plataformas)`,
        badge: 'Hubs · Roteadores API · Nuvens de Inferência · Serverless GPU · Local',
        icon: '🤗',
        tagline: 'Análise completa do Hugging Face (3,34M+ modelos, 1,19M+ datasets, 1,56M+ Spaces) e seus 14 principais concorrentes em cada camada de IA',
        description: `Entenda como funciona o <strong>Hugging Face</strong> em detalhes (Hub, Inference Providers 0% markup, Spaces/ZeroGPU e Endpoints) e compare lado a lado seus principais concorrentes: <strong>ModelScope, Kaggle, Civitai, AWS/Azure/GCP, OpenRouter, Together AI, Fireworks, Groq/Cerebras, DeepInfra, Replicate, fal.ai, Modal/RunPod, Ollama, LM Studio e vLLM</strong>.`,
        themeColor: '#d97706',
        themeGradient: 'linear-gradient(135deg, #451a03 0%, #1e1b4b 55%, #0f172a 100%)',
        itemType: 'Plataformas de IA',
        pills: [
            { text: '🤗 Hugging Face (4 módulos)' },
            { text: '🏛️ ModelScope · Kaggle · Civitai · Clouds (4)' },
            { text: '⚡ OpenRouter · Together · Fireworks · Groq (5)' },
            { text: '🎬 Replicate · fal.ai · Modal/RunPod (3)' },
            { text: '🖥️ Ollama · LM Studio · vLLM (2)' }
        ],
        tabs: [
            { id: 'compare', label: `🗺️ Mapa Comparativo & Decisão (${total})` },
            { id: 'all', label: `📚 Todas as Plataformas (${total})` },
            { id: '1. Hugging', label: '🤗 Hugging Face (4)' },
            { id: '2. Hubs', label: '🏛️ Hubs & Clouds (4)' },
            { id: '3. Nuvens', label: '⚡ Inferência & APIs (5)' },
            { id: '4. GPUs', label: '🎬 Serverless & Mídia (3)' },
            { id: '5. Execução', label: '🖥️ Local & Offline (2)' }
        ],
        customTabs: {
            compare: {
                fullWidth: true,
                render: renderCompareDashboard
            }
        },
        data: window.hfEcosystemData
    });
}

window.initHfEcosystemView = initHfEcosystemView;
