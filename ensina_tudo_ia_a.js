// Dados Oficiais de Imersão "Ensina-Tudo Studio" — IA & Engenharia (Parte A): Arquitetura de Agentes, AIDLC & Discovery de IA
(function () {
    window.ENSINA_TUDO_CATALOG = window.ENSINA_TUDO_CATALOG || {};

    // =========================================================================
    // 1. ARQUITETURA DE AGENTES (HARNESS · SPECS SSOT · ORQUESTRAÇÃO & COST GUARDS)
    // =========================================================================
    window.ENSINA_TUDO_CATALOG['arquitetura-ia-view'] = {
        themeColor: '#6366f1',
        icon: '🏗️',
        kicker: 'Trilha Estruturada · Engenharia Agentic & Governança de Sistemas Autônomos',
        subject: 'Arquitetura de Agentes — Harness, Specs & Orquestração',
        overview: 'Como sair de prompts improvisados em chat para uma arquitetura de engenharia de agentes confiável em produção: Harness & Sandboxes isoladas, Especificações como Fonte Única da Verdade (PRD → SDD → TDD), Orquestração multi-agente (Supervisor → Workers → Auditor), Cost Guards, Human-in-the-Loop e Audit Trails.',
        corePhilosophy: 'O modelo de linguagem é apenas o motor; o que transforma IA em engenharia previsível de produção é o Harness — o chassi de isolamento, especificações verificáveis, auditoria e controle de custos ao redor do modelo.',
        pillarsTitle: 'Pilares da Arquitetura de Agentes',
        pillarsBadge: 'Do Prompt Artesanal à Produção Governada',
        pillars: [
            {
                badge: '🛡️ HARNESS & SANDBOXES',
                badgeBg: '#eef2ff', badgeColor: '#4338ca',
                items: [
                    { title: 'Isolamento & Least Privilege', desc: 'Execução em contêineres/sandboxes efêmeros com filesystem e rede restritos.' },
                    { title: 'Escopo Cirúrgico de Contexto', desc: 'Entregar apenas os arquivos e contratos relevantes evita ruído e alucinação.' },
                    { title: 'Tool Contracts Tipados', desc: 'Ferramentas com schemas estritos (JSON Schema), timeouts e saída determinística.' }
                ]
            },
            {
                badge: '📐 SPECS SSOT (PRD → SDD → TDD)',
                badgeBg: '#f0fdf4', badgeColor: '#15803d',
                items: [
                    { title: 'PRD + SDD Versionados', desc: 'Requisitos e design arquitetural em Markdown no repositório antes do código.' },
                    { title: 'TDD & Verificação Automatizada', desc: 'Testes executáveis validam cada entrega do agente sem depender de "olhômetro".' },
                    { title: 'Anti-Drift de Arquitetura', desc: 'A Spec impede o agente de inventar padrões ou quebrar contratos existentes.' }
                ]
            },
            {
                badge: '🎛️ ORQUESTRAÇÃO & COST GUARDS',
                badgeBg: '#fef3c7', badgeColor: '#b45309',
                items: [
                    { title: 'Supervisor → Workers → Auditor', desc: 'Separação entre quem planeja, quem executa e quem audita o resultado.' },
                    { title: 'Cost Guards & Circuit Breakers', desc: 'Limites rígidos de tokens, dólares e iterações impedem loops infinitos caros.' },
                    { title: 'Human-in-the-Loop & Audit Trails', desc: 'Aprovação humana em ações destrutivas e log imutável de cada decisão.' }
                ]
            }
        ],
        modules: [
            {
                id: 'arq-mod-harness-sandbox',
                title: 'Harness, Sandboxes & Escopo Cirúrgico de Execução',
                executiveSummary: 'Por que o Harness (ambiente controlado de execução, ferramentas, limites e contexto filtrado) importa mais para a confiabilidade em produção do que trocar o modelo de LLM.',
                didacticExplanation: 'Colocar um LLM poderoso direto no servidor de produção sem Harness é como colocar um motor de Fórmula 1 sem freios nem volante. O Harness fornece a pista segura (sandbox), os instrumentos exatos (tools tipadas) e o campo de visão limpo (contexto curado) para que o agente aja com precisão.',
                coreUseCases: [
                    'Rodar agentes de código ou automação sem risco de comandos destrutivos (`rm -rf`, vazamento de `.env`).',
                    'Reduzir drasticamente alucinações filtrando o contexto para apenas os módulos relevantes da tarefa.',
                    'Padronizar retry, timeout e observabilidade em todas as chamadas de ferramentas do agente.'
                ],
                implementationBottlenecks: [
                    'Jogar o repositório inteiro ou logs gigantes no prompt achando que "janela grande resolve tudo".',
                    'Dar credenciais de administrador (root/write-all) ao agente em vez de permissões mínimas.'
                ],
                successMetrics: [
                    'Zero incidentes de segurança ou mutação fora do escopo autorizado.',
                    'Redução de 60%–85% no consumo de tokens por tarefa mantendo maior acurácia.'
                ],
                tradeOffs: [
                    { factor: 'Sandbox Rígida vs. Execução Local Direta', advantage: 'Sandbox garante reprodutibilidade, segurança e rollback instantâneo.', disadvantage: 'Exige 1–2 dias iniciais de setup de contêiner/permissões e leve overhead de boot.' }
                ],
                failureCases: [
                    { scenario: 'Agente recebeu acesso direto ao banco de homologação compartilhado para "testar migrações".', failureReason: 'Falta de sandbox isolada e ausência de guardrail de aprovação humana.', prevention: 'Sempre rodar agentes em ambiente efêmero isolado com dados sintéticos e egress bloqueado.' }
                ],
                readinessChecklist: [
                    { check: 'O agente executa ferramentas em sandbox isolada com timeout e limite de saída?', rationale: 'Evita travamentos e danos colaterais no host.' },
                    { check: 'O contexto passado ao agente é filtrado para os arquivos da tarefa?', rationale: 'Menos ruído gera raciocínio mais nítido e conta menor.' }
                ],
                antipatterns: [
                    'Confiar apenas em "por favor não apague nada" no System Prompt como barreira de segurança.',
                    'Expor 50+ ferramentas simultâneas ao mesmo agente, confundindo a escolha de tool.'
                ],
                expertInsights: [
                    'Regra de ouro de Harness Engineering: **segurança e contratos ficam no código do Harness (determinístico), nunca apenas no prompt (probabilístico)**.'
                ],
                metricFormulas: [
                    {
                        name: 'Economia de Tokens por Escopo Cirúrgico (Harness)',
                        formulaExpression: '((TokensRepoInteiro − TokensEscopoHarness) ÷ TokensRepoInteiro) × 100%',
                        unit: '% economia de tokens',
                        explanation: 'Mede quanto da janela de entrada você poupa quando o Harness entrega apenas os arquivos relevantes da tarefa em vez de despejar o repositório inteiro no contexto.',
                        applicationContext: 'Use ao desenhar o pipeline de recuperação de contexto (RAG/AST/escopo) para estimar economia de API e redução de ruído.',
                        presets: [
                            { label: '🔴 Dump do Repo (12%)', values: { TokensEscopoHarness: 140, TokensRepoInteiro: 160 } },
                            { label: '🟡 Filtro Parcial (56%)', values: { TokensEscopoHarness: 70, TokensRepoInteiro: 160 } },
                            { label: '🟢 Escopo Cirúrgico (89%)', values: { TokensEscopoHarness: 18, TokensRepoInteiro: 160 } }
                        ],
                        variables: [
                            { id: 'TokensEscopoHarness', name: 'Tokens enviados com Escopo Cirúrgico (mil tokens)', defaultValue: 18, min: 5, max: 150, step: 5 },
                            { id: 'TokensRepoInteiro', name: 'Tokens do Repositório / Contexto Bruto (mil tokens)', defaultValue: 160, min: 60, max: 200, step: 10 }
                        ],
                        chartConfig: { varyingVariableId: 'TokensEscopoHarness', min: 10, max: 150, step: 20 },
                        evalFn: (v) => v.TokensRepoInteiro > 0 ? Math.max(0, Math.min(100, ((v.TokensRepoInteiro - v.TokensEscopoHarness) / v.TokensRepoInteiro) * 100)) : 0,
                        liveEquationFn: (v, r) => `((${v.TokensRepoInteiro}k − ${v.TokensEscopoHarness}k) ÷ ${v.TokensRepoInteiro}k) × 100% = ${r.toFixed(1)}% de economia`,
                        noteFn: (v, r) => r >= 75
                            ? `🚀 Excelente Harness (${r.toFixed(1)}% poupado)! Contexto limpo reduz custo, latência e alucinação ("Lost in the Middle").`
                            : r >= 45
                                ? `⚠️ Economia moderada (${r.toFixed(1)}%): ainda há arquivos irrelevantes entrando no contexto — refine o filtro por módulo.`
                                : `🚨 Desperdício alto (${r.toFixed(1)}% poupado)! Despejar quase todo o repositório encarece a API e degrada a atenção do modelo!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Harness, Sandboxes & Escopo Cirúrgico de Execução',
                    feynmanExplanation: {
                        child: 'Se você der uma tesoura afiada para um robô ajudante, primeiro coloca ele numa mesa só com o papel que precisa cortar — nunca no quarto inteiro cheio de livros importantes!',
                        teen: 'O Harness é a "arena controlada" onde a IA trabalha: tem ferramentas certas, limite de tempo, só os arquivos da missão e proteção para não quebrar nada fora dela.',
                        college: 'Um Agent Harness encapsula o loop de raciocínio do LLM com sandboxing de execução, contratos de ferramentas tipados, curadoria de contexto e políticas determinísticas de segurança.',
                        expert: 'A qualidade em produção de sistemas agênticos escala muito mais via engenharia de Harness (isolamento efêmero, tool gating, context pruning e verifiers determinísticos) do que por troca marginal de modelo base.'
                    },
                    mentalModels: [
                        {
                            title: 'O LLM é o Piloto; o Harness é o Cockpit + Pista + Caixa-Preta',
                            analogy: 'Mesmo o melhor piloto do mundo depende de instrumentos calibrados, limites mecânicos e gravação de voo.',
                            mapping: [
                                { source: 'Cockpit & Instrumentos', target: 'Tools Tipadas + Contexto Filtrado', explanation: 'Entrega sinais limpos sem poluir a visão.' },
                                { source: 'Guarda-corpo da Pista', target: 'Sandbox & Permissões Mínimas', explanation: 'Impede fisicamente que um erro vire desastre.' },
                                { source: 'Caixa-Preta', target: 'Logs Estruturados & Traces', explanation: 'Permite reproduzir e auditar qualquer passo.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Determinismo cerca o Probabilismo', explanation: 'LLMs são probabilísticos; validações, permissões e limites precisam ser código determinístico.', whyItMatters: 'Garante segurança mesmo quando o modelo alucina.' },
                        { principle: 'Menos contexto irrelevante = mais inteligência', explanation: 'Ruído na janela dilui atenção e aumenta custo linearmente.', whyItMatters: 'Eleva acurácia e reduz fatura ao mesmo tempo.' },
                        { principle: 'Princípio do Menor Privilégio', explanation: 'Cada agente acessa apenas as tools e caminhos mínimos daquela tarefa.', whyItMatters: 'Contém o raio de explosão de qualquer falha.' }
                    ],
                    problemContext: {
                        theProblem: 'Times colocavam agentes com acesso amplo ao repositório e terminal, gerando mudanças indesejadas, altos custos e comportamento imprevisível.',
                        theOldWay: 'Confiar em prompts gigantes cheios de avisos ("NUNCA faça X") sem isolamento real.',
                        theSolution: 'Construir um Harness com sandbox efêmera, escopo cirúrgico de arquivos e validação programática de ferramentas.',
                        paradigmShift: 'De "engenharia de prompt torcendo para dar certo" para "engenharia de Harness que garante limites físicos".'
                    },
                    mechanics: [
                        {
                            phase: '1. Montar o Loop Seguro do Harness',
                            description: 'Antes de chamar o LLM: (1) monte sandbox efêmera, (2) injete apenas os 3–8 arquivos do escopo, (3) registre somente as tools necessárias, (4) aplique limite de turnos e timeout por comando.',
                            technicalDetails: 'Trunque saídas gigantes de terminal (stdout > 4KB) mantendo cabeça e cauda para não explodir o contexto.',
                            codeOrConfigExample: 'harness = { sandbox: "docker-ephemeral", maxTurns: 12, timeoutSec: 60, allowWrite: ["src/billing/*"], egress: "deny-all" }'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Agente autônomo de correção de bugs em monorepo de 250 mil linhas',
                            inputs: [
                                { name: 'Sem Harness', value: '160k tokens/run · 42% acerto' },
                                { name: 'Com Harness', value: '18k tokens/run · 88% acerto' },
                                { name: 'Isolamento', value: 'Contêiner efêmero + testes locais' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Indexação de Escopo', action: 'Harness resolve grafo de imports do bug e entrega só 6 arquivos (~18k tokens).', result: '89% menos tokens por chamada' },
                                { step: '2. Execução Isolada', action: 'Agente edita e roda suíte de testes dentro de sandbox efêmera.', result: 'Zero impacto em dev/prod' },
                                { step: '3. Gate Determinístico', action: 'Harness só abre PR se lint + testes unitários passarem 100%.', result: 'Acerto subiu de 42% para 88%' }
                            ],
                            finalOutput: '89% de redução de custo de tokens e mais do que o dobro de taxa de sucesso nos PRs!',
                            businessImpact: 'Viabilizou escala de automação de engenharia sem estourar budget nem risco operacional.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Com janelas de 200K ou 1M de tokens, não preciso mais filtrar contexto.', reality: 'Atenção degrada com ruído ("Lost in the Middle") e o custo e a latência explodem.', howToAvoid: 'Mantenha o contexto ativo enxuto (< 30% da janela) com recuperação focada.' }
                    ],
                    expertNuances: [
                        { nuance: 'Tool Output Budgeting', scenario: 'Um comando `npm test` despeja 800 linhas de log de stacktrace repetido e enche a janela em 1 turno.', expertApproach: 'Faça o Harness sumarizar/truncar outputs de ferramentas acima de 200 linhas e salvar o log completo em arquivo sob demanda.' }
                    ],
                    activeRecall: [
                        { question: 'Por que regras de segurança não devem depender apenas do System Prompt?', hint: 'Pense em probabilístico vs. determinístico.', answer: 'Porque LLMs são **probabilísticos** e sujeitos a erros ou prompt injection. Restrições reais (permissões, sandbox, firewall, limites de custo) devem ser **determinísticas no código do Harness**.' },
                        { question: 'Qual o benefício duplo de aplicar Escopo Cirúrgico no contexto do agente?', hint: 'Afeta fatura e inteligência.', answer: 'Reduz drasticamente o **custo e latência de tokens** e aumenta a **acurácia**, evitando distração por ruído ("Lost in the Middle").' }
                    ]
                }
            },
            {
                id: 'arq-mod-specs-ssot',
                title: 'Especificações SSOT (PRD → SDD → TDD)',
                executiveSummary: 'Como usar a cadeia PRD (o quê/por quê) → SDD (como/arquitetura) → TDD (critérios testáveis) como Fonte Única da Verdade para alinhar humanos e agentes sem drift.',
                didacticExplanation: 'Quando você pede código direto num prompt solto ("faz um módulo de descontos"), a IA chuta regras de negócio e arquitetura. Na cadeia SSOT, o humano aprova primeiro o PRD e o SDD curtos, cria testes executáveis (TDD) e só então libera o agente para implementar até os testes ficarem verdes.',
                coreUseCases: [
                    'Evitar que cada sessão de agente invente um padrão arquitetural diferente no mesmo projeto.',
                    'Permitir que múltiplos agentes trabalhem em paralelo contra contratos claros (interfaces + testes).',
                    'Transformar revisão de código de "ler 1.000 linhas no susto" em "validar aderência à Spec + suíte de testes".'
                ],
                implementationBottlenecks: [
                    'Escrever PRDs burocráticos de 40 páginas em vez de specs enxutas de 1–2 páginas em Markdown.',
                    'Atualizar o código e esquecer de manter a Spec sincronizada (Spec morta).'
                ],
                successMetrics: [
                    'Queda de 65%+ nos bugs de regra de negócio e retrabalho pós-PR.',
                    'Tempo de revisão humana reduzido pela metade com specs + testes automatizados.'
                ],
                tradeOffs: [
                    { factor: 'Spec-First vs. Vibe Coding Direto', advantage: 'Spec-First elimina retrabalho caro, alinha time e gera código sustentável.', disadvantage: 'Exige 15–30 minutos de pensamento claro antes do primeiro código.' }
                ],
                failureCases: [
                    { scenario: 'Squad gerou 12 telas em 2 dias via prompts soltos ("vibe coding") sem SDD nem testes.', failureReason: 'Cada tela duplicou lógica de autenticação e validação de forma incompatível.', prevention: 'Exigir um SDD leve (1 página) + testes de contrato antes da implementação.' }
                ],
                readinessChecklist: [
                    { check: 'Toda feature relevante tem um Markdown curto de PRD + SDD no repositório?', rationale: 'Dá memória compartilhada e auditável para humanos e agentes.' },
                    { check: 'Os critérios de aceite viram testes executáveis antes ou junto com o código?', rationale: 'Testes são o único oráculo objetivo para o loop do agente.' }
                ],
                antipatterns: [
                    'Aprovar código gerado por IA sem revisar se atendeu os casos de borda da Spec.',
                    'Deixar a Spec no Confluence/PDF fora do repo onde o agente não consegue ler nem versionar.'
                ],
                expertInsights: [
                    'O segredo de Spec-Driven Development com IA: **a Spec é o novo código-fonte de alto nível** — invista 80% do rigor humano na Spec e nos testes, e deixe o agente acelerar a implementação.'
                ],
                metricFormulas: [
                    {
                        name: 'Custo Evitado de Retrabalho com Spec-Driven (SSOT)',
                        formulaExpression: 'BugsEvitados × CustoMedioBug',
                        unit: 'R$/mês economizados',
                        explanation: 'Estima o impacto financeiro mensal de capturar ambiguidades e falhas de contrato na fase de Spec + TDD antes de virarem bugs em homologação ou produção.',
                        applicationContext: 'Use para justificar à liderança o investimento de 20% do tempo em PRD/SDD/TDD antes da geração de código por IA.',
                        presets: [
                            { label: '🟡 Squad Pequena (R$ 6 mil)', values: { BugsEvitados: 6, CustoMedioBug: 1000 } },
                            { label: '🟢 Squad Produto (R$ 18 mil)', values: { BugsEvitados: 12, CustoMedioBug: 1500 } },
                            { label: '🚀 Tribo Crítica (R$ 60 mil)', values: { BugsEvitados: 20, CustoMedioBug: 3000 } }
                        ],
                        variables: [
                            { id: 'BugsEvitados', name: 'Bugs/retrabalhos evitados por mês com Spec + TDD', defaultValue: 12, min: 1, max: 30, step: 1 },
                            { id: 'CustoMedioBug', name: 'Custo médio de corrigir 1 bug pós-deploy (R$)', defaultValue: 1500, min: 500, max: 5000, step: 250 }
                        ],
                        chartConfig: { varyingVariableId: 'BugsEvitados', min: 2, max: 26, step: 4 },
                        evalFn: (v) => v.BugsEvitados * v.CustoMedioBug,
                        liveEquationFn: (v, r) => `${v.BugsEvitados} bugs × R$ ${v.CustoMedioBug} = R$ ${Math.round(r).toLocaleString('pt-BR')}/mês evitados`,
                        noteFn: (v, r) => r >= 15000
                            ? `🚀 Retorno expressivo (R$ ${Math.round(r).toLocaleString('pt-BR')}/mês)! Investir na cadeia PRD → SDD → TDD se paga já na primeira semana.`
                            : r >= 6000
                                ? `✅ Bom retorno (R$ ${Math.round(r).toLocaleString('pt-BR')}/mês): specs enxutas já blindam o fluxo contra retrabalho recorrente.`
                                : `⚠️ Economia inicial modesta (R$ ${Math.round(r).toLocaleString('pt-BR')}/mês): foque Specs primeiro nos módulos críticos de negócio.`
                    }
                ],
                mastery: {
                    moduleTitle: 'Especificações SSOT (PRD → SDD → TDD)',
                    feynmanExplanation: {
                        child: 'Antes de montar um Lego gigante com um amigo, vocês olham o desenho da caixa (PRD), separam as peças por andar (SDD) e combinam como testar se a ponte não cai (TDD).',
                        teen: 'Sem Spec, a IA chuta o que você quer e você perde horas corrigindo. Com PRD + SDD + testes prontos, ela sabe exatamente a linha de chegada.',
                        college: 'A pipeline SSOT (Single Source of Truth) encadeia requisitos de negócio (PRD), design técnico e contratos (SDD) e testes executáveis (TDD) versionados no Git como âncora para agentes.',
                        expert: 'Specs versionadas reduzem a entropia do espaço de soluções do LLM: ao converter intenções ambíguas em invariantes verificáveis (contratos + testes), o loop agêntico converge deterministicamente.'
                    },
                    mentalModels: [
                        {
                            title: 'A Pirâmide de Verificação: Intenção → Contrato → Prova',
                            analogy: 'Cada camada traduz a anterior em algo cada vez mais verificável por máquina.',
                            mapping: [
                                { source: 'Intenção de Negócio', target: 'PRD (O Quê & Por Quê)', explanation: 'Define problema, escopo, não-escopo e critérios de sucesso.' },
                                { source: 'Contrato Arquitetural', target: 'SDD (Como & Interfaces)', explanation: 'Define módulos, payloads, bordas e restrições técnicas.' },
                                { source: 'Prova Executável', target: 'TDD (Testes Vermelho → Verde)', explanation: 'Valida automaticamente se o código cumpre a Spec.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Ambiguidade na entrada = alucinação na saída', explanation: 'O LLM sempre preenche lacunas com suposições plausíveis — e muitas vezes erradas.', whyItMatters: 'Explicitar decisões na Spec elimina surpresas.' },
                        { principle: 'Specs vivem no Git junto com o código', explanation: 'Documentos isolados ficam obsoletos em semanas.', whyItMatters: 'Agentes leem e mantêm a Spec no mesmo PR.' },
                        { principle: 'Teste antes protege contra viés de confirmação', explanation: 'Gerar testes depois do código tende a testar o bug junto.', whyItMatters: 'TDD força aderência ao requisito, não à implementação.' }
                    ],
                    problemContext: {
                        theProblem: 'Agentes escreviam código muito rápido, mas fora do padrão da arquitetura e com erros sutis de regra de negócio.',
                        theOldWay: 'Prompts verbais no chat sem documentação versionada nem testes prévios.',
                        theSolution: 'Fluxo enxuto `PRD.md` → `SDD.md` → testes falhando → implementação pelo agente → auditoria.',
                        paradigmShift: 'De "digitar prompts até parecer bom" para "especificar contratos e validar por testes".'
                    },
                    mechanics: [
                        {
                            phase: '1. Executar o Fluxo PRD → SDD → TDD em 4 Passos',
                            description: '1) Crie `specs/feature-x.md` com objetivo, regras e não-escopo; 2) Peça ao agente propor o SDD (arquivos e interfaces) e revise; 3) Gere os testes de aceite (vermelho); 4) Libere o agente para implementar até ficar verde.',
                            technicalDetails: 'Inclua sempre uma seção explícita "Fora de Escopo (Non-Goals)" para impedir que o agente refatore o sistema inteiro.',
                            codeOrConfigExample: '# specs/cupom.md\n## Regras: Cupom expirado retorna 422; máximo 1 cupom/pedido.\n## Non-Goals: Não alterar fluxo de pagamento PIX.'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Criação de motor de regras de cashback com 14 exceções fiscais',
                            inputs: [
                                { name: 'Spec Enxuta', value: '2 páginas Markdown no Git' },
                                { name: 'Suíte TDD', value: '18 casos Given/When/Then' },
                                { name: 'Execução', value: 'Agente + Auditoria humana' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Alinhar PRD + SDD', action: 'PO e Tech Lead fecharam tabela de 14 exceções em 40 min.', result: 'Zero ambiguidade de regra' },
                                { step: '2. Escrever 18 Testes', action: 'Agente gerou suíte cobrindo todos os cenários; Tech Lead validou asserções.', result: 'Oráculo 100% objetivo' },
                                { step: '3. Implementação Guiada', action: 'Agente iterou até passar 18/18 testes e respeitar o SDD.', result: 'Entrega em 1 dia com 0 bugs' }
                            ],
                            finalOutput: 'Motor de cashback entregue em 1 dia com 18/18 regras validadas e zero bugs em produção!',
                            businessImpact: 'Redução de 70% no lead time com qualidade auditável para compliance.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Spec-Driven significa voltar ao Waterfall com documentos gigantes.', reality: 'A Spec moderna tem 1–2 páginas vivas, feita em 20–40 min por fatia de valor.', howToAvoid: 'Mantenha cada Spec pequena, versionada no PR e ligada diretamente a testes.' }
                    ],
                    expertNuances: [
                        { nuance: 'Seção "Non-Goals" como Freio de Ouro', scenario: 'O agente aproveita uma tarefa pequena para "melhorar" 15 arquivos não relacionados.', expertApproach: 'Sempre liste explicitamente o que **NÃO** pode ser tocado na Spec — reduz diff indevido em mais de 80%.' }
                    ],
                    activeRecall: [
                        { question: 'Qual é o papel de cada elo na cadeia SSOT: PRD → SDD → TDD?', hint: 'Negócio, Arquitetura e Prova.', answer: '**PRD** define o quê e por quê (negócio/escopo), **SDD** define como e quais contratos/interfaces usar (arquitetura) e **TDD** transforma critérios em provas executáveis (testes).' },
                        { question: 'Por que a seção "Non-Goals" (Fora de Escopo) é vital numa Spec para agentes?', hint: 'Pense em scope creep automático.', answer: 'Porque impede o agente de fazer refatorações não solicitadas fora da tarefa, mantendo diffs pequenos, revisáveis e seguros.' }
                    ]
                }
            },
            {
                id: 'arq-mod-orquestracao-cost',
                title: 'Orquestração (Supervisor → Workers → Auditor) & Cost Guards',
                executiveSummary: 'Como coordenar múltiplos agentes especializados com separação de papéis (quem executa não audita), limites financeiros automáticos (Cost Guards), Human-in-the-Loop e Audit Trails.',
                didacticExplanation: 'Um único agente tentando planejar, programar, testar e aprovar tudo ao mesmo tempo perde foco e passa pano para os próprios erros. A arquitetura Supervisor → Workers → Auditor divide responsabilidades, adiciona freios de custo (Cost Guards) e exige aprovação humana nos pontos críticos.',
                coreUseCases: [
                    'Dividir tarefas grandes em fatias paralelas executadas por Workers independentes.',
                    'Garantir revisão independente com um agente Auditor focado só em achar falhas e violações de Spec.',
                    'Impedir que loops de retry ou prompts mal calibrados gerem faturas surpresa de API.'
                ],
                implementationBottlenecks: [
                    'Criar hierarquias complexas de 10 agentes quando 1 Supervisor + 2 Workers + 1 Auditor resolvem.',
                    'Esquecer de habilitar Prompt Caching e roteamento de modelos leves para tarefas simples.'
                ],
                successMetrics: [
                    'Custo mensal previsível dentro do teto do Cost Guard (zero estouros).',
                    'Detecção de 80%+ dos defeitos pelo Auditor antes da revisão humana.'
                ],
                tradeOffs: [
                    { factor: 'Multi-Agente Especializado vs. Agente Único', advantage: 'Contextos isolados, auditoria independente e paralelismo real.', disadvantage: 'Mais coordenação de estado e maior número de chamadas de API se mal dimensionado.' }
                ],
                failureCases: [
                    { scenario: 'Agente entrou em loop tentando corrigir um teste quebrado por 4 horas durante a madrugada.', failureReason: 'Ausência de `maxTurns`, circuit breaker e teto de dólar por execução (Cost Guard).', prevention: 'Definir hard caps: `maxTurns: 15`, `maxCostUsd: 2.00`, detecção de erro repetido 3x → pausa + alerta humano.' }
                ],
                readinessChecklist: [
                    { check: 'Existe teto rígido de custo (Cost Guard) por tarefa, por dia e por projeto?', rationale: 'Protege o orçamento contra loops infinitos.' },
                    { check: 'Ações destrutivas (deploy prod, delete, envio externo) exigem aprovação Human-in-the-Loop?', rationale: 'Mantém responsabilidade humana em decisões irreversíveis.' }
                ],
                antipatterns: [
                    'Usar o mesmo modelo Frontier caro para todas as subtarefas triviais de triagem ou formatação.',
                    'Não registrar Audit Trail estruturado (prompt, tools chamadas, custo, resultado) para depuração.'
                ],
                expertInsights: [
                    'Regra de Auditoria Independente: **o agente Auditor nunca deve herdar o histórico de justificativas do Worker** — dê a ele apenas a Spec, o diff e o resultado dos testes.'
                ],
                metricFormulas: [
                    {
                        name: 'Projeção Mensal de Custo de API com Cost Guard & Cache',
                        formulaExpression: '(ExecucoesDia × CustoExecucao × 22) × (1 − PercentualCache ÷ 100)',
                        unit: 'US$/mês',
                        explanation: 'Calcula o gasto mensal (22 dias úteis) de uma operação agêntica combinando volume diário, custo médio por execução e economia obtida via Prompt Caching / roteamento.',
                        applicationContext: 'Use para dimensionar orçamento de API antes de colocar um orquestrador em produção e definir os tetos do Cost Guard.',
                        presets: [
                            { label: '🟢 Piloto Enxuto (US$ 119)', values: { ExecucoesDia: 20, CustoExecucao: 0.45, PercentualCache: 40 } },
                            { label: '🟡 Squad Ativa (US$ 238)', values: { ExecucoesDia: 40, CustoExecucao: 0.45, PercentualCache: 40 } },
                            { label: '🔴 Alto Volume s/ Cache (US$ 1.584)', values: { ExecucoesDia: 120, CustoExecucao: 0.60, PercentualCache: 0 } }
                        ],
                        variables: [
                            { id: 'ExecucoesDia', name: 'Execuções de agentes por dia útil', defaultValue: 40, min: 5, max: 200, step: 5 },
                            { id: 'CustoExecucao', name: 'Custo médio bruto por execução (US$)', defaultValue: 0.45, min: 0.10, max: 2.00, step: 0.05 },
                            { id: 'PercentualCache', name: 'Economia via Prompt Caching / Roteamento (%)', defaultValue: 40, min: 0, max: 80, step: 10 }
                        ],
                        chartConfig: { varyingVariableId: 'PercentualCache', min: 0, max: 80, step: 10 },
                        evalFn: (v) => v.ExecucoesDia * v.CustoExecucao * 22 * (1 - v.PercentualCache / 100),
                        liveEquationFn: (v, r) => `(${v.ExecucoesDia} × US$ ${v.CustoExecucao.toFixed(2)} × 22) × (1 − ${v.PercentualCache}%) = US$ ${r.toFixed(2)}/mês`,
                        noteFn: (v, r) => r <= 300
                            ? `✅ Orçamento controlado (US$ ${r.toFixed(2)}/mês)! Ative alertas em 70% e 90% do teto para manter previsibilidade.`
                            : r <= 800
                                ? `⚠️ Atenção ao volume (US$ ${r.toFixed(2)}/mês): otimize Prompt Caching e roteie subtarefas simples para modelos menores.`
                                : `🚨 Risco de estouro (US$ ${r.toFixed(2)}/mês)! Exija Cost Guard rígido, cache de prefixo e revisão do roteamento de modelos!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Orquestração (Supervisor → Workers → Auditor) & Cost Guards',
                    feynmanExplanation: {
                        child: 'Numa cozinha organizada, o chefe divide os pratos (Supervisor), os cozinheiros preparam cada parte (Workers) e um provador separado confere o sal antes de servir (Auditor)!',
                        teen: 'Separar quem planeja, quem faz e quem revisa evita que a IA aprove os próprios erros — e o Cost Guard é o limite do cartão para ela não gastar sem parar.',
                        college: 'A topologia Supervisor–Workers–Auditor aplica separação de responsabilidades, isolamento de contexto e governança financeira (Cost Guards, circuit breakers e HITL) sobre workflows multi-agente.',
                        expert: 'Sistemas multi-agente resilientes combinam orquestração determinística de estado, revisão adversarial sem viés de contexto compartilhado, trilhas de auditoria imutáveis e governança ativa de tokens.'
                    },
                    mentalModels: [
                        {
                            title: 'Separação de Poderes em Sistemas Autônomos',
                            analogy: 'Quem escreve a lei, quem executa e quem fiscaliza não podem ser a mesma instância.',
                            mapping: [
                                { source: 'Planejador / Roteador', target: 'Supervisor', explanation: 'Quebra a Spec em tarefas e controla o orçamento.' },
                                { source: 'Executores Especialistas', target: 'Workers', explanation: 'Cada um foca em uma fatia com contexto limpo.' },
                                { source: 'Fiscal Independente', target: 'Auditor + HITL', explanation: 'Valida evidências sem herdar o viés do Worker.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Quem executa não audita', explanation: 'Autoavaliação no mesmo histórico sofre forte viés de confirmação.', whyItMatters: 'Auditor limpo captura falhas que o Worker ignora.' },
                        { principle: 'Todo loop precisa de freio físico', explanation: 'Sem `maxTurns` e teto financeiro, um erro repetido vira prejuízo rápido.', whyItMatters: 'Protege caixa e disponibilidade.' },
                        { principle: 'Ação irreversível = Human-in-the-Loop', explanation: 'Deploys, pagamentos e exclusões exigem aprovação explícita.', whyItMatters: 'Garante governança corporativa real.' }
                    ],
                    problemContext: {
                        theProblem: 'Agentes monolíticos misturavam planejamento, execução e autoaprovação, falhando silenciosamente ou queimando créditos em loops.',
                        theOldWay: 'Um único chat longo sem limites de custo, sem auditor independente e sem logs auditáveis.',
                        theSolution: 'Orquestração Supervisor → Workers → Auditor com Cost Guards, Prompt Caching, HITL e Audit Trails.',
                        paradigmShift: 'De "um super-prompt que faz tudo" para "uma linha de montagem governada com freios e auditoria".'
                    },
                    mechanics: [
                        {
                            phase: '1. Configurar Topologia & Cost Guard em Produção',
                            description: 'Defina: Supervisor (modelo de raciocínio), Workers (modelo rápido/especializado em paralelo), Auditor (sessão limpa lendo apenas Spec + diff + testes) e Cost Guard (teto por run + circuit breaker de 3 falhas iguais).',
                            technicalDetails: 'Registre cada run em JSON-Lines contendo `runId`, `model`, `inputTokens`, `cachedTokens`, `costUsd`, `approver`.',
                            codeOrConfigExample: 'costGuard: { maxUsdPerRun: 1.50, maxTurns: 12, repeatErrorBreaker: 3, hitlActions: ["deploy", "db-migrate"] }'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Pipeline automatizado de refatoração e criação de testes em 12 microsserviços',
                            inputs: [
                                { name: 'Topologia', value: '1 Supervisor + 4 Workers + 1 Auditor' },
                                { name: 'Cost Guard', value: 'Teto US$ 2,00/serviço + 50% cache' },
                                { name: 'HITL', value: 'Merge só com aprovação do Tech Lead' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Decomposição', action: 'Supervisor gerou 12 planos isolados baseados na Spec padrão.', result: 'Escopo 100% paralelo' },
                                { step: '2. Execução + Auditoria', action: '4 Workers executaram em paralelo; Auditor barrou 3 PRs com edge cases faltando.', result: 'Defeitos pegos antes do humano' },
                                { step: '3. Governança', action: 'Cost Guard pausou 1 serviço com dependência quebrada após 3 retries.', result: 'Custo total US$ 14,20 (dentro do teto)' }
                            ],
                            finalOutput: '11 de 12 microsserviços atualizados em 1 tarde por US$ 14,20 com trilha completa de auditoria!',
                            businessImpact: 'Economia de 2 semanas de esforço sênior com governança pronta para auditoria.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Quanto mais agentes eu colocar na arquitetura, mais inteligente o sistema fica.', reality: 'Agentes demais aumentam latência, custo e erros de telefone sem fio.', howToAvoid: 'Comece simples (1 Worker + 1 Auditor) e só adicione novos papéis quando houver gargalo real.' }
                    ],
                    expertNuances: [
                        { nuance: 'Circuit Breaker de Erro Idêntico', scenario: 'O agente tenta o mesmo comando quebrado 10 vezes seguidas alterando só comentários.', expertApproach: 'Compare o hash do erro nos últimos 3 turnos: se repetir, aborte o loop e escale imediatamente para o humano com o diagnóstico!' }
                    ],
                    activeRecall: [
                        { question: 'Por que o agente Auditor deve rodar em uma sessão limpa, sem o histórico de conversa do Worker?', hint: 'Pense em viés de confirmação.', answer: 'Para evitar herdar as racionalizações do Worker. Avaliando apenas a **Spec + Diff + Testes**, o Auditor atua como revisor verdadeiramente independente.' },
                        { question: 'Quais são os 3 mecanismos essenciais de um Cost Guard confiável?', hint: 'Dinheiro, turnos e repetição.', answer: '**Teto financeiro por execução/dia**, **limite máximo de turnos (`maxTurns`)** e **Circuit Breaker** para abortar loops de erro repetido.' }
                    ]
                }
            }
        ]
    };

    // =========================================================================
    // 2. AIDLC — AI DEVELOPMENT LIFE CYCLE (5 FASES · ACDD · VERIFICATION TAX)
    // =========================================================================
    window.ENSINA_TUDO_CATALOG['aidlc-view'] = {
        themeColor: '#6366f1',
        icon: '🔄',
        kicker: 'Trilha Estruturada · Ciclo de Vida de Software na Era da IA (aidlc.guru)',
        subject: 'AIDLC — AI Development Life Cycle',
        overview: 'O ciclo de vida aberto e agnóstico para engenharia assistida por IA: as 5 fases A·I·D·L·C (Analyze, Ideate, Develop, Launch, Curate), os 4 Hábitos Perenes, Context Engineering, ACDD (Given/When/Then) com Mutation Score, gestão do Verification Tax (DORA 2026) no Scrum/Kanban e o Curate Loop que transforma cada erro em inteligência permanente.',
        corePhilosophy: 'Na era da IA, escrever código ficou barato — o gargalo migrou para especificação, verificação e curadoria. O AIDLC fecha o ciclo com a fase Curate, garantindo que o sistema e o time fiquem mais inteligentes a cada entrega.',
        pillarsTitle: 'Pilares do AIDLC',
        pillarsBadge: 'A·I·D·L·C + 4 Hábitos Perenes + Curate Loop',
        pillars: [
            {
                badge: '🔄 AS 5 FASES A·I·D·L·C',
                badgeBg: '#eef2ff', badgeColor: '#4338ca',
                items: [
                    { title: 'Analyze & Ideate', desc: 'Mapear contexto real, restrições e explorar alternativas antes de gerar código.' },
                    { title: 'Develop & Launch', desc: 'Desenvolver com ACDD/Tests First e lançar com telemetria e rollout seguro.' },
                    { title: 'Curate (O Elo Perdido)', desc: 'Converter aprendizados e erros em regras no Instruction File (`CLAUDE.md`/regras).' }
                ]
            },
            {
                badge: '🧪 CONTEXT, ACDD & MUTATION',
                badgeBg: '#ecfdf5', badgeColor: '#047857',
                items: [
                    { title: 'Context Engineering', desc: 'Arquitetar o que o agente sabe (regras, arquitetura, exemplos) com precisão.' },
                    { title: 'ACDD (Given / When / Then)', desc: 'Critérios de aceite executáveis guiam a IA sem ambiguidade de negócio.' },
                    { title: 'Mutation Score > Coverage', desc: 'Medir se os testes realmente matam bugs injetados — não só se rodam linhas.' }
                ]
            },
            {
                badge: '⚖️ VERIFICATION TAX & AGILIDADE',
                badgeBg: '#fffbeb', badgeColor: '#b45309',
                items: [
                    { title: 'Verification Tax (DORA 2026)', desc: 'Tempo crescente de revisar PRs grandes gerados por IA precisa ser gerenciado.' },
                    { title: 'Integração Scrum / Kanban', desc: 'Limitar WIP de revisão, fatiar PRs pequenos e atualizar DoD para código IA.' },
                    { title: 'AIDLC Aberto vs. AWS AI-DLC', desc: 'Princípios abertos e agnósticos de ferramenta vs. blueprints proprietários.' }
                ]
            }
        ],
        modules: [
            {
                id: 'aidlc-mod-fases-curate',
                title: 'As 5 Fases A·I·D·L·C, 4 Hábitos Perenes & Curate Loop',
                executiveSummary: 'Como operar o ciclo completo Analyze → Ideate → Develop → Launch → Curate e aplicar os 4 Hábitos Perenes para que cada entrega deixe a base de instruções da IA mais forte.',
                didacticExplanation: 'A maioria dos times usa IA só na fase Develop ("gera esse código pra mim") e repete os mesmos erros toda semana. O AIDLC coloca a fase **Curate** no final do ciclo: todo bug, convenção ou correção de PR vira uma regra concisa no arquivo de instruções do repositório — criando juros compostos de qualidade.',
                coreUseCases: [
                    'Estruturar a adoção de IA na squad em um plano prático de 5 dias sem caos.',
                    'Parar de repetir as mesmas correções de estilo e arquitetura para a IA toda semana.',
                    'Alinhar POs, Devs e QA sobre onde humanos decidem e onde agentes aceleram.'
                ],
                implementationBottlenecks: [
                    'Pular Analyze e Ideate indo direto para Develop ("gerar código rápido na direção errada").',
                    'Transformar o arquivo de instruções (`Curate`) num texto gigante e contraditório que ninguém limpa.'
                ],
                successMetrics: [
                    'Redução de 60%–80% na recorrência dos mesmos comentários em Code Review.',
                    'Tempo de onboarding de novos devs e novos agentes cortado pela metade.'
                ],
                tradeOffs: [
                    { factor: 'Curate Loop Contínuo vs. Só Entregar Features', advantage: 'Cada erro corrigido uma vez nunca mais se repete — efeito composto.', disadvantage: 'Exige 10 minutos disciplinares ao fechar cada PR ou Retrospectiva.' }
                ],
                failureCases: [
                    { scenario: 'Time corrigiu o mesmo erro de fuso horário em 9 PRs seguidos gerados por agentes.', failureReason: 'Não existia fase Curate: ninguém registrou a convenção UTC no Instruction File nem criou teste de guarda.', prevention: 'Regra do Curate Loop: "corrigiu um erro da IA 2 vezes? Promova para regra no Instruction File + teste automatizado".' }
                ],
                readinessChecklist: [
                    { check: 'Nosso time dedica tempo explícito para Analyze/Ideate antes de gerar código?', rationale: 'Evita acelerar a implementação da solução errada.' },
                    { check: 'Cada erro recorrente de IA vira uma atualização enxuta no Instruction File?', rationale: 'É o motor do efeito composto do Curate Loop.' }
                ],
                antipatterns: [
                    'Usar IA apenas como "digitador rápido" na fase Develop sem mudar o resto do ciclo.',
                    'Acumular 500 linhas de regras velhas no Instruction File sem podar o que ficou obsoleto.'
                ],
                expertInsights: [
                    'Os **4 Hábitos Perenes do AIDLC**: (1) Explicitar contexto antes de pedir, (2) Trabalhar em fatias pequenas verificáveis, (3) Tratar código de IA com o mesmo rigor de auditoria, (4) Sempre fechar o Curate Loop.'
                ],
                metricFormulas: [
                    {
                        name: 'Ganho Composto do Curate Loop (Horas Poupadas/Mês)',
                        formulaExpression: 'ErrosRecorrentes × (TaxaCuradoria ÷ 100) × HorasPorErro',
                        unit: 'horas/mês poupadas',
                        explanation: 'Calcula quantas horas de retrabalho da equipe são eliminadas por mês quando erros recorrentes de IA são convertidos em regras claras no Instruction File + testes.',
                        applicationContext: 'Use na Retrospectiva da squad para mostrar o retorno concreto de reservar 10 minutos por PR para o Curate Loop.',
                        presets: [
                            { label: '🔴 Sem Curate (4,8 h)', values: { ErrosRecorrentes: 16, TaxaCuradoria: 20, HorasPorErro: 1.5 } },
                            { label: '🟡 Curate Parcial (12 h)', values: { ErrosRecorrentes: 16, TaxaCuradoria: 50, HorasPorErro: 1.5 } },
                            { label: '🟢 Curate Disciplinado (19,2 h)', values: { ErrosRecorrentes: 16, TaxaCuradoria: 80, HorasPorErro: 1.5 } }
                        ],
                        variables: [
                            { id: 'ErrosRecorrentes', name: 'Erros/correções recorrentes de IA por mês', defaultValue: 16, min: 2, max: 40, step: 2 },
                            { id: 'TaxaCuradoria', name: 'Erros convertidos em regra + teste no Curate (%)', defaultValue: 70, min: 10, max: 95, step: 5 },
                            { id: 'HorasPorErro', name: 'Horas médias gastas por correção + re-review', defaultValue: 1.5, min: 0.5, max: 4, step: 0.5 }
                        ],
                        chartConfig: { varyingVariableId: 'TaxaCuradoria', min: 10, max: 90, step: 10 },
                        evalFn: (v) => v.ErrosRecorrentes * (v.TaxaCuradoria / 100) * v.HorasPorErro,
                        liveEquationFn: (v, r) => `${v.ErrosRecorrentes} × ${v.TaxaCuradoria}% × ${v.HorasPorErro}h = ${r.toFixed(1)} horas/mês poupadas`,
                        noteFn: (v, r) => r >= 15
                            ? `🚀 Forte efeito composto (${r.toFixed(1)}h/mês recuperadas)! Seu Instruction File está virando um ativo estratégico vivo.`
                            : r >= 8
                                ? `✅ Bom ganho (${r.toFixed(1)}h/mês): aumente a disciplina de registrar aprendizados ao fechar cada PR.`
                                : `⚠️ Ganho ainda baixo (${r.toFixed(1)}h/mês): o time está pagando o mesmo retrabalho repetidas vezes sem alimentar o Curate Loop!`
                    }
                ],
                mastery: {
                    moduleTitle: 'As 5 Fases A·I·D·L·C, 4 Hábitos Perenes & Curate Loop',
                    feynmanExplanation: {
                        child: 'Quando você erra um passo numa receita de bolo, anota no caderninho ("colocar menos açúcar") — na próxima vez o bolo sai perfeito de primeira!',
                        teen: 'AIDLC são 5 etapas: Entender (Analyze), Bolas ideias (Ideate), Construir (Develop), Lançar (Launch) e Anotar o que aprendeu pra IA não errar de novo (Curate).',
                        college: 'O AI Development Life Cycle estende o SDLC tradicional incorporando engenharia de contexto e a fase Curate, na qual aprendizados operacionais retroalimentam continuamente artefatos de instrução e testes.',
                        expert: 'O diferencial estrutural do AIDLC é fechar o feedback loop sistêmico: a qualidade futura de geração torna-se função da curadoria disciplinada de contexto, invariantes e testes do repositório.'
                    },
                    mentalModels: [
                        {
                            title: 'A Roda de Juros Compostos do Curate Loop',
                            analogy: 'Sem Curate, cada sessão de IA começa do zero; com Curate, cada sessão começa dos ombros das anteriores.',
                            mapping: [
                                { source: 'Analyze + Ideate', target: 'Direção Certa', explanation: 'Evita velocidade alta no caminho errado.' },
                                { source: 'Develop + Launch', target: 'Entrega Verificada', explanation: 'Código pequeno, testado e observável em produção.' },
                                { source: 'Curate', target: 'Memória Institucional', explanation: 'Transforma dor de hoje em regra permanente de amanhã.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Velocidade sem direção é desperdício acelerado', explanation: 'Analyze e Ideate filtram o que realmente merece virar código.', whyItMatters: 'Impede fábricas de features inúteis.' },
                        { principle: 'O aprendizado precisa virar artefato', explanation: 'Dica dada só no chat evapora quando a janela fecha.', whyItMatters: 'Instruction Files persistem o conhecimento no Git.' },
                        { principle: 'Podar é tão importante quanto adicionar', explanation: 'Regras obsoletas confundem o modelo.', whyItMatters: 'Mantém o contexto afiado e livre de contradições.' }
                    ],
                    problemContext: {
                        theProblem: 'Equipes adotavam assistentes de IA de forma caótica, repetindo correções idênticas e perdendo consistência arquitetural.',
                        theOldWay: 'SDLC antigo ignorando IA ou uso ad-hoc de chat sem retroalimentação no repositório.',
                        theSolution: 'Adotar as 5 fases A·I·D·L·C com os 4 Hábitos Perenes e ritual explícito de Curate ao final de cada ciclo.',
                        paradigmShift: 'De "usar IA como autocomplete isolado" para "operar um ciclo vivo que melhora a cada PR".'
                    },
                    mechanics: [
                        {
                            phase: '1. Plano de Adoção em 5 Dias do AIDLC',
                            description: 'Dia 1: Criar Instruction File enxuto; Dia 2: Definir template curto de Analyze/Ideate; Dia 3: Exigir ACDD/Testes antes do código; Dia 4: Fatiar PRs pequenos para conter Verification Tax; Dia 5: Rodar o primeiro ritual de Curate.',
                            technicalDetails: 'Mantenha o Instruction File abaixo de 150 linhas com regras objetivas, exemplos de bom/mau padrão e comandos de validação.',
                            codeOrConfigExample: '# Curate Rule #14\n- Datas sempre armazenadas em UTC ISO-8601.\n- Validar via `npm run test:tz` antes de abrir PR.'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Squad de 6 devs implantando AIDLC em 1 semana num sistema legado de pagamentos',
                            inputs: [
                                { name: 'Dor Inicial', value: '18 comentários repetidos/semana em PRs' },
                                { name: 'Ação', value: 'Plano 5 dias + Curate Loop toda sexta' },
                                { name: 'Artefato', value: 'Instruction File de 95 linhas no Git' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Mapear Erros', action: 'Listaram os 10 erros que a IA mais repetia nos PRs.', result: 'Top 10 regras claras' },
                                { step: '2. Curar Instruções', action: 'Escreveram regras objetivas + 1 exemplo real de cada padrão.', result: 'Contexto instantâneo para agentes' },
                                { step: '3. Ritual Semanal', action: 'Na Retro, podavam regras antigas e promoviam 2 novas.', result: 'Comentários repetidos caíram 75%' }
                            ],
                            finalOutput: 'Queda de 75% nos comentários repetitivos de revisão e PRs 2x mais previsíveis em 3 semanas!',
                            businessImpact: 'Devs sêniores recuperaram 1 dia inteiro por semana antes gasto corrigindo o básico.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Curate significa copiar toda documentação da empresa para dentro do prompt.', reality: 'Instruções inchadas geram contradição e perda de foco do modelo.', howToAvoid: 'Guarde apenas regras de alto sinal (que mudam decisões reais) e faça faxina mensal.' }
                    ],
                    expertNuances: [
                        { nuance: 'Hierarquia de Curadoria: Linter > Teste > Instrução', scenario: 'Você percebe que a IA sempre erra formatação ou ordem de imports.', expertApproach: 'Não gaste tokens no Instruction File com o que um linter/formatter resolve deterministicamente! Reserve o Instruction File para decisões semânticas e arquiteturais.' }
                    ],
                    activeRecall: [
                        { question: 'Quais são as 5 fases do ciclo AIDLC e qual delas representa o grande diferencial da era IA?', hint: 'A · I · D · L · C.', answer: '**Analyze, Ideate, Develop, Launch e Curate**. A fase **Curate** é o grande diferencial: retroalimenta o Instruction File e testes com cada aprendizado, gerando ganho composto.' },
                        { question: 'Quando uma regra deve virar linter/teste em vez de ficar apenas escrita no Instruction File?', hint: 'Determinístico vs. probabilístico.', answer: 'Sempre que puder ser verificada **automaticamente de forma determinística** (estilo, tipos, contratos, regras de negócio testáveis). Deixe no Instruction File orientações de contexto e arquitetura.' }
                    ]
                }
            },
            {
                id: 'aidlc-mod-acdd-mutation',
                title: 'Context Engineering, ACDD (Given/When/Then) & Mutation Score',
                executiveSummary: 'Por que cobertura de linhas (Code Coverage) mente quando a IA escreve testes — e como combinar Context Engineering, ACDD (Given/When/Then) e Mutation Score garante testes que realmente protegem o produto.',
                didacticExplanation: 'Se você pedir para uma IA "crie testes para atingir 90% de cobertura", ela pode escrever testes rasos que executam o código sem checar nada importante (teatro de testes). ACDD força cenários de negócio reais (`Given/When/Then`) e o **Mutation Score** injeta defeitos propositais no código para provar se os testes realmente pegam bugs!',
                coreUseCases: [
                    'Substituir prompts vagos por cenários `Given/When/Then` claros que PO, QA e agente entendem igual.',
                    'Auditar a qualidade real de suítes de testes geradas por IA usando Mutation Testing.',
                    'Estruturar o contexto mínimo de domínio (glossário, invariantes, exemplos) antes de gerar código.'
                ],
                implementationBottlenecks: [
                    'Rodar Mutation Testing no monorepo inteiro em todo commit (fica lento — rode no diff do PR!).',
                    'Deixar a IA gerar código E testes na mesma passada sem validar as asserções humanas.'
                ],
                successMetrics: [
                    'Mutation Score acima de 80% nos módulos críticos de regra de negócio.',
                    'Queda drástica de regressões silenciosas mesmo com alto volume de código assistido por IA.'
                ],
                tradeOffs: [
                    { factor: 'Mutation Score no Diff vs. Line Coverage Global', advantage: 'Mutation Score mede poder real de detecção de defeitos, eliminando testes vazios.', disadvantage: 'Consome mais CPU — por isso deve rodar de forma incremental apenas nos arquivos alterados.' }
                ],
                failureCases: [
                    { scenario: 'Serviço tinha 94% de line coverage gerada por IA, mas quebrou o cálculo de juros em produção.', failureReason: 'Os testes apenas chamavam a função e validavam `expect(result).toBeDefined()`, sem validar o valor correto.', prevention: 'Aplicar ACDD com valores explícitos + Mutation Testing no diff (teria acusado Mutation Score de 18%!).' }
                ],
                readinessChecklist: [
                    { check: 'Nossos critérios de aceite usam exemplos concretos Given/When/Then antes do código?', rationale: 'Elimina interpretações ambíguas do agente.' },
                    { check: 'Validamos se os testes gerados por IA realmente falham quando quebramos uma regra de negócio?', rationale: 'Um teste que nunca falha não protege nada.' }
                ],
                antipatterns: [
                    'Celebrar 95% de Code Coverage sem conferir a força das asserções.',
                    'Mockar a própria lógica de negócio dentro do teste só para fazê-lo passar.'
                ],
                expertInsights: [
                    'Teste de sanidade instantâneo (sem ferramenta extra): **altere um sinal (`>` para `>=` ou `+` para `-`) no código gerado pela IA — se a suíte continuar verde, seus testes estão fracos!**'
                ],
                metricFormulas: [
                    {
                        name: 'Eficácia Real da Suíte de Testes (Mutation Score)',
                        formulaExpression: '(MutantesMortos ÷ TotalMutantes) × 100%',
                        unit: '% mutation score',
                        explanation: 'Mede o percentual de bugs artificiais ("mutantes", como inverter `>` para `<` ou apagar uma condição) que sua suíte de testes consegue detectar e derrubar.',
                        applicationContext: 'Use ao auditar módulos críticos gerados ou testados por IA para separar testes de verdade de "teatro de cobertura".',
                        presets: [
                            { label: '🔴 Teatro de Testes (30%)', values: { MutantesMortos: 30, TotalMutantes: 100 } },
                            { label: '🟡 Cobertura Média (65%)', values: { MutantesMortos: 65, TotalMutantes: 100 } },
                            { label: '🟢 Suíte Blindada (88%)', values: { MutantesMortos: 88, TotalMutantes: 100 } }
                        ],
                        variables: [
                            { id: 'MutantesMortos', name: 'Mutantes detectados (testes falharam como esperado)', defaultValue: 82, min: 10, max: 100, step: 2 },
                            { id: 'TotalMutantes', name: 'Total de mutantes válidos injetados no módulo', defaultValue: 100, min: 50, max: 100, step: 10 }
                        ],
                        chartConfig: { varyingVariableId: 'MutantesMortos', min: 20, max: 100, step: 10 },
                        evalFn: (v) => v.TotalMutantes > 0 ? Math.min(100, (v.MutantesMortos / v.TotalMutantes) * 100) : 0,
                        liveEquationFn: (v, r) => `(${v.MutantesMortos} ÷ ${v.TotalMutantes}) × 100% = ${r.toFixed(1)}% mutation score`,
                        noteFn: (v, r) => r >= 80
                            ? `✅ Suíte blindada (${r.toFixed(1)}%)! Seus testes realmente protegem as regras de negócio contra regressões de IA.`
                            : r >= 60
                                ? `⚠️ Proteção parcial (${r.toFixed(1)}%): inspecione os mutantes sobreviventes em bordas (<=, nulos, exceções) e fortaleça as asserções.`
                                : `🚨 Teatro de cobertura (${r.toFixed(1)}%)! A suíte passa mesmo com bugs óbvios no código — reescreva os testes a partir de cenários ACDD!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Context Engineering, ACDD (Given/When/Then) & Mutation Score',
                    feynmanExplanation: {
                        child: 'Para saber se um alarme de casa funciona mesmo, não basta ver se a luzinha está acesa — você precisa testar abrir a janela para ver se ele toca!',
                        teen: 'Code Coverage só diz se o teste passou pela linha; Mutation Score sabota o código de propósito pra ver se o teste realmente percebe o bug.',
                        college: 'ACDD (Acceptance Criteria Driven Development) formaliza comportamentos em cenários Given/When/Then que alimentam o Context Engineering, enquanto Mutation Testing valida a sensibilidade real das asserções.',
                        expert: 'Em engenharia assistida por LLM, Mutation Score incremental sobre o diff substitui line coverage como métrica de integridade, prevenindo falsos positivos de testes tautológicos gerados pela própria IA.'
                    },
                    mentalModels: [
                        {
                            title: 'Alarme Ligado (Coverage) vs. Teste de Intrusão (Mutation)',
                            analogy: 'Cobertura mede se você visitou o cômodo; Mutação mede se o sensor dispara quando algo muda.',
                            mapping: [
                                { source: 'Planta da Casa', target: 'Context Engineering', explanation: 'Invariantes, glossário e limites arquiteturais.' },
                                { source: 'Regras de Acesso', target: 'ACDD (Given/When/Then)', explanation: 'Comportamentos esperados com exemplos concretos.' },
                                { source: 'Simulação de Invasão', target: 'Mutation Testing', explanation: 'Injeta bugs reais para validar se o teste reage.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Cobertura de linha é condição necessária, nunca suficiente', explanation: 'Executar uma linha sem asserção forte não valida comportamento.', whyItMatters: 'Evita falsa sensação de segurança em código gerado por IA.' },
                        { principle: 'Exemplos concretos vencem adjetivos vagos', explanation: '`Given saldo=100, When saque=120, Then erro SaldoInsuficiente` elimina interpretação livre.', whyItMatters: 'Alinha negócio, QA e agente no mesmo contrato.' },
                        { principle: 'Mutation Testing incremental é rápido e cirúrgico', explanation: 'Rodar só nos arquivos alterados no PR leva segundos.', whyItMatters: 'Cabe perfeitamente no pipeline de CI.' }
                    ],
                    problemContext: {
                        theProblem: 'Agentes geravam testes com 90%+ de cobertura que passavam mesmo quando a lógica principal estava quebrada.',
                        theOldWay: 'Usar apenas `% de cobertura` como critério de qualidade no pipeline.',
                        theSolution: 'Combinar Context Engineering + cenários ACDD (`Given/When/Then`) + Mutation Score incremental no diff.',
                        paradigmShift: 'De "quantas linhas foram executadas?" para "quantos bugs reais nossa suíte consegue matar?".'
                    },
                    mechanics: [
                        {
                            phase: '1. Aplicar ACDD + Mutation Gate no PR',
                            description: '1) Escreva 3–5 cenários `Given/When/Then` com bordas; 2) Gere testes antes da implementação; 3) Implemente; 4) Rode Stryker / mutmut / PIT apenas no diff exigindo Mutation Score >= 80% no núcleo de negócio.',
                            technicalDetails: 'Concentre Mutation Testing em serviços de domínio (cálculo, permissão, faturamento), não em boilerplate de UI.',
                            codeOrConfigExample: 'Given pedido = R$ 200 e cupom = "VIP20" (ativo)\nWhen aplicarCupom()\nThen total = R$ 160 e desconto = R$ 40\n# Gate CI: npx stryker run --since=origin/main (min 80%)'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Auditoria de motor de precificação gerado com apoio de IA',
                            inputs: [
                                { name: 'Line Coverage Antes', value: '93% (falsa segurança)' },
                                { name: 'Mutation Score Antes', value: '34% (66 bugs passavam batido!)' },
                                { name: 'Ação', value: 'ACDD + 12 asserções de borda' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Rodar Mutação', action: 'Stryker injetou 100 mutantes no módulo de preço; 66 sobreviveram.', result: 'Revelou testes vazios' },
                                { step: '2. Aplicar ACDD', action: 'PO e QA adicionaram cenários de arredondamento, desconto zero e limite.', result: 'Regras de borda explícitas' },
                                { step: '3. Revalidar Gate', action: 'Agente fortaleceu asserções até matar 89/100 mutantes.', result: 'Mutation Score subiu para 89%' }
                            ],
                            finalOutput: 'Mutation Score saltou de 34% para 89%, pegando 4 bugs reais de arredondamento antes do deploy!',
                            businessImpact: 'Evitou perda direta de margem em promoções e elevou confiança do deploy contínuo.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Posso mandar a IA escrever o código e os testes juntos sem revisar as asserções.', reality: 'A IA tende a escrever testes que confirmam o que ela implementou, inclusive os bugs.', howToAvoid: 'Revise os cenários ACDD/testes antes da implementação e valide com Mutation Score.' }
                    ],
                    expertNuances: [
                        { nuance: 'Mutantes Equivalentes', scenario: 'Alguns poucos mutantes não mudam o comportamento observável do programa, impedindo 100%.', expertApproach: 'Nunca persiga 100% cegamente! **80%–85% em módulos de domínio** já representa excelência de classe mundial.' }
                    ],
                    activeRecall: [
                        { question: 'Por que 95% de Line Coverage em código gerado por IA pode ser uma armadilha?', hint: 'Executar linha ≠ validar resultado.', answer: 'Porque testes rasos podem percorrer 95% das linhas sem asserções fortes — eles passam mesmo se a lógica de negócio estiver invertida. O **Mutation Score** expõe essa fragilidade.' },
                        { question: 'Como tornar Mutation Testing viável em repositórios grandes?', hint: 'Não rode em tudo.', answer: 'Executando de forma **incremental apenas no diff do PR** e priorizando módulos críticos de regra de negócio.' }
                    ]
                }
            },
            {
                id: 'aidlc-mod-verification-tax',
                title: 'Verification Tax (DORA 2026), Scrum/Kanban & AIDLC vs. AWS AI-DLC',
                executiveSummary: 'Como evitar que o "Imposto de Verificação" (revisar avalanches de código gerado por IA) entupa o Kanban/Scrum — e entender as diferenças entre o AIDLC aberto e o AWS AI-DLC.',
                didacticExplanation: 'O relatório DORA expôs um paradoxo moderno: times com IA geram PRs muito mais rápido, mas o lead time trava na coluna de **Code Review**! Esse gargalo é o **Verification Tax**. A cura não é desligar a IA nem aprovar sem ler — é fatiar PRs pequenos, automatizar checks no pipeline e limitar o WIP de revisão.',
                coreUseCases: [
                    'Desentupir a coluna "In Review" que cresceu depois que a squad adotou agentes de código.',
                    'Adaptar ritos de Scrum (Refinamento, Daily, DoD) e Kanban (WIP limits) para o fluxo com IA.',
                    'Decidir entre o framework aberto AIDLC (agnóstico) e o blueprint corporativo AWS AI-DLC.'
                ],
                implementationBottlenecks: [
                    'Abrir PRs monstros de 1.500 linhas gerados em 5 minutos que ninguém consegue revisar de verdade ("LGTM por cansaço").',
                    'Manter WIP ilimitado na criação de código enquanto só 2 pessoas revisam.'
                ],
                successMetrics: [
                    'Verification Tax mantido abaixo de 20%–25% da capacidade total da squad.',
                    'PRs abaixo de 250 linhas com tempo médio de revisão inferior a 4 horas.'
                ],
                tradeOffs: [
                    { factor: 'AIDLC Aberto (aidlc.guru) vs. AWS AI-DLC', advantage: 'AIDLC aberto é leve, agnóstico de nuvem/IDE e fácil de encaixar no Scrum/Kanban atual.', disadvantage: 'AWS AI-DLC traz rituais mais prescritivos (Mob Elaboration/Construction) úteis para grandes enterprises AWS, porém mais pesados.' }
                ],
                failureCases: [
                    { scenario: 'Produtividade aparente de commits subiu 3x com IA, mas incidentes em produção dobraram e o Lead Time piorou.', failureReason: 'Verification Tax explodiu: revisores sêniores viraram gargalo e começaram a aprovar PRs gigantes sem leitura real.', prevention: 'Limitar tamanho de PR (≤ 250 linhas), colocar WIP limit em "In Review", automatizar lint/testes/auditor IA antes do humano.' }
                ],
                readinessChecklist: [
                    { check: 'Nossa coluna "In Review" tem limite de WIP explícito para não acumular PRs de IA?', rationale: 'Aplicar Lei de Little evita filas invisíveis de revisão.' },
                    { check: 'Nosso DoD inclui revisão humana consciente + verificação automatizada para código assistido por IA?', rationale: 'Previne o "LGTM por exaustão".' }
                ],
                antipatterns: [
                    'Medir sucesso de IA por "linhas de código geradas" em vez de Lead Time, taxa de falhas e valor entregue.',
                    'Tratar o revisor sênior como único filtro humano para código sem testes nem Spec.'
                ],
                expertInsights: [
                    'Se a IA aumentou sua velocidade de digitação em 5x, você precisa aumentar sua **capacidade de verificação automatizada** (Specs + Testes + Linters + Auditor) na mesma proporção — senão o gargalo só mudou de lugar.'
                ],
                metricFormulas: [
                    {
                        name: 'Capacidade Líquida sob Verification Tax (Revisão de Código IA)',
                        formulaExpression: 'HorasEquipe × (1 − PercentualVerificationTax ÷ 100)',
                        unit: 'horas líquidas/sprint',
                        explanation: 'Mostra quantas horas úteis sobram para evolução de produto na Sprint depois de descontar o "Verification Tax" (tempo gasto revisando, depurando e retrabalhando PRs gerados por IA).',
                        applicationContext: 'Use na Retrospectiva ou no acompanhamento de métricas DORA para equilibrar geração de código com automação de verificação e WIP de Review.',
                        presets: [
                            { label: '🟢 Fluxo Otimizado (15% Tax)', values: { HorasEquipe: 200, PercentualVerificationTax: 15 } },
                            { label: '🟡 Gargalo Moderado (30% Tax)', values: { HorasEquipe: 200, PercentualVerificationTax: 30 } },
                            { label: '🔴 Avalanche de PRs (55% Tax)', values: { HorasEquipe: 200, PercentualVerificationTax: 55 } }
                        ],
                        variables: [
                            { id: 'HorasEquipe', name: 'Capacidade total da squad na Sprint (horas)', defaultValue: 200, min: 80, max: 400, step: 20 },
                            { id: 'PercentualVerificationTax', name: 'Verification Tax (% do tempo em revisão/retrabalho IA)', defaultValue: 25, min: 5, max: 65, step: 5 }
                        ],
                        chartConfig: { varyingVariableId: 'PercentualVerificationTax', min: 5, max: 65, step: 10 },
                        evalFn: (v) => v.HorasEquipe * (1 - v.PercentualVerificationTax / 100),
                        liveEquationFn: (v, r) => `${v.HorasEquipe}h × (1 − ${v.PercentualVerificationTax}%) = ${r.toFixed(0)} horas líquidas/sprint`,
                        noteFn: (v, r) => v.PercentualVerificationTax <= 20
                            ? `🚀 Fluxo saudável (${r.toFixed(0)}h líquidas)! Verificação automatizada + PRs pequenos estão mantendo o Verification Tax sob controle.`
                            : v.PercentualVerificationTax <= 35
                                ? `⚠️ Atenção (${v.PercentualVerificationTax}% de imposto): reduza tamanho dos PRs, use ACDD e limite o WIP na coluna de Review.`
                                : `🚨 Gargalo severo (${v.PercentualVerificationTax}% consumido em revisão)! Pare de gerar PRs gigantes — invista em testes/auditoria automática e WIP de Review!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Verification Tax (DORA 2026), Scrum/Kanban & AIDLC vs. AWS AI-DLC',
                    feynmanExplanation: {
                        child: 'Se uma máquina faz 100 brinquedos por minuto, mas só uma pessoa confere se eles não soltam peças, forma uma montanha de brinquedos parados na mesa dela!',
                        teen: 'Verification Tax é o tempo gasto conferindo código que a IA gerou rápido demais. A solução é mandar pedaços menores e deixar testes automáticos conferirem o básico primeiro.',
                        college: 'O Verification Tax representa o custo crescente de revisão, validação e integração quando a taxa de geração de código por IA supera a capacidade de verificação humana; sua mitigação exige lotes pequenos, automação de qualidade e limites de WIP.',
                        expert: 'À luz da Teoria das Restrições e dos achados DORA, otimizar apenas codificação desloca o gargalo sistêmico para validação e integração. Controlar Verification Tax exige shift-left de Specs, gates automatizados e governança de fluxo (WIP).'
                    },
                    mentalModels: [
                        {
                            title: 'Teoria das Restrições na Era da IA: O Gargalo Mudou',
                            analogy: 'Alargar a entrada do funil sem alargar o gargalo só cria engarrafamento.',
                            mapping: [
                                { source: 'Entrada do Funil (5x)', target: 'Geração de Código por IA', explanation: 'Produz diffs enormes em minutos.' },
                                { source: 'Gargalo do Funil', target: 'Code Review & Validação', explanation: 'Onde o Verification Tax explode se não houver automação.' },
                                { source: 'Alívio do Gargalo', target: 'PR Pequeno + Gates + WIP Limit', explanation: 'Mantém fluxo rápido e alta confiabilidade.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Lote pequeno é o melhor antídoto para revisão', explanation: 'Um PR de 150 linhas é revisado em 10 min com rigor; um de 1.500 recebe "LGTM" cego.', whyItMatters: 'Mantém qualidade real sem travar o fluxo.' },
                        { principle: 'Máquinas verificam sintaxe e contrato; humanos verificam intenção', explanation: 'Não desperdice cérebro humano com o que CI + Auditor resolvem.', whyItMatters: 'Corta o Verification Tax pela metade.' },
                        { principle: 'Métricas de fluxo (DORA) vencem métricas de volume', explanation: 'Medir Lead Time e Change Failure Rate revela se a IA realmente ajudou.', whyItMatters: 'Evita otimização local ilusória.' }
                    ],
                    problemContext: {
                        theProblem: 'Equipes produziam muito mais código com IA, mas a coluna de Review travava e bugs vazavam para produção.',
                        theOldWay: 'Abrir PRs gigantes gerados de uma vez e depender só de revisão manual.',
                        theSolution: 'Limitar WIP de Review, quebrar em fatias pequenas, exigir gates automáticos e escolher o sabor certo de AIDLC.',
                        paradigmShift: 'De "gerar o máximo de código possível" para "otimizar o fluxo ponta a ponta até produção estável".'
                    },
                    mechanics: [
                        {
                            phase: '1. Três Alavancas Práticas Contra o Verification Tax',
                            description: '1) Regra de tamanho de PR (≤ 250 linhas por fatia); 2) WIP Limit na coluna "In Review" (máx. 2 itens/revisor); 3) Pre-review automático (CI + testes + Auditor IA) obrigatório antes de acionar humano.',
                            technicalDetails: 'Compare AIDLC Aberto (5 fases leves plugáveis em Scrum/Kanban) vs. AWS AI-DLC (ciclo mais estruturado com Mob Elaboration/Construction e Bolt iterations).',
                            codeOrConfigExample: 'Política de Fluxo IA:\n- PR <= 250 linhas | WIP In Review <= 3\n- CI + Mutation + Auditor IA verdes ANTES de pedir review humano'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Squad Kanban com 14 PRs parados em "In Review" após adoção massiva de IA',
                            inputs: [
                                { name: 'PR Médio Antes', value: '920 linhas · 3,5 dias em Review' },
                                { name: 'Verification Tax', value: '48% do tempo dos sêniores' },
                                { name: 'Intervenção', value: 'WIP Review=3 + PR<=250 + Auditor IA' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Estancar a Fila', action: 'Aplicaram regra "Stop Starting, Start Finishing" até zerar os 14 PRs.', result: 'Fila normalizada em 3 dias' },
                                { step: '2. Fatiar Entregas', action: 'Passaram a gerar 1 PR por fatia ACDD (média 180 linhas).', result: 'Review caiu para 2,5 horas' },
                                { step: '3. Gate Automático', action: 'CI + Auditor IA filtraram 70% dos apontamentos mecânicos.', result: 'Verification Tax caiu de 48% para 18%' }
                            ],
                            finalOutput: 'Tempo em Review caiu de 3,5 dias para 2,5 horas e Verification Tax despencou de 48% para 18%!',
                            businessImpact: 'Lead time real da squad melhorou 45% com queda simultânea de incidentes em produção.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Para acabar com o Verification Tax, basta deixar a IA aprovar e fazer merge automático de tudo.', reality: 'Aprovar sem verificação apenas troca o imposto de revisão por um imposto 10x maior de incidentes em produção.', howToAvoid: 'Reduza o imposto via lotes pequenos + automação rigorosa, nunca removendo a qualidade.' }
                    ],
                    expertNuances: [
                        { nuance: 'Quando escolher AIDLC Aberto vs. AWS AI-DLC', scenario: 'A diretoria pede um framework padrão de desenvolvimento com IA para a empresa.', expertApproach: 'Use **AIDLC Aberto** se você já roda Scrum/Kanban e quer evolução incremental sem atrito; avalie **AWS AI-DLC** em iniciativas greenfield enterprise que desejam sessões formais de Mob Elaboration/Construction.' }
                    ],
                    activeRecall: [
                        { question: 'O que é o Verification Tax (DORA 2026) e por que ele surge com a adoção de IA?', hint: 'Geração rápida × revisão humana.', answer: 'É o aumento do tempo e esforço gastos **revisando, validando e corrigindo código gerado por IA** quando a velocidade de geração supera a capacidade de verificação do time.' },
                        { question: 'Cite 3 medidas práticas para reduzir o Verification Tax no Scrum/Kanban.', hint: 'Tamanho, fila e automação.', answer: '1) **Fatiar PRs pequenos** (≤ 250 linhas), 2) **Limitar WIP** na coluna "In Review" e 3) **Automatizar a pré-revisão** com testes ACDD, linters e agente Auditor antes do humano.' }
                    ]
                }
            }
        ]
    };

    // =========================================================================
    // 3. DISCOVERY DE IA E AUTOMAÇÃO (FLOW MASTERMIND · RIC NEVES)
    // =========================================================================
    window.ENSINA_TUDO_CATALOG['discovery-ia-view'] = {
        themeColor: '#0d9488',
        icon: '🧭',
        kicker: 'Trilha Estruturada · Metodologia Prática de 3 Semanas (Flow Mastermind · Ric Neves)',
        subject: 'Discovery de IA e Automação',
        overview: 'Como conduzir um Discovery profissional de IA e Automação em 3 semanas que vende valor real para executivos: entrevista estruturada de 2h em 8 Blocos (B1..B8), a Regra dos 4 Números, Ficha de 22 Campos, cálculo auditável de Capacidade Liberada, Score Ponderado + Matriz 4 Quadrantes e Roadmap Executivo em 3 Ondas (90 dias).',
        corePhilosophy: 'Discovery de IA não é sair perguntando "onde podemos colocar um chatbot?". É mapear gargalos operacionais com dados concretos (4 números), quantificar capacidade liberada e priorizar automações que entregam ROI visível em 90 dias.',
        pillarsTitle: 'Pilares do Discovery de IA',
        pillarsBadge: '3 Semanas · 8 Blocos · 4 Números · 3 Ondas',
        pillars: [
            {
                badge: '🎙️ ENTREVISTA 2H (8 BLOCOS)',
                badgeBg: '#f0fdfa', badgeColor: '#0f766e',
                items: [
                    { title: 'Roteiro B1 a B8', desc: 'Da rotina real e entradas/saídas até sistemas, exceções, dores e volume.' },
                    { title: 'Regra dos 4 Números', desc: 'Volume/mês · Minutos padrão · Pessoas envolvidas · % de Exceções.' },
                    { title: 'Entrevistar Quem Executa', desc: 'Falar com a operação real (não só gerentes) revela os workarounds ocultos.' }
                ]
            },
            {
                badge: '📋 FICHA 22 CAMPOS & ROI',
                badgeBg: '#ecfdf5', badgeColor: '#047857',
                items: [
                    { title: 'Ficha Padronizada (22 Campos)', desc: 'Captura gatilho, dados, integrações, risco, exceções e dono do processo.' },
                    { title: 'Capacidade Liberada', desc: 'Traduz minutos repetitivos em horas/mês e R$ reais — sem promessas mágicas.' },
                    { title: 'Automação Direta vs. Exceções', desc: 'Separar o caminho feliz (80%) das exceções humanas (20%) evita projetos travados.' }
                ]
            },
            {
                badge: '🗺️ SCORE & ROADMAP 3 ONDAS',
                badgeBg: '#eff6ff', badgeColor: '#1d4ed8',
                items: [
                    { title: 'Score Ponderado (0–10)', desc: 'Avalia Impacto, Frequência, Prontidão de Dados e Facilidade sem achismo.' },
                    { title: 'Matriz 4 Quadrantes', desc: 'Separa Quick Wins imediatos, Projetos Estruturantes, Oportunistas e Descarte.' },
                    { title: 'Roadmap 90 Dias (3 Ondas)', desc: 'Onda 1 (Quick Wins 30d) → Onda 2 (Escala 60d) → Onda 3 (Transformação 90d).' }
                ]
            }
        ],
        modules: [
            {
                id: 'dia-mod-entrevista-4numeros',
                title: 'Entrevista 2h em 8 Blocos (B1–B8) & Regra dos 4 Números',
                executiveSummary: 'Como extrair processos reais e métricas confiáveis em uma única entrevista de 2 horas usando o roteiro B1..B8 e a Regra dos 4 Números (Volume, Minutos, Pessoas e % Exceções).',
                didacticExplanation: 'Quando você pergunta a um gestor "o que podemos automatizar?", ele responde com desejos vagos. Quando você senta 2 horas com quem opera o processo seguindo os 8 Blocos (B1..B8) e coleta os **4 Números** (Volume/mês, Minutos padrão, Pessoas e % Exceções), o business case nasce matemático e irrefutável.',
                coreUseCases: [
                    'Conduzir diagnósticos de IA em áreas administrativas, financeiras, jurídicas, atendimento ou operações.',
                    'Descobrir processos escondidos em planilhas, e-mails e "copia e cola" entre ERPs.',
                    'Quantificar rapidamente quanto vale em horas e reais resolver cada gargalo mapeado.'
                ],
                implementationBottlenecks: [
                    'Entrevistar apenas diretores que descrevem "como o processo deveria ser" em vez de "como realmente é".',
                    'Sair da entrevista cheio de histórias legais mas sem os 4 Números anotados.'
                ],
                successMetrics: [
                    '100% das oportunidades mapeadas com os 4 Números preenchidos e validados.',
                    'Identificação de 8 a 15 oportunidades concretas em apenas 1 semana de entrevistas.'
                ],
                tradeOffs: [
                    { factor: 'Entrevista Estruturada 2h vs. Formulário Assíncrono', advantage: 'Ao vivo (com compartilhamento de tela) você vê cliques, exceções e dores que ninguém escreve em formulário.', disadvantage: 'Exige agenda dedicada de 2h por processo-chave na Semana 1.' }
                ],
                failureCases: [
                    { scenario: 'Consultoria mandou um Google Forms para 50 colaboradores perguntando "qual processo você quer automatizar com IA?".', failureReason: 'Respostas genéricas ("quero IA para relatórios"), sem volumes, sem exceções e sem viabilidade.', prevention: 'Fazer entrevista guiada nos 8 Blocos pedindo "compartilhe sua tela e me mostre 1 caso real do começo ao fim".' }
                ],
                readinessChecklist: [
                    { check: 'A entrevista inclui quem executa o processo no dia a dia com tela compartilhada?', rationale: 'Ver 1 caso real vale mais que 10 páginas de fluxograma antigo.' },
                    { check: 'Saímos da reunião com Volume/mês, Minutos/caso, Pessoas e % Exceções anotados?', rationale: 'Sem os 4 Números não há cálculo confiável de ROI.' }
                ],
                antipatterns: [
                    'Falar de ferramentas ("vamos usar agente X ou n8n") durante a entrevista de Discovery.',
                    'Aceitar "acho que demora uns 2 minutos" sem cronometrar mentalmente um exemplo real na tela.'
                ],
                expertInsights: [
                    'A pergunta mágica da Semana 1: **"Mostre na sua tela o último caso que você fez hoje — e depois mostre o caso mais chato da semana passada."** Isso revela o caminho feliz e as exceções em 15 minutos!'
                ],
                metricFormulas: [
                    {
                        name: 'Capacidade Liberada Mensal (Regra dos 4 Números)',
                        formulaExpression: '(VolumeMes × MinutosPadrao ÷ 60) × CustoHora',
                        unit: 'R$/mês de capacidade',
                        explanation: 'Converte o volume mensal e o tempo gasto por execução em horas operacionais mensais e valor financeiro equivalente de capacidade liberada para a área.',
                        applicationContext: 'Use logo após a entrevista dos 8 Blocos para dimensionar o potencial econômico de cada oportunidade antes de priorizar o roadmap.',
                        presets: [
                            { label: '🟡 Processo Pequeno (R$ 2.125)', values: { VolumeMes: 100, MinutosPadrao: 15, CustoHora: 85 } },
                            { label: '🟢 Gargalo Médio (R$ 8.500)', values: { VolumeMes: 400, MinutosPadrao: 15, CustoHora: 85 } },
                            { label: '🚀 Alta Escala (R$ 25.500)', values: { VolumeMes: 1200, MinutosPadrao: 15, CustoHora: 85 } }
                        ],
                        variables: [
                            { id: 'VolumeMes', name: 'Volume mensal do processo (casos/mês)', defaultValue: 400, min: 50, max: 2000, step: 50 },
                            { id: 'MinutosPadrao', name: 'Minutos padrão por execução (min)', defaultValue: 15, min: 2, max: 60, step: 1 },
                            { id: 'CustoHora', name: 'Custo-hora médio da operação (R$/h)', defaultValue: 85, min: 30, max: 250, step: 5 }
                        ],
                        chartConfig: { varyingVariableId: 'VolumeMes', min: 100, max: 1600, step: 250 },
                        evalFn: (v) => (v.VolumeMes * v.MinutosPadrao / 60) * v.CustoHora,
                        liveEquationFn: (v, r) => `(${v.VolumeMes} × ${v.MinutosPadrao} min ÷ 60) × R$ ${v.CustoHora}/h = R$ ${Math.round(r).toLocaleString('pt-BR')}/mês`,
                        noteFn: (v, r) => r >= 10000
                            ? `🚀 Forte candidata a Onda 1 (R$ ${Math.round(r).toLocaleString('pt-BR')}/mês = ${((v.VolumeMes * v.MinutosPadrao) / 60).toFixed(0)}h/mês)! Valide % de exceções e prontidão de dados.`
                            : r >= 4000
                                ? `✅ Bom potencial (R$ ${Math.round(r).toLocaleString('pt-BR')}/mês = ${((v.VolumeMes * v.MinutosPadrao) / 60).toFixed(0)}h/mês): ótimo se a implementação for simples (Quick Win).`
                                : `⚠️ Potencial financeiro baixo (R$ ${Math.round(r).toLocaleString('pt-BR')}/mês): só priorize se houver ganho crítico de risco, SLA ou compliance.`
                    }
                ],
                mastery: {
                    moduleTitle: 'Entrevista 2h em 8 Blocos (B1–B8) & Regra dos 4 Números',
                    feynmanExplanation: {
                        child: 'Antes de inventar um robô para ajudar na casa, você observa qual tarefa toma mais tempo toda semana e conta quantas vezes ela acontece e quantos minutos leva.',
                        teen: 'Na entrevista de 2h você segue 8 blocos de perguntas e nunca sai sem os 4 Números: quantas vezes por mês, quantos minutos leva, quantas pessoas fazem e quantas vezes dá exceção.',
                        college: 'A estrutura em 8 Blocos (B1 Contexto → B8 Métricas/Dores) combinada à Regra dos 4 Números transforma relatos qualitativos da operação em insumos quantitativos auditáveis para modelagem de ROI.',
                        expert: 'O rigor do Discovery em 3 semanas depende de observação contextual direta com executores e parametrização mínima (Volume, Tempo Padrão, Headcount e Taxa de Exceção) antes de qualquer decisão tecnológica.'
                    },
                    mentalModels: [
                        {
                            title: 'Os 4 Números como Raio-X Financeiro do Processo',
                            analogy: 'Sem os 4 Números você tem opinião; com os 4 Números você tem um balanço operacional.',
                            mapping: [
                                { source: 'Volume × Minutos', target: 'Esforço Bruto (Horas/mês)', explanation: 'Revela o tamanho real do desperdício repetitivo.' },
                                { source: 'Pessoas Envolvidas', target: 'Impacto de Adoção & Gargalo', explanation: 'Mostra dispersão e risco de dependência de 1 pessoa.' },
                                { source: '% de Exceções', target: 'Teto de Automação Direta', explanation: 'Define o que o robô resolve sozinho vs. escala para humano.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Observe o processo real, não o processo imaginado', explanation: 'Fluxogramas de gaveta raramente refletem as gambiarras diárias.', whyItMatters: 'Evita automatizar um fluxo que ninguém usa.' },
                        { principle: 'Venda Capacidade Liberada, não "demissão"', explanation: 'Falar em liberar horas para trabalho estratégico conquista a colaboração da operação.', whyItMatters: 'Sem apoio de quem executa, o Discovery trava.' },
                        { principle: 'Problema primeiro, tecnologia depois', explanation: 'Muitas vezes uma integração simples resolve melhor que um agente complexo.', whyItMatters: 'Maximiza ROI e confiabilidade.' }
                    ],
                    problemContext: {
                        theProblem: 'Projetos de IA falhavam porque começavam pela ferramenta ("vamos fazer um agente") sem provar impacto real nem entender exceções.',
                        theOldWay: 'Brainstorms soltos com gestores gerando uma lista de desejos sem números.',
                        theSolution: 'Entrevista estruturada de 2h nos 8 Blocos (B1–B8) + coleta obrigatória da Regra dos 4 Números.',
                        paradigmShift: 'De "caçar uso para a IA" para "quantificar gargalos reais onde IA/automação paga a conta".'
                    },
                    mechanics: [
                        {
                            phase: '1. Os 8 Blocos da Entrevista de 2 Horas (B1..B8)',
                            description: 'B1: Papel & Objetivo · B2: Gatilho & Entradas · B3: Passo a Passo Real (na tela) · B4: Sistemas & Planilhas · B5: Decisões & Regras · B6: Exceções & Retrabalhos · B7: Os 4 Números · B8: Riscos, SLA & Sonho de Melhoria.',
                            technicalDetails: 'Reserve 15 min por bloco e valide os 4 Números no final com o entrevistado ("então são ~400 notas/mês a 15 min cada, certo?").',
                            codeOrConfigExample: 'Regra dos 4 Números:\n1. Volume/mês: 400 notas\n2. Minutos padrão: 15 min\n3. Pessoas: 3 analistas\n4. % Exceções: 18% (divergência fiscal)'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Discovery no setor de Contas a Pagar de uma distribuidora média',
                            inputs: [
                                { name: 'Entrevistada', value: 'Analista Sênior (2h com tela)' },
                                { name: '4 Números', value: '600 NFs/mês · 12 min · 2 pessoas · 15% exceções' },
                                { name: 'Custo-Hora', value: 'R$ 75/h' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Ver na Tela (B3)', action: 'Descobriram que 8 min eram só baixar PDF do e-mail e digitar no ERP.', result: 'Gargalo óbvio de extração' },
                                { step: '2. Mapear Exceções (B6)', action: '15% das NFs tinham imposto divergente e precisavam de aprovação fiscal.', result: 'Escopo claro para HITL' },
                                { step: '3. Calcular Capacidade (B7)', action: '600 × 12 ÷ 60 = 120h/mês → R$ 9.000/mês de capacidade (85% automatizável).', result: 'Business case aprovado na hora' }
                            ],
                            finalOutput: '102 horas/mês automatizáveis (R$ 7.650/mês) mapeadas em uma única reunião de 2 horas!',
                            businessImpact: 'Aprovação executiva imediata da Onda 1 sem precisar de meses de estudo.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Posso estimar os 4 Números de cabeça depois da reunião.', reality: 'Números não validados na hora com o dono do processo são contestados na apresentação para a diretoria.', howToAvoid: 'Confirme e anote os 4 Números ao vivo na frente do entrevistado.' }
                    ],
                    expertNuances: [
                        { nuance: 'Enquadramento Psicológico na Abertura', scenario: 'O analista fica com medo de ser substituído e esconde detalhes do processo.', expertApproach: 'Abra os primeiros 3 minutos dizendo: *"Nosso objetivo é tirar o trabalho repetitivo de copia-e-cola para você focar nas exceções e análises que só você sabe fazer."*' }
                    ],
                    activeRecall: [
                        { question: 'Quais são os 4 itens da "Regra dos 4 Números" no Discovery de IA?', hint: 'Quantidade, tempo, gente e desvios.', answer: '1) **Volume por mês**, 2) **Minutos padrão por execução**, 3) **Número de pessoas envolvidas** e 4) **Percentual (%) de exceções**.' },
                        { question: 'Por que você deve entrevistar quem executa o processo com tela compartilhada?', hint: 'Processo real vs. imaginado.', answer: 'Porque revela o **fluxo real** (planilhas paralelas, retrabalhos e exceções ocultas) que gestores e fluxogramas antigos não enxergam.' }
                    ]
                }
            },
            {
                id: 'dia-mod-ficha-excecoes',
                title: 'Ficha de 22 Campos & Automação Direta vs. Exceções',
                executiveSummary: 'Como consolidar cada oportunidade na Ficha de 22 Campos e separar com clareza o fluxo de automação direta (caminho feliz) das exceções que ficam com o humano (Human-in-the-Loop).',
                didacticExplanation: 'O erro nº 1 de automação é tentar automatizar 100% dos casos incluindo as exceções raríssimas — isso triplica o custo e faz o projeto atrasar meses. Ao preencher a **Ficha de 22 Campos**, você enxerga exatamente qual percentual roda direto (ex.: 80%) e desenha uma fila limpa de exceções para o humano resolver os 20% complexos.',
                coreUseCases: [
                    'Padronizar a comparação justa entre 15 oportunidades de áreas totalmente diferentes.',
                    'Evitar surpresas técnicas na implementação (falta de API, dados em imagem borrada, LGPD).',
                    'Desenhar o fluxo híbrido (IA faz 80% direto + tria os 20% de exceção para o especialista).'
                ],
                implementationBottlenecks: [
                    'Preencher só o "sonho" da Ficha e deixar em branco os campos de qualidade de dados, APIs e LGPD.',
                    'Prometer 100% de automação quando o processo tem 40% de exceções não padronizadas.'
                ],
                successMetrics: [
                    'Taxa de Automação Direta (STP — Straight-Through Processing) real acima de 70% nos quick wins.',
                    'Zero projetos travados no meio por bloqueio não mapeado de acesso, API ou compliance.'
                ],
                tradeOffs: [
                    { factor: 'Automatizar 80% (Caminho Feliz + Fila HITL) vs. Tentar 100%', advantage: '80% entrega valor em semanas com baixo risco e alta confiabilidade.', disadvantage: 'Exige desenhar uma tela/fila simples para o humano tratar os 20% restantes.' }
                ],
                failureCases: [
                    { scenario: 'Time passou 5 meses tentando criar regras para 30 exceções raras de contratos antigos.', failureReason: 'Não separaram caminho feliz (78% dos contratos) das exceções complexas (22%).', prevention: 'Usar a regra 80/20 na Ficha de 22 Campos: automatize o padrão primeiro e roteie exceções para revisão humana.' }
                ],
                readinessChecklist: [
                    { check: 'A Ficha de 22 Campos mapeou explicitamente fontes de dados, integrações, LGPD e dono do processo?', rationale: 'Evita surpresas bloqueadoras na Semana 3.' },
                    { check: 'Calculamos o volume real automatizável já descontando o % de exceções?', rationale: 'Mantém o ROI honesto e defensável diante do CFO.' }
                ],
                antipatterns: [
                    'Vender o ROI sobre 100% do volume sem descontar as exceções reais.',
                    'Tratar exceções como "problema para ver depois" em vez de desenhar o fallback humano.'
                ],
                expertInsights: [
                    'Se um processo tem **> 45% de exceções**, ele ainda não está maduro para automação plena — primeiro padronize o processo ou use **IA Copiloto** (assistindo o humano) em vez de automação autônoma!'
                ],
                metricFormulas: [
                    {
                        name: 'Volume Real Automatizável (Descontando Exceções)',
                        formulaExpression: 'VolumeMes × (1 − PercentualExcecoes ÷ 100)',
                        unit: 'casos/mês automatizáveis',
                        explanation: 'Calcula quantos casos mensais podem seguir em Automação Direta (Straight-Through Processing) após descontar o percentual real de exceções que exigirão intervenção humana.',
                        applicationContext: 'Use ao preencher a Ficha de 22 Campos para apresentar um ROI conservador, honesto e à prova de contestação do financeiro.',
                        presets: [
                            { label: '🟢 Processo Padronizado (15% exc.)', values: { VolumeMes: 500, PercentualExcecoes: 15 } },
                            { label: '🟡 Híbrido HITL (30% exc.)', values: { VolumeMes: 500, PercentualExcecoes: 30 } },
                            { label: '🔴 Caótico / Copiloto (55% exc.)', values: { VolumeMes: 500, PercentualExcecoes: 55 } }
                        ],
                        variables: [
                            { id: 'VolumeMes', name: 'Volume mensal total do processo (casos/mês)', defaultValue: 500, min: 100, max: 2000, step: 50 },
                            { id: 'PercentualExcecoes', name: 'Percentual de exceções que exigem humano (%)', defaultValue: 20, min: 0, max: 70, step: 5 }
                        ],
                        chartConfig: { varyingVariableId: 'PercentualExcecoes', min: 0, max: 70, step: 10 },
                        evalFn: (v) => v.VolumeMes * (1 - v.PercentualExcecoes / 100),
                        liveEquationFn: (v, r) => `${v.VolumeMes} × (1 − ${v.PercentualExcecoes}%) = ${Math.round(r)} casos/mês em automação direta`,
                        noteFn: (v, r) => v.PercentualExcecoes <= 25
                            ? `🚀 Excelente aderência (${Math.round(r)} casos/mês diretos = ${100 - v.PercentualExcecoes}%)! Candidata ideal a automação autônoma com fila de exceções.`
                            : v.PercentualExcecoes <= 45
                                ? `⚠️ Fluxo híbrido (${100 - v.PercentualExcecoes}% direto): automatize o caminho feliz e construa um painel claro de Human-in-the-Loop para os ${v.PercentualExcecoes}%.`
                                : `🚨 Exceções muito altas (${v.PercentualExcecoes}%)! Não tente automação ponta a ponta ainda — padronize o processo ou entregue um Copiloto para o analista!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Ficha de 22 Campos & Automação Direta vs. Exceções',
                    feynmanExplanation: {
                        child: 'Na fila do supermercado, o caixa rápido passa quem tem poucas compras diretas; quem tem um problema no código de barras vai para a atendente resolver!',
                        teen: 'A Ficha de 22 Campos é o prontuário completo da ideia: mostra dados, sistemas, riscos e quantos % o robô faz sozinho sem travar nas exceções.',
                        college: 'A Ficha de 22 Campos padroniza a avaliação técnica, operacional e de compliance das oportunidades, segregando Straight-Through Processing (STP) de fluxos assistidos (HITL).',
                        expert: 'Modelar explicitamente a fronteira entre STP e exceções na fase de Discovery previne o "vale da morte" de projetos de automação, calibrando arquitetura (autônoma vs. copiloto) e ROI realista.'
                    },
                    mentalModels: [
                        {
                            title: 'A Regra 80/20 da Automação Sustentável',
                            analogy: 'Automatizar os 80% padrão custa 20% do esforço; tentar automatizar os últimos 20% de exceção custa 80% do orçamento.',
                            mapping: [
                                { source: '80% Padrão', target: 'Automação Direta (STP)', explanation: 'Execução rápida, previsível e barata.' },
                                { source: '20% Exceções', target: 'Fila Human-in-the-Loop', explanation: 'IA prepara contexto e escala para decisão humana.' },
                                { source: 'Prontuário Completo', target: 'Ficha de 22 Campos', explanation: 'Revela bloqueios de API, dados e LGPD cedo.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'ROI conservador gera credibilidade executiva', explanation: 'Descontar exceções mostra maturidade e evita prometer o impossível.', whyItMatters: 'CFOs confiam em projeções realistas.' },
                        { principle: 'Dados e integrações definem a viabilidade real', explanation: 'Uma ideia brilhante sem acesso ao dado trava na Semana 1 do build.', whyItMatters: 'A Ficha de 22 Campos expõe isso antes de prometer prazo.' },
                        { principle: 'Nem tudo deve ser 100% autônomo', explanation: 'Quando há muitas exceções, um Copiloto entrega valor muito mais rápido.', whyItMatters: 'Escolhe o nível certo de automação.' }
                    ],
                    problemContext: {
                        theProblem: 'Times prometiam ROI sobre 100% do volume e só descobriam no meio do desenvolvimento que havia 35% de exceções e falta de API.',
                        theOldWay: 'Anotações soltas em slides bonitos sem checklist técnico-operacional.',
                        theSolution: 'Preencher a Ficha de 22 Campos para toda oportunidade e separar matematicamente Automação Direta vs. Exceções.',
                        paradigmShift: 'De "promessas genéricas de automação total" para "engenharia realista de fluxos híbridos".'
                    },
                    mechanics: [
                        {
                            phase: '1. Os 4 Grupos da Ficha de 22 Campos',
                            description: 'Grupo A (Identidade & Dono: 5 campos) · Grupo B (Os 4 Números & Capacidade: 6 campos) · Grupo C (Dados, Sistemas & Integrações: 6 campos) · Grupo D (Exceções, LGPD, Risco & Critério de Sucesso: 5 campos).',
                            technicalDetails: 'Qualquer campo de integração ou dado marcado como "desconhecido" vira item de validação obrigatória antes da Onda 1.',
                            codeOrConfigExample: 'Ficha #04 — Triagem de Sinistros:\n- Volume: 800/mês | Exceções: 22% | STP: 624/mês\n- Dados: PDF + API CRM | LGPD: CPF mascarado | Modo: Autônomo + Fila HITL'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Comparação de 2 processos candidatos à Onda 1 numa seguradora',
                            inputs: [
                                { name: 'Processo A', value: '600/mês · 15% exceções · API pronta' },
                                { name: 'Processo B', value: '900/mês · 55% exceções · sem API' },
                                { name: 'Decisão', value: 'Ficha 22 Campos desempata com dados' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Calcular STP Real', action: 'Processo A = 510 casos diretos; Processo B = 405 casos diretos (e exige RPA).', result: 'A vence em volume real!' },
                                { step: '2. Checar Riscos', action: 'Processo A tem API pronta e baixo risco; B tem alta variabilidade.', result: 'A = Quick Win em 3 semanas' },
                                { step: '3. Definir Arquitetura', action: 'A entra como Automação Autônoma (Onda 1); B vira Copiloto (Onda 2).', result: 'Entrega rápida e sem frustração' }
                            ],
                            finalOutput: 'Processo A gerou retorno em 21 dias; Processo B evitou 4 meses de projeto travado!',
                            businessImpact: 'Aumento imediato de credibilidade do programa de IA junto à diretoria.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Se o processo tem 30% de exceções, não vale a pena automatizar.', reality: 'Automatizar os outros 70% já libera a maior parte da capacidade — desde que a fila de exceções seja bem desenhada.', howToAvoid: 'Modele sempre o fluxo híbrido (STP + HITL) e calcule o retorno sobre o volume real automatizável.' }
                    ],
                    expertNuances: [
                        { nuance: 'A Exceção de Hoje é o Treino de Amanhã', scenario: 'A fila HITL começa recebendo 25% dos casos.', expertApproach: 'Logue cada decisão humana da fila HITL: em 60 dias você descobre os 2 padrões que representam metade das exceções e sobe o STP de 75% para 88%!' }
                    ],
                    activeRecall: [
                        { question: 'Por que tentar automatizar 100% de um processo (incluindo exceções raras) na Onda 1 é uma armadilha?', hint: 'Regra 80/20.', answer: 'Porque os últimos 20% de exceções concentram **80% da complexidade e do custo**, atrasando o ROI. Automatize o caminho feliz (STP) e crie uma fila **HITL** para exceções.' },
                        { question: 'O que fazer quando a Ficha de 22 Campos revela mais de 45% de exceções num processo?', hint: 'Autônomo vs. Copiloto.', answer: 'Não tente automação ponta a ponta ainda: primeiro **padronize o processo** ou entregue uma solução de **IA Copiloto** assistindo o analista.' }
                    ]
                }
            },
            {
                id: 'dia-mod-score-roadmap',
                title: 'Score Ponderado, Matriz 4 Quadrantes & Roadmap 3 Ondas (90 Dias)',
                executiveSummary: 'Como ranquear todas as Fichas de 22 Campos sem politização usando Score Ponderado, posicionar na Matriz 4 Quadrantes e fechar um Roadmap Executivo de 90 dias em 3 Ondas.',
                didacticExplanation: 'Na Semana 3 do Discovery, você terá 10 a 15 boas ideias na mesa e todos os diretores vão querer a sua primeiro. O **Score Ponderado** (Impacto 40% + Frequência 30% + Prontidão de Dados 20% + Facilidade 10%) + **Matriz 4 Quadrantes** transforma a priorização em uma decisão executiva objetiva — saindo com um plano de 3 Ondas em 90 dias.',
                coreUseCases: [
                    'Apresentar um Business Case executivo claro na Semana 3 do Discovery de IA.',
                    'Alinhar diretoria, TI e áreas de negócio sobre o que entra nos primeiros 30 dias (Quick Wins).',
                    'Construir um backlog de automação que se autofinancia (Onda 1 paga Onda 2 e Onda 3).'
                ],
                implementationBottlenecks: [
                    'Escolher um projeto gigante e complexo como Onda 1 e ficar 4 meses sem entregar resultado visível.',
                    'Definir pesos subjetivos sem validar os critérios de Score com o patrocinador executivo.'
                ],
                successMetrics: [
                    'Primeiro Quick Win rodando em produção e gerando valor medido em até 30 dias.',
                    'Aprovação do Roadmap de 90 dias em uma única reunião executiva de 60 minutos.'
                ],
                tradeOffs: [
                    { factor: 'Começar por Quick Wins (Onda 1) vs. Projeto Transformacional', advantage: 'Quick Wins provam valor em 30 dias, ganham confiança da liderança e financiam a Onda 2.', disadvantage: 'Exige segurar a ansiedade por projetos "megalomaníacos" no primeiro mês.' }
                ],
                failureCases: [
                    { scenario: 'Comitê escolheu como 1º projeto um "Agente Omnichannel integrado a 5 sistemas legados sem API".', failureReason: 'Ignoraram Prontidão de Dados e Facilidade no Score — entraram direto num projeto de Onda 3 sem maturidade.', prevention: 'Exigir na Onda 1 apenas iniciativas do quadrante Quick Win (Alto Impacto + Alta Prontidão/Facilidade).' }
                ],
                readinessChecklist: [
                    { check: 'A Onda 1 (0–30 dias) contém 1 a 2 Quick Wins com dados prontos e dono comprometido?', rationale: 'Entrega vitória rápida e cria tração política.' },
                    { check: 'Cada Onda tem métrica de sucesso clara (horas liberadas, SLA ou R$) e data de revisão?', rationale: 'Garante governança real nos 90 dias.' }
                ],
                antipatterns: [
                    'Aprovar 10 projetos em paralelo na Onda 1 e não terminar nenhum.',
                    'Apresentar apenas arquitetura técnica na reunião final em vez de capacidade liberada, riscos e 3 Ondas.'
                ],
                expertInsights: [
                    'Segredo de apresentação executiva: **mostre primeiro o ganho acumulado em 90 dias (horas e R$), depois a Matriz 4 Quadrantes e só então o Roadmap das 3 Ondas** — executivos compram clareza de retorno e baixo risco inicial.'
                ],
                metricFormulas: [
                    {
                        name: 'Score Ponderado de Priorização de Oportunidade de IA',
                        formulaExpression: '(Impacto × 0,4) + (Frequencia × 0,3) + (ProntidaoDados × 0,2) + (Facilidade × 0,1)',
                        unit: 'pts (0–10)',
                        explanation: 'Ranqueia objetivamente cada oportunidade de IA combinando peso de Impacto no Negócio (40%), Frequência/Volume (30%), Prontidão de Dados/APIs (20%) e Facilidade de Implementação (10%).',
                        applicationContext: 'Use na Semana 3 do Discovery para classificar as Fichas de 22 Campos e definir matematicamente o que entra na Onda 1, Onda 2 ou Onda 3.',
                        presets: [
                            { label: '🟢 Onda 1 · Quick Win (8,5 pts)', values: { Impacto: 9, Frequencia: 9, ProntidaoDados: 8, Facilidade: 6 } },
                            { label: '🟡 Onda 2 · Estruturante (6,8 pts)', values: { Impacto: 8, Frequencia: 7, ProntidaoDados: 5, Facilidade: 5 } },
                            { label: '🔴 Estacionar / Descartar (4,1 pts)', values: { Impacto: 5, Frequencia: 4, ProntidaoDados: 3, Facilidade: 3 } }
                        ],
                        variables: [
                            { id: 'Impacto', name: 'Impacto no Negócio / ROI (1–10 · peso 40%)', defaultValue: 8, min: 1, max: 10, step: 1 },
                            { id: 'Frequencia', name: 'Frequência / Volume Operacional (1–10 · peso 30%)', defaultValue: 9, min: 1, max: 10, step: 1 },
                            { id: 'ProntidaoDados', name: 'Prontidão de Dados & APIs (1–10 · peso 20%)', defaultValue: 7, min: 1, max: 10, step: 1 },
                            { id: 'Facilidade', name: 'Facilidade Técnica & Baixo Risco (1–10 · peso 10%)', defaultValue: 7, min: 1, max: 10, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'Impacto', min: 1, max: 10, step: 1 },
                        evalFn: (v) => v.Impacto * 0.4 + v.Frequencia * 0.3 + v.ProntidaoDados * 0.2 + v.Facilidade * 0.1,
                        liveEquationFn: (v, r) => `(${v.Impacto}×0,4) + (${v.Frequencia}×0,3) + (${v.ProntidaoDados}×0,2) + (${v.Facilidade}×0,1) = ${r.toFixed(1)} pts`,
                        noteFn: (v, r) => r >= 7.5
                            ? `🚀 Onda 1 — Quick Win Prioritário (${r.toFixed(1)}/10)! Alto retorno e viabilidade comprovada para os primeiros 30 dias.`
                            : r >= 5.5
                                ? `⚠️ Onda 2 — Projeto Estruturante (${r.toFixed(1)}/10): bom potencial, mas prepare dados/integrações antes de iniciar o build.`
                                : `🚨 Baixa Prioridade (${r.toFixed(1)}/10): estacione no backlog futuro ou descarte para não drenar energia da squad!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Score Ponderado, Matriz 4 Quadrantes & Roadmap 3 Ondas (90 Dias)',
                    feynmanExplanation: {
                        child: 'Se você tem 10 tarefas para arrumar o quarto, primeiro faz as mais fáceis que já deixam tudo muito mais bonito em 10 minutos — depois parte para a faxina pesada!',
                        teen: 'O Score dá uma nota justa de 0 a 10 para cada ideia; a Matriz separa o que dá resultado rápido (Quick Win) e o Roadmap organiza tudo em 3 Ondas de 30, 60 e 90 dias.',
                        college: 'A modelagem multicritério (Score Ponderado) associada à Matriz Impacto × Viabilidade elimina vieses hierárquicos na priorização, estruturando um portfólio faseado em 3 ondas de entrega contínua.',
                        expert: 'Um Roadmap de IA de 90 dias bem sequenciado usa a Onda 1 (Quick Wins de alta prontidão) para construir confiança institucional e infraestrutura reutilizável que destrava as Ondas 2 e 3.'
                    },
                    mentalModels: [
                        {
                            title: 'A Escada das 3 Ondas (30 · 60 · 90 Dias)',
                            analogy: 'Cada onda financia e prepara o terreno técnico da próxima.',
                            mapping: [
                                { source: 'Onda 1 (Dias 1–30)', target: 'Quick Wins (Score ≥ 7,5)', explanation: 'Prova valor rápido com dados já prontos.' },
                                { source: 'Onda 2 (Dias 31–60)', target: 'Escala & Integrações', explanation: 'Conecta sistemas e expande fluxos híbridos.' },
                                { source: 'Onda 3 (Dias 61–90)', target: 'Transformação Estruturante', explanation: 'Orquestração multi-área com governança madura.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Critério explícito desarma disputa política', explanation: 'Quando todos concordam nos pesos do Score antes de pontuar, o ranking é aceito.', whyItMatters: 'Acelera decisão da diretoria.' },
                        { principle: 'Vitória rápida em 30 dias sustenta o patrocínio', explanation: 'Projetos longos sem entrega perdem apoio no 2º mês.', whyItMatters: 'Protege o orçamento do programa de IA.' },
                        { principle: 'Foco vence paralelismo excessivo', explanation: 'Entregar 2 automações em produção vale mais que 8 protótipos inacabados.', whyItMatters: 'Gera retorno real mensurável.' }
                    ],
                    problemContext: {
                        theProblem: 'Descobriam 15 boas oportunidades de IA, mas a diretoria travava sem saber por onde começar ou escolhia o projeto mais arriscado.',
                        theOldWay: 'Decisão pela voz mais alta na sala ("HiPPO") sem critérios claros.',
                        theSolution: 'Score Ponderado + Matriz 4 Quadrantes + Roadmap Executivo em 3 Ondas de 90 dias.',
                        paradigmShift: 'De "lista de desejos sem dono" para "portfólio executivo autofinanciável de 90 dias".'
                    },
                    mechanics: [
                        {
                            phase: '1. Montar a Reunião de Fechamento da Semana 3',
                            description: '1) Pontue todas as Fichas no Score Ponderado; 2) Plote na Matriz 4 Quadrantes (Impacto × Prontidão/Facilidade); 3) Selecione no máx. 2 Quick Wins para Onda 1, 2–3 itens para Onda 2 e 1–2 apostas para Onda 3.',
                            technicalDetails: 'Feche cada item da Onda 1 com: Dono do Negócio, Capacidade Liberada Esperada, Critério de Sucesso e Data de Go-Live.',
                            codeOrConfigExample: 'Roadmap 90d:\n- Onda 1 (d30): Triagem NFs (Score 8.7 · 102h/mês)\n- Onda 2 (d60): Conciliação Bancária (Score 7.4 · 140h/mês)\n- Onda 3 (d90): Agente Pré-Venda CRM (Score 6.9 · +12% conv.)'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Fechamento de Discovery de 3 semanas com 12 processos mapeados em empresa de serviços',
                            inputs: [
                                { name: 'Oportunidades', value: '12 Fichas de 22 Campos completas' },
                                { name: 'Potencial Total', value: '680 horas/mês mapeadas' },
                                { name: 'Foco Onda 1', value: 'Top 2 Quick Wins (210h/mês)' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Aplicar Score', action: 'Comitê validou os pesos (40/30/20/10) e pontuou os 12 processos.', result: 'Consenso sem atrito político' },
                                { step: '2. Plotar 4 Quadrantes', action: '2 processos ficaram em Quick Win; 3 em Estruturantes; 4 em Oportunistas; 3 descartados.', result: 'Clareza visual imediata' },
                                { step: '3. Assinar 3 Ondas', action: 'Diretoria aprovou orçamento da Onda 1 com meta de 210h/mês em 30 dias.', result: 'Execução iniciada na segunda-feira' }
                            ],
                            finalOutput: 'Roadmap de 90 dias aprovado em 45 minutos com payback projetado de 2,1 meses!',
                            businessImpact: 'A Onda 1 entregou 195h/mês reais no Dia 28 e destravou o investimento das Ondas 2 e 3.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Posso pular o Score porque "já está óbvio qual projeto fazer primeiro".', reality: 'O "óbvio" do gestor muitas vezes tem dados ruins ou 50% de exceções escondidas.', howToAvoid: 'Sempre passe todas as Fichas pelo Score Ponderado — o resultado quase sempre traz uma surpresa valiosa.' }
                    ],
                    expertNuances: [
                        { nuance: 'Trava de Prontidão de Dados', scenario: 'Um processo tira 10 em Impacto e 10 em Frequência (7,0 pts), mas tira 1 em Prontidão de Dados.', expertApproach: 'Nunca coloque um item com `ProntidaoDados <= 3` na Onda 1! Crie primeiro uma tarefa preparatória de dados na Onda 1 para ele entrar limpo na Onda 2.' }
                    ],
                    activeRecall: [
                        { question: 'Quais são os 4 critérios clássicos do Score Ponderado no Discovery de IA?', hint: 'Valor, repetição, base técnica e esforço.', answer: '**Impacto no Negócio (40%)**, **Frequência/Volume (30%)**, **Prontidão de Dados & APIs (20%)** e **Facilidade/Baixo Risco (10%)**.' },
                        { question: 'Por que a Onda 1 (0–30 dias) deve focar em Quick Wins em vez do projeto mais ambicioso?', hint: 'Tração e credibilidade.', answer: 'Porque entregar valor mensurável em 30 dias comprova o ROI, constrói confiança da liderança e **autofinancia** as Ondas 2 e 3.' }
                    ]
                }
            }
        ]
    };
})();
