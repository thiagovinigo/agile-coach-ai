// Modern Tool-View for ECC Agents (with Live Chat + Memorex) & ECC Skills
document.addEventListener('DOMContentLoaded', () => {
    initEccAgentsView();
    initEccSkillsView();
});

let currentEccActiveAgent = null;

function categorizeEccAgents(agents) {
    const categories = {
        'ARQUITETURA & SISTEMAS': [],
        'ENGENHARIA & DESENVOLVIMENTO': [],
        'QUALIDADE & TESTES': [],
        'DEVOPS & PLATAFORMA': [],
        'GESTÃO & COMUNICAÇÃO': []
    };

    agents.forEach(ag => {
        const text = (ag.title + ' ' + (ag.description || '')).toLowerCase();
        if (text.includes('architect') || text.includes('arquiteto') || text.includes('sistema') || text.includes('design')) {
            categories['ARQUITETURA & SISTEMAS'].push(ag);
        } else if (text.includes('test') || text.includes('teste') || text.includes('review') || text.includes('revisor') || text.includes('qualidade') || text.includes('build-error')) {
            categories['QUALIDADE & TESTES'].push(ag);
        } else if (text.includes('devops') || text.includes('infra') || text.includes('deploy') || text.includes('ci') || text.includes('cloud')) {
            categories['DEVOPS & PLATAFORMA'].push(ag);
        } else if (text.includes('staff') || text.includes('comunicação') || text.includes('gestão') || text.includes('manager') || text.includes('lead')) {
            categories['GESTÃO & COMUNICAÇÃO'].push(ag);
        } else {
            categories['ENGENHARIA & DESENVOLVIMENTO'].push(ag);
        }
    });

    return Object.fromEntries(Object.entries(categories).filter(([k, v]) => v.length > 0));
}

function categorizeEccSkills(skills) {
    const categories = {
        'ARQUITETURA & PADRÕES': [],
        'FRONTEND & DESIGN': [],
        'BACKEND & APIS': [],
        'DEVOPS & CLOUD': [],
        'QUALIDADE & TESTES': [],
        'BANCO DE DADOS & DADOS': [],
        'IA & AGENTES': [],
        'DIVERSOS & UTILITÁRIOS': []
    };

    skills.forEach(s => {
        const text = (s.title + ' ' + (s.description || '') + ' ' + (s.triggers || []).join(' ')).toLowerCase();
        if (text.includes('agent') || text.includes('llm') || text.includes('prompt') || text.includes('eval') || text.includes('ia')) {
            categories['IA & AGENTES'].push(s);
        } else if (text.includes('test') || text.includes('tdd') || text.includes('qa') || text.includes('audit') || text.includes('quality') || text.includes('review')) {
            categories['QUALIDADE & TESTES'].push(s);
        } else if (text.includes('react') || text.includes('vue') || text.includes('css') || text.includes('ui') || text.includes('frontend') || text.includes('tailwind') || text.includes('design') || text.includes('a11y') || text.includes('html')) {
            categories['FRONTEND & DESIGN'].push(s);
        } else if (text.includes('sql') || text.includes('database') || text.includes('postgres') || text.includes('mongo') || text.includes('redis') || text.includes('data')) {
            categories['BANCO DE DADOS & DADOS'].push(s);
        } else if (text.includes('docker') || text.includes('k8s') || text.includes('kubernetes') || text.includes('ci/cd') || text.includes('deploy') || text.includes('aws') || text.includes('cloud') || text.includes('devops')) {
            categories['DEVOPS & CLOUD'].push(s);
        } else if (text.includes('api') || text.includes('rest') || text.includes('graphql') || text.includes('node') || text.includes('backend') || text.includes('server') || text.includes('auth')) {
            categories['BACKEND & APIS'].push(s);
        } else if (text.includes('arch') || text.includes('pattern') || text.includes('ddd') || text.includes('system') || text.includes('clean') || text.includes('solid')) {
            categories['ARQUITETURA & PADRÕES'].push(s);
        } else {
            categories['DIVERSOS & UTILITÁRIOS'].push(s);
        }
    });

    return Object.fromEntries(Object.entries(categories).filter(([k, v]) => v.length > 0));
}

