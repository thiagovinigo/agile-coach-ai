function initDiscoveryView() {
    if (typeof discoveryData === 'undefined' || !window.createStandardToolView) return;

    const fwChaps = [
        { slide: 1, title: "00:00 · Início da Aula — Discovery de IA & Viabilidade", start: 0.0, takeaway: "Abertura completa: análise de viabilidade de IA, Pattern 5D e handoffs." },
        { slide: 40, title: "Framework 1 · Dual Track Agile (Discovery & Delivery)", start: 812.42, takeaway: "Dual Track Agile: um único time rodando Upstream (validar futuro) e Downstream (codar presente) juntos!" },
        { slide: 41, title: "Framework 2 · Continuous Discovery & OST (Teresa Torres)", start: 840.23, takeaway: "Árvore OST (Teresa Torres): Outcome (Meta) → Oportunidades (Dores) → Soluções → Experimentos rápidos!" },
        { slide: 42, title: "Framework 3 · Lean Inception (Paulo Caroli)", start: 869.6, takeaway: "Lean Inception (5 dias): corta gorduras no 'É/Não Faz', trava esforço no Sequenciador e entrega o Canvas MVP." },
        { slide: 43, title: "Framework 4 · Design Sprint (Google Ventures)", start: 899.69, takeaway: "Design Sprint: Seg Alvo → Ter Crazy 8's → Qua Super Voto → Qui Fachada Figma → Sex Teste c/ 5 usuários!" },
        { slide: 44, title: "Framework 5 · Product Backlog Building — PBB (Fábio Aguiar)", start: 927.38, takeaway: "PBB fecha o ciclo completo: Canvas MVP → Passos → PBIs pequenos → User Stories + BDD (Dado/Quando/Então)!" }
    ];

    const mergedData = {
        "0. Vídeo-Aula Completa (44 Slides · 15m56s)": [
            {
                id: "disc-videoaula-completa",
                title: "🎬 Vídeo-Aula Completa: Discovery Ágil & IA (44 Slides · 15m56s)",
                icon: "🎬",
                videoUrl: "discovery-ia/videos/Videoaula_Completa_Discovery.mp4",
                chapters: fwChaps,
                description: "Vídeo-aula narrada Full HD cobrindo todo o Discovery de IA mais os 5 Frameworks de Product Discovery (Dual Track, OST, Lean Inception, Design Sprint e PBB).",
                rawHtml: '<p style="color:#334155;">Clique em qualquer capítulo acima do player para pular diretamente para <strong>Dual Track Agile, OST, Lean Inception, Design Sprint ou PBB</strong>!</p>'
            }
        ]
    };

    const dynamicTabs = [
        { id: 'memorex', label: '🧠 Infográfico, Highlights & Memorex' },
        { id: 'all', label: '🌟 Guia Completo' },
        { id: '0. Vídeo-Aula', label: '🎬 Vídeo-Aula (1)' }
    ];

    Object.keys(discoveryData).forEach(cat => {
        const list = discoveryData[cat] || [];
        if (!list.length) return;
        mergedData[cat] = list.map((it, idx) => ({
            ...it,
            id: it.id || ('disc-' + idx),
            icon: it.icon || '🔍'
        }));
        const shortCat = cat.length > 26 ? cat.slice(0, 24) + '…' : cat;
        dynamicTabs.push({ id: cat, label: `📘 ${shortCat} (${list.length})` });
    });

    dynamicTabs.push({ id: 'cheatsheet', label: '⚡ Cheatsheet 4 Riscos' });

    window.createStandardToolView({
        containerId: 'discovery-view',
        kbColorKey: 'discovery-view',
        cleanKbHeader: false,
        enablePerItemInfographic: true,
        title: 'Product Discovery — Validação Antes do Delivery',
        badge: '4 Riscos (Cagan) · Duplo Diamante · OST · Lean Inception · PBB',
        icon: '🔍',
        tagline: 'Reduza o risco de construir o produto errado validando Valor, Usabilidade, Viabilidade Técnica e Negócio antes de codar',
        description: 'Acervo estruturado de <strong>Product Discovery</strong> no padrão moderno das ferramentas: <strong>Infográfico dos 4 Riscos + Duplo Diamante</strong>, <strong>Vídeo-Aula completa (15m56s)</strong> com salto direto para os 5 frameworks e <strong>Infográfico SVG individual em cada guia</strong>.',
        themeColor: '#0284c7',
        themeGradient: 'linear-gradient(135deg, #082f49 0%, #0f172a 58%, #075985 100%)',
        itemType: 'Product Discovery',
        pills: [
            { text: '🧠 Infográfico 4 Riscos + Duplo Diamante' },
            { text: '🎬 Vídeo-Aula Completa (15m56s)' },
            { text: '🌳 Continuous Discovery (OST)' },
            { text: '⚡ Design Sprint & Lean Inception' }
        ],
        tabs: dynamicTabs,
        data: mergedData,
        cheatsheetHtml: `
            <div style="padding:10px 20px 40px; background:#fff; min-height:100%; border-radius:12px;">
                <div style="margin-bottom:24px; border-bottom:2px solid #e2e8f0; padding-bottom:16px;">
                    <h2 style="color:#0f172a; margin:0 0 6px 0;">🔍 Product Discovery — Cheatsheet dos 4 Riscos &amp; Frameworks</h2>
                    <p style="color:#64748b; margin:0; font-size:15px;">Apaixone-se pelo problema, valide barato e só escale código após evidência real.</p>
                </div>
                <div class="ruflo-cheatsheet-card" style="border-left: 4px solid #0284c7;">
                    <div class="ruflo-cheatsheet-title">🛡️ Os 4 Riscos de Marty Cagan (Inspired)</div>
                    <pre class="tool-code-block"><code>1. Valor (PM)           : O cliente realmente quer ou paga por isso?
2. Usabilidade (UX)     : O usuário consegue completar a tarefa sem travar?
3. Viab. Técnica (Eng)  : Conseguimos construir com o tempo, stack e dados disponíveis?
4. Viab. Negócio (Biz)  : Faz sentido jurídico, financeiro, comercial e de marca?</code></pre>
                </div>
                <div class="ruflo-cheatsheet-card" style="border-left: 4px solid #0d9488;">
                    <div class="ruflo-cheatsheet-title">⚡ Os 5 Frameworks Chave</div>
                    <pre class="tool-code-block"><code>• Dual Track Agile     : 1 time rodando Discovery (futuro) + Delivery (presente) em paralelo.
• OST (Teresa Torres)  : Outcome → Oportunidades → Soluções → Experimentos semanais.
• Lean Inception (5d)  : Alinha o menor MVP em 1 semana (É/Não Faz + Sequenciador + Canvas MVP).
• Design Sprint (5d)   : Mapa → Esboço → Decisão → Protótipo → Teste real c/ 5 usuários.
• PBB (Fábio Aguiar)   : Transforma Canvas MVP em Features, PBIs finos e Stories + BDD.</code></pre>
                </div>
            </div>
        `
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDiscoveryView);
} else {
    initDiscoveryView();
}
window.renderDiscoveryView = initDiscoveryView;
