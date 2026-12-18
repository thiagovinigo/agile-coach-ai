// usage_playbook_engine.js — Motor Universal de Guia Prático (5 Pilares) para Ferramentas, AI Agents & Skills
// Exibe: ⏰ Quando usar · 📍 Onde usar · 🛠️ Como usar · 💡 Por que usar · 🔗 Com o que usar
(function () {
    function injectStyles() {
        if (document.getElementById('upe-playbook-styles')) return;
        const st = document.createElement('style');
        st.id = 'upe-playbook-styles';
        st.textContent = `
            /* Card Claro (usado nos perfis de AI Agents e em cada item de Skill/Ferramenta) */
            .upe-panel {
                margin: 14px 0 16px;
                background: #ffffff;
                border: 1.5px solid #e2e8f0;
                border-radius: 12px;
                padding: 14px 16px;
                box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
            }
            .upe-panel-head {
                display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
                margin-bottom: 10px; padding-bottom: 8px; border-bottom: 1px solid #f1f5f9;
            }
            .upe-panel-title {
                font-size: 0.82rem; font-weight: 900; text-transform: uppercase; letter-spacing: 0.05em;
                color: #0f172a; display: flex; align-items: center; gap: 6px;
            }
            .upe-grid {
                display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px;
            }
            @media (max-width: 760px) { .upe-grid { grid-template-columns: 1fr; } }
            .upe-box {
                background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 9px; padding: 9px 11px;
                display: flex; flex-direction: column; gap: 3px;
            }
            .upe-box.full { grid-column: 1 / -1; background: #f0f9ff; border-color: #bae6fd; }
            .upe-label {
                font-size: 0.7rem; font-weight: 900; text-transform: uppercase; letter-spacing: 0.04em;
                display: flex; align-items: center; gap: 5px;
            }
            .upe-label.c-quando { color: #0284c7; }
            .upe-label.c-onde   { color: #7c3aed; }
            .upe-label.c-como   { color: #059669; }
            .upe-label.c-porque { color: #d97706; }
            .upe-label.c-combo  { color: #1d4ed8; }
            .upe-text { font-size: 0.81rem; color: #334155; line-height: 1.48; }
            .upe-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 3px; }
            .upe-chip {
                display: inline-flex; align-items: center; gap: 4px;
                background: #ffffff; border: 1px solid #93c5fd; color: #1e40af;
                padding: 3px 9px; border-radius: 999px; font-size: 0.73rem; font-weight: 800;
            }

            /* Faixa Escura no Hero das Ferramentas/Skills */
            .upe-hero-details {
                margin-top: 12px;
                background: rgba(15, 23, 42, 0.42);
                border: 1px solid rgba(148, 163, 184, 0.28);
                border-radius: 12px;
                overflow: hidden;
            }
            .upe-hero-summary {
                cursor: pointer; list-style: none; padding: 9px 14px;
                display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
                font-size: 0.78rem; font-weight: 800; color: #e2e8f0; user-select: none;
            }
            .upe-hero-summary::-webkit-details-marker { display: none; }
            .upe-hero-summary:hover { background: rgba(255, 255, 255, 0.05); }
            .upe-hero-grid {
                display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px;
                padding: 0 12px 12px;
            }
            @media (max-width: 1120px) { .upe-hero-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
            @media (max-width: 640px)  { .upe-hero-grid { grid-template-columns: 1fr; } }
            .upe-hero-card {
                background: rgba(15, 23, 42, 0.62); border: 1px solid rgba(148, 163, 184, 0.22);
                border-radius: 9px; padding: 9px 10px; display: flex; flex-direction: column; gap: 4px;
            }
            .upe-hero-k { font-size: 0.68rem; font-weight: 900; text-transform: uppercase; letter-spacing: 0.05em; color: #7dd3fc; }
            .upe-hero-v { font-size: 0.76rem; color: #e2e8f0; line-height: 1.42; }
            .upe-hero-chips { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 2px; }
            .upe-hero-chip {
                background: rgba(56, 189, 248, 0.16); border: 1px solid rgba(125, 211, 252, 0.35);
                color: #e0f2fe; padding: 2px 7px; border-radius: 999px; font-size: 0.69rem; font-weight: 700;
            }
        `;
        document.head.appendChild(st);
    }

    // ==================== 1. PLAYBOOK DOS 23 AI AGENTS ====================
    const AGENT_PLAYBOOKS = {
        'scrum-master-bot': {
            quando: 'Quando Dailies virarem relatório de status, surgirem bloqueios recorrentes ou o time precisar melhorar rituais Scrum.',
            onde: 'Na preparação de Dailies, Plannings, Reviews, Retros e 1:1s de facilitação da squad.',
            como: 'Descreva o sintoma real do time (ex: "Daily de 40 min") e peça um roteiro prático + perguntas poderosas.',
            porque: 'Transforma cerimônias burocráticas em inspeção e adaptação reais, destravando o fluxo de valor.',
            comOQue: ['Scrum Guide', 'Dinâmicas Facilitador', 'Sprint Tracker AI', 'Retrospective Facilitator']
        },
        'retro-facilitator': {
            quando: 'Antes de cada Retrospectiva, especialmente após sprints tensas, entregas críticas ou sinais de desengajamento.',
            onde: 'No Miro/FigJam, Teams/Zoom ou sala de Retrospectiva com toda a squad.',
            como: 'Informe o clima recente da sprint e o tempo disponível (45–60 min) para receber a dinâmica + ações SMART.',
            porque: 'Evita retrôs repetitivas ("o que foi bom/ruim") e converte desabafos em experimentos concretos.',
            comOQue: ['Dinâmicas Facilitador', 'Técnicas de Facilitação', 'Team Boost AI', 'Oráculo Practitioner']
        },
        'agile-coach-mentor': {
            quando: 'Em diagnósticos de maturidade, reestruturação de squads, transição de gestão tradicional ou conflito com liderança.',
            onde: 'Em reuniões estratégicas com gestores, C-Level, PMO e sessões de coaching organizacional.',
            como: 'Traga o contexto organizacional e peça um plano de 30-60-90 dias ou argumentos baseados em dados.',
            porque: 'Eleva a agilidade além do time local, atacando silos, micromanagement e governança sistêmica.',
            comOQue: ['Transf. Ágil & Digital', 'Liderança & PACC', 'Métricas C-Level', 'OKRs & Estratégia']
        },
        'flow-metrics-ai': {
            quando: 'Ao responder "quando fica pronto?", diagnosticar filas crescentes no board ou calibrar limites de WIP.',
            onde: 'No Azure DevOps Boards, Jira, Service Delivery Review e reuniões executivas de previsibilidade.',
            como: 'Informe seu Throughput semanal, WIP atual ou comportamento do CFD e peça leitura + previsão P85.',
            porque: 'Troca chutes de data única por previsibilidade estatística (Lei de Little + Monte Carlo).',
            comOQue: ['Atlas 56 Métricas', 'Guia Kanban', 'Kanban Game (Scrumban)', 'Especialista TFS']
        },
        'kanban-flow-architect': {
            quando: 'Ao desenhar um quadro novo, criar acordos DoR/DoD por coluna ou organizar classes de serviço (Expedite/Fixa).',
            onde: 'Na modelagem do board (Azure DevOps / Jira / Trello) e workshops STATIK com a squad.',
            como: 'Descreva as etapas reais do seu fluxo e tipos de demanda para receber colunas, políticas explícitas e WIP Limits.',
            porque: 'Torna gargalos invisíveis evidentes no quadro e impede que urgências destruam o fluxo normal.',
            comOQue: ['Guia Kanban', 'Tópicos Scrumban', 'Kanban Flow Simulator', 'Flow Metrics AI']
        },
        'po-copilot': {
            quando: 'Ao receber épicos gigantes para fatiar, preparar refinamentos ou escrever critérios de aceite sem ambiguidade.',
            onde: 'No Backlog do Azure DevOps/Jira, sessões de Refinamento e reuniões de 3 Amigos (PO + Dev + QA).',
            como: 'Cole o objetivo da feature e peça fatiamento vertical INVEST + cenários Given/When/Then.',
            porque: 'Reduz retrabalho em desenvolvimento e garante entregas menores que geram valor rápido.',
            comOQue: ['Product Owner', 'Story Builder BDD', 'Backlog Doctor AI', 'Jornada PM Skills']
        },
        'okr-strategy-specialist': {
            quando: 'Na abertura de ciclos trimestrais/anuais ou quando OKRs parecem "lista de tarefas" em vez de resultados.',
            onde: 'Em Quarter Plannings, alinhamentos de diretoria e check-ins quinzenais de estratégia.',
            como: 'Cole seus objetivos/metas atuais e peça refatoração para Outcomes mensuráveis + Leading Indicators.',
            porque: 'Conecta o backlog diário da squad diretamente aos resultados de negócio e à North Star Metric.',
            comOQue: ['OKRs & Estratégia', 'Métricas C-Level', 'Growth, PLG & Analytics', 'Project Vision AI']
        },
        'tech-lead-advisor': {
            quando: 'Ao planejar refatorações, reduzir dívida técnica, definir estratégia de branches/PRs ou elevar práticas XP.',
            onde: 'Em reuniões técnicas de arquitetura, Code Reviews, Tech Huddles e definição de pipeline CI/CD.',
            como: 'Compartilhe o gargalo técnico (ex: PRs gigantes, deploy manual, acoplamento) para obter plano incremental.',
            porque: 'Sustenta alta velocidade de entrega sem acumular dívida técnica que trava o produto em 6 meses.',
            comOQue: ['Fluxo Git (Local·Teste·Homol·Main)', 'Open Code Review', 'Time de Elite', 'Strix']
        },
        'qa-quality-champion': {
            quando: 'Para implantar Shift-Left, desenhar Pirâmide de Testes, revisar DoD ou reduzir bugs vazando para produção.',
            onde: 'Nos 3 Amigos, ambiente TESTE (Playwright/Cypress/Postman) e pipelines de CI no GitHub Actions.',
            como: 'Informe a taxa atual de bugs/retrabalho ou o fluxo crítico e peça estratégia BDD + DoD de qualidade.',
            porque: 'Transforma QA de "gargalo no fim da sprint" em guardião preventivo de qualidade de toda a squad.',
            comOQue: ['Fluxo Git (Ambiente TESTE)', 'Demos Playwright', 'Bug Slayer RCA', 'Atlas 56 Métricas']
        },
        'release-delivery-lead': {
            quando: 'Antes de grandes go-lives, coordenação multi-squad, gestão de riscos ROAM ou plano de rollback.',
            onde: 'Em Release Plannings, janelas de homologação (HOMOL → MAIN) e comitês de mudança.',
            como: 'Liste as dependências, datas críticas e escopo da release para montar checklist Go/No-Go e mitigação.',
            porque: 'Elimina "sextas-feiras de terror" com publicações previsíveis, seguras e rastreáveis.',
            comOQue: ['Gestão Híbrida & ROAM', 'Release Planner AI', 'Fluxo Git (HOMOL/MAIN)', 'Especialista TFS']
        },
        'cinematic-slides-director': {
            quando: 'Ao montar apresentações executivas, keynotes, workshops ou decks visuais de alto impacto.',
            onde: 'No preparo de Sprint Reviews executivas, Board Meetings, treinamentos e demos interativas.',
            como: 'Informe o público, a tese central e a quantidade de slides para receber roteiro visual e narrativa.',
            porque: 'Substitui slides lotados de texto por storytelling cinematográfico que convence stakeholders.',
            comOQue: ['Preparação de Slides 3D', 'Banana Slides', 'HyperFrames', 'Hub de Workshops']
        },
        'backlog-doctor-ai': {
            quando: 'Quando o backlog está inchado, histórias estão vagas, gigantes ou gerando dúvidas constantes no meio da sprint.',
            onde: 'Antes da Planning e nas sessões semanais de Backlog Refinement no Azure DevOps/Jira.',
            como: 'Cole 1 ou mais User Stories e peça diagnóstico INVEST (nota 0–10 + versão corrigida pronta).',
            porque: 'Evita que histórias mal definidas travem o WIP e gerem retrabalho no meio da sprint.',
            comOQue: ['Story Builder BDD', 'PO Copilot', 'Product Owner', 'Estimativas Ágeis']
        },
        'backlog-priorizer-wsjf-roi': {
            quando: 'Quando há mais demandas do que capacidade e todos os stakeholders dizem que "tudo é prioridade 1".',
            onde: 'Em reuniões de priorização de portfólio, Discovery semanal e negociação com área de negócio.',
            como: 'Envie a lista de iniciativas com valor/urgência/esforço estimados e peça matriz WSJF + RICE ranqueada.',
            porque: 'Substitui achismo e "quem grita mais alto" (HiPPO) por critério econômico transparente.',
            comOQue: ['Estimativas Ágeis', 'Atlas 56 Métricas (WSJF)', 'Jornada PM Skills', 'OKRs & Estratégia']
        },
        'story-builder-bdd': {
            quando: 'Ao transformar uma necessidade bruta do negócio em história pronta para Dev + QA começarem sem dúvidas.',
            onde: 'Nos 3 Amigos e diretamente na escrita dos cards do Azure Boards / Jira.',
            como: 'Descreva a regra de negócio e peça história Mike Cohn + cenários BDD (feliz, bordas e erro).',
            porque: 'Alinha PO, Dev e QA no mesmo contrato testável antes da primeira linha de código.',
            comOQue: ['PO Copilot', 'QA Quality Champion', 'Kiro (Spec-Driven)', 'Product Discovery']
        },
        'backlog-creator-pbb': {
            quando: 'No nascimento de um produto novo, módulo do zero ou quando só existe uma ideia abstrata.',
            onde: 'Em Lean Inceptions, workshops de Product Backlog Building (PBB) e kickoffs de projeto.',
            como: 'Informe personas, dores e objetivos para estruturar Problemas → Funcionalidades → PBIs fatiados.',
            porque: 'Cria um backlog coerente e orientado ao usuário em horas em vez de semanas de especificação pesada.',
            comOQue: ['Hub de Workshops', 'Project Vision AI', 'Product Discovery', 'Oráculo Practitioner']
        },
        'project-vision-ai': {
            quando: 'Antes de iniciar um novo projeto, produto ou épico estratégico que precisa de alinhamento executivo.',
            onde: 'No kickoff com patrocinadores, PMs, POs e liderança técnica.',
            como: 'Conte a oportunidade de mercado ou dor interna e peça Lean Inception Vision + Lean Canvas + Métricas.',
            porque: 'Garante que todos saibam o "porquê", o público e o que NÃO faz parte do escopo desde o dia 1.',
            comOQue: ['Product Discovery', 'OKRs & Estratégia', 'Backlog Creator PBB', 'Jornada PM Skills']
        },
        'sprint-planner-ai': {
            quando: 'Na preparação e condução da Sprint Planning para definir capacidade real e Sprint Goal clara.',
            onde: 'Na Sprint Planning (início de cada ciclo) olhando histórico de vazão, férias e dependências.',
            como: 'Informe tamanho do time, dias úteis, férias e cards priorizados para gerar proposta de meta e capacidade.',
            porque: 'Evita supercomprometimento (Carry-Over crônico) e garante foco em um único objetivo de negócio.',
            comOQue: ['Scrum', 'Estimativas Ágeis', 'Sprint Tracker AI', 'Flow Metrics AI']
        },
        'sprint-tracker-ai': {
            quando: 'No meio da sprint quando cards estão envelhecendo, o burndown travou ou surgiram imprevistos.',
            onde: 'Na Daily Scrum e check-ins de meio de sprint acompanhando o quadro e bloqueios.',
            como: 'Informe os cards parados, dias restantes e bloqueios atuais para receber plano de mitigação imediata.',
            porque: 'Permite corrigir a rota no Dia 4–5 em vez de descobrir o atraso apenas no último dia da sprint.',
            comOQue: ['Atlas 56 Métricas (Aging WIP)', 'Scrum Master Bot', 'Fluxo Git', 'Especialista TFS']
        },
        'sprint-review-master-pep': {
            quando: 'Antes da Sprint Review para preparar uma demo focada em valor entregue (não em leitura de Jira!).',
            onde: 'Na Sprint Review com clientes, PO, PM e stakeholders de negócio.',
            como: 'Liste o que foi concluído e o objetivo da sprint para montar o roteiro PEP (Propósito, Entrega, Próximos passos).',
            porque: 'Gera engajamento real dos stakeholders e coleta feedback acionável para o próximo ciclo.',
            comOQue: ['Scrum', 'PO Copilot', 'Cinematic Slides Director', 'Métricas C-Level']
        },
        'bug-slayer-rca': {
            quando: 'Quando um bug crítico estoura em QA/Produção ou defeitos semelhantes ficam voltando toda sprint.',
            onde: 'Em triagens de incidentes, Post-Mortems sem culpa e análises 5 Porquês / Ishikawa.',
            como: 'Descreva o sintoma, logs e impacto para estruturar severidade (P0–P3), causa raiz e ação definitiva.',
            porque: 'Para de só "colocar band-aid" e elimina a causa sistêmica que faz o bug voltar.',
            comOQue: ['Lean, PDCA & A3', 'QA Quality Champion', 'Fluxo Git (Bug QA / Hotfix)', 'Open Code Review']
        },
        'release-planner-ai': {
            quando: 'Ao planejar roadmap trimestral/semestral, organizar ondas de entrega (MVP → V1 → V2) e dependências.',
            onde: 'Em PI Planning, reuniões de Roadmap com diretoria e planejamento de lançamentos.',
            como: 'Informe os grandes marcos, capacidade da squad e restrições para estruturar ondas e riscos.',
            porque: 'Equilibra expectativas executivas com entregas incrementais reais de valor ao cliente.',
            comOQue: ['Release & Delivery Lead', 'Gestão Híbrida & ROAM', 'OKRs & Estratégia', 'Jornada PM Skills']
        },
        'team-radar-ai': {
            quando: 'A cada trimestre ou quando a squad sente queda de energia, atrito técnico ou estagnação de maturidade.',
            onde: 'Em workshops de Team Health Check (Spotify) e avaliações de maturidade ágil.',
            como: 'Compartilhe as notas ou percepções do time por dimensão para gerar diagnóstico e plano de evolução.',
            porque: 'Torna visível a saúde estrutural do time antes que vire burnout ou turnover.',
            comOQue: ['Atlas 56 Métricas (Health Check)', 'Team Boost AI', 'Liderança & PACC', 'Agile Coach Mentor']
        },
        'team-boost-ai': {
            quando: 'Quando há silêncio nas cerimônias, baixa segurança psicológica, conflitos velados ou queda de motivação.',
            onde: 'Em 1:1s, dinâmicas de integração, acordos de convivência e sessões de feedback.',
            como: 'Descreva o cenário comportamental do time e peça intervenções práticas para fortalecer confiança.',
            porque: 'Segurança psicológica é o fator nº 1 de equipes de alta performance (Projeto Aristóteles).',
            comOQue: ['Liderança & PACC', 'Técnicas de Facilitação', 'Dinâmicas Facilitador', 'Team Radar AI']
        }
    };

    // ==================== 2. PLAYBOOK DAS FERRAMENTAS, SKILLS & PLATAFORMAS IA ====================
    const TOOL_VIEW_PLAYBOOKS = {
        'open-code-review-view': {
            quando: 'Antes de abrir um Pull Request (auto-review do Dev 1), durante o Code Review do Dev 2 ou automaticamente no CI/CD.',
            onde: 'No terminal local (CLI ocr), IDE (Antigravity, Claude Code, Cursor, VS Code, IntelliJ) e GitHub Actions / GitLab CI.',
            como: 'Instale via npm (-g @alibaba-group/open-code-review), rode "ocr review --from teste" ou use o Modo Delegação sem API key extra.',
            porque: 'Encontra bugs reais com precisão de engenharia determinística gastando ~1/9 dos tokens de um agente genérico.',
            comOQue: ['Fluxo Git (PR & Code Review)', 'GitHub Actions', 'Strix (Pentesting)', 'Claude Code / Antigravity']
        },
        'strix-view': {
            quando: 'Antes de publicar módulos sensíveis (Auth, Pagamentos, APIs) em HOMOL/MAIN ou em auditorias periódicas de AppSec.',
            onde: 'No ambiente local/TESTE/HOMOL contra URLs de staging e no pipeline de segurança (CI/CD).',
            como: 'Aponte o agente Strix para o repositório/endpoint de homologação para mapear vulnerabilidades OWASP com PoCs.',
            porque: 'Automatiza pentesting contínuo (Shift-Left Security) descobrindo falhas críticas antes de atacantes reais.',
            comOQue: ['Security Audit Skill (Cloudflare)', 'Open Code Review', 'Demos GitHub & CI/CD', 'QA Quality Champion']
        },
        'security-audit-skill-view': {
            quando: 'Antes de lançar features críticas (Auth, Pagamentos, Multi-Tenant, Agentes IA, CI/CD) ou em auditorias trimestrais de código-fonte.',
            onde: 'No repositório local da squad usando Antigravity, Claude Code, Cursor ou Codex com suporte a sub-agentes paralelos + Node.js.',
            como: 'Instale com "npx skills add https://github.com/cloudflare/security-audit-skill --skill security-audit" e peça "security audit this codebase".',
            porque: 'Substitui checklists superficiais por auditoria adversarial em 6 fases (um agente caça, outro tenta refutar) com cobertura determinística e zero alucinação.',
            comOQue: ['Strix (AI Pentesting)', 'Open Code Review (Alibaba)', 'Fluxo Git (HOMOL/MAIN)', 'Tech Lead Advisor']
        },
        'context7-view': {
            quando: 'Sempre que for programar com bibliotecas que mudam rápido (Next.js, React, Supabase, Tailwind, FastAPI) para evitar APIs inventadas.',
            onde: 'Direto na IDE/Agente (Antigravity, Claude Code, Cursor, Kiro, VS Code) via MCP ou CLI ctx7.',
            como: 'Rode "npx ctx7 setup" uma vez e inclua "use context7" no prompt (ou fixe a versão exata da lib).',
            porque: 'Elimina alucinações de documentação antiga injetando docs oficiais da versão exata direto no contexto da IA.',
            comOQue: ['Claude Code', 'Kiro', 'Spec-Driven', '21st Agents SDK']
        },
        'graphify-view': {
            quando: 'Ao entrar em um repositório legado/grande desconhecido, mapear impactos de refatoração ou documentar arquitetura.',
            onde: 'No terminal do repositório local, integrando com agentes de IA e documentação viva.',
            como: 'Gere o grafo de conhecimento do codebase para visualizar módulos, dependências e pontos centrais de acoplamento.',
            porque: 'Reduz de dias para minutos o entendimento de sistemas complexos e evita quebrar dependências ocultas.',
            comOQue: ['OpenWiki', 'Open Code Review', 'Claude Code', 'Tech Lead Advisor']
        },
        'project-nomad-view': {
            quando: 'Quando precisar rodar IA 100% offline/privada (dados sensíveis, compliance rígido, viagens ou custo zero de API).',
            onde: 'Na máquina local ou servidor on-premise privado da empresa sem enviar dados para nuvem externa.',
            como: 'Suba o ecossistema NOMAD com modelos locais e base de conhecimento offline integrada.',
            porque: 'Garante privacidade absoluta de código e documentos corporativos com independência de internet e APIs pagas.',
            comOQue: ['Demos RAG & pgvector', 'Arquitetura de Agentes', 'OpenWiki', 'Claude Code']
        },
        'twentyfirst-sdk-view': {
            quando: 'Ao criar agentes de IA com interface rica, componentes modernos e execução encapsulada em SDK.',
            onde: 'Em projetos web/TypeScript e produtos SaaS que embarcam agentes interativos para o usuário final.',
            como: 'Instale o SDK da 21st, conecte suas tools e monte fluxos agênticos com UI pronta de alta qualidade.',
            porque: 'Acelera semanas de frontend + orquestração de agentes entregando UX polida desde o MVP.',
            comOQue: ['Interfaces Absurdas com IA', 'Context7', 'Arquitetura de Agentes', 'AIDLC']
        },
        'jev-view': {
            quando: 'Quando precisar que a IA tome decisões rápidas, tipadas e determinísticas (Sistema 1) em vez de respostas abertas lentas.',
            onde: 'Em backends, roteadores de atendimento, classificadores de tickets e automações de alta escala.',
            como: 'Defina schemas TypeSafe de decisão e conecte as regras de roteamento com fallback seguro.',
            porque: 'Reduz latência, custo de tokens e imprevisibilidade quando a IA precisa decidir e acionar ações reais.',
            comOQue: ['Arquitetura de Agentes', 'Demos RAG', 'Templates n8n', 'Discovery de IA']
        },
        'ruflo-view': {
            quando: 'Em projetos complexos que exigem múltiplos agentes especializados trabalhando em enxame (swarm) com memória compartilhada.',
            onde: 'No Claude Code / terminal de engenharia orquestrando tarefas paralelas em grandes codebases.',
            como: 'Configure o Ruflo (Claude-Flow V3), defina a topologia de agentes e delegue épicos fatiados em paralelo.',
            porque: 'Escala a capacidade de entrega coordenando arquitetura, código, testes e revisão simultaneamente.',
            comOQue: ['Claude Code', 'Superpowers', 'Spec-Driven', 'ECC AI Agents']
        },
        'spec-driven-view': {
            quando: 'Antes de codar qualquer feature média/grande com IA — para acabar com "vibe coding" caótico e retrabalho.',
            onde: 'Na pasta do projeto (.kiro/specs ou /specs) junto com PO, Dev e QA antes da branch.',
            como: 'Siga os 3 artefatos: requirements.md (O quê) → design.md (Como) → tasks.md (Plano executável) e só então implemente.',
            porque: 'Multiplica a precisão da IA e cria documentação viva alinhada aos critérios de aceite do card.',
            comOQue: ['Kiro', 'AIDLC', 'Story Builder BDD', 'Open Code Review']
        },
        'skills-view': {
            quando: 'Para reutilizar playbooks técnicos prontos (arquitetura, deploy, automação, agentes) sem reescrever prompts longos.',
            onde: 'Na pasta .agents/skills ou .claude/skills dos seus projetos no Antigravity, Claude Code ou Cursor.',
            como: 'Escolha a skill no catálogo, copie/instale o arquivo SKILL.md no projeto e invoque pelo objetivo.',
            porque: 'Padroniza o nível sênior de execução da squad inteira com instruções testadas e versionadas no Git.',
            comOQue: ['Agent Skills (Addy Osmani)', 'ECC Skills', 'Superpowers', 'PM Skills']
        },
        'pm-skills-view': {
            quando: 'Em todas as etapas de Produto: Discovery, PRD, Personas, OST, Priorização RICE/WSJF, Pricing, GTM e OKRs.',
            onde: 'Com PMs, POs e lideranças de produto durante planejamento, entrevistas e validações de hipóteses.',
            como: 'Selecione a skill da etapa (ex: pm-prd, pm-hypothesis, pm-okr), cole o contexto do produto e gere o artefato estruturado.',
            porque: 'Aplica frameworks de classe mundial (Teresa Torres, Marty Cagan, Lenny Rachitsky) em minutos com rigor.',
            comOQue: ['Product Discovery', 'OKRs & Estratégia', 'Growth, PLG & Analytics', 'PO Copilot']
        },
        'agent-skills-view': {
            quando: 'Quando quiser elevar a qualidade de engenharia dos agentes de código seguindo as práticas de Addy Osmani (Google).',
            onde: 'Em qualquer projeto web/frontend/fullstack usando Antigravity, Claude Code, Cursor ou Codex.',
            como: 'Adote os padrões de planejamento, contexto enxuto, verificação por testes e revisão guiada das skills.',
            porque: 'Evita alucinações, código inchado e regressões ao trabalhar com coding agents no dia a dia.',
            comOQue: ['Superpowers', 'Spec-Driven', 'Context7', 'Open Code Review']
        },
        'ecc-agents-view': {
            quando: 'Quando precisar acionar um especialista técnico dedicado (Arquiteto, Revisor, TDD, Segurança, Refactor, Build Fixer).',
            onde: 'Dentro do Claude Code / Antigravity como sub-agentes especializados por tarefa.',
            como: 'Copie a definição do agente para .claude/agents/ e invoque-o no momento exato do ciclo de desenvolvimento.',
            porque: 'Especialistas com prompt focado erram muito menos do que um único agente tentando fazer tudo ao mesmo tempo.',
            comOQue: ['ECC Skills', 'Claude Code', 'Superpowers', 'Ruflo']
        },
        'ecc-skills-view': {
            quando: 'Para padronizar TDD, padrões de código (React/Node/Python/Go), verificação contínua e rotinas de engenharia.',
            onde: 'No repositório da squad (.claude/skills ou .agents/skills) durante desenvolvimento e review.',
            como: 'Ative as skills correspondentes à stack do projeto para que o agente siga automaticamente os padrões do time.',
            porque: 'Garante consistência de código, segurança e testes entre todos os desenvolvedores da squad.',
            comOQue: ['ECC AI Agents', 'Open Code Review', 'Context7', 'Kiro']
        },
        'superpowers-view': {
            quando: 'Antes de começar features novas (brainstorming/planos), ao caçar bugs difíceis (systematic-debugging) ou aplicar TDD.',
            onde: 'Diretamente nas sessões de desenvolvimento com agentes (Antigravity / Claude Code).',
            como: 'Siga a disciplina: Brainstorming → Plano → TDD / Worktree → Code Review → Verification Before Completion.',
            porque: 'Impõe disciplina de engenharia rigorosa ao agente: zero "acho que funcionou" sem evidência de teste real.',
            comOQue: ['Spec-Driven', 'Claude Code', 'Open Code Review', 'ECC AI Agents']
        },
        'gsd-view': {
            quando: 'Para transformar ideias e projetos complexos em execução disciplinada por fases, marcos e entregas rápidas sem travar.',
            onde: 'No terminal com Claude Code em projetos solo ou squads enxutas orientadas a entrega rápida.',
            como: 'Use os comandos de fase do GSD (mapear → planejar → executar → verificar) mantendo o contexto sempre limpo.',
            porque: 'Evita degradação de contexto em sessões longas e mantém ritmo constante de entregas verificáveis.',
            comOQue: ['Claude Code', 'Spec-Driven', 'Superpowers', 'AIDLC']
        },
        'mcp-plugins-view': {
            quando: 'Quando o agente precisar ler/agir em ferramentas reais externas (Google Drive, Jira, GitHub, Banco de Dados, Slack, Netlify).',
            onde: 'Na configuração de MCPs e Hooks do Antigravity, Claude Code, Cursor ou Kiro.',
            como: 'Registre o servidor MCP ou Hook desejado e teste o acesso com permissões mínimas necessárias.',
            porque: 'Tira a IA da "caixinha de chat isolada" e conecta o agente diretamente ao ecossistema real da empresa.',
            comOQue: ['Central de MCPs (31 Conectores)', 'Context7', 'Kiro', 'Claude Code']
        },
        'mcps-hub-view': {
            quando: 'Quando quiser conectar seu agente (Claude Code, Antigravity, Cursor, Kiro) diretamente a código, docs, testes/browser, protótipo/Figma, imagens/vídeos/3D, specs/Jira/Azure, banco, billing ou cloud.',
            onde: 'No terminal (claude mcp add) ou no arquivo mcpServers JSON da sua IDE — ativando apenas os 3–5 MCPs da missão atual.',
            como: 'Use o Painel Visual & Buscador para filtrar por domínio (ou escolha um dos 6 Combos Prontos), copie o comando oficial, autentique via /mcp se remoto e dispare um dos 3 prompts prontos.',
            porque: 'Substitui copiar-e-colar manual por ação direta e contextual com 31 ferramentas oficiais (sem alucinar docs, layouts, schemas, mídia ou logs).',
            comOQue: ['Claude Code', 'Kiro', 'Fluxo Git (4 Máquinas)', 'Open Code Review']
        },
        'hf-ecosystem-view': {
            quando: 'Quando precisar escolher onde hospedar, descobrir, rotear ou rodar modelos de IA (Hugging Face vs ModelScope, OpenRouter, Together, Fireworks, Groq, Replicate, fal.ai, AWS/Azure/GCP ou Ollama local).',
            onde: 'Em decisões de arquitetura de IA, definição de custos de inferência, escolha de provedor open-weight e privacidade/LGPD.',
            como: 'Use o Mapa Comparativo na aba inicial, filtre pela camada desejada (Hub, API, Mídia ou Local) e siga a Árvore de Decisão Rápida.',
            porque: 'Evita pagar caro em endpoints errados ou ficar preso a um único fornecedor (vendor lock-in).',
            comOQue: ['Atlas Modelos IA (Pagos & Free)', 'Central de MCPs (31)', 'Arquitetura de Agentes']
        },
        'ai-models-atlas-view': {
            quando: 'Ao comparar modelos pagos (GPT-5, Claude 4.5/4.6, Gemini 2.5, Grok 4, Nova) vs gratuitos/open-weight (Llama 4, Qwen 3, DeepSeek, Gemma 3, Phi-4, OLMo 2) por data, bilhões/trilhões de tokens e preço.',
            onde: 'Em escolha de stack de IA, apresentações executivas, aulas sobre escala de LLMs e definição de modelo local vs API.',
            como: 'Explore o gráfico SVG de bilhões/trilhões de tokens, filtre por Pago/Free/Região, ordene por data ou tokens e clique em "📖 Guia" em qualquer linha.',
            porque: 'Separa números oficiais comprovados de marketing/boatos e facilita escolher o melhor modelo pelo menor custo real.',
            comOQue: ['Hugging Face & Concorrentes', 'OpenRouter', 'Ollama', 'Claude Code']
        },
        'openwiki-view': {
            quando: 'Para gerar e manter documentação técnica viva e navegável automaticamente a partir do código do repositório.',
            onde: 'No repositório da engenharia para onboarding de novos Devs e alinhamento arquitetural.',
            como: 'Execute o OpenWiki apontando para o codebase para construir a wiki interativa e atualize a cada release.',
            porque: 'Resolve o clássico problema de wikis abandonadas e reduz o tempo de ramp-up de novos desenvolvedores.',
            comOQue: ['Graphify', 'Spec-Driven', 'Kiro', 'Atlas 56 Métricas (Onboarding)']
        },
        'demos-cicd-view': {
            quando: 'Ao montar pipelines automatizados de CI/CD, bots de revisão em PRs e deploy contínuo sem intervenção manual.',
            onde: 'No GitHub Actions (.github/workflows) integrado ao Azure DevOps Boards e ambientes TESTE/HOMOL/MAIN.',
            como: 'Use os templates de workflow + explore a aba "Fluxo Squad" para alinhar toda a equipe no processo.',
            porque: 'Elimina deploys manuais arriscados e acelera o DORA Lead Time for Changes com alta segurança.',
            comOQue: ['Fluxo Git (Local·Teste·Homol·Main)', 'Open Code Review', 'Especialista TFS', 'Strix']
        },
        'demos-rag-view': {
            quando: 'Quando precisar que a IA responda sobre documentos internos, PDFs, políticas ou bases de conhecimento proprietárias.',
            onde: 'Em backends com Supabase + pgvector + embeddings (Voyage-3/OpenAI) e pipelines de ingestão.',
            como: 'Faça chunking inteligente dos documentos, gere embeddings, indexe no pgvector e faça busca híbrida.',
            porque: 'Permite respostas precisas com fontes citadas sobre dados privados sem precisar treinar um modelo do zero.',
            comOQue: ['Discovery de IA', 'Project NOMAD', 'Templates n8n', 'Arquitetura de Agentes']
        },
        'demos-scraping-view': {
            quando: 'Para automatizar testes E2E em navegador real, monitorar concorrentes ou extrair dados estruturados de portais web.',
            onde: 'Na máquina da QA (testes E2E contra TESTE/HOMOL) ou em rotinas agendadas de coleta.',
            como: 'Configure scripts Playwright com seletores resilientes e rode tanto localmente quanto no CI.',
            porque: 'Garante cobertura E2E confiável e automatiza horas de navegação repetitiva manual.',
            comOQue: ['QA Quality Champion', 'Fluxo Git (Ambiente TESTE)', 'Templates n8n', 'Demos CI/CD']
        },
        'flow-reels-view': {
            quando: 'Para transformar aulas longas, workshops ou apresentações em vídeos curtos (Reels/Shorts) narrados de alta retenção.',
            onde: 'Na produção de conteúdo educacional, divulgação interna da agilidade e comunicação de produto.',
            como: 'Forneça o vídeo/roteiro base, aplique o pipeline de corte + legenda dinâmica e exporte pronto para publicar.',
            porque: 'Multiplica o alcance do conhecimento produzido pela squad em formatos curtos de consumo rápido.',
            comOQue: ['HyperFrames', 'Preparação de Slides 3D', 'Banana Slides', 'Hub de Workshops']
        },
        'aidlc-view': {
            quando: 'Ao reestruturar o ciclo completo de desenvolvimento de software da empresa para a era AI-Native (da Inception à Operação).',
            onde: 'Com CTOs, Agile Coaches, Tech Leads e PMs redesenhando o fluxo de trabalho das squads.',
            como: 'Adote as 3 fases do AIDLC (Inception → Construction → Operations) com humanos no controle dos portões de decisão.',
            porque: 'Vai além de "usar copiloto no editor" e redesenha todo o SDLC para ganhos reais de velocidade e qualidade.',
            comOQue: ['Spec-Driven', 'Kiro', 'Arquitetura de Agentes', 'Discovery de IA']
        },
        'discovery-ia-view': {
            quando: 'Antes de sair construindo um agente ou automação de IA — para validar ROI, viabilidade e escopo real do problema.',
            onde: 'Em workshops de Discovery com áreas de negócio, operações e engenharia de IA.',
            como: 'Mapeie o processo atual, identifique gargalos de alto volume/regra clara e valide o caso de uso antes do código.',
            porque: 'Evita gastar meses construindo "chatbots bonitos" que ninguém usa ou que não pagam o custo de API.',
            comOQue: ['Product Discovery', 'AIDLC', 'Jev (IA que Decide)', 'Templates n8n']
        },
        'interfaces-ia-view': {
            quando: 'Ao desenhar interfaces web/dashboards modernas com padrão visual de produto premium assistido por IA.',
            onde: 'Na prototipação rápida, criação de portais internos, MVPs e produtos SaaS.',
            como: 'Use os sistemas de design, prompts visuais e padrões de componentes para sair do "visual genérico de IA".',
            porque: 'Eleva a percepção de valor do produto e acelera a validação com usuários e stakeholders.',
            comOQue: ['Construindo Sites com Claude Code', '21st Agents SDK', 'Context7', 'Product Discovery']
        },
        'construindo-sites-view': {
            quando: 'Ao construir ou entregar um site profissional do zero para cliente real, PME ou portfólio usando Claude Code (do briefing ao Go-Live).',
            onde: 'Na reunião de descoberta com o cliente (roteiro de 29 perguntas), no Claude Code local (CLAUDE.md + Astro/Tailwind) e no checklist pré-publicação.',
            como: 'Comece aplicando briefing-modelo.md → preencha CLAUDE-modelo.md → valide o site contra os 56 itens do checklist-de-lancamento.pdf → entregue com contrato-e-entrega.md.',
            porque: 'Substitui improviso por processo profissional replicável: zero lorem ipsum, mobile-first 390px, acessibilidade AA, LGPD e acessos sempre no nome do cliente.',
            comOQue: ['Claude Code', 'Interfaces Absurdas com IA', 'Context7', 'Open Code Review']
        },
        'hyperframes-view': {
            quando: 'Para gerar vídeo-aulas cinematográficas narradas em 30fps a partir de HTML/slides animados com voz neural.',
            onde: 'Na criação de treinamentos corporativos, onboarding de squads e pílulas de conhecimento no portal.',
            como: 'Estruture as cenas HTML + áudio narrado e renderize o MP4 final com transições e sincronia precisa.',
            porque: 'Permite atualizar vídeo-aulas profissionais por código sem precisar regravar câmera e microfone.',
            comOQue: ['Flow Reels 3.0', 'Slides 3D', 'Hub de Workshops', 'Cinematic Slides Director']
        },
        'slides-3d-view': {
            quando: 'Para criar apresentações interativas com cenas 3D no navegador (Three.js/GLB) que impressionam em keynotes.',
            onde: 'Em palestras, apresentações executivas, lançamentos de produto e workshops presenciais/remotos.',
            como: 'Prepare o roteiro de câmera/modelos GLB seguindo o guia e apresente direto no navegador em tela cheia.',
            porque: 'Prende 100% da atenção da audiência transformando temas técnicos em experiência visual memorável.',
            comOQue: ['Cinematic Slides Director', 'Interfaces Absurdas com IA', 'Banana Slides', 'HyperFrames']
        },
        'claude-trading-skills-view': {
            quando: 'Para estudar e aplicar skills analíticas de mercado, gestão de risco, screening e backtesting estruturado com IA.',
            onde: 'No Claude Code / Antigravity em análises quantitativas e estudos financeiros automatizados.',
            como: 'Carregue a skill da estratégia desejada e forneça os ativos/critérios para gerar análise disciplinada.',
            porque: 'Exemplo avançado de como encapsular raciocínio quantitativo complexo e guardrails dentro de Agent Skills.',
            comOQue: ['Agent Skills', 'Claude Code', 'MCP Plugins', 'ECC Skills']
        },
        'banana-slides-view': {
            quando: 'Quando precisar transformar textos, documentos ou ideias em apresentações visuais prontas rapidamente com IA.',
            onde: 'No preparo de reuniões executivas, propostas comerciais e materiais de treinamento.',
            como: 'Envie o tema ou markdown estruturado e gere os slides prontos para revisar e exportar.',
            porque: 'Economiza horas de diagramação manual mantendo coesão visual e clareza na mensagem.',
            comOQue: ['Cinematic Slides Director', 'Slides 3D', 'Hub de Workshops', 'PM Skills']
        },
        'nj-mmo-view': {
            quando: 'Para explorar arquitetura real-time multiplayer, gamificação e engenharia de eventos de baixa latência.',
            onde: 'Em laboratórios de arquitetura event-driven, WebSockets e estudos de gamificação.',
            como: 'Analise a arquitetura de servidor, sincronização de estado e mecânicas no catálogo do projeto.',
            porque: 'Serve de referência prática para sistemas em tempo real e design de experiências engajadoras.',
            comOQue: ['Arquitetura de Agentes', 'Kanban Game (Scrumban)', 'Tech Lead Advisor']
        },
        'kiro-doc-view': {
            quando: 'Ao adotar desenvolvimento guiado por especificação (Spec-Driven), Steering Rules e Hooks automáticos no ciclo da squad.',
            onde: 'Na IDE Kiro e integrado ao GitHub Actions + Azure DevOps Boards da squad.',
            como: 'Crie .kiro/specs/ (requirements, design, tasks) + .kiro/steering/ e automatize tags/checklists nos PRs.',
            porque: 'Elimina deriva entre requisito e código, garantindo governança, rastreabilidade e qualidade contínua.',
            comOQue: ['Spec-Driven', 'Fluxo Git (Local·Teste·Homol·Main)', 'Open Code Review', 'Especialista TFS']
        },
        'claude-code-view': {
            quando: 'Para engenharia assistida por agente direto no terminal com leitura profunda do repo, testes, Git e sub-agentes.',
            onde: 'No terminal do repositório local, integrado a MCPs, Hooks, Skills e CLAUDE.md.',
            como: 'Configure um CLAUDE.md enxuto, conecte Context7/MCPs e trabalhe em ciclos curtos com verificação de testes.',
            porque: 'Multiplica a produtividade de engenharia mantendo controle total sobre diffs, testes e arquitetura.',
            comOQue: ['Superpowers', 'Context7', 'Open Code Review', 'ECC AI Agents']
        },
        'arquitetura-ia-view': {
            quando: 'Ao projetar sistemas multi-agentes em produção (harness, memória, roteamento, evals, guardrails e custos).',
            onde: 'Em decisões de arquitetura com Tech Leads, engenheiros de IA e líderes de produto.',
            como: 'Escolha o padrão mais simples que resolve (Workflow → Router → ReAct → Swarm) e defina evals antes de escalar.',
            porque: 'Evita over-engineering caro e garante confiabilidade, observabilidade e custo previsível em produção.',
            comOQue: ['AIDLC', 'Jev (Sistema 1)', 'Demos RAG', 'Ruflo']
        }
    };

    function escapeHtml(str) {
        return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function resolveItemPlaybook(item, category, config) {
        const viewId = (config && config.containerId) || '';
        const base = TOOL_VIEW_PLAYBOOKS[viewId] || null;
        const title = (item && item.title) || (config && config.title) || 'este recurso';
        const cat = category || '';
        const trigger = (item && Array.isArray(item.triggers) && item.triggers[0]) || (config && config.commandPrefix && item && item.id ? `${config.commandPrefix} ${item.id}` : '');
        const desc = (item && item.description) || '';
        const tLow = (title + ' ' + cat + ' ' + desc).toLowerCase();

        // Respeita campos explícitos se o item já tiver
        const explicit = {
            quando: item && (item.quando || item.whenToUse),
            onde: item && (item.onde || item.whereToUse),
            como: item && (item.como || item.howToUse),
            porque: item && (item.porque || item.whyToUse),
            comOQue: item && (item.comOQue || item.combineWith)
        };

        // Contextualização inteligente por item específico (além do playbook da ferramenta pai)
        let quando = explicit.quando || (base ? base.quando : `Quando precisar aplicar ${title} para resolver uma demanda prática da squad.`);
        let onde = explicit.onde || (base ? base.onde : `No ambiente de trabalho da squad (${config && config.title ? config.title : 'Portal Agile Coach AI'}).`);
        let como = explicit.como || (trigger
            ? `Invoque via "${trigger}" (ou copie o arquivo/instrução abaixo) trazendo o contexto real do seu card ou projeto.`
            : (base ? base.como : `Abra a documentação abaixo, copie o template/prompt e adapte ao contexto real da sua squad.`));
        let porque = explicit.porque || (base ? base.porque : `Acelera a entrega com padrão validado, reduzindo retrabalho e erros evitáveis.`);
        let comOQue = explicit.comOQue || (base ? base.comOQue : ['Fluxo Git', 'Kiro Specs', 'AI Agents']);

        // Refinamentos finos para itens específicos dentro de ferramentas/skills
        if (!explicit.quando) {
            if (/delegate|delega/i.test(tLow)) {
                quando = 'Quando quiser rodar o fluxo sem cadastrar uma chave de API separada, aproveitando o modelo já autenticado no seu agente.';
            } else if (/ci\/cd|github actions|gitlab|pipeline/i.test(tLow)) {
                quando = 'Para automatizar checagens, reviews ou deploys a cada Pull Request aberto ou mergeado na squad.';
            } else if (/security|pentest|owasp|assurance/i.test(tLow)) {
                quando = 'Antes de liberar fluxos críticos (auth, pagamentos, dados sensíveis) para HOMOL e Produção.';
            } else if (/prd|discovery|persona|hypothesis|ost|journey|interview/i.test(tLow)) {
                quando = 'Durante o Product Discovery e antes de priorizar épicos/histórias no backlog da engenharia.';
            } else if (/okr|north star|pricing|gtm|roadmap|priorit|rice|wsjf/i.test(tLow)) {
                quando = 'No planejamento trimestral, alinhamento executivo e decisões de priorização de alto impacto.';
            } else if (/tdd|test|qa|bdd|debug|review|refactor/i.test(tLow)) {
                quando = 'Durante a implementação na máquina local e na validação do Pull Request antes do merge em TESTE.';
            } else if (/mcp|hook|plugin/i.test(tLow)) {
                quando = 'Quando precisar conectar o agente diretamente a ferramentas externas ou disparar regras automáticas por evento.';
            } else if (/install|quickstart|setup|config/i.test(tLow)) {
                quando = 'No primeiro setup da ferramenta na sua máquina ou ao fazer onboarding de um novo integrante da squad.';
            }
        }

        if (!explicit.como && trigger) {
            como = `Execute ou invoque com \`${trigger}\`, fornecendo o contexto/arquivos alvo e validando o resultado antes de avançar.`;
        }

        return { quando, onde, como, porque, comOQue: Array.isArray(comOQue) ? comOQue : [String(comOQue)] };
    }

    function renderLightPlaybook(pb, titleLabel) {
        injectStyles();
        const chips = (pb.comOQue || []).map(c => `<span class="upe-chip">🔗 ${escapeHtml(c)}</span>`).join('');
        return `
            <div class="upe-panel">
                <div class="upe-panel-head">
                    <div class="upe-panel-title">🧭 ${escapeHtml(titleLabel || 'Guia Prático de Uso — Quando · Onde · Como · Por que · Com o quê')}</div>
                </div>
                <div class="upe-grid">
                    <div class="upe-box">
                        <div class="upe-label c-quando">⏰ Quando usar</div>
                        <div class="upe-text">${escapeHtml(pb.quando)}</div>
                    </div>
                    <div class="upe-box">
                        <div class="upe-label c-onde">📍 Onde usar</div>
                        <div class="upe-text">${escapeHtml(pb.onde)}</div>
                    </div>
                    <div class="upe-box">
                        <div class="upe-label c-como">🛠️ Como usar</div>
                        <div class="upe-text">${escapeHtml(pb.como)}</div>
                    </div>
                    <div class="upe-box">
                        <div class="upe-label c-porque">💡 Por que usar</div>
                        <div class="upe-text">${escapeHtml(pb.porque)}</div>
                    </div>
                    <div class="upe-box full">
                        <div class="upe-label c-combo">🔗 Com o que usar (Combinações Recomendadas)</div>
                        <div class="upe-chips">${chips}</div>
                    </div>
                </div>
            </div>
        `;
    }

    function renderHeroPlaybook(viewId) {
        const pb = TOOL_VIEW_PLAYBOOKS[viewId];
        if (!pb) return '';
        injectStyles();
        const chips = (pb.comOQue || []).map(c => `<span class="upe-hero-chip">${escapeHtml(c)}</span>`).join('');
        return `
            <details class="upe-hero-details" open>
                <summary class="upe-hero-summary">
                    <span>🧭 Guia Prático Rápido: <strong>Quando</strong> · <strong>Onde</strong> · <strong>Como</strong> · <strong>Por que</strong> · <strong>Com o que usar</strong></span>
                    <span style="font-size:0.7rem;color:#94a3b8;">clique para recolher/expandir</span>
                </summary>
                <div class="upe-hero-grid">
                    <div class="upe-hero-card">
                        <div class="upe-hero-k">⏰ Quando usar</div>
                        <div class="upe-hero-v">${escapeHtml(pb.quando)}</div>
                    </div>
                    <div class="upe-hero-card">
                        <div class="upe-hero-k">📍 Onde usar</div>
                        <div class="upe-hero-v">${escapeHtml(pb.onde)}</div>
                    </div>
                    <div class="upe-hero-card">
                        <div class="upe-hero-k">🛠️ Como usar</div>
                        <div class="upe-hero-v">${escapeHtml(pb.como)}</div>
                    </div>
                    <div class="upe-hero-card">
                        <div class="upe-hero-k">💡 Por que usar</div>
                        <div class="upe-hero-v">${escapeHtml(pb.porque)}</div>
                    </div>
                    <div class="upe-hero-card">
                        <div class="upe-hero-k">🔗 Com o que usar</div>
                        <div class="upe-hero-chips">${chips}</div>
                    </div>
                </div>
            </details>
        `;
    }

    window.USAGE_PLAYBOOK_AGENTS = AGENT_PLAYBOOKS;
    window.USAGE_PLAYBOOK_TOOLS = TOOL_VIEW_PLAYBOOKS;

    window.renderAgentUsagePlaybook = function (agent) {
        if (!agent) return '';
        const base = AGENT_PLAYBOOKS[agent.id] || {};
        const pb = {
            quando: agent.whenToUse || base.quando || `Quando precisar de apoio especializado em ${agent.title}.`,
            onde: agent.whereToUse || base.onde || 'No chat do Portal Agile Coach AI, cerimônias da squad ou preparação de entregas.',
            como: agent.howToUse || base.como || 'Clique em uma das perguntas sugeridas abaixo ou descreva o cenário real do seu time no chat.',
            porque: agent.whyToUse || base.porque || 'Entrega direcionamento sênior imediato, reduzindo tentativa e erro no dia a dia da squad.',
            comOQue: agent.combineWith || base.comOQue || ['Scrum & Kanban', 'Métricas C-Level', 'Fluxo Git']
        };
        return renderLightPlaybook(pb, `Guia Prático do Agente — ${agent.title}`);
    };

    window.renderToolHeroPlaybook = function (containerId) {
        return renderHeroPlaybook(containerId);
    };

    window.renderToolItemPlaybook = function (item, category, config) {
        const pb = resolveItemPlaybook(item, category, config);
        return renderLightPlaybook(pb, 'Guia Prático: Quando · Onde · Como · Por que · Com o quê');
    };
})();
