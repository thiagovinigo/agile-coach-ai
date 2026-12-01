if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDiscoveryView);
} else {
    initDiscoveryView();
}

function initDiscoveryView() {
    const container = document.getElementById('discovery-view');
    if(!container || typeof discoveryData === 'undefined') return;

    container.innerHTML = '';

    const fwChaps = [{"slide": 40, "title": "Framework 1 · Dual Track Agile (Discovery & Delivery)", "start": 812.42, "duration": 27.81, "takeaway": "Dual Track Agile: um único time rodando Upstream (validar futuro) e Downstream (codar presente) juntos!"}, {"slide": 41, "title": "Framework 2 · Continuous Discovery & OST (Teresa Torres)", "start": 840.23, "duration": 29.37, "takeaway": "Árvore OST (Teresa Torres): Outcome (Meta) → Oportunidades (Dores) → Soluções → Experimentos rápidos!"}, {"slide": 42, "title": "Framework 3 · Lean Inception (Paulo Caroli)", "start": 869.6, "duration": 30.09, "takeaway": "Lean Inception (5 dias): corta gorduras no 'É/Não Faz', trava esforço no Sequenciador e entrega o Canvas MVP."}, {"slide": 43, "title": "Framework 4 · Design Sprint (Google Ventures)", "start": 899.69, "duration": 27.69, "takeaway": "Design Sprint: Seg Alvo → Ter Crazy 8's → Qua Super Voto → Qui Fachada Figma → Sex Teste c/ 5 usuários!"}, {"slide": 44, "title": "Framework 5 · Product Backlog Building — PBB (Fábio Aguiar)", "start": 927.38, "duration": 27.57, "takeaway": "PBB fecha o ciclo completo: Canvas MVP → Passos → PBIs pequenos → User Stories + BDD (Dado/Quando/Então)!"}];
    const fmtSec = (sec) => String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(Math.floor(sec % 60)).padStart(2, '0');

    const introHeader = document.createElement('div');
    introHeader.style.padding = '20px 30px';
    introHeader.style.backgroundColor = '#fff';
    introHeader.style.borderBottom = '1px solid #edebe9';
    introHeader.style.marginBottom = '20px';
    introHeader.innerHTML = `
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px;">
            <div>
                <h2 style="margin-top:0; color:#0f172a; margin-bottom:6px;">🔍 Product Discovery & Vídeo-Aula Narrada</h2>
                <p style="font-size:1rem; line-height:1.5; color:#475569; margin:0;">
                    Metodologias ágeis de Descoberta de Produto explicadas em texto e em vídeo-aula narrada Full HD.
                </p>
            </div>
            <button id="toggle-disc-vid-btn" style="background:#0d9488; color:#fff; border:none; padding:10px 16px; border-radius:8px; font-weight:700; cursor:pointer; font-size:0.9rem;">
                🎬 Mostrar / Ocultar Vídeo-Aula Completa
            </button>
        </div>
        <div id="disc-prod-video-box" style="margin-top:16px; background:#090e1c; border:1px solid #1e293b; border-radius:12px; overflow:hidden;">
            <video id="prod-disc-video" src="discovery-ia/videos/Videoaula_Completa_Discovery.mp4" controls preload="metadata" style="width:100%; max-height:460px; display:block; background:#000;"></video>
            <div style="padding:12px 16px; background:#0f172a; border-top:1px solid #1e293b;">
                <div style="font-size:11.5px; font-weight:700; color:#94a3b8; text-transform:uppercase; margin-bottom:8px;">
                    ⚡ Pular Direto para os 5 Frameworks Ágeis na Vídeo-Aula (ou assista do 00:00 para o Discovery de IA completo):
                </div>
                <div style="display:flex; flex-wrap:wrap; gap:8px;">
                    <button type="button" onclick="(function(){var v=document.getElementById('prod-disc-video'); v.currentTime=0; v.play();})()" style="background:#1e293b; color:#38bdf8; border:1px solid #334155; border-radius:6px; padding:6px 10px; font-size:12px; font-weight:700; cursor:pointer;">00:00 · Início (Discovery IA)</button>
                    ${fwChaps.map(c => `<button type="button" onclick="(function(){var v=document.getElementById('prod-disc-video'); v.currentTime=${c.start}+0.05; v.play();})()" style="background:#134e4a; color:#f8fafc; border:1px solid #0d9488; border-radius:6px; padding:6px 10px; font-size:12px; font-weight:600; cursor:pointer;">${fmtSec(c.start)} · ${c.title}</button>`).join('')}
                </div>
            </div>
        </div>
    `;
    container.appendChild(introHeader);

    const toggleBtn = introHeader.querySelector('#toggle-disc-vid-btn');
    const vidBox = introHeader.querySelector('#disc-prod-video-box');
    toggleBtn.onclick = () => {
        vidBox.style.display = vidBox.style.display === 'none' ? 'block' : 'none';
    };

    const layout = document.createElement('div');
    layout.className = 'kb-layout';

    const sidebar = document.createElement('div');
    sidebar.className = 'kb-sidebar';
    sidebar.style.overflowY = 'auto';

    const contentArea = document.createElement('div');
    contentArea.className = 'kb-page-content';
    contentArea.style.overflowY = 'auto';

    layout.appendChild(sidebar);
    layout.appendChild(contentArea);
    container.appendChild(layout);

    let firstBtn = null;

    if (discoveryData["Product Discovery"]) {
        const catHeader = document.createElement('div');
        catHeader.className = 'kb-category-header';
        catHeader.style.padding = '12px 15px';
        catHeader.style.fontWeight = 'bold';
        catHeader.style.color = '#323130';
        catHeader.style.backgroundColor = '#f3f2f1';
        catHeader.style.borderLeft = '4px solid #14b8a6';
        catHeader.style.cursor = 'pointer';
        catHeader.style.marginTop = '10px';
        catHeader.style.marginBottom = '2px';
        catHeader.style.borderRadius = '0 6px 6px 0';
        catHeader.innerText = 'Tópicos de Discovery';
        sidebar.appendChild(catHeader);

        const skillsContainer = document.createElement('div');
        skillsContainer.className = 'kb-skills-list';
        skillsContainer.style.display = 'block';
        sidebar.appendChild(skillsContainer);

        discoveryData["Product Discovery"].forEach(item => {
            const btn = document.createElement('div');
            btn.className = 'kb-nav-btn';
            btn.innerText = "📄 " + item.title;

            btn.onclick = async () => {
                document.querySelectorAll('#discovery-view .kb-nav-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                contentArea.innerHTML = '<div style="text-align:center; padding:40px; color:#64748b;">⏳ Carregando ' + item.title + '...</div>';

                try {
                    let text;
                    if (typeof item.content === 'string') {
                        text = item.content;
                    } else {
                        const response = await fetch(item.path + '?v=' + new Date().getTime());
                        if(!response.ok) throw new Error('Falha ao carregar');
                        text = await response.text();
                    }

                    let parsed = text
                        .replace(/^### (.*$)/gim, '<h3 style="margin-top:20px; color:#0f172a;">$1</h3>')
                        .replace(/^## (.*$)/gim, '<h2 style="margin-top:25px; color:#0f172a; border-bottom:1px solid #e2e8f0; padding-bottom:5px;">$1</h2>')
                        .replace(/^# (.*$)/gim, '<h1 style="color:#0f172a;">$1</h1>')
                        .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
                        .replace(/\*(.*?)\*/gim, '<em>$1</em>')
                        .replace(/`(.*?)`/gim, '<code style="background:#e2e8f0; padding:2px 4px; border-radius:3px; font-family:monospace; color:#ef4444;">$1</code>')
                        .replace(/\n\n/gim, '<br><br>');

                    const headerCard = `
<div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px; margin-bottom: 30px; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
    <h3 style="margin-top:0; color:#0f172a; display:flex; align-items:center; justify-content:space-between; gap:8px; font-size: 1.1rem; margin-bottom: 15px;">
        <span><span>📚</span> Resumo Rápido</span>
        ${window.favoritesManager ? window.favoritesManager.renderButton(item.id || item.title, item.title, 'Product Discovery', item.path) : ''}
    </h3>
    <div style="background:#f1f5f9; border:1px solid #cbd5e1; padding:8px 12px; border-radius:4px; font-family:monospace; font-size:0.85rem; color:#475569; word-break:break-all; margin-bottom: 20px;">
        📂 <strong>Repositório:</strong> ${item.path}
    </div>
    <div style="display: flex; gap: 10px; margin-bottom: 20px;">
        <a href="${item.path}" download="${item.title}.md" style="display:inline-block; background-color:#14b8a6; color:#fff; padding:10px 20px; border-radius:6px; text-decoration:none; font-weight:bold; font-size:0.95rem; box-shadow:0 2px 4px rgba(0,0,0,0.1);">
            ⬇️ Baixar Arquivo da Skill
        </a>
        <a href="${item.path}" target="_blank" style="display:inline-block; background-color:#f8fafc; color:#334155; padding:10px 20px; border-radius:6px; text-decoration:none; font-weight:bold; border: 1px solid #cbd5e1; font-size:0.95rem;">
            👀 Ver Arquivo
        </a>
    </div>
    <h3 style="margin-top:0; color:#0f172a; display:flex; align-items:center; gap:8px; font-size: 1.1rem;">
        <span>🧠</span> O que é?
    </h3>
    <p style="margin-top:5px; color:#475569; font-size: 0.95rem;">
        O módulo <strong>${item.title}</strong> é um guia conceitual e prático focado em Product Discovery, pesquisa com usuários e validação de ideias.
    </p>
    <h3 style="margin-top:20px; color:#0f172a; display:flex; align-items:center; gap:8px; font-size: 1.1rem;">
        <span>⏱️</span> Quando usar?
    </h3>
    <p style="margin-top:5px; color:#475569; font-size: 0.95rem; font-weight: 500;">
        ${item.description}
    </p>
</div>
`;
                    contentArea.innerHTML = `<div style="font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color:#333; line-height:1.6;">` + headerCard + parsed + `</div>`;
                    if (window.mountSubtopicMemorex) {
                        window.mountSubtopicMemorex(contentArea, item.title, item.id, 'discovery-view');
                    }
                } catch(e) {
                    contentArea.innerHTML = '<div style="color:#ef4444; padding:20px;">Erro ao carregar o documento: ' + e.message + '</div>';
                }
            };

            skillsContainer.appendChild(btn);
            if(!firstBtn) firstBtn = btn;
        });

        if(firstBtn) {
            setTimeout(() => {
                firstBtn.click();
            }, 100);
        }
    }
}
window.renderDiscoveryView = initDiscoveryView;