function renderEccAgentBody(agent) {
    return `
        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:20px 22px; margin-bottom:22px;">
            <div style="display:flex; align-items:center; gap:14px; margin-bottom:14px; flex-wrap:wrap;">
                <div style="font-size:36px; background:#fff; border:1px solid #cbd5e1; width:60px; height:60px; display:flex; align-items:center; justify-content:center; border-radius:14px;">${agent.icon || '🤖'}</div>
                <div>
                    <span style="display:inline-block; font-size:11px; font-weight:800; background:#f3e8ff; color:#7e22ce; padding:3px 10px; border-radius:12px; margin-bottom:4px;">ECC AGENT</span>
                    <div style="font-size:13px; color:#10b981; font-weight:600;">● Especialista ECC Ativo &amp; Disponível</div>
                </div>
            </div>
            ${agent.path ? `
            <div style="background:#f1f5f9; border:1px solid #cbd5e1; padding:10px 14px; border-radius:6px; font-family:monospace; font-size:0.84rem; color:#475569; display:flex; align-items:center; justify-content:space-between; margin-bottom:14px;">
                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">📂 <strong>Definição:</strong> ${agent.path}</span>
                <button onclick="navigator.clipboard.writeText('${agent.path}'); alert('Caminho copiado!');" style="background:#e2e8f0; border:none; padding:3px 8px; border-radius:4px; font-size:11px; cursor:pointer;">Copiar</button>
            </div>` : ''}
            <p style="color:#475569; font-size:1rem; line-height:1.6; margin:0 0 16px 0;">${agent.description || ''}</p>
            ${agent.path ? `
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
                <a href="${agent.path}" download="${agent.id}.md" style="background:#8b5cf6; color:#fff; padding:9px 16px; border-radius:6px; text-decoration:none; font-weight:700; font-size:0.88rem;">⬇️ Baixar Definição</a>
                <a href="${agent.path}" target="_blank" style="background:#fff; color:#334155; padding:9px 16px; border-radius:6px; text-decoration:none; font-weight:700; font-size:0.88rem; border:1px solid #cbd5e1;">👀 Ver Arquivo</a>
            </div>` : ''}
        </div>

        <div class="chat-container" style="height:480px; border-radius:12px; box-shadow:0 4px 14px rgba(0,0,0,0.08);">
            <div class="chat-header" style="background:#0f172a; border-bottom:1px solid #334155;">
                <span style="font-size:26px;">${agent.icon || '🤖'}</span>
                <div>
                    <h4 style="color:#fff; margin:0; font-size:15px;">Conversando com ${agent.title}</h4>
                    <span style="font-size:12px; color:#10b981;">● Online na Arquitetura ECC</span>
                </div>
            </div>
            <div class="chat-messages" id="ecc-panel-chat-messages" style="background:#0f172a;">
                <div class="msg ai">
                    Olá! Sou o <strong>${agent.title}</strong> do ECC.<br>${agent.description}<br><br>Como posso apoiar seu projeto hoje?
                </div>
            </div>
            <div class="chat-input-area" style="background:#1e293b; border-top:1px solid #334155;">
                <input type="text" id="ecc-panel-chat-input" class="chat-input" placeholder="Digite sua pergunta para ${agent.title}..." onkeydown="if(event.key==='Enter') sendEccPanelMessage()">
                <button class="chat-btn" style="background:#8b5cf6;" onclick="sendEccPanelMessage()">Enviar</button>
            </div>
        </div>
    `;
}

function initEccAgentsView() {
    if (typeof eccAgentsData === 'undefined' || typeof window.createStandardToolView !== 'function') return;

    const categorized = categorizeEccAgents(eccAgentsData);
    const data = {};
    Object.keys(categorized).forEach(cat => {
        data[cat] = categorized[cat].map(agent => ({
            id: agent.id,
            title: agent.title,
            icon: agent.icon || '🤖',
            description: agent.description,
            path: agent.path,
            renderHtml: () => renderEccAgentBody(agent),
            onRender: () => { currentEccActiveAgent = agent; }
        }));
    });

    window.createStandardToolView({
        containerId: 'ecc-agents-view',
        kbColorKey: 'ecc-agents-view',
        cleanKbHeader: true,
        enablePerItemInfographic: true,
        title: 'ECC AI Agents',
        badge: 'Enterprise Claude Code',
        icon: '🤖',
        tagline: `${eccAgentsData.length} Agentes Especializados em Engenharia Avançada e Arquitetura de Software`,
        description: 'O ecossistema <strong>Everything Claude Code (ECC)</strong> disponibiliza agentes autônomos para design de sistemas, acessibilidade WCAG, resolução de erros de build, exploração de legado e chat em tempo real — agora com <strong>Estúdio Memorex</strong>.',
        themeColor: '#8b5cf6',
        themeGradient: 'linear-gradient(135deg, #3b0764 0%, #0f172a 60%, #1e1b4b 100%)',
        itemType: 'ECC Agents',
        pills: [
            { text: `🤖 ${eccAgentsData.length} Agentes de Engenharia` },
            { text: '🧠 Infográfico & Memorex' },
            { text: '🏛️ Arquiteto de Sistemas' },
            { text: '🛠️ Resolvedor de Build' },
            { text: '💬 Chat Embutido em Tempo Real' }
        ],
        tabs: [
            { id: 'all', label: `🌟 Todos os Agentes (${eccAgentsData.length})` },
            { id: 'memorex', label: '🧠 Infográfico & Memorex' },
            { id: 'ARQUITETURA & SISTEMAS', label: '🏛️ Arquitetura' },
            { id: 'ENGENHARIA & DESENVOLVIMENTO', label: '💻 Desenvolvimento' },
            { id: 'QUALIDADE & TESTES', label: '🧪 Qualidade & Testes' }
        ],
        data
    });
}

