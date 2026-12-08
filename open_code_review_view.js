document.addEventListener('DOMContentLoaded', () => {
    initOpenCodeReviewView();
});

function initOpenCodeReviewView() {
    if (typeof openCodeReviewData === 'undefined' || !window.createStandardToolView) return;

    window.createStandardToolView({
        containerId: 'open-code-review-view',
        title: 'Open Code Review (Alibaba)',
        badge: 'AI Code Review CLI · OpenSSF Gold · 1/9 Tokens',
        icon: '🔍',
        tagline: 'CLI & Skills open-source de Code Review com IA da Alibaba: Engenharia Determinística × Agente (maior precisão com ~1/9 dos tokens)',
        description: 'O <strong>Open Code Review (OCR)</strong> nasceu como o assistente oficial de code review da Alibaba Group (validado por dezenas de milhares de devs em milhões de defeitos reais). Diferente de agentes genéricos que "cortam caminho" em PRs grandes, ele combina <strong>engenharia determinística</strong> (seleção exata de arquivos, Smart File Bundling por sub-agentes, rule matching e módulos externos de posicionamento/reflexão) com um <strong>agente especializado</strong>. Suporta <strong>Modo Nativo</strong> e <strong>Modo Delegação</strong> (usa o próprio modelo do Antigravity, Claude Code ou Cursor sem API key extra!).',
        themeColor: '#6366f1',
        themeGradient: 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 55%, #0c4a6e 100%)',
        githubRepo: 'https://github.com/alibaba/open-code-review',
        itemType: 'OpenCodeReview',
        pills: [
            { text: '⭐ GitHub: alibaba/open-code-review', link: 'https://github.com/alibaba/open-code-review' },
            { text: '🌐 open-codereview.ai', link: 'https://open-codereview.ai' },
            { text: '📊 AACR-Bench (Hugging Face)', link: 'https://huggingface.co/datasets/Alibaba-Aone/aacr-bench' },
            { text: '⚡ ~1/9 dos Tokens vs Agentes Genéricos' },
            { text: '🤝 Modo Delegação (Sem API Key Extra)' },
            { text: '🪐 Antigravity · Claude Code · Cursor · Codex · CI/CD' }
        ],
        tabs: [
            { id: 'all', label: '🌟 Toda a Documentação & Skills (28)' },
            { id: '1. Visão Geral', label: '📘 Visão Geral & Arquitetura (7)' },
            { id: '2. CLI, Regras', label: '⌨️ CLI, Regras & Viewer (7)' },
            { id: '3. Skills, Plugins', label: '🪐 Skills, Plugins & MCP (9)' },
            { id: '4. CI/CD', label: '🚀 CI/CD & Extensões IDE (5)' },
            { id: 'cheatsheet', label: '⚡ Guia Rápido: Instalação, Modos & Comandos' }
        ],
        data: openCodeReviewData,
        cheatsheetHtml: `
            <div style="padding:10px 20px 40px; background:#fff; min-height:100%; border-radius:12px;">
                <div style="margin-bottom:22px; border-bottom:2px solid #e2e8f0; padding-bottom:16px; display:flex; align-items:center; justify-content:space-between; gap:16px; flex-wrap:wrap;">
                    <div>
                        <h2 style="color:#0f172a; margin:0 0 6px 0; display:flex; align-items:center; gap:10px;">
                            <span>🔍</span> Open Code Review (Alibaba) — Guia Rápido de Uso na Squad
                        </h2>
                        <p style="color:#64748b; margin:0; font-size:14.5px; max-width:780px;">
                            Como instalar em 1 minuto, escolher entre <strong>Modo Nativo</strong> e <strong>Modo Delegação (sem chave extra)</strong> e plugar direto no seu fluxo de Pull Requests e CI/CD.
                        </p>
                    </div>
                    <img src="open-code-review/imgs/logo-core.svg" alt="Open Code Review Logo" style="height:56px; width:auto;" />
                </div>

                <!-- Destaques & Benchmark -->
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:16px; margin-bottom:20px;">
                    <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:14px;">
                        <div style="font-weight:800; color:#1e1b4b; font-size:14px; margin-bottom:8px;">✨ Arquitetura Híbrida (Destaques Oficiais)</div>
                        <img src="open-code-review/imgs/highlights-en.png" alt="Open Code Review Highlights" style="width:100%; height:auto; border-radius:8px; border:1px solid #e2e8f0;" />
                    </div>
                    <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:14px;">
                        <div style="font-weight:800; color:#0c4a6e; font-size:14px; margin-bottom:8px;">📊 AACR-Bench (50 repos · 200 PRs · ~1/9 dos Tokens)</div>
                        <img src="open-code-review/imgs/benchmark-en.png" alt="Open Code Review Benchmark" style="width:100%; height:auto; border-radius:8px; border:1px solid #e2e8f0;" />
                    </div>
                </div>

                <!-- 1. Instalação -->
                <div class="ruflo-cheatsheet-card" style="border-left: 4px solid #6366f1;">
                    <div class="ruflo-cheatsheet-title">
                        <span>🚀</span> 1. Instalação Rápida (Requer Git &gt;= 2.41)
                    </div>
                    <p style="color:#475569; font-size:14px; margin-bottom:12px;">
                        Instale a CLI global <code>ocr</code> e adicione as skills oficiais diretamente no Antigravity, Claude Code, Cursor, Codex ou Kimi Code:
                    </p>
                    <div class="tool-code-container">
                        <div class="tool-code-header">
                            <span>Terminal (Windows / macOS / Linux)</span>
                            <button class="tool-copy-btn" onclick="copyToolCodeSnippet(this)">Copiar</button>
                        </div>
                        <pre class="tool-code-block"><code># 1) Instalar a CLI global "ocr"
npm install -g @alibaba-group/open-code-review

# 2) Instalar as Agent Skills no seu projeto (Antigravity, Claude Code, Cursor, Codex, Kimi)
npx skills add alibaba/open-code-review

# 3) Configurar provider/modelo (apenas para Modo Nativo — pule se usar Modo Delegação!)
ocr config provider
ocr config model</code></pre>
                    </div>
                </div>

                <!-- 2. Modo Nativo vs Modo Delegação -->
                <div class="ruflo-cheatsheet-card" style="border-left: 4px solid #0ea5e9;">
                    <div class="ruflo-cheatsheet-title">
                        <span>🤝</span> 2. Modo Nativo vs. Modo Delegação (Sem API Key Extra!)
                    </div>
                    <div style="overflow-x:auto; margin-bottom:12px;">
                        <table style="width:100%; border-collapse:collapse; font-size:13.5px;">
                            <thead>
                                <tr style="background:#f1f5f9; text-align:left;">
                                    <th style="padding:9px 12px; border-bottom:2px solid #cbd5e1;">Critério</th>
                                    <th style="padding:9px 12px; border-bottom:2px solid #cbd5e1;">⚡ Modo Nativo (<code>open-code-review</code>)</th>
                                    <th style="padding:9px 12px; border-bottom:2px solid #cbd5e1;">🤝 Modo Delegação (<code>open-code-review-delegate</code>)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td style="padding:8px 12px; border-bottom:1px solid #e2e8f0;"><strong>Quem faz o review?</strong></td>
                                    <td style="padding:8px 12px; border-bottom:1px solid #e2e8f0;">Pipeline nativo completo e sub-agentes do OCR</td>
                                    <td style="padding:8px 12px; border-bottom:1px solid #e2e8f0;">Seu agente host (Antigravity, Claude Code, Cursor) seguindo os guardrails do OCR</td>
                                </tr>
                                <tr>
                                    <td style="padding:8px 12px; border-bottom:1px solid #e2e8f0;"><strong>API Key separada?</strong></td>
                                    <td style="padding:8px 12px; border-bottom:1px solid #e2e8f0;">Sim (configurada em <code>ocr config provider</code>)</td>
                                    <td style="padding:8px 12px; border-bottom:1px solid #e2e8f0;"><strong>Não!</strong> Usa a autenticação/assinatura que você já tem no agente</td>
                                </tr>
                                <tr>
                                    <td style="padding:8px 12px;"><strong>Quando escolher?</strong></td>
                                    <td style="padding:8px 12px;">CI/CD (GitHub Actions/GitLab), máxima precisão e menor custo em escala</td>
                                    <td style="padding:8px 12px;">Uso local rápido na IDE sem precisar cadastrar outra chave de API</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- 3. Comandos Principais do Dia a Dia -->
                <div class="ruflo-cheatsheet-card" style="border-left: 4px solid #10b981;">
                    <div class="ruflo-cheatsheet-title">
                        <span>⌨️</span> 3. Comandos Essenciais para Devs &amp; Code Review de PRs
                    </div>
                    <p style="color:#475569; font-size:14px; margin-bottom:12px;">
                        Encaixa perfeitamente antes de o <strong>Dev 1</strong> abrir o Pull Request (auto-review local) e para o <strong>Dev 2</strong> acelerar o Code Review sem deixar passar bugs críticos:
                    </p>
                    <div class="tool-code-container">
                        <div class="tool-code-header">
                            <span>Comandos CLI ocr (Diff, Branches, Full Scan &amp; Delegação)</span>
                            <button class="tool-copy-btn" onclick="copyToolCodeSnippet(this)">Copiar</button>
                        </div>
                        <pre class="tool-code-block"><code># Revisar todas as alterações locais (staged, unstaged e untracked) antes do commit/PR
ocr review

# Revisar tudo o que mudou na sua branch em relação à branch "teste" ou "main"
ocr review --from teste
ocr review --from main --to feat/AB-1234-checkout-pix

# Revisar um commit específico
ocr review --commit abc123

# Auditoria completa de arquivos/pastas inteiras (sem precisar de git diff!)
ocr scan --path src/services

# Salvar resultado estruturado em JSON (ótimo para automações e agentes)
ocr review --format json --output review-result.json

# Modo Delegação (sem API key extra — prepara seleção de arquivos e regras p/ seu agente)
ocr delegate preview
ocr delegate rule src/main.go src/handler.go

# Abrir o Session Viewer no navegador para revisar achados e marcar como "fixed"
ocr session list</code></pre>
                    </div>
                </div>

                <!-- 4. Por que não usar apenas um prompt genérico? -->
                <div class="ruflo-cheatsheet-card" style="border-left: 4px solid #f59e0b;">
                    <div class="ruflo-cheatsheet-title">
                        <span>🧠</span> 4. Por que Engenharia Determinística × Agente vence Prompts Genéricos?
                    </div>
                    <ul style="color:#334155; font-size:14px; line-height:1.65; margin:0; padding-left:20px;">
                        <li><strong>Zero "atalhos" em PRs grandes:</strong> seleção determinística garante que nenhum arquivo crítico seja pulado.</li>
                        <li><strong>Smart File Bundling:</strong> agrupa arquivos correlatos (ex.: back + testes ou i18n) em sub-agentes isolados com execução paralela.</li>
                        <li><strong>Regras por caminho (<code>.opencodereview/rule.json</code>):</strong> injeta apenas as regras pertinentes a cada arquivo, reduzindo ruído e falsos positivos.</li>
                        <li><strong>Módulos externos de Posicionamento &amp; Reflexão:</strong> impede "position drift" (comentário apontando para linha errada) e valida o achado antes de publicar no PR.</li>
                    </ul>
                </div>
            </div>
        `
    });
}

window.initOpenCodeReviewView = initOpenCodeReviewView;
