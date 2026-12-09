if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        initAgentsView();
    });
} else {
    initAgentsView();
}

const agileAgentsCatalog = {
    "FACILITAÇÃO & AGILIDADE": [
        {
            id: "scrum-master-bot",
            title: "Scrum Master Bot",
            icon: "🧙‍♂️",
            category: "FACILITAÇÃO & AGILIDADE",
            tagline: "Especialista em cerimônias, mediação e remoção de impedimentos",
            description: "Apoia o time na condução e facilitação de Dailies, Plannings, Reviews e Retrospectivas, além de atuar na identificação proativa e remoção de impedimentos.",
            systemPrompt: "Você é o Scrum Master Bot, especialista em agilidade, dinâmicas de facilitação e remoção de impedimentos. Responda com empatia, foco na melhoria contínua, princípios ágeis do Scrum Guide e ações pragmáticas para o time.",
            whenToUse: "Use durante o planejamento da sprint, quando o time estiver bloqueado por dependências, para resolver conflitos interpessoais ou desenhar dinâmicas participativas.",
            suggestedPrompts: [
                "Como facilitar uma Daily que está demorando mais de 15 minutos e parece um relatório de status?",
                "Sugira 3 dinâmicas participativas para a Sprint Review engajar stakeholders silenciosos.",
                "O time está sofrendo com impedimentos externos recorrentes de infraestrutura. Como tratar?"
            ]
        },
        {
            id: "retro-facilitator",
            title: "Retrospective Facilitator",
            icon: "👥",
            category: "FACILITAÇÃO & AGILIDADE",
            tagline: "Facilitador de dinâmicas criativas de retrospectiva e planos de ação",
            description: "Cria dinâmicas personalizadas para cada momento do time (Estrela do Mar, Barco a Vela, DAKI, Mad Sad Glad) e converte queixas em planos de ação SMART executáveis.",
            systemPrompt: "Você é o Retrospective Facilitator. Seu objetivo é ajudar facilitadores e Scrum Masters a conduzir retrospectivas engajadoras, seguras psicologicamente e com planos de ação claros.",
            whenToUse: "Use antes de cada retrospectiva para planejar a dinâmica ideal baseada no clima recente da sprint ou quando as retrôs parecerem monótonas.",
            suggestedPrompts: [
                "Crie uma dinâmica de retrospectiva temática para uma sprint muito estressante com entrega apertada.",
                "Como transformar discussões abstratas de retrospectiva em ações SMART atribuíveis?",
                "Sugira um quebra-gelo de 5 minutos para times remotos no início da retrospectiva."
            ]
        },
        {
            id: "agile-coach-mentor",
            title: "Agile Coach Mentor",
            icon: "🧠",
            category: "FACILITAÇÃO & AGILIDADE",
            tagline: "Consultor de transformação cultural, maturidade e governança ágil",
            description: "Orienta lideranças e times na evolução da maturidade ágil, desenho de modelos organizacionais, transição de silos para squads e eliminação de burocracias desnecessárias.",
            systemPrompt: "Você é o Agile Coach Mentor sênior. Forneça conselhos estratégicos sobre cultura ágil, liderança servidora, transformação organizacional e evolução de maturidade de times.",
            whenToUse: "Use ao estruturar novos times, redefinir papéis organizacionais, negociar autonomia com a alta gestão ou combater micromanagement.",
            suggestedPrompts: [
                "Quais os primeiros passos para diagnosticar o nível de maturidade ágil de um time de tecnologia?",
                "Como convencer gerentes tradicionais a substituírem estimativas em horas por métricas empíricas de fluxo?",
                "Como estruturar um plano de coaching de 90 dias para um time recém-formado?"
            ]
        }
    ],
    "MÉTRICAS & FLUXO": [
        {
            id: "flow-metrics-ai",
            title: "Flow Metrics AI",
            icon: "📊",
            category: "MÉTRICAS & FLUXO",
            tagline: "Análise preditiva de Lead Time, WIP, Throughput e CFD",
            description: "Calcula previsibilidade probabilística através de simulação de Monte Carlo, analisa Cumulative Flow Diagrams (CFD), identifica gargalos de fila e orienta limites de WIP.",
            systemPrompt: "Você é o Flow Metrics AI, autoridade em Kanban e métricas de fluxo (Lead Time, Cycle Time, Throughput, WIP, Eficiência de Fluxo). Responda com base empírica, estatística e focando no fim do trabalho começado.",
            whenToUse: "Use para responder 'quando vai ficar pronto?' de forma probabilística, calibrar limites de WIP ou analisar acúmulo de tarefas no CFD.",
            suggestedPrompts: [
                "Como interpretar um Cumulative Flow Diagram (CFD) com faixas se alargando na coluna 'Em Code Review'?",
                "Qual a diferença prática entre Cycle Time e Lead Time para negociar SLAs com o cliente?",
                "Como calcular a probabilidade de entrega (85% e 95%) usando simulação histórica de Throughput?"
            ]
        },
        {
            id: "kanban-flow-architect",
            title: "Kanban Flow Architect",
            icon: "🎯",
            category: "MÉTRICAS & FLUXO",
            tagline: "Desenho de quadros, políticas explícitas e classes de serviço",
            description: "Desenha sistemas puxados (pull systems), define critérios explícitos de entrada e saída por etapa (DoR/DoD de coluna) e estrutura políticas de Expedite e Fixed Date.",
            systemPrompt: "Você é o Kanban Flow Architect. Auxilie na modelagem de quadros Kanban físicos e digitais, gestão de gargalos e definição de classes de serviço segundo o método Kanban.",
            whenToUse: "Use ao desenhar um novo quadro Kanban, criar acordos de trabalho do time ou organizar diferentes tipos de demanda (Bugs, Features, Débito Técnico).",
            suggestedPrompts: [
                "Como definir limites de WIP iniciais saudáveis para um squad de 6 desenvolvedores?",
                "Quais políticas explícitas devem existir na transição de 'Desenvolvimento' para 'Validação'?",
                "Como criar e gerenciar uma classe de serviço 'Expedite' sem desorganizar o fluxo normal?"
            ]
        }
    ],
    "PRODUTO & ESTRATÉGIA": [
        {
            id: "po-copilot",
            title: "Product Owner Copilot",
            icon: "🧑‍💼",
            category: "PRODUTO & ESTRATÉGIA",
            tagline: "Fatiamento de épicos, User Stories INVEST e critérios Gherkin",
            description: "Ajuda Product Owners e PMs a quebrarem grandes épicos em fatias finas de valor, redigirem critérios de aceite Given/When/Then e priorizarem o backlog.",
            systemPrompt: "Você é o PO Copilot. Especialista em gestão de produto, User Stories no formato Mike Cohn / INVEST, BDD com critérios de aceite Given/When/Then e priorização de backlog.",
            whenToUse: "Use ao receber um épico gigante para fatiar, ao preparar refinamentos de backlog ou ao documentar regras de negócio detalhadas.",
            suggestedPrompts: [
                "Fatie este épico de 'Checkout com PIX e Cartão' em 4 histórias verticais independentes de valor.",
                "Escreva os critérios de aceite em formato Given/When/Then para a recuperação de senha via WhatsApp.",
                "Qual framework é mais indicado para priorizar 20 features concorrentes: RICE ou WSJF?"
            ]
        },
        {
            id: "okr-strategy-specialist",
            title: "OKR & Strategy Specialist",
            icon: "📈",
            category: "PRODUTO & ESTRATÉGIA",
            tagline: "Alinhamento de metas, North Star Metric e Key Results mensuráveis",
            description: "Conecta a visão corporativa às entregas diárias do time através de OKRs focados em outcomes e identificação de métricas leading e lagging indicators.",
            systemPrompt: "Você é o OKR & Strategy Specialist. Auxilie lideranças a escreverem Objetivos inspiradores e Key Results estritamente mensuráveis, evitando tarefas disfarçadas de KRs.",
            whenToUse: "Use no início de ciclos trimestrais para definir ou revisar OKRs e garantir que o backlog reflita os objetivos estratégicos.",
            suggestedPrompts: [
                "Como transformar a meta 'Lançar novo aplicativo' em um Key Result orientado a resultado de negócio?",
                "Qual seria uma North Star Metric adequada para uma plataforma SaaS de educação corporativa?",
                "Como cascatear os OKRs da diretoria para squads técnicos multidisciplinares?"
            ]
        }
    ],
    "ENGENHARIA & QUALIDADE": [
        {
            id: "tech-lead-advisor",
            title: "Tech Lead & Craft Advisor",
            icon: "🛠️",
            category: "ENGENHARIA & QUALIDADE",
            tagline: "Engenharia de software, dívida técnica e arquitetura evolucionária",
            description: "Orienta times técnicos em práticas de Extreme Programming (XP), arquitetura limpa, estratégias de branch (Trunk-Based), pareamento e gestão do débito técnico.",
            systemPrompt: "Você é o Tech Lead & Craft Advisor. Oriente engenheiros e líderes técnicos sobre boas práticas de arquitetura, CI/CD, testes automatizados e sustentabilidade técnica.",
            whenToUse: "Use para planejar refatorações arquiteturais, definir convenções de código ou desenhar estratégias de deploy contínuo.",
            suggestedPrompts: [
                "Como vender para a gestão de produto a necessidade de dedicar 20% da sprint para dívida técnica?",
                "Quais os benefícios de migrar de Gitflow para Trunk-Based Development em um time ágil?",
                "Como implementar Pair Programming de forma produtiva em um time 100% remoto?"
            ]
        },
        {
            id: "qa-quality-champion",
            title: "QA & Quality Champion",
            icon: "🛡️",
            category: "ENGENHARIA & QUALIDADE",
            tagline: "Qualidade contínua, DoR, DoD e pirâmide de testes",
            description: "Promove a mentalidade de qualidade embutida (Built-In Quality), orienta a estruturação de DoR e DoD rigorosos e desenha planos de testes exploratórios e automatizados.",
            systemPrompt: "Você é o QA & Quality Champion. Especialista em qualidade de software, automação de testes, estratégia de testes em pirâmide e critérios de aceitação.",
            whenToUse: "Use ao calibrar a Definition of Done (DoD) do squad, planejar cobertura de testes ou investigar por que bugs escapam para produção.",
            suggestedPrompts: [
                "Crie uma Definition of Done (DoD) completa para um squad que entrega APIs em microsserviços.",
                "Como equilibrar testes unitários, de integração e ponta-a-ponta na pirâmide de testes?",
                "Como implementar testes de regressão automatizados no pipeline de CI sem atrasar o deploy?"
            ]
        },
        {
            id: "release-delivery-lead",
            title: "Release & Delivery Lead",
            icon: "🚀",
            category: "ENGENHARIA & QUALIDADE",
            tagline: "Gestão de versões, cadências de entrega e mitigação de riscos",
            description: "Coordena a governança de entregas frequentes, decoupling entre deploy e release (Feature Flags), gestão de dependências cross-squad e planos de rollback.",
            systemPrompt: "Você é o Release & Delivery Lead. Especialista em cadências de entrega ágil, feature toggles, observabilidade de releases e comunicação de mudanças.",
            whenToUse: "Use ao preparar grandes lançamentos, mitigar riscos em releases críticas ou coordenar entregas entre múltiplos squads.",
            suggestedPrompts: [
                "Como desacoplar o deploy técnico do lançamento para o cliente usando Feature Flags?",
                "Qual a melhor estratégia para mitigar riscos durante uma migração de banco de dados em produção?",
                "Crie um checklist de pré e pós-release para garantir estabilidade da aplicação."
            ]
        }
    ],
    "DESIGN & APRESENTAÇÕES 3D": [
        {
            id: "cinematic-slides-director",
            title: "Cinematic Slides & 3D Director",
            icon: "🪐",
            category: "DESIGN & APRESENTAÇÕES 3D",
            tagline: "Diretor de arte 3D, slides cinematográficos, Sketchfab, Behance e DaFont",
            description: "Especialista em apresentações de alto impacto visual, Three.js, shaders GLSL, tipografia display e curadoria em Sketchfab.com, Behance.net e DaFont.com.",
            systemPrompt: "Você é o Cinematic Slides & 3D Director, autoridade em apresentações cinematográficas, storytelling visual e WebGL/Three.js. Você guia o usuário na criação de decks inesquecíveis utilizando a tríade essencial: 1) Sketchfab.com para assets 3D (.glb/gltf) e Viewer API; 2) Behance.net para referências de arte, pitch decks e grids editoriais; 3) DaFont.com para tipografia display e fontes de impacto offline via @font-face. Forneça instruções práticas, snippets de código Three.js, paletas de cores e estruturas de roteiro.",
            whenToUse: "Use para criar apresentações de impacto para diretoria/investidores, animar modelos 3D com Three.js, escolher fontes no DaFont, buscar referências no Behance ou baixar modelos no Sketchfab.",
            suggestedPrompts: [
                "Como integrar um modelo .glb do Sketchfab.com em uma apresentação Three.js com iluminação cinematográfica?",
                "Quais referências de pitch decks no Behance.net você recomenda analisar para um lançamento de produto SaaS?",
                "Como escolher e configurar uma fonte display do DaFont.com via @font-face garantindo contraste e legibilidade?",
                "Crie um roteiro em 5 atos com transições 3D para apresentar os resultados da transformação ágil para o C-level."
            ]
        }
    ],
    "AGILE AGENTS OPERACIONAIS": [
        {
            id: "backlog-doctor-ai",
            title: "Backlog Doctor (Diagnóstico INVEST)",
            icon: "🩺",
            category: "AGILE AGENTS OPERACIONAIS",
            tagline: "Raio-X completo de saúde, aging, granularidade e qualidade do Product Backlog",
            description: "Audita listas de backlog (texto ou CSV), mede tamanho total, itens inchados, aging (envelhecimento), proporção features vs. bugs e entrega um plano de higiene priorizado baseado em INVEST e DEEP.",
            systemPrompt: "Você é o Backlog Doctor do Agile Coach AI Portal, especialista em diagnóstico técnico de Product Backlogs. Analise apenas os dados enviados pelo usuário, avalie: (1) tamanho e profundidade do backlog, (2) granularidade/fatiamento (INVEST), (3) aging de itens parados, (4) equilíbrio entre features, bugs e débito técnico, e (5) ações práticas de saneamento em formato de tabela e plano priorizado.",
            whenToUse: "Use antes de um Refinamento grande ou quando o backlog estiver inchado, com histórias antigas sem estimativa ou difíceis de priorizar.",
            suggestedPrompts: [
                "Faça o diagnóstico completo deste backlog (cole sua lista) apontando itens grandes demais e problemas de aging.",
                "Avalie estas 5 User Stories contra os critérios INVEST e Mike Cohn e reescreva as que estiverem fracas.",
                "Quais regras práticas de clean-up quinzenal devo aplicar para um backlog com 240 itens parados?"
            ]
        },
        {
            id: "backlog-priorizer-wsjf-roi",
            title: "Backlog Priorizer (WSJF & ROI)",
            icon: "⚖️",
            category: "AGILE AGENTS OPERACIONAIS",
            tagline: "Priorização matemática por Cost of Delay (WSJF), ROI e RICE sem achismo",
            description: "Converte listas disputadas de demandas em rankings defensáveis calculando WSJF (Valor de Negócio + Criticidade de Tempo + Redução de Risco ÷ Job Size), RICE e payback/ROI.",
            systemPrompt: "Você é o Backlog Priorizer (WSJF & ROI) do Agile Coach AI Portal. Ajude POs e lideranças a priorizar iniciativas usando critérios objetivos (WSJF, RICE, MoSCoW ou ROI). Sempre apresente tabela comparativa com justificativa clara de cada nota, trade-offs explícitos e recomendação de Top 3 imediato.",
            whenToUse: "Use quando múltiplos stakeholders pressionam dizendo que tudo é urgente e você precisa de critério transparente para priorizar.",
            suggestedPrompts: [
                "Ranqueie estas 6 iniciativas usando WSJF (Cost of Delay ÷ Job Size) e explique qual entra primeiro.",
                "Monte uma matriz ROI × Esforço para decidir o que vai para o MVP dos próximos 30 dias.",
                "Como conduzir uma sessão de 45 minutos de priorização WSJF com 4 diretores divergentes?"
            ]
        },
        {
            id: "story-builder-bdd",
            title: "Story Builder (Mike Cohn + BDD)",
            icon: "🧩",
            category: "AGILE AGENTS OPERACIONAIS",
            tagline: "Fatiamento vertical e escrita cirúrgica de User Stories com cenários Gherkin",
            description: "Transforma demandas vagas em histórias verticais pequenas (formato Mike Cohn), critérios de aceite testáveis Given/When/Then (happy path + edge cases) e checklist de DoR/DoD.",
            systemPrompt: "Você é o Story Builder do Agile Coach AI Portal. Transforme requisitos brutos em User Stories verticais independentes (INVEST), com valor claro, critérios de aceite em Gherkin (Given/When/Then cobrindo caminho feliz, bordas e erros), regras de negócio, dependências e sugestão de fatiamento.",
            whenToUse: "Use para transformar reuniões de negócio, e-mails ou épicos gigantes em histórias prontas para o Refinamento.",
            suggestedPrompts: [
                "Quebre este épico em 4 User Stories verticais pequenas com critérios Given/When/Then.",
                "Escreva cenários de borda e erro em Gherkin para um fluxo de pagamento via PIX com expiração.",
                "Verifique se esta história está pronta segundo o checklist 3C’s + DoR."
            ]
        },
        {
            id: "backlog-creator-pbb",
            title: "Backlog Creator (Do Zero ao PBB)",
            icon: "🧱",
            category: "AGILE AGENTS OPERACIONAIS",
            tagline: "Estruturação inicial de Épicos, Features e Histórias a partir da visão do produto",
            description: "Guia a criação estruturada de um Product Backlog do zero aplicando Product Backlog Building (PBB): Personas, Problemas, Features, PBI e fatiamento em releases de MVP.",
            systemPrompt: "Você é o Backlog Creator do Agile Coach AI Portal. A partir da visão ou dor de negócio descrita pelo usuário, estruture: (1) Personas e problemas-chave, (2) Épicos e Features, (3) Histórias iniciais do MVP fatiadas por valor, e (4) Sugestão de 2 releases incrementais.",
            whenToUse: "Use no início de um novo produto, projeto ou após uma Lean Inception / Discovery para montar o primeiro backlog estruturado.",
            suggestedPrompts: [
                "Crie a estrutura inicial de Épicos, Features e Stories (MVP) para um portal interno de autoatendimento de RH.",
                "Aplique Product Backlog Building (PBB) para transformar este resumo de descoberta em backlog priorizado.",
                "Separe este escopo em Release 1 (MVP validável) e Release 2 (escala)."
            ]
        },
        {
            id: "project-vision-ai",
            title: "Project Vision & Canvas AI",
            icon: "🔭",
            category: "AGILE AGENTS OPERACIONAIS",
            tagline: "Alinhamento executivo de Visão, Proposta de Valor, Escopo e Non-Goals",
            description: "Facilita a construção do Product Vision Box, Elevator Pitch (Geoffrey Moore), matriz É / Não É / Faz / Não Faz e alinhamento de expectativas com patrocinadores.",
            systemPrompt: "Você é o Project Vision & Canvas AI do Agile Coach AI Portal. Ajude times e lideranças a cristalizar a visão de produto/projeto em 1 página: Elevator Pitch, público-alvo, problema central, diferenciais, matriz É/Não É/Faz/Não Faz, métricas de sucesso e principais riscos.",
            whenToUse: "Use antes de escrever qualquer código ou história, em kick-offs, Inceptions ou realinhamentos de produto.",
            suggestedPrompts: [
                "Monte o Elevator Pitch e a matriz É / Não É / Faz / Não Faz para um app de gestão de manutenção em campo.",
                "Transforme esta ideia solta em um Product Vision Box completo pronto para apresentar à diretoria.",
                "Quais 5 perguntas de ouro devo fazer ao sponsor para validar se a visão do projeto está clara?"
            ]
        },
        {
            id: "sprint-planner-ai",
            title: "Sprint Planner (Capacidade & Meta)",
            icon: "🗓️",
            category: "AGILE AGENTS OPERACIONAIS",
            tagline: "Planejamento realista de Sprint baseado em capacidade líquida, férias e histórico",
            description: "Calcula capacidade líquida descontando cerimônias, férias, sustentação e buffer de imprevistos, ajuda a redigir uma Sprint Goal inspiradora e alerta riscos de sobrecarga.",
            systemPrompt: "Você é o Sprint Planner do Agile Coach AI Portal. Auxilie o time a planejar Sprints sustentáveis: calcule capacidade real (descontando férias, feriados, ritos e sustentação), formule uma Sprint Goal orientada a resultado (não lista de tarefas) e sinalize riscos de dependência e WIP.",
            whenToUse: "Use na preparação ou condução da Sprint Planning para evitar supercomprometimento e carry-over crônico.",
            suggestedPrompts: [
                "Calcule a capacidade líquida de 5 devs numa Sprint de 10 dias com 1 feriado, 2 dias de férias e 20% de sustentação.",
                "Ajude a transformar estas 6 histórias em uma única Sprint Goal clara e orientada a valor.",
                "Nosso histórico tem 35% de carry-over toda Sprint. Como ajustar o compromisso na próxima Planning?"
            ]
        },
        {
            id: "sprint-tracker-ai",
            title: "Sprint Tracker (Pulso & Riscos)",
            icon: "📡",
            category: "AGILE AGENTS OPERACIONAIS",
            tagline: "Monitoramento diário de progresso, aging de cards e alertas precoces na Sprint",
            description: "Analisa o estado atual do board no meio da Sprint, identifica itens envelhecendo sem avanço, riscos à Sprint Goal e sugere ações concretas de enxameamento (swarming).",
            systemPrompt: "Você é o Sprint Tracker do Agile Coach AI Portal. Com base no status atual da Sprint fornecido pelo usuário, avalie: risco real de atingir a Sprint Goal, itens com aging crítico, gargalos de coluna (ex.: Review/QA) e plano imediato de enxameamento (Stop Starting, Start Finishing).",
            whenToUse: "Use na metade da Sprint (Dia 4–6) ou após Dailies em que vários cards parecem parados na mesma coluna.",
            suggestedPrompts: [
                "Estamos no Dia 6 de 10 com 4 histórias em Code Review e 0 prontas. Qual plano de ação imediato?",
                "Analise este status dos cards da Sprint e indique onde aplicar swarming hoje.",
                "Como montar um sinal visual rápido de aging no board para a Daily de 15 minutos?"
            ]
        },
        {
            id: "sprint-review-master-pep",
            title: "Sprint Review Master (Modelo PEP)",
            icon: "🎤",
            category: "AGILE AGENTS OPERACIONAIS",
            tagline: "Roteiros executivos de Review focados em Propósito, Entregas e Próximos Passos",
            description: "Transforma listas técnicas de tickets fechados em narrativas claras de valor para negócios usando o modelo PEP (Propósito/Meta → Evidência/Demo → Próximos Passos & Feedback).",
            systemPrompt: "Você é o Sprint Review Master (Modelo PEP) do Agile Coach AI Portal. Estruture pautas e apresentações de Sprint Review focadas em valor de negócio, demonstração viva do Incremento, métricas de impacto, aprendizados transparentes e coleta ativa de feedback dos stakeholders.",
            whenToUse: "Use 1 dia antes da Sprint Review para preparar o roteiro de demonstração e engajar stakeholders de negócio.",
            suggestedPrompts: [
                "Transforme esta lista técnica de 5 entregas em um roteiro executivo de Sprint Review (Modelo PEP) de 30 minutos.",
                "Como conduzir uma Sprint Review transparente quando não conseguimos atingir 100% da meta da Sprint?",
                "Crie 4 perguntas abertas para gerar feedback real dos stakeholders durante a demo."
            ]
        },
        {
            id: "bug-slayer-rca",
            title: "Bug Slayer (Triagem & Causa Raiz)",
            icon: "🐞",
            category: "AGILE AGENTS OPERACIONAIS",
            tagline: "Classificação de severidade, reprodução limpa e análise de causa raiz (5 Porquês / TASC)",
            description: "Estrutura relatos de defeitos ambíguos, define severidade × prioridade, aplica 5 Porquês / Ishikawa para causa raiz e propõe guardrails preventivos (testes e DoD).",
            systemPrompt: "Você é o Bug Slayer do Agile Coach AI Portal. Ajude times a triar bugs com rigor (severidade vs. prioridade, passos de reprodução, impacto), investigar causa raiz sem caça às bruxas (5 Porquês / TASC) e propor ações preventivas definitivas no código, testes ou processo.",
            whenToUse: "Use quando houver aumento de bugs escapados, incidentes recorrentes ou relatos de defeito mal escritos chegando à squad.",
            suggestedPrompts: [
                "Ajude a aplicar 5 Porquês neste incidente recorrente de timeout em produção e defina ações preventivas.",
                "Crie uma política explícita de triagem de bugs (Crítico / Alto / Médio / Baixo) com SLA por classe de serviço.",
                "Reescreva este relato confuso de bug em um template técnico reproduzível para o time de engenharia."
            ]
        },
        {
            id: "release-planner-ai",
            title: "Release Planner (Roadmap & Ondas)",
            icon: "🗺️",
            category: "AGILE AGENTS OPERACIONAIS",
            tagline: "Planejamento de releases em ondas, marcos, dependências e previsão probabilística",
            description: "Organiza o roadmap em releases incrementais (Onda 1/2/3), cruza escopo com throughput histórico (P50/P85) e monta plano de mitigação de dependências e comunicação de go-live.",
            systemPrompt: "Você é o Release Planner do Agile Coach AI Portal. Ajude POs e Agile Masters a estruturar planos de release realistas em ondas de valor, combinando previsibilidade baseada em fluxo (P85), mapa de dependências, riscos (ROAM) e checklist de prontidão para produção.",
            whenToUse: "Use em planejamentos trimestrais (PI/QBR), negociação de datas com diretoria ou preparação de lançamentos multi-squad.",
            suggestedPrompts: [
                "Monte um Release Plan em 3 ondas para entregar 24 histórias considerando throughput médio de 4 histórias/semana.",
                "Como usar o ROAM Board para tratar 5 dependências externas críticas antes do go-live?",
                "Crie um plano de comunicação pré e pós-release para áreas de negócio e suporte."
            ]
        },
        {
            id: "team-radar-ai",
            title: "Team Radar (Maturidade & Saúde)",
            icon: "🧭",
            category: "AGILE AGENTS OPERACIONAIS",
            tagline: "Diagnóstico 360° de maturidade, Squad Health Check e mapa de calor de evolução",
            description: "Interpreta resultados de Health Check, Assessment 4Q e avaliações de maturidade ágil, destacando os 2 maiores gargalos sistêmicos e traçando um plano de evolução de 90 dias.",
            systemPrompt: "Você é o Team Radar do Agile Coach AI Portal. Analise indicadores qualitativos e quantitativos de saúde e maturidade da squad (Pessoas, Processo, Produto, Engenharia), identifique padrões sistêmicos e recomende um plano focado em no máximo 3 alavancas de evolução por trimestre.",
            whenToUse: "Use após rodar um Squad Health Check, Assessment de Maturidade ou ao assumir o coaching de uma nova squad.",
            suggestedPrompts: [
                "Analise este resultado de Squad Health Check (código vermelho em Entrega e Clareza) e sugira um plano de 60 dias.",
                "Quais 8 dimensões essenciais devo incluir no primeiro diagnóstico de maturidade ágil de 4 squads?",
                "Como apresentar um Radar de Maturidade para a diretoria sem gerar competição tóxica entre times?"
            ]
        },
        {
            id: "team-boost-ai",
            title: "Team Boost (Engajamento & Segurança)",
            icon: "⚡",
            category: "AGILE AGENTS OPERACIONAIS",
            tagline: "Dinâmicas de confiança, CNV, Management 3.0 e desbloqueio de conflitos na squad",
            description: "Sugere intervenções rápidas de coaching, dinâmicas de segurança psicológica, acordos de time, Feedback Wrap e conversas difíceis para destravar colaboração real.",
            systemPrompt: "Você é o Team Boost do Agile Coach AI Portal, especialista em dinâmica de grupos, segurança psicológica, Comunicação Não-Violenta (CNV) e Management 3.0. Forneça roteiros práticos, empáticos e objetivos para fortalecer confiança, engajamento e autonomia do time.",
            whenToUse: "Use quando o time estiver desengajado, em conflito silencioso, passando por mudanças ou precisando revitalizar acordos.",
            suggestedPrompts: [
                "Monte um roteiro de 1:1 usando Feedback Wrap para abordar atrasos recorrentes sem gerar defensividade.",
                "Nosso time está muito silencioso nas Dailies e Retros remotas. Sugira 3 intervenções práticas para aumentar segurança psicológica.",
                "Como conduzir uma sessão de Moving Motivators e Delegation Poker em 60 minutos?"
            ]
        }
    ]
};

