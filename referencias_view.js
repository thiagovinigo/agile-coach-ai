// Modern Tool-View for Referências Úteis
document.addEventListener('DOMContentLoaded', () => {
    initReferenciasView();
});

function initReferenciasView() {
    if (typeof window.createStandardToolView !== 'function') return;

    const referencesData = [
        {
            category: '1. Referência de Sites & UI',
            icon: '🌐',
            color: '#3b82f6',
            links: [
                { id: 'ref-context-dev', title: 'Context Dev', url: 'https://www.context.dev/', desc: 'Ferramentas e recursos para desenvolvimento e IA.' },
                { id: 'ref-aura-build', title: 'Aura Build Templates', url: 'https://www.aura.build/templates', desc: 'Templates de interface e componentes modernos.' },
                { id: 'ref-motion-sites', title: 'Motion Sites AI', url: 'https://motionsites.ai/', desc: 'Inspirações e templates para sites com animações fluidas.' }
            ]
        },
        {
            category: '2. Diretórios de Skills',
            icon: '🎒',
            color: '#8b5cf6',
            links: [
                { id: 'ref-skillsmp', title: 'SkillsMP - Product Owner', url: 'https://skillsmp.com/search?q=product+owner', desc: 'Diretório de skills focadas em gestão de produtos e PO.' },
                { id: 'ref-aitmpl', title: 'AI Tmpl - Skills', url: 'https://aitmpl.com/skills/', desc: 'Templates e diretórios de skills de IA para diversas áreas.' }
            ]
        },
        {
            category: '3. Engenharia de IA & RAG',
            icon: '🧠',
            color: '#10b981',
            links: [
                { id: 'ref-pageindex', title: 'VectifyAI / PageIndex', url: 'https://github.com/VectifyAI/PageIndex', desc: 'Framework open-source para RAG sem vetores (Vectorless). Constrói uma estrutura hierárquica que permite ao LLM navegar pelo documento imitando um humano, garantindo alta precisão em RAGs complexos.' }
            ]
        },
        {
            category: '4. Facilitação & Ferramentas Ágeis',
            icon: '💡',
            color: '#f59e0b',
            links: [
                { id: 'ref-funretro', title: 'FunRetrospectives', url: 'https://www.funretrospectives.com/pt/', desc: 'Catálogo completo de atividades e dinâmicas para tornar suas retrospectivas ágeis mais envolventes (Team Building, Energizers, Futurespectives).' },
                { id: 'ref-echometer', title: 'Melhores Ferramentas Ágeis 2026', url: 'https://echometerapp.com/pt/beste-kostenlose-agile-tools-2026/', desc: 'Lista curada pela Echometer das melhores ferramentas gratuitas e pagas para equipes ágeis em 2026.' },
                { id: 'ref-rota-fac', title: 'Masterclass: A Rota da Facilitação', url: 'https://drive.google.com/file/d/19022oLGt17pEVo0ev9u6SItYO2KAwcwP/view?usp=sharing', desc: 'PDF da Masterclass do Coletivo Ação abordando Diretiva Primária, Os 5 Desafios das Equipes, Projeto Aristóteles do Google e Acordos.' }
            ]
        },
        {
            category: '5. Meus Boards Miro',
            icon: '💛',
            color: '#eab308',
            links: [
                { id: 'ref-miro-rota', title: 'Miro: Rota da Facilitação', url: 'https://miro.com/app/board/uXjVMdUsHFU=/', desc: 'Board oficial completo utilizado na dinâmica de facilitação (inclui Acordos, Expectativas, Radar de Felicidade).' },
                { id: 'ref-miro-2', title: 'Miro: Área de Trabalho 2', url: 'https://miro.com/app/board/uXjVPi2n1KI=/', desc: 'Espaço de trabalho secundário no Miro.' }
            ]
        }
    ];

    const data = {};
    referencesData.forEach(cat => {
        data[cat.category] = cat.links.map(link => ({
            id: link.id,
            title: link.title,
            icon: cat.icon,
            description: link.desc,
            externalUrl: link.url,
            rawHtml: `
                <div style="background:#f8fafc; border:1px solid #e2e8f0; border-left:4px solid ${cat.color}; border-radius:12px; padding:24px;">
                    <div style="font-size:0.8rem; font-weight:800; color:${cat.color}; text-transform:uppercase; letter-spacing:0.6px; margin-bottom:6px;">${cat.icon} ${cat.category}</div>
                    <h3 style="margin:0 0 12px 0; color:#0f172a; font-size:1.45rem;">${link.title}</h3>
                    <p style="margin:0 0 18px 0; color:#334155; font-size:1.05rem; line-height:1.65;">${link.desc}</p>
                    <div style="background:#fff; border:1px solid #cbd5e1; border-radius:8px; padding:12px 14px; font-family:monospace; font-size:0.85rem; color:#475569; word-break:break-all; margin-bottom:18px;">
                        🔗 ${link.url}
                    </div>
                    <a href="${link.url}" target="_blank" rel="noopener" style="display:inline-flex; align-items:center; gap:8px; background:${cat.color}; color:#fff; padding:11px 20px; border-radius:8px; text-decoration:none; font-weight:700; font-size:0.95rem; box-shadow:0 4px 10px ${cat.color}40;">
                        ↗ Abrir Referência em Nova Aba
                    </a>
                </div>
            `
        }));
    });

    window.createStandardToolView({
        containerId: 'referencias-view',
        kbColorKey: 'referencias-view',
        cleanKbHeader: true,
        enablePerItemInfographic: true,
        title: 'Referências Úteis — Curadoria de Links, Skills & Boards',
        badge: '11 Fontes Curadas · Design · IA · Facilitação',
        icon: '🔗',
        tagline: 'Diretórios de skills, templates de UI, frameworks Vectorless RAG, facilitação ágil e Boards oficiais no Miro',
        description: 'Curadoria oficial de <strong>11 recursos externos de alta alavancagem</strong> organizados por categoria com busca instantânea, abertura direta e <strong>Estúdio Memorex</strong>.',
        themeColor: '#3b82f6',
        themeGradient: 'linear-gradient(135deg, #172554 0%, #0f172a 58%, #1e40af 100%)',
        itemType: 'Referências Úteis',
        pills: [
            { text: '🌐 UI & Motion Templates' },
            { text: '🎒 Diretórios de Skills' },
            { text: '🧠 Vectorless RAG (PageIndex)' },
            { text: '💡 Facilitação & FunRetro' },
            { text: '💛 Boards Miro Oficiais' }
        ],
        tabs: [
            { id: 'memorex', label: '🧠 Infográfico & Memorex' },
            { id: 'all', label: '🌟 Todas as Referências (11)' },
            { id: '1. Referência', label: '🌐 Sites & UI (3)' },
            { id: '2. Diretórios', label: '🎒 Skills (2)' },
            { id: '3. Engenharia', label: '🧠 IA & RAG (1)' },
            { id: '4. Facilitação', label: '💡 Facilitação (3)' },
            { id: '5. Meus Boards', label: '💛 Boards Miro (2)' }
        ],
        data
    });
}
