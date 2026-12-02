// Modern Tool-View for Integrações (MCPs, Hooks, Plugins & AI Memory)
document.addEventListener('DOMContentLoaded', () => {
    if (typeof window.createStandardToolView !== 'function') return;

    const badgeHtml = (status, color) => {
        const map = {
            green: 'background:#dcfce7; color:#166534; border-color:#86efac;',
            yellow: 'background:#fef9c3; color:#854d0e; border-color:#fde047;',
            blue: 'background:#dbeafe; color:#1e40af; border-color:#93c5fd;',
            gray: 'background:#f1f5f9; color:#334155; border-color:#cbd5e1;'
        };
        return `<span style="padding:3px 10px; border-radius:999px; font-size:0.78rem; font-weight:700; border:1px solid; ${map[color] || map.gray}">${status}</span>`;
    };

    const mcps = [
        { id: 'mcp-tfs', name: 'TFS On-Premise MCP', icon: '🏢', desc: 'Conexão via VPN/Intranet para acessar o Team Foundation Server legado e gerenciar código e PBIs locais.', status: 'Core', color: 'blue', useCase: 'Leitura de PBIs, movimentação de cards no board on-premise e abertura de Pull Requests internos com auditoria.' },
        { id: 'mcp-github', name: 'GitHub MCP', icon: '🐙', desc: 'Permite que os Agentes leiam PRs, abram issues e façam code review autônomo.', status: 'Ativo', color: 'green', useCase: 'Análise de diffs, revisão automática de segurança/lint e criação de PRs prontos para aprovação humana.' },
        { id: 'mcp-postgres', name: 'PostgreSQL / Supabase MCP', icon: '🗄️', desc: 'Conecta a IA ao banco de dados para rodar queries e modelar schemas.', status: 'Beta', color: 'yellow', useCase: 'Inspeção de tabelas, geração de migrations SQL, índices pgvector e consultas read-only seguras.' },
        { id: 'mcp-jira', name: 'Jira / Azure DevOps Cloud MCP', icon: '☁️', desc: 'Integração bidirecional para atualizar o status das tarefas e estimativas em nuvem.', status: 'Planejado', color: 'gray', useCase: 'Sincronização de épicos, histórias BDD, links de PR e comentários de QA entre nuvem e agentes.' },
        { id: 'mcp-brave', name: 'Brave Search / Web MCP', icon: '🌐', desc: 'Dá acesso à web em tempo real para pesquisa de documentação atualizada.', status: 'Ativo', color: 'green', useCase: 'Busca de changelogs, CVEs recentes e referências oficiais sem depender de conhecimento congelado.' }
    ];

    const hooks = [
        { id: 'hook-bootstrap', name: 'plugin-hook-bootstrap.js', icon: '⚡', desc: 'Hook do ECC para inicializar contextos de plugins na IDE de forma segura.', status: 'Core', color: 'blue', useCase: 'Garante carregamento determinístico de variáveis, políticas e manifests antes da sessão agêntica.' },
        { id: 'hook-precommit', name: 'pre-commit AI Audit', icon: '🛡️', desc: 'Hook de Git que roda uma análise rápida do Flowgrammers antes do commit.', status: 'Ativo', color: 'green', useCase: 'Bloqueia segredos vazados, regressões óbvias e violações de convenções antes mesmo de subir o código.' },
        { id: 'hook-cicd', name: 'CI/CD Build Error Resolver', icon: '🔧', desc: 'Hook de pipeline que aciona o Agente em caso de falha no GitHub Actions.', status: 'Beta', color: 'yellow', useCase: 'Recebe o log da falha no build, diagnostica a causa raiz e propõe um PR corretivo automatizado.' }
    ];

    const plugins = [
        { id: 'plugin-laravel', name: 'Laravel Plugin Discovery', icon: '🧩', desc: 'Plugin ECC para auto-mapeamento de rotas e controllers em PHP/Laravel.', status: 'Ativo', color: 'green', useCase: 'Indexa rotas, middlewares e models para que o agente navegue no monolito sem desperdiçar tokens.' },
        { id: 'plugin-audit', name: 'Plugin Audit (plugin-audit.md)', icon: '🔍', desc: 'Ferramenta Flowgrammers para auditar dependências e vulnerabilidades CVE.', status: 'Core', color: 'blue', useCase: 'Varre pacotes críticos, aponta licenças incompatíveis e prioriza patches de segurança.' },
        { id: 'plugin-opencode', name: 'OpenCode Integration', icon: '🔗', desc: 'Manifestos (.codex-plugin) para interoperabilidade entre diferentes LLMs na IDE.', status: 'Ativo', color: 'green', useCase: 'Portabilidade de skills e workflows entre Claude Code, Codex, Antigravity e agentes customizados.' }
    ];

    const dataAndAI = [
        { id: 'data-vectors', name: 'Vector Embeddings (Pinecone/Milvus)', icon: '🧬', desc: 'Banco de dados vetorial para permitir busca semântica de alta velocidade no código-fonte ou documentação pela IA.', status: 'Core', color: 'blue', useCase: 'Recuperação por significado (não apenas palavra-chave) em grandes bases corporativas.' },
        { id: 'data-rag', name: 'RAG (Retrieval-Augmented Generation)', icon: '📚', desc: 'Pipeline que injeta contexto empresarial (Wiki, Jira) no LLM antes dele gerar a resposta, evitando alucinações.', status: 'Ativo', color: 'green', useCase: 'Respostas ancoradas em políticas internas, runbooks e regras de negócio reais.' },
        { id: 'data-graph', name: 'Knowledge Graphs (Neo4j)', icon: '🕸️', desc: 'Mapeamento estruturado das relações entre microserviços e componentes de negócio para análise de impacto pelo Agente.', status: 'Planejado', color: 'gray', useCase: 'Descobre efeitos colaterais entre APIs, filas e bancos antes de aprovar uma refatoração.' }
    ];

    const renderIntegrationCard = (item, layerLabel) => `
        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:22px; margin-bottom:20px;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
                <span style="font-size:0.8rem; font-weight:800; color:#0284c7; text-transform:uppercase; letter-spacing:0.6px;">${layerLabel}</span>
                ${badgeHtml(item.status, item.color)}
            </div>
            <h3 style="margin:0 0 10px 0; color:#0f172a; font-size:1.35rem;">${item.icon} ${item.name}</h3>
            <p style="margin:0 0 16px 0; color:#334155; font-size:1.05rem; line-height:1.65;">${item.desc}</p>
            <div style="background:#fff; border-left:4px solid #0284c7; border-radius:0 8px 8px 0; padding:14px 16px; border-top:1px solid #e2e8f0; border-right:1px solid #e2e8f0; border-bottom:1px solid #e2e8f0;">
                <strong style="color:#0f172a; font-size:0.85rem; text-transform:uppercase; letter-spacing:0.4px; display:block; margin-bottom:4px;">🎯 Caso de Uso em Produção</strong>
                <p style="margin:0; color:#475569; font-size:0.96rem; line-height:1.55;">${item.useCase}</p>
            </div>
        </div>
    `;

    const caseAutonomoHtml = `
        <div style="background:#f0f8ff; border-left:4px solid #0078d4; padding:18px 20px; border-radius:0 10px 10px 0; margin-bottom:22px;">
            <h4 style="margin:0 0 10px 0; color:#0369a1; font-size:1.05rem;">🧭 Glossário das 4 Camadas de Integração</h4>
            <ul style="margin:0; padding-left:20px; color:#334155; font-size:0.95rem; line-height:1.65;">
                <li><strong>🔌 MCP (Model Context Protocol):</strong> Servidores locais ou remotos que dão à IA a capacidade de ler/escrever em bancos de dados, APIs ou arquivos com segurança.</li>
                <li><strong>🪝 Hooks:</strong> Gatilhos que disparam Agentes de IA em momentos-chave (como num commit de código ou falha de CI/CD).</li>
                <li><strong>🧩 Plugins:</strong> Extensões específicas (manifestos JSON/MD) instaladas na IDE ou no Agente para estender capacidades de frameworks.</li>
                <li><strong>🧠 Data &amp; Knowledge:</strong> Embeddings, RAG e Grafos que dão memória de longo prazo e precisão cirúrgica aos Agentes.</li>
            </ul>
        </div>

        <div style="background:#fff; border:1px solid #e2e8f0; border-radius:12px; overflow:hidden; box-shadow:0 4px 6px rgba(0,0,0,0.04);">
            <div style="background:#1e293b; color:#fff; padding:18px 24px;">
                <h3 style="margin:0; font-size:1.25rem;">🔥 Case Prático de Elite: O Fluxo Autônomo Completo</h3>
                <p style="margin:6px 0 0 0; color:#94a3b8; font-size:0.92rem;">Como Hook + Grafo + RAG + Plugin + MCP operam juntos quando um build quebra em produção.</p>
            </div>
            <div style="padding:22px 24px;">
                <ol style="margin:0; padding-left:20px; color:#334155; line-height:1.75; font-size:0.98rem;">
                    <li style="margin-bottom:12px;"><strong>O Gatilho (Hook):</strong> O pipeline falha. O <strong>CI/CD Build Error Resolver</strong> detecta a falha e acorda o <em>Flowgrammers Agent</em> enviando o log completo.</li>
                    <li style="margin-bottom:12px;"><strong>Análise de Impacto (Grafos):</strong> O Agente consulta o <strong>Neo4j (Knowledge Graph)</strong> e descobre que a API de Pagamentos impacta o microserviço de Faturamento.</li>
                    <li style="margin-bottom:12px;"><strong>Pesquisa de Contexto (Embeddings + RAG):</strong> Busca semântica via <strong>Pinecone</strong> + <strong>RAG</strong> na Wiki interna recupera a regra de negócio oficial.</li>
                    <li style="margin-bottom:12px;"><strong>Resolução no Código (Plugins):</strong> O <strong>Plugin de Audit/Discovery</strong> aplica a correção exata respeitando lint e segurança do framework.</li>
                    <li><strong>Ações Finais (Servidores MCP):</strong> Invoca o <strong>GitHub MCP</strong> para abrir o Pull Request e o <strong>Jira MCP</strong> para atualizar o ticket e alertar QA.</li>
                </ol>
            </div>
        </div>
    `;

    window.createStandardToolView({
        containerId: 'mcp-plugins-view',
        kbColorKey: 'mcp-plugins-view',
        cleanKbHeader: true,
        enablePerItemInfographic: true,
        title: 'Integrações Sistêmicas — MCPs, Hooks, Plugins & AI Memory',
        badge: 'Model Context Protocol · Autonomia Segura',
        icon: '🔌',
        tagline: 'Diretório oficial de conectores que expandem o cérebro e as mãos dos Agentes Flowgrammers & ECC',
        description: 'Catálogo completo das <strong>4 camadas de integração</strong> (Servidores MCP, Hooks Autônomos, Plugins de Framework e Memória Vetorial/RAG/Grafos) + <strong>Case Prático End-to-End</strong> e <strong>Estúdio Memorex</strong>.',
        themeColor: '#0284c7',
        themeGradient: 'linear-gradient(135deg, #082f49 0%, #0f172a 58%, #1e3a8a 100%)',
        itemType: 'Integrações (MCP/Hooks)',
        pills: [
            { text: '🔌 5 Servidores MCP' },
            { text: '🪝 3 Hooks Autônomos' },
            { text: '🧩 3 Plugins de Framework' },
            { text: '🧠 Embeddings, RAG & Neo4j' },
            { text: '🔥 Case Autônomo 5 Passos' }
        ],
        tabs: [
            { id: 'memorex', label: '🧠 Infográfico & Memorex' },
            { id: 'all', label: '🌟 Catálogo Completo (15)' },
            { id: '1. Visão', label: '🔥 Case Autônomo (1)' },
            { id: '2. Servidores MCP', label: '🔌 MCPs (5)' },
            { id: '3. Hooks', label: '🪝 Hooks (3)' },
            { id: '4. Plugins', label: '🧩 Plugins (3)' },
            { id: '5. Data', label: '🧠 Data & AI (3)' }
        ],
        data: {
            '1. Visão Geral & Case Autônomo': [
                {
                    id: 'mcp-case-autonomo',
                    title: 'Case Prático: Fluxo Autônomo de 5 Camadas',
                    icon: '🔥',
                    description: 'Glossário das 4 camadas (MCP, Hooks, Plugins, AI Memory) e fluxo completo de auto-recuperação de build.',
                    rawHtml: caseAutonomoHtml
                }
            ],
            '2. Servidores MCP (Integrações de Contexto)': mcps.map(m => ({
                id: m.id,
                title: m.name,
                icon: m.icon,
                description: m.desc,
                rawHtml: renderIntegrationCard(m, 'Servidor MCP · Context Protocol')
            })),
            '3. Hooks (Gatilhos Autônomos)': hooks.map(h => ({
                id: h.id,
                title: h.name,
                icon: h.icon,
                description: h.desc,
                rawHtml: renderIntegrationCard(h, 'Hook · Gatilho Autônomo')
            })),
            '4. Plugins (Extensões de Framework)': plugins.map(p => ({
                id: p.id,
                title: p.name,
                icon: p.icon,
                description: p.desc,
                rawHtml: renderIntegrationCard(p, 'Plugin · Extensão de Framework')
            })),
            '5. Data & Knowledge (AI Memory)': dataAndAI.map(d => ({
                id: d.id,
                title: d.name,
                icon: d.icon,
                description: d.desc,
                rawHtml: renderIntegrationCard(d, 'Data & AI Memory')
            }))
        }
    });
});
