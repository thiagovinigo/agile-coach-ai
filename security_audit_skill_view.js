document.addEventListener('DOMContentLoaded', () => {
    initSecurityAuditSkillView();
});

function initSecurityAuditSkillView() {
    if (typeof securityAuditSkillData === 'undefined' || !window.createStandardToolView) return;

    window.createStandardToolView({
        containerId: 'security-audit-skill-view',
        title: 'Security Audit Skill (Cloudflare)',
        badge: 'Cloudflare Official · MIT · 6-Phase Adversarial Harness',
        icon: '🛡️',
        tagline: 'Skill oficial da Cloudflare que transforma seu agente de código em um auditor adversarial de segurança em 6 fases com validação independente',
        description: 'A <strong>Security Audit Skill</strong> é o ponto de partida open-source que originou o <strong>Vulnerability Discovery Harness da Cloudflare</strong>. Ela orquestra sub-agentes isolados em <strong>6 fases determinísticas</strong> — Reconhecimento (<code>coverage-ledger.json</code>), Caça guiada por cobertura em <strong>11 classes de ataque</strong> (Web/Auth, AI/LLM, Cloud, Multi-Tenant, Supply Chain, DoS, Memória, IPC), <strong>Validação Adversarial</strong> (o agente que verifica nunca é o que achou!), Saída Estruturada validada por schema JSON, Verificação Independente de Provas e Relatórios neutros (<code>REPORT.md</code>).',
        themeColor: '#f97316',
        themeGradient: 'linear-gradient(135deg, #431407 0%, #0f172a 55%, #7c2d12 100%)',
        githubRepo: 'https://github.com/cloudflare/security-audit-skill',
        itemType: 'CloudflareSecurityAudit',
        pills: [
            { text: '⭐ GitHub: cloudflare/security-audit-skill', link: 'https://github.com/cloudflare/security-audit-skill' },
            { text: '📝 Blog Cloudflare: Vulnerability Harness', link: 'https://blog.cloudflare.com/build-your-own-vulnerability-harness' },
            { text: '⚔️ 11 Classes de Ataque (Web · Auth · AI/LLM · Cloud · CI/CD)' },
            { text: '⚖️ Validação Adversarial (Zero Falsos Positivos)' },
            { text: '✅ Validadores Zero-Dependência (Node.js)' },
            { text: '🔄 Runs Aditivos & Cobertura Determinística' }
        ],
        tabs: [
            { id: 'all', label: '🌟 Todos os Arquivos & Playbooks (21)' },
            { id: '1. Core', label: '🛡️ Core & 6 Fases (5)' },
            { id: '2. Web, Auth', label: '⚔️ Web, Auth, IA & Supply Chain (5)' },
            { id: '3. Cloud', label: '☁️ Cloud, Dados & Protocolos (6)' },
            { id: '4. Schema', label: '📐 Schema & Validadores (5)' },
            { id: 'cheatsheet', label: '⚡ Guia Rápido: 6 Fases, Veredictos & Comandos' }
        ],
        data: securityAuditSkillData,
        cheatsheetHtml: `
            <div style="padding:10px 20px 40px; background:#fff; min-height:100%; border-radius:12px;">
                <div style="margin-bottom:22px; border-bottom:2px solid #e2e8f0; padding-bottom:16px;">
                    <h2 style="color:#0f172a; margin:0 0 6px 0; display:flex; align-items:center; gap:10px;">
                        <span>🛡️</span> Cloudflare Security Audit Skill — Arquitetura das 6 Fases &amp; Uso Prático
                    </h2>
                    <p style="color:#64748b; margin:0; font-size:14.5px;">
                        Transforme seu agente (Antigravity, Claude Code, Codex, Cursor) em um auditor adversarial rigoroso com cobertura determinística e zero alucinação de severidade.
                    </p>
                </div>

                <!-- 1. Instalação e Comandos -->
                <div class="ruflo-cheatsheet-card" style="border-left: 4px solid #f97316;">
                    <div class="ruflo-cheatsheet-title">
                        <span>🚀</span> 1. Instalação &amp; Invocação no Agente (Requer Node.js + Sub-Agentes Paralelos)
                    </div>
                    <p style="color:#475569; font-size:14px; margin-bottom:12px;">
                        Instale a skill via Skills CLI (no projeto ou globalmente com <code>--global</code>) e peça diretamente no chat do seu agente:
                    </p>
                    <div class="tool-code-container">
                        <div class="tool-code-header">
                            <span>Instalação CLI + Prompts de Ativação</span>
                            <button class="tool-copy-btn" onclick="copyToolCodeSnippet(this)">Copiar</button>
                        </div>
                        <pre class="tool-code-block"><code># Instalar no projeto atual
npx skills add https://github.com/cloudflare/security-audit-skill --skill security-audit

# Ou instalar globalmente para todos os seus repositórios
npx skills add https://github.com/cloudflare/security-audit-skill --skill security-audit --global

# Exemplos de prompt no seu agente (ativa automaticamente):
security audit this codebase
find security vulnerabilities in ./src
do a security review, output to ~/audits/my-project</code></pre>
                    </div>
                </div>

                <!-- 2. Pipeline das 6 Fases -->
                <div class="ruflo-cheatsheet-card" style="border-left: 4px solid #0284c7;">
                    <div class="ruflo-cheatsheet-title">
                        <span>🔄</span> 2. As 6 Fases do Harness Adversarial da Cloudflare
                    </div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:10px; margin-top:10px;">
                        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:12px;">
                            <div style="font-weight:800; color:#0284c7; font-size:13px;">FASE 1 · Reconhecimento</div>
                            <div style="font-size:13px; color:#334155; margin-top:4px; line-height:1.45;">Mapeia fronteiras de confiança, superfícies de entrada e gera <code>architecture.md</code> + <code>coverage-ledger.json</code> determinístico.</div>
                        </div>
                        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:12px;">
                            <div style="font-weight:800; color:#7c3aed; font-size:13px;">FASE 2 · Caça Guiada por Cobertura</div>
                            <div style="font-size:13px; color:#334155; margin-top:4px; line-height:1.45;">Dispara sub-agentes caçadores isolados em 11 classes de ataque + <em>coverage critics</em> para eliminar pontos cegos.</div>
                        </div>
                        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:12px;">
                            <div style="font-weight:800; color:#dc2626; font-size:13px;">FASE 3 · Validação Adversarial</div>
                            <div style="font-size:13px; color:#334155; margin-top:4px; line-height:1.45;">Cada candidato vai para um <strong>agente verificador novo</strong> cuja missão é tentar <strong>refutar</strong> o achado (zero viés de confirmação!).</div>
                        </div>
                        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:12px;">
                            <div style="font-weight:800; color:#d97706; font-size:13px;">FASE 4 · Saída Estruturada</div>
                            <div style="font-size:13px; color:#334155; margin-top:4px; line-height:1.45;">Grava <code>findings.json</code> com os 3 veredictos e valida com <code>validate-findings.cjs</code> contra <code>report-schema.json</code>.</div>
                        </div>
                        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:12px;">
                            <div style="font-weight:800; color:#059669; font-size:13px;">FASE 5 · Verificação Independente</div>
                            <div style="font-size:13px; color:#334155; margin-top:4px; line-height:1.45;">Agentes independentes conferem todas as citações de código-fonte. Substituições relevantes exigem novo verificador.</div>
                        </div>
                        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:12px;">
                            <div style="font-weight:800; color:#0f172a; font-size:13px;">FASE 6 · Relatórios Neutros</div>
                            <div style="font-size:13px; color:#334155; margin-top:4px; line-height:1.45;">Gera <code>REPORT.md</code>, <code>FINDINGS-DETAIL.md</code> e <code>NEEDS-VALIDATION.md</code> 100% derivados dos registros validados.</div>
                        </div>
                    </div>
                </div>

                <!-- 3. Os 3 Veredictos e 5 Princípios -->
                <div class="ruflo-cheatsheet-card" style="border-left: 4px solid #10b981;">
                    <div class="ruflo-cheatsheet-title">
                        <span>⚖️</span> 3. Os 3 Veredictos Oficiais &amp; Princípios Anti-Alucinação
                    </div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:10px; margin-bottom:14px;">
                        <div style="background:#ecfdf5; border:1px solid #a7f3d0; border-radius:10px; padding:11px;">
                            <strong style="color:#065f46; font-size:13px;">✅ confirmed</strong>
                            <div style="font-size:12.5px; color:#065f46; margin-top:3px;">Quebra comprovada de fronteira de confiança com trace completo no código-fonte e impacto real observado.</div>
                        </div>
                        <div style="background:#fffbeb; border:1px solid #fde68a; border-radius:10px; padding:11px;">
                            <strong style="color:#92400e; font-size:13px;">🟡 needs_validation</strong>
                            <div style="font-size:12.5px; color:#92400e; margin-top:3px;">Pista sólida ancorada no código, mas com um fato exato pendente (sem inventar severidade até confirmar!).</div>
                        </div>
                        <div style="background:#fff1f2; border:1px solid #fecdd3; border-radius:10px; padding:11px;">
                            <strong style="color:#9f1239; font-size:13px;">❌ rejected</strong>
                            <div style="font-size:12.5px; color:#9f1239; margin-top:3px;">Candidato refutado pelo verificador adversarial — registrado para evitar re-reportar em runs futuros.</div>
                        </div>
                    </div>
                    <ul style="color:#334155; font-size:13.5px; line-height:1.65; margin:0; padding-left:20px;">
                        <li><strong>Validação adversarial obrigatória:</strong> o agente que valida nunca é o mesmo que encontrou o achado.</li>
                        <li><strong>Severidade exige impacto real:</strong> probabilidade × impacto, não desvio cosmético de checklist.</li>
                        <li><strong>Defesa em profundidade ≠ vulnerabilidade:</strong> se a Camada A bloqueia o ataque, a ausência da Camada B é nota de hardening.</li>
                        <li><strong>Runs múltiplos são aditivos:</strong> rodar 2x–3x sobre o mesmo repo reutiliza o ledger anterior e encontra ~2x mais vulnerabilidades reais!</li>
                    </ul>
                </div>
            </div>
        `
    });
}

window.initSecurityAuditSkillView = initSecurityAuditSkillView;
