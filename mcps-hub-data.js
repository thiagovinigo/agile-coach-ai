// Central de MCPs (31 Conectores Oficiais e de Produção para Código, Testes, Protótipo, Imagens, Vídeos, 3D, Especificação, Banco & Cloud)
// Cada MCP inclui: descrição, 5 pilares (quando/onde/como/porque/comOQue), tools, comando oficial, JSON universal, 3 prompts e segurança.
(function () {
    function buildMcpContent(m) {
        return `
## 🔌 O que é o ${m.name} MCP?
${m.overview}

### 🧰 Principais Ferramentas (Tools) Expostas ao Agente
${m.tools.map(t => `- \`${t.name}\` — ${t.desc}`).join('\n')}

---

## ⚡ Como Instalar e Conectar

### 1. Comando Oficial (Terminal / Claude Code)
\`\`\`bash
${m.claudeCmd}
\`\`\`
${m.authNote ? `> **Autenticação:** ${m.authNote}\n` : ''}
### 2. Configuração JSON Universal (Cursor · Antigravity · Kiro · Windsurf)
\`\`\`json
${m.jsonConfig}
\`\`\`

---

## 💬 Como Acionar na Prática (3 Prompts Prontos)
${m.prompts.map((p, i) => `**Exemplo ${i + 1} (${p.ctx}):**\n\`\`\`text\n${p.text}\n\`\`\``).join('\n\n')}

---

## 🛡️ Segurança & Boas Práticas
${m.safety.map(s => `- ${s}`).join('\n')}

