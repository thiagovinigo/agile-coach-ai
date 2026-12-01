function initInterfacesIaView() {
    const data = typeof interfacesIaData !== 'undefined' ? interfacesIaData : window.interfacesIaData;
    if (!data || !window.createStandardToolView) return;

    window.createStandardToolView({
        containerId: 'interfaces-ia-view',
        title: 'Interfaces Absurdas com IA (Kit Completo)',
        badge: 'Masterclass UI · Design System + Dashboard + App Zero-JS',
        icon: '🎨',
        tagline: 'Pare de gerar telas genéricas com IA: extraia um Design System vivo, trave tokens exatos e construa Dashboards SaaS e Apps Mobile de estúdio',
        description: 'Acervo completo da <strong>Masterclass Criando Interfaces Absurdas com IA</strong> integrado ao portal com <strong>vídeo-aula narrada bilíngue (8 slides)</strong>, os <strong>3 Prompts de Engenharia de UI prontos para copiar</strong>, a <strong>Stack técnica</strong> e as <strong>3 Demos HTML Vivas</strong> (Design System, Dashboard Cadence Analytics e App Mobile Cadence Run Zero-JS) prontas para abrir direto no navegador.',
        themeColor: '#14b8a6',
        themeGradient: 'linear-gradient(135deg, #042f2e 0%, #0f172a 58%, #134e4a 100%)',
        itemType: 'UI com IA',
        pills: [
            { text: '🎬 Vídeo-Aula Bilíngue (8 Slides)' },
            { text: '🎨 Abrir Design System Vivo', link: 'interfaces-ia/kit/design-system.html' },
            { text: '📊 Abrir Dashboard Cadence', link: 'interfaces-ia/kit/dashboard.html' },
            { text: '📱 Abrir App Mobile Zero-JS', link: 'interfaces-ia/kit/app.html' },
            { text: '📝 3 Prompts Canônicos Completos' }
        ],
        tabs: [
            { id: 'all', label: '🌟 Kit Completo (8)' },
            { id: '0. Vídeo-Aula', label: '🎬 Vídeo-Aula Narrada (1)' },
            { id: '1. Método & Stack', label: '🧱 Método & Stack (2)' },
            { id: '2. Os 3 Prompts', label: '📝 Prompts Prontos (3)' },
            { id: '3. Demos Vivas', label: '🚀 Interfaces Vivas (2)' },
            { id: 'cheatsheet', label: '⚡ Cheatsheet: Fluxo em 3 Passos & Anti-Bugs' }
        ],
        data: data,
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
