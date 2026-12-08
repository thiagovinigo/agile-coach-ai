// Modern Tool-View for Templates Oficiais (.md) — Live Markdown Preview + Download + Memorex
document.addEventListener('DOMContentLoaded', () => {
    if (typeof window.createStandardToolView !== 'function') return;

    window.createStandardToolView({
        containerId: 'templates-view',
        kbColorKey: 'templates-view',
        enablePerItemInfographic: true,
        title: 'Templates Oficiais & Biblioteca de Downloads',
        badge: '10 Markdown (.md) + 85+ Arquivos (.xlsx · .pptx · .pdf · .png · .docx)',
        icon: '📄',
        tagline: 'Templates em Markdown (.md) prontos para versionar no Git + biblioteca completa de planilhas Excel, dashboards PowerPoint, PDFs e boards visuais',
        description: 'Além dos <strong>10 templates oficiais em Markdown</strong> (CLAUDE.md, PRD, SPEC, User Stories, RFC, ADR, QA, Security, RCA e SKILL.md), agora você tem a aba <strong>📦 Biblioteca de Downloads</strong> reunindo todas as <strong>planilhas (.xlsx), dashboards (.pptx), playbooks (.pdf), docs (.docx) e boards (.png)</strong> de todos os temas do portal em um só lugar.',
        themeColor: '#0078d4',
        themeGradient: 'linear-gradient(135deg, #0c4a6e 0%, #0f172a 58%, #1e3a8a 100%)',
        itemType: 'Templates & Downloads',
        commandPrefix: 'cp',
        pills: [
            { text: '📦 85+ Arquivos (.xlsx · .pptx · .pdf · .png · .docx)' },
            { text: '📄 10 Templates Markdown (.md)' },
            { text: '⬇️ Download Direto em 1 Clique' },
            { text: '🤖 LLM-Friendly (CLAUDE.md & SKILL.md)' }
        ],
        tabs: [
            { id: 'biblioteca', label: '📦 Biblioteca de Downloads (.xlsx / .pptx / .pdf / .png)' },
            { id: 'all', label: '📄 Templates Markdown (.md) (10)' },
            { id: 'memorex', label: '🧠 Infográfico & Memorex' },
            { id: '1. IA', label: '🤖 Cultura de IA (2)' },
            { id: '2. Produto', label: '🎯 Produto & Ágil (3)' },
            { id: '3. Engenharia', label: '🏗️ Engenharia (2)' },
            { id: '4. Qualidade', label: '🛡️ Qualidade & RCA (3)' },
            { id: 'cheatsheet', label: '🧭 Quando Usar Cada Template' }
        ],
        customTabs: {
            biblioteca: {
                fullWidth: true,
                render: (targetEl) => window.renderAllPortalDownloadsHub && window.renderAllPortalDownloadsHub(targetEl, { themeColor: '#0078d4' })
            }
        },
        data: {
            '1. IA & Skills (LLM-Friendly)': [
                {
                    id: 'tpl-claude-md',
                    title: 'CLAUDE.md / IA Core',
                    icon: '🤖',
                    description: 'Instruções base de comportamento, regras e convenções do projeto para os agentes (Flowgrammers & ECC).',
                    path: 'templates/CLAUDE.md'
                },
                {
                    id: 'tpl-skill-md',
                    title: 'Agente IA (SKILL.md)',
                    icon: '🎒',
                    description: 'Padrão skillsmp: Metadados, guard rails e instruções para definir o escopo de atuação autônoma de LLMs.',
                    path: 'templates/skill.md'
                }
            ],
            '2. Produto & Agilidade': [
                {
                    id: 'tpl-prd',
                    title: 'PRD (Product Requirements Document)',
                    icon: '📋',
                    description: 'Padrão Produto: Como mapear problemas, audiência, limites e métricas ANTES de codar.',
                    path: 'templates/prd.md'
                },
                {
                    id: 'tpl-storys',
                    title: 'User Stories (STORYS.md)',
                    icon: '🧩',
                    description: 'Padrão Ágil: Como fatiar épicos em histórias de BDD com critérios de aceite e DoD.',
                    path: 'templates/storys.md'
                },
                {
                    id: 'tpl-rfc',
                    title: 'Request for Comments (RFC)',
                    icon: '💬',
                    description: 'Padrão Engenharia: Proposições assíncronas para mudanças de infra ou tecnologia, fomentando discussão sem culpas.',
                    path: 'templates/rfc.md'
                }
            ],
            '3. Engenharia & Arquitetura': [
                {
                    id: 'tpl-spec',
                    title: 'Especificação Técnica (SPEC)',
                    icon: '📐',
                    description: 'Padrão Engenharia: Detalhamento de arquitetura, contratos de API e restrições.',
                    path: 'templates/spec.md'
                },
                {
                    id: 'tpl-adr',
                    title: 'Decisão Arquitetural (ADR)',
                    icon: '🏛️',
                    description: 'Registro definitivo de escolhas de arquitetura que ditarão o rumo do software e seus trade-offs.',
                    path: 'templates/arquitetural.md'
                }
            ],
            '4. Qualidade, Segurança & Incidentes': [
                {
                    id: 'tpl-qa',
                    title: 'Plano de Qualidade (QA)',
                    icon: '🧪',
                    description: 'Estratégia de validação: Testes, mitigação de risco e critérios de release/go-no-go.',
                    path: 'templates/qa.md'
                },
                {
                    id: 'tpl-security',
                    title: 'Revisão de Segurança (OWASP)',
                    icon: '🔒',
                    description: 'Checklist restrito de InfoSec para proteção de dados, acessos e auditoria (OWASP).',
                    path: 'templates/security.md'
                },
                {
                    id: 'tpl-rca',
                    title: 'Post-mortem / Incidente (RCA)',
                    icon: '🩺',
                    description: 'Cultura blameless: Investigação profunda (5 Porquês) para aprender e prevenir problemas críticos em produção.',
                    path: 'templates/rca.md'
                }
            ]
        },
        cheatsheetHtml: `
            <div style="padding:16px 24px 40px; background:#fff; border-radius:12px;">
                <h2 style="color:#0f172a; margin:0 0 12px 0;">🧭 Quando Usar Cada Template Oficial</h2>
                <p style="color:#475569; margin:0 0 20px 0;">Fluxo completo do Discovery à Produção com cultura LLM-Friendly:</p>
                <div class="ruflo-cheatsheet-card" style="border-left:4px solid #0078d4;">
                    <div class="ruflo-cheatsheet-title">🗺️ Sequência Recomendada no Repositório</div>
                    <pre class="tool-code-block"><code>1. Produto &amp; Agilidade : PRD.md (O quê/Por quê) → RFC.md (Debate) → STORYS.md (Fatias BDD)
2. Engenharia          : arquitetural.md (ADR / Trade-offs) → spec.md (Contratos &amp; APIs)
3. Qualidade Contínua  : qa.md (Release Gate) → security.md (OWASP) → rca.md (Post-mortem Blameless)
4. Cultura de IA       : CLAUDE.md (Regras na raiz do repo) + skill.md (Agentes reutilizáveis)</code></pre>
                </div>
            </div>
        `
    });
});
