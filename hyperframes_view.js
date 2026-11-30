function initHyperframesView() {
    const data = typeof hyperframesData !== 'undefined' ? hyperframesData : window.hyperframesData;
    if (!data || !window.createStandardToolView) return;

    window.createStandardToolView({
        containerId: 'hyperframes-view',
        title: 'HyperFrames (HeyGen AI Video Engine)',
        badge: 'Apache 2.0 · HTML-to-Video for Agents',
        icon: '🎥',
        tagline: 'Write HTML. Render Video. Built for Agents — O framework open-source da HeyGen que transforma HTML, CSS e GSAP em vídeos MP4 determinísticos',
        description: 'O <strong>HyperFrames</strong> (criado pela <strong>HeyGen</strong>) é um motor e editor de vídeo open-source feito sob medida para humanos e agentes de IA (Claude Code, Antigravity, Cursor, Codex). Sem exigir React nem etapa de build, ele renderiza composições HTML quadro a quadro em Headless Chrome + FFmpeg, acompanhado de <strong>9 Skills oficiais</strong> (incluindo <code>/reverse-any-video</code> e <code>~450 blocos prontos</code>) e do padrão <strong>Frame.md</strong>.',
        themeColor: '#f43f5e',
        themeGradient: 'linear-gradient(135deg, #4c0519 0%, #0f172a 58%, #311042 100%)',
        githubRepo: 'https://github.com/heygen-com/hyperframes',
        itemType: 'HyperFrames',
        pills: [
            { text: '🎬 Vídeo-Aula Narrada Inclusa (10 Slides)' },
            { text: '⭐ GitHub: heygen-com/hyperframes', link: 'https://github.com/heygen-com/hyperframes' },
            { text: '🌐 hyperframes.heygen.com', link: 'https://hyperframes.heygen.com/introduction' },
            { text: '🧩 ~450 Blocos no Catálogo Oficial' },
            { text: '🔄 /reverse-any-video (Clona Vídeo em HTML)' },
            { text: '🎞️ Frame.md (Design System p/ Câmera)' },
            { text: '⚡ Instalar: npx skills add heygen-com/hyperframes', copyText: 'npx skills add heygen-com/hyperframes' }
        ],
        tabs: [
            { id: 'all', label: '🌟 Ecossistema Completo (21)' },
            { id: '0. Vídeo-Aula', label: '🎬 Vídeo-Aula Narrada (1)' },
            { id: '1. Fundamentos', label: '🎥 Fundamentos & Arquitetura (4)' },
            { id: '2. Core Skills', label: '🌟 6 Core Skills Oficiais (6)' },
            { id: '3. On-Demand', label: '🌉 Figma, Slideshow & Remotion (3)' },
            { id: '4. Guias da CLI', label: '⚙️ GSAP, Áudio & Render (4)' },
            { id: '5. Frame.md', label: '🎞️ Frame.md & Presets (3)' },
            { id: 'cheatsheet', label: '🚀 Cheatsheet: CLI & Instalação nos Agentes' }
        ],
        data: data,
        cheatsheetHtml: `
            <div style="padding:10px 20px 40px; background:#fff; min-height:100%; border-radius:12px;">
                <div style="margin-bottom:24px; border-bottom:2px solid #e2e8f0; padding-bottom:16px;">
                    <h2 style="color:#0f172a; margin:0 0 6px 0; display:flex; align-items:center; gap:10px;">
                        <span>🎥</span> HeyGen HyperFrames — Guia Rápido de Instalação, Skills & Renderização MP4
                    </h2>
                    <p style="color:#64748b; margin:0; font-size:15px;">
                        Requisitos locais: <strong>Node.js 22.19+</strong> e <strong>FFmpeg</strong> instalado no sistema.
                    </p>
                </div>

                <div class="ruflo-cheatsheet-card" style="border-left: 4px solid #f43f5e;">
                    <div class="ruflo-cheatsheet-title">
                        <span>🤖</span> 1. Dar as Skills do HyperFrames ao Seu Agente (Claude Code, Cursor, Codex, Antigravity)
                    </div>
                    <div class="tool-code-container">
                        <div class="tool-code-header">
                            <span>Terminal</span>
                            <button class="tool-copy-btn" onclick="copyToolCodeSnippet(this)">Copiar</button>
                        </div>
                        <pre class="tool-code-block"><code># Instalar com seletor interativo (escolha "Core Skills")
npx skills add heygen-com/hyperframes

# Ou atualizar/instalar direto o pacote Core sem menu interativo:
npx hyperframes skills update

# Instalar todas as 9 skills (incluindo /figma, /slideshow e /remotion-to-hyperframes):
npx skills add heygen-com/hyperframes --all

# Via Marketplace nativo do Claude Code:
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes</code></pre>
                    </div>
                </div>

                <div class="ruflo-cheatsheet-card" style="border-left: 4px solid #6366f1;">
                    <div class="ruflo-cheatsheet-title">
                        <span>🎬</span> 2. Criar, Adicionar Blocos do Catálogo, Previsualizar e Renderizar MP4
                    </div>
                    <div class="tool-code-container">
                        <div class="tool-code-header">
                            <span>CLI Workflow</span>
                            <button class="tool-copy-btn" onclick="copyToolCodeSnippet(this)">Copiar</button>
                        </div>
                        <pre class="tool-code-block"><code># Criar novo projeto de vídeo HTML
npx hyperframes init meu-video-lancamento
cd meu-video-lancamento

# Instalar componentes editáveis prontos (~450 blocos no catálogo)
npx hyperframes add flash-through-white   # Transição shader WebGL
npx hyperframes add data-chart            # Gráfico animado de dados
npx hyperframes add instagram-follow      # Overlay social

# Validar contrato HTML, abrir timeline ao vivo e exportar MP4 determinístico
npx hyperframes lint
npx hyperframes preview
npx hyperframes render</code></pre>
                    </div>
                </div>

                <div class="ruflo-cheatsheet-card" style="border-left: 4px solid #10b981;">
                    <div class="ruflo-cheatsheet-title">
                        <span>🧱</span> 3. Exemplo Mínimo de Composição HTML + GSAP Seekable
                    </div>
                    <div class="tool-code-container">
                        <div class="tool-code-header">
                            <span>index.html</span>
                            <button class="tool-copy-btn" onclick="copyToolCodeSnippet(this)">Copiar</button>
                        </div>
                        <pre class="tool-code-block"><code>&lt;div id="stage" data-composition-id="launch" data-start="0" data-width="1920" data-height="1080"&gt;
  &lt;video class="clip" data-start="0" data-duration="6" data-track-index="0" src="intro.mp4" muted playsinline&gt;&lt;/video&gt;
  &lt;h1 id="title" class="clip" data-start="1" data-duration="4" data-track-index="1"&gt;Launch Day&lt;/h1&gt;
  &lt;audio data-start="0" data-duration="6" data-track-index="2" data-volume="0.5" src="music.wav"&gt;&lt;/audio&gt;

  &lt;script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"&gt;&lt;/script&gt;
  &lt;script&gt;
    const tl = gsap.timeline({ paused: true });
    tl.from("#title", { opacity: 0, y: 40, duration: 0.8 }, 1);
    window.__timelines = window.__timelines || {};
    window.__timelines.launch = tl;
  &lt;/script&gt;
&lt;/div&gt;</code></pre>
                    </div>
                </div>
            </div>
        `
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHyperframesView);
} else {
    initHyperframesView();
}
window.renderHyperframesView = initHyperframesView;
