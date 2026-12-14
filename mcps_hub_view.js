document.addEventListener('DOMContentLoaded', () => {
    initMcpsHubView();
});

function initMcpsHubView() {
    if (typeof window.mcpsHubData === 'undefined' || !window.createStandardToolView) return;

    const DOMAIN_META = {
        '1. Código, Docs & Raciocínio': { short: '💻 Código & Docs', color: '#0284c7', bg: '#f0f9ff', border: '#bae6fd' },
        '2. Testes, QA & Observabilidade': { short: '🧪 Testes & QA', color: '#059669', bg: '#ecfdf5', border: '#a7f3d0' },
        '3. Protótipo, UI & Design': { short: '🎨 Protótipo & UI', color: '#7c3aed', bg: '#f5f3ff', border: '#ddd6fe' },
        '4. Imagens, Vídeo, Áudio & 3D': { short: '🖼️ Imagens, Vídeo & 3D', color: '#db2777', bg: '#fdf2f8', border: '#fbcfe8' },
        '5. Especificação, Produto & Gestão': { short: '📋 Specs & Gestão', color: '#d97706', bg: '#fffbeb', border: '#fde68a' },
        '6. Banco de Dados, Billing & Cloud': { short: '🗄️ Banco & Cloud', color: '#0d9488', bg: '#f0fdfa', border: '#99f6e4' },
        '7. Pesquisa, Scraping & Comunicação': { short: '🔎 Pesquisa & Slack', color: '#4f46e5', bg: '#eef2ff', border: '#c7d2fe' }
    };

    const MISSION_COMBOS = [
        {
            title: '💻 Dev Fullstack (Dia a Dia)',
            desc: 'Docs atualizadas, GitHub/PRs, teste no browser e raciocínio arquitetural.',
            color: '#0284c7', bg: '#f0f9ff', border: '#bae6fd',
            items: [
                { id: 'mcp-context7', label: '📚 Context7' },
                { id: 'mcp-github', label: '🐙 GitHub' },
                { id: 'mcp-playwright', label: '🎭 Playwright' },
                { id: 'mcp-sequential-thinking', label: '🧠 Sequential Thinking' }
            ]
        },
        {
            title: '🧪 QA, Testes E2E & Observabilidade',
            desc: 'Validação visual, performance Core Web Vitals, testes em nuvem e stack traces de Prod.',
            color: '#059669', bg: '#ecfdf5', border: '#a7f3d0',
            items: [
                { id: 'mcp-playwright', label: '🎭 Playwright' },
                { id: 'mcp-chrome-devtools', label: '🛠️ Chrome DevTools' },
                { id: 'mcp-browserbase', label: '🌐 Browserbase' },
                { id: 'mcp-sentry', label: '🚨 Sentry' }
            ]
        },
        {
            title: '🎨 Protótipo, UI & Design-to-Code',
            desc: 'Do Figma/Canva direto para componentes React/Tailwind acessíveis e pixel-perfect.',
            color: '#7c3aed', bg: '#f5f3ff', border: '#ddd6fe',
            items: [
                { id: 'mcp-figma', label: '🎨 Figma' },
                { id: 'mcp-21st-magic', label: '✨ 21st.dev Magic' },
                { id: 'mcp-shadcn', label: '🧩 shadcn UI' },
                { id: 'mcp-canva', label: '🖌️ Canva' }
            ]
        },
        {
            title: '🖼️ Imagens, Vídeos, Áudio & 3D',
            desc: 'Geração de assets, vídeos, narração em voz neural, otimização CDN e cenas 3D.',
            color: '#db2777', bg: '#fdf2f8', border: '#fbcfe8',
            items: [
                { id: 'mcp-fal', label: '🎬 fal.ai' },
                { id: 'mcp-replicate', label: '🖼️ Replicate' },
                { id: 'mcp-elevenlabs', label: '🎙️ ElevenLabs' },
                { id: 'mcp-cloudinary', label: '☁️ Cloudinary' },
                { id: 'mcp-blender', label: '🧊 Blender 3D' }
            ]
        },
        {
            title: '📋 Especificação, Discovery & Gestão Ágil',
            desc: 'PRDs, épicos, cards da sprint, pesquisa de mercado e analytics de comportamento.',
            color: '#d97706', bg: '#fffbeb', border: '#fde68a',
            items: [
                { id: 'mcp-notion', label: '📝 Notion' },
                { id: 'mcp-azure-devops', label: '🔷 Azure DevOps' },
                { id: 'mcp-linear', label: '📐 Linear' },
                { id: 'mcp-atlassian', label: '🧭 Jira & Confluence' },
                { id: 'mcp-posthog', label: '🦔 PostHog' }
            ]
        },
        {
            title: '🗄️ SaaS: Banco, Billing & Cloud',
            desc: 'Postgres/RLS, branches de preview, pagamentos Stripe Sandbox e deploy edge.',
            color: '#0d9488', bg: '#f0fdfa', border: '#99f6e4',
            items: [
                { id: 'mcp-supabase', label: '🗄️ Supabase' },
                { id: 'mcp-neon', label: '⚡ Neon' },
                { id: 'mcp-stripe', label: '💳 Stripe' },
                { id: 'mcp-vercel', label: '▲ Vercel' },
                { id: 'mcp-cloudflare', label: '🧡 Cloudflare' }
            ]
        }
    ];

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function renderInteractiveMatrix(targetEl, helpers) {
        const list = Array.isArray(window.mcpsHubFlatList) ? window.mcpsHubFlatList : [];
        const categories = Object.keys(window.mcpsHubData || {});
        const openItemById = helpers && typeof helpers.openItemById === 'function' ? helpers.openItemById : null;

        let selectedCategory = 'ALL';
        let query = '';

        targetEl.innerHTML = `
            <div style="padding:14px 20px 44px; background:#fff; min-height:100%; border-radius:12px;">
                <div style="margin-bottom:18px; border-bottom:2px solid #e2e8f0; padding-bottom:14px; display:flex; flex-wrap:wrap; align-items:flex-end; justify-content:space-between; gap:12px;">
                    <div>
                        <h2 style="color:#0f172a; margin:0 0 6px 0; font-size:1.45rem; display:flex; align-items:center; gap:10px;">
                            <span>⚡</span> Enciclopédia Visual de MCPs (${list.length} Conectores Oficiais)
                        </h2>
                        <p style="color:#64748b; margin:0; font-size:13.8px; max-width:860px; line-height:1.5;">
                            Busque por objetivo (<em>"imagem"</em>, <em>"vídeo"</em>, <em>"protótipo"</em>, <em>"teste"</em>, <em>"especificação"</em>, <em>"banco"</em>) ou filtre por domínio.
                            <strong>Regra de ouro:</strong> ative apenas <strong>3 a 5 MCPs</strong> por missão para manter o contexto da IA rápido e preciso!
                        </p>
                    </div>
                    <div style="position:relative; min-width:280px; flex:1; max-width:380px;">
                        <span style="position:absolute; left:12px; top:50%; transform:translateY(-50%); font-size:15px; pointer-events:none;">🔍</span>
                        <input id="mcp-matrix-search" type="text" placeholder="Buscar MCP, ferramenta ou uso (ex: vídeo, figma, jira, sql)..."
                            style="width:100%; box-sizing:border-box; padding:10px 14px 10px 36px; border:1.5px solid #cbd5e1; border-radius:10px; font-size:13.5px; color:#0f172a; outline:none; background:#f8fafc;">
                    </div>
                </div>

                <!-- Filtros por Domínio -->
                <div id="mcp-matrix-pills" style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:16px;"></div>

                <!-- Contador de resultados -->
                <div id="mcp-matrix-status" style="font-size:12.5px; color:#64748b; margin-bottom:12px; font-weight:600;"></div>

                <!-- Grid de Cards dos 31 MCPs -->
                <div id="mcp-matrix-grid" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(300px, 1fr)); gap:14px; margin-bottom:28px;"></div>

                <!-- 6 Combos Prontos por Missão -->
                <div style="background:#f8fafc; border:1px solid #e2e8f0; border-left:4px solid #0ea5e9; border-radius:12px; padding:18px; margin-bottom:24px;">
                    <div style="font-weight:800; font-size:15px; color:#0f172a; margin-bottom:4px; display:flex; align-items:center; gap:8px;">
                        <span>🎯</span> 6 Combos Prontos por Missão (Clique em qualquer MCP para abrir o guia)
                    </div>
                    <div style="font-size:13px; color:#64748b; margin-bottom:14px;">
                        Em vez de ligar 31 servidores de uma vez, escolha o combo exato do papel e momento da squad:
                    </div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:12px;">
                        ${MISSION_COMBOS.map(combo => `
                            <div style="background:${combo.bg}; border:1px solid ${combo.border}; border-radius:10px; padding:13px;">
                                <div style="font-weight:800; color:${combo.color}; font-size:13.5px; margin-bottom:4px;">${combo.title}</div>
                                <div style="font-size:12.2px; color:#334155; margin-bottom:10px; line-height:1.4;">${combo.desc}</div>
                                <div style="display:flex; flex-wrap:wrap; gap:6px;">
                                    ${combo.items.map(it => `
                                        <button type="button" class="mcp-jump-chip" data-mcp-id="${escapeHtml(it.id)}"
                                            style="background:#fff; border:1px solid ${combo.border}; color:#0f172a; padding:4px 9px; border-radius:999px; font-size:12px; font-weight:600; cursor:pointer; transition:all 0.15s;">
                                            ${escapeHtml(it.label)}
                                        </button>
                                    `).join('')}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Setup Rápido em Bloco -->
                <div class="ruflo-cheatsheet-card" style="border-left: 4px solid #6366f1;">
                    <div class="ruflo-cheatsheet-title">
                        <span>🚀</span> Setup Rápido por Trilha (Claude Code CLI — Copie Apenas sua Trilha)
                    </div>
                    <div class="tool-code-container">
                        <div class="tool-code-header">
                            <span>Terminal (Para MCPs remotos HTTP, rode /mcp dentro do Claude Code para autenticar via OAuth)</span>
                            <button class="tool-copy-btn" onclick="copyToolCodeSnippet(this)">Copiar</button>
                        </div>
                        <pre class="tool-code-block"><code># 1) Código, Docs & Raciocínio
claude mcp add --scope user context7 -- npx -y @upstash/context7-mcp
claude mcp add --scope user sequential-thinking -- npx -y @modelcontextprotocol/server-sequential-thinking
claude mcp add --scope user --transport http github https://api.githubcopilot.com/mcp/ --header "Authorization: Bearer SEU_PAT"

# 2) Testes, QA & Observabilidade
claude mcp add --scope user playwright -- npx -y @playwright/mcp@latest
claude mcp add --scope user chrome-devtools -- npx -y chrome-devtools-mcp@latest
claude mcp add --scope user --transport http sentry https://mcp.sentry.dev/mcp

# 3) Protótipo, UI & Design
claude mcp add --scope user --transport http figma https://mcp.figma.com/mcp
claude mcp add --scope user --transport http canva https://mcp.canva.com/mcp
npx @21st-dev/cli@latest init --client claude
pnpm dlx shadcn@latest mcp init --client claude

# 4) Imagens, Vídeos, Áudio & 3D
claude mcp add --scope user --transport http fal https://mcp.fal.ai/mcp-relay --header "Authorization: Key SUA_FAL_KEY"
claude mcp add --scope user --transport http elevenlabs https://api.elevenlabs.io/v1/mcp --header "Authorization: Bearer SUA_XI_KEY"
claude mcp add --scope user blender -- uvx mcp-for-blender

# 5) Especificação, Produto & Gestão Ágil
claude mcp add --scope user --transport http notion https://mcp.notion.com/mcp
claude mcp add --scope user --transport http linear https://mcp.linear.app/mcp
claude mcp add --scope user --transport http atlassian https://mcp.atlassian.com/v2/mcp
claude mcp add --scope user --transport http azure-devops https://mcp.dev.azure.com/SUA_ORG

# 6) Banco de Dados, Billing & Cloud
claude mcp add --scope user --transport http supabase "https://mcp.supabase.com/mcp?project_ref=SEU_REF&amp;read_only=true"
claude mcp add --scope user --transport http neon https://mcp.neon.tech/mcp
claude mcp add --scope user --transport http stripe https://mcp.stripe.com/
claude mcp add --scope user --transport http vercel https://mcp.vercel.com
claude mcp add --scope user --transport http cloudflare https://mcp.cloudflare.com/mcp</code></pre>
                    </div>
                </div>
            </div>
        `;

        const pillsEl = targetEl.querySelector('#mcp-matrix-pills');
        const gridEl = targetEl.querySelector('#mcp-matrix-grid');
        const statusEl = targetEl.querySelector('#mcp-matrix-status');
        const searchEl = targetEl.querySelector('#mcp-matrix-search');

        function renderPills() {
            const allActive = selectedCategory === 'ALL';
            let html = `
                <button type="button" data-cat="ALL" class="mcp-cat-pill"
                    style="padding:6px 12px; border-radius:999px; font-size:12.5px; font-weight:700; cursor:pointer; border:1.5px solid ${allActive ? '#0ea5e9' : '#cbd5e1'}; background:${allActive ? '#0ea5e9' : '#fff'}; color:${allActive ? '#fff' : '#334155'};">
                    🌟 Todos (${list.length})
                </button>
            `;
            categories.forEach(cat => {
                const meta = DOMAIN_META[cat] || { short: cat, color: '#0ea5e9', bg: '#f8fafc', border: '#cbd5e1' };
                const count = (window.mcpsHubData[cat] || []).length;
                const isActive = selectedCategory === cat;
                html += `
                    <button type="button" data-cat="${escapeHtml(cat)}" class="mcp-cat-pill"
                        style="padding:6px 12px; border-radius:999px; font-size:12.5px; font-weight:700; cursor:pointer; border:1.5px solid ${isActive ? meta.color : meta.border}; background:${isActive ? meta.color : meta.bg}; color:${isActive ? '#fff' : meta.color};">
                        ${meta.short} (${count})
                    </button>
                `;
            });
            pillsEl.innerHTML = html;
            pillsEl.querySelectorAll('.mcp-cat-pill').forEach(btn => {
                btn.addEventListener('click', () => {
                    selectedCategory = btn.getAttribute('data-cat');
                    renderPills();
                    renderGrid();
                });
            });
        }

        function renderGrid() {
            const q = query.trim().toLowerCase();
            const filtered = list.filter(item => {
                if (selectedCategory !== 'ALL' && item.category !== selectedCategory) return false;
                if (!q) return true;
                const haystack = [
                    item.name, item.title, item.category, item.shortUse, item.auth,
                    item.description, item.quando, item.onde, item.como, item.porque,
                    Array.isArray(item.comOQue) ? item.comOQue.join(' ') : ''
                ].join(' ').toLowerCase();
                return haystack.includes(q);
            });

            statusEl.textContent = filtered.length === list.length
                ? `Mostrando todos os ${list.length} MCPs em ${categories.length} domínios — clique em "Ver Guia" para abrir os 5 pilares, JSON e 3 prompts.`
                : `Mostrando ${filtered.length} de ${list.length} MCPs${q ? ` para "${query.trim()}"` : ''}.`;

            if (filtered.length === 0) {
                gridEl.innerHTML = `
                    <div style="grid-column:1/-1; text-align:center; padding:36px 16px; border:1.5px dashed #cbd5e1; border-radius:12px; color:#64748b;">
                        <div style="font-size:28px; margin-bottom:8px;">🔎</div>
                        <div style="font-weight:700; color:#334155; margin-bottom:4px;">Nenhum MCP encontrado para "${escapeHtml(query)}"</div>
                        <div style="font-size:13px;">Tente termos como <strong>figma</strong>, <strong>video</strong>, <strong>imagem</strong>, <strong>playwright</strong>, <strong>jira</strong>, <strong>stripe</strong> ou <strong>sql</strong>.</div>
                    </div>
                `;
                return;
            }

            gridEl.innerHTML = filtered.map(item => {
                const meta = DOMAIN_META[item.category] || { short: item.category, color: '#0ea5e9', bg: '#f0f9ff', border: '#bae6fd' };
                const primaryCmd = (item.triggers && item.triggers[0]) ? item.triggers[0] : '';
                return `
                    <div style="background:#fff; border:1px solid #e2e8f0; border-top:4px solid ${meta.color}; border-radius:12px; padding:14px; display:flex; flex-direction:column; justify-content:space-between; gap:10px; box-shadow:0 2px 6px rgba(15,23,42,0.04);">
                        <div>
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:8px;">
                                <span style="font-size:11px; font-weight:700; color:${meta.color}; background:${meta.bg}; border:1px solid ${meta.border}; padding:2px 8px; border-radius:999px;">
                                    ${meta.short}
                                </span>
                                <span style="font-size:11px; color:#475569; background:#f1f5f9; padding:2px 7px; border-radius:6px; font-weight:600; white-space:nowrap;">
                                    ${escapeHtml(item.auth || 'MCP')}
                                </span>
                            </div>
                            <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                                <span style="font-size:20px; line-height:1;">${item.icon || '🔌'}</span>
                                <div style="font-weight:800; font-size:14.5px; color:#0f172a; line-height:1.25;">${escapeHtml(item.title)}</div>
                            </div>
                            <div style="font-size:12.8px; color:#334155; line-height:1.45; margin-bottom:8px;">
                                ${escapeHtml(item.shortUse || item.description)}
                            </div>
                            <div style="font-size:12px; color:#475569; background:#f8fafc; border-left:3px solid ${meta.color}; padding:6px 9px; border-radius:0 6px 6px 0; line-height:1.4;">
                                <strong style="color:#0f172a;">⏰ Quando acionar:</strong> ${escapeHtml(item.quando)}
                            </div>
                        </div>
                        <div style="display:flex; gap:8px; padding-top:6px; border-top:1px solid #f1f5f9;">
                            <button type="button" class="mcp-open-guide-btn" data-mcp-id="${escapeHtml(item.id)}"
                                style="flex:1; background:${meta.color}; color:#fff; border:none; border-radius:8px; padding:7px 10px; font-size:12.2px; font-weight:700; cursor:pointer;">
                                📖 Ver Guia &amp; Prompts
                            </button>
                            ${primaryCmd ? `
                                <button type="button" class="mcp-copy-cmd-btn" data-cmd="${escapeHtml(primaryCmd)}"
                                    style="background:#f1f5f9; color:#0f172a; border:1px solid #cbd5e1; border-radius:8px; padding:7px 10px; font-size:12px; font-weight:700; cursor:pointer; white-space:nowrap;">
                                    📋 Instalar
                                </button>
                            ` : ''}
                        </div>
                    </div>
                `;
            }).join('');

            gridEl.querySelectorAll('.mcp-open-guide-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = btn.getAttribute('data-mcp-id');
                    if (openItemById) openItemById(id);
                });
            });

            gridEl.querySelectorAll('.mcp-copy-cmd-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const cmd = btn.getAttribute('data-cmd') || '';
                    if (navigator.clipboard && navigator.clipboard.writeText) {
                        navigator.clipboard.writeText(cmd).then(() => {
                            const orig = btn.textContent;
                            btn.textContent = '✓ Copiado!';
                            btn.style.background = '#10b981';
                            btn.style.color = '#fff';
                            btn.style.borderColor = '#10b981';
                            setTimeout(() => {
                                btn.textContent = orig;
                                btn.style.background = '#f1f5f9';
                                btn.style.color = '#0f172a';
                                btn.style.borderColor = '#cbd5e1';
                            }, 1800);
                        });
                    }
                });
            });
        }

        targetEl.querySelectorAll('.mcp-jump-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                const id = chip.getAttribute('data-mcp-id');
                if (openItemById) openItemById(id);
            });
        });

        if (searchEl) {
            searchEl.addEventListener('input', (e) => {
                query = e.target.value || '';
                renderGrid();
            });
        }

        renderPills();
        renderGrid();
    }

    const totalCount = Array.isArray(window.mcpsHubFlatList) ? window.mcpsHubFlatList.length : 31;

    window.createStandardToolView({
        containerId: 'mcps-hub-view',
        title: `Central de MCPs — Enciclopédia Completa (${totalCount} Conectores)`,
        badge: 'Model Context Protocol · Claude Code · Antigravity · Cursor · Kiro',
        icon: '🔌',
        tagline: 'Todos os MCPs essenciais de Código, Testes/QA, Protótipo/Design, Imagens/Vídeos/3D, Especificação, Banco/Cloud e Pesquisa — com instalação, JSON e 3 prompts prontos',
        description: `Catálogo completo com <strong>${totalCount} servidores MCP (Model Context Protocol) oficiais</strong> organizados em <strong>7 domínios</strong>: Código & Docs, Testes/QA & Observabilidade, Protótipo & UI, Imagens/Vídeos/Áudio/3D, Especificação & Gestão Ágil, Banco/Billing/Cloud e Pesquisa/Comunicação. Use o <strong>Painel Visual com Buscador</strong> abaixo ou clique em qualquer MCP para abrir o <strong>Guia de 5 Pilares</strong>, comando oficial <code>claude mcp add</code>, JSON universal e 3 prompts prontos.`,
        themeColor: '#0ea5e9',
        themeGradient: 'linear-gradient(135deg, #082f49 0%, #0f172a 52%, #1e1b4b 100%)',
        itemType: 'MCPs Oficiais',
        pills: [
            { text: '💻 Código & Docs (5)' },
            { text: '🧪 Testes & QA (4)' },
            { text: '🎨 Protótipo & UI (4)' },
            { text: '🖼️ Imagens, Vídeo & 3D (5)' },
            { text: '📋 Specs & Gestão (5)' },
            { text: '🗄️ Banco & Cloud (5)' },
            { text: '🔎 Pesquisa & Slack (3)' }
        ],
        tabs: [
            { id: 'matrix', label: `⚡ Painel Visual & Buscador (${totalCount})` },
            { id: 'all', label: `📚 Guia Completo (${totalCount})` },
            { id: '1. Código', label: '💻 Código & Docs (5)' },
            { id: '2. Testes', label: '🧪 Testes & QA (4)' },
            { id: '3. Protótipo', label: '🎨 Protótipo & UI (4)' },
            { id: '4. Imagens', label: '🖼️ Imagens, Vídeo & 3D (5)' },
            { id: '5. Especificação', label: '📋 Specs & Gestão (5)' },
            { id: '6. Banco', label: '🗄️ Banco & Cloud (5)' },
            { id: '7. Pesquisa', label: '🔎 Pesquisa & Slack (3)' }
        ],
        customTabs: {
            matrix: {
                fullWidth: true,
                render: renderInteractiveMatrix
            }
        },
        data: window.mcpsHubData
    });
}

window.initMcpsHubView = initMcpsHubView;