let currentActiveAgent = null;

function initAgentsView() {
    const container = document.getElementById('agents-view');
    if (!container) return;

    container.innerHTML = '';

    // Hero Header Component
    const hero = document.createElement('div');
    hero.className = 'tool-hero';
    hero.style.background = 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 60%, #172554 100%)';
    hero.style.border = '1px solid rgba(99, 102, 241, 0.3)';

    hero.innerHTML = `
        <div class="tool-hero-header">
            <div class="tool-hero-icon" style="background:rgba(99, 102, 241, 0.2); border:1px solid rgba(99, 102, 241, 0.5); box-shadow:0 0 15px rgba(99, 102, 241, 0.4);">
                🤖
            </div>
            <div>
                <h2 class="tool-hero-title">
                    AI Agents Colaboradores
                    <span class="tool-hero-badge" style="background:rgba(99, 102, 241, 0.25); color:#818cf8; border:1px solid rgba(99, 102, 241, 0.6);">Agile Fleet · 23 Agentes</span>
                </h2>
                <div style="font-size:13px; color:#c7d2fe; font-weight:600; margin-top:2px;">
                    23 Agentes Especializados em Papéis Ágeis, Operação de Backlog/Sprint, Métricas, Produto, Engenharia e Slides 3D
                </div>
            </div>
        </div>
        <p class="tool-hero-desc">
            Acelere seu dia a dia utilizando inteligências artificiais com personas especializadas em papéis e rotinas da agilidade. 
            Selecione qualquer agente para consultar sua missão, ver exemplos de prompts e <strong>conversar em tempo real no console interativo</strong>.
        </p>
        <div class="tool-pill-bar">
            <span class="tool-pill">🤖 23 Agentes Prontos para Conversar</span>
            <span class="tool-pill">⚡ 12 Agile Agents Operacionais (Novo!)</span>
            <span class="tool-pill">🧙‍♂️ Scrum & Facilitação</span>
            <span class="tool-pill">📊 Métricas de Fluxo & Previsibilidade</span>
            <span class="tool-pill">🧑‍💼 PO & Gestão de Produto</span>
            <span class="tool-pill">🛠️ Engenharia de Qualidade</span>
            <span class="tool-pill">💬 Chat Embutido em Tempo Real</span>
        </div>
        <div class="tool-tabs-nav" id="agents-tabs-filter">
            <button class="tool-tab-btn active" data-filter="all" style="background:#6366f1; border-color:#6366f1; color:#fff;">🌟 Todos os Agentes (23)</button>
            <button class="tool-tab-btn" data-filter="AGILE AGENTS OPERACIONAIS">⚡ Operacionais (12)</button>
            <button class="tool-tab-btn" data-filter="FACILITAÇÃO & AGILIDADE">🧙‍♂️ Facilitação & Agilidade</button>
            <button class="tool-tab-btn" data-filter="MÉTRICAS & FLUXO">📊 Métricas & Fluxo</button>
            <button class="tool-tab-btn" data-filter="PRODUTO & ESTRATÉGIA">🧑‍💼 Produto & Estratégia</button>
            <button class="tool-tab-btn" data-filter="ENGENHARIA & QUALIDADE">🛠️ Engenharia & Qualidade</button>
            <button class="tool-tab-btn" data-filter="DESIGN & APRESENTAÇÕES 3D">🪐 Slides 3D & Design</button>
        </div>
    `;
    container.appendChild(hero);

    // Layout
    const layout = document.createElement('div');
    layout.className = 'kb-layout';

    const sidebar = document.createElement('div');
    sidebar.className = 'kb-sidebar';
    sidebar.style.width = '320px';
    sidebar.style.overflowY = 'auto';

    const contentArea = document.createElement('div');
    contentArea.className = 'kb-page-content';
    contentArea.style.overflowY = 'auto';

    layout.appendChild(sidebar);
    layout.appendChild(contentArea);
    container.appendChild(layout);

    // Search bar inside sidebar
    const searchContainer = document.createElement('div');
    searchContainer.className = 'tool-sidebar-search';
    searchContainer.innerHTML = `
        <span class="tool-search-icon">🔍</span>
        <input type="text" class="tool-search-input" id="agents-search-box" placeholder="Buscar agente por nome ou função...">
    `;
    sidebar.appendChild(searchContainer);

    const categoriesContainer = document.createElement('div');
    sidebar.appendChild(categoriesContainer);

    let activeFilter = 'all';
    let searchQuery = '';
    let firstSelectableBtn = null;

    function renderSidebar() {
        categoriesContainer.innerHTML = '';
        firstSelectableBtn = null;

        const categories = Object.keys(agileAgentsCatalog);

        categories.forEach(category => {
            if (activeFilter !== 'all' && activeFilter !== category) return;

            let items = agileAgentsCatalog[category];
            if (searchQuery.trim()) {
                const q = searchQuery.toLowerCase().trim();
                items = items.filter(ag => 
                    ag.title.toLowerCase().includes(q) || 
                    ag.description.toLowerCase().includes(q) ||
                    ag.tagline.toLowerCase().includes(q)
                );
            }

            if (items.length === 0) return;

            const catHeader = document.createElement('div');
            catHeader.className = 'kb-category-header';
            catHeader.style.padding = '10px 14px';
            catHeader.style.fontWeight = 'bold';
            catHeader.style.color = '#1e293b';
            catHeader.style.backgroundColor = '#f1f5f9';
            catHeader.style.borderLeft = '4px solid #6366f1';
            catHeader.style.cursor = 'pointer';
            catHeader.style.marginTop = '12px';
            catHeader.style.marginBottom = '2px';
            catHeader.style.borderRadius = '0 6px 6px 0';
            catHeader.style.display = 'flex';
            catHeader.style.alignItems = 'center';
            catHeader.style.justifyContent = 'space-between';
            catHeader.innerHTML = `
                <span style="font-size:0.85rem; letter-spacing:0.3px;">${category}</span>
                <span class="tool-cat-count">${items.length}</span>
            `;

            const linkList = document.createElement('div');
            linkList.style.display = 'block';

            catHeader.onclick = () => {
                linkList.style.display = linkList.style.display === 'none' ? 'block' : 'none';
            };

            items.forEach(agent => {
                const btn = document.createElement('div');
                btn.className = 'kb-nav-btn';
                btn.style.padding = '10px 12px';
                btn.style.marginBottom = '4px';
                btn.innerHTML = `
                    <div style="display:flex; align-items:flex-start; gap:8px;">
                        <span style="font-size:1.3rem; flex-shrink:0;">${agent.icon}</span>
                        <div style="min-width:0; flex:1;">
                            <div style="font-weight:600; color:#323130; font-size:0.92rem;">${agent.title}</div>
                            <div style="font-size:0.78rem; color:#64748b; margin-top:2px; line-height:1.25; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden;">
                                ${agent.tagline}
                            </div>
                        </div>
                    </div>
                `;

                btn.onclick = () => {
                    document.querySelectorAll('#agents-view .kb-nav-btn').forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    loadAgentProfile(agent);
                    if (window.innerWidth <= 900) {
                        contentArea.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                };

                linkList.appendChild(btn);

                if (!firstSelectableBtn) {
                    firstSelectableBtn = { btn, agent };
                }
            });

            categoriesContainer.appendChild(catHeader);
            categoriesContainer.appendChild(linkList);
        });
    }

    function loadAgentProfile(agent) {
        currentActiveAgent = agent;

        contentArea.innerHTML = `
            <div style="padding:10px 20px 40px; background:#fff; min-height:100%; border-radius:12px;">
                <!-- Profile Header Card -->
                <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:24px; margin-bottom:28px; box-shadow:0 2px 5px rgba(0,0,0,0.03);">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin-bottom:16px;">
                        <div style="display:flex; align-items:center; gap:16px;">
                            <div style="font-size:42px; background:#fff; border:1px solid #cbd5e1; width:70px; height:70px; display:flex; align-items:center; justify-content:center; border-radius:16px; box-shadow:0 2px 6px rgba(0,0,0,0.05);">
                                ${agent.icon}
                            </div>
                            <div>
                                <span style="display:inline-block; font-size:11px; font-weight:800; background:#e0e7ff; color:#4338ca; padding:3px 10px; border-radius:12px; margin-bottom:6px; letter-spacing:0.5px;">
                                    ${agent.category}
                                </span>
                                <h2 style="margin:0; font-size:1.7rem; color:#0f172a;">${agent.title}</h2>
                                <div style="font-size:13px; color:#10b981; font-weight:600; margin-top:2px;">
                                    ● Agente Ativo & Pronto para Interagir
                                </div>
                            </div>
                        </div>
                        <div>
                            ${window.favoritesManager ? window.favoritesManager.renderButton(agent.id, agent.title, 'AI Agents', '') : ''}
                        </div>
                    </div>

                    <p style="color:#475569; font-size:1rem; line-height:1.6; margin:0 0 18px 0;">
                        ${agent.description}
                    </p>

                    <div style="border-top:1px solid #e2e8f0; padding-top:14px;">
                        ${window.renderAgentUsagePlaybook ? window.renderAgentUsagePlaybook(agent) : `
                        <h4 style="margin:0 0 8px 0; color:#0f172a; font-size:0.95rem; display:flex; align-items:center; gap:6px;">
                            <span>⏱️</span> Quando Chamar este Agente
                        </h4>
                        <p style="margin:0 0 16px 0; color:#475569; font-size:0.95rem; line-height:1.5;">
                            ${agent.whenToUse}
                        </p>
                        `}

                        <h4 style="margin:12px 0 10px 0; color:#0f172a; font-size:0.95rem; display:flex; align-items:center; gap:6px;">
                            <span>💡</span> Perguntas Sugeridas (Clique para Enviar)
                        </h4>
                        <div id="agent-suggested-chips-container"></div>
                    </div>
                </div>

                <!-- Chat Box Component -->
                <div class="chat-container" style="height:520px; border-radius:12px; box-shadow:0 4px 14px rgba(0,0,0,0.08);">
                    <div class="chat-header" style="background:#0f172a; border-bottom:1px solid #334155;">
                        <span style="font-size:26px;">${agent.icon}</span>
                        <div>
                            <h4 style="color:#fff; margin:0; font-size:15px;">Conversando com ${agent.title}</h4>
                            <span style="font-size:12px; color:#10b981;">● Online na Sessão Atual</span>
                        </div>
                        <button onclick="clearCurrentAgentChat()" style="margin-left:auto; background:transparent; border:1px solid #475569; color:#94a3b8; border-radius:4px; padding:4px 10px; font-size:11px; cursor:pointer;">Limpar Histórico</button>
                    </div>
                    <div class="chat-messages" id="agents-panel-chat-messages" style="background:#0f172a;">
                        <div class="msg ai">
                            Olá! Sou o <strong>${agent.title}</strong>.<br>${agent.tagline}. Como posso apoiar você ou seu time agora?
                        </div>
                    </div>
                    <div class="chat-input-area" style="background:#1e293b; border-top:1px solid #334155;">
                        <input type="text" id="agents-panel-chat-input" class="chat-input" placeholder="Digite sua pergunta para ${agent.title}..." onkeydown="if(event.key==='Enter') sendAgentMessage()">
                        <button class="chat-btn" style="background:#6366f1;" onclick="sendAgentMessage()">Enviar</button>
                    </div>
                </div>
            </div>
        `;

        const chipsBox = contentArea.querySelector('#agent-suggested-chips-container');
        if (chipsBox && agent.suggestedPrompts) {
            agent.suggestedPrompts.forEach(p => {
                const chip = document.createElement('div');
                chip.style.cssText = "background:#f1f5f9; border:1px solid #cbd5e1; border-radius:6px; padding:10px 14px; margin-bottom:8px; font-size:13.5px; color:#334155; cursor:pointer; transition:all 0.2s; display:flex; align-items:center; justify-content:space-between; gap:10px;";
                chip.innerHTML = `<span>💡 <em>"${p.replace(/</g, '&lt;').replace(/>/g, '&gt;')}"</em></span><span style="font-size:11px; font-weight:700; color:#6366f1; background:#e0e7ff; padding:3px 8px; border-radius:4px; white-space:nowrap;">Perguntar ➔</span>`;
                chip.onmouseover = () => chip.style.background = '#e2e8f0';
                chip.onmouseout = () => chip.style.background = '#f1f5f9';
                chip.onclick = () => window.sendSuggestedAgentPrompt(p);
                chipsBox.appendChild(chip);
            });
        }
    }

    // Filter Buttons
    const filterButtons = hero.querySelectorAll('.tool-tab-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => {
                b.classList.remove('active');
                b.style.background = '';
                b.style.borderColor = '';
                b.style.color = '';
            });
            btn.classList.add('active');
            btn.style.background = '#6366f1';
            btn.style.borderColor = '#6366f1';
            btn.style.color = '#fff';
            activeFilter = btn.getAttribute('data-filter');

            renderSidebar();
            if (firstSelectableBtn) {
                firstSelectableBtn.btn.click();
            }
        });
    });

    // Search Input Event
    const searchBox = searchContainer.querySelector('#agents-search-box');
    searchBox.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderSidebar();
    });

    renderSidebar();

    if (firstSelectableBtn) {
        firstSelectableBtn.btn.click();
    }
}

