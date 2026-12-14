document.addEventListener('DOMContentLoaded', () => {
    initMcpsHubView();
});

function initMcpsHubView() {
    if (typeof window.mcpsHubData === 'undefined' || !window.createStandardToolView) return;

    window.createStandardToolView({
        containerId: 'mcps-hub-view',
        title: 'Central de MCPs — Os 12 Conectores Essenciais',
        badge: 'Model Context Protocol · Claude Code · Antigravity · Cursor · Kiro',
        icon: '🔌',
        tagline: 'Catálogo prático dos 12 MCPs essenciais: o que cada um faz, quando acionar, comandos oficiais de instalação, JSON universal e prompts prontos',
        description: 'Os <strong>12 servidores MCP (Model Context Protocol)</strong> que transformam seu agente de chat isolado em um engenheiro e parceiro de produto conectado ao mundo real: <strong>Context7, Playwright, GitHub, Supabase, Figma, Notion, Sentry, Firecrawl, Stripe, Linear, Vercel e Sequential Thinking</strong>. Clique em qualquer MCP à esquerda para ver o <strong>Guia de 5 Pilares</strong>, comando <code>claude mcp add</code>, JSON padrão e 3 prompts prontos para acionar!',
        themeColor: '#0ea5e9',
        themeGradient: 'linear-gradient(135deg, #082f49 0%, #0f172a 52%, #1e1b4b 100%)',
        itemType: 'MCPs Essenciais',
        pills: [
            { text: '📚 Context7 · 🧠 Sequential Thinking' },
            { text: '🐙 GitHub · ▲ Vercel · 🚨 Sentry' },
            { text: '🎭 Playwright · 🎨 Figma · 🔥 Firecrawl' },
            { text: '🗄️ Supabase · 💳 Stripe' },
            { text: '📝 Notion · 📐 Linear' }
        ],
        tabs: [
            { id: 'all', label: '🌟 Todos os 12 MCPs (12)' },
            { id: '1. Código', label: '💻 Código, Docs & Raciocínio (3)' },
            { id: '2. Browser', label: '🎨 Browser, Scraping & Design (3)' },
            { id: '3. Dados', label: '🗄️ Dados, Pagamentos & Infra (3)' },
            { id: '4. Produto', label: '📋 Produto, Gestão & Erros (3)' },
            { id: 'cheatsheet', label: '⚡ Matriz: Quando Acionar Cada MCP + Setup Rápido' }
        ],
        data: window.mcpsHubData,
        cheatsheetHtml: `
            <div style="padding:10px 20px 40px; background:#fff; min-height:100%; border-radius:12px;">
                <div style="margin-bottom:20px; border-bottom:2px solid #e2e8f0; padding-bottom:14px;">
                    <h2 style="color:#0f172a; margin:0 0 6px 0; display:flex; align-items:center; gap:10px;">
                        <span>⚡</span> Matriz de Decisão: Qual dos 12 MCPs Acionar em Cada Momento?
                    </h2>
                    <p style="color:#64748b; margin:0; font-size:14.5px;">
                        Regra de ouro: <strong>não conecte todos os 12 ao mesmo tempo</strong> em um projeto simples (para não poluir o contexto com centenas de tools). Ative os <strong>3 a 5 MCPs</strong> da etapa em que sua squad está atuando!
                    </p>
                </div>

                <!-- Tabela Matriz dos 12 MCPs -->
                <div style="overflow-x:auto; margin-bottom:22px; border:1px solid #e2e8f0; border-radius:12px;">
                    <table style="width:100%; border-collapse:collapse; font-size:13.2px;">
                        <thead>
                            <tr style="background:#0f172a; color:#f8fafc; text-align:left;">
                                <th style="padding:10px 12px;"># · MCP</th>
                                <th style="padding:10px 12px;">O que faz</th>
                                <th style="padding:10px 12px;">⏰ Quando acionar</th>
                                <th style="padding:10px 12px;">🔌 Tipo / Auth</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr style="border-bottom:1px solid #e2e8f0;"><td style="padding:9px 12px; font-weight:800;">01 · 📚 Context7</td><td style="padding:9px 12px;">Docs oficiais por versão exata da biblioteca</td><td style="padding:9px 12px;">Antes de gerar código com Next.js, React, Supabase, Tailwind, etc.</td><td style="padding:9px 12px;">npx / HTTP · Sem chave obrigatória</td></tr>
                            <tr style="border-bottom:1px solid #e2e8f0; background:#f8fafc;"><td style="padding:9px 12px; font-weight:800;">02 · 🎭 Playwright</td><td style="padding:9px 12px;">Controla navegador real, DOM, console e prints</td><td style="padding:9px 12px;">Validar telas em localhost/TESTE, mobile 390px e criar testes E2E</td><td style="padding:9px 12px;">npx local · Zero chave</td></tr>
                            <tr style="border-bottom:1px solid #e2e8f0;"><td style="padding:9px 12px; font-weight:800;">03 · 🐙 GitHub</td><td style="padding:9px 12px;">PRs, diffs, Issues e logs do GitHub Actions</td><td style="padding:9px 12px;">Abrir/revisar PRs, debugar CI quebrado e triar issues</td><td style="padding:9px 12px;">HTTP · Fine-Grained PAT</td></tr>
                            <tr style="border-bottom:1px solid #e2e8f0; background:#f8fafc;"><td style="padding:9px 12px; font-weight:800;">04 · 🗄️ Supabase</td><td style="padding:9px 12px;">Postgres real, migrations, RLS advisors e tipos TS</td><td style="padding:9px 12px;">Modelar tabelas, checar RLS e gerar tipos do banco</td><td style="padding:9px 12px;">HTTP · OAuth (/mcp) + read_only</td></tr>
                            <tr style="border-bottom:1px solid #e2e8f0;"><td style="padding:9px 12px; font-weight:800;">05 · 🎨 Figma</td><td style="padding:9px 12px;">Frames, variáveis de design e Code Connect</td><td style="padding:9px 12px;">Transformar telas do Figma em código pixel-perfect</td><td style="padding:9px 12px;">HTTP · OAuth (/mcp)</td></tr>
                            <tr style="border-bottom:1px solid #e2e8f0; background:#f8fafc;"><td style="padding:9px 12px; font-weight:800;">06 · 📝 Notion</td><td style="padding:9px 12px;">Lê/cria PRDs, wikis, atas e databases</td><td style="padding:9px 12px;">Transformar PRD em Spec técnica ou publicar Release Notes</td><td style="padding:9px 12px;">HTTP · OAuth (/mcp)</td></tr>
                            <tr style="border-bottom:1px solid #e2e8f0;"><td style="padding:9px 12px; font-weight:800;">07 · 🚨 Sentry</td><td style="padding:9px 12px;">Erros reais de Prod/HML, stack traces e causa raiz</td><td style="padding:9px 12px;">Incidentes 500, triagem pós-deploy e redução de MTTR</td><td style="padding:9px 12px;">HTTP · OAuth (/mcp)</td></tr>
                            <tr style="border-bottom:1px solid #e2e8f0; background:#f8fafc;"><td style="padding:9px 12px; font-weight:800;">08 · 🔥 Firecrawl</td><td style="padding:9px 12px;">Scrape/crawl de sites em Markdown limpo p/ IA</td><td style="padding:9px 12px;">Pesquisa competitiva, coleta de docs e ingestão de RAG</td><td style="padding:9px 12px;">npx · FIRECRAWL_API_KEY</td></tr>
                            <tr style="border-bottom:1px solid #e2e8f0;"><td style="padding:9px 12px; font-weight:800;">09 · 💳 Stripe</td><td style="padding:9px 12px;">Planos, checkout, assinaturas e docs de billing</td><td style="padding:9px 12px;">Implementar pagamentos, webhooks e testar no Sandbox</td><td style="padding:9px 12px;">HTTP · OAuth (/mcp) Sandbox</td></tr>
                            <tr style="border-bottom:1px solid #e2e8f0; background:#f8fafc;"><td style="padding:9px 12px; font-weight:800;">10 · 📐 Linear</td><td style="padding:9px 12px;">Issues, ciclos (sprints), roadmaps e status</td><td style="padding:9px 12px;">Ler critérios do ticket, quebrar épicos e atualizar board</td><td style="padding:9px 12px;">HTTP · OAuth (/mcp)</td></tr>
                            <tr style="border-bottom:1px solid #e2e8f0;"><td style="padding:9px 12px; font-weight:800;">11 · ▲ Vercel</td><td style="padding:9px 12px;">Deployments, build logs, runtime logs e Previews</td><td style="padding:9px 12px;">Corrigir build quebrado e validar Preview URLs de PRs</td><td style="padding:9px 12px;">HTTP · OAuth (/mcp)</td></tr>
                            <tr style="background:#f8fafc;"><td style="padding:9px 12px; font-weight:800;">12 · 🧠 Sequential Thinking</td><td style="padding:9px 12px;">Raciocínio passo a passo revisável e ramificado</td><td style="padding:9px 12px;">Decisões complexas de arquitetura, migrações e bugs difíceis</td><td style="padding:9px 12px;">npx local · Zero chave</td></tr>
                        </tbody>
                    </table>
                </div>

                <!-- Combos prontos por perfil -->
                <div class="ruflo-cheatsheet-card" style="border-left: 4px solid #0ea5e9;">
                    <div class="ruflo-cheatsheet-title">
                        <span>🎯</span> Combos Recomendados por Perfil / Momento (Sem Sobrecarregar o Contexto)
                    </div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(250px, 1fr)); gap:10px; margin-top:10px;">
                        <div style="background:#f0f9ff; border:1px solid #bae6fd; border-radius:10px; padding:12px;">
                            <strong style="color:#0369a1; font-size:13px;">💻 Kit Base do Dev Fullstack (Dia a Dia)</strong>
                            <div style="font-size:12.5px; color:#0c4a6e; margin-top:4px; line-height:1.5;"><code>Context7</code> + <code>GitHub</code> + <code>Playwright</code> + <code>Sequential Thinking</code></div>
                        </div>
                        <div style="background:#f5f3ff; border:1px solid #ddd6fe; border-radius:10px; padding:12px;">
                            <strong style="color:#6d28d9; font-size:13px;">🎨 Kit Frontend &amp; Design System</strong>
                            <div style="font-size:12.5px; color:#4c1d95; margin-top:4px; line-height:1.5;"><code>Figma</code> + <code>Context7</code> + <code>Playwright</code> + <code>Vercel</code></div>
                        </div>
                        <div style="background:#ecfdf5; border:1px solid #a7f3d0; border-radius:10px; padding:12px;">
                            <strong style="color:#065f46; font-size:13px;">🚀 Kit SaaS (Backend + Billing + Prod)</strong>
                            <div style="font-size:12.5px; color:#064e3b; margin-top:4px; line-height:1.5;"><code>Supabase</code> + <code>Stripe (Sandbox)</code> + <code>Sentry</code> + <code>Vercel</code></div>
                        </div>
                        <div style="background:#fff7ed; border:1px solid #fed7aa; border-radius:10px; padding:12px;">
                            <strong style="color:#9a3412; font-size:13px;">🧭 Kit PM / PO &amp; Discovery</strong>
                            <div style="font-size:12.5px; color:#7c2d12; margin-top:4px; line-height:1.5;"><code>Notion</code> + <code>Linear</code> + <code>Firecrawl</code> + <code>Sequential Thinking</code></div>
                        </div>
                    </div>
                </div>

                <!-- Setup em bloco -->
                <div class="ruflo-cheatsheet-card" style="border-left: 4px solid #6366f1;">
                    <div class="ruflo-cheatsheet-title">
                        <span>🚀</span> Comandos Rápidos (Claude Code — Copie Apenas os que Você Usa)
                    </div>
                    <div class="tool-code-container">
                        <div class="tool-code-header">
                            <span>Terminal (Depois rode /mcp no Claude Code para autenticar os remotos via OAuth)</span>
                            <button class="tool-copy-btn" onclick="copyToolCodeSnippet(this)">Copiar</button>
                        </div>
                        <pre class="tool-code-block"><code># Locais via npx (zero chave ou 1 API key)
claude mcp add --scope user context7 -- npx -y @upstash/context7-mcp
claude mcp add --scope user playwright -- npx -y @playwright/mcp@latest
claude mcp add --scope user sequential-thinking -- npx -y @modelcontextprotocol/server-sequential-thinking
claude mcp add --scope user firecrawl -e FIRECRAWL_API_KEY=fc-SUA_CHAVE -- npx -y firecrawl-mcp

# Remotos oficiais via HTTP + OAuth (abra o Claude Code e digite /mcp para logar)
claude mcp add --scope user --transport http figma https://mcp.figma.com/mcp
claude mcp add --scope user --transport http notion https://mcp.notion.com/mcp
claude mcp add --scope user --transport http sentry https://mcp.sentry.dev/mcp
claude mcp add --scope user --transport http stripe https://mcp.stripe.com/
claude mcp add --scope user --transport http linear https://mcp.linear.app/mcp
claude mcp add --scope user --transport http vercel https://mcp.vercel.com
claude mcp add --scope user --transport http supabase "https://mcp.supabase.com/mcp?project_ref=SEU_REF&read_only=true"
claude mcp add --scope user --transport http github https://api.githubcopilot.com/mcp/ --header "Authorization: Bearer SEU_GITHUB_PAT"</code></pre>
                    </div>
                </div>
            </div>
        `
    });
}

window.initMcpsHubView = initMcpsHubView;
