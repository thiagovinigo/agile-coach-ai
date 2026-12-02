// Modern Tool-View for Claude Code: A IDE Agentic Raiz (Masterclass 10.000 Horas)
function initClaudeCodeDocView() {
    if (typeof window.createStandardToolView !== 'function') return;

    if (!document.getElementById('mc-doc-styles')) {
        const style = document.createElement('style');
        style.id = 'mc-doc-styles';
        style.textContent = `
            .mc-code { background:#0f172a; color:#e2e8f0; padding:15px 18px; border-radius:8px; font-family:'Consolas','Courier New',monospace; font-size:13px; overflow-x:auto; margin:14px 0; white-space:pre; line-height:1.55; }
            .mc-code-comment { color:#94a3b8; }
            .mc-code-highlight { color:#38bdf8; font-weight:bold; }
            .mc-callout { background:#f0f9ff; border-left:4px solid #0284c7; padding:14px 16px; border-radius:0 8px 8px 0; margin:15px 0; color:#1e293b; }
        `;
        document.head.appendChild(style);
    }

    window.createStandardToolView({
        containerId: 'claude-code-view',
        kbColorKey: 'claude-code-view',
        cleanKbHeader: true,
        enablePerItemInfographic: true,
        title: 'Claude Code — A IDE Agentic Raiz (Masterclass)',
        badge: 'Masterclass 10.000h · REPL · MCP · Subagents',
        icon: '💻',
        tagline: 'Engenharia de Contexto no Terminal, .claudecode/CONVENTIONS.md, MCPs Customizados, Economia de Tokens e Subagents',
        description: 'Guia definitivo do <strong>Claude Code no terminal</strong>: <strong>Infográfico &amp; Memorex</strong> no topo + <strong>7 módulos práticos</strong> cobrindo REPL, guardrails, custom MCPs, disaster recovery, economia de tokens, marketplaces públicos e orquestração paralela.',
        themeColor: '#10b981',
        themeGradient: 'linear-gradient(135deg, #064e3b 0%, #0f172a 58%, #065f46 100%)',
        itemType: 'Claude Code Masterclass',
        pills: [
            { text: '🧠 Infográfico & Memorex' },
            { text: '⌨️ REPL & Context Window' },
            { text: '📁 CLAUDE.md & Hooks' },
            { text: '🔧 Custom MCPs' },
            { text: '💰 Economia de Tokens' },
            { text: '🤖 Subagents Paralelos' }
        ],
        tabs: [
            { id: 'memorex', label: '🧠 Infográfico, Highlights & Memorex' },
            { id: 'all', label: '🌟 Todos os Módulos (7)' },
            { id: '1. Fundamentos', label: '⌨️ REPL & Guardrails (2)' },
            { id: '2. Extensibilidade', label: '🔧 MCPs & Subagents (3)' },
            { id: '3. Economia', label: '💰 Tokens & Recovery (2)' },
            { id: 'cheatsheet', label: '⚡ Cheatsheet Claude Code' }
        ],
        data: {
            '1. Fundamentos de Terminal & Guardrails': [
                {
                    id: 'cc-mod-1',
                    title: 'Módulo 1: Engenharia de Prompts no Terminal (REPL)',
                    icon: '⌨️',
                    description: 'Como domar a Context Window de 200K tokens com escopos cirúrgicos e o padrão "Ask before write".',
                    rawHtml: `
                        <p>O REPL (Read-Eval-Print Loop) do Claude Code mantém todo o histórico do seu chat em memória durante a sessão. Entender isso é vital para otimizar custo e evitar alucinação.</p>
                        <h4 style="color:#1e293b; margin-top:20px;">1. Gerenciamento de Contexto (Context Window)</h4>
                        <p>Se você pedir para o Claude "refatorar o projeto inteiro", ele vai ler milhares de arquivos, estourar o limite de 200K tokens e custar dólares em uma única chamada. O especialista 10.000 horas usa escopos rígidos.</p>
                        <div class="mc-code"><span class="mc-code-comment"># AMADOR:</span>
&gt; Refatore os testes do projeto.

<span class="mc-code-comment"># ESPECIALISTA:</span>
&gt; Liste os arquivos em /testes/e2e que estão falhando.
&gt; (Claude lista 3 arquivos).
&gt; Focando APENAS no arquivo 'checkout.spec.js', refatore para reduzir o flakiness usando Waits explícitos do Playwright.</div>
                        <h4 style="color:#1e293b; margin-top:20px;">2. Técnicas de Prompting Interativo</h4>
                        <p>Para evitar código destrutivo, ordene que o Claude pare antes de agir.</p>
                        <div class="mc-callout"><strong>Padrão "Ask before write":</strong> <code>"Analise o problema de concorrência no DB. Escreva um plano detalhado em Markdown. PARE. Só comece a editar os arquivos de código depois que eu disser 'prossiga'."</code></div>
                    `
                },
                {
                    id: 'cc-mod-2',
                    title: 'Módulo 2: O Poder da Pasta .claudecode & CONVENTIONS.md',
                    icon: '📁',
                    description: 'Regras locais por camada DDD e autodefesa obrigatória com lint e Git Hooks.',
                    rawHtml: `
                        <p>O Claude lê os arquivos ocultos e <code>CLAUDE.md</code> para entender as regras da casa. Se você não configurá-los, ele escreverá código genérico.</p>
                        <h4 style="color:#1e293b; margin-top:20px;">1. CONVENTIONS.md por Diretório (DDD)</h4>
                        <p>Em uma arquitetura hexagonal ou Domain Driven Design, a camada de <code>Domain</code> tem regras diferentes da camada de <code>Infrastructure</code>. Coloque um <code>CONVENTIONS.md</code> em cada pasta.</p>
                        <div class="mc-code"><span class="mc-code-comment"># src/domain/.claudecode/CONVENTIONS.md</span>
Regra Absoluta: NUNCA importe nada da pasta 'src/infrastructure' aqui.
A camada de Domínio deve ser 100% isolada e não ter dependências externas.</div>
                        <h4 style="color:#1e293b; margin-top:20px;">2. Lints e Autodefesa via Git Hooks</h4>
                        <div class="mc-callout" style="border-color:#10b981; background:#ecfdf5;">Adicione ao <code>CONVENTIONS.md</code> global: <code>"Após editar arquivos .ts, VOCÊ DEVE OBRIGATORIAMENTE rodar 'npm run lint'. Se falhar, corrija seus próprios erros sozinho antes de me avisar que terminou."</code></div>
                    `
                }
            ],
            '2. Extensibilidade: MCPs, Marketplaces & Subagents': [
                {
                    id: 'cc-mod-3',
                    title: 'Módulo 3: Construindo Custom Skills (MCPs)',
                    icon: '🔧',
                    description: 'Injete ferramentas nativas via Model Context Protocol — estudo de caso refatorando testes E2E flaky.',
                    rawHtml: `
                        <p>O poder supremo de uma IDE Agentic não é ler arquivos, é executar ações complexas. O Claude Code suporta <strong>MCP (Model Context Protocol)</strong>, permitindo que você injete novas ferramentas nativas.</p>
                        <h4 style="color:#1e293b; margin-top:20px;">Estudo de Caso: Refatoração de Testes E2E Flaky</h4>
                        <p>Você tem 500 testes Cypress. Alguns falham aleatoriamente ("Flaky"). Você cria um script Python que conecta na API do Cypress Dashboard, baixa o histórico de falhas e empacota isso num MCP.</p>
                        <div class="mc-code"><span class="mc-code-comment"># Registrando sua ferramenta local</span>
&gt; /plugin add local ./meus-scripts/cypress-mcp-server

<span class="mc-code-comment"># Uso do Claude agora turbinado:</span>
&gt; Claude, chame sua nova tool 'get_flaky_tests'.
&gt; Ache o teste que mais falhou hoje. Abra o arquivo dele,
&gt; descubra por que a Promise está vazando, e refatore.</div>
                        <p>O Claude usa o MCP para buscar o JSON do Cypress, entende o nome do teste, usa <code>read_file</code>, conserta a Promise e salva — tudo autônomo.</p>
                    `
                },
                {
                    id: 'cc-mod-skills-sources',
                    title: 'Fontes de Skills Públicas (Plugins & Marketplaces)',
                    icon: '🌐',
                    description: 'Repositórios oficiais da Anthropic, alirezarezvani, obra/superpowers e awesome-claude-skills.',
                    rawHtml: `
                        <p>O ecossistema permite importar Skills/Plugins criados pela comunidade. Abaixo, os principais repositórios para acelerar seu setup:</p>
                        <div style="display:flex; gap:10px; margin-bottom:20px; flex-wrap:wrap;">
                            <a href="https://skillsmp.com/search?q=discovery" target="_blank" style="background:#f3f4f6; color:#4f46e5; padding:8px 12px; border-radius:6px; text-decoration:none; font-size:13px; border:1px solid #e5e7eb;">🔍 Skills MP (Discovery)</a>
                            <a href="https://goodailist.com/repos?search=research" target="_blank" style="background:#f3f4f6; color:#4f46e5; padding:8px 12px; border-radius:6px; text-decoration:none; font-size:13px; border:1px solid #e5e7eb;">🔬 Good AI List (Research)</a>
                            <a href="https://aitmpl.com/skills/" target="_blank" style="background:#f3f4f6; color:#4f46e5; padding:8px 12px; border-radius:6px; text-decoration:none; font-size:13px; border:1px solid #e5e7eb;">🧩 AI TMPL (Templates)</a>
                        </div>
                        <div style="overflow-x:auto;">
                            <table class="tool-markdown-table">
                                <thead>
                                    <tr><th>Categoria</th><th>Repositório</th><th>Foco de Domínio</th><th>Integração</th></tr>
                                </thead>
                                <tbody>
                                    <tr><td>Oficial (Anthropic)</td><td><code>anthropics/skills</code></td><td>Skills oficiais para .docx, .pdf, .xlsx, .pptx e <code>skill-creator</code>.</td><td><code>/plugin marketplace add anthropics/skills</code></td></tr>
                                    <tr><td>Mega-Coleção</td><td><code>alirezarezvani/claude-skills</code></td><td>192+ fluxos prontos para produção com forte ênfase em Personas.</td><td>Git clone ou registro em marketplace.</td></tr>
                                    <tr><td>Mega-Coleção</td><td><code>obra/superpowers</code></td><td>Metodologias avançadas de engenharia e TDD rigoroso.</td><td>Marketplace estendido do Claude Code.</td></tr>
                                    <tr><td>Lista Curada</td><td><code>travisvn/awesome-claude-skills</code></td><td>Índice especializado em design, pesquisa e desenvolvimento tático.</td><td>Alocação local do <code>SKILL.md</code>.</td></tr>
                                </tbody>
                            </table>
                        </div>
                    `
                },
                {
                    id: 'cc-mod-subagents',
                    title: 'Módulo 6: Orquestração de Subagents no Terminal',
                    icon: '🤖',
                    description: 'Processamento paralelo em background e isolamento de contexto para economizar tokens em projetos massivos.',
                    rawHtml: `
                        <p>O Claude Code não é apenas um "assistente de código", ele é um <strong>Orquestrador de Terminal</strong>. Ele invoca <em>Subagents</em> em paralelo para pesquisar, testar ou auditar sem poluir a janela principal.</p>
                        <h4 style="color:#1e293b; margin-top:20px;">1. Processamento em Background</h4>
                        <div class="mc-code"><span class="mc-code-comment"># Exemplo de comando no REPL do Claude:</span>
&gt; "Inicie um subagente de pesquisa no background para procurar referências de 'Auth0' na pasta /services. Enquanto ele faz isso, vamos começar a refatorar o login.ts aqui."</div>
                        <h4 style="color:#1e293b; margin-top:20px;">2. Comunicação &amp; Eficiência de Tokens</h4>
                        <div class="mc-callout" style="border-color:#10b981; background:#ecfdf5;"><strong>Eficiência de Tokens:</strong> Em vez de entupir o Claude principal com gigabytes de logs, o Subagente analisa os logs em contexto isolado e retorna apenas a conclusão resumida ("Encontrei 3 NullPointers na linha 42").</div>
                    `
                }
            ],
            '3. Economia de Tokens & Disaster Recovery': [
                {
                    id: 'cc-mod-4',
                    title: 'Módulo 4: Troubleshooting & Disaster Recovery',
                    icon: '🚑',
                    description: 'Como sair de loops infinitos de teste/edição e limitar o Blast Radius com branches isoladas.',
                    rawHtml: `
                        <p>As IAs não são perfeitas. O que fazer quando o Claude entra em loop infinito quebrando o build repetidamente?</p>
                        <h4 style="color:#1e293b; margin-top:20px;">1. Lidando com Loop de Dependências</h4>
                        <p>Se o Claude entrar num loop de <em>"Rodou teste → Falhou → Editou → Falhou"</em>, interrompa com <code>Ctrl+C</code> e volte para um ponto limpo.</p>
                        <div class="mc-callout" style="border-color:#f59e0b; background:#fffbeb;"><strong>Dica de Sobrevivência:</strong> Use <code>/history</code> e diga: <code>"Pare. Esqueça tudo o que você tentou nos últimos 3 passos. Faça um git reset --hard HEAD, vamos recomeçar por outro ângulo."</code></div>
                        <h4 style="color:#1e293b; margin-top:20px;">2. Limitando o Blast Radius</h4>
                        <p>Antes de refatorações em larga escala, crie uma branch isolada (ou git worktree) e restrinja permissões de escrita até aprovar o plano.</p>
                    `
                },
                {
                    id: 'cc-mod-5',
                    title: 'Módulo 5: Nunca Estoure Seus Limites de Tokens',
                    icon: '💰',
                    description: 'MCPs (Serena, Context7), Plugins (Caveman, Context Mode), CLIs (Repomix, ccusage) e 12 hábitos gratuitos.',
                    rawHtml: `
                        <p>Ferramentas open-source e hábitos gratuitos para parar de queimar tokens no Claude.</p>
                        <h4 style="color:#3b82f6; margin-top:18px;">🟦 Servidores MCP</h4>
                        <ul><li><strong>Serena:</strong> Lê código por símbolo, não arquivos inteiros.</li><li><strong>Context7:</strong> Documentação atualizada sob demanda.</li><li><strong>Claude Context:</strong> Busca semântica trazendo apenas o trecho relevante.</li><li><strong>Token Savior:</strong> Navegação por símbolos + memória de sessão.</li></ul>
                        <h4 style="color:#d946ef; margin-top:18px;">🟪 Skills &amp; Plugins</h4>
                        <ul><li><strong>Caveman:</strong> Respostas ultracurtas com menos tokens de saída.</li><li><strong>Context Mode:</strong> Coloca saídas pesadas de tools em SQLite fora da janela.</li><li><strong>Token Optimizer:</strong> Caça tokens fantasmas e compacta contexto.</li></ul>
                        <h4 style="color:#f97316; margin-top:18px;">🟧 Ferramentas de CLI</h4>
                        <ul><li><strong>MarkItDown:</strong> Converte PDFs/docs para Markdown limpo.</li><li><strong>Repomix:</strong> Empacota repositório com contagem exata de tokens.</li><li><strong>ccusage:</strong> Analisa consumo e custo pelos logs locais.</li><li><strong>Code Review Graph:</strong> Mapa de árvore carregando só o que mudou.</li></ul>
                        <div class="mc-callout" style="border-color:#10b981; background:#ecfdf5;">
                            <strong style="color:#065f46;">✅ 12 Hábitos Gratuitos de Economia:</strong>
                            <ul>
                                <li>Escreva um <code>CLAUDE.md</code> objetivo na raiz do projeto.</li>
                                <li>Rode <code>/compact</code> ao atingir ~50% do contexto e <code>/clear</code> entre tarefas não relacionadas.</li>
                                <li>Leia o arquivo exato em vez de pedir para vasculhar a pasta inteira.</li>
                                <li>Use <strong>Opus</strong> para planejar estratégia e <strong>Sonnet</strong> para executar em escala.</li>
                            </ul>
                        </div>
                    `
                }
            ]
        },
        cheatsheetHtml: `
            <div style="padding:16px 24px 40px; background:#fff; border-radius:12px;">
                <h2 style="color:#0f172a; margin:0 0 12px 0;">⚡ Claude Code — Cheatsheet de Terminal 10x</h2>
                <div class="ruflo-cheatsheet-card" style="border-left:4px solid #10b981;">
                    <div class="ruflo-cheatsheet-title">⌨️ Comandos &amp; Hábitos Essenciais</div>
                    <pre class="tool-code-block"><code>/compact          → Resume a sessão quando o contexto chegar em ~50%
/clear            → Zera a janela entre tarefas não relacionadas
/history          → Inspeciona o buffer para recuperar de loops
/plugin add       → Registra marketplaces ou servidores MCP locais
CLAUDE.md         → Regras permanentes na raiz (lint, testes, arquitetura)
Ask before write  → Peça o plano em Markdown e aprove antes de editar código!</code></pre>
                </div>
            </div>
        `
    });
}

window.initClaudeCodeDocView = initClaudeCodeDocView;
