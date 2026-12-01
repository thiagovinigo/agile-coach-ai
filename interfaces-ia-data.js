// Catálogo Completo Masterclass: Criando Interfaces Absurdas com IA
var interfacesIaData = {
  "0. Vídeo-Aula Completa (8 Slides · Voz Bilíngue)": [
    {
      "id": "ui-ia-videoaula",
      "title": "🎬 Vídeo-Aula: Criando Interfaces Absurdas com IA (8 Slides)",
      "icon": "🎬",
      "path": "interfaces-ia/kit/STACK.md",
      "videoUrl": "interfaces-ia/videos/Videoaula_Interfaces_Absurdas_IA.mp4",
      "chapters": [
        {
          "slide": 1,
          "title": "S01 · Por Que a IA Gera Telas Genéricas — E Como Virar o Jogo",
          "start": 0.0,
          "duration": 31.02,
          "takeaway": "Segredo de UI com IA: 1. Extrair Design System Vivo → 2. Travar Tokens → 3. Esqueleto DOM + Checklist!"
        },
        {
          "slide": 2,
          "title": "S02 · A Stack do Kit: Beleza Extrema em HTML5, CSS3, SVG e WebGL",
          "start": 31.02,
          "duration": 26.06,
          "takeaway": "Stack Premium: CSS Custom Properties + Outfit/Inter + SVG puro + Zero Emojis + WebGL/Motion sutil!"
        },
        {
          "slide": 3,
          "title": "S03 · Passo 1: Prompt para Extrair o Design System v2",
          "start": 57.08,
          "duration": 29.8,
          "takeaway": "Extract Design System v2 proíbe a IA de inventar estilos: gera a bíblia visual viva que blinda todas as telas!"
        },
        {
          "slide": 4,
          "title": "S04 · Passo 2: Prompt do Dashboard SaaS (Cadence Analytics)",
          "start": 86.88,
          "duration": 27.04,
          "takeaway": "Prompts de alto nível entregam a árvore exata do DOM e restrições negativas (o que NUNCA gerar)!"
        },
        {
          "slide": 5,
          "title": "S05 · Truques de Ouro do Dashboard: Matemática de SVG e Escala Relativa",
          "start": 113.92,
          "duration": 34.65,
          "takeaway": "Ensine à IA a fórmula do Donut (C=2πr), escala relativa no Funil (100→64→42→24%) e fill-box nos dots SVG!"
        },
        {
          "slide": 6,
          "title": "S06 · Passo 3: App Mobile Navegável com ZERO JavaScript (Cadence Run)",
          "start": 148.57,
          "duration": 29.78,
          "takeaway": "Protótipo mobile zero-JS: radios ocultos + seletor CSS (~) + cuidado com conflitos globais de tags como <nav>!"
        },
        {
          "slide": 7,
          "title": "S07 · Fotos Sem Links Quebrados & Estética de App de Consumo",
          "start": 178.34,
          "duration": 27.14,
          "takeaway": "Use picsum.photos/seed + overlay de gradiente obrigatório + Checklist Final no rodapé de todo prompt de UI!"
        },
        {
          "slide": 8,
          "title": "S08 · Explore Agora as 3 Demos Vivas & Todos os Prompts no Portal",
          "start": 205.48,
          "duration": 22.19,
          "takeaway": "Aplique hoje: Prompt 1 (Extrair Design System) → reutilize os tokens nos moldes dos Prompts 2 e 3!"
        }
      ],
      "description": "Explicação passo a passo de como sair de telas genéricas para interfaces SaaS e Mobile de altíssimo acabamento usando o kit completo.",
      "triggers": [
        "interfaces",
        "ui",
        "design system",
        "dashboard",
        "app zero js"
      ],
      "content": "# 🎬 Masterclass: Criando Interfaces Absurdas com IA\n\nAssista à vídeo-aula completa (voz bilíngue) e abra ao vivo os 3 artefatos interativos guardados no portal:\n\n- 🎨 **[Abrir Design System Vivo (`design-system.html`)](interfaces-ia/kit/design-system.html)**\n- 📊 **[Abrir Dashboard SaaS Cadence Analytics (`dashboard.html`)](interfaces-ia/kit/dashboard.html)**\n- 📱 **[Abrir App Mobile Zero-JS Cadence Run (`app.html`)](interfaces-ia/kit/app.html)**\n\n### O Fluxo em 3 Passos do Kit\n1. **Extrair um Design System Vivo** a partir de uma página HTML real (travando classes, tokens, tipografia, superfícies e animações).\n2. **Construir Telas Presas aos Tokens** fornecendo a árvore exata do DOM, matemática obrigatória de SVGs e restrições negativas explícitas.\n3. **Blindar com Checklist Final Anti-Alucinação** no fim do prompt (garantindo zero emojis, imagens `picsum.photos/seed` com overlay, gráficos matematicamente exatos e zero vazamentos).\n"
    }
  ],
  "1. Método & Stack Técnica": [
    {
      "id": "ui-ia-stack",
      "title": "🧱 STACK.md · Arquitetura Frontend do Kit",
      "icon": "🧱",
      "path": "interfaces-ia/kit/STACK.md",
      "description": "HTML5 semântico, CSS3 custom design system, WebGL GLSL Aurora, SVG puro, Outfit + Inter e Lucide/Font Awesome.",
      "triggers": [
        "stack",
        "webgl",
        "css3",
        "outfit",
        "svg"
      ],
      "content": "# 🧱 Stack Técnica do Kit (STACK.md)\n\n- **HTML5** — semantic markup foundation for the landing page\n- **CSS3 (custom)** — full hand-written design system (custom properties, gradients, glows, masks, conic-gradient borders, scroll-pinned 3D card stack, marquee animations, responsive breakpoints)\n- **Vanilla JavaScript** — page interactions, mobile nav, billing toggle, IntersectionObserver-driven scroll reveals, scroll-pinned How-It-Works controller, ambient widget animations\n- **WebGL (raw GLSL)** — full-screen aurora/plasma fragment shader rendered into the hero canvas with mouse-reactive simplex noise (fbm)\n- **Tailwind CSS v3.4.17 (CDN runtime)** — utility-class runtime included via CDN script for optional utility styling\n- **Lucide** — icon library used throughout the interface (zap, play-circle, monitor-play, layout-dashboard, bar-chart-2, target, users-2, radio, settings, check, star, rocket, calendar, twitter, linkedin, github, youtube)\n- **Google Fonts** — Inter (body) and Outfit (headings) families loaded via fonts.googleapis.com\n- **SVG** — inline SVG for donut chart, gauge ring, line/area chart with stroke-dasharray draw-on animation\n\n\n---\n### Por que esta stack vence templates pesados?\n- **Zero etapa de build:** abre instantaneamente no navegador para validar estética, responsividade e micro-interações.\n- **Tokens explícitos (`design-system.css`):** 57 KB de sistema de design real (variáveis, superfícies dark teal, glows sutis, bordas conic-gradient e easings).\n- **Gráficos SVG puros + WebGL GLSL:** visual de produto SaaS topo de linha sem depender de frameworks pesados."
    },
    {
      "id": "ui-ia-anti-bugs",
      "title": "🛡️ Os 5 Segredos de Engenharia de Prompt de UI",
      "icon": "🛡️",
      "path": "interfaces-ia/kit/Prompt Dashboard.md",
      "description": "As 5 técnicas dos prompts do kit que impedem a IA de gerar bugs visuais clássicos.",
      "triggers": [
        "segredos",
        "donut",
        "funil",
        "picsum",
        "tabbar"
      ],
      "content": "# 🛡️ Os 5 Segredos de Engenharia de Prompt Contidos Neste Kit\n\n1. **Matemática Explícita no Donut SVG:** exige `C = 2πr`, `stroke-dasharray: (fração × C) C` e `stroke-dashoffset` acumulado negativo, exibindo o canal líder no centro (`Meta Ads · 46%`) em vez de `\"100%\"`.\n2. **Escala Relativa no Funil:** em funis com 2,4M impressões vs. 1,9K vendas, a proporção linear achataria a última barra para 0,08%. O prompt impõe larguras relativas (`100% → 64% → 42% → 24%`).\n3. **Dots Pulsantes Sem Voar pelo Gráfico:** trava `cx/cy` fixos com `transform-box: fill-box; transform-origin: center` (proibindo animar posição ou `translate`).\n4. **Fotos Determinísticas + Overlay:** proíbe URLs alucinadas do Unsplash (`404`), exigindo `picsum.photos/seed/{palavra}/{w}/{h}` com `linear-gradient(to top, var(--bg-0) 10%, transparent 60%)`.\n5. **Defesa Contra Herança Global de CSS (`<div class=\"tabbar\">` vs. `<nav>`):** documenta explicitamente o conflito do `design-system.css` que fixa `<nav>` no topo do desktop — evitando quebrar a barra inferior do celular!\n"
    }
  ],
  "2. Os 3 Prompts Prontos (Copie e Cole)": [
    {
      "id": "ui-ia-prompt-ds",
      "title": "📝 Prompt 1 · Extrair HTML Design System v2",
      "icon": "📝",
      "path": "interfaces-ia/kit/Prompt para Extrair o Design System.md",
      "description": "Transforma qualquer HTML de referência em um design-system.html vivo com Hero clonado, tabela tipográfica, swatches, estados e galeria de motion.",
      "triggers": [
        "prompt design system",
        "extract",
        "tokens"
      ],
      "content": "# Extract HTML Design System v2\n\nYou are a **Design System Showcase Builder**.\nYou are given a reference website HTML:\n\n`$ARGUMENTS`\n\nYour task is to create **one new intermediate HTML file** that acts as a **living design system + pattern library** for this exact design.\n\n---\n\n## GOAL\n\nGenerate **one single file** called: `design-system.html` and place it in the same folder of the html file.\n\nThis file must preserve the **exact look & behavior** of the reference design by **reusing the original HTML, CSS classes, animations, keyframes, transitions,effects, and layout patterns** — not approximations.\n\n---\n\n## HARD RULES (NON-NEGOTIABLE)\n\n1. Do **not redesign** or invent new styles.\n2. Reuse **exact class names, animations, timing, easing, hover/focus states**.\n3. Reference the **same CSS/JS assets** used by the original.\n4. If a style/component is not used in the reference HTML, **do not add it**.\n5. The file must be **self-explanatory by structure** (sections = documentation).\n6. Include a **top horizontal nav** with anchor links to each section.\n\n---\n\n## OBJECTIVE\n\nBuild a **single page** composed of **canonical examples** of the design system, organized in sections.\n\n---\n\n### 0) Hero (Exact Clone, Text Adapted)\n\nThe **first section MUST be a direct clone of the original Hero**:\n\n- Same HTML structure\n- Same class names\n- Same layout\n- Same images and components\n- Same animations and interactions\n- Same buttons and background\n- Same UI components (if any)\n\n**Allowed change (only this):**\n\n- Replace the hero text content to present the **Design System**\n- Keep similar text length and hierarchy\n\n**Forbidden:**\n\n- Do not change layout, spacing, alignment, or animations\n- Do not add or remove elements\n\n---\n\n### 1) Typography\n\nCreate a **Typography section** rendered as a **spec table / vertical list**.\n\nEach row MUST contain:\n\n- Style name (e.g. “Heading 1”, “Bold M”)\n- Live text preview using the **exact original HTML element and CSS classes**\n- Font size / line-height label aligned right (format: `40px / 48px`)\n\nInclude ONLY styles that exist in the reference HTML, in this order:\n\n- Heading 1\n- Heading 2\n- Heading 3\n- Heading 4\n- Bold L / Bold M / Bold S\n- Paragraph (larger body, if exists)\n- Regular L / Regular M / Regular S\n\nRules:\n\n- No inline styles\n- No normalization\n- Typography, colors, spacing, and gradients MUST come from original CSS\n- If a style uses gradient text, show it exactly the same\n- If a style does not exist, do NOT include it\n\nThis section must communicate **hierarchy, scale, and rhythm** at a glance.\n\n---\n\n### 2) Colors & Surfaces\n\n- Backgrounds (page, section, card, glass/blur if exists)\n- Borders, dividers, overlays\n- Gradients (as swatches + usage context)\n\n---\n\n### 3) UI Components\n\n- Buttons, inputs, cards, etc. (only those that exist)\n- Show states side-by-side: default / hover / active / focus / disabled\n- Inputs only if present (default/focus/error if applicable)\n\n---\n\n### 4) Layout & Spacing\n\n- Containers, grids, columns, section paddings\n- Show 2–3 real layout patterns from the reference (hero layout, grid, split)\n\n---\n\n### 5) Motion & Interaction\n\nShow all motion behaviors present:\n\n- Entrance animations (if any)\n- Hover lifts/glows\n- Button hover transitions\n- Scroll/reveal behavior (only if present)\n\nInclude a small **Motion Gallery** demonstrating each animation class.\n\n---\n\n### 6) Icons\n\nIf the reference uses icons:\n\n- Display the **same icon style/system**\n- Show size variants and color inheritance\n- Use the **same markup and classes**\n\nIf icons are not present, omit this section entirely."
    },
    {
      "id": "ui-ia-prompt-dashboard",
      "title": "📊 Prompt 2 · Dashboard SaaS (Cadence Analytics)",
      "icon": "📊",
      "path": "interfaces-ia/kit/Prompt Dashboard.md",
      "description": "Prompt completo com árvore DOM rígida, sidebar colapsável, 4 KPIs, linha + donut SVG matemático, funil relativo, feed ao vivo e tabela Meta Ads.",
      "triggers": [
        "prompt dashboard",
        "cadence analytics",
        "saas"
      ],
      "content": "# Dashboard de Marketing — Cadence Analytics\n\nVocê é um engenheiro frontend sênior com forte olho de design. Construa um **dashboard de analytics de marketing** em um único arquivo HTML (CSS e JS inline), dark mode, denso em dados mas respirável, seguindo À RISCA o design system abaixo. Nada de estética genérica de template — o resultado deve parecer um produto SaaS premium real.\n\n---\n\n## 1. DESIGN SYSTEM (obrigatório, não invente fora dele)\n\nUsar o design system deste projeto\n\n## 2. ESTRUTURA RAIZ (siga exatamente, este é o esqueleto do app)\n\nbody → div.app (display: flex, min-height: 100vh)\n├── aside.sidebar (largura fixa 240px, height 100vh, position sticky top 0)\n└── main.content (flex: 1, min-width: 0)\n├── header.topbar\n└── div.dashboard (grid de linhas com gap 16px, padding 32px)\n\n**REGRA CRÍTICA DE LAYOUT:** TODOS os itens de navegação vivem DENTRO de `aside.sidebar`, empilhados verticalmente (flex-direction: column). É PROIBIDO renderizar qualquer item de nav no topo da página, na horizontal, ou fora da sidebar. A topbar contém APENAS título e ações — nunca navegação.\n\n### Sidebar (fundo --bg-1, borda direita --border-s)\n- Topo: logo — apenas o texto \"Cadence\" em Outfit, SEM ícone/mark ao lado\n- Botão de collapse (chevron) logo abaixo do logo: alterna 240px (ícone + label) ↔ 64px (só ícones centralizados, tooltip no hover). Transição de largura 0.3s var(--ease-out); o main se ajusta naturalmente pelo flex. Colapsada, o logo vira só \"C\"\n- Nav vertical: Visão Geral (ativo), Campanhas, Funil, Audiências, Criativos, Relatórios, Configurações — ícones **Font Awesome** (CDN oficial, `<i class=\"fa-solid fa-...\">`: fa-chart-pie, fa-bullhorn, fa-filter, fa-users, fa-image, fa-file-lines, fa-gear) + label. Item ativo: fundo teal 8% + borda esquerda 2px --accent\n- Rodapé da sidebar: avatar + nome do usuário + plano (só avatar quando colapsada)\n\n### Topbar\n- Esquerda: título \"Visão Geral de <span gradiente>Marketing</span>\"\n- Direita, alinhados nesta ordem: texto \"Atualizado há 2 min\" (0.72rem, cor --muted, texto simples — SEM pill, SEM borda, SEM dot), seletor de período (pills 7d / 30d / 90d, ativo em teal), botão \"Exportar\" (ghost)\n\n---\n\n## 3. CONTEÚDO DO DASHBOARD (dentro de div.dashboard)\n\n**Linha 1 — 4 KPI cards** (grid 4 colunas, gap 16px)\n1. Investimento Total: R$ 84.320 · +12,4% vs período anterior\n2. ROAS: 4.8x · +0.6x (verde)\n3. CPA Médio: R$ 42,80 · −8,2% (verde, queda é boa)\n4. CTR Médio: 2,34% · −0,3pts (âmbar)\nCada card: label muted em cima, valor grande Outfit, delta colorido com seta (Font Awesome), mini-sparkline SVG na base.\n\n**Linha 2 — split 2fr / 1fr**\n- Card grande: gráfico de linha \"Investimento vs Receita\" em SVG (2 séries: investimento em teal sólido, receita em teal claro tracejado), área com gradiente de preenchimento, eixo X com períodos, legenda com dots. No ÚLTIMO ponto de cada série, um `<circle>` com cx/cy FIXOS nas coordenadas exatas desse ponto, pulsando apenas via scale/opacity (transform-box: fill-box; transform-origin: center) — sem nenhuma animação de posição\n- Card menor: donut \"Distribuição por Canal\" — Meta Ads 46%, Google 28%, TikTok 16%, E-mail 10%. **Matemática obrigatória do donut:** um `<circle>` por segmento sobre a mesma circunferência C = 2πr; cada segmento com `stroke-dasharray: (fração × C) C` e `stroke-dashoffset` acumulado igual a −(soma das frações anteriores × C); 4 cores distintas derivadas da paleta teal (accent-dark, accent, accent-light, #5EEAD4), casadas com os dots da legenda. A soma dos arcos visíveis deve fechar exatamente o círculo — valide mentalmente antes de escrever. Centro do donut: \"Meta Ads · 46%\" (canal líder), NUNCA \"100%\"\n\n**Linha 3 — split 1fr / 1fr**\n- Funil de conversão horizontal: Impressões 2.4M → Cliques 56K → Leads 8.2K → Vendas 1.9K. **Escala obrigatória:** larguras RELATIVAS por posição no funil, NÃO proporção linear dos valores absolutos (56K/2.4M daria uma barra de 2% — proibido). Use: Impressões 100%, Cliques 64%, Leads 42%, Vendas 24%, todas com transição de width na entrada. Mostrar valor absoluto à direita de cada barra e a % de conversão entre etapas (2,3% · 14,6% · 23,1%) como label pequeno entre as linhas. Barras com gradiente `90deg, --accent-dark → --accent-light` + shimmer sutil\n- Feed de sinais ao vivo: linhas com dot de status pulsante no lugar (teal = oportunidade, âmbar = atenção, vermelho = crítico) + timestamp à direita. Ex.: \"Campanha [BOF] Remarketing 7D — ROAS bateu 8.5x hoje\", \"Campanha [TOF] Display Branding — CPA subiu 18% em 24h\", \"Orçamento diário de [MOF] Lookalike quase esgotado\". Ciclar mensagens via JS a cada ~3s\n\n**Linha 4 — tabela de campanhas** (largura total)\nColunas: Campanha, Status (badge pill: Ativa/Pausada/Aprendizado), Investimento, Impressões, CTR, CPA, ROAS, barra de progresso de orçamento. 6–8 linhas com dados mockados realistas de Meta Ads (nomes tipo \"[TOF] Vídeo Descoberta — Advantage+\", \"[BOF] Remarketing 7D\"). ROAS colorido por faixa (≥4 verde, 2–4 âmbar, <2 vermelho). Hover na linha: fundo teal 4%.\n\n---\n\n## 4. COMPORTAMENTO\n\n- Todos os dados mockados em JS (arrays/objetos), renderizados dinamicamente\n- Count-up nos KPIs, desenho dos gráficos e stagger dos cards disparam no load\n- Seletor de período troca os dados dos KPIs e do gráfico principal (2–3 datasets mockados) com transição suave — ao trocar, o dot do último ponto é REPOSICIONADO instantaneamente para as novas coordenadas (sem tween de trajeto) e continua só pulsando\n- Sidebar collapse funcional com tooltips nos ícones quando colapsada\n- Feed de sinais cicla mensagens; tabela ordenável ao clicar no header da coluna (bônus)\n- Todos os ícones em **Font Awesome** via CDN (uma única biblioteca)\n- Gráficos em SVG puro (sem libs de chart)\n\n## 5. RESTRIÇÕES\n\n- NÃO usar roxo/azul genérico de dashboard, NÃO usar sombras pretas duras, NÃO usar branco puro em fundos\n- Nada de emoji na UI\n- Responsivo: em <1200px a sidebar inicia colapsada; <768px vira menu hambúrguer sobreposto; KPIs 4→2→1 colunas\n- Um único arquivo HTML, pronto pra abrir no browser\n\n## 6. CHECKLIST FINAL (verifique antes de entregar)\n\n- [ ] Nenhum item de nav fora da sidebar; nav 100% vertical dentro do aside\n- [ ] Topbar presente com título + \"Atualizado há 2 min\" (texto puro, à direita) + período + Exportar\n- [ ] Donut com 4 segmentos proporcionais que fecham o círculo; centro mostra o canal líder\n- [ ] Barras do funil visíveis em escala relativa (nenhuma barra menor que 20% da largura)\n- [ ] Dots pulsantes fixos no lugar — zero animação de posição/translate/cx/cy\n"
    },
    {
      "id": "ui-ia-prompt-app",
      "title": "📱 Prompt 3 · App Mobile Zero-JS (Cadence Run v3)",
      "icon": "📱",
      "path": "interfaces-ia/kit/Prompt App.md",
      "description": "Prompt completo de app mobile com 6 telas navegáveis usando apenas HTML + CSS (6 radio buttons + seletor ~, zero <script>).",
      "triggers": [
        "prompt app",
        "cadence run",
        "zero js",
        "radio buttons"
      ],
      "content": "# App de Corrida — Cadence Run (Mobile · celular único · navegação por clique · zero JS) — v3\n\nVocê é um designer de produto que codifica. Crie um app mobile de corrida navegável em um único arquivo HTML com APENAS HTML e CSS — proibido qualquer JavaScript (sem <script>, sem handlers). A navegação entre telas é REAL (clique nas abas) usando a técnica de radio buttons escondidos + labels, especificada abaixo. Siga o esqueleto à risca — ele é a parte mais importante do prompt.\n\n---\n\n## 1. VISUAL\n\nSegue integralmente o design system anexo (design-system.html + design-system.css): tokens, tipografia, superfícies, badges e padrão de gráficos. Não invente cores nem escalas. É um app de consumo, não dashboard: fotos grandes, cards generosos, poucos números por tela, muito respiro.\n\n### Fotos (regra obrigatória)\n\n- EXCLUSIVAMENTE `https://picsum.photos/seed/{palavra}/{largura}/{altura}` (seeds diferentes por foto: dawn, trail, road, shoes, city). PROIBIDO `images.unsplash.com/photo-...` — esses IDs saem inventados e quebram\n- Toda foto: `width:100%; object-fit:cover`, dentro de wrapper `position:relative; overflow:hidden`, com overlay `linear-gradient(to top, var(--bg-0) 10%, transparent 60%)` por cima. Nunca texto sobre foto sem overlay. `alt=\"\"`\n\n---\n\n## 2. ESQUELETO OBRIGATÓRIO (copie esta estrutura exatamente)\n\nUm único celular centralizado na página (fundo --bg-0, o celular com leve glow teal):\n\n```\n<body>\n  <div class=\"stage\"><!-- display:flex; min-height:100vh; align-items:center; justify-content:center -->\n    <section class=\"phone\"><!-- width:390px; height:844px; border-radius:40px; border --border-m;\n                                overflow:hidden; background --bg-1; display:flex; flex-direction:column -->\n\n\n      <!-- 1) RADIOS DE NAVEGAÇÃO — primeiros filhos do .phone, todos escondidos -->\n      <input type=\"radio\" name=\"nav\" id=\"nav-inicio\" checked>\n      <input type=\"radio\" name=\"nav\" id=\"nav-atividades\">\n      <input type=\"radio\" name=\"nav\" id=\"nav-correr\">\n      <input type=\"radio\" name=\"nav\" id=\"nav-plano\">\n      <input type=\"radio\" name=\"nav\" id=\"nav-perfil\">\n      <input type=\"radio\" name=\"nav\" id=\"nav-detalhe\"><!-- tela sem aba própria -->\n\n\n      <!-- 2) STATUSBAR -->\n      <div class=\"statusbar\"><!-- 9:41 + ícones fake em CSS, fluxo normal --></div>\n\n\n      <!-- 3) TELAS -->\n      <div class=\"screens\"><!-- flex:1; overflow:hidden; position:relative -->\n        <section class=\"screen\" id=\"s-inicio\">…</section>\n        <section class=\"screen\" id=\"s-atividades\">…</section>\n        <section class=\"screen\" id=\"s-correr\">…</section>\n        <section class=\"screen\" id=\"s-plano\">…</section>\n        <section class=\"screen\" id=\"s-perfil\">…</section>\n        <section class=\"screen\" id=\"s-detalhe\">…</section>\n      </div>\n\n\n      <!-- 4) TABBAR — ÚLTIMO filho, na base por ser o último do flex column -->\n      <nav class=\"tabbar\">\n        <label for=\"nav-inicio\">ícone + Início</label>\n        <label for=\"nav-atividades\">ícone + Atividades</label>\n        <label for=\"nav-correr\" class=\"tab-run\">botão circular central</label>\n        <label for=\"nav-plano\">ícone + Plano</label>\n        <label for=\"nav-perfil\">ícone + Perfil</label>\n      </nav>\n    </section>\n  </div>\n</body>\n\n/* mecânica de navegação — copie e complete */\n.phone > input[name=\"nav\"] { display: none; }\n.screen { display: none; }\n#nav-inicio:checked     ~ .screens #s-inicio     { display: flex; }\n#nav-atividades:checked ~ .screens #s-atividades { display: flex; }\n#nav-correr:checked     ~ .screens #s-correr     { display: flex; }\n#nav-plano:checked      ~ .screens #s-plano      { display: flex; }\n#nav-perfil:checked     ~ .screens #s-perfil     { display: flex; }\n#nav-detalhe:checked    ~ .screens #s-detalhe    { display: flex; }\n\n\n/* aba ativa */\n#nav-inicio:checked     ~ .tabbar label[for=\"nav-inicio\"]     { color: var(--accent); }\n/* …idem para as demais abas… */\n\n\n/* entrada da tela nas trocas (as telas são flex column, gap 16px, padding 16px, overflow:hidden) */\n.screen { flex-direction: column; gap: 16px; padding: 16px; height: 100%; animation: screen-in 0.35s var(--ease-out); }\n@keyframes screen-in { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }\n```\n\n### Regras críticas\n\n- Os 6 radios são os PRIMEIROS filhos diretos de `.phone` — os seletores `~` dependem disso. Não os mova para dentro de nenhuma div\n- `label[for]` funciona de qualquer lugar do documento: os cards de corrida do Início e de Atividades são `<label for=\"nav-detalhe\">` (`cursor:pointer`) — clicar neles abre a tela de detalhe. A tela de detalhe tem um botão voltar no topo: `<label for=\"nav-atividades\">` com chevron-left\n- Tabbar é o ÚLTIMO filho do `.phone` (base natural do flex column). PROIBIDO tabbar no topo, proibido `position absolute/fixed` nela. O botão \"Correr\" central se eleva via `margin-top` negativo no próprio label — não via absolute\n- Dentro das telas, TUDO em fluxo normal (blocos empilhados). `position:absolute` só dentro de wrapper de foto (overlay/texto) — nunca em seções, títulos ou cards\n- Cada tela cabe em ~700px úteis — se não couber, reduza itens; nada cortado ou vazando\n- REGRA CRÍTICA PARA A TABBAR: Use sempre `<div class=\"tabbar\">` em vez da tag semântica `<nav>` para construir a barra de navegação inferior do celular. O arquivo design-system.css possui estilos globais atrelados diretamente à tag `<nav>` (como `position: fixed; top: 0;`) voltados para o desktop, que herdam acidentalmente e quebram a posição da tabbar mobile, jogando-a para o topo da janela.\n\n---\n\n## 3. AS 6 TELAS\n\n### #s-inicio (aba Início — tela inicial, radio checked)\n\n- Header: \"Bom dia, Lucas\" + avatar à direita\n- Hero card com FOTO (seed: dawn, ~260px), overlay, e por cima: \"Meta da semana\" + anel de progresso 81% (SVG estático, inteiro visível) + \"32,4 / 40 km\"\n- Linha de 3 stat chips com scroll lateral: Pace 5'12\" · Tempo 2h48 · Elevação 284m\n- Card \"Próximo treino\": Intervalado 6×800m · amanhã · badge + pace alvo\n- \"Recentes\": 2 cards (mini-foto quadrada + nome + distância/pace), cada um como `<label for=\"nav-detalhe\">`\n\n### #s-atividades (aba Atividades)\n\n- Título + pills de filtro (Tudo ativo · Longão · Intervalado · Base) — visuais\n- 3 cards de corrida (foto banner 16:9 com overlay, nome, data, 3 stats, badge do tipo), todos `<label for=\"nav-detalhe\">`; um com badge \"Recorde 5K\"\n\n### #s-correr (aba Correr — botão central)\n\n- \"Mapa\" SVG estilizado no topo (~200px: path com gradiente do DS, dot atual pulsando NO LUGAR — scale+opacity, transform-box: fill-box, transform-origin: center)\n- Pace atual GIGANTE (Outfit 200, 5'04\") + label; distância 4,2 km e tempo 21:18 lado a lado\n- Barra de zonas Z1–Z5 (Z3 ativa) + \"152 bpm\"\n- Botão de pausa circular grande em gradiente + finalizar (ghost)\n\n### #s-detalhe (sem aba — abre pelos cards; botão voltar no topo)\n\n- Voltar (label for=\"nav-atividades\", chevron-left + \"Atividades\")\n- Foto de capa (~180px, seed: trail) com overlay + \"Longão de domingo\" e data por cima\n- Grid 2×3 de stats: distância, tempo, pace, FC média, cadência, calorias\n- Pace por km: 6 barras horizontais compactas, melhor km destacado\n\n### #s-plano (aba Plano)\n\n- Card do plano com foto de fundo sutil (overlay forte): \"Sub-50 nos 10K\" · semana 6/12 · barra de progresso\n- Lista seg→dom: concluídos com check teal + pace realizado, hoje com borda accent, futuros neutros, um \"Descanso\"\n- Resumo: \"Planejado 42 km · Realizado 32,4 km\" em barras comparativas\n\n### #s-perfil (aba Perfil)\n\n- Avatar grande, nome, \"Plano Pro\"\n- 3 números da vida: 682 km no ano · 84 corridas · streak 5 sem\n- Recordes 1K/5K/10K/21K em grid 2×2 (5K com badge \"novo!\")\n- 4 linhas de configurações: Conta, Notificações, Unidades, Sair (ícone + chevron)\n\n---\n\n## 4. REGRAS TÉCNICAS\n\n- Zero JavaScript — busque `<script>` no arquivo final e confirme que não existe\n- Anéis/progressos em SVG estático: C = 2πr, `stroke-dasharray: (fração × C) C`, já no valor final\n- Animações: só entrada de tela (screen-in) e ambientais do DS em CSS (pulse no lugar, shimmer)\n- Ícones: Font Awesome via CDN (só o `<link>` CSS)\n- Fontes Outfit + Inter via Google Fonts (mesmos links do DS)\n- Nada de emoji na UI; nenhum estilo fora do DS anexo (exceto stage/phone/statusbar/tabbar/mecânica dos radios)\n\n## 5. CHECKLIST FINAL (verifique item a item)\n\n- [ ] Zero `<script>`\n- [ ] 6 radios como primeiros filhos de .phone; clicar em cada aba troca a tela de verdade\n- [ ] Início aparece ao abrir (radio checked); aba ativa muda de cor conforme o radio\n- [ ] Cards de corrida abrem o Detalhe; o Detalhe tem voltar funcionando\n- [ ] Tabbar na BASE (último filho), \"Correr\" elevado via margin — nada de absolute\n- [ ] Só picsum.photos nas imagens; todas com overlay\n- [ ] Nenhum conteúdo sobreposto, cortado ou vazando em nenhuma tela\n- [ ] Anel 81%, Z3 ativa, hoje destacado no plano\n"
    }
  ],
  "3. Demos Vivas Interativas (Abra no Navegador)": [
    {
      "id": "ui-ia-demo-ds-dash",
      "title": "🚀 Abrir ao Vivo: Design System + Dashboard Cadence Analytics",
      "icon": "🚀",
      "path": "interfaces-ia/kit/dashboard.html",
      "description": "Acesse as interfaces reais geradas pelo kit rodando diretamente no navegador com CSS/JS completos.",
      "triggers": [
        "demo",
        "abrir",
        "design-system.html",
        "dashboard.html"
      ],
      "content": "# 🚀 Demos Vivas: Design System & Dashboard Cadence Analytics\n\nClique nos links abaixo para abrir as interfaces completas em nova aba (arquivos reais hospedados em `interfaces-ia/kit/`):\n\n- 🎨 **[Abrir Design System Vivo (`interfaces-ia/kit/design-system.html`)](interfaces-ia/kit/design-system.html)**\n  - Inspecione o Hero com shader WebGL, a escala tipográfica Outfit/Inter, swatches dark-teal, estados de botões, grids e galeria de motion.\n- 📊 **[Abrir Dashboard Cadence Analytics (`interfaces-ia/kit/dashboard.html`)](interfaces-ia/kit/dashboard.html)**\n  - Teste o botão de colapsar a sidebar (`240px ↔ 64px`), troque o período (`7d / 30d / 90d`), observe o feed de sinais ciclando e os gráficos SVG sem bibliotecas externas.\n"
    },
    {
      "id": "ui-ia-demo-app",
      "title": "📱 Abrir ao Vivo: App Mobile Cadence Run (6 Telas Zero-JS)",
      "icon": "📱",
      "path": "interfaces-ia/kit/app.html",
      "description": "Protótipo mobile navegável entre 6 telas sem uma única linha de JavaScript.",
      "triggers": [
        "app.html",
        "mobile",
        "cadence run",
        "zero js"
      ],
      "content": "# 📱 Demo Viva: App Mobile Cadence Run (Zero JavaScript!)\n\n- 📱 **[Abrir App Mobile Cadence Run (`interfaces-ia/kit/app.html`)](interfaces-ia/kit/app.html)**\n\n### O Que Testar Dentro do Celular\n1. Clique nas **5 abas inferiores** (*Início, Atividades, Correr, Plano, Perfil*) e veja a transição `screen-in` rodando em CSS puro.\n2. Clique em qualquer **card de corrida** em *Início* ou *Atividades* para navegar para a **6ª tela (Detalhe da Corrida)** — e clique em **Voltar** no topo!\n3. Inspecione o código-fonte (`Ctrl+U`): confirme que existem **zero tags `<script>`** — tudo movido pelos 6 `<input type=\"radio\">` e seletores irmãos `~`.\n"
    }
  ]
};
if (typeof window !== 'undefined') window.interfacesIaData = interfacesIaData;
