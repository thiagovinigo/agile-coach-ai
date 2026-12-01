function initAidlcView() {
    const data = typeof aidlcData !== 'undefined' ? aidlcData : window.aidlcData;
    if (!data || !window.createStandardToolView) return;

    window.createStandardToolView({
        containerId: 'aidlc-view',
        title: 'AIDLC — AI Development Life Cycle',
        badge: 'Fonte Oficial Verificada · aidlc.guru/learn',
        icon: '🔄',
        tagline: 'AI-Native Software Delivery: 5 Fases (Analyze → Ideate → Develop → Launch → Curate), 4 Hábitos Perenes, Scrum/Kanban com Agentes e Plano de 5 Dias',
        description: 'Trilha de formação estruturada diretamente a partir da documentação oficial do <strong>aidlc.guru</strong>. Ensina como evoluir de <em>Assistant</em> para <em>Agents</em> e <em>Multi-Agents</em> com governança, <strong>Context Engineering</strong>, <strong>ACDD (Given/When/Then)</strong>, <strong>Mutation Score</strong>, <strong>Verification Tax</strong> no Scrum/Kanban e o comparativo honesto entre <strong>AIDLC</strong> e <strong>AWS AI-DLC</strong>.',
        themeColor: '#6366f1',
        themeGradient: 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 58%, #312e81 100%)',
        githubRepo: 'https://aidlc.guru/learn/',
        itemType: 'AIDLC',
        pills: [
            { text: '🎬 Vídeo-Aula Bilíngue (12 Slides)' },
            { text: '🌐 Fonte Oficial: aidlc.guru/learn', link: 'https://aidlc.guru/learn/' },
            { text: '🔄 5 Fases: A · I · D · L · C' },
            { text: '🧪 ACDD + Tests First + Mutation Score' },
            { text: '⚖️ AIDLC vs. AWS AI-DLC' },
            { text: '🤝 Integrado a Scrum & Kanban' }
        ],
        tabs: [
            { id: 'all', label: '🌟 Formação Completa (14)' },
            { id: '0. Vídeo-Aula', label: '🎬 Vídeo-Aula Narrada (1)' },
            { id: '1. Fundamentos', label: '🧠 Fundamentos & 4 Hábitos (3)' },
            { id: '2. As 5 Fases', label: '🔄 Deep Dive A·I·D·L·C (5)' },
            { id: '3. Agilidade', label: '🤝 Scrum, Kanban & AWS AI-DLC (3)' },
            { id: '4. Plano Prático', label: '🚀 Plano 5 Dias & Cheatsheet (2)' },
            { id: 'cheatsheet', label: '📋 Cheatsheet Rápido: Gates & Plano de 5 Dias' }
        ],
        data: data,
        cheatsheetHtml: `
            <div style="padding:10px 20px 40px; background:#fff; min-height:100%; border-radius:12px;">
                <div style="margin-bottom:24px; border-bottom:2px solid #e2e8f0; padding-bottom:16px;">
                    <h2 style="color:#0f172a; margin:0 0 6px 0; display:flex; align-items:center; gap:10px;">
                        <span>🔄</span> AIDLC Cheatsheet — As 5 Fases, Gates e Sua Primeira Semana
                    </h2>
                    <p style="color:#64748b; margin:0; font-size:15px;">
                        Fonte primária verificada: <a href="https://aidlc.guru/learn/" target="_blank">aidlc.guru/learn</a> &amp; <a href="https://aidlc.guru/cheatsheet/" target="_blank">aidlc.guru/cheatsheet</a>.
                    </p>
                </div>

                <div class="ruflo-cheatsheet-card" style="border-left: 4px solid #6366f1;">
                    <div class="ruflo-cheatsheet-title"><span>🔄</span> Mapa Rápido das 5 Fases (A · I · D · L · C)</div>
                    <pre class="tool-code-block"><code>1. ANALYZE  → Requisitos, pesquisa, riscos        | Artefato: Brief + Ticket Contract (Given/When/Then + Risk Tier)
2. IDEATE   → Arquitetura, diagramas, APIs        | Artefato: Technical Spec + ADRs + Plan Approval humano
3. DEVELOP  → Agentes, testes antes do código     | Artefato: Failing Tests → Código → Diff revisado por humano
4. LAUNCH   → Full suite, Mutation Score, CI/CD   | Artefato: Release validada + Smoke Tests + Plano de Rollback
5. CURATE   → Logs, causa raiz, docs, regras      | Artefato: Nova regra no Instruction File (Curate Loop!)</code></pre>
                </div>

                <div class="ruflo-cheatsheet-card" style="border-left: 4px solid #10b981;">
                    <div class="ruflo-cheatsheet-title"><span>🤝</span> Regra de Ouro para Scrum &amp; Kanban na Era dos Agentes</div>
                    <pre class="tool-code-block"><code>• Estime o custo de VERIFICAR (review + testes + risco), NÃO o tempo de digitar!
• Planeje a Sprint pela Capacidade de Revisão Humana (Verification Tax — DORA 2026).
• Limite o WIP especialmente na coluna de Code Review — código sem revisão é dívida, não entrega!
• Definition of Done única: Revisor Nomeado + Risk Tier + Mutation Score + Ticket ID + Instruction File atualizado.</code></pre>
                </div>

                <div class="ruflo-cheatsheet-card" style="border-left: 4px solid #f59e0b;">
                    <div class="ruflo-cheatsheet-title"><span>🗓️</span> Plano Prático de 5 Dias (~1h/dia)</div>
                    <pre class="tool-code-block"><code>Dia 1 (Mapa)         → Aprenda as 5 fases e o gate de saída de cada uma.
Dia 2 (Exemplo)      → Leia um Worked Example observando cada documento de handoff e seu dono.
Dia 3 (Ticket Real)  → Escolha 1 demanda pequena: problema em 1 frase + 2–3 critérios Given/When/Then.
Dia 4 (Tests First)  → Aprove o plano do agente → testes falhando → código → revise o diff e faça merge.
Dia 5 (1 Regra)      → Onde o agente chutou errado? Adicione 1 linha no Instruction File do repositório!</code></pre>
                </div>
            </div>
        `
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAidlcView);
} else {
    initAidlcView();
}
