// Modern Tool-View for Workshop: Gestor de Fluxo (Scrumban)
document.addEventListener('DOMContentLoaded', () => {
    initWorkshopView();
});

function initWorkshopView() {
    const container = document.getElementById('workshop-view');
    if (!container || typeof window.createStandardToolView !== 'function') return;

    const workshopSpec = {
        '1. Introdução': [
            {
                id: 'ws-intro',
                title: 'O Papel do Agilista no Scrumban',
                icon: '🎯',
                description: 'O Agilista como Flow Manager: Visibilidade, Fluxo Contínuo e Previsibilidade estatística.',
                rawHtml: `
                    <div style="text-align:center; padding:10px 6px 20px;">
                        <h2 style="font-size:2rem; color:#0f172a; margin:0 0 14px 0;">O Papel do Agilista no Scrumban</h2>
                        <p style="font-size:1.12rem; color:#475569; max-width:780px; margin:0 auto 28px; line-height:1.65;">
                            No Scrumban, o Agilista (ou Flow Manager) não é apenas um facilitador de reuniões.
                            Sua responsabilidade principal é a <strong>Otimização Sistêmica</strong> e a <strong>Gestão Visível do Fluxo de Valor</strong>.
                        </p>
                        <div style="display:flex; gap:18px; justify-content:center; text-align:left; flex-wrap:wrap;">
                            <div style="background:#f8fafc; border-left:4px solid #3b82f6; padding:18px; border-radius:8px; flex:1; min-width:230px;">
                                <h3 style="margin-top:0; color:#1d4ed8;">1. Visibilidade</h3>
                                <p style="color:#334155; margin-bottom:0;">Tirar o trabalho oculto e expor as políticas do time no Board, garantindo que o sistema seja transparente para todos.</p>
                            </div>
                            <div style="background:#f8fafc; border-left:4px solid #10b981; padding:18px; border-radius:8px; flex:1; min-width:230px;">
                                <h3 style="margin-top:0; color:#047857;">2. Fluxo Contínuo</h3>
                                <p style="color:#334155; margin-bottom:0;">Focar em itens que estão parados (Wait Time), resolver dependências e gerenciar os limites de WIP.</p>
                            </div>
                            <div style="background:#f8fafc; border-left:4px solid #f59e0b; padding:18px; border-radius:8px; flex:1; min-width:230px;">
                                <h3 style="margin-top:0; color:#b45309;">3. Previsibilidade</h3>
                                <p style="color:#334155; margin-bottom:0;">Usar métricas de Lead Time e Throughput para estabelecer Acordos de Nível de Serviço (SLA) confiáveis com o cliente.</p>
                            </div>
                        </div>
                    </div>
                `
            }
        ],
        '2. Fundamentos': [
            { id: 's-agil', title: 'Manifesto Ágil e Valores', icon: '📜' },
            { id: 's-passo-agil', title: 'Passo a Passo da Mudança', icon: '👣' },
            { id: 's-scrum', title: 'Entendendo o Scrum', icon: '🏈' },
            { id: 's-kanban', title: 'O Método Kanban', icon: '🚦' }
        ],
        '3. Tópicos Scrumban': [
            { id: 's-oque', title: 'O que é Scrumban', icon: '📖' },
            { id: 's-vs', title: 'Scrum vs Kanban vs Scrumban', icon: '⚖️' },
            { id: 's-board', title: 'Board Completo', icon: '📋' },
            { id: 's-commitment', title: 'Commitment Point', icon: '🎯' },
            { id: 's-fluxo', title: 'Fluxo de Trabalho', icon: '🌊' },
            { id: 's-scrumban-simulacao', title: 'Simulação Pull Flow', icon: '🎮' },
            { id: 's-cadencias', title: 'Cadências', icon: '🔁' },
            { id: 's-wip', title: 'Limites de WIP', icon: '🚦' },
            { id: 's-daily', title: 'Daily', icon: '☀️' },
            { id: 's-demo', title: 'Demo', icon: '🎬' },
            { id: 's-retro', title: 'Retrospectiva', icon: '🔄' },
            { id: 's-bloqueios', title: 'Bloqueios', icon: '🚧' },
            { id: 's-cos', title: 'Classes de Serviço', icon: '🎯' },
            { id: 's-tradeoffs', title: 'Trade-offs', icon: '⚖️' },
            { id: 's-avancado', title: 'Itens Avançados', icon: '🔬' },
            { id: 's-quando', title: 'Quando Usar', icon: '🗓️' },
            { id: 's-anti', title: 'Anti-Padrões', icon: '⚠️' },
            { id: 's-scrumban-papeis', title: 'Papéis & Responsabilidades', icon: '👥' },
            { id: 's-scrumban-start', title: 'Primeiros 30 Dias', icon: '🌱' },
            { id: 's-scrumban-transicao', title: 'Guia de Transição', icon: '🔄' },
            { id: 's-scrumban-maturidade', title: 'Maturidade do Time', icon: '📈' }
        ],
        '4. Práticas do Time de Elite': [
            { id: 's-elite-politicas', title: 'Regras do Board', icon: '📜' },
            { id: 's-elite-flow', title: 'Touch Time vs Wait Time', icon: '⏱️' },
            { id: 's-elite-sla', title: 'SLA por Classe de Serviço', icon: '🎯' },
            { id: 's-elite-cadencias', title: 'Cadências do Scrumban', icon: '🔄' },
            { id: 's-elite-retro', title: 'A Retrospectiva de Elite', icon: '🕵️‍♂️' },
            { id: 's-elite-metricas', title: 'Métricas Avançadas', icon: '📈' },
            { id: 's-elite-board', title: 'O Board de Elite', icon: '🗂️' },
            { id: 's-elite-sim-func', title: 'Sim. Ref. Funcional', icon: '🎭' },
            { id: 's-elite-sim-tec', title: 'Sim. Ref. Técnico', icon: '⚙️' },
            { id: 's-elite-tamanho', title: 'Tamanho & Previsibilidade', icon: '📐' }
        ],
        '5. Conclusão': [
            {
                id: 'ws-conclusao',
                title: 'Atuando na Trincheira',
                icon: '🏁',
                description: 'Checklist prático do Agilista de Elite para transformar o fluxo de valor na segunda-feira.',
                rawHtml: `
                    <div style="text-align:center; padding:10px 6px 20px;">
                        <h2 style="font-size:2rem; color:#0f172a; margin:0 0 14px 0;">Sua Jornada Começa Agora</h2>
                        <p style="font-size:1.12rem; color:#475569; max-width:720px; margin:0 auto 26px; line-height:1.65;">
                            Gerir o fluxo é como ser um controlador de tráfego aéreo. Se você só olhar para um único avião (item), o aeroporto inteiro (sistema) para.
                        </p>
                        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-left:4px solid #0284c7; border-radius:10px; padding:24px 28px; max-width:660px; margin:0 auto; text-align:left;">
                            <h3 style="color:#0f172a; margin-top:0; border-bottom:1px solid #e2e8f0; padding-bottom:10px;">✅ Checklist do Agilista de Elite:</h3>
                            <ul style="color:#334155; line-height:1.85; font-size:1.02rem; padding-left:20px; margin-bottom:0;">
                                <li>O Board reflete exatamente como o time trabalha hoje?</li>
                                <li>Os Limites de WIP estão sendo respeitados?</li>
                                <li>A idade dos itens (Aging) é discutida ativamente na Daily?</li>
                                <li>As políticas de Definition of Ready (DoR) bloqueiam itens ruins no Upstream?</li>
                                <li>A entrega é pautada por previsibilidade estatística ou "achismo"?</li>
                            </ul>
                        </div>
                    </div>
                `
            }
        ]
    };

    fetch('contexto/scrumban_guia.html')
        .then(r => r.text())
        .then(htmlStr => {
            const parser = new DOMParser();
            const doc = parser.parseFromString(htmlStr, 'text/html');
            const data = {};

            Object.keys(workshopSpec).forEach(cat => {
                data[cat] = workshopSpec[cat].map(slide => {
                    if (slide.rawHtml) {
                        return slide;
                    }
                    const el = doc.getElementById(slide.id);
                    const firstP = el ? el.querySelector('p') : null;
                    const desc = firstP ? firstP.textContent.replace(/\s+/g, ' ').trim().slice(0, 140) : `Slide prático sobre ${slide.title}.`;
                    return {
                        id: 'ws-' + slide.id,
                        subtopicId: slide.id,
                        title: slide.title,
                        icon: slide.icon || '📌',
                        description: desc,
                        rawHtml: el
                            ? `<div class="extracted-content">${el.innerHTML}</div>`
                            : `<div style="padding:20px; color:#b91c1c; background:#fee2e2; border-radius:8px;">⚠️ Conteúdo não encontrado: ${slide.id}</div>`,
                        onRender: slide.id === 's-elite-board'
                            ? () => {
                                setTimeout(() => {
                                    if (typeof window.showPolicy === 'function') window.showPolicy('new');
                                    else {
                                        const col = document.querySelector('#workshop-view [data-col="new"]');
                                        if (col) col.click();
                                    }
                                }, 120);
                            }
                            : undefined
                    };
                });
            });

            window.createStandardToolView({
                containerId: 'workshop-view',
                kbColorKey: 'workshop-view',
                cleanKbHeader: true,
                enablePerItemInfographic: true,
                title: 'Workshop: Gestor de Fluxo — Do Ágil ao Time de Elite',
                badge: '37 Slides Interativos · Scrumban & Flow Manager',
                icon: '🎓',
                tagline: 'Formação prática completa para Agilistas e Flow Managers dominarem Pull Flow, WIP, SLA e Políticas de Elite',
                description: 'Trilha estruturada de <strong>37 módulos de workshop</strong> cobrindo Introdução, Fundamentos Ágeis, 21 Tópicos de Scrumban, 10 Práticas do Time de Elite e Checklist Final — com <strong>Infográfico &amp; Memorex</strong> e <strong>mapa SVG por slide</strong>.',
                themeColor: '#0078d4',
                themeGradient: 'linear-gradient(135deg, #082f49 0%, #0f172a 58%, #1e3a8a 100%)',
                itemType: 'Workshop Gestor de Fluxo',
                pills: [
                    { text: '🧠 Infográfico & Memorex' },
                    { text: '🎯 Papel do Flow Manager' },
                    { text: '🔀 21 Tópicos Scrumban' },
                    { text: '🏆 10 Práticas Time de Elite' },
                    { text: '✅ Checklist de Trincheira' }
                ],
                tabs: [
                    { id: 'memorex', label: '🧠 Infográfico, Highlights & Memorex' },
                    { id: 'all', label: '🌟 Workshop Completo (37)' },
                    { id: '1. Introdução', label: '🎯 Introdução (1)' },
                    { id: '2. Fundamentos', label: '📜 Fundamentos (4)' },
                    { id: '3. Tópicos Scrumban', label: '🔀 Scrumban (21)' },
                    { id: '4. Práticas', label: '🏆 Time de Elite (10)' },
                    { id: '5. Conclusão', label: '🏁 Conclusão (1)' }
                ],
                data
            });
        })
        .catch(err => {
            container.innerHTML = `<div style="color:#b91c1c; padding:40px;">Erro ao carregar o Workshop: ${err}</div>`;
        });
}

window.initWorkshopView = initWorkshopView;