> 🔗 **Referência Oficial:** [${m.officialLabel}](${m.officialUrl})
`.trim();
    }

    const RAW = {
        '1. Código, Docs & Raciocínio': [
            {
                id: 'mcp-context7', name: 'Context7', title: '01 · Context7 (Docs Atualizadas por Versão)', icon: '📚',
                shortUse: 'Docs oficiais por versão exata da lib', auth: 'npx / HTTP · Sem chave obrig.',
                description: 'Injeta documentação oficial e exemplos reais da versão exata das bibliotecas (Next.js, React, Supabase, Tailwind, FastAPI) direto no contexto da IA — zerando APIs alucinadas.',
                triggers: ['claude mcp add --scope user context7 -- npx -y @upstash/context7-mcp'],
                quando: 'Sempre que for codar, migrar ou configurar frameworks/bibliotecas que mudam rápido ou quando a IA sugerir sintaxe antiga.',
                onde: 'No Claude Code, Antigravity, Cursor, Kiro ou VS Code durante implementação e refatoração.',
                como: 'Instale via npx (@upstash/context7-mcp) ou "npx ctx7 setup --claude" e escreva "use context7" no prompt.',
                porque: 'Elimina alucinações de APIs obsoletas sem precisar abrir 15 abas de documentação.',
                comOQue: ['Claude Code', 'GitHub MCP', 'Supabase MCP', 'shadcn MCP'],
                overview: 'Criado pela **Upstash**, o **Context7 MCP** consulta a documentação oficial da versão exata da biblioteca antes de o agente escrever código, trazendo snippets reais e atualizados.',
                tools: [
                    { name: 'resolve-library-id', desc: 'Identifica a biblioteca e versão exata (ex: `/vercel/next.js/v16.2.9`).' },
                    { name: 'query-docs', desc: 'Retorna trechos ranqueados da documentação oficial e exemplos funcionais.' }
                ],
                claudeCmd: 'claude mcp add --scope user context7 -- npx -y @upstash/context7-mcp\n# Ou remoto HTTP: claude mcp add --scope user --transport http context7 https://mcp.context7.com/mcp',
                authNote: 'Funciona grátis sem chave (ou API key gratuita em context7.com/dashboard para limite maior).',
                jsonConfig: JSON.stringify({ mcpServers: { context7: { command: 'npx', args: ['-y', '@upstash/context7-mcp'] } } }, null, 2),
                prompts: [
                    { ctx: 'Feature sem API inventada', text: 'Crie um middleware JWT no Next.js 16 validando cookies httpOnly. use context7' },
                    { ctx: 'Versão específica', text: 'Mostre como configurar RLS multi-tenant usando library /supabase/supabase.' },
                    { ctx: 'Regra no CLAUDE.md', text: 'Sempre consulte o Context7 antes de gerar código de setup ou APIs externas.' }
                ],
                safety: ['Somente leitura de documentação pública — risco zero.', 'Informe a versão exata em projetos legados para evitar breaking changes.'],
                officialLabel: 'GitHub upstash/context7', officialUrl: 'https://github.com/upstash/context7'
            },
            {
                id: 'mcp-github', name: 'GitHub', title: '02 · GitHub (Repos, PRs, Issues & Actions)', icon: '🐙',
                shortUse: 'PRs, diffs, Issues e logs de CI', auth: 'HTTP · Fine-Grained PAT',
                description: 'Conecta o agente ao GitHub para abrir/revisar Pull Requests, ler diffs, triar Issues, inspecionar logs de falha do GitHub Actions e gerenciar branches.',
                triggers: ['claude mcp add --scope user --transport http github https://api.githubcopilot.com/mcp/ --header "Authorization: Bearer SEU_PAT"'],
                quando: 'Ao abrir/revisar PRs, investigar build quebrado no GitHub Actions, triar issues ou gerar Release Notes.',
                onde: 'No Claude Code, Antigravity, Cursor e rotinas de Code Review e Release.',
                como: 'Conecte o servidor remoto oficial do GitHub com um Fine-Grained PAT e peça para ler diffs, logs de CI ou abrir Draft PR.',
                porque: 'Fecha o ciclo entre código local, PR, Code Review e CI/CD sem sair do chat.',
                comOQue: ['Open Code Review', 'Sentry MCP', 'Linear / Azure DevOps MCP', 'Vercel MCP'],
                overview: 'O **GitHub MCP Oficial** dá ao agente acesso estruturado a repositórios, commits, branches, Pull Requests, comentários inline, Issues e execuções do GitHub Actions.',
                tools: [
                    { name: 'create_pull_request / get_pull_request_diff', desc: 'Abre PRs padronizados e lê diffs completos para revisão.' },
                    { name: 'list_issues / create_issue', desc: 'Tria bugs, cria issues e sincroniza comentários.' },
                    { name: 'get_workflow_run_logs', desc: 'Lê o erro exato de um workflow quebrado no GitHub Actions.' }
                ],
                claudeCmd: 'claude mcp add --scope user --transport http github https://api.githubcopilot.com/mcp/ \\\n  --header "Authorization: Bearer SEU_GITHUB_PAT"',
                authNote: 'Use Fine-Grained Personal Access Token restrito apenas aos repositórios necessários.',
                jsonConfig: JSON.stringify({ mcpServers: { github: { type: 'http', url: 'https://api.githubcopilot.com/mcp/', headers: { Authorization: 'Bearer ${GITHUB_PAT}' } } } }, null, 2),
                prompts: [
                    { ctx: 'Consertar CI quebrado', text: 'Leia o log da última falha do GitHub Actions na branch feat/AB-1234 e corrija a causa raiz.' },
                    { ctx: 'Abrir Draft PR', text: 'Abra um Draft PR da minha branch mirando "teste" com resumo técnico e checklist de QA.' },
                    { ctx: 'Review de PR', text: 'Leia o diff do PR #42, identifique riscos de segurança e liste sugestões objetivas.' }
                ],
                safety: ['Use sempre Fine-Grained PAT (nunca acesso global à conta).', 'Mantenha Branch Protection na `main` e `homol`.'],
                officialLabel: 'GitHub github/github-mcp-server', officialUrl: 'https://github.com/github/github-mcp-server'
            },
            {
                id: 'mcp-sequential-thinking', name: 'Sequential Thinking', title: '03 · Sequential Thinking (Raciocínio Passo a Passo)', icon: '🧠',
                shortUse: 'Decomposição e hipóteses revisáveis', auth: 'npx local · Zero chave',
                description: 'Servidor oficial do protocolo MCP que estrutura o raciocínio em etapas explícitas, revisáveis e ramificadas antes de tomar decisões complexas de arquitetura ou debug.',
                triggers: ['claude mcp add --scope user sequential-thinking -- npx -y @modelcontextprotocol/server-sequential-thinking'],
                quando: 'Antes de refatorações arriscadas, decisões de arquitetura (ADR), migrações de banco ou bugs intermitentes complexos.',
                onde: 'Em sessões de planejamento técnico, debugging profundo e análise de trade-offs.',
                como: 'Instale via npx e peça: "use sequential thinking para decompor o problema e testar hipóteses antes de editar código".',
                porque: 'Evita que a IA saia codando no impulso sem mapear efeitos colaterais e dependências.',
                comOQue: ['Spec-Driven (Kiro)', 'Superpowers', 'Sentry MCP', 'Context7 MCP'],
                overview: 'Mantido pelo time do **Model Context Protocol**, fornece um caderno estruturado onde o agente valida premissas, revisa passos anteriores (`isRevision`) e compara alternativas (`branchFromThought`).',
                tools: [{ name: 'sequentialthinking', desc: 'Registra cadeia numerada de pensamento com suporte a revisão e ramificação de hipóteses.' }],
                claudeCmd: 'claude mcp add --scope user sequential-thinking -- npx -y @modelcontextprotocol/server-sequential-thinking',
                authNote: '100% local, zero chave de API e custo zero.',
                jsonConfig: JSON.stringify({ mcpServers: { 'sequential-thinking': { command: 'npx', args: ['-y', '@modelcontextprotocol/server-sequential-thinking'] } } }, null, 2),
                prompts: [
                    { ctx: 'Decisão arquitetural', text: 'Use sequential thinking para comparar 3 arquiteturas de fila para webhooks Pix (idempotência, retry e custo).' },
                    { ctx: 'Debug difícil', text: 'Use sequential thinking para listar 5 hipóteses de por que o token expira só em produção e qual testar primeiro.' },
                    { ctx: 'Migração sem downtime', text: 'Use sequential thinking para planejar uma migração expand-and-contract em 4 PRs pequenos.' }
                ],
                safety: ['Roda 100% local sem rede nem credenciais.', 'Reserve para problemas complexos (em edições triviais não precisa acioná-lo).'],
                officialLabel: 'MCP Official Reference Servers', officialUrl: 'https://github.com/modelcontextprotocol/servers'
            },
            {
                id: 'mcp-filesystem', name: 'Filesystem', title: '04 · Filesystem (Acesso Seguro a Pastas Locais)', icon: '📁',
                shortUse: 'Leitura/escrita sandboxed em pastas', auth: 'npx local · Zero chave',
                description: 'Servidor oficial de referência para permitir que clientes MCP (como Claude Desktop ou agentes customizados) leiam, busquem e editem arquivos apenas dentro de diretórios explicitamente autorizados.',
                triggers: ['npx -y @modelcontextprotocol/server-filesystem /caminho/permitido'],
                quando: 'Ao usar clientes desktop ou agentes que não têm acesso nativo a arquivos locais, ou quando quiser limitar o acesso estritamente a 1 pasta de projeto.',
                onde: 'No Claude Desktop, agentes locais e pipelines de documentação/auditoria de pastas.',
                como: 'Configure passando os diretórios permitidos como argumentos finais do comando (ex: `C:\\projetos\\meu-app`).',
                porque: 'Permite manipular arquivos, logs e templates locais com fronteira rígida de segurança (allowlist de diretórios).',
                comOQue: ['Memory MCP', 'Sequential Thinking MCP', 'Open Code Review'],
                overview: 'O **Filesystem MCP** implementa acesso controlado a leitura, escrita, busca recursiva e metadados de arquivos, bloqueando qualquer tentativa de escapar fora dos diretórios declarados na configuração.',
                tools: [
                    { name: 'read_file / write_file / edit_file', desc: 'Lê e altera arquivos apenas nos diretórios permitidos.' },
                    { name: 'directory_tree / search_files', desc: 'Mapeia estrutura de pastas e localiza arquivos por padrão.' }
                ],
                claudeCmd: 'claude mcp add --scope user filesystem -- npx -y @modelcontextprotocol/server-filesystem C:/projetos/meu-app',
                authNote: '100% local; segurança garantida pela lista explícita de diretórios permitidos.',
                jsonConfig: JSON.stringify({ mcpServers: { filesystem: { command: 'npx', args: ['-y', '@modelcontextprotocol/server-filesystem', 'C:\\projetos\\meu-app'] } } }, null, 2),
                prompts: [
                    { ctx: 'Auditoria de pasta', text: 'Liste a árvore de diretórios do projeto autorizado e identifique arquivos maiores que 500 KB.' },
                    { ctx: 'Organizar docs', text: 'Leia todos os arquivos .md da pasta docs/ e gere um índice unificado.' },
                    { ctx: 'Refatoração segura', text: 'Localize todos os arquivos que importam a função legacyAuth e liste os impactos.' }
                ],
                safety: ['NUNCA autorize a raiz do disco (`C:\\` ou `/`) nem a pasta `Documentos` inteira — autorize apenas a pasta do projeto.', 'Mantenha `.env` e chaves fora de commits Git.'],
                officialLabel: 'MCP Server Filesystem', officialUrl: 'https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem'
            },
            {
                id: 'mcp-memory', name: 'Memory (Knowledge Graph)', title: '05 · Memory (Memória Persistente em Grafo)', icon: '🧬',
                shortUse: 'Lembra decisões e padrões entre sessões', auth: 'npx local · Zero chave',
                description: 'Mantém um grafo de conhecimento local (entidades, relações e observações em JSONL) para o agente lembrar decisões arquiteturais, convenções do time e contexto entre sessões.',
                triggers: ['claude mcp add --scope user memory -- npx -y @modelcontextprotocol/server-memory'],
                quando: 'Em projetos longos onde você cansa de repetir as mesmas regras, decisões arquiteturais, nomes de serviços e preferências da squad a cada nova conversa.',
                onde: 'Na máquina local do Dev, Tech Lead ou Agile Coach acompanhando múltiplos projetos.',
                como: 'Instale `@modelcontextprotocol/server-memory` (opcionalmente apontando `MEMORY_FILE_PATH`) e peça para registrar decisões importantes e consultar antes de propor mudanças.',
                porque: 'Cria memória institucional leve e auditável (arquivo JSONL local) que sobrevive ao reinício de chats.',
                comOQue: ['CLAUDE.md / Kiro Steering', 'Graphify', 'Sequential Thinking MCP'],
                overview: 'O **Memory MCP** (referência oficial) armazena entidades (`Squad Checkout`, `API Pix`, `Regra LGPD`), suas relações e observações em um grafo consultável por qualquer sessão do agente.',
                tools: [
                    { name: 'create_entities / create_relations / add_observations', desc: 'Registra decisões, padrões e dependências no grafo local.' },
                    { name: 'search_nodes / read_graph', desc: 'Recupera contexto histórico relevante no início de novas tarefas.' }
                ],
                claudeCmd: 'claude mcp add --scope user memory -- npx -y @modelcontextprotocol/server-memory',
                authNote: '100% local em JSONL; defina `MEMORY_FILE_PATH` se quiser salvar dentro de uma pasta específica.',
                jsonConfig: JSON.stringify({ mcpServers: { memory: { command: 'npx', args: ['-y', '@modelcontextprotocol/server-memory'], env: { MEMORY_FILE_PATH: 'C:/projetos/.memory.jsonl' } } } }, null, 2),
                prompts: [
                    { ctx: 'Registrar ADR', text: 'Salve na memória que decidimos usar Supabase RLS + Stripe Sandbox e que deploys em prod só ocorrem via PR homol → main.' },
                    { ctx: 'Recuperar contexto', text: 'Consulte o grafo de memória sobre o módulo de Pagamentos antes de desenhar a nova tabela.' },
                    { ctx: 'Limpar obs antiga', text: 'Busque na memória todas as observações sobre a API v1 antiga e marque como depreciadas.' }
                ],
                safety: ['Nunca salve senhas, tokens ou dados pessoais de clientes (PII) no arquivo `memory.jsonl`.', 'Adicione `.memory.jsonl` no `.gitignore` se contiver notas privadas.'],
                officialLabel: 'MCP Server Memory', officialUrl: 'https://github.com/modelcontextprotocol/servers/tree/main/src/memory'
            }
        ],

        '2. Testes, QA & Observabilidade': [
            {
                id: 'mcp-playwright', name: 'Playwright', title: '06 · Playwright (Navegador Real & QA E2E)', icon: '🎭',
                shortUse: 'Navegação real, E2E, DOM e prints', auth: 'npx local · Zero chave',
                description: 'Dá olhos e mãos no navegador real ao agente: abre URLs locais ou TESTE, clica, preenche formulários, captura erros de console/rede, tira prints e gera testes E2E.',
                triggers: ['claude mcp add --scope user playwright -- npx -y @playwright/mcp@latest'],
                quando: 'Para validar telas recém-codadas em localhost/TESTE, conferir responsividade (390px), reproduzir bugs de frontend e criar suítes E2E.',
                onde: 'Na máquina local do Dev e na máquina da QA contra o ambiente TESTE/HOMOL.',
                como: 'Instale via npx (@playwright/mcp@latest) e peça para abrir a URL, percorrer o fluxo do usuário e reportar erros de console ou layout.',
                porque: 'Troca "acho que funcionou" por prova real no navegador antes do Pull Request.',
                comOQue: ['Chrome DevTools MCP', 'Figma MCP', 'Fluxo Git (Ambiente TESTE)', 'Sentry MCP'],
                overview: 'O **Playwright MCP Oficial (Microsoft)** interage via árvore de acessibilidade estruturada (rápida e confiável), inspecionando DOM, rede, console e capturando screenshots.',
                tools: [
                    { name: 'browser_navigate / browser_click / browser_fill_form', desc: 'Executa jornadas reais de usuário no navegador.' },
                    { name: 'browser_snapshot / browser_take_screenshot', desc: 'Inspeciona acessibilidade e captura evidências visuais.' },
                    { name: 'browser_console_messages / browser_network_requests', desc: 'Flagra erros JS silenciosos e falhas HTTP 4xx/5xx.' }
                ],
                claudeCmd: 'claude mcp add --scope user playwright -- npx -y @playwright/mcp@latest',
                authNote: '100% local, sem chave de API.',
                jsonConfig: JSON.stringify({ mcpServers: { playwright: { command: 'npx', args: ['-y', '@playwright/mcp@latest'] } } }, null, 2),
                prompts: [
                    { ctx: 'Auditoria visual mobile/desktop', text: 'Abra http://localhost:3000/checkout no Playwright em 390px e 1280px e reporte qualquer overflow ou erro de console.' },
                    { ctx: 'Gerar teste E2E', text: 'Percorra o cadastro em https://teste.app.empresa.com e gere um teste Playwright .spec.ts confiável.' },
                    { ctx: 'Checar formulários', text: 'Teste o envio do formulário com campos vazios e valide as mensagens de erro na tela.' }
                ],
                safety: ['Use apenas em localhost/TESTE para testes destrutivos.', 'Não tente burlar CAPTCHAs ou proteções anti-bot.'],
                officialLabel: 'GitHub microsoft/playwright-mcp', officialUrl: 'https://github.com/microsoft/playwright-mcp'
            },
            {
                id: 'mcp-chrome-devtools', name: 'Chrome DevTools', title: '07 · Chrome DevTools (Performance, Traces & Network)', icon: '🔬',
                shortUse: 'Core Web Vitals, traces, network e debug Chrome', auth: 'npx local · Zero chave',
                description: 'Servidor oficial do Google Chrome para diagnosticar performance real (LCP, CLS, traces de CPU), inspecionar requests/headers de rede, CSS computado e depurar páginas ao vivo no Chrome.',
                triggers: ['claude mcp add --scope user chrome-devtools -- npx -y chrome-devtools-mcp@latest'],
                quando: 'Quando uma página está lenta (LCP alto, layout shift, travando CPU), para auditar payloads de rede/cache ou investigar vazamentos de memória no frontend.',
                onde: 'Na máquina do Dev Frontend / Performance Engineer apontando para localhost ou staging.',
                como: 'Instale `chrome-devtools-mcp@latest` e peça ao agente para gravar um Performance Trace, listar recursos pesados e sugerir otimizações mensuráveis.',
                porque: 'Vai muito além de clicar em botões: expõe o motor completo de profiling e diagnóstico do Chrome DevTools ao agente!',
                comOQue: ['Playwright MCP', 'Vercel MCP', 'Sentry MCP', 'Sites com Claude Code'],
                overview: 'Desenvolvido pela equipe do **Chrome DevTools (Google)**, permite que agentes inspecionem performance traces, Core Web Vitals, tráfego de rede detalhado, emulação de CPU/rede 3G e console em um Chrome real.',
                tools: [
                    { name: 'performance_start_trace / performance_stop_trace', desc: 'Mede LCP, INP, CLS e identifica exatamente qual script ou imagem trava o carregamento.' },
                    { name: 'list_network_requests / get_network_request', desc: 'Analisa headers HTTP, cache, tamanho de payloads e APIs lentas.' },
                    { name: 'emulate_network / emulate_cpu / take_screenshot', desc: 'Simula celular lento (4G/CPU 4x) para testar UX real.' }
                ],
                claudeCmd: 'claude mcp add --scope user chrome-devtools -- npx -y chrome-devtools-mcp@latest',
                authNote: '100% local, sem chave de API (também disponível como plugin oficial no Marketplace do Antigravity!).',
                jsonConfig: JSON.stringify({ mcpServers: { 'chrome-devtools': { command: 'npx', args: ['-y', 'chrome-devtools-mcp@latest'] } } }, null, 2),
                prompts: [
                    { ctx: 'Auditoria de velocidade', text: 'Use o Chrome DevTools MCP para gravar um performance trace da nossa home local e aponte os 3 maiores gargalos de LCP.' },
                    { ctx: 'Simular celular lento', text: 'Emule rede Slow 4G e CPU 4x mais lenta no Chrome DevTools e liste os assets acima de 200 KB.' },
                    { ctx: 'Debug de CORS / Cache', text: 'Inspecione os headers da chamada /api/produtos no Chrome DevTools e explique por que não está sendo cacheada.' }
                ],
                safety: ['Use um perfil isolado do Chrome ao depurar apps — nunca exponha sessões pessoais logadas em bancos/e-mails.'],
                officialLabel: 'GitHub ChromeDevTools/chrome-devtools-mcp', officialUrl: 'https://github.com/ChromeDevTools/chrome-devtools-mcp'
            },
            {
                id: 'mcp-browserbase', name: 'Browserbase', title: '08 · Browserbase (Navegadores Cloud em Escala)', icon: '☁️',
                shortUse: 'Sessões de browser na nuvem + Stagehand', auth: 'HTTP / npx · API Key',
                description: 'Roda navegadores gerenciados na nuvem (sem pesar na sua máquina local) com replay de sessão, múltiplos navegadores paralelos e automação Stagehand para QA e fluxos web complexos.',
                triggers: ['claude mcp add --scope user --transport http browserbase https://mcp.browserbase.com/mcp'],
                quando: 'Quando precisar rodar testes/automações em nuvem sem instalar Chromium local, gravar replay de sessões de QA ou executar fluxos em ambientes remotos.',
                onde: 'Em agentes remotos, pipelines de QA cloud e fluxos multi-sessão.',
                como: 'Conecte o endpoint hospedado `https://mcp.browserbase.com/mcp` ou rode `@browserbasehq/mcp` com suas credenciais Browserbase.',
                porque: 'Isola o navegador na nuvem com gravação de sessão pronta para depurar qualquer falha de QA.',
                comOQue: ['Playwright MCP', 'Firecrawl MCP', 'Demos Playwright & Scraping'],
                overview: 'O **Browserbase MCP** oferece infraestrutura de navegadores headless na nuvem combinada com Stagehand para navegação, extração de dados estruturados e sessões com gravação visual.',
                tools: [
                    { name: 'browserbase_session_create / navigate / act', desc: 'Abre sessões isoladas em nuvem e executa ações em linguagem natural.' },
                    { name: 'browserbase_extract / screenshot', desc: 'Extrai dados estruturados e grava evidências visuais.' }
                ],
                claudeCmd: 'claude mcp add --scope user --transport http browserbase https://mcp.browserbase.com/mcp',
                authNote: 'Conta Browserbase (OAuth no remoto ou `BROWSERBASE_API_KEY` + `BROWSERBASE_PROJECT_ID` no npx).',
                jsonConfig: JSON.stringify({ mcpServers: { browserbase: { type: 'http', url: 'https://mcp.browserbase.com/mcp' } } }, null, 2),
                prompts: [
                    { ctx: 'QA em nuvem', text: 'Crie uma sessão Browserbase em https://homol.app.empresa.com, teste o fluxo de login e me envie o link do replay.' },
                    { ctx: 'Verificação multi-página', text: 'Navegue pelas 5 páginas principais da loja de homologação e confirme que nenhuma retorna erro visual.' },
                    { ctx: 'Extração estruturada', text: 'Extraia em JSON a tabela de status de serviços desta página pública usando Browserbase.' }
                ],
                safety: ['Não use para automatizar ações abusivas nem burlar CAPTCHAs.', 'Encerre sessões ao concluir para economizar minutos de nuvem.'],
                officialLabel: 'GitHub browserbase/mcp-server-browserbase', officialUrl: 'https://github.com/browserbase/mcp-server-browserbase'
            },
            {
                id: 'mcp-sentry', name: 'Sentry', title: '09 · Sentry (Erros de Produção & Stack Traces)', icon: '🚨',
                shortUse: 'Stack traces reais, alertas e causa raiz', auth: 'HTTP · OAuth (/mcp)',
                description: 'Traz exceções reais de produção/homologação, stack traces completos, breadcrumbs, usuários afetados e análise de causa raiz direto para o agente corrigir e gerar teste de regressão.',
                triggers: ['claude mcp add --scope user --transport http sentry https://mcp.sentry.dev/mcp'],
                quando: 'Sempre que estourar erro 500/exceção em produção ou homologação, para triagem pós-deploy ou para reduzir MTTR em incidentes P0.',
                onde: 'Na rotina de Devs, SREs e QA fechando o loop Produção → Diagnóstico → Hotfix.',
                como: 'Conecte `https://mcp.sentry.dev/mcp`, autentique via `/mcp` e cole o ID/URL da issue do Sentry pedindo diagnóstico + correção.',
                porque: 'Derruba drasticamente o MTTR (DORA #4) lendo contexto real do erro sem você copiar stack traces na mão.',
                comOQue: ['GitHub MCP', 'Linear / Azure DevOps MCP', 'Vercel MCP', 'Bug Slayer RCA'],
                overview: 'O **Sentry MCP Oficial** expõe busca de issues por release/impacto, leitura de stack traces e breadcrumbs, análise de causa raiz e atualização de status das ocorrências.',
                tools: [
                    { name: 'find_issues / get_issue_details', desc: 'Lista erros críticos ordenados por usuários afetados e release.' },
                    { name: 'get_trace_details / analyze_issue_with_seer', desc: 'Analisa traces distribuídos e sugere causa raiz.' }
                ],
                claudeCmd: 'claude mcp add --scope user --transport http sentry https://mcp.sentry.dev/mcp\n# Opcional (escopado): https://mcp.sentry.dev/mcp/SUA_ORG/SEU_PROJETO',
                authNote: 'Autenticação oficial via OAuth ao rodar `/mcp`.',
                jsonConfig: JSON.stringify({ mcpServers: { sentry: { type: 'http', url: 'https://mcp.sentry.dev/mcp' } } }, null, 2),
                prompts: [
                    { ctx: 'Corrigir bug de prod', text: 'Analise a issue PROJ-892 no Sentry, ache a linha no código, crie um teste que reproduza o bug e aplique a correção.' },
                    { ctx: 'Check pós-release', text: 'Liste todos os novos erros surgidos após a tag v2.4.0 ordenados por impacto de usuários.' },
                    { ctx: 'Criar tickets P1', text: 'Converta os 3 erros mais frequentes da semana no Sentry em bugs priorizados no Linear/Azure Boards.' }
                ],
                safety: ['Ative Data Scrubbing no Sentry para nunca expor PII/senhas nos eventos.', 'Todo bug do Sentry deve virar teste automatizado de regressão.'],
                officialLabel: 'Sentry Docs · Sentry MCP', officialUrl: 'https://docs.sentry.io/product/sentry-mcp/'
            }
        ],

        '3. Protótipo, UI & Design': [
            {
                id: 'mcp-figma', name: 'Figma', title: '10 · Figma (Protótipos, Tokens & Design-to-Code)', icon: '🎨',
                shortUse: 'Frames, variáveis HEX e Code Connect', auth: 'HTTP · OAuth (/mcp)',
                description: 'Lê frames, protótipos, variáveis de cor/tipografia, espaçamentos e mapeamentos Code Connect direto do Figma para gerar código pixel-perfect fiel ao Design System.',
                triggers: ['claude mcp add --scope user --transport http figma https://mcp.figma.com/mcp'],
                quando: 'Ao converter protótipos aprovados no Figma em código React/Astro/HTML/Tailwind ou sincronizar tokens do Design System.',
                onde: 'Na ponte entre Designers e Devs Frontend (Claude Code, Antigravity, Cursor).',
                como: 'Conecte `https://mcp.figma.com/mcp`, autentique via `/mcp` e cole o link direto do frame selecionado (Copy link to selection).',
                porque: 'Elimina o "olhômetro" em margens/cores e garante fidelidade visual de primeira.',
                comOQue: ['Playwright MCP', 'shadcn MCP', '21st.dev Magic MCP', 'Interfaces Absurdas com IA'],
                overview: 'O **Figma MCP Oficial** entrega estrutura de camadas, tokens, variáveis, screenshots de referência e mapeamentos Code Connect para os componentes reais do seu repositório.',
                tools: [
                    { name: 'get_design_context / get_variable_defs', desc: 'Lê layout, Auto Layout, cores HEX, fontes e tokens.' },
                    { name: 'get_screenshot / get_code_connect_map', desc: 'Compara visualmente e reaproveita componentes já existentes no repo.' }
                ],
                claudeCmd: 'claude mcp add --scope user --transport http figma https://mcp.figma.com/mcp',
                authNote: 'OAuth oficial no `/mcp` (também há plugin oficial do Figma no Marketplace do Antigravity!).',
                jsonConfig: JSON.stringify({ mcpServers: { figma: { type: 'http', url: 'https://mcp.figma.com/mcp' } } }, null, 2),
                prompts: [
                    { ctx: 'Frame para React/Tailwind', text: 'Leia este frame do Figma [URL do node] e implemente o componente usando exatamente nossos tokens.' },
                    { ctx: 'Sincronizar tokens', text: 'Extraia todas as variáveis de cor e tipografia deste arquivo Figma para nosso CSS.' },
                    { ctx: 'Auditoria visual', text: 'Compare o frame do Figma com nossa tela em localhost via Playwright e liste divergências.' }
                ],
                safety: ['Cole o link de um frame específico (não o arquivo gigante inteiro) para manter o contexto enxuto.', 'Peça ao design para usar Auto Layout e variáveis nomeadas.'],
                officialLabel: 'Figma Developer Docs · MCP', officialUrl: 'https://developers.figma.com/docs/figma-mcp-server/'
            },
            {
                id: 'mcp-21st-magic', name: '21st.dev Magic', title: '11 · 21st.dev Magic (Geração de Componentes UI Modernos)', icon: '✨',
                shortUse: 'Componentes React/Tailwind nível premium', auth: 'CLI init · API Key',
                description: 'Conecta seu agente ao catálogo de componentes UI modernos da 21st.dev para pesquisar, inspirar e gerar hero sections, cards, dashboards e micro-interações em React + Tailwind.',
                triggers: ['npx @21st-dev/cli@latest init --client claude'],
                quando: 'Quando não houver Figma pronto e você precisar prototipar rapidamente uma landing page, dashboard ou app com estética moderna (fugindo do visual genérico de IA).',
                onde: 'Na prototipação rápida de MVPs, landing pages, SaaS e demos executivas.',
                como: 'Rode `npx @21st-dev/cli@latest init --client claude` (ou `--cursor`) e peça componentes específicos com inspiração da 21st.dev.',
                porque: 'Entrega componentes responsivos, acessíveis e visualmente impactantes em minutos em vez de dias de CSS manual.',
                comOQue: ['shadcn MCP', 'Interfaces Absurdas com IA', '21st Agents SDK', 'Playwright MCP'],
                overview: 'O **21st.dev Magic MCP** integra um catálogo curado de componentes criados por designers/engenheiros de UI diretamente ao fluxo de geração de código do seu agente.',
                tools: [
                    { name: '21st_magic_component_builder', desc: 'Gera componentes React/Tailwind modernos a partir de um brief visual.' },
                    { name: '21st_magic_component_inspiration', desc: 'Busca referências reais de componentes prontos para adaptar ao seu projeto.' }
                ],
                claudeCmd: 'npx @21st-dev/cli@latest init --client claude',
                authNote: 'O instalador gera/configura sua chave da 21st.dev automaticamente.',
                jsonConfig: JSON.stringify({ mcpServers: { '@21st-dev/magic': { command: 'npx', args: ['-y', '@21st-dev/magic@latest'], env: { API_KEY: 'SUA_CHAVE_21ST' } } } }, null, 2),
                prompts: [
                    { ctx: 'Prototipar Hero + Pricing', text: 'Use o 21st.dev Magic para gerar uma seção Hero e tabela de Pricing SaaS limpa em React + Tailwind.' },
                    { ctx: 'Dashboard executivo', text: 'Busque inspiração no 21st.dev para cards de KPI com sparklines e adapte à nossa paleta.' },
                    { ctx: 'Refinar UI existente', text: 'Modernize este formulário de onboarding usando padrões visuais do 21st.dev mantendo acessibilidade AA.' }
                ],
                safety: ['Revise dependências extras instaladas pelo componente gerado (ex: framer-motion) antes de commitar.', 'Valide responsividade em 390px com Playwright.'],
                officialLabel: '21st.dev Magic MCP', officialUrl: 'https://21st.dev/magic'
            },
            {
                id: 'mcp-shadcn', name: 'shadcn UI', title: '12 · shadcn UI (Blocos & Componentes Oficiais)', icon: '🧱',
                shortUse: 'Busca e instala blocos shadcn oficiais', auth: 'npx local · Zero chave',
                description: 'Servidor oficial do ecossistema shadcn/ui para buscar, inspecionar e instalar componentes acessíveis (Radix/Tailwind) e blocos completos de dashboard, login e sidebar direto no projeto.',
                triggers: ['pnpm dlx shadcn@latest mcp init --client claude'],
                quando: 'Ao construir sistemas web/SaaS com React/Next.js + Tailwind que precisam de componentes padronizados, acessíveis (ARIA) e fáceis de customizar.',
                onde: 'Na criação de protótipos navegáveis, painéis administrativos e Design Systems internos.',
                como: 'Execute `pnpm dlx shadcn@latest mcp init --client claude` (ou adicione `npx -y shadcn@latest mcp`) e peça para instalar os blocos exatos do registry oficial.',
                porque: 'Evita que a IA reescreva modais, tabelas e comboboxes do zero com bugs de acessibilidade.',
                comOQue: ['Figma MCP', '21st.dev Magic MCP', 'Context7 MCP', 'Playwright MCP'],
                overview: 'O **shadcn MCP Oficial** conecta o agente aos registries públicos ou privados do shadcn/ui, permitindo consultar a API real de cada componente e instalá-lo via CLI oficial.',
                tools: [
                    { name: 'search_items_in_registries / view_items_in_registries', desc: 'Pesquisa e lê o código exato de componentes e blocos prontos.' },
                    { name: 'get_add_command_for_items', desc: 'Fornece o comando exato de instalação compatível com seu projeto.' }
                ],
                claudeCmd: 'pnpm dlx shadcn@latest mcp init --client claude\n# Ou manual: claude mcp add --scope user shadcn -- npx -y shadcn@latest mcp',
                authNote: '100% gratuito e local (suporta também registries privados da sua empresa).',
                jsonConfig: JSON.stringify({ mcpServers: { shadcn: { command: 'npx', args: ['-y', 'shadcn@latest', 'mcp'] } } }, null, 2),
                prompts: [
                    { ctx: 'Prototipar painel completo', text: 'Use o shadcn MCP para encontrar e instalar um bloco de dashboard com sidebar colapsável, data-table e filtros.' },
                    { ctx: 'Formulário acessível', text: 'Consulte no shadcn MCP os componentes Form, Dialog e Combobox e monte nosso modal de novo usuário.' },
                    { ctx: 'Auditoria de registry', text: 'Liste os blocos de autenticação disponíveis no registry shadcn e instale o mais minimalista.' }
                ],
                safety: ['Confirme se `components.json` já está inicializado no projeto antes de adicionar blocos em lote.'],
                officialLabel: 'shadcn/ui Official MCP Docs', officialUrl: 'https://ui.shadcn.com/docs/mcp'
            },
            {
                id: 'mcp-canva', name: 'Canva', title: '13 · Canva (Decks, Peças Visuais & Brand-Check)', icon: '🖌️',
                shortUse: 'Apresentações, templates e revisão de marca', auth: 'HTTP · OAuth (/mcp)',
                description: 'Conecta o agente à sua conta Canva para criar, editar, redimensionar apresentações/carrosséis/banners, consultar pastas de marca e validar consistência visual.',
                triggers: ['claude mcp add --scope user --transport http canva https://mcp.canva.com/mcp'],
                quando: 'Ao montar apresentações executivas, materiais de workshop, carrosséis de lançamento de produto ou adaptar peças visuais para vários formatos.',
                onde: 'Com PMs, Agile Coaches, Marketing e facilitação de treinamentos.',
                como: 'Conecte `https://mcp.canva.com/mcp` (ou instale o plugin oficial do Canva no Antigravity), faça OAuth e peça criação/revisão baseada nos templates da sua marca.',
                porque: 'Transforma textos de PRD, release notes ou workshops em decks e peças visuais profissionais em minutos.',
                comOQue: ['Notion MCP', 'Cinematic Slides Director', 'Hub de Workshops', 'fal.ai / Replicate MCP'],
                overview: 'O **Canva MCP Oficial** integra criação e edição de designs, busca de assets corporativos, exportação e checagem de identidade visual diretamente ao seu assistente.',
                tools: [
                    { name: 'generate_design / autofill_brand_template', desc: 'Cria apresentações e preenche templates oficiais da marca.' },
                    { name: 'list_designs / export_design / resize_design', desc: 'Busca peças existentes, adapta formatos e exporta em PDF/PNG.' }
                ],
                claudeCmd: 'claude mcp add --scope user --transport http canva https://mcp.canva.com/mcp',
                authNote: 'OAuth oficial Canva via `/mcp` (também disponível como plugin oficial no Marketplace do Antigravity!).',
                jsonConfig: JSON.stringify({ mcpServers: { canva: { type: 'http', url: 'https://mcp.canva.com/mcp' } } }, null, 2),
                prompts: [
                    { ctx: 'Deck de Sprint Review', text: 'Use o Canva MCP para criar uma apresentação de 8 slides resumindo as entregas da release v2.4.0.' },
                    { ctx: 'Carrossel educativo', text: 'Gere um carrossel de 6 telas explicando nosso fluxo Local → Teste → Homol → Main.' },
                    { ctx: 'Revisar marca', text: 'Busque nossos templates de workshop no Canva e exporte a versão atualizada em PDF.' }
                ],
                safety: ['Revise sempre direitos autorais de imagens e dados confidenciais antes de exportar decks para uso externo.'],
                officialLabel: 'Canva Developers · MCP Server', officialUrl: 'https://www.canva.dev/docs/mcp/'
            }
        ],

        '4. Imagens, Vídeo, Áudio & 3D': [
            {
                id: 'mcp-fal', name: 'fal.ai', title: '14 · fal.ai (Geração Ultra-Rápida de Imagens, Vídeo & Áudio)', icon: '🎬',
                shortUse: 'FLUX, vídeo IA (Kling/Veo/Wan) e áudio', auth: 'HTTP · OAuth (/mcp)',
                description: 'Relay MCP oficial da fal.ai dando acesso em segundos aos melhores modelos generativos de imagem (FLUX, Ideogram, Recraft SVG), vídeo (Kling, Wan, Veo) e áudio direto do chat.',
                triggers: ['claude mcp add --transport http --scope user fal https://mcp.fal.ai/mcp-relay'],
                quando: 'Para gerar imagens de capa, ilustrações vetoriais/SVG, mockups fotorrealistas, B-rolls em vídeo ou vinhetas sem sair do projeto.',
                onde: 'Na criação de sites, landing pages, vídeo-aulas, apresentações e protótipos visuais.',
                como: 'Conecte `https://mcp.fal.ai/mcp-relay`, faça login OAuth na fal.ai e peça o tipo de mídia, proporção (16:9 / 9:16) e estilo visual.',
                porque: 'Reúne dezenas de modelos de ponta de imagem e vídeo em 1 único MCP com inferência ultra-rápida e cobrança por uso.',
                comOQue: ['ElevenLabs MCP', 'Cloudinary MCP', 'HyperFrames', 'Flow Reels 3.0'],
                overview: 'O **fal.ai MCP Oficial** conecta agentes à plataforma de inferência de mídia generativa da fal.ai, permitindo descobrir modelos, enviar prompts de imagem/vídeo/upscale e baixar os arquivos finais.',
                tools: [
                    { name: 'search_models / get_model_schema', desc: 'Descobre o melhor modelo atual de imagem, SVG, remoção de fundo ou vídeo.' },
                    { name: 'generate / check_status', desc: 'Executa a geração assíncrona e devolve a URL do PNG/SVG/MP4 pronto.' }
                ],
                claudeCmd: 'claude mcp add --transport http --scope user fal https://mcp.fal.ai/mcp-relay',
                authNote: 'Autenticação via OAuth no navegador ao rodar `/mcp` (usa créditos da sua conta fal.ai).',
                jsonConfig: JSON.stringify({ mcpServers: { fal: { type: 'http', url: 'https://mcp.fal.ai/mcp-relay' } } }, null, 2),
                prompts: [
                    { ctx: 'Hero visual p/ site', text: 'Use o fal.ai MCP (FLUX) para gerar 2 opções de imagem hero 16:9 minimalista para um portal de engenharia ágil.' },
                    { ctx: 'Clipe B-roll p/ vídeo-aula', text: 'Gere um vídeo curto de 5s em 16:9 de um dashboard futurista animado para abertura da aula.' },
                    { ctx: 'Limpeza de ativo', text: 'Remova o fundo e faça upscale 2x desta imagem de produto usando o fal.ai MCP.' }
                ],
                safety: ['Defina limite de gastos (spend cap) na conta fal.ai antes de gerar vídeos em lote.', 'Nunca gere rostos de pessoas reais sem autorização.'],
                officialLabel: 'fal.ai Official MCP', officialUrl: 'https://fal.ai/mcp'
            },
            {
                id: 'mcp-replicate', name: 'Replicate', title: '15 · Replicate (Modelos Open-Source de Imagem & Vídeo)', icon: '🖼️',
                shortUse: 'Milhares de modelos open-source de mídia', auth: 'SSE · API Token / OAuth',
                description: 'Conecta o agente ao catálogo da Replicate para rodar e comparar milhares de modelos de imagem (FLUX, SDXL, ControlNet, remoção de fundo, restauração), vídeo e áudio.',
                triggers: ['claude mcp add replicate https://mcp.replicate.com/sse --transport sse --scope user'],
                quando: 'Quando quiser escolher modelos open-source específicos (upscale, OCR visual, edição guiada por máscara, vídeo, transcrição Whisper) com preço transparente por segundo de GPU.',
                onde: 'Em automações criativas, produção de assets para sites/cursos e pipelines de mídia.',
                como: 'Conecte `https://mcp.replicate.com/sse`, autentique na Replicate e peça para buscar o modelo ideal e rodar a predição.',
                porque: 'Permite encadear modelos especializados (ex: gerar imagem → remover fundo → fazer upscale → animar em vídeo) num único fluxo.',
                comOQue: ['Cloudinary MCP', 'ElevenLabs MCP', 'Sites com Claude Code', 'HyperFrames'],
                overview: 'O **Replicate MCP Oficial** expõe busca de modelos, leitura de schemas de entrada, execução de predições e consulta de histórico diretamente dentro do Claude Code ou Cursor.',
                tools: [
                    { name: 'search_models / get_model', desc: 'Encontra modelos open-source mais usados para imagem, vídeo ou áudio.' },
                    { name: 'create_prediction / get_prediction', desc: 'Executa o modelo em GPU na nuvem e retorna o asset gerado.' }
                ],
                claudeCmd: 'claude mcp add replicate https://mcp.replicate.com/sse --transport sse --scope user',
                authNote: 'Autenticação via OAuth ou `REPLICATE_API_TOKEN`.',
                jsonConfig: JSON.stringify({ mcpServers: { replicate: { url: 'https://mcp.replicate.com/sse' } } }, null, 2),
                prompts: [
                    { ctx: 'Ilustração consistente', text: 'Busque o modelo FLUX Schnell no Replicate MCP e gere 3 ícones isométricos coerentes para nossa landing page.' },
                    { ctx: 'Transcrever vídeo/reunião', text: 'Rode o modelo Whisper no Replicate MCP para transcrever este áudio de entrevista com cliente.' },
                    { ctx: 'Upscale para apresentação', text: 'Aumente a resolução (4x upscale) desta imagem de diagrama para projetar em tela 4K.' }
                ],
                safety: ['Monitore o custo por segundo de GPU em modelos de vídeo pesados e configure limite de faturamento na conta.'],
                officialLabel: 'Replicate Docs · MCP Server', officialUrl: 'https://replicate.com/docs/reference/mcp'
            },
            {
                id: 'mcp-elevenlabs', name: 'ElevenLabs', title: '16 · ElevenLabs (Voz Neural, Narração & SFX p/ Vídeos)', icon: '🎙️',
                shortUse: 'Narração realista, dublagem e efeitos sonoros', auth: 'HTTP · OAuth / API Key',
                description: 'Servidor MCP oficial da ElevenLabs para gerar narrações ultra-realistas em pt-BR, efeitos sonoros (SFX), isolamento de voz, transcrição de áudio e agentes de voz.',
                triggers: ['claude mcp add --scope user --transport http elevenlabs https://api.elevenlabs.io/v1/mcp'],
                quando: 'Ao narrar vídeo-aulas (HyperFrames / Flow Reels), criar pílulas de áudio de treinamento, dublar demos ou gerar efeitos sonoros sob medida.',
                onde: 'Na produção de vídeo-aulas, onboarding narrado, podcasts internos e protótipos de voz.',
                como: 'Conecte o endpoint oficial hospedado `https://api.elevenlabs.io/v1/mcp` via OAuth e peça geração de narração em pt-BR escolhendo voz, ritmo e emoção.',
                porque: 'Entrega áudio com qualidade de estúdio em segundos — basta ajustar o texto para atualizar uma vídeo-aula sem regravar microfone!',
                comOQue: ['HyperFrames (Vídeo 30fps)', 'Flow Reels 3.0', 'fal.ai MCP', 'Slides 3D'],
                overview: 'O **ElevenLabs MCP Oficial** (endpoint hospedado v1/mcp, substituindo pacotes Python antigos) traz Text-to-Speech multilíngue de altíssima naturalidade, geração de SFX, Speech-to-Text e gestão de vozes.',
                tools: [
                    { name: 'text_to_speech', desc: 'Converte roteiros em narração neural natural (pt-BR e 30+ idiomas).' },
                    { name: 'text_to_sound_effects / speech_to_text', desc: 'Cria efeitos sonoros para transições de vídeo e transcreve gravações.' }
                ],
                claudeCmd: 'claude mcp add --scope user --transport http elevenlabs https://api.elevenlabs.io/v1/mcp',
                authNote: 'Autenticação OAuth oficial pela ElevenLabs (endpoint hospedado recomendado).',
                jsonConfig: JSON.stringify({ mcpServers: { elevenlabs: { type: 'http', url: 'https://api.elevenlabs.io/v1/mcp' } } }, null, 2),
                prompts: [
                    { ctx: 'Narrar vídeo-aula', text: 'Use o ElevenLabs MCP para gerar a narração em pt-BR deste roteiro de 3 slides em tom didático e entusiasmado.' },
                    { ctx: 'Efeito sonoro de transição', text: 'Crie um efeito sonoro sutil de 1 segundo ("soft futuristic whoosh") para transição de slides.' },
                    { ctx: 'Transcrever reunião', text: 'Transcreva este áudio da reunião de Discovery separando os falantes.' }
                ],
                safety: ['Nunca clone a voz de terceiros sem consentimento explícito por escrito.', 'Revise pronúncias de siglas técnicas (ex: "S-L-E", "C-F-D") antes de gerar narrações longas.'],
                officialLabel: 'ElevenLabs Docs · MCP Server', officialUrl: 'https://elevenlabs.io/docs/agents-platform/customization/tools/mcp'
            },
            {
                id: 'mcp-cloudinary', name: 'Cloudinary', title: '17 · Cloudinary (Otimização, Crop & CDN de Mídia)', icon: '☁️',
                shortUse: 'Resize, WebP/AVIF, crop e gestão de mídia', auth: 'npx · Cloud Name + Keys',
                description: 'MCP oficial da Cloudinary para subir, organizar, redimensionar, converter (WebP/AVIF), cortar com foco inteligente e gerar URLs otimizadas de imagens e vídeos para web.',
                triggers: ['npx -y --package @cloudinary/asset-management-mcp -- mcp start'],
                quando: 'Quando seu site/app tem muitas fotos ou vídeos pesados derrubando a nota de performance (LCP) ou precisa gerar variações responsivas automaticamente.',
                onde: 'Em projetos web/e-commerce/portais com alto volume de imagens e vídeos.',
                como: 'Configure `@cloudinary/asset-management-mcp` com `CLOUDINARY_CLOUD_NAME`, `API_KEY` e `API_SECRET` e peça upload + URLs otimizadas (`f_auto,q_auto`).',
                porque: 'Reduz em até 80% o peso de imagens e vídeos automaticamente sem perder qualidade visual.',
                comOQue: ['fal.ai / Replicate MCP', 'Chrome DevTools MCP', 'Sites com Claude Code', 'Vercel MCP'],
                overview: 'O **Cloudinary Asset Management MCP Oficial** permite pesquisar sua biblioteca de mídia, fazer upload de assets gerados por IA, aplicar tags, transformações e entregar via CDN global.',
                tools: [
                    { name: 'upload_asset / search_assets', desc: 'Sobe imagens/vídeos e localiza arquivos por pasta ou tag.' },
                    { name: 'update_asset / generate_transformation_url', desc: 'Aplica crop inteligente, marca d’água, WebP/AVIF e compressão automática.' }
                ],
                claudeCmd: 'claude mcp add --scope user cloudinary -e CLOUDINARY_CLOUD_NAME=SEU_CLOUD -e CLOUDINARY_API_KEY=SUA_KEY -e CLOUDINARY_API_SECRET=SEU_SECRET -- npx -y --package @cloudinary/asset-management-mcp -- mcp start',
                authNote: 'Credenciais disponíveis no dashboard da conta Cloudinary (há plano gratuito generoso).',
                jsonConfig: JSON.stringify({ mcpServers: { cloudinary: { command: 'npx', args: ['-y', '--package', '@cloudinary/asset-management-mcp', '--', 'mcp', 'start'], env: { CLOUDINARY_CLOUD_NAME: 'SEU_CLOUD', CLOUDINARY_API_KEY: 'SUA_KEY', CLOUDINARY_API_SECRET: 'SEU_SECRET' } } } }, null, 2),
                prompts: [
                    { ctx: 'Subir e otimizar fotos', text: 'Suba as 5 fotos da pasta local para o Cloudinary na pasta /barro-vivo e me devolva URLs otimizadas f_auto,q_auto em 800px.' },
                    { ctx: 'Auditar assets pesados', text: 'Liste no Cloudinary as imagens maiores que 2 MB na pasta /banners para otimizarmos.' },
                    { ctx: 'Thumbnails de vídeo', text: 'Gere URLs de thumbnail 16:9 com crop inteligente para todos os vídeos da pasta /aulas.' }
                ],
                safety: ['Nunca exponha `CLOUDINARY_API_SECRET` em código frontend — use apenas no MCP/backend.'],
                officialLabel: 'Cloudinary Official MCP Servers', officialUrl: 'https://cloudinary.com/documentation/cloudinary_llm_mcp'
            },
            {
                id: 'mcp-blender', name: 'Blender 3D', title: '18 · Blender MCP (Modelagem, Cenas & Assets 3D por IA)', icon: '🧊',
                shortUse: 'Controla Blender ao vivo p/ criar 3D/GLB', auth: 'uvx local · Zero chave',
                description: 'Conecta o agente diretamente ao Blender aberto na sua máquina para criar geometrias, materiais, iluminação, animações e exportar modelos `.glb` prontos para web 3D (Three.js).',
                triggers: ['uvx mcp-for-blender'],
                quando: 'Ao criar cenas 3D, ícones volumétricos, produtos em 3D ou arquivos `.glb` para apresentações 3D (como nossa trilha de Slides 3D!).',
                onde: 'Na máquina local com Blender instalado + plugin bridge ativo.',
                como: 'Instale o addon/CLI via `uvx mcp-for-blender` (ou script oficial `install.ps1`), abra o Blender e descreva a cena, materiais e câmera pelo chat.',
                porque: 'Permite iterar cenas 3D reais por código/prompt e exportar `.glb` otimizado em minutos mesmo sem ser artista 3D sênior.',
                comOQue: ['Preparação de Slides 3D', 'fal.ai MCP', 'Interfaces Absurdas com IA'],
                overview: 'O **Blender MCP** abre um socket seguro entre seu agente e o Blender rodando localmente, permitindo inspecionar a cena, rodar scripts Python `bpy`, ajustar shaders/luzes e renderizar previews.',
                tools: [
                    { name: 'get_scene_info / execute_blender_code', desc: 'Lê objetos da cena e cria/modifica malhas, câmeras e materiais via Python.' },
                    { name: 'get_viewport_screenshot', desc: 'Permite ao agente enxergar o resultado 3D e refinar iluminação/enquadramento.' }
                ],
                claudeCmd: '# Instalar bridge (Windows PowerShell):\nirm https://www.mcp-for-blender.com/install.ps1 | iex\n# Registrar no Claude Code:\nclaude mcp add --scope user blender -- uvx mcp-for-blender',
                authNote: '100% local e gratuito (requer Blender + `uv` instalados na máquina).',
                jsonConfig: JSON.stringify({ mcpServers: { blender: { command: 'uvx', args: ['mcp-for-blender'] } } }, null, 2),
                prompts: [
                    { ctx: 'Criar objeto 3D', text: 'Crie no Blender um cubo estilizado de vidro fosco com iluminação neon ciano, centralizado na origem, e exporte em GLB.' },
                    { ctx: 'Ajustar iluminação', text: 'Inspecione a cena atual do Blender, adicione iluminação de estúdio 3 pontos e tire um preview da viewport.' },
                    { ctx: 'Otimizar GLB p/ Web', text: 'Aplique Decimate para deixar o modelo abaixo de 20k triângulos e exporte com compressão Draco em .glb.' }
                ],
                safety: ['Salve sempre uma cópia `.blend` antes de deixar o agente executar scripts destrutivos em cenas complexas.'],
                officialLabel: 'Blender MCP (mcp-for-blender)', officialUrl: 'https://www.mcp-for-blender.com/'
            }
        ],

        '5. Especificação, Produto & Gestão': [
            {
                id: 'mcp-notion', name: 'Notion', title: '19 · Notion (PRDs, Especificações, Wikis & Atas)', icon: '📝',
                shortUse: 'PRDs, wikis, atas e bases de produto', auth: 'HTTP · OAuth (/mcp)',
                description: 'Lê, busca, cria e atualiza PRDs, especificações funcionais, atas de Discovery, OKRs e wikis no Notion — conectando documentação de Produto diretamente à Engenharia.',
                triggers: ['claude mcp add --scope user --transport http notion https://mcp.notion.com/mcp'],
                quando: 'Para ler o PRD antes de codar, transformar entrevistas em especificações estruturadas ou publicar Release Notes e Post-Mortems automaticamente.',
                onde: 'Na ponte entre PM, PO, Agile Coach e Devs.',
                como: 'Conecte `https://mcp.notion.com/mcp`, autorize apenas as páginas do projeto no OAuth (`/mcp`) e peça leitura ou criação estruturada.',
                porque: 'Acaba com o copiar-e-colar entre docs de produto e código, mantendo especificações vivas.',
                comOQue: ['Linear MCP', 'Azure DevOps MCP', 'PM Skills (PRD)', 'Spec-Driven (Kiro)'],
                overview: 'O **Notion MCP Oficial** oferece busca semântica no workspace, leitura completa de páginas/databases e criação/atualização de documentos estruturados.',
                tools: [
                    { name: 'notion-search / notion-fetch', desc: 'Localiza e lê PRDs, atas, decisões e roadmaps.' },
                    { name: 'notion-create-pages / notion-query-database', desc: 'Cria especificações, release notes e consulta databases de OKRs.' }
                ],
                claudeCmd: 'claude mcp add --scope user --transport http notion https://mcp.notion.com/mcp',
                authNote: 'OAuth oficial do Notion permite liberar apenas páginas específicas.',
                jsonConfig: JSON.stringify({ mcpServers: { notion: { type: 'http', url: 'https://mcp.notion.com/mcp' } } }, null, 2),
                prompts: [
                    { ctx: 'PRD → Spec Técnica', text: 'Leia o "PRD Checkout Pix" no Notion e gere .kiro/specs/pix/requirements.md com critérios BDD.' },
                    { ctx: 'Release Notes automáticas', text: 'Leia os PRs mergeados da semana no GitHub e crie a página Release v2.4.0 no Notion.' },
                    { ctx: 'Síntese de Discovery', text: 'Leia as 5 entrevistas no database de Discovery e agrupe os 3 maiores pain points.' }
                ],
                safety: ['Autorize apenas o espaço do projeto no OAuth (nunca pastas pessoais/RH/Financeiro).'],
                officialLabel: 'Notion Docs · MCP Server', officialUrl: 'https://developers.notion.com/docs/mcp'
            },
            {
                id: 'mcp-linear', name: 'Linear', title: '20 · Linear (Issues, Sprints/Cycles & Roadmap)', icon: '📐',
                shortUse: 'Issues, ciclos ágeis e fatiamento', auth: 'HTTP · OAuth (/mcp)',
                description: 'Lê critérios e comentários da issue exata que você vai codar, quebra épicos em sub-issues INVEST, atualiza status no ciclo e integra bugs do Sentry ao backlog.',
                triggers: ['claude mcp add --scope user --transport http linear https://mcp.linear.app/mcp'],
                quando: 'Ao puxar uma issue para codar, fatiar um PRD em histórias pequenas ou converter incidentes em tickets prontos.',
                onde: 'No fluxo diário de squads que usam Linear como board de produto e engenharia.',
                como: 'Conecte `https://mcp.linear.app/mcp`, faça login via `/mcp` e informe o ID (ex: `ENG-142`) para o agente puxar todo o contexto.',
                porque: 'Mantém requisitos, código e status do board sincronizados sem burocracia manual.',
                comOQue: ['GitHub MCP', 'Notion MCP', 'Sentry MCP', 'Story Builder BDD'],
                overview: 'O **Linear MCP Oficial** integra issues, projetos, ciclos, labels e comentários diretamente ao fluxo de desenvolvimento e refinamento.',
                tools: [
                    { name: 'get_issue / list_issues', desc: 'Lê descrição, critérios, anexos e comentários da tarefa.' },
                    { name: 'create_issue / update_issue', desc: 'Cria sub-issues, bugs e move status no fluxo.' }
                ],
                claudeCmd: 'claude mcp add --scope user --transport http linear https://mcp.linear.app/mcp',
                authNote: 'OAuth oficial no `/mcp`.',
                jsonConfig: JSON.stringify({ mcpServers: { linear: { type: 'http', url: 'https://mcp.linear.app/mcp' } } }, null, 2),
                prompts: [
                    { ctx: 'Codar direto da Issue', text: 'Leia a issue ENG-142 no Linear, crie a branch correspondente e proponha o plano de implementação.' },
                    { ctx: 'Fatiar PRD em cards', text: 'Quebre o PRD do Notion em 5 issues INVEST no Linear já com critérios Given/When/Then.' },
                    { ctx: 'Sentry → Linear', text: 'Abra issues P1 no Linear para os 3 erros mais críticos de hoje no Sentry.' }
                ],
                safety: ['Peça revisão antes de criar ou editar lotes grandes de issues.'],
                officialLabel: 'Linear Docs · MCP Server', officialUrl: 'https://linear.app/docs/mcp'
            },
            {
                id: 'mcp-azure-devops', name: 'Azure DevOps', title: '21 · Azure DevOps (Boards, Work Items, Repos & Pipelines)', icon: '🔷',
                shortUse: 'Azure Boards, PBIs, Stories e Pipelines', auth: 'HTTP / CLI · Org + PAT',
                description: 'MCP oficial da Microsoft para conectar o agente ao Azure DevOps: ler Épicos/User Stories (`AB#1234`), mover cards nas colunas do Board, aplicar tags do Kiro e checar Pipelines.',
                triggers: ['claude mcp add --scope user --transport http azure-devops https://mcp.dev.azure.com/SUA_ORG'],
                quando: 'No fluxo completo da squad com Azure DevOps Boards: ler Story/BDD antes de abrir branch, aplicar tags (`#kiro-spec`, `#qa-approved`), abrir bugs de QA ou acompanhar builds.',
                onde: 'Em empresas corporativas que utilizam Azure DevOps / TFS Cloud como ferramenta central de gestão ágil.',
                como: 'Conecte o endpoint remoto `https://mcp.dev.azure.com/SUA_ORG` (ou pacote local `azure-devops-mcp` com PAT) e cite o número do Work Item (`AB#1234`).',
                porque: 'Conecta exatamente o nosso Fluxo Squad (Local → TESTE → HOMOL → MAIN) ao Azure Boards sem ninguém arrastar card manualmente!',
                comOQue: ['Especialista TFS', 'Fluxo Git (4 Máquinas)', 'Kiro Specs', 'GitHub MCP'],
                overview: 'O **Azure DevOps MCP Oficial (Microsoft)** expõe Work Items (Épicos, Features, User Stories, Bugs, Tasks), Boards, Sprints, Pull Requests e Pipelines de CI/CD.',
                tools: [
                    { name: 'wit_get_work_item / wit_create_work_item / wit_update_work_item', desc: 'Lê, cria e move cards no Azure Boards aplicando tags e comentários.' },
                    { name: 'repo_list_pull_requests / build_get_builds', desc: 'Acompanha PRs e status de pipelines no Azure Repos/Pipelines.' }
                ],
                claudeCmd: '# Remoto oficial Microsoft:\nclaude mcp add --scope user --transport http azure-devops https://mcp.dev.azure.com/SUA_ORG',
                authNote: 'Autenticação Microsoft Entra / OAuth no endpoint remoto ou PAT com escopo mínimo no pacote local.',
                jsonConfig: JSON.stringify({ mcpServers: { 'azure-devops': { command: 'azure-devops-mcp', env: { AZURE_DEVOPS_ORG_URL: 'https://dev.azure.com/SUA_ORG', AZURE_DEVOPS_PERSONAL_ACCESS_TOKEN: 'SEU_PAT' } } } }, null, 2),
                prompts: [
                    { ctx: 'Ler card antes de codar', text: 'Leia o Work Item AB#1234 no Azure DevOps, valide os critérios BDD e crie o arquivo .kiro/specs/AB-1234/requirements.md.' },
                    { ctx: 'Abrir Bug de QA', text: 'Crie um Bug linkado como filho de AB#1234 no Azure Boards com tag #bug-qa e passos de reprodução.' },
                    { ctx: 'Status da Sprint', text: 'Liste todos os Work Items da Sprint atual que estão em "In Progress" há mais de 5 dias (Aging WIP).' }
                ],
                safety: ['Conceda ao PAT apenas permissões de Work Items/Code necessárias e nunca permissão de deletar projetos.', 'Valide transições em lote antes de atualizar múltiplos cards.'],
                officialLabel: 'Microsoft Azure DevOps MCP', officialUrl: 'https://github.com/microsoft/azure-devops-mcp'
            },
            {
                id: 'mcp-atlassian', name: 'Atlassian (Jira & Confluence)', title: '22 · Atlassian (Jira Issues & Confluence Docs)', icon: '🌀',
                shortUse: 'Jira (Sprints/Epics) + Confluence Wikis', auth: 'HTTP · OAuth (/mcp)',
                description: 'Servidor remoto oficial da Atlassian unindo Jira (épicos, stories, bugs, sprints) e Confluence (especificações, ADRs, runbooks) num único conector seguro.',
                triggers: ['claude mcp add --scope user --transport http atlassian https://mcp.atlassian.com/v2/mcp'],
                quando: 'Quando a empresa usa Jira + Confluence para especificações e backlog — para ler a spec no Confluence, implementar a story do Jira e atualizar o ticket ao finalizar.',
                onde: 'Em squads corporativas Atlassian Cloud (PO, PM, Agile Coach, Devs e QA).',
                como: 'Conecte `https://mcp.atlassian.com/v2/mcp`, autentique via OAuth no `/mcp` e referencie a chave do ticket (ex: `PROJ-210`) ou página do Confluence.',
                porque: 'Une a especificação de negócio (Confluence) e a execução técnica (Jira) diretamente na janela do agente.',
                comOQue: ['GitHub MCP', 'Sentry MCP', 'Story Builder BDD', 'Backlog Doctor AI'],
                overview: 'O **Atlassian Remote MCP Oficial** respeita todas as permissões RBAC da sua conta Atlassian Cloud, expondo busca JQL/CQL, leitura e criação de issues no Jira e páginas no Confluence.',
                tools: [
                    { name: 'searchJiraIssuesUsingJql / getJiraIssue / createJiraIssue', desc: 'Consulta sprint, lê histórias e abre sub-tasks/bugs no Jira.' },
                    { name: 'searchConfluenceUsingCql / getConfluencePage / createConfluencePage', desc: 'Lê especificações e publica documentação técnica no Confluence.' }
                ],
                claudeCmd: 'claude mcp add --scope user --transport http atlassian https://mcp.atlassian.com/v2/mcp',
                authNote: 'OAuth oficial Atlassian Cloud via `/mcp` (respeita suas permissões de espaço e projeto).',
                jsonConfig: JSON.stringify({ mcpServers: { atlassian: { type: 'http', url: 'https://mcp.atlassian.com/v2/mcp' } } }, null, 2),
                prompts: [
                    { ctx: 'Confluence → Jira', text: 'Leia a página de especificação "Checkout Pix" no Confluence e proponha 6 User Stories INVEST para criar no Jira.' },
                    { ctx: 'Diagnóstico da Sprint', text: 'Rode uma busca JQL no Jira dos itens bloqueados na sprint atual e gere um resumo para a Daily.' },
                    { ctx: 'Documentar entrega', text: 'Crie uma página de Runbook no Confluence explicando como fazer rollback da nova integração Pix.' }
                ],
                safety: ['Confirme os campos obrigatórios do projeto Jira antes de criar tickets em massa.'],
                officialLabel: 'Atlassian Remote MCP Server', officialUrl: 'https://github.com/atlassian/atlassian-mcp-server'
            },
            {
                id: 'mcp-posthog', name: 'PostHog', title: '23 · PostHog (Product Analytics, Funis & Feature Flags)', icon: '🦔',
                shortUse: 'Métricas de uso, funis, A/B e Feature Flags', auth: 'HTTP / Wizard · API Key',
                description: 'Conecta o agente aos dados reais de Product Analytics, funis de conversão, retenção, experimentos A/B e Feature Flags no PostHog para validar se a feature gerou impacto real!',
                triggers: ['npx @posthog/wizard@latest mcp add'],
                quando: 'Após lançar uma feature (para medir adoção real, ativação e retenção), criar Feature Flags seguras (para evitar PRs gigantes!) ou analisar quedas de funil.',
                onde: 'Entre PM, Growth, Analytics e Devs instrumentando eventos e Feature Flags.',
                como: 'Rode `npx @posthog/wizard@latest mcp add` (ou configure `https://mcp.posthog.com/mcp` com Personal API Key) e consulte métricas ou crie flags pelo chat.',
                porque: 'Fecha o ciclo de Produto: prova com dados reais (não achismo) se a entrega moveu a North Star Metric.',
                comOQue: ['Atlas 56 Métricas', 'Growth, PLG & Analytics', 'Sentry MCP', 'Fluxo Git (Feature Flags)'],
                overview: 'O **PostHog MCP Oficial** permite consultar insights, executar queries HogQL, inspecionar erros/replays, gerenciar Feature Flags e analisar resultados de experimentos A/B.',
                tools: [
                    { name: 'query-run / insights-get-all', desc: 'Roda análises reais de funil, DAU/MAU, retenção e adoção de features.' },
                    { name: 'feature-flag-get-all / create-feature-flag', desc: 'Cria e gerencia Feature Flags (ex: `pix_enabled`) para rollout progressivo!' }
                ],
                claudeCmd: 'npx @posthog/wizard@latest mcp add',
                authNote: 'Usa Personal API Key do PostHog (configurada automaticamente pelo wizard oficial).',
                jsonConfig: JSON.stringify({ mcpServers: { posthog: { command: 'npx', args: ['-y', 'mcp-remote@latest', 'https://mcp.posthog.com/mcp', '--header', 'Authorization:Bearer SEU_TOKEN_POSTHOG'] } } }, null, 2),
                prompts: [
                    { ctx: 'Medir adoção pós-deploy', text: 'Consulte no PostHog quantos usuários adotaram o Checkout Pix nos últimos 14 dias e qual a conversão do funil.' },
                    { ctx: 'Criar Feature Flag segura', text: 'Crie a Feature Flag "checkout_pix_v2" no PostHog liberada apenas para 10% dos usuários beta.' },
                    { ctx: 'Diagnóstico de abandono', text: 'Identifique em qual etapa do onboarding no PostHog temos a maior queda de ativação.' }
                ],
                safety: ['Nunca habilite Feature Flags para 100% da produção sem confirmar no ambiente de testes primeiro.'],
                officialLabel: 'PostHog Docs · Official MCP', officialUrl: 'https://posthog.com/docs/model-context-protocol'
            }
        ],

        '6. Banco de Dados, Billing & Cloud': [
            {
                id: 'mcp-supabase', name: 'Supabase', title: '24 · Supabase (Postgres, Migrations, RLS & Tipos TS)', icon: '🗄️',
                shortUse: 'Schema real, SQL, RLS advisors e tipos TS', auth: 'HTTP · OAuth + read_only',
                description: 'Inspeciona tabelas reais no Postgres do Supabase, cria migrations SQL, audita segurança (RLS Advisors), consulta logs e gera tipos TypeScript automaticamente.',
                triggers: ['claude mcp add --scope user --transport http supabase "https://mcp.supabase.com/mcp?project_ref=SEU_REF&read_only=true"'],
                quando: 'Ao modelar tabelas, gerar migrations, verificar tabelas expostas sem RLS ou sincronizar tipos TypeScript com o banco.',
                onde: 'Na máquina do Dev (apontando para projeto DEV/Branch; em produção sempre `&read_only=true`!).',
                como: 'Conecte `https://mcp.supabase.com/mcp?project_ref=SEU_REF&read_only=true`, autentique via `/mcp` e rode `get_advisors` ou gere migrations.',
                porque: 'O agente enxerga o banco real, evitando SQL quebrado e vazamentos multi-tenant por falta de RLS.',
                comOQue: ['Demos RAG & pgvector', 'Security Audit (Cloudflare)', 'Context7 MCP', 'Vercel MCP'],
                overview: 'O **Supabase MCP Oficial** integra Postgres, migrations, Edge Functions, logs e verificações automáticas de segurança/performance.',
                tools: [
                    { name: 'list_tables / execute_sql / apply_migration', desc: 'Lê schema real e cria migrations versionadas.' },
                    { name: 'get_advisors / generate_typescript_types', desc: 'Audita RLS/índices e gera tipos TS exatos.' }
                ],
                claudeCmd: 'claude mcp add --scope user --transport http supabase \\\n  "https://mcp.supabase.com/mcp?project_ref=SEU_REF&read_only=true"',
                authNote: 'OAuth via `/mcp`. Use sempre `project_ref` específico e `&read_only=true` em ambientes sensíveis.',
                jsonConfig: JSON.stringify({ mcpServers: { supabase: { type: 'http', url: 'https://mcp.supabase.com/mcp?project_ref=SEU_REF&read_only=true' } } }, null, 2),
                prompts: [
                    { ctx: 'Auditoria RLS', text: 'Rode get_advisors no Supabase e liste qualquer tabela sem Row Level Security ativo.' },
                    { ctx: 'Gerar migration', text: 'Inspecione a tabela orders e escreva a migration SQL para adicionar pix_txid com índice único.' },
                    { ctx: 'Tipos TypeScript', text: 'Gere os tipos TS do nosso banco Supabase e salve em src/types/database.ts.' }
                ],
                safety: ['Use `&read_only=true` em produção.', 'Trave sempre em 1 `project_ref` específico.'],
                officialLabel: 'Supabase Docs · MCP', officialUrl: 'https://supabase.com/docs/guides/getting-started/mcp'
            },
            {
                id: 'mcp-neon', name: 'Neon Postgres', title: '25 · Neon (Postgres Serverless & Database Branching)', icon: '🐘',
                shortUse: 'Postgres com branches isolados por PR', auth: 'HTTP / mcp-remote · OAuth',
                description: 'Permite ao agente criar branches isolados de Postgres em segundos (como branches do Git!), testar migrations destrutivas sem risco, rodar EXPLAIN ANALYZE e otimizar queries.',
                triggers: ['claude mcp add --scope user --transport http neon https://mcp.neon.tech/mcp'],
                quando: 'Ao testar migrations arriscadas em um clone instantâneo do banco, otimizar queries lentas com EXPLAIN ou provisionar bancos efêmeros por feature branch.',
                onde: 'Em projetos serverless (Next.js/Vercel/Netlify) usando Neon Postgres.',
                como: 'Conecte `https://mcp.neon.tech/mcp` via HTTP/OAuth (ou `npx -y mcp-remote@latest https://mcp.neon.tech/mcp`) e peça criação de branch de teste antes da migration.',
                porque: 'Testar migration num branch descartável do banco antes de rodar em produção elimina 99% do risco de downtime de dados!',
                comOQue: ['Vercel MCP', 'GitHub MCP', 'Context7 MCP', 'Supabase MCP'],
                overview: 'O **Neon MCP Oficial** traz o poder de database branching copy-on-write do Neon Postgres diretamente para o agente: criar branch, aplicar migration, validar performance e descartar ou promover.',
                tools: [
                    { name: 'create_branch / list_projects', desc: 'Cria clone instantâneo do banco para testar migrations isoladamente.' },
                    { name: 'prepare_database_migration / run_sql / explain_sql_statement', desc: 'Valida SQL e analisa plano de execução antes de subir para produção.' }
                ],
                claudeCmd: 'claude mcp add --scope user --transport http neon https://mcp.neon.tech/mcp',
                authNote: 'OAuth oficial no navegador ao rodar `/mcp` (ou Neon API Key).',
                jsonConfig: JSON.stringify({ mcpServers: { neon: { command: 'npx', args: ['-y', 'mcp-remote@latest', 'https://mcp.neon.tech/mcp'] } } }, null, 2),
                prompts: [
                    { ctx: 'Testar migration segura', text: 'Crie um branch temporário no Neon, aplique a migration da tabela faturas e valide se todas as queries continuam rápidas.' },
                    { ctx: 'Otimizar query lenta', text: 'Rode EXPLAIN ANALYZE na query de relatório mensal no Neon e sugira o índice composto ideal.' },
                    { ctx: 'Inspecionar schema', text: 'Liste todas as tabelas e foreign keys do banco de staging no Neon.' }
                ],
                safety: ['Sempre execute alterações de schema em um **branch de teste** do Neon antes de aplicar no branch `main`!'],
                officialLabel: 'Neon Docs · Official MCP Server', officialUrl: 'https://neon.com/docs/ai/neon-mcp-server'
            },
            {
                id: 'mcp-stripe', name: 'Stripe', title: '26 · Stripe (Checkout, Assinaturas, Billing & Docs)', icon: '💳',
                shortUse: 'Planos SaaS, webhooks e testes no Sandbox', auth: 'HTTP · OAuth (/mcp)',
                description: 'Integra o agente à API e docs oficiais da Stripe para criar planos/preços no Sandbox, consultar faturas/assinaturas e implementar webhooks seguros.',
                triggers: ['claude mcp add --scope user --transport http stripe https://mcp.stripe.com/'],
                quando: 'Ao implementar Checkout, cobrança recorrente SaaS, cupons, webhooks de pagamento ou depurar faturas recusadas no Sandbox.',
                onde: 'Na implementação de monetização/billing conectado sempre ao **Stripe Sandbox / Test Mode**.',
                como: 'Conecte `https://mcp.stripe.com/`, autentique no Sandbox via `/mcp` e peça criação de preços ou consulta às docs oficiais.',
                porque: 'Evita bugs caros de cobrança usando docs oficiais atualizadas e objetos reais no Sandbox.',
                comOQue: ['Supabase / Neon MCP', 'Sentry MCP', 'PM Skills (Pricing)', 'Security Audit (Cloudflare)'],
                overview: 'O **Stripe MCP Oficial** combina busca na documentação atualizada da Stripe com gestão de Produtos, Preços, Payment Links, Clientes, Assinaturas e Faturas.',
                tools: [
                    { name: 'search_documentation', desc: 'Consulta APIs e guias oficiais atuais da Stripe.' },
                    { name: 'create_product / create_price / list_invoices', desc: 'Cria catálogo de planos no Sandbox e depura falhas de cobrança.' }
                ],
                claudeCmd: 'claude mcp add --scope user --transport http stripe https://mcp.stripe.com/',
                authNote: 'OAuth oficial no `/mcp` — selecione sempre uma conta **Sandbox / Test Mode** durante desenvolvimento.',
                jsonConfig: JSON.stringify({ mcpServers: { stripe: { type: 'http', url: 'https://mcp.stripe.com/' } } }, null, 2),
                prompts: [
                    { ctx: 'Criar planos SaaS', text: 'Crie no Stripe Sandbox os planos Starter (R$ 49) e Pro (R$ 149) mensal e anual.' },
                    { ctx: 'Webhook idempotente', text: 'Consulte a doc oficial via Stripe MCP e implemente o webhook validando stripe-signature.' },
                    { ctx: 'Debug de cobrança', text: 'Liste as últimas 5 faturas com falha no Sandbox e explique o código de erro.' }
                ],
                safety: ['NUNCA conecte chave Live com escrita/reembolso em sessões exploratórias — use Sandbox!'],
                officialLabel: 'Stripe Docs · MCP', officialUrl: 'https://docs.stripe.com/mcp'
            },
            {
                id: 'mcp-vercel', name: 'Vercel', title: '27 · Vercel (Deploys, Build Logs & Preview URLs)', icon: '▲',
                shortUse: 'Build logs, runtime logs e Previews de PR', auth: 'HTTP · OAuth (/mcp)',
                description: 'Inspeciona projetos na Vercel, status de deployments, build logs, runtime logs de funções serverless e Preview URLs geradas por Pull Request.',
                triggers: ['claude mcp add --scope user --transport http vercel https://mcp.vercel.com'],
                quando: 'Quando um deploy falha, para diagnosticar erro 500 em serverless function, validar `vercel.json` ou obter a Preview URL de um PR.',
                onde: 'No ciclo de publicação (PR → Preview → Produção) junto com GitHub e Sentry.',
                como: 'Conecte `https://mcp.vercel.com`, autentique via `/mcp` e peça leitura dos logs do último deploy.',
                porque: 'Elimina copiar-e-colar logs imensos do painel: o agente lê o erro exato e já aplica a correção.',
                comOQue: ['GitHub MCP', 'Sentry MCP', 'Playwright MCP', 'Supabase / Neon MCP'],
                overview: 'O **Vercel MCP Oficial** dá acesso direto a projetos, deployments, logs de build/runtime, domínios e documentação atualizada da plataforma Vercel.',
                tools: [
                    { name: 'list_projects / list_deployments / get_deployment_build_logs', desc: 'Acompanha deploys e lê exatamente por que um build falhou.' },
                    { name: 'get_runtime_logs / search_vercel_documentation', desc: 'Inspeciona erros em produção e consulta configurações de `vercel.json`.' }
                ],
                claudeCmd: 'claude mcp add --scope user --transport http vercel https://mcp.vercel.com',
                authNote: 'OAuth oficial Vercel via `/mcp`.',
                jsonConfig: JSON.stringify({ mcpServers: { vercel: { type: 'http', url: 'https://mcp.vercel.com' } } }, null, 2),
                prompts: [
                    { ctx: 'Consertar build', text: 'Leia os build logs do último deploy que falhou no projeto agile-coach-ai e corrija.' },
                    { ctx: 'Erro 500 em API', text: 'Inspecione os runtime logs da rota /api/chat nas últimas 2h na Vercel.' },
                    { ctx: 'Preview + Playwright', text: 'Pegue a Preview URL do PR #42 na Vercel e valide a tela com Playwright.' }
                ],
                safety: ['Nunca exiba valores de variáveis secretas em logs ou commits.'],
                officialLabel: 'Vercel Docs · Official MCP', officialUrl: 'https://vercel.com/docs/mcp/vercel-mcp'
            },
            {
                id: 'mcp-cloudflare', name: 'Cloudflare', title: '28 · Cloudflare (Workers, KV, R2, D1 & Observabilidade)', icon: '🟠',
                shortUse: 'Edge Workers, bancos D1, R2 storage e logs', auth: 'HTTP · OAuth (/mcp)',
                description: 'Servidor MCP oficial da Cloudflare para gerenciar Workers na borda (Edge), bancos D1, armazenamento de objetos R2, KV, observabilidade/logs e documentação oficial.',
                triggers: ['claude mcp add --scope user --transport http cloudflare https://mcp.cloudflare.com/mcp'],
                quando: 'Ao construir APIs serverless na borda (Cloudflare Workers), configurar R2/KV/D1, depurar erros de edge ou auditar performance e segurança global.',
                onde: 'Em projetos Edge/Serverless, sites estáticos e backends de altíssima velocidade.',
                como: 'Conecte `https://mcp.cloudflare.com/mcp` (ou instale o plugin oficial da Cloudflare no Antigravity) e autentique via OAuth.',
                porque: 'Permite consultar logs reais de Workers, schemas D1 e documentação oficial da Cloudflare sem sair do editor.',
                comOQue: ['Security Audit (Cloudflare)', 'GitHub MCP', 'Context7 MCP', 'Playwright MCP'],
                overview: 'O **Cloudflare MCP Oficial** disponibiliza ferramentas para inspecionar e operar Cloudflare Workers, KV, R2, D1, Builds, Observabilidade e Docs.',
                tools: [
                    { name: 'workers_list / query_worker_observability', desc: 'Inspeciona Workers publicados e logs/erros em tempo real na borda.' },
                    { name: 'd1_database_query / r2_buckets_list / search_cloudflare_documentation', desc: 'Opera D1/R2 e consulta docs oficiais atualizadas.' }
                ],
                claudeCmd: 'claude mcp add --scope user --transport http cloudflare https://mcp.cloudflare.com/mcp',
                authNote: 'OAuth oficial Cloudflare via `/mcp` (também disponível como plugin oficial no Marketplace do Antigravity!).',
                jsonConfig: JSON.stringify({ mcpServers: { cloudflare: { type: 'http', url: 'https://mcp.cloudflare.com/mcp' } } }, null, 2),
                prompts: [
                    { ctx: 'Depurar Worker', text: 'Consulte os logs de observabilidade do Worker api-gateway na Cloudflare na última hora e aponte erros 5xx.' },
                    { ctx: 'Consultar D1', text: 'Liste as tabelas do banco D1 de staging na Cloudflare e valide os índices.' },
                    { ctx: 'Configurar R2', text: 'Busque na doc oficial da Cloudflare via MCP o padrão mais seguro de presigned URLs no R2.' }
                ],
                safety: ['Use contas/ambientes de staging separados antes de alterar rotas DNS ou Workers de produção.'],
                officialLabel: 'Cloudflare Official MCP Servers', officialUrl: 'https://github.com/cloudflare/mcp-server-cloudflare'
            }
        ],

        '7. Pesquisa, Scraping & Comunicação': [
            {
                id: 'mcp-firecrawl', name: 'Firecrawl', title: '29 · Firecrawl (Web Crawling & Markdown Limpo p/ RAG)', icon: '🔥',
                shortUse: 'Scrape/crawl de sites em Markdown p/ IA', auth: 'npx · API Key',
                description: 'Converte qualquer site, documentação ou portal (inclusive JS dinâmico) em Markdown limpo ou JSON estruturado pronto para pesquisa competitiva e pipelines RAG.',
                triggers: ['claude mcp add --scope user firecrawl -e FIRECRAWL_API_KEY=fc-SUA_CHAVE -- npx -y firecrawl-mcp'],
                quando: 'Ao fazer benchmark de concorrentes, mapear docs públicas que não estão no Context7 ou ingerir conhecimento web em pipelines RAG.',
                onde: 'Em Product Discovery, Inteligência Competitiva, SEO e Engenharia de RAG.',
                como: 'Obtenha chave gratuita em firecrawl.dev, instale `firecrawl-mcp` e use `scrape`, `map` ou `extract`.',
                porque: 'Entrega Markdown limpo sem menus/lixo HTML, economizando 5x tokens e melhorando precisão.',
                comOQue: ['Exa MCP', 'Notion MCP', 'Demos RAG & pgvector', 'PM Skills (Competitive Analysis)'],
                overview: 'O **Firecrawl MCP** suporta scrape de página única, mapeamento de URLs (`map`), crawl multi-nível e extração estruturada por JSON schema.',
                tools: [
                    { name: 'firecrawl_scrape / firecrawl_map', desc: 'Extrai página limpa em Markdown e descobre todas as rotas de um site.' },
                    { name: 'firecrawl_crawl / firecrawl_extract', desc: 'Rastreia docs completas e extrai tabelas/preços em JSON.' }
                ],
                claudeCmd: 'claude mcp add --scope user firecrawl -e FIRECRAWL_API_KEY=fc-SUA_CHAVE -- npx -y firecrawl-mcp',
                authNote: 'Requer `FIRECRAWL_API_KEY` (plano gratuito disponível em firecrawl.dev).',
                jsonConfig: JSON.stringify({ mcpServers: { firecrawl: { command: 'npx', args: ['-y', 'firecrawl-mcp'], env: { FIRECRAWL_API_KEY: 'fc-SUA_CHAVE' } } } }, null, 2),
                prompts: [
                    { ctx: 'Benchmark de pricing', text: 'Use Firecrawl para extrair as páginas de pricing destes 3 concorrentes e monte um comparativo.' },
                    { ctx: 'Ingestão RAG', text: 'Mapeie https://docs.exemplo.com com firecrawl_map e baixe os 10 guias principais em Markdown.' },
                    { ctx: 'Auditoria SEO', text: 'Extraia título, H1 e meta description das 5 páginas principais do nosso site.' }
                ],
                safety: ['Respeite `robots.txt` e LGPD.', 'Sempre defina `limit` ao usar `crawl` para não gastar créditos à toa.'],
                officialLabel: 'GitHub mendableai/firecrawl-mcp-server', officialUrl: 'https://github.com/mendableai/firecrawl-mcp-server'
            },
            {
                id: 'mcp-exa', name: 'Exa Search', title: '30 · Exa (Busca Semântica Profunda & Pesquisa Técnica)', icon: '🔎',
                shortUse: 'Busca neural p/ pesquisa, código e mercado', auth: 'HTTP / npx · API Key',
                description: 'Motor de busca neural construído especificamente para agentes de IA: encontra artigos técnicos, repos, papers, empresas concorrentes e contexto atualizado com altíssima relevância.',
                triggers: ['claude mcp add --scope user --transport http exa https://mcp.exa.ai/mcp'],
                quando: 'Ao pesquisar tendências de mercado, benchmarks, papers científicos, bibliotecas novas do GitHub ou referências atualizadas para Discovery e Arquitetura.',
                onde: 'Em Product Discovery, pesquisas de tecnologia (Spikes) e inteligência competitiva.',
                como: 'Conecte o endpoint hospedado `https://mcp.exa.ai/mcp` (ou `npx -y exa-mcp-server` com `EXA_API_KEY`) e peça pesquisas semânticas direcionadas.',
                porque: 'Busca por significado (embeddings) em vez de apenas palavras-chave cheias de anúncios SEO.',
                comOQue: ['Firecrawl MCP', 'Context7 MCP', 'Notion MCP', 'PM Skills'],
                overview: 'O **Exa MCP Oficial** oferece busca neural em tempo real, busca específica de código/documentação (`get_code_context_exa`) e pesquisa de empresas/mercado.',
                tools: [
                    { name: 'web_search_exa / get_code_context_exa', desc: 'Pesquisa web neural e exemplos técnicos de código atualizados.' },
                    { name: 'company_research_exa', desc: 'Coleta contexto estruturado sobre empresas e concorrentes.' }
                ],
                claudeCmd: 'claude mcp add --scope user --transport http exa https://mcp.exa.ai/mcp',
                authNote: 'Endpoint hospedado oficial ou `EXA_API_KEY` via `npx -y exa-mcp-server`.',
                jsonConfig: JSON.stringify({ mcpServers: { exa: { type: 'http', url: 'https://mcp.exa.ai/mcp' } } }, null, 2),
                prompts: [
                    { ctx: 'Spike técnico', text: 'Use o Exa MCP para pesquisar benchmarks recentes comparando pgvector vs Qdrant em 2026.' },
                    { ctx: 'Pesquisa de mercado', text: 'Pesquise via Exa os 5 principais concorrentes globais de ferramentas de Discovery com IA.' },
                    { ctx: 'Exemplos de código', text: 'Busque com get_code_context_exa exemplos reais de webhooks idempotentes em FastAPI.' }
                ],
                safety: ['Cruze fontes críticas (preços, leis, CVEs) com os sites oficiais citados nos links retornados.'],
                officialLabel: 'GitHub exa-labs/exa-mcp-server', officialUrl: 'https://github.com/exa-labs/exa-mcp-server'
            },
            {
                id: 'mcp-slack', name: 'Slack', title: '31 · Slack (Resumos de Canais, Dailies & Alertas da Squad)', icon: '💬',
                shortUse: 'Ler threads, resumir canais e avisar squad', auth: 'npx · Bot Token',
                description: 'Conecta o agente aos canais do Slack da squad para resumir threads longas de decisão, coletar bloqueios para a Daily, publicar resumos de release e acompanhar incidentes.',
                triggers: ['claude mcp add --scope user slack -e SLACK_BOT_TOKEN=xoxb-SEU_TOKEN -e SLACK_TEAM_ID=T00000 -- npx -y @modelcontextprotocol/server-slack'],
                quando: 'Para resumir uma thread de 80 mensagens técnicas em decisões claras, publicar Release Notes no canal da squad ou consolidar impedimentos da semana.',
                onde: 'Na comunicação assíncrona de Agile Coaches, POs, PMs e Tech Leads.',
                como: 'Crie um Slack App com permissões mínimas apenas nos canais desejados e conecte `@modelcontextprotocol/server-slack`.',
                porque: 'Reduz reuniões de status transformando conversas espalhadas no Slack em decisões registradas e ações claras.',
                comOQue: ['Notion MCP', 'Linear / Azure DevOps MCP', 'Sentry MCP', 'Scrum Master Bot'],
                overview: 'O **Slack MCP** permite listar canais autorizados, ler histórico de mensagens e threads, buscar discussões e postar resumos formatados com aprovação humana.',
                tools: [
                    { name: 'slack_list_channels / slack_get_channel_history / slack_get_thread_replies', desc: 'Lê e sintetiza discussões e decisões técnicas.' },
                    { name: 'slack_post_message', desc: 'Publica avisos de deploy, Release Notes ou resumos de sprint.' }
                ],
                claudeCmd: 'claude mcp add --scope user slack -e SLACK_BOT_TOKEN=xoxb-SEU_TOKEN -e SLACK_TEAM_ID=T00000000 -- npx -y @modelcontextprotocol/server-slack',
                authNote: 'Requer `SLACK_BOT_TOKEN` (`xoxb-...`) e `SLACK_TEAM_ID` (`T...`) criados em api.slack.com/apps.',
                jsonConfig: JSON.stringify({ mcpServers: { slack: { command: 'npx', args: ['-y', '@modelcontextprotocol/server-slack'], env: { SLACK_BOT_TOKEN: 'xoxb-SEU_TOKEN', SLACK_TEAM_ID: 'T00000000' } } } }, null, 2),
                prompts: [
                    { ctx: 'Resumir thread longa', text: 'Leia a thread de hoje no canal #eng-checkout no Slack e extraia: decisões tomadas, dúvidas abertas e donos.' },
                    { ctx: 'Preparar Daily', text: 'Resuma os alertas e bloqueios postados nas últimas 24h no #squad-pagamentos.' },
                    { ctx: 'Anunciar Release', text: 'Redija (e me mostre antes de postar) o anúncio da v2.4.0 para o canal #releases.' }
                ],
                safety: ['SEMPRE peça confirmação humana antes de postar mensagens em canais públicos com muitas pessoas!', 'Adicione o bot apenas nos canais da sua squad.'],
                officialLabel: 'MCP Server Slack', officialUrl: 'https://github.com/modelcontextprotocol/servers'
            }
        ]
    };

    const out = {};
    const flat = [];
    for (const [cat, items] of Object.entries(RAW)) {
        out[cat] = items.map(m => {
            const entry = {
                id: m.id,
                name: m.name,
                category: cat,
                title: m.title,
                icon: m.icon,
                shortUse: m.shortUse,
                auth: m.auth,
                description: m.description,
                triggers: m.triggers,
                quando: m.quando,
                onde: m.onde,
                como: m.como,
                porque: m.porque,
                comOQue: m.comOQue,
                externalUrl: m.officialUrl,
                content: buildMcpContent(m)
            };
            flat.push(entry);
            return entry;
        });
    }

    window.mcpsHubData = out;
    window.mcpsHubFlatList = flat;
})();
