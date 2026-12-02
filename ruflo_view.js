// Modern Unified Tool-View for Ruflo (Claude-Flow V3) — 160 Modules + Memorex + Cheatsheet
document.addEventListener('DOMContentLoaded', () => {
    initRufloView();
});

window.copyRufloSnippet = function (btn) {
    if (typeof window.copyToolCodeSnippet === 'function') {
        window.copyToolCodeSnippet(btn);
    }
};

function initRufloView() {
    const container = document.getElementById('ruflo-view');
    if (!container || typeof rufloData === 'undefined' || typeof window.createStandardToolView !== 'function') return;

    const cheatsheetHtml = `
        <div style="padding:10px 20px 40px; background:#fff; min-height:100%; border-radius:12px;">
            <div style="margin-bottom:24px; border-bottom:2px solid #e2e8f0; padding-bottom:16px;">
                <h2 style="color:#0f172a; margin:0 0 6px 0;">⚡ Terminal &amp; Receitas de Swarm — Ruflo V3</h2>
                <p style="color:#64748b; margin:0; font-size:15px;">Comandos oficiais de instalação, MCP Server, Swarms multi-agente e memória vetorial AgentDB.</p>
            </div>

            <div class="ruflo-cheatsheet-card" style="border-left:4px solid #0284c7;">
                <div class="ruflo-cheatsheet-title">💻 1. Instalação no Claude Code (Plugin Marketplace)</div>
                <div class="tool-code-container">
                    <div class="tool-code-header"><span>Claude Code Shell</span><button class="tool-copy-btn" onclick="copyToolCodeSnippet(this)">Copiar Bloco</button></div>
                    <pre class="tool-code-block"><code>/plugin marketplace add ruvnet/ruflo
/plugin install ruflo-core@ruflo
/plugin install ruflo-console@ruflo
/plugin install ruflo-mods@ruflo
/reload-plugins
/ruflo</code></pre>
                </div>
            </div>

            <div class="ruflo-cheatsheet-card" style="border-left:4px solid #38bdf8;">
                <div class="ruflo-cheatsheet-title">⚙️ 2. Inicialização do Servidor MCP &amp; Setup Wizard</div>
                <div class="tool-code-container">
                    <div class="tool-code-header"><span>Terminal / Bash</span><button class="tool-copy-btn" onclick="copyToolCodeSnippet(this)">Copiar</button></div>
                    <pre class="tool-code-block"><code>npx ruflo@latest init wizard
npx -y ruflo@latest mcp start
npx ruflo tui</code></pre>
                </div>
            </div>

            <div class="ruflo-cheatsheet-card" style="border-left:4px solid #8b5cf6;">
                <div class="ruflo-cheatsheet-title">🐝 3. Receita: Swarm de Desenvolvimento (5 Agentes Coordenados)</div>
                <div class="tool-code-container">
                    <div class="tool-code-header"><span>Terminal / Bash</span><button class="tool-copy-btn" onclick="copyToolCodeSnippet(this)">Copiar Bloco</button></div>
                    <pre class="tool-code-block"><code>npx ruflo swarm init --topology hierarchical --max-agents 8
npx ruflo agent spawn --type coordinator --name coord-lead
npx ruflo agent spawn --type coder --name coder-backend
npx ruflo agent spawn --type coder --name coder-frontend
npx ruflo agent spawn --type tester --name qa-tester
npx ruflo agent spawn --type reviewer --name code-reviewer
npx ruflo swarm start --objective "Implementar autenticação JWT e rotas protegidas" --strategy development</code></pre>
                </div>
            </div>

            <div class="ruflo-cheatsheet-card" style="border-left:4px solid #10b981;">
                <div class="ruflo-cheatsheet-title">💾 4. Comandos de Memória Vetorial &amp; Aprendizado Contínuo</div>
                <div class="tool-code-container">
                    <div class="tool-code-header"><span>Terminal / Bash</span><button class="tool-copy-btn" onclick="copyToolCodeSnippet(this)">Copiar</button></div>
                    <pre class="tool-code-block"><code>npx ruflo memory search --query "auth security jwt tokens"
npx ruflo memory store --key "jwt-refresh-flow" --value "Refresh token em cookie httpOnly + CSRF double submit" --namespace patterns
npx ruflo memory list --namespace patterns</code></pre>
                </div>
            </div>

            <div class="ruflo-cheatsheet-card" style="background:#eff6ff; border:1px solid #bfdbfe; border-left:4px solid #1d4ed8;">
                <div class="ruflo-cheatsheet-title" style="color:#1d4ed8;">🚨 5. Regra Fundamental de Divisão de Trabalho</div>
                <p style="color:#1e40af; font-size:14.5px; line-height:1.6; margin:0;">
                    <strong>Ruflo = Ledger &amp; Coordenação</strong> (rastreia estado, gerencia memória, emite eventos).<br>
                    <strong>Codex / Claude Code = Executor</strong> (escreve código, roda testes, edita arquivos).
                </p>
            </div>
        </div>
    `;

    window.createStandardToolView({
        containerId: 'ruflo-view',
        kbColorKey: 'ruflo-view',
        enablePerItemInfographic: true,
        title: 'Ruflo (Claude-Flow V3)',
        badge: 'Agent Meta-Harness',
        icon: '🌊',
        tagline: 'Enterprise Multi-Agent Swarms · Self-Learning Vector Memory · 47 Plugins · 100+ Agentes',
        description: 'O <strong>Ruflo</strong> é a camada de execução e harness meta-agêntico construído em torno do <strong>Claude Code</strong> e <strong>OpenAI Codex</strong>: swarms hierárquicos/mesh, memória vetorial AgentDB HNSW / RuVector, metodologia SPARC e consenso PBFT/Raft — agora com <strong>Estúdio Memorex</strong>.',
        themeColor: '#0284c7',
        themeGradient: 'linear-gradient(135deg, #092c4c 0%, #0f172a 60%, #1e1b4b 100%)',
        githubRepo: 'https://github.com/ruvnet/ruflo',
        commandPrefix: 'npx ruflo',
        itemType: 'Ruflo (Claude-Flow)',
        pills: [
            { text: '⭐ GitHub: ruvnet/ruflo', link: 'https://github.com/ruvnet/ruflo' },
            { text: '📦 npx ruflo@latest init wizard', copyText: 'npx ruflo@latest init wizard' },
            { text: '🧩 47 Plugins Oficiais' },
            { text: '🤖 100+ Agentes Especializados' },
            { text: '🧠 RuVector ONNX + FlashAttention-3' }
        ],
        tabs: [
            { id: 'all', label: '🌟 Todos os Módulos (160)' },
            { id: 'memorex', label: '🧠 Infográfico & Memorex' },
            { id: 'guides', label: '📖 Guias & Conceitos (6)' },
            { id: 'plugins', label: '🧩 Catálogo de Plugins (47)' },
            { id: 'agents', label: '🤖 Agentes Especializados (107)' },
            { id: 'cheatsheet', label: '⚡ Terminal & Receitas de Swarm' }
        ],
        tabFilterMatch: (categoryName, filter) => {
            if (filter === 'guides') return categoryName.includes('VISÃO GERAL') || categoryName.includes('GUIAS');
            if (filter === 'plugins') return categoryName.startsWith('PLUGINS:');
            if (filter === 'agents') return categoryName.startsWith('AGENTES:');
            return true;
        },
        data: rufloData,
        cheatsheetHtml
    });

    window.renderRufloView = function (viewId) {
        if (viewId === 'ruflo-view' && !container.innerHTML) {
            initRufloView();
        }
    };
}

window.initRufloView = initRufloView;