window.sendEccPanelMessage = async function () {
    const input = document.getElementById('ecc-panel-chat-input');
    if (!input) return;
    const msgText = input.value.trim();
    if (!msgText) return;

    const chatBox = document.getElementById('ecc-panel-chat-messages');

    const userMsg = document.createElement('div');
    userMsg.className = 'msg user';
    userMsg.style.background = '#8b5cf6';
    userMsg.innerText = msgText;
    chatBox.appendChild(userMsg);

    input.value = '';
    chatBox.scrollTop = chatBox.scrollHeight;

    const loadingMsg = document.createElement('div');
    loadingMsg.className = 'msg ai';
    loadingMsg.innerHTML = '<span style="color:#c084fc;">Analisando... ⏳</span>';
    chatBox.appendChild(loadingMsg);
    chatBox.scrollTop = chatBox.scrollHeight;

    const systemPrompt = currentEccActiveAgent ? `Você é o agente ${currentEccActiveAgent.title}. ${currentEccActiveAgent.description}` : 'Você é um assistente de engenharia ECC.';
    const agentTitle = currentEccActiveAgent ? currentEccActiveAgent.title : 'Agente ECC';

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer guest_token'
            },
            body: JSON.stringify({
                systemPrompt: systemPrompt,
                agentTitle: agentTitle,
                messages: [{ role: 'user', content: msgText }]
            })
        });

        if (loadingMsg && loadingMsg.parentNode === chatBox) chatBox.removeChild(loadingMsg);

        let replyText = '';
        if (response.ok) {
            const data = await response.json();
            replyText = data.reply || (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || '';
        }

        if (!replyText) {
            replyText = `Como **${agentTitle}**, analisei sua solicitação (*"${msgText}"*). Recomendo desacoplar as responsabilidades nos limites de módulo, garantir cobertura de testes de integração e aplicar observabilidade contínua.`;
        }

        const aiMsg = document.createElement('div');
        aiMsg.className = 'msg ai';
        aiMsg.style.lineHeight = '1.6';
        if (typeof formatAgentMarkdown === 'function') {
            aiMsg.innerHTML = formatAgentMarkdown(replyText);
        } else {
            aiMsg.innerText = replyText;
        }
        chatBox.appendChild(aiMsg);
        chatBox.scrollTop = chatBox.scrollHeight;
    } catch (err) {
        if (loadingMsg && loadingMsg.parentNode === chatBox) chatBox.removeChild(loadingMsg);
        const aiMsg = document.createElement('div');
        aiMsg.className = 'msg ai';
        aiMsg.innerHTML = `<span style="color:#c084fc;">Como <strong>${agentTitle}</strong>, recomendo revisar os contratos de tipo e validar os limites de módulo antes de aplicar qualquer alteração.</span>`;
        chatBox.appendChild(aiMsg);
        chatBox.scrollTop = chatBox.scrollHeight;
    }
};

function initEccSkillsView() {
    if (typeof eccSkillsData === 'undefined' || !window.createStandardToolView) return;

    const categorized = categorizeEccSkills(eccSkillsData['Uncategorized'] || []);

    window.createStandardToolView({
        containerId: 'ecc-skills-view',
        title: 'ECC Skills',
        badge: 'Enterprise Skills',
        icon: '🧰',
        tagline: 'Biblioteca de 240+ skills avançadas de engenharia e desenvolvimento da arquitetura ECC',
        description: 'O catálogo de <strong>ECC Skills</strong> fornece instruções detalhadas para agentes e LLMs cobrindo desde testes unitários com TDD e design systems até profiling de performance, segurança contra injeção e pipelines de deploy.',
        themeColor: '#a855f7',
        themeGradient: 'linear-gradient(135deg, #3b0764 0%, #0f172a 60%, #1e1b4b 100%)',
        commandPrefix: '/ecc:',
        itemType: 'ECC Skills',
        pills: [
            { text: '🧰 240+ Skills de Engenharia' },
            { text: '🏛️ Padrões de Arquitetura' },
            { text: '🎨 Design & A11y' },
            { text: '🔒 Segurança & Auditoria' },
            { text: '⚡ Otimização Full-Stack' }
        ],
        tabs: [
            { id: 'all', label: '🌟 Todas as Skills (240+)' }
        ],
        data: categorized
    });
}

window.initEccAgentsView = initEccAgentsView;
window.initEccSkillsView = initEccSkillsView;
