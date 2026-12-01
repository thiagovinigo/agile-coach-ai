function initInterfacesIaView() {
    const data = typeof interfacesIaData !== 'undefined' ? interfacesIaData : window.interfacesIaData;
    if (!data || !window.createStandardToolView) return;

    const infographicSvg = `
        <div style="display:flex; flex-direction:column; gap:22px;">
            <svg viewBox="0 0 1100 280" style="width:100%; max-width:1100px; height:auto; display:block; margin:0 auto;" role="img" aria-label="Fluxo em 3 passos de Interfaces Absurdas com IA">
                <defs>
                    <linearGradient id="ui-g-teal" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stop-color="#0d9488" />
                        <stop offset="100%" stop-color="#2dd4bf" />
                    </linearGradient>
                    <marker id="ui-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2dd4bf" />
                    </marker>
                </defs>

                <!-- Step 0: Reference -->
                <rect x="14" y="88" width="184" height="104" rx="14" fill="#0f172a" stroke="#334155" stroke-width="1.5" />
                <text x="106" y="114" fill="#94a3b8" font-size="11" font-weight="800" text-anchor="middle" letter-spacing="1">ENTRADA REAL</text>
                <text x="106" y="142" fill="#f8fafc" font-size="16" font-weight="800" text-anchor="middle">HTML Referência</text>
                <text x="106" y="164" fill="#cbd5e1" font-size="12" text-anchor="middle">Site / Landing admirada</text>
                <text x="106" y="180" fill="#5eead4" font-size="11" font-family="monospace" text-anchor="middle">CSS + Motion reais</text>

                <!-- Arrow 1 -->
                <line x1="198" y1="140" x2="250" y2="140" stroke="#2dd4bf" stroke-width="2.2" marker-end="url(#ui-arrow)" />

                <!-- Step 1: Extract Design System -->
                <rect x="258" y="54" width="276" height="172" rx="16" fill="#0c1d2c" stroke="#14b8a6" stroke-width="2" />
                <rect x="276" y="70" width="110" height="22" rx="6" fill="rgba(20,184,166,0.2)" />
                <text x="331" y="85" fill="#5eead4" font-size="11" font-weight="800" text-anchor="middle">PASSO 1 · TRAVA</text>
                <text x="276" y="118" fill="#f8fafc" font-size="18" font-weight="800">Extrair Design System v2</text>
                <text x="276" y="142" fill="#cbd5e1" font-size="12.5">• Clona Hero 1:1 sem redesenhar</text>
                <text x="276" y="162" fill="#cbd5e1" font-size="12.5">• Cataloga Tokens, Fonts e Motion</text>
                <text x="276" y="182" fill="#cbd5e1" font-size="12.5">• Proíbe inventar estilos de fora</text>
                <rect x="276" y="196" width="240" height="20" rx="5" fill="#0f172a" stroke="#1e293b" />
                <text x="396" y="210" fill="#2dd4bf" font-size="11" font-family="monospace" font-weight="700" text-anchor="middle">design-system.html + 57KB CSS</text>

                <!-- Branch Arrows -->
                <path d="M 534 118 C 578 118, 578 72, 622 72" fill="none" stroke="#2dd4bf" stroke-width="2.2" marker-end="url(#ui-arrow)" />
                <path d="M 534 162 C 578 162, 578 208, 622 208" fill="none" stroke="#2dd4bf" stroke-width="2.2" marker-end="url(#ui-arrow)" />

                <!-- Step 2A: Dashboard SaaS -->
                <rect x="630" y="14" width="456" height="116" rx="14" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6" />
                <text x="648" y="38" fill="#38bdf8" font-size="11" font-weight="800" letter-spacing="1">PASSO 2A · SAAS DASHBOARD (dashboard.html)</text>
                <text x="648" y="62" fill="#f8fafc" font-size="16" font-weight="800">Cadence Analytics — Denso &amp; Respirável</text>
                <text x="648" y="84" fill="#cbd5e1" font-size="11.5">DOM rígido: aside.sidebar (240↔64px) + main.content (topbar limpa)</text>
                <text x="648" y="104" fill="#94a3b8" font-size="11" font-family="monospace">Donut C=2πr · Funil 100→64→42→24% · Dots fill-box · Feed 3s</text>

                <!-- Step 2B: Mobile App Zero-JS -->
                <rect x="630" y="150" width="456" height="116" rx="14" fill="#0f172a" stroke="#10b981" stroke-width="1.6" />
                <text x="648" y="174" fill="#34d399" font-size="11" font-weight="800" letter-spacing="1">PASSO 2B · APP MOBILE ZERO-JS (app.html)</text>
                <text x="648" y="198" fill="#f8fafc" font-size="16" font-weight="800">Cadence Run — 6 Telas em HTML + CSS Puro</text>
                <text x="648" y="220" fill="#cbd5e1" font-size="11.5">6 &lt;input type="radio"&gt; ocultos + seletor (~) + &lt;div class="tabbar"&gt;</text>
                <text x="648" y="240" fill="#94a3b8" font-size="11" font-family="monospace">Zero &lt;script&gt; · picsum.photos/seed + overlay · Checklist final</text>
            </svg>

            <!-- Mini Visual Proof Row: Exact SVG Donut Math + Relative Funnel -->
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:16px;">
                <div style="background:#0f172a; border:1px solid rgba(56,189,248,0.28); border-radius:14px; padding:18px; display:flex; align-items:center; gap:20px;">
                    <svg viewBox="0 0 140 140" width="128" height="128" style="flex-shrink:0;">
                        <!-- r=54 -> C = 2*pi*54 = 339.29 -->
                        <circle cx="70" cy="70" r="54" fill="none" stroke="#1e293b" stroke-width="16" />
                        <circle cx="70" cy="70" r="54" fill="none" stroke="#0f766e" stroke-width="16" stroke-dasharray="156.07 339.29" stroke-dashoffset="0" transform="rotate(-90 70 70)" />
                        <circle cx="70" cy="70" r="54" fill="none" stroke="#14b8a6" stroke-width="16" stroke-dasharray="95.00 339.29" stroke-dashoffset="-156.07" transform="rotate(-90 70 70)" />
                        <circle cx="70" cy="70" r="54" fill="none" stroke="#2dd4bf" stroke-width="16" stroke-dasharray="54.29 339.29" stroke-dashoffset="-251.07" transform="rotate(-90 70 70)" />
                        <circle cx="70" cy="70" r="54" fill="none" stroke="#99f6e4" stroke-width="16" stroke-dasharray="33.93 339.29" stroke-dashoffset="-305.36" transform="rotate(-90 70 70)" />
                        <text x="70" y="66" fill="#94a3b8" font-size="10" font-weight="700" text-anchor="middle">META ADS</text>
                        <text x="70" y="84" fill="#f8fafc" font-size="18" font-weight="800" text-anchor="middle">46%</text>
                    </svg>
                    <div style="font-size:12.5px; color:#cbd5e1; line-height:1.5;">
                        <div style="font-size:13.5px; font-weight:800; color:#f8fafc; margin-bottom:6px;">Prova Viva: Matemática do Donut SVG</div>
                        <div><code style="color:#5eead4;">C = 2πr</code> · 4 arcos fecham 100% exatos:</div>
                        <div style="margin-top:6px; display:flex; flex-wrap:wrap; gap:8px; font-size:11.5px;">
                            <span style="color:#2dd4bf;">● Meta 46%</span>
                            <span style="color:#5eead4;">● Google 28%</span>
                            <span style="color:#99f6e4;">● TikTok 16%</span>
                            <span style="color:#ccfbf1;">● E-mail 10%</span>
                        </div>
                        <div style="margin-top:6px; color:#94a3b8; font-size:11.5px;">Centro exibe o <strong>canal líder</strong> (nunca "100%").</div>
                    </div>
                </div>

                <div style="background:#0f172a; border:1px solid rgba(16,185,129,0.28); border-radius:14px; padding:18px;">
                    <div style="font-size:13.5px; font-weight:800; color:#f8fafc; margin-bottom:10px;">Prova Viva: Funil Relativo (Proibida Escala Linear!)</div>
                    <div style="display:flex; flex-direction:column; gap:7px; font-size:12px;">
                        <div style="display:flex; align-items:center; gap:10px;">
                            <span style="width:76px; color:#94a3b8;">Impressões</span>
                            <div style="flex:1; background:#1e293b; border-radius:6px; height:16px; overflow:hidden;"><div style="width:100%; height:100%; background:linear-gradient(90deg,#0f766e,#2dd4bf);"></div></div>
                            <strong style="width:44px; text-align:right; color:#f8fafc;">2.4M</strong>
                        </div>
                        <div style="display:flex; align-items:center; gap:10px;">
                            <span style="width:76px; color:#94a3b8;">Cliques</span>
                            <div style="flex:1; background:#1e293b; border-radius:6px; height:16px; overflow:hidden;"><div style="width:64%; height:100%; background:linear-gradient(90deg,#0f766e,#2dd4bf);"></div></div>
                            <strong style="width:44px; text-align:right; color:#f8fafc;">56K</strong>
                        </div>
                        <div style="display:flex; align-items:center; gap:10px;">
                            <span style="width:76px; color:#94a3b8;">Leads</span>
                            <div style="flex:1; background:#1e293b; border-radius:6px; height:16px; overflow:hidden;"><div style="width:42%; height:100%; background:linear-gradient(90deg,#0f766e,#2dd4bf);"></div></div>
                            <strong style="width:44px; text-align:right; color:#f8fafc;">8.2K</strong>
                        </div>
                        <div style="display:flex; align-items:center; gap:10px;">
                            <span style="width:76px; color:#94a3b8;">Vendas</span>
                            <div style="flex:1; background:#1e293b; border-radius:6px; height:16px; overflow:hidden;"><div style="width:24%; height:100%; background:linear-gradient(90deg,#0f766e,#2dd4bf);"></div></div>
                            <strong style="width:44px; text-align:right; color:#5eead4;">1.9K</strong>
                        </div>
                    </div>
                    <div style="margin-top:8px; font-size:11.5px; color:#94a3b8;">Larguras fixadas em <strong style="color:#5eead4;">100% → 64% → 42% → 24%</strong> (linear daria 0,08% invisível!).</div>
                </div>
            </div>
        </div>
    `;

    window.createStandardToolView({
        containerId: 'interfaces-ia-view',
        title: 'Interfaces Absurdas com IA (Kit Completo)',
        badge: 'Masterclass UI · Design System + Dashboard + App Zero-JS',
        icon: '🎨',
        tagline: 'Pare de gerar telas genéricas com IA: extraia um Design System vivo, trave tokens exatos e construa Dashboards SaaS e Apps Mobile de estúdio',
        description: 'Acervo completo da <strong>Masterclass Criando Interfaces Absurdas com IA</strong> integrado ao portal com <strong>Central Visual (Infográfico + Highlights + Memorex)</strong>, <strong>vídeo-aula narrada bilíngue (8 slides)</strong>, os <strong>3 Prompts de Engenharia de UI</strong> e as <strong>3 Demos HTML Vivas</strong> prontas para abrir direto no navegador.',
        themeColor: '#14b8a6',
        themeGradient: 'linear-gradient(135deg, #042f2e 0%, #0f172a 58%, #134e4a 100%)',
        itemType: 'UI com IA',
        pills: [
            { text: '🧠 Piloto: Infográfico + Highlights + Memorex' },
            { text: '🎬 Vídeo-Aula Bilíngue (8 Slides)' },
            { text: '🎨 Abrir Design System Vivo', link: 'interfaces-ia/kit/design-system.html' },
            { text: '📊 Abrir Dashboard Cadence', link: 'interfaces-ia/kit/dashboard.html' },
            { text: '📱 Abrir App Mobile Zero-JS', link: 'interfaces-ia/kit/app.html' }
        ],
        tabs: [
            { id: 'memorex', label: '🧠 Infográfico, Highlights & Memorex' },
            { id: 'all', label: '🌟 Kit Completo (8)' },
            { id: '0. Vídeo-Aula', label: '🎬 Vídeo-Aula Narrada (1)' },
            { id: '1. Método & Stack', label: '🧱 Método & Stack (2)' },
            { id: '2. Os 3 Prompts', label: '📝 Prompts Prontos (3)' },
            { id: '3. Demos Vivas', label: '🚀 Interfaces Vivas (2)' },
            { id: 'cheatsheet', label: '⚡ Cheatsheet Rápido' }
        ],
        data: data,
        memorex: {
            kicker: 'PILOTO CENTRAL DE MEMORIZAÇÃO · INTERFACES ABSURDAS COM IA',
            title: 'Mapa Visual, Highlights & Memorex: Engenharia de UI com IA',
            subtitle: 'Domine em 60 segundos a receita completa do kit (Extract DS v2 + Cadence Analytics + Cadence Run Zero-JS).',
            accent: '#14b8a6',
            accentLight: '#5eead4',
            infographicHtml: infographicSvg,
            highlights: [
                {
                    tag: '01 · REGRA MESTRA',
                    title: 'Nunca Peça a Tela Final Direto — Extraia o Design System Primeiro',
                    summary: 'O Prompt 1 obriga a IA a gerar um design-system.html vivo clonando o Hero 1:1 e catalogando apenas classes, fontes, superfícies e animações reais do CSS original.',
                    proof: 'Hard Rule: "Do not redesign or invent new styles"'
                },
                {
                    tag: '02 · DOM EXPLÍCITO',
                    title: 'Entregue o Esqueleto Exato do Layout no Prompt',
                    summary: 'No Cadence Analytics, o prompt desenha a árvore inteira (div.app → aside.sidebar 240↔64px + main.content) e proíbe qualquer link de navegação na topbar.',
                    proof: 'aside.sidebar (vertical) · topbar (só título + ações)'
                },
                {
                    tag: '03 · MATEMÁTICA SVG',
                    title: 'Ensine a Fórmula do Donut e Trave Dots Pulsantes',
                    summary: 'Sem instrução matemática, LLMs deixam arcos abertos ou fazem pontos deslizarem no hover. O prompt fixa C = 2πr, dashoffset acumulado e transform-box: fill-box.',
                    proof: 'stroke-dasharray: (fração × C) C · centro = canal líder'
                },
                {
                    tag: '04 · ESCALA VISUAL',
                    title: 'Funis Grandes Exigem Largura Relativa, Jamais Linear',
                    summary: 'De 2,4M impressões para 1,9K vendas, a escala linear destruiria o funil em um traço invisível. O prompt impõe 100% → 64% → 42% → 24% com taxas entre etapas.',
                    proof: '2.4M (100%) → 56K (64%) → 8.2K (42%) → 1.9K (24%)'
                },
                {
                    tag: '05 · MOBILE ZERO-JS',
                    title: '6 Telas Navegáveis Usando Só Radio Buttons + Seletor (~)',
                    summary: 'No Cadence Run, 6 <input type="radio"> ocultos como primeiros filhos de .phone controlam todas as abas e até a tela de Detalhe clicando nos cards via <label for>.',
                    proof: '#nav-inicio:checked ~ .screens #s-inicio { display: flex }'
                },
                {
                    tag: '06 · CHECKLIST FINAL',
                    title: 'Feche Todo Prompt Com Auditoria + Restrições Negativas',
                    summary: 'Proibir explicitamente roxo/azul genérico, sombras duras, emojis, URLs inventadas do Unsplash e exigir um checklist final corta 90% das alucinações visuais.',
                    proof: 'Zero emoji · picsum.photos/seed + overlay · Checklist [ ]'
                }
            ],
            antiPatterns: [
                {
                    bad: 'Pedir "crie um dashboard moderno dark mode" sem referência → IA devolve fundo branco/roxo genérico com cara de template.',
                    good: 'Rodar primeiro o Extract Design System v2 gerando tokens travados (--bg-0, --accent teal, Outfit + Inter) e proibir sair deles.'
                },
                {
                    bad: 'Usar <nav class="tabbar"> no app mobile importando design-system.css → herda position:fixed; top:0 do desktop e joga a barra pro topo!',
                    good: 'Usar <div class="tabbar"> como último filho do flex column (.phone), elevando o botão "Correr" via margin-top negativo.'
                },
                {
                    bad: 'Deixar a IA colocar URLs de images.unsplash.com/photo-... → IDs saem inventados e todas as fotos quebram com 404.',
                    good: 'Exigir exclusivamente picsum.photos/seed/{palavra}/{w}/{h} com wrapper overflow:hidden e overlay gradiente escuro.'
                },
                {
                    bad: 'Animar cx/cy ou translate no dot pulsante do gráfico → ponto sai voando para fora da linha ao trocar período 7d/30d/90d.',
                    good: 'Fixar cx/cy exatos do último ponto e animar APENAS scale/opacity com transform-box: fill-box e transform-origin: center.'
                }
            ],
            memorex: {
                mnemonics: [
                    { code: 'E · T · A', title: 'Os 3 Passos do Método', rule: 'Extrair Design System vivo → Travar DOM & Tokens → Auditar no Checklist final.' },
                    { code: 'C = 2πr', title: 'Donut SVG Perfeito', rule: 'Dasharray = fração × C · Dashoffset = −soma anterior · Centro = canal líder (nunca 100%).' },
                    { code: '100·64·42·24', title: 'Escala Relativa de Funil', rule: 'Largura por posição visual no funil para etapas finais (1,9K vs 2,4M) nunca sumirem.' },
                    { code: '6 RADIOS + ~', title: 'App Mobile Zero-JS', rule: '6 inputs ocultos como 1ºs filhos de .phone + <label for> em qualquer card/voltar.' },
                    { code: 'DIV ≠ NAV', title: 'Vacina da Tabbar Mobile', rule: 'Use <div class="tabbar"> para não herdar position:fixed; top:0 da tag <nav> do DS.' },
                    { code: 'SEED + OVERLAY', title: 'Regra de Imagens', rule: 'Só picsum.photos/seed/{palavra} + linear-gradient escuro atrás de qualquer texto.' }
                ],
                flashcards: [
                    {
                        q: 'Qual é o erro nº 1 ao pedir para a IA criar um Dashboard ou App bonito, e qual é o Passo 1 deste kit?',
                        a: 'O erro é pedir a tela final direto (gerando estética genérica). O Passo 1 é extrair um Design System vivo (design-system.html) de uma referência real travando classes, cores, fontes e motion antes de gerar qualquer tela.',
                        tip: 'Hard Rule do Prompt 1: "Do not redesign or invent new styles."'
                    },
                    {
                        q: 'Por que o Prompt do App Mobile proíbe a tag <nav> na barra inferior e exige <div class="tabbar">?',
                        a: 'Porque o design-system.css possui estilos globais de desktop atrelados diretamente à tag <nav> (como position: fixed; top: 0), que quebram o app jogando a tabbar mobile para o topo da janela.',
                        tip: 'Sempre verifique seletores globais de tag no CSS compartilhado!'
                    },
                    {
                        q: 'Como funciona a navegação entre as 6 telas do Cadence Run sem uma única linha de JavaScript?',
                        a: '6 <input type="radio" name="nav"> escondidos ficam como primeiros filhos diretos de .phone; o seletor CSS irmão (~) exibe a .screen correspondente e destaca o <label> ativo na tabbar (e até abre #s-detalhe ao clicar num card!).',
                        tip: 'Nunca mova os radios para dentro de outra div ou o seletor ~ para de funcionar.'
                    },
                    {
                        q: 'Como impedir que o gráfico Donut SVG fique aberto ou desalinhado quando gerado por IA?',
                        a: 'Declarando no prompt a circunferência C = 2πr, stroke-dasharray: (fração × C) C, stroke-dashoffset acumulado negativo igual à soma das frações anteriores, e exibindo o canal líder no centro (ex.: Meta Ads · 46%).',
                        tip: 'Peça à IA para validar mentalmente que a soma dos arcos fecha o círculo.'
                    },
                    {
                        q: 'Por que um funil de 2,4M Impressões → 1,9K Vendas NÃO deve usar proporção linear na largura das barras?',
                        a: 'Porque 56K/2,4M daria apenas 2,3% e 1,9K daria 0,08% — barras invisíveis! A solução do prompt é escala relativa por degrau (100% → 64% → 42% → 24%) mostrando valores absolutos à direita e % de conversão entre linhas.',
                        tip: 'Escala relativa preserva hierarquia visual sem distorcer os números exibidos.'
                    },
                    {
                        q: 'Quais duas propriedades CSS impedem um <circle> pulsante em SVG de sair voando do ponto do gráfico?',
                        a: 'transform-box: fill-box e transform-origin: center, mantendo cx/cy fixos nas coordenadas exatas do último ponto e animando apenas scale e opacity.',
                        tip: 'Ao trocar o período (7d/30d/90d), reposicione cx/cy instantaneamente sem tween de trajeto.'
                    }
                ]
            }
        },
        cheatsheetHtml: `
            <div style="padding:10px 20px 40px; background:#fff; min-height:100%; border-radius:12px;">
                <div style="margin-bottom:24px; border-bottom:2px solid #e2e8f0; padding-bottom:16px;">
                    <h2 style="color:#0f172a; margin:0 0 6px 0; display:flex; align-items:center; gap:10px;">
                        <span>🎨</span> Fluxo Canônico para Interfaces Absurdas com IA
                    </h2>
                    <p style="color:#64748b; margin:0; font-size:15px;">
                        Abra ao vivo os 3 artefatos do kit:
                        <a href="interfaces-ia/kit/design-system.html" target="_blank" style="font-weight:700; color:#0d9488; margin-right:12px;">🎨 Design System Vivo</a>
                        <a href="interfaces-ia/kit/dashboard.html" target="_blank" style="font-weight:700; color:#0d9488; margin-right:12px;">📊 Dashboard Cadence</a>
                        <a href="interfaces-ia/kit/app.html" target="_blank" style="font-weight:700; color:#0d9488;">📱 App Cadence Run (Zero-JS)</a>
                    </p>
                </div>

                <div class="ruflo-cheatsheet-card" style="border-left: 4px solid #14b8a6;">
                    <div class="ruflo-cheatsheet-title"><span>1️⃣</span> Regra de Ouro dos 3 Passos</div>
                    <pre class="tool-code-block"><code>Passo 1 → Passe um HTML de referência no "Prompt para Extrair o Design System v2" → gera design-system.html vivo.
Passo 2 → Passe o design-system.html + esqueleto exato do DOM + restrições negativas (zero roxo genérico, zero emoji).
Passo 3 → Inclua um Checklist Final obrigatório no rodapé do prompt para a IA auditar matemática SVG, layout e estados!</code></pre>
                </div>

                <div class="ruflo-cheatsheet-card" style="border-left: 4px solid #f59e0b;">
                    <div class="ruflo-cheatsheet-title"><span>🛡️</span> 5 Vacinas Anti-Bug Que Todo Prompt de UI Deve Conter</div>
                    <pre class="tool-code-block"><code>1. Donut SVG      → Exigir C = 2πr, stroke-dasharray = fração*C e dashoffset acumulado (centro mostra o líder, nunca 100%).
2. Funil          → Exigir escala RELATIVA (100% / 64% / 42% / 24%), jamais proporção linear quando 2.4M vs 1.9K!
3. Dot Pulsante   → Exigir cx/cy FIXOS + transform-box: fill-box; transform-origin: center (nunca animar posição!).
4. Imagens        → Proibir URLs inventadas do Unsplash; exigir picsum.photos/seed/{palavra}/{w}/{h} + overlay gradiente!
5. Tabbar Mobile  → Usar &lt;div class="tabbar"&gt; (nunca &lt;nav&gt;) para não herdar position:fixed; top:0 do CSS de desktop!</code></pre>
                </div>
            </div>
        `
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initInterfacesIaView);
} else {
    initInterfacesIaView();
}