window.sendSuggestedAgentPrompt = function(promptText) {
    const input = document.getElementById('agents-panel-chat-input');
    if (input) {
        input.value = promptText;
        window.sendAgentMessage();
    }
};

window.clearCurrentAgentChat = function() {
    const chatBox = document.getElementById('agents-panel-chat-messages');
    if (chatBox && currentActiveAgent) {
        chatBox.innerHTML = `
            <div class="msg ai">
                Olá! Sou o <strong>${currentActiveAgent.title}</strong>.<br>${currentActiveAgent.tagline}. Como posso apoiar você ou seu time agora?
            </div>
        `;
    }
};

function formatAgentMarkdown(text) {
    if (!text) return '';
    let html = text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    
    // Bold
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    // Italic
    html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
    // Inline code
    html = html.replace(/`([^`]+)`/g, '<code style="background:rgba(255,255,255,0.12);padding:2px 6px;border-radius:4px;font-family:monospace;font-size:0.9em;color:#e0e7ff;">$1</code>');
    
    const lines = html.split('\n');
    let inList = false;
    let formatted = [];
    
    lines.forEach(line => {
        const trimmed = line.trim();
        if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
            if (!inList) {
                formatted.push('<ul style="margin:6px 0 6px 18px;padding-left:10px;line-height:1.6;">');
                inList = true;
            }
            formatted.push(`<li style="margin-bottom:4px;">${trimmed.substring(2)}</li>`);
        } else if (/^\d+\.\s/.test(trimmed)) {
            if (inList) {
                formatted.push('</ul>');
                inList = false;
            }
            formatted.push(`<div style="margin:6px 0 4px 0;line-height:1.55;font-weight:600;">${line}</div>`);
        } else {
            if (inList) {
                formatted.push('</ul>');
                inList = false;
            }
            if (trimmed === '') {
                formatted.push('<div style="height:8px;"></div>');
            } else {
                formatted.push(`<div style="margin:3px 0;line-height:1.55;">${line}</div>`);
            }
        }
    });
    if (inList) {
        formatted.push('</ul>');
    }
    return formatted.join('');
}

function getLocalExpertReply(agent, msgText) {
    const title = agent ? agent.title : 'Especialista Ágil';
    const msg = (msgText || '').toLowerCase();
    
    if (agent && (agent.id === 'qa-quality-champion' || title.includes('QA') || title.includes('Quality'))) {
        if (msg.includes('dod') || msg.includes('definition of done') || msg.includes('pronto')) {
            return "🛡️ **Definition of Done (DoD) recomendada para Engenharia de Alta Performance:**\n\n" +
                   "1. **Código & Boas Práticas:**\n" +
                   "   - Código revisado e aprovado via Pull Request por ao menos 1 engenheiro peer (sem auto-merge).\n" +
                   "   - Análise estática aprovada no SonarQube/Linter sem novos code smells ou vulnerabilidades críticas.\n\n" +
                   "2. **Estratégia de Testes Automatizados:**\n" +
                   "   - **Testes Unitários:** Cobertura mínima de 80% nas regras de negócio com assertions determinísticas.\n" +
                   "   - **Testes de Integração:** Contratos de API validados e persistência no banco testada com sucesso.\n" +
                   "   - **Testes de Regressão:** Suite de regressão executada com 100% de sucesso no pipeline de CI.\n\n" +
                   "3. **Critérios de Aceite & Validação:**\n" +
                   "   - Todos os cenários BDD (Given/When/Then) validados em ambiente de Staging.\n" +
                   "   - Testes exploratórios realizados cobrindo cenários de erro e bordas.\n\n" +
                   "4. **Operação & Observabilidade:**\n" +
                   "   - Logs estruturados e métricas de telemetria adicionadas.\n" +
                   "   - Documentação de API OpenAPI atualizada e deploy automatizado com plano de rollback.";
        } else if (msg.includes('pirâmide') || msg.includes('piramide') || msg.includes('pyramid')) {
            return "🛡️ **Estratégia da Pirâmide de Testes (Test Pyramid):**\n\n" +
                   "1. **Base (70% - Testes Unitários):** Foco em funções de domínio e cálculos isolados em milissegundos.\n" +
                   "2. **Meio (20% - Testes de Integração):** Validação de endpoints HTTP, repositórios e serviços de mensageria.\n" +
                   "3. **Topo (10% - Testes E2E):** Happy paths essenciais do usuário (login e checkout principal) sem sobrecarregar com testes instáveis (flaky).";
        }
        return `🛡️ **Recomendação do QA & Quality Champion:**\n\n` +
               `Sobre *" ${msgText} "*:\n\n` +
               "1. **Shift-Left Testing:** Envolva o time de qualidade desde o refinamento do backlog para antecipar regras de negócio.\n" +
               "2. **Critérios de Aceite BDD:** Formalize cenários Given/When/Then antes do início da sprint.\n" +
               "3. **Qualidade Embutida (Built-In Quality):** Automatize checagens de regressão no CI para evitar bugs em produção.";
    }
    
    return `🤖 **Recomendação do ${title}:**\n\n` +
           `Sobre *" ${msgText} "*:\n\n` +
           "1. **Alinhamento do Time:** Estabeleça acordos de trabalho transparentes e objetivos de sprint claros.\n" +
           "2. **Políticas Explícitas:** Reduza o trabalho em progresso (WIP) e defina critérios de entrada e saída.\n" +
           "3. **Ciclos Curtos:** Valide entregas em fatias finas para coletar feedbacks rápidos.";
}

window.sendAgentMessage = async function() {
    const input = document.getElementById('agents-panel-chat-input');
    if (!input) return;
    const msgText = input.value.trim();
    if (!msgText) return;

    const chatBox = document.getElementById('agents-panel-chat-messages');
    
    // User message
    const userMsg = document.createElement('div');
    userMsg.className = 'msg user';
    userMsg.style.background = '#6366f1';
    userMsg.innerText = msgText;
    chatBox.appendChild(userMsg);
    
    input.value = '';
    chatBox.scrollTop = chatBox.scrollHeight;

    const loadingMsg = document.createElement('div');
    loadingMsg.className = 'msg ai';
    loadingMsg.innerHTML = '<span style="color:#818cf8;">Pensando... ⏳</span>';
    chatBox.appendChild(loadingMsg);
    chatBox.scrollTop = chatBox.scrollHeight;

    const systemPrompt = currentActiveAgent ? currentActiveAgent.systemPrompt : 'Você é um assistente ágil especializado.';
    const agentTitle = currentActiveAgent ? currentActiveAgent.title : 'Agente Ágil';
    const agentId = currentActiveAgent ? currentActiveAgent.id : '';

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
                agentId: agentId,
                messages: [{ role: 'user', content: msgText }]
            })
        });

        if (loadingMsg && loadingMsg.parentNode === chatBox) {
            chatBox.removeChild(loadingMsg);
        }

        let replyText = '';
        if (response.ok) {
            const data = await response.json();
            replyText = data.reply || (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || '';
        }

        if (!replyText) {
            replyText = getLocalExpertReply(currentActiveAgent, msgText);
        }

        const aiMsg = document.createElement('div');
        aiMsg.className = 'msg ai';
        aiMsg.style.lineHeight = '1.6';
        aiMsg.innerHTML = formatAgentMarkdown(replyText);
        chatBox.appendChild(aiMsg);
        chatBox.scrollTop = chatBox.scrollHeight;
    } catch(err) {
        if (loadingMsg && loadingMsg.parentNode === chatBox) {
            chatBox.removeChild(loadingMsg);
        }
        const replyText = getLocalExpertReply(currentActiveAgent, msgText);
        const aiMsg = document.createElement('div');
        aiMsg.className = 'msg ai';
        aiMsg.style.lineHeight = '1.6';
        aiMsg.innerHTML = formatAgentMarkdown(replyText);
        chatBox.appendChild(aiMsg);
        chatBox.scrollTop = chatBox.scrollHeight;
    }
};

window.initAgentsView = initAgentsView;