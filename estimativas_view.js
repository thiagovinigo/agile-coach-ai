function initEstimativasView() {
    if (!window.createStandardToolView) return;

    const techniques = [
        {
            cat: '1. Estimativa Relativa & Consenso',
            id: 'est-planning-poker',
            icon: '🃏',
            title: 'Planning Poker (Story Points)',
            desc: 'Técnica baseada em consenso onde a equipe usa cartas de Fibonacci (1, 2, 3, 5, 8, 13...) para estimar esforço, complexidade e risco de uma tarefa.',
            when: 'Equipes estabelecidas que precisam de conversas aprofundadas sobre requisitos e alinhamento de entendimento.',
            pros: ['Estimula o debate', 'Evita o viés de ancoragem do líder', 'Leva em conta incertezas'],
            cons: ['Pode ser demorado para backlogs muito grandes'],
            simulation: "<strong>Cenário:</strong> O Product Owner apresenta a história 'Login Social com Google'.<br/>1. O time tira dúvidas.<br/>2. Em segredo, cada um escolhe uma carta. Ana escolhe 3, João escolhe 8.<br/>3. Revelam as cartas juntos.<br/>4. Ana diz por que achou fácil (já existe biblioteca), João diz por que achou difícil (banco legado).<br/>5. Eles concordam num consenso de 5 pontos."
        },
        {
            cat: '1. Estimativa Relativa & Consenso',
            id: 'est-tshirt',
            icon: '👕',
            title: 'T-Shirt Sizing (Tamanhos de Camiseta)',
            desc: 'Estimativa em tamanhos relativos simplificados (PP, P, M, G, GG) sem tentar associar um número ou horas exatas logo de cara.',
            when: 'Fases iniciais do projeto (Discovery) ou quando o backlog é muito extenso e precisa de uma estimativa macro rápida.',
            pros: ['Muito rápido', 'Fácil compreensão por pessoas não-técnicas', 'Reduz a ansiedade dos números exatos'],
            cons: ['Dificuldade em prever Velocity métrica sem converter depois'],
            simulation: "<strong>Cenário:</strong> Planejamento trimestral com 50 épicos novos.<br/>1. A equipe olha para 'Novo Dashboard de Vendas'.<br/>2. Comparam com o 'Dashboard de RH' (tamanho M).<br/>3. Avaliam que o de vendas tem o dobro de integrações.<br/>4. Classificam como tamanho <strong>G</strong>."
        },
        {
            cat: '1. Estimativa Relativa & Consenso',
            id: 'est-affinity',
            icon: '🧩',
            title: 'Affinity Mapping (Agrupamento por Afinidade)',
            desc: 'Os itens do backlog são agrupados visualmente em categorias de tamanho similar de forma silenciosa e colaborativa.',
            when: 'Quando há necessidade de estimar dezenas ou centenas de itens rapidamente em uma única sessão (Release Planning).',
            pros: ['Extremamente rápido para grandes volumes', 'Foco na comparação relativa e não no valor absoluto'],
            cons: ['Menos espaço para discussões detalhadas de cada item isolado'],
            simulation: "<strong>Cenário:</strong> 40 histórias em 30 minutos.<br/>1. Colunas P, M, G na parede.<br/>2. A equipe posiciona os post-its em silêncio.<br/>3. Divergências onde um card 'dança' entre colunas geram debate focado para consenso."
        },
        {
            cat: '1. Estimativa Relativa & Consenso',
            id: 'est-magic',
            icon: '✨',
            title: 'Magic Estimation',
            desc: 'Variação do Affinity Mapping misturada com Planning Poker onde os desenvolvedores distribuem cards sob valores de Fibonacci em silêncio.',
            when: 'Refinamentos massivos onde o tempo é escasso e a equipe já tem boa sintonia.',
            pros: ['Zero debates intermináveis', 'Foca no senso comum da equipe de forma rápida'],
            cons: ['Requer maturidade ágil para funcionar bem'],
            simulation: "<strong>Cenário:</strong> 20 itens em 15 minutos.<br/>1. Cartas 1, 2, 3, 5, 8, 13 na mesa.<br/>2. Distribuição silenciosa dos cards.<br/>3. Apenas divergências fortes vão para discussão rápida."
        },
        {
            cat: '2. Priorização Econômica, IA & Previsão Estatística',
            id: 'est-dot-voting',
            icon: '🔴',
            title: 'Dot Voting (Votação por Pontos)',
            desc: 'Cada membro recebe votos (adesivos/pontos) e distribui nas tarefas para sinalizar complexidade, risco ou prioridade.',
            when: 'Útil para priorização conjunta e eleger rapidamente itens de maior risco/urgência.',
            pros: ['Excelente para priorização conjunta', 'Garante voz igual a todos no placar'],
            cons: ['Não gera um tamanho exato, apenas ranking relativo'],
            simulation: "<strong>Cenário:</strong> 10 dívidas técnicas na mesa.<br/>Cada dev distribui 5 pontos — 'Refatorar módulo de Pagamento' recebe 8 votos e sobe imediatamente para prioridade nº 1."
        },
        {
            cat: '2. Priorização Econômica, IA & Previsão Estatística',
            id: 'est-wsjf',
            icon: '💰',
            title: 'WSJF (Weighted Shortest Job First)',
            desc: 'Técnica do SAFe para sequenciar trabalho pelo maior valor econômico entregue no menor tempo: Custo do Atraso ÷ Tamanho do Trabalho.',
            when: 'Priorização de Épicos e Features no nível de Produto/Portfólio para maximizar ROI contínuo.',
            pros: ['Baseado em economia real (Cost of Delay)', 'Prioriza vitórias rápidas de alto impacto'],
            cons: ['Requer alinhamento honesto sobre Custo do Atraso'],
            simulation: "<strong>Cenário:</strong> Feature A (Valor 100k, Esforço 10m → WSJF = 10) vs. Feature B (Valor 50k, Esforço 1m → WSJF = <strong>50</strong>). A Feature B entrega retorno 5x mais rápido por unidade de esforço e sobe pro topo!"
        },
        {
            cat: '2. Priorização Econômica, IA & Previsão Estatística',
            id: 'est-ai-assisted',
            icon: '🤖',
            title: 'Estimativa Aumentada por IA (AI-Assisted)',
            desc: 'Uso de agentes de IA (Claude Code / AIDLC) para ler SPECs, sugerir fatiamentos, prever edge cases e propor âncora inicial de complexidade e risco de verificação.',
            when: 'Refinamentos técnicos para acelerar quebra de épicos e evitar esquecer testes, migrações e edge cases.',
            pros: ['Acelera refinamento em até 80%', 'Lembra cenários de erro e testes', 'Gera quebras estruturadas'],
            cons: ['Pode ignorar débito técnico oculto no legado', 'Risco de ancoragem sem debate humano'],
            simulation: "<strong>Cenário:</strong> Agente analisa o épico 'Gateway de Pagamento', propõe 4 histórias e sugere 8 pontos; a Tech Lead lembra da instabilidade do ambiente de QA e ajusta para 13 pontos — IA acelera, humanos decidem!"
        },
        {
            cat: '2. Priorização Econômica, IA & Previsão Estatística',
            id: 'est-noestimates',
            icon: '🎲',
            title: '#NoEstimates & Previsão Probabilística (Monte Carlo)',
            desc: 'Substitui estimativas em horas/pontos por Right-Sizing + Throughput histórico + Simulação de Monte Carlo com percentis reais (ex.: 85% de confiança).',
            when: 'Equipes maduras (Kanban/Flow) onde dados históricos reais superam chutes subjetivos.',
            pros: ['Elimina horas gastas pontuando', 'Previsão estatística transparente e recalculável'],
            cons: ['Exige fatiar itens em tamanhos similares (Right-Sizing)'],
            simulation: "<strong>Cenário:</strong> 'Quando entregamos 50 tarefas?' — Throughput histórico = 10/semana → Monte Carlo projeta <strong>85% de confiança em 6 semanas</strong>. Se o escopo mudar, a simulação recalcula na hora!"
        }
    ];

    function buildTechHtml(t) {
        return `
            <p style="color:#334155; font-size:1.05rem; line-height:1.7; margin-bottom:18px;">${t.desc}</p>
            <div style="background:rgba(245,158,11,0.08); padding:16px 18px; border-radius:10px; border-left:4px solid #f59e0b; margin-bottom:16px;">
                <strong style="color:#b45309; font-size:0.95rem;">🎯 Quando Usar:</strong>
                <p style="margin:6px 0 0 0; color:#1e293b; font-size:0.96rem;">${t.when}</p>
            </div>
            <div style="background:#0f172a; color:#e2e8f0; padding:18px 20px; border-radius:10px; border-left:4px solid #38bdf8; margin-bottom:18px;">
                <strong style="color:#38bdf8; font-size:0.95rem;">🎭 Simulação Prática em Campo:</strong>
                <p style="margin:8px 0 0 0; color:#cbd5e1; font-size:0.95rem; line-height:1.6;">${t.simulation}</p>
            </div>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:16px;">
                <div style="background:#f0fdf4; border:1px solid #bbf7d0; border-radius:10px; padding:16px;">
                    <strong style="color:#15803d;">✅ Pontos Fortes</strong>
                    <ul style="margin:8px 0 0 18px; color:#166534; font-size:0.92rem; line-height:1.55;">
                        ${t.pros.map(p => `<li>${p}</li>`).join('')}
                    </ul>
                </div>
                <div style="background:#fef2f2; border:1px solid #fecaca; border-radius:10px; padding:16px;">
                    <strong style="color:#b91c1c;">⚠️ Pontos de Atenção</strong>
                    <ul style="margin:8px 0 0 18px; color:#991b1b; font-size:0.92rem; line-height:1.55;">
                        ${t.cons.map(c => `<li>${c}</li>`).join('')}
                    </ul>
                </div>
            </div>
        `;
    }

    const grouped = {};
    techniques.forEach(t => {
        if (!grouped[t.cat]) grouped[t.cat] = [];
        grouped[t.cat].push({
            id: t.id,
            subtopicId: t.id,
            title: t.title,
            icon: t.icon,
            description: t.desc,
            rawHtml: buildTechHtml(t)
        });
    });

    window.createStandardToolView({
        containerId: 'estimativas-view',
        kbColorKey: 'estimativas-view',
        cleanKbHeader: true,
        enablePerItemInfographic: true,
        title: 'Técnicas de Estimativa Ágil & Previsão Probabilística',
        badge: '8 Técnicas · Fibonacci · T-Shirt · WSJF · IA · Monte Carlo',
        icon: '📏',
        tagline: 'Estimar não é adivinhar horas — é alinhar complexidade, expor riscos ocultos e prever com dados reais',
        description: 'Guia completo das <strong>8 técnicas de estimativa e previsão</strong> no padrão moderno das ferramentas: <strong>Infográfico &amp; Memorex</strong> no topo + simulações práticas, prós/contras e <strong>Infográfico SVG individual em cada técnica</strong>.',
        themeColor: '#f59e0b',
        themeGradient: 'linear-gradient(135deg, #451a03 0%, #0f172a 58%, #78350f 100%)',
        itemType: 'Estimativas Ágeis',
        pills: [
            { text: '🧠 Infográfico & Memorex Estimativas' },
            { text: '🃏 Planning Poker & T-Shirt' },
            { text: '💰 WSJF (Cost of Delay ÷ Tamanho)' },
            { text: '🤖 AI-Assisted & Monte Carlo (85%)' }
        ],
        tabs: [
            { id: 'memorex', label: '🧠 Infográfico, Highlights & Memorex' },
            { id: 'all', label: '🌟 Todas as Técnicas (8)' },
            { id: '1. Estimativa', label: '🃏 Relativa & Consenso (4)' },
            { id: '2. Priorização', label: '🎲 WSJF, IA & Monte Carlo (4)' },
            { id: 'cheatsheet', label: '⚡ Cheatsheet de Bolso' }
        ],
        data: grouped,
        cheatsheetHtml: `
            <div style="padding:10px 20px 40px; background:#fff; min-height:100%; border-radius:12px;">
                <div style="margin-bottom:24px; border-bottom:2px solid #e2e8f0; padding-bottom:16px;">
                    <h2 style="color:#0f172a; margin:0 0 6px 0;">📏 Técnicas de Estimativa — Cheatsheet de Escolha Rápida</h2>
                    <p style="color:#64748b; margin:0; font-size:15px;">Quem desenvolve é quem estima; nunca converta Story Points em horas!</p>
                </div>
                <div class="ruflo-cheatsheet-card" style="border-left: 4px solid #f59e0b;">
                    <div class="ruflo-cheatsheet-title">🎯 Qual Técnica Usar em Cada Momento?</div>
                    <pre class="tool-code-block"><code>• Roadmap / 50 Épicos     → T-Shirt Sizing (PP/P/M/G/GG) ou Affinity Mapping
• Refinamento em Squad    → Planning Poker (Fibonacci 1·2·3·5·8·13) ou Magic Estimation
• Priorizar ROI/Portfólio → WSJF (Custo do Atraso ÷ Tamanho)
• Prazo p/ Diretoria      → #NoEstimates + Throughput + Simulação Monte Carlo (P85!)
• Era dos Agentes (AIDLC) → Estime o custo de VERIFICAR (review + testes), não de digitar!</code></pre>
                </div>
            </div>
        `
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEstimativasView);
} else {
    initEstimativasView();
}
