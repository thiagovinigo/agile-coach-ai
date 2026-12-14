// Central de MCPs (12 Essenciais para Claude Code, Antigravity, Cursor & Kiro)
// Cada MCP inclui: descrição, 5 pilares (quando/onde/como/porque/comOQue), instalação oficial, JSON universal, prompts de acionamento e segurança.
(function () {
    function buildMcpContent(m) {
        return `
## 🔌 O que é o ${m.name} MCP?
${m.overview}

### 🧰 Principais Ferramentas (Tools) Expostas ao Agente
${m.tools.map(t => `- \`${t.name}\` — ${t.desc}`).join('\n')}

---

## ⚡ Como Instalar e Conectar

### 1. Claude Code (Terminal — escopo global \`--scope user\`)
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
                id: 'mcp-context7',
                name: 'Context7',
                title: '01 · Context7 (Docs Atualizadas por Versão)',
                icon: '📚',
                description: 'Injeta documentação oficial e exemplos reais da versão exata das bibliotecas (Next.js, React, Supabase, Tailwind, FastAPI) direto no contexto da IA — zerando APIs alucinadas.',
                triggers: ['claude mcp add --scope user context7 -- npx -y @upstash/context7-mcp'],
                quando: 'Sempre que for codar, migrar ou configurar frameworks e bibliotecas que mudam rápido (Next.js, React 19, Supabase, Stripe, Tailwind v4) ou quando a IA sugerir sintaxe antiga.',
                onde: 'Direto no Claude Code, Antigravity, Cursor, Kiro ou VS Code durante a implementação e refatoração.',
                como: 'Instale via npx (@upstash/context7-mcp) ou "npx ctx7 setup --claude" e escreva "use context7" no prompt (ou informe o ID /org/repo).',
                porque: 'Elimina 100% das alucinações de APIs obsoletas sem você precisar sair do editor para caçar documentação em abas.',
                comOQue: ['Claude Code', 'GitHub MCP', 'Supabase MCP', 'Kiro Specs'],
                overview: 'Criado pela **Upstash**, o **Context7 MCP** resolve a maior dor de programar com LLMs: conhecimento congelado no passado. Antes de escrever código, o agente consulta a versão exata da documentação oficial e injeta snippets funcionais direto na janela de contexto.',
                tools: [
                    { name: 'resolve-library-id', desc: 'Encontra o identificador exato da biblioteca (ex: `/vercel/next.js/v16.2.9`).' },
                    { name: 'query-docs', desc: 'Busca trechos ranqueados da documentação oficial e exemplos reais para sua dúvida.' }
                ],
                claudeCmd: '# Opção 1 — Local (stdio via npx):\nclaude mcp add --scope user context7 -- npx -y @upstash/context7-mcp\n\n# Opção 2 — Remoto (HTTP):\nclaude mcp add --scope user --transport http context7 https://mcp.context7.com/mcp\n\n# Opção 3 — Setup guiado oficial:\nnpx ctx7 setup --claude',
                authNote: 'Funciona grátis sem chave (com rate limit padrão) ou com API Key gratuita em context7.com/dashboard.',
                jsonConfig: JSON.stringify({ mcpServers: { context7: { command: 'npx', args: ['-y', '@upstash/context7-mcp'] } } }, null, 2),
                prompts: [
                    { ctx: 'Feature nova sem API inventada', text: 'Crie um middleware de autenticação JWT no Next.js 16 validando cookies httpOnly. use context7' },
                    { ctx: 'Fixando versão exata da lib', text: 'Configure políticas RLS para multi-tenant usando library /supabase/supabase e exemplos atuais.' },
                    { ctx: 'Regra permanente no CLAUDE.md', text: 'Sempre consulte o Context7 antes de gerar código de setup, configuração ou APIs de bibliotecas externas.' }
                ],
                safety: [
                    'Somente leitura de documentação pública — risco operacional zero para seu código.',
                    'Fixe a versão da biblioteca no prompt (ex: `v16`) quando trabalhar em projetos legados para não puxar breaking changes.'
                ],
                officialLabel: 'GitHub upstash/context7 · context7.com',
                officialUrl: 'https://github.com/upstash/context7'
            },
            {
                id: 'mcp-github',
                name: 'GitHub',
                title: '03 · GitHub (Repos, Issues, PRs & Actions)',
                icon: '🐙',
                description: 'Conecta o agente diretamente ao GitHub para ler e criar Pull Requests, revisar diffs, triar Issues, inspecionar falhas do GitHub Actions e gerenciar branches sem sair do chat.',
                triggers: ['claude mcp add --scope user --transport http github https://api.githubcopilot.com/mcp/ --header "Authorization: Bearer YOUR_GITHUB_PAT"'],
                quando: 'Ao abrir ou revisar Pull Requests, investigar por que um workflow do GitHub Actions falhou, triar issues/bugs ou gerar release notes automáticas.',
                onde: 'No Claude Code, Antigravity, Cursor e rotinas de Code Review e Release da squad.',
                como: 'Conecte o servidor remoto oficial do GitHub (api.githubcopilot.com/mcp) com um Fine-Grained Personal Access Token e peça para ler/criar PRs ou checar logs de CI.',
                porque: 'Fecha o ciclo entre código local, Pull Request, Code Review e CI/CD sem alternar entre 10 abas do navegador.',
                comOQue: ['Open Code Review', 'Sentry MCP', 'Linear MCP', 'Vercel MCP'],
                overview: 'O **GitHub MCP Oficial** dá ao seu agente acesso estruturado à API do GitHub: repositórios, commits, branches, Pull Requests, comentários inline de revisão, Issues e logs de execução do GitHub Actions.',
                tools: [
                    { name: 'create_pull_request / get_pull_request_diff', desc: 'Abre PRs formatados e lê diffs completos para revisão técnica.' },
                    { name: 'list_issues / create_issue / add_issue_comment', desc: 'Tria bugs, cria cards técnicos e comenta status automaticamente.' },
                    { name: 'get_workflow_run_logs', desc: 'Lê o erro exato de um build quebrado no GitHub Actions para propor correção.' }
                ],
                claudeCmd: 'claude mcp add --scope user --transport http github https://api.githubcopilot.com/mcp/ \\\n  --header "Authorization: Bearer SEU_GITHUB_PAT"',
                authNote: 'Gere um Fine-Grained Personal Access Token em github.com/settings/tokens apenas com os repositórios e permissões necessários (Issues, Pull Requests, Contents, Actions).',
                jsonConfig: JSON.stringify({ mcpServers: { github: { type: 'http', url: 'https://api.githubcopilot.com/mcp/', headers: { Authorization: 'Bearer ${GITHUB_PERSONAL_ACCESS_TOKEN}' } } } }, null, 2),
                prompts: [
                    { ctx: 'Diagnóstico de CI quebrado', text: 'Use o GitHub MCP para ler o log da última falha do GitHub Actions na branch feat/AB-1234 e corrija a causa raiz.' },
                    { ctx: 'Abertura de PR padrão Squad', text: 'Abra um Draft PR da minha branch atual mirando "teste" com resumo técnico, checklist de QA e vínculo aos cards.' },
                    { ctx: 'Code Review assistido', text: 'Leia o diff do PR #42 no repositório agile-coach-ai, identifique riscos de segurança e liste sugestões objetivas.' }
                ],
                safety: [
                    'Use **Fine-Grained PAT** restrito apenas aos repositórios do trabalho (nunca token clássico com acesso total à conta).',
                    'Mantenha Branch Protection na `main` e `homol` — mesmo com MCP, nenhum agente deve fazer push direto na `main`.'
                ],
                officialLabel: 'GitHub Oficial: github/github-mcp-server',
                officialUrl: 'https://github.com/github/github-mcp-server'
            },
            {
                id: 'mcp-sequential-thinking',
                name: 'Sequential Thinking',
                title: '12 · Sequential Thinking (Raciocínio Estruturado)',
                icon: '🧠',
                description: 'Servidor oficial de referência do protocolo MCP que força o agente a pensar em etapas explícitas, revisáveis e ramificadas antes de tomar decisões complexas de arquitetura ou debug.',
                triggers: ['claude mcp add --scope user sequential-thinking -- npx -y @modelcontextprotocol/server-sequential-thinking'],
                quando: 'Antes de refatorações arriscadas, decisões de arquitetura multi-serviço, bugs intermitentes complexos ou planejamento de épicos com muitas dependências.',
                onde: 'Em sessões de planejamento técnico, Architecture Decision Records (ADRs) e debugging profundo na IDE.',
                como: 'Adicione via npx (@modelcontextprotocol/server-sequential-thinking) e peça explicitamente: "use sequential thinking para decompor o problema e testar hipóteses antes de editar código".',
                porque: 'Evita que a IA "saia codando no impulso" sem mapear efeitos colaterais, permitindo revisar e corrigir premissas no meio do raciocínio.',
                comOQue: ['Superpowers (Brainstorming/Debugging)', 'Spec-Driven (Kiro)', 'Sentry MCP', 'Context7 MCP'],
                overview: 'Mantido pelo próprio time do **Model Context Protocol**, o **Sequential Thinking** cria um caderno de raciocínio passo a passo onde o agente pode quebrar problemas difíceis, voltar atrás em uma hipótese errada (`isRevision`) e explorar caminhos alternativos (`branchFromThought`) antes de tocar no código.',
                tools: [
                    { name: 'sequentialthinking', desc: 'Registra pensamentos numerados, permite revisões de passos anteriores, ramificações de hipóteses e conclusão verificada.' }
                ],
                claudeCmd: 'claude mcp add --scope user sequential-thinking -- npx -y @modelcontextprotocol/server-sequential-thinking',
                authNote: '100% local, zero chave de API e custo zero de assinatura extra!',
                jsonConfig: JSON.stringify({ mcpServers: { 'sequential-thinking': { command: 'npx', args: ['-y', '@modelcontextprotocol/server-sequential-thinking'] } } }, null, 2),
                prompts: [
                    { ctx: 'Arquitetura & Trade-offs', text: 'Use sequential thinking para comparar 3 arquiteturas de fila para webhooks Pix (idempotência, retry e custo) antes de escrever o design.md.' },
                    { ctx: 'Bug intermitente difícil', text: 'Use sequential thinking para listar 5 hipóteses de por que o token expira só em produção, como falsificar cada uma e qual testar primeiro.' },
                    { ctx: 'Plano de migração segura', text: 'Use sequential thinking para planejar a migração sem downtime da tabela de pedidos (expand-and-contract) em 4 PRs pequenos.' }
                ],
                safety: [
                    'Roda 100% local sem acesso à rede nem credenciais.',
                    'Use para problemas realmente complexos — para edições triviais de 2 linhas, não precisa acioná-lo para economizar tokens.'
                ],
                officialLabel: 'MCP Official Reference Servers',
                officialUrl: 'https://github.com/modelcontextprotocol/servers'
            }
        ],

        '2. Browser, Scraping & Design': [
            {
                id: 'mcp-playwright',
                name: 'Playwright',
                title: '02 · Playwright (Navegador Real & QA E2E)',
                icon: '🎭',
                description: 'Dá "olhos e mãos" no navegador real ao agente: abre URLs locais ou staging, clica em botões, preenche formulários, lê erros de console/rede, tira screenshots e valida fluxos E2E.',
                triggers: ['claude mcp add --scope user playwright -- npx -y @playwright/mcp@latest'],
                quando: 'Para testar visualmente a tela que você acabou de codar em localhost/TESTE, reproduzir bugs de frontend, conferir responsividade (390px mobile) e gerar testes E2E reais.',
                onde: 'Na máquina local do Dev (localhost) e na máquina da QA validando o servidor TESTE ou HOMOL.',
                como: 'Instale via npx (@playwright/mcp@latest) e peça ao agente para abrir a URL, percorrer o fluxo do usuário, checar console errors e capturar evidências.',
                porque: 'Acaba com o "compilei e acho que funcionou": o agente valida a aplicação rodando de verdade como um usuário real!',
                comOQue: ['Demos Playwright & Scraping', 'Figma MCP', 'Sentry MCP', 'Fluxo Git (Ambiente TESTE)'],
                overview: 'O **Playwright MCP Oficial (Microsoft)** usa a árvore de acessibilidade estruturada do navegador (rápida e determinística, sem depender só de pixels) para controlar Chromium/Firefox/WebKit, inspecionar DOM, rede, console e validar fluxos de ponta a ponta.',
                tools: [
                    { name: 'browser_navigate / browser_click / browser_fill_form', desc: 'Navega em páginas, preenche formulários e interage com componentes JS reais.' },
                    { name: 'browser_snapshot / browser_take_screenshot', desc: 'Captura árvore de acessibilidade e screenshots para auditoria visual.' },
                    { name: 'browser_console_messages / browser_network_requests', desc: 'Detecta erros silenciosos de JavaScript e requisições HTTP 4xx/5xx.' }
                ],
                claudeCmd: 'claude mcp add --scope user playwright -- npx -y @playwright/mcp@latest',
                authNote: 'Roda localmente sem API key. Na primeira execução pode baixar o binário do Chromium automaticamente.',
                jsonConfig: JSON.stringify({ mcpServers: { playwright: { command: 'npx', args: ['-y', '@playwright/mcp@latest'] } } }, null, 2),
                prompts: [
                    { ctx: 'Verificação visual pós-código', text: 'Abra http://localhost:3000/checkout com Playwright, teste em 390px (mobile) e 1280px, reporte qualquer erro de console ou overflow.' },
                    { ctx: 'QA automatizado em TESTE', text: 'Use o Playwright MCP em https://teste.app.empresa.com para testar o cadastro completo com cupom inválido e gere o teste .spec.ts.' },
                    { ctx: 'Comparar tela com design', text: 'Navegue na home local, tire screenshot e valide se todos os botões principais respondem sem erro 404/500.' }
                ],
                safety: [
                    'Nunca aponte sessões autenticadas de produção para testes destrutivos — use sempre `localhost` ou ambiente `TESTE`.',
                    'Não use para tentar burlar CAPTCHAs ou proteções anti-bot de sites de terceiros.'
                ],
                officialLabel: 'GitHub microsoft/playwright-mcp',
                officialUrl: 'https://github.com/microsoft/playwright-mcp'
            },
            {
                id: 'mcp-figma',
                name: 'Figma',
                title: '05 · Figma (Design-to-Code & Design Tokens)',
                icon: '🎨',
                description: 'Lê frames, componentes, variáveis de cor/tipografia, espaçamentos e Code Connect direto do Figma para gerar código pixel-perfect fiel ao Design System da empresa.',
                triggers: ['claude mcp add --scope user --transport http figma https://mcp.figma.com/mcp'],
                quando: 'Ao transformar telas e componentes aprovados no Figma em código React/Astro/HTML/Tailwind sem ficar "chutando" margens, cores ou fontes no olhômetro.',
                onde: 'Na mão do Dev Frontend / Fullstack na máquina local (Claude Code, Antigravity, Cursor) integrado ao Design System.',
                como: 'Conecte o servidor HTTP oficial do Figma (https://mcp.figma.com/mcp), faça login via /mcp (OAuth) e cole o link exato do frame/node do Figma no prompt.',
                porque: 'Corta em até 70% o atrito entre Design e Engenharia, puxando tokens reais, estados e componentes mapeados com precisão.',
                comOQue: ['Playwright MCP (validação visual)', 'Interfaces Absurdas com IA', 'Context7 MCP', '21st Agents SDK'],
                overview: 'O **Figma MCP Oficial** conecta sua IDE diretamente aos arquivos do Figma (remoto em `mcp.figma.com/mcp` ou local via Figma Desktop Dev Mode), expondo estrutura de camadas, tokens de design, variáveis, assets e mapeamentos de Code Connect.',
                tools: [
                    { name: 'get_design_context / get_variable_defs', desc: 'Extrai layout, hierarquia, cores HEX, fontes, raios e variáveis do frame selecionado.' },
                    { name: 'get_screenshot', desc: 'Traz referência visual exata do componente/página para o agente comparar.' },
                    { name: 'get_code_connect_map', desc: 'Mapeia componentes do Figma para os componentes reais já existentes no seu repo!' }
                ],
                claudeCmd: 'claude mcp add --scope user --transport http figma https://mcp.figma.com/mcp\n# Depois, dentro do Claude Code, rode /mcp para autenticar via OAuth no Figma.',
                authNote: 'Autenticação oficial via OAuth no navegador ao executar `/mcp` (também há plugin oficial do Figma no Marketplace do Antigravity!).',
                jsonConfig: JSON.stringify({ mcpServers: { figma: { type: 'http', url: 'https://mcp.figma.com/mcp' } } }, null, 2),
                prompts: [
                    { ctx: 'Frame para componente real', text: 'Leia este frame do Figma [cole URL do node] usando o Figma MCP e implemente em React + Tailwind respeitando os tokens exatos.' },
                    { ctx: 'Extrair Design System', text: 'Extraia todas as variáveis de cores, espaçamentos e tipografia deste arquivo Figma e atualize nosso design-tokens.css.' },
                    { ctx: 'Auditoria Design vs Código', text: 'Compare o frame do Figma com nossa tela local via Playwright e liste divergências de espaçamento, fonte ou contraste.' }
                ],
                safety: [
                    'Cole sempre a URL específica de um **frame/componente** (Copy link to selection), não o arquivo gigante inteiro, para economizar contexto.',
                    'Garanta que o arquivo no Figma usa Auto Layout e variáveis nomeadas — isso multiplica a fidelidade do código gerado.'
                ],
                officialLabel: 'Figma Developer Docs · MCP Server',
                officialUrl: 'https://developers.figma.com/docs/figma-mcp-server/'
            },
            {
                id: 'mcp-firecrawl',
                name: 'Firecrawl',
                title: '08 · Firecrawl (Web Crawling & Markdown Limpo p/ IA)',
                icon: '🔥',
                description: 'Transforma qualquer site, documentação, blog ou portal (mesmo renderizado em JS) em Markdown limpo ou JSON estruturado pronto para LLMs, pesquisa competitiva e pipelines RAG.',
                triggers: ['claude mcp add --scope user firecrawl -e FIRECRAWL_API_KEY=SEU_TOKEN -- npx -y firecrawl-mcp'],
                quando: 'Ao fazer pesquisa de concorrentes (PM), coletar docs/APIs sem acesso nativo no Context7, mapear páginas de um site ou alimentar bases de conhecimento (RAG).',
                onde: 'Em Product Discovery, estudos de mercado, engenharia de RAG e automações de pesquisa.',
                como: 'Cadastre uma API Key em firecrawl.dev (há plano gratuito), adicione via npx (firecrawl-mcp) e peça para fazer scrape, map ou extract de URLs.',
                porque: 'Ao contrário de um curl simples que traz HTML sujo e menus, o Firecrawl entrega Markdown limpo e estruturado que gasta 5x menos tokens.',
                comOQue: ['Demos RAG & pgvector', 'Notion MCP', 'PM Skills (Competitive Analysis)', 'Discovery de IA'],
                overview: 'O **Firecrawl MCP** oferece capacidades profissionais de web scraping, crawling de múltiplos níveis, busca na web e extração estruturada por schema — lidando automaticamente com sites dinâmicos e entregando conteúdo limpo otimizado para agentes de IA.',
                tools: [
                    { name: 'firecrawl_scrape', desc: 'Extrai uma página única em Markdown limpo ou HTML estruturado.' },
                    { name: 'firecrawl_map / firecrawl_crawl', desc: 'Descobre todas as URLs de um domínio e rastreia documentação inteira.' },
                    { name: 'firecrawl_search / firecrawl_extract', desc: 'Busca na web e extrai tabelas/preços/dados em JSON estruturado.' }
                ],
                claudeCmd: 'claude mcp add --scope user firecrawl -e FIRECRAWL_API_KEY=fc-SUA_CHAVE -- npx -y firecrawl-mcp',
                authNote: 'Requer `FIRECRAWL_API_KEY` (crie gratuitamente em firecrawl.dev para créditos iniciais).',
                jsonConfig: JSON.stringify({ mcpServers: { firecrawl: { command: 'npx', args: ['-y', 'firecrawl-mcp'], env: { FIRECRAWL_API_KEY: 'fc-SUA_CHAVE' } } } }, null, 2),
                prompts: [
                    { ctx: 'Benchmark competitivo (PM)', text: 'Use o Firecrawl para extrair as páginas de pricing destes 3 concorrentes e monte uma tabela comparativa de planos e limites.' },
                    { ctx: 'Alimentar base RAG', text: 'Mapeie a documentação de ajuda em https://docs.exemplo.com com firecrawl_map e extraia os 10 guias principais em Markdown limpo.' },
                    { ctx: 'Auditoria SEO de site', text: 'Faça scrape das páginas principais do nosso site e verifique títulos H1, meta descriptions e textos quebrados.' }
                ],
                safety: [
                    'Respeite sempre `robots.txt`, termos de uso e LGPD — não raspe dados pessoais privados nem áreas restritas.',
                    'Defina limite de páginas (`limit`) ao usar `crawl` para não consumir todos os seus créditos acidentalmente.'
                ],
                officialLabel: 'GitHub mendableai/firecrawl-mcp-server',
                officialUrl: 'https://github.com/mendableai/firecrawl-mcp-server'
            }
        ],

        '3. Dados, Pagamentos & Infra': [
            {
                id: 'mcp-supabase',
                name: 'Supabase',
                title: '04 · Supabase (Postgres, Migrations, RLS & Logs)',
                icon: '🗄️',
                description: 'Conecta o agente ao seu projeto Supabase para inspecionar schemas, criar migrations SQL seguras, auditar políticas RLS, gerar tipos TypeScript e checar logs de banco/Edge Functions.',
                triggers: ['claude mcp add --scope user --transport http supabase "https://mcp.supabase.com/mcp?project_ref=SEU_PROJECT_REF&read_only=true"'],
                quando: 'Ao modelar novas tabelas, gerar migrations, depurar políticas RLS (Row Level Security), otimizar queries lentas ou sincronizar tipos TypeScript com o banco real.',
                onde: 'Na máquina do Dev (sempre apontando para ambiente DEV/Branch de preview, nunca produção em escrita livre!).',
                como: 'Conecte o servidor remoto oficial (https://mcp.supabase.com/mcp?project_ref=...&read_only=true), autentique via /mcp e peça inspeção de schema ou geração de migrations.',
                porque: 'O agente enxerga o schema REAL do banco (colunas, chaves, índices, RLS), evitando SQL quebrado e vulnerabilidades de isolamento multi-tenant.',
                comOQue: ['Demos RAG & pgvector', 'Security Audit (Cloudflare)', 'Context7 MCP', 'Vercel MCP'],
                overview: 'O **Supabase MCP Oficial** expõe banco Postgres, migrações, Edge Functions, logs de API/Auth, advisors de segurança/performance e geração automática de tipos TypeScript diretamente ao agente.',
                tools: [
                    { name: 'list_tables / execute_sql / apply_migration', desc: 'Lê schema real, testa queries e gera migrations versionadas.' },
                    { name: 'get_advisors', desc: 'Identifica tabelas sem RLS ativo, índices faltantes e alertas de segurança!' },
                    { name: 'generate_typescript_types / get_logs', desc: 'Gera tipos TS exatos do banco e consulta logs de erro em tempo real.' }
                ],
                claudeCmd: '# Recomendado (escopado a 1 projeto + modo somente leitura seguro):\nclaude mcp add --scope user --transport http supabase \\\n  "https://mcp.supabase.com/mcp?project_ref=SEU_PROJECT_REF&read_only=true"\n# Depois rode /mcp no Claude Code para autenticar via OAuth.',
                authNote: 'Autenticação via OAuth no `/mcp`. Use `?project_ref=...` para travar em 1 projeto e `&read_only=true` em ambientes sensíveis!',
                jsonConfig: JSON.stringify({ mcpServers: { supabase: { type: 'http', url: 'https://mcp.supabase.com/mcp?project_ref=SEU_PROJECT_REF&read_only=true' } } }, null, 2),
                prompts: [
                    { ctx: 'Auditoria de segurança RLS', text: 'Use o Supabase MCP (get_advisors) para verificar se existe alguma tabela pública sem Row Level Security (RLS) ativado.' },
                    { ctx: 'Migration segura', text: 'Inspecione a tabela orders no Supabase e gere o SQL de migration para adicionar coluna pix_txid com índice único.' },
                    { ctx: 'Sincronizar tipos TS', text: 'Gere os tipos TypeScript atualizados do nosso schema Supabase e salve em src/types/database.ts.' }
                ],
                safety: [
                    'SEMPRE use `project_ref` específico (nunca dê acesso a todos os projetos da organização de uma vez).',
                    'Em produção, use **obrigatório `&read_only=true`**; rode migrations de escrita apenas em branches de DEV/Preview!'
                ],
                officialLabel: 'Supabase Docs · Official MCP Server',
                officialUrl: 'https://supabase.com/docs/guides/getting-started/mcp'
            },
            {
                id: 'mcp-stripe',
                name: 'Stripe',
                title: '09 · Stripe (Pagamentos, Planos, Assinaturas & Docs)',
                icon: '💳',
                description: 'Integra o agente à API e documentação oficial da Stripe para criar produtos/preços em modo teste, depurar cobranças/assinaturas, consultar clientes e gerar integrações de checkout corretas.',
                triggers: ['claude mcp add --scope user --transport http stripe https://mcp.stripe.com/'],
                quando: 'Ao implementar Checkout, assinaturas recorrentes (SaaS), webhooks de pagamento, cupons ou investigar por que uma cobrança/fatura falhou em sandbox.',
                onde: 'Na implementação de billing/monetização (Claude Code, Antigravity, Cursor) conectado ao **Stripe Test Mode / Sandbox**.',
                como: 'Adicione o servidor HTTP oficial (https://mcp.stripe.com/), faça OAuth via /mcp selecionando uma conta **Sandbox/Test Mode** e acione para criar preços, consultar docs ou inspecionar eventos.',
                porque: 'Elimina erros caros de integração de pagamento usando a documentação atualizada da Stripe e validando objetos reais direto no sandbox.',
                comOQue: ['Supabase MCP', 'Sentry MCP', 'PM Skills (Pricing)', 'Security Audit (Cloudflare)'],
                overview: 'O **Stripe MCP Oficial** conecta seu agente tanto à base de conhecimento atualizada da Stripe quanto às operações de catálogo (Produtos, Preços, Payment Links, Clientes, Assinaturas, Faturas e Reembolsos) com permissões granulares.',
                tools: [
                    { name: 'search_documentation', desc: 'Busca guias e APIs atualizadas da Stripe sem alucinar versões antigas.' },
                    { name: 'create_product / create_price / create_payment_link', desc: 'Configura planos SaaS e links de checkout direto no Sandbox.' },
                    { name: 'list_customers / list_subscriptions / list_invoices', desc: 'Diagnostica status de assinaturas, faturas e falhas de cobrança.' }
                ],
                claudeCmd: 'claude mcp add --scope user --transport http stripe https://mcp.stripe.com/\n# Depois rode /mcp no Claude Code e autentique preferencialmente no Sandbox / Test Mode!',
                authNote: 'Autenticação OAuth oficial via `/mcp`. Prefira conectar sempre a um **Stripe Sandbox** durante desenvolvimento.',
                jsonConfig: JSON.stringify({ mcpServers: { stripe: { type: 'http', url: 'https://mcp.stripe.com/' } } }, null, 2),
                prompts: [
                    { ctx: 'Criar planos SaaS no Sandbox', text: 'Use o Stripe MCP no sandbox para criar 3 planos (Starter R$ 49, Pro R$ 149, Enterprise R$ 499) com cobrança mensal e anual.' },
                    { ctx: 'Implementar webhook seguro', text: 'Consulte a documentação oficial da Stripe via MCP e implemente o webhook verificando assinatura stripe-signature com idempotência.' },
                    { ctx: 'Debug de assinatura', text: 'Liste as últimas 5 faturas com falha no sandbox da Stripe e explique o motivo de recusa de cada uma.' }
                ],
                safety: [
                    'NUNCA conecte chave Live de produção com permissão de reembolso/escrita em sessões exploratórias — use **Stripe Sandbox / Test Mode**!',
                    'Sempre valide a assinatura criptográfica (`stripe-signature`) em todo endpoint de webhook.'
                ],
                officialLabel: 'Stripe Docs · Building with Stripe MCP',
                officialUrl: 'https://docs.stripe.com/mcp'
            },
            {
                id: 'mcp-vercel',
                name: 'Vercel',
                title: '11 · Vercel (Deploys, Build Logs & Preview URLs)',
                icon: '▲',
                description: 'Permite ao agente inspecionar projetos na Vercel, acompanhar status de deployments, ler build logs e runtime logs de funções serverless e buscar documentação oficial da Vercel.',
                triggers: ['claude mcp add --scope user --transport http vercel https://mcp.vercel.com'],
                quando: 'Quando um deploy na Vercel falha (build error, 500 em serverless function, rota errada em vercel.json), para checar Preview URLs de PRs ou validar variáveis de ambiente.',
                onde: 'No ciclo de publicação (PR → Preview Deploy → Produção) junto com GitHub e Sentry.',
                como: 'Conecte o servidor HTTP oficial (https://mcp.vercel.com), autentique via /mcp (OAuth) e peça para inspecionar o último deployment com erro.',
                porque: 'Em vez de copiar e colar 500 linhas de log da dashboard da Vercel, o agente lê o erro exato do deploy e já corrige o código na mesma hora!',
                comOQue: ['GitHub MCP', 'Sentry MCP', 'Supabase MCP', 'Fluxo Git (HOMOL/MAIN)'],
                overview: 'O **Vercel MCP Oficial** (`mcp.vercel.com`) conecta o agente diretamente aos seus projetos Vercel — expondo lista de deployments, logs de build, logs de runtime de APIs/Edge Functions, domínios e documentação oficial.',
                tools: [
                    { name: 'list_projects / list_deployments', desc: 'Lista projetos e histórico de deploys (Production e Preview de PRs).' },
                    { name: 'get_deployment_build_logs', desc: 'Lê o erro exato que derrubou um build na Vercel para correção imediata.' },
                    { name: 'get_runtime_logs / search_vercel_documentation', desc: 'Inspeciona erros 500 em produção e consulta regras atualizadas de `vercel.json`.' }
                ],
                claudeCmd: 'claude mcp add --scope user --transport http vercel https://mcp.vercel.com\n# Depois rode /mcp no Claude Code para fazer login OAuth na sua conta Vercel.',
                authNote: 'Autenticação oficial via OAuth no `/mcp` (também pode restringir a um time/projeto específico na URL).',
                jsonConfig: JSON.stringify({ mcpServers: { vercel: { type: 'http', url: 'https://mcp.vercel.com' } } }, null, 2),
                prompts: [
                    { ctx: 'Consertar deploy quebrado', text: 'Use o Vercel MCP para ler os build logs do último deployment que falhou no projeto agile-coach-ai e corrija o erro.' },
                    { ctx: 'Checar erro 500 em API', text: 'Leia os runtime logs da rota /api/chat na Vercel nas últimas 2 horas e diagnostique a causa do erro 500.' },
                    { ctx: 'Validar Preview de PR', text: 'Pegue a Preview URL gerada para o PR #42 na Vercel e valide a tela com o Playwright MCP!' }
                ],
                safety: [
                    'Nunca peça para imprimir valores de secrets/variáveis de ambiente no chat ou em arquivos commitados.',
                    'Valide sempre no **Preview Deploy** do PR antes de promover para Produção (`main`).'
                ],
                officialLabel: 'Vercel Docs · Official MCP Server',
                officialUrl: 'https://vercel.com/docs/mcp/vercel-mcp'
            }
        ],

        '4. Produto, Gestão & Erros': [
            {
                id: 'mcp-notion',
                name: 'Notion',
                title: '06 · Notion (Wikis, PRDs, Atas & Base de Conhecimento)',
                icon: '📝',
                description: 'Lê, busca, cria e atualiza páginas, PRDs, atas de reunião, specs e databases no Notion — conectando a documentação de Produto diretamente ao fluxo de Engenharia.',
                triggers: ['claude mcp add --scope user --transport http notion https://mcp.notion.com/mcp'],
                quando: 'Para ler o PRD oficial antes de codar, transformar uma ata/entrevista em páginas estruturadas, atualizar runbooks pós-deploy ou manter a wiki do time sincronizada.',
                onde: 'Entre PM, PO, Agile Coach e Devs — ligando o workspace Notion ao Claude Code / Antigravity.',
                como: 'Adicione o servidor HTTP oficial do Notion (https://mcp.notion.com/mcp), autentique via /mcp liberando apenas as páginas/databases desejadas e peça leitura ou criação.',
                porque: 'Elimina o copiar-e-colar entre docs de produto e código, mantendo PRDs, specs e release notes sempre vivos.',
                comOQue: ['Linear MCP', 'GitHub MCP', 'PM Skills (PRD/Discovery)', 'Spec-Driven (Kiro)'],
                overview: 'O **Notion MCP Oficial** (`mcp.notion.com/mcp`) permite busca semântica no workspace, leitura completa de páginas/blocos/comentários e criação ou atualização de registros em databases de produto, OKRs e documentação técnica.',
                tools: [
                    { name: 'notion-search / notion-fetch', desc: 'Busca e lê PRDs, atas, decisões arquiteturais e páginas de roadmap.' },
                    { name: 'notion-create-pages / notion-update-page', desc: 'Publica release notes, specs, post-mortems e resumos de sprint automaticamente.' },
                    { name: 'notion-query-database', desc: 'Consulta bancos de dados estruturados (OKRs, clientes, riscos, experimentos).' }
                ],
                claudeCmd: 'claude mcp add --scope user --transport http notion https://mcp.notion.com/mcp\n# Depois rode /mcp no Claude Code e escolha no OAuth quais páginas do Notion compartilhar.',
                authNote: 'OAuth oficial do Notion permite escolher **exatamente quais páginas/pastas** o agente pode enxergar.',
                jsonConfig: JSON.stringify({ mcpServers: { notion: { type: 'http', url: 'https://mcp.notion.com/mcp' } } }, null, 2),
                prompts: [
                    { ctx: 'Do PRD no Notion para Spec técnica', text: 'Leia a página "PRD Checkout Pix" no Notion via MCP e gere nosso arquivo .kiro/specs/pix/requirements.md + critérios BDD.' },
                    { ctx: 'Publicar Release Notes', text: 'Leia os commits mergeados desta semana no GitHub MCP e publique a página de Release Notes v2.4.0 no database do Notion.' },
                    { ctx: 'Síntese de entrevistas', text: 'Busque no Notion as 5 notas de entrevista com clientes de abril e sintetize os 3 maiores pain points em uma tabela.' }
                ],
                safety: [
                    'No OAuth do Notion, autorize **apenas o espaço/pasta do projeto** — nunca o workspace pessoal ou de RH/Financeiro.',
                    'Peça revisão humana antes de sobrescrever páginas oficiais compartilhadas com toda a empresa.'
                ],
                officialLabel: 'Notion Docs · Official MCP Server',
                officialUrl: 'https://developers.notion.com/docs/mcp'
            },
            {
                id: 'mcp-linear',
                name: 'Linear',
                title: '10 · Linear (Issues, Sprints/Cycles & Roadmap)',
                icon: '📐',
                description: 'Conecta o agente ao Linear para ler a issue exata que você vai desenvolver, quebrar projetos em sub-issues, mover status no ciclo, vincular PRs e acompanhar o roadmap ágil.',
                triggers: ['claude mcp add --scope user --transport http linear https://mcp.linear.app/mcp'],
                quando: 'Ao iniciar um card (ler descrição + comentários + critérios), fatiar um épico em issues pequenas, atualizar o status do ciclo ou transformar bugs do Sentry em tickets prontos.',
                onde: 'No fluxo diário de PO, PM, Devs e QA (alternativa moderna ao Jira/Azure Boards para times de produto).',
                como: 'Adicione o servidor HTTP oficial (https://mcp.linear.app/mcp), faça login via /mcp (OAuth) e informe o código da issue (ex: ENG-142) para o agente já puxar todo o contexto!',
                porque: 'O agente lê os requisitos reais da issue e mantém o board atualizado automaticamente — zero trabalho burocrático de ficar copiando texto de ticket.',
                comOQue: ['GitHub MCP', 'Sentry MCP', 'Notion MCP', 'Story Builder BDD'],
                overview: 'O **Linear MCP Oficial** (`mcp.linear.app/mcp`) integra o gerenciamento de issues, projetos, ciclos (sprints), labels e comentários diretamente ao agente de desenvolvimento e produto.',
                tools: [
                    { name: 'get_issue / list_issues', desc: 'Lê título, critérios, comentários, anexos e prioridades da issue alvo.' },
                    { name: 'create_issue / update_issue', desc: 'Cria sub-tarefas, registra bugs triados e move status (In Progress → In Review → Done).' },
                    { name: 'list_projects / list_cycles', desc: 'Consulta saúde do ciclo atual, roadmap e dependências da squad.' }
                ],
                claudeCmd: 'claude mcp add --scope user --transport http linear https://mcp.linear.app/mcp\n# Depois rode /mcp no Claude Code para conectar sua conta Linear via OAuth.',
                authNote: 'Autenticação oficial via OAuth no `/mcp` (respeita as permissões do seu usuário no Linear).',
                jsonConfig: JSON.stringify({ mcpServers: { linear: { type: 'http', url: 'https://mcp.linear.app/mcp' } } }, null, 2),
                prompts: [
                    { ctx: 'Implementar direto da Issue', text: 'Leia a issue ENG-142 no Linear (incluindo comentários), crie a branch correspondente e proponha o plano de implementação.' },
                    { ctx: 'Fatiar Épico em Issues', text: 'Com base no PRD do Notion, crie 5 issues pequenas (INVEST) no projeto "Checkout Pix" no Linear com critérios Given/When/Then.' },
                    { ctx: 'Do erro no Sentry para ticket', text: 'Pegue os 3 erros mais frequentes de hoje no Sentry MCP e abra issues P1 no Linear já com stack trace e causa provável.' }
                ],
                safety: [
                    'Antes de criar/alterar muitas issues em lote, peça ao agente para listar o plano e aguardar sua aprovação.',
                    'Mantenha o padrão de ID da issue no nome da branch e PR para rastreabilidade completa.'
                ],
                officialLabel: 'Linear Docs · Official MCP Server',
                officialUrl: 'https://linear.app/docs/mcp'
            },
            {
                id: 'mcp-sentry',
                name: 'Sentry',
                title: '07 · Sentry (Monitoramento de Erros & Stack Traces)',
                icon: '🚨',
                description: 'Traz erros reais de produção/homologação, stack traces completos, breadcrumbs, frequência de usuários afetados e análise de causa raiz (Seer) direto para o agente corrigir o bug!',
                triggers: ['claude mcp add --scope user --transport http sentry https://mcp.sentry.dev/mcp'],
                quando: 'Sempre que estourar um erro 500/exceção em produção ou homologação, para priorizar bugs por impacto real de usuários ou acelerar o MTTR em incidentes P0.',
                onde: 'Na investigação de bugs por Devs, SREs e QA — fechando o loop Produção → Diagnóstico → Hotfix/Teste.',
                como: 'Conecte o servidor HTTP oficial (https://mcp.sentry.dev/mcp), autentique via /mcp (OAuth) e cole o link da issue do Sentry pedindo diagnóstico + correção com teste de regressão.',
                porque: 'Derruba drasticamente o MTTR (DORA #4): o agente lê o stack trace real, os parâmetros do erro e o commit suspeito em segundos.',
                comOQue: ['GitHub MCP', 'Linear MCP', 'Vercel MCP', 'Bug Slayer RCA'],
                overview: 'O **Sentry MCP Oficial** (`mcp.sentry.dev/mcp`) conecta o agente aos alertas e eventos reais do Sentry, permitindo buscar issues por projeto/release, ler stack traces e breadcrumbs, rodar análise de causa raiz e propor correções verificadas.',
                tools: [
                    { name: 'find_issues / get_issue_details', desc: 'Busca erros mais críticos por ambiente, release e quantidade de usuários afetados.' },
                    { name: 'get_trace_details / analyze_issue_with_seer', desc: 'Lê rastreamento distribuído e análise automática de causa raiz.' },
                    { name: 'update_issue', desc: 'Marca status, atribui responsável ou comenta o link do PR de correção.' }
                ],
                claudeCmd: 'claude mcp add --scope user --transport http sentry https://mcp.sentry.dev/mcp\n# Opcional: escopar direto a 1 org/projeto:\n# claude mcp add --scope user --transport http sentry https://mcp.sentry.dev/mcp/SUA_ORG/SEU_PROJETO\n# Depois rode /mcp no Claude Code para autenticar via OAuth.',
                authNote: 'Autenticação oficial via OAuth no `/mcp`. Pode limitar a URL a `/SUA_ORG/SEU_PROJETO`.',
                jsonConfig: JSON.stringify({ mcpServers: { sentry: { type: 'http', url: 'https://mcp.sentry.dev/mcp' } } }, null, 2),
                prompts: [
                    { ctx: 'Resolver erro real em minutos', text: 'Use o Sentry MCP para analisar a issue PROJ-892, encontre a linha exata no nosso repo, crie um teste que reproduza o bug e corrija.' },
                    { ctx: 'Triagem pós-deploy (v2.4.0)', text: 'Liste todos os erros novos introduzidos após a release v2.4.0 no Sentry ordenados por número de usuários afetados.' },
                    { ctx: 'Post-mortem + prevenção', text: 'Leia os 3 erros mais críticos da semana no Sentry e sugira melhorias de monitoramento e testes para evitar reincidência.' }
                ],
                safety: [
                    'Configure Data Scrubbing no Sentry para nunca expor senhas, cartões ou PII nos payloads enviados ao agente.',
                    'Todo bug puxado do Sentry deve gerar um **teste automatizado de regressão** antes do merge!'
                ],
                officialLabel: 'Sentry Docs · Official MCP Server',
                officialUrl: 'https://docs.sentry.io/product/sentry-mcp/'
            }
        ]
    };

    const out = {};
    for (const [cat, items] of Object.entries(RAW)) {
        out[cat] = items.map(m => ({
            id: m.id,
            title: m.title,
            icon: m.icon,
            description: m.description,
            triggers: m.triggers,
            quando: m.quando,
            onde: m.onde,
            como: m.como,
            porque: m.porque,
            comOQue: m.comOQue,
            externalUrl: m.officialUrl,
            content: buildMcpContent(m)
        }));
    }

    window.mcpsHubData = out;
})();
