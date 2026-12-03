// Dados Oficiais de Imersão "Ensina-Tudo Studio" — Lote 1B: Product Owner, Métricas C-Level & Product Discovery
(function () {
    window.ENSINA_TUDO_CATALOG = window.ENSINA_TUDO_CATALOG || {};

    // =========================================================================
    // 3. PRODUCT OWNER (VALOR > OUTPUT · LEAN INCEPTION · OST · PBB · BDD)
    // =========================================================================
    window.ENSINA_TUDO_CATALOG['po-view'] = {
        themeColor: '#2563eb',
        icon: '🧑‍💼',
        kicker: 'Trilha Estruturada · Product Ownership de Alta Performance',
        subject: 'Product Owner (Valor > Output)',
        overview: 'O Product Owner de alta performance não é um "anotador de pedidos" nem gerente de fábrica de features: é o guardião do valor de negócio e do cliente, conectando estratégia, Discovery contínuo, fatiamento inteligente e priorização econômica.',
        corePhilosophy: 'Entregar mais código (Output) que ninguém usa é o desperdício mais caro da engenharia. Maximize impacto real no comportamento do usuário e nos resultados do negócio (Outcome) através de ciclos curtos de hipótese, fatiamento vertical e critérios testáveis.',
        pillarsTitle: 'Pilares do Product Ownership Moderno',
        pillarsBadge: 'Do Discovery Estratégico ao Backlog Executável',
        pillars: [
            {
                badge: '🧭 VISÃO & DISCOVERY',
                badgeBg: '#eff6ff', badgeColor: '#1d4ed8',
                items: [
                    { title: 'Outcome > Output', desc: 'Medir sucesso pela mudança de resultado no cliente/negócio, nunca por quantidade de cards.' },
                    { title: 'Lean Inception (5 Dias)', desc: 'Alinhar o menor MVP viável (Visão, É/Não Faz, Personas, Sequenciador e Canvas MVP).' },
                    { title: 'Continuous Discovery (OST)', desc: 'Conectar Meta → Oportunidades reais de entrevistas → Soluções → Experimentos.' }
                ]
            },
            {
                badge: '📦 BACKLOG & FATIAMENTO',
                badgeBg: '#ecfdf5', badgeColor: '#047857',
                items: [
                    { title: 'Story Mapping (Jeff Patton)', desc: 'Mapa 2D da jornada do usuário para fatiar Releases horizontais que geram valor real.' },
                    { title: 'PBB (Fábio Aguiar)', desc: 'Transformar Problemas e Features em PBIs finos e prontos para o time.' },
                    { title: 'SPIDR & INVEST', desc: 'Fatiar histórias verticalmente (Spike, Paths, Interface, Data, Rules) em fatias pequenas.' }
                ]
            },
            {
                badge: '⚖️ DECISÃO & QUALIDADE',
                badgeBg: '#f5f3ff', badgeColor: '#6d28d9',
                items: [
                    { title: 'Priorização Econômica', desc: 'Usar WSJF (Custo do Atraso ÷ Tamanho) e RICE em vez de "quem grita mais alto" (HiPPO).' },
                    { title: 'Roadmap Now / Next / Later', desc: 'Comunicar direção por objetivos sem cair na armadilha de datas rígidas para o futuro distante.' },
                    { title: 'Critérios BDD (Gherkin)', desc: 'Especificar exemplos reais em Dado / Quando / Então eliminando ambiguidades.' }
                ]
            }
        ],
        modules: [
            {
                id: 'po-mod-valor-wsjf',
                title: 'De Anotador de Pedidos a Maximizador de Valor (Outcome & WSJF)',
                executiveSummary: 'Como sair do papel passivo de "tirador de pedidos" de stakeholders, dizer "não" com argumentos econômicos (Custo do Atraso / WSJF) e focar o backlog no que realmente move o ponteiro do negócio.',
                didacticExplanation: 'O maior inimigo de um Product Owner é um backlog inflado com 300 desejos sem prioridade econômica. Quando você passa a ordenar por Custo do Atraso dividido pelo Tamanho (WSJF) e medir Outcomes, o time entrega 3× mais impacto construindo menos código.',
                coreUseCases: [
                    'POs pressionados por 5 diretorias diferentes onde "tudo é prioridade máxima".',
                    'Times entregando muitas features sem conseguir provar retorno financeiro ou adoção.',
                    'Alinhamento executivo de backlog com critérios transparentes e auditáveis.'
                ],
                implementationBottlenecks: [
                    'PO sem autonomia real para dizer "não" ou reordenar o Product Backlog.',
                    'Decisões guiadas por HiPPO (opinião da pessoa mais bem paga na sala) sem dados.',
                    'Backlog usado como cemitério de desejos com itens de 2 anos atrás.'
                ],
                successMetrics: [
                    'Aumento da taxa de adoção das features lançadas (>60% usadas ativamente).',
                    'Redução de itens "lixo" no backlog (<60 itens ativos e revisados).',
                    'Decisões de priorização rastreáveis por impacto esperado vs. esforço.'
                ],
                tradeOffs: [
                    { factor: 'Priorização por WSJF (Custo do Atraso ÷ Tamanho)', advantage: 'Favorece entregas pequenas de altíssimo valor imediato (quick wins econômicos).', disadvantage: 'Requer alinhamento rápido de escala relativa com stakeholders.' },
                    { factor: 'Atender Pedidos por Ordem de Chegada (FIFO)', advantage: 'Zero esforço político na hora de receber pedidos.', disadvantage: 'Bloqueia oportunidades milionárias atrás de pedidos triviais.' }
                ],
                failureCases: [
                    { scenario: 'PO aceitou todos os pedidos de 4 gerentes para agradar a todos e colocou tudo na Sprint.', failureReason: 'Falta de coragem para priorizar e ausência de critério transparente de Custo do Atraso.', prevention: 'Apresentar a matriz WSJF aberta: para entrar item A agora, qual item B sai da fila?' }
                ],
                readinessChecklist: [
                    { check: 'Cada item no topo do Product Backlog declara claramente qual Outcome quer mover?', rationale: 'Feature sem hipótese de impacto vira fábrica de código.' },
                    { check: 'Você consegue dizer "não" ou "agora não" mostrando o Custo do Atraso de cada opção?', rationale: 'Troca discussão política por decisão econômica objetiva.' }
                ],
                antipatterns: [
                    'Atuar como Proxy PO (mero mensageiro sem poder de decisão).',
                    'Medir performance do PO por quantidade de histórias escritas ou entregues.'
                ],
                expertInsights: [
                    'Dizer "sim" para tudo é na prática dizer "não" para o que realmente importa!',
                    'No WSJF, dividir uma iniciativa gigante em uma fatia 3× menor triplica imediatamente sua prioridade econômica.'
                ],
                metricFormulas: [
                    {
                        name: 'Priorização Econômica WSJF (Cost of Delay ÷ Tamanho)',
                        formulaExpression: '(ValorNegocio + UrgenciaTempo + ReducaoRisco) / Tamanho',
                        unit: 'pontos WSJF',
                        explanation: 'Calcula o retorno econômico por unidade de esforço (escala Fibonacci 1–13). Quanto maior o WSJF, mais dinheiro você perde se atrasar este item!',
                        applicationContext: 'Use ao vivo com stakeholders para ordenar o Top 5 do backlog sem brigas subjetivas.',
                        variables: [
                            { id: 'ValorNegocio', name: 'Valor de Negócio / Cliente (1–13)', defaultValue: 8, min: 1, max: 13, step: 1 },
                            { id: 'UrgenciaTempo', name: 'Urgência de Tempo / Janela (1–13)', defaultValue: 5, min: 1, max: 13, step: 1 },
                            { id: 'ReducaoRisco', name: 'Redução de Risco / Habilitador (1–13)', defaultValue: 3, min: 1, max: 13, step: 1 },
                            { id: 'Tamanho', name: 'Tamanho / Esforço Relativo (1–13)', defaultValue: 3, min: 1, max: 13, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'Tamanho', min: 1, max: 13, step: 1 },
                        evalFn: (v) => v.Tamanho > 0 ? (v.ValorNegocio + v.UrgenciaTempo + v.ReducaoRisco) / v.Tamanho : 0,
                        noteFn: (v, r) => r >= 5
                            ? `🚀 Prioridade Máxima (WSJF ${r.toFixed(1)})! Alto valor com fatia enxuta — puxe para o topo do backlog.`
                            : `⚖️ WSJF moderado (${r.toFixed(1)}): tente fatiar o escopo (reduzir Tamanho) para liberar o valor mais cedo!`
                    }
                ],
                mastery: {
                    moduleTitle: 'De Anotador de Pedidos a Maximizador de Valor (Outcome & WSJF)',
                    feynmanExplanation: {
                        child: 'Se você tem uma mochila pequena para uma viagem, não coloca 10 brinquedos pesados — escolhe primeiro água, lanche e lanterna, porque fazem toda a diferença!',
                        teen: 'Output é quantas páginas você estudou; Outcome é a nota que você tirou na prova. Um bom PO não fica contando quantas tarefas a equipe fechou — ele escolhe as tarefas certas que realmente resolvem a dor do cliente.',
                        college: 'O Product Owner maximiza o ROI do Scrum Team gerenciando o Product Backlog por valor econômico (Cost of Delay / WSJF) e orientando decisões a Outcomes mensuráveis em vez de volume de Output.',
                        expert: 'Aplicar Weighted Shortest Job First (Don Reinertsen) no Product Backlog combina o valor marginal da entrega com a sensibilidade temporal (Cost of Delay) normalizada pela duração, otimizando o valor acumulado ao longo do tempo (VPL do fluxo).'
                    },
                    mentalModels: [
                        {
                            title: 'Cirurgião vs. Garçom de Pedidos',
                            analogy: 'O garçom anota tudo que o cliente pede sem questionar; o médico investiga o sintoma antes de prescrever o tratamento certo.',
                            mapping: [
                                { source: 'Sintoma relatado pelo paciente', target: 'Pedido bruto do stakeholder', explanation: 'Quase sempre vem em formato de solução ("quero um botão X").' },
                                { source: 'Diagnóstico clínico', target: 'Discovery da dor / Outcome', explanation: 'Descobre qual problema real precisa ser resolvido.' },
                                { source: 'Prescrição priorizada', target: 'Backlog ordenado por WSJF', explanation: 'Ataca primeiro o que gera maior impacto com menor custo.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Capacidade de engenharia é sempre finita', explanation: 'Cada linha de código escrita para algo medíocre impede outra entrega transformadora.', whyItMatters: 'Priorizar é a arte de escolher o que NÃO construir agora.' },
                        { principle: 'Output não garante Outcome', explanation: 'Estudos de produto mostram que >50% das features lançadas raramente são usadas.', whyItMatters: 'Medir adoção pós-launch fecha o ciclo real do PO.' },
                        { principle: 'Fatiar acelera retorno financeiro', explanation: 'Entregar 20% do escopo que resolve 80% da dor gera receita meses antes.', whyItMatters: 'Reduz o denominador (Tamanho) no WSJF e dispara o ROI.' }
                    ],
                    problemContext: {
                        theProblem: 'Times trabalhavam a todo vapor entregando dezenas de histórias por mês, mas o churn continuava alto e a receita não crescia.',
                        theOldWay: 'PO coletava pedidos de todas as áreas numa planilha e mandava tudo para TI codar em fila cega.',
                        theSolution: 'Atuar com foco em Outcome, usar WSJF aberto para decisões de prioridade e validar impacto real após cada entrega.',
                        paradigmShift: 'De "fábrica de features (Output)" para "portfólio econômico orientado a resultado (Outcome)".'
                    },
                    mechanics: [
                        {
                            phase: '1. Converter Pedidos em Hipóteses de Outcome',
                            description: 'Para cada demanda recebida, pergunte: "Qual métrica de usuário ou negócio vai melhorar se fizermos isso?"',
                            technicalDetails: 'Use o formato: "Acreditamos que [entrega] para [persona] vai gerar [outcome mensurável]."',
                            codeOrConfigExample: 'Pedido: "Exportar PDF" → Outcome: "Reduzir em 40% tickets de suporte pedindo 2ª via de boleto."'
                        },
                        {
                            phase: '2. Pontuar WSJF em Grupo com Stakeholders',
                            description: 'Compare os 5–8 candidatos do trimestre em escala relativa (1, 2, 3, 5, 8, 13) e ordene pelo maior score.',
                            technicalDetails: 'Fatie qualquer item com Tamanho ≥ 8 antes de comprometer a capacidade da squad.'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'PO cercado por 3 projetos "urgentes" disputando uma única squad de 6 pessoas',
                            inputs: [
                                { name: 'Item A (Pix 1-Clique)', value: 'CoD = 21 | Tam = 3' },
                                { name: 'Item B (Redesign Completo)', value: 'CoD = 16 | Tam = 13' },
                                { name: 'Item C (Alerta de Churn)', value: 'CoD = 15 | Tam = 2' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Calcular WSJF Aberto', action: 'Aplicaram (Valor+Urgência+Risco)÷Tam: C = 7,5 | A = 7,0 | B = 1,2.', result: 'Ordem objetiva: C → A → B' },
                                { step: '2. Fatiar o Redesign (B)', action: 'Quebraram o Redesign gigante em 3 fatias menores focadas só no checkout.', result: 'Tam de B caiu de 13 → 3' },
                                { step: '3. Medir Impacto 30d', action: 'Acompanharam conversão do Pix e retenção do Alerta de Churn após release.', result: '+18% conversão no mês 1' }
                            ],
                            finalOutput: 'Entregaram C + A em 3 semanas gerando +18% de conversão antes mesmo que B antigo saísse do papel!',
                            businessImpact: 'Fim da guerra entre áreas e ROI antecipado em 2 meses.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'O PO deve sempre agradar os stakeholders colocando o pedido de todo mundo na próxima Sprint.', reality: 'Agradar todo mundo dilui foco e faz TODOS atrasarem.', howToAvoid: 'Mostre a capacidade real e negocie trade-offs explícitos usando WSJF.' }
                    ],
                    expertNuances: [
                        { nuance: 'Custo de Manutenção de Features Mortas', scenario: 'Stakeholder insiste em manter uma tela que 0,4% dos usuários usa.', expertApproach: 'Cada feature pouco usada aumenta complexidade cognitiva, bugs e tempo de regressão. Um PO sênior também faz **Feature Sunset** (desliga o que não gera valor).' }
                    ],
                    activeRecall: [
                        { question: 'Qual a fórmula do WSJF e por que dividir pelo Tamanho muda a ordem do backlog?', hint: 'Pense em "retorno por unidade de tempo".', answer: '**WSJF = Custo do Atraso (Valor + Urgência + Risco) ÷ Tamanho**. Dividir pelo Tamanho prioriza fatias pequenas que liberam alto valor imediatamente em vez de travar o time meses num projeto gigante.' },
                        { question: 'Qual a diferença prática entre Output e Outcome?', hint: 'Compare entrega de código vs. mudança de comportamento.', answer: '**Output** é o que o time construiu (telas, stories, deploys); **Outcome** é a mudança mensurável gerada no cliente ou negócio (ex.: conversão +15%, churn -20%).' }
                    ]
                }
            },
            {
                id: 'po-mod-inception-pbb',
                title: 'Lean Inception (5 Dias), Story Mapping & PBB',
                executiveSummary: 'O arsenal visual do PO para sair do zero até um backlog fatiado e pronto para entrega: alinhar o MVP em 5 dias (Caroli), mapear a jornada 2D (Patton) e construir PBIs finos (Aguiar).',
                didacticExplanation: 'Começar um produto novo escrevendo uma lista plana de 100 User Stories desconectadas faz o time perder a visão do todo. Combinar Lean Inception → Story Mapping → PBB cria uma ponte visual contínua da estratégia até cada PBI fatiado.',
                coreUseCases: [
                    'Kickoff de novos produtos digitais, módulos estratégicos ou grandes evoluções.',
                    'Destravar alinhamento quando negócio e tecnologia têm visões conflitantes do MVP.',
                    'Transformar um Canvas MVP de alto nível em histórias pequenas e executáveis.'
                ],
                implementationBottlenecks: [
                    'Tentar fazer Lean Inception sem decisores de negócio presentes na sala.',
                    'Criar um "MVP Frankenstein" com 40 features (sem cortar nada no É/Não Faz).',
                    'Fatiar horizontalmente por camada técnica (Front / Back / Banco) em vez de verticalmente.'
                ],
                successMetrics: [
                    'MVP definido e acordado por Negócio + UX + Engenharia em 1 semana.',
                    'Histórias fatiadas verticalmente cabendo em 1–3 dias de desenvolvimento.',
                    'Zero surpresas de escopo durante as primeiras 3 Sprints.'
                ],
                tradeOffs: [
                    { factor: 'Lean Inception (5 Dias Intensivos)', advantage: 'Alinha todos os stakeholders de uma vez e evita meses de retrabalho.', disadvantage: 'Exige bloqueio de agenda de pessoas-chave por 1 semana.' },
                    { factor: 'Fatiamento Vertical (SPIDR / Story Map)', advantage: 'Cada fatia entrega valor testável ponta a ponta para o usuário.', disadvantage: 'Exige criatividade conjunta de PO + Devs + UX para simplificar a versão 1.' }
                ],
                failureCases: [
                    { scenario: 'Time passou 3 meses construindo "camada de banco + APIs" sem nada clicável para o usuário.', failureReason: 'Fatiamento horizontal por arquitetura em vez de fatias verticais de jornada (Story Map).', prevention: 'Usar a 1ª linha horizontal do Story Map como "esqueleto caminhante" (Walking Skeleton) entregue na Sprint 1.' }
                ],
                readinessChecklist: [
                    { check: 'O time usou o quadro "É / Não É / Faz / Não Faz" para cortar excessos do MVP?', rationale: 'Dizer explicitamente o que o MVP NÃO faz previne aumento descontrolado de escopo.' },
                    { check: 'Cada história entrega uma fatia vertical testável pelo usuário (não apenas uma tarefa de banco)?', rationale: 'Permite feedback real e valor incremental já nas primeiras semanas.' }
                ],
                antipatterns: [
                    'Chamar a primeira versão completa de 6 meses de "MVP".',
                    'PO escrever o PBB sozinho sem participação de Devs e UX.'
                ],
                expertInsights: [
                    'Na Lean Inception, o **Sequenciador** tem regra de ouro: cada onda pode ter no máximo 3 cartões, no máximo 1 vermelho (incerteza alta) e não pode ter só cartões azuis sem valor de negócio!'
                ],
                metricFormulas: [
                    {
                        name: 'Tempo até o Primeiro Aprendizado Real (MVP Enxuto vs. Big Bang)',
                        formulaExpression: 'FeaturesMVP * DiasPorFeature',
                        unit: 'dias úteis',
                        explanation: 'Mostra como cortar features gordurosas no "Não Faz" da Lean Inception antecipa dramaticamente a validação com usuários reais.',
                        applicationContext: 'Use no Dia 4 (Sequenciador) da Lean Inception para convencer stakeholders a manter o MVP focado no essencial.',
                        variables: [
                            { id: 'FeaturesMVP', name: 'Nº de Features na Onda 1 (MVP)', defaultValue: 6, min: 3, max: 25, step: 1 },
                            { id: 'DiasPorFeature', name: 'Média de dias úteis por feature', defaultValue: 4, min: 2, max: 10, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'FeaturesMVP', min: 3, max: 21, step: 2 },
                        evalFn: (v) => v.FeaturesMVP * v.DiasPorFeature,
                        noteFn: (v, r) => r <= 30
                            ? `✅ MVP ágil! Em ${r} dias úteis (~${(r / 20).toFixed(1)} meses) você já tem usuários reais validando a hipótese.`
                            : `⚠️ Big Bang disfarçado! ${r} dias úteis (~${(r / 20).toFixed(1)} meses) é longo demais sem validação — corte mais no "Não Faz"!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Lean Inception (5 Dias), Story Mapping & PBB',
                    feynmanExplanation: {
                        child: 'Se você precisa ir de casa à escola, não espera 1 ano para construir uma Ferrari: primeiro faz um patinete (MVP) que já te leva hoje, depois evolui para bicicleta e carro!',
                        teen: 'Lean Inception é 1 semana em equipe pra decidir o mínimo que realmente importa lançar primeiro; Story Map é desenhar a jornada inteira na parede; PBB é picar esse plano em pedacinhos pequenos pro time codar rápido.',
                        college: 'A combinação de Lean Inception (Paulo Caroli), User Story Mapping (Jeff Patton) e Product Backlog Building (Fábio Aguiar) conecta alinhamento estratégico de MVP à decomposição vertical de PBIs centrados na jornada do usuário.',
                        expert: 'Essa tríade resolve o gap clássico entre Discovery e Delivery: a Lean Inception trava hipóteses e restrições no Canvas MVP, o Story Map preserva a narrativa bidimensional (jornada × profundidade) e o PBB sistematiza a quebra colaborativa em PBIs prontos para fluxo contínuo.'
                    },
                    mentalModels: [
                        {
                            title: 'Fatiamento de Bolo em Camadas (Horizontal vs. Vertical)',
                            analogy: 'Ninguém quer comer só uma camada de massa crua hoje e o recheio mês que vem — você corta uma fatia fina vertical que já tem massa, recheio e cobertura!',
                            mapping: [
                                { source: 'Comer só a massa (sem recheio)', target: 'Fatiamento Horizontal (Só Backend / Só Banco)', explanation: 'Zero valor testável pelo usuário ao final da Sprint.' },
                                { source: 'Fatia fina vertical completa', target: 'User Story Vertical (SPIDR / Walking Skeleton)', explanation: 'Ponta a ponta funcional: gera feedback real imediato.' },
                                { source: 'Receita do bolo de degustação', target: 'Canvas MVP (Lean Inception)', explanation: 'Valida se o cliente gosta do sabor antes de fazer um bolo de 5 andares.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Listas planas escondem a jornada do usuário', explanation: 'Um backlog linear de 100 itens impede ver buracos críticos na experiência.', whyItMatters: 'O Story Map 2D mostra o todo e as fatias de release ao mesmo tempo.' },
                        { principle: 'MVP não é produto malfeito, é menor experimento viável', explanation: 'Um MVP pequeno e bem feito gera dados reais; um escopo inchado atrasa o aprendizado.', whyItMatters: 'Reduz risco financeiro e acelera Product-Market Fit.' },
                        { principle: 'Entendimento compartilhado > documento perfeito', explanation: 'Conversar em volta do Canvas/PBB alinha o time 10× melhor que um PDF de 60 páginas.', whyItMatters: 'Corta retrabalho por interpretação errada de requisitos.' }
                    ],
                    problemContext: {
                        theProblem: 'Projetos novos começavam com 2 meses de documentação estática e ainda assim negócio e engenharia entendiam coisas opostas.',
                        theOldWay: 'PO escrevia requisitos isolado numa sala e jogava um documento gigante por cima do muro para TI.',
                        theSolution: 'Rodar Lean Inception colaborativa em 5 dias, mapear a jornada no Story Map e quebrar em PBIs finos via PBB.',
                        paradigmShift: 'De "especificação solitária em cascata" para "co-criação visual e fatiamento vertical em 1 semana".'
                    },
                    mechanics: [
                        {
                            phase: '1. Alinhar o MVP na Lean Inception (5 Dias)',
                            description: 'Seg: Visão + É/Não Faz → Ter: Personas + Jornadas → Qua: Brainstorm + Revisão UX/Negócio/Tech → Qui: Sequenciador → Sex: Canvas MVP.',
                            technicalDetails: 'Use semáforo de confiança (Verde/Amarelo/Vermelho) para expor incertezas cedo.',
                            codeOrConfigExample: 'Dia 1 Visão → Dia 2 Personas/Jornada → Dia 3 Features (E/U/N) → Dia 4 Sequenciador → Dia 5 Canvas MVP'
                        },
                        {
                            phase: '2. Desdobrar no Story Map + PBB (PBIs Finos)',
                            description: 'Coloque a jornada no topo (Backbone) e quebre cada Feature do MVP em PBIs verticais usando SPIDR.',
                            technicalDetails: 'S=Spike · P=Paths (caminhos) · I=Interface · D=Data (dados) · R=Rules (regras).'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Lançamento de novo portal de autoatendimento inicialmente estimado em 9 meses',
                            inputs: [
                                { name: 'Escopo Inicial', value: '42 funcionalidades' },
                                { name: 'Previsão Original', value: '9 meses até 1ª entrega' },
                                { name: 'Alinhamento', value: '3 áreas com visões opostas' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Lean Inception (5 dias)', action: 'Cortaram 28 itens no "Não Faz" e isolaram 7 features essenciais na Onda 1 (MVP).', result: 'Escopo enxuto de 6 semanas' },
                                { step: '2. Story Map + PBB', action: 'Quebraram as 7 features em 22 PBIs verticais de 2–3 dias cada.', result: 'Backlog pronto para Sprint 1' },
                                { step: '3. Lançamento MVP', action: 'Colocaram no ar para 10% da base em 6 semanas e coletaram feedback real.', result: '72% adesão já no mês 2' }
                            ],
                            finalOutput: 'Primeiro valor em produção em 6 semanas (em vez de 9 meses) com 83% menos risco!',
                            businessImpact: 'Economia de centenas de milhares em features que os usuários provaram não precisar.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'MVP significa entregar algo cheio de bugs e feio para ir mais rápido.', reality: 'MVP significa MENOS escopo, mas com qualidade utilizável suficiente para testar a hipótese de valor.', howToAvoid: 'Reduza o número de caminhos/regras (SPIDR), nunca a confiabilidade básica da jornada principal.' }
                    ],
                    expertNuances: [
                        { nuance: 'Walking Skeleton na Sprint 1', scenario: 'Time trava tentando construir toda a infraestrutura perfeita antes de mostrar qualquer tela.', expertApproach: 'Entregue na Sprint 1 um "Walking Skeleton": o caminho mais fino possível de ponta a ponta (UI → API → Banco → Deploy) já rodando em produção.' }
                    ],
                    activeRecall: [
                        { question: 'Para que serve o acrônimo SPIDR na quebra de histórias?', hint: 'Cinco alavancas para fatiar histórias verticalmente.', answer: '**S**pike (pesquisa), **P**aths (caminhos/fluxos alternativos), **I**nterface (versão simples primeiro), **D**ata (subconjunto de dados) e **R**ules (relaxar regras secundárias inicialmente).' },
                        { question: 'Qual o entregável final do Dia 5 da Lean Inception?', hint: 'Um quadro de 1 página que resume o menor produto viável.', answer: 'O **Canvas MVP** — consolidando Personas, Jornadas, Funcionalidades da Onda 1, Resultado Esperado, Métricas de Validação e Custo/Cronograma.' }
                    ]
                }
            },
            {
                id: 'po-mod-bdd-rice',
                title: 'Refinamento Eficaz, RICE & Critérios de Aceite BDD',
                executiveSummary: 'Como conduzir refinamentos curtos (3 Amigos: PO + Dev + QA), priorizar com clareza via RICE e escrever critérios de aceite vivos em Gherkin (Dado / Quando / Então) que zeram bugs de interpretação.',
                didacticExplanation: 'Mais da metade dos "bugs" em software não são erros de programação — são mal-entendidos sobre o que era esperado. Especificar cenários concretos com os 3 Amigos em BDD (Dado / Quando / Então) alinha negócio, código e testes automatizados na mesma frase.',
                coreUseCases: [
                    'Acabar com a clássica frase na Review: "não foi bem isso que eu pedi!".',
                    'Transformar requisitos vagos ("sistema deve ser rápido/seguro") em critérios testáveis.',
                    'Usar RICE para comparar iniciativas com alcances e graus de confiança diferentes.'
                ],
                implementationBottlenecks: [
                    'Escrever critérios BDD genéricos cheios de cliques de UI ("clica no botão azul") em vez de regra de negócio.',
                    'Fazer refinamento só com o PO lendo texto sem QA e Devs questionarem cenários de exceção.',
                    'Usar Confidence = 100% no RICE sem ter evidência real de Discovery.'
                ],
                successMetrics: [
                    'Queda de 50%+ de bugs originados por falha de requisito/interpretação.',
                    'Redução de dúvidas durante a Sprint e retrabalho em QA.',
                    'Critérios BDD virando testes automatizados vivos.'
                ],
                tradeOffs: [
                    { factor: 'Refinamento dos 3 Amigos (PO + Dev + QA)', advantage: 'Elimina ambiguidades antes de escrever 1 linha de código.', disadvantage: 'Exige 30–60 min semanais dedicados antes do planejamento.' }
                ],
                failureCases: [
                    { scenario: 'História só descrevia o caminho feliz e quebrou em produção com cupom expirado.', failureReason: 'Ausência de cenários de exceção/borda no BDD.', prevention: 'Sempre incluir ao menos 1 cenário feliz + 2 cenários de borda/erro em Dado/Quando/Então.' }
                ],
                readinessChecklist: [
                    { check: 'A história segue INVEST e tem exemplos reais em Dado / Quando / Então?', rationale: 'Garante testabilidade objetiva antes de começar a codar.' },
                    { check: 'Dev e QA participaram do refinamento trazendo casos de borda?', rationale: 'A tríade dos 3 Amigos captura 90% dos riscos antes do código.' }
                ],
                antipatterns: [
                    'Critérios de aceite vagos como "funcionar corretamente conforme esperado".',
                    'PO escrever BDD sozinho como contrato rígido sem conversa.'
                ],
                expertInsights: [
                    'No BDD, a conversa dos **3 Amigos** vale mais do que a sintaxe Gherkin — o Gherkin é só o registro vivo do acordo!'
                ],
                metricFormulas: [
                    {
                        name: 'Score de Priorização RICE (Reach × Impact × Confidence ÷ Effort)',
                        formulaExpression: '(Reach * Impact * (Confidence / 100)) / Effort',
                        unit: 'score RICE',
                        explanation: 'Prioriza iniciativas ponderando quantos usuários são atingidos, a força do impacto, o nível real de confiança (evidência!) e o esforço em pessoa-semanas.',
                        applicationContext: 'Ideal para comparar experimentos de Growth, melhorias de produto e novas features no backlog.',
                        variables: [
                            { id: 'Reach', name: 'Alcance (usuários impactados/mês)', defaultValue: 1000, min: 100, max: 5000, step: 100 },
                            { id: 'Impact', name: 'Impacto (0.25=mín, 1=méd, 2=alto, 3=maciço)', defaultValue: 2, min: 0.5, max: 3, step: 0.5 },
                            { id: 'Confidence', name: 'Confiança c/ evidência (%)', defaultValue: 80, min: 20, max: 100, step: 10 },
                            { id: 'Effort', name: 'Esforço (pessoa-semanas)', defaultValue: 2, min: 1, max: 12, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'Confidence', min: 20, max: 100, step: 10 },
                        evalFn: (v) => v.Effort > 0 ? (v.Reach * v.Impact * (v.Confidence / 100)) / v.Effort : 0,
                        noteFn: (v, r) => `📊 Score RICE = ${r.toFixed(0)} pts. Observe como aumentar evidência (Confiança %) eleva a prioridade sem chutes!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Refinamento Eficaz, RICE & Critérios de Aceite BDD',
                    feynmanExplanation: {
                        child: 'Em vez de dizer "faz um sanduíche gostoso", você combina antes: "DADO que tenho pão e queijo, QUANDO coloco na chapa 2 minutos, ENTÃO sai quentinho e sem cebola!" — ninguém erra!',
                        teen: 'BDD (Dado/Quando/Então) é escrever exemplos concretos de como o app tem que reagir tanto quando dá certo quanto quando o usuário digita errado. Assim o dev, o QA e o PO falam a mesma língua.',
                        college: 'Behavior-Driven Development (Dan North) utiliza especificação por exemplos (Gherkin: Given/When/Then) cocriada pelos 3 Amigos (Negócio, Desenvolvimento, QA), transformando critérios de aceite em documentação executável.',
                        expert: 'Acoplar RICE (com penalização explícita por baixa confiança empírica) ao refinamento colaborativo via Example Mapping + BDD minimiza o custo de defeitos de especificação (shift-left testing) e alinha arquitetura a comportamentos de domínio.'
                    },
                    mentalModels: [
                        {
                            title: 'Os 3 Amigos como Planta de Arquiteto + Engenheiro + Inspetor',
                            analogy: 'Antes de subir uma parede, quem quer a casa, quem constrói e quem testa segurança revisam juntos os pontos críticos em 15 minutos.',
                            mapping: [
                                { source: 'Dono da Casa (Negócio)', target: 'Product Owner', explanation: 'Traz o problema, valor e regras de negócio ("por quê").' },
                                { source: 'Engenheiro Construtor', target: 'Developer', explanation: 'Avalia viabilidade, fatiamento e impactos técnicos ("como").' },
                                { source: 'Inspetor de Segurança', target: 'QA / Tester', explanation: 'Levanta cenários de exceção e casos de borda ("e se falhar?").' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Exemplos concretos destroem ambiguidade', explanation: 'Dois humanos interpretam texto abstrato de formas opostas, mas concordam 100% diante de um exemplo numérico.', whyItMatters: 'Corta retrabalho em QA e Review.' },
                        { principle: 'Defeito prevenido no refino custa 10× menos', explanation: 'Corrigir uma regra errada numa conversa de 5 min evita dias de código e hotfix.', whyItMatters: 'Shift-left acelera o Throughput real.' },
                        { principle: 'Confiança sem evidência é apenas opinião', explanation: 'No RICE, chutes devem receber Confiança ≤ 50% até serem validados em Discovery.', whyItMatters: 'Incentiva pesquisa rápida antes de comprometer engenharia.' }
                    ],
                    problemContext: {
                        theProblem: 'Histórias passavam por 2 semanas de desenvolvimento e eram devolvidas na Review porque a regra de desconto não cobria clientes inadimplentes.',
                        theOldWay: 'Textos longos e vagos escritos só pelo PO sem validação de bordas com Dev e QA.',
                        theSolution: 'Sessão curta dos 3 Amigos + Critérios em Dado/Quando/Então cobrindo caminho feliz e exceções.',
                        paradigmShift: 'De "requisitos vagos e testados só no final" para "exemplos vivos acordados antes da primeira linha de código".'
                    },
                    mechanics: [
                        {
                            phase: '1. Rodar Example Mapping com os 3 Amigos (25 min)',
                            description: 'Mapeie a história (amarelo), regras de negócio (azul), exemplos concretos (verde) e dúvidas em aberto (vermelho).',
                            technicalDetails: 'Muitos cartões vermelhos = história não está pronta para puxar; muitos azuis = fatiar!',
                            codeOrConfigExample: 'Cenário: Cupom expirado no checkout\nDADO que o cliente possui carrinho de R$ 200 e cupom "BEMVINDO10" vencido ontem\nQUANDO ele aplica o cupom no checkout\nENTÃO o sistema mantém R$ 200 e exibe "Cupom expirado em 02/12".'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Squad de E-commerce com 32% de histórias devolvidas de QA para Dev por dúvida de regra',
                            inputs: [
                                { name: 'Taxa de Retrabalho QA', value: '32% devolvidas' },
                                { name: 'Formato Anterior', value: 'Parágrafo livre sem exemplos' },
                                { name: 'Participantes Refino', value: 'Só PO escrevendo' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Adotar 3 Amigos (2×/sem)', action: 'Sessões de 30 min com PO + 1 Dev + 1 QA antes do card ir para Ready.', result: 'Dúvidas resolvidas antes de codar' },
                                { step: '2. Padronizar Gherkin', action: 'Toda história passou a ter 1 cenário feliz + 2 exceções em Dado/Quando/Então.', result: 'QA automatizou casos no dia 1' },
                                { step: '3. Medir Devoluções', action: 'Acompanharam por 6 semanas o percentual de cards devolvidos.', result: 'Retrabalho caiu de 32% → 7%' }
                            ],
                            finalOutput: 'Queda de 78% no retrabalho entre QA e Dev + cobertura automatizada nascendo junto com o código!',
                            businessImpact: 'Mais entregas estáveis em produção e clima muito mais colaborativo na squad.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'BDD é apenas ferramenta de automação para o QA escrever depois que o dev terminou.', reality: 'BDD é prática de colaboração ANTES de codar; a automação é consequência.', howToAvoid: 'Escreva os cenários em conjunto no refinamento com os 3 Amigos.' }
                    ],
                    expertNuances: [
                        { nuance: 'BDD Declarativo vs. Imperativo', scenario: 'Cenários Gherkin com 20 passos de clique ("clica botão X, preenche campo Y") quebram toda vez que o layout muda.', expertApproach: 'Escreva BDD declarativo focado na intenção de negócio ("QUANDO o cliente finaliza pagamento via Pix"), não em detalhes de UI.' }
                    ],
                    activeRecall: [
                        { question: 'Quem são "Os 3 Amigos" no refinamento e qual a perspectiva de cada um?', hint: 'Valor, Solução Técnica e Qualidade/Bordas.', answer: '**PO (Valor/Regras)**, **Developer (Viabilidade/Como)** e **QA (Cenários de borda/Testabilidade)**.' },
                        { question: 'Quais as 3 palavras-chave da estrutura BDD (Gherkin)?', hint: 'Contexto, Ação, Resultado Esperado.', answer: '**DADO** (pré-condição/contexto), **QUANDO** (ação/evento) e **ENTÃO** (resultado observável esperado).' }
                    ]
                }
            }
        ]
    };

    // =========================================================================
    // 4. MÉTRICAS C-LEVEL (DORA · FLOW METRICS · PERCENTIL 85% · SLE)
    // =========================================================================
    window.ENSINA_TUDO_CATALOG['metricas-view'] = {
        themeColor: '#10b981',
        icon: '📊',
        kicker: 'Trilha Estruturada · Engenharia de Dados de Fluxo & DORA',
        subject: 'Métricas C-Level (Flow Metrics & DORA)',
        overview: 'Métricas existem para iluminar o sistema e melhorar decisões — nunca para punir pessoas. Domine as 4 Flow Metrics, os gráficos clínicos do Kanban (CFD, Scatterplot, Aging WIP), as 4 Métricas DORA e previsibilidade por Percentil 85%.',
        corePhilosophy: 'Abandone métricas de vaidade (horas apontadas, linhas de código, Story Points comparados entre times) e meça o sistema de ponta a ponta com estatística honesta (percentis, tendências e equilíbrio entre velocidade e estabilidade).',
        pillarsTitle: 'Arquitetura da Pirâmide de Métricas Ágeis',
        pillarsBadge: 'Base Oficial: Flow Framework · Kanban Guide · DORA (Google)',
        pillars: [
            {
                badge: '🌊 AS 4 FLOW METRICS',
                badgeBg: '#ecfdf5', badgeColor: '#047857',
                items: [
                    { title: '1. WIP (Work in Progress)', desc: 'Total de itens iniciados e ainda não concluídos — principal alavanca de controle.' },
                    { title: '2. Throughput (Vazão)', desc: 'Quantidade de itens entregues por unidade de tempo (semana/mês).' },
                    { title: '3. Cycle / Lead Time (P85)', desc: 'Tempo real do compromisso à entrega medido por percentis (nunca só média!).' },
                    { title: '4. Work Item Age (Aging WIP)', desc: 'Idade atual dos itens em aberto — única métrica preditiva para agir HOJE.' }
                ]
            },
            {
                badge: '🚀 AS 4 MÉTRICAS DORA',
                badgeBg: '#eff6ff', badgeColor: '#1d4ed8',
                items: [
                    { title: 'Velocidade 1 · Deployment Frequency', desc: 'Com que frequência código validado chega a produção com segurança.' },
                    { title: 'Velocidade 2 · Lead Time for Changes', desc: 'Tempo entre commit aprovado e execução rodando em produção.' },
                    { title: 'Estabilidade 1 · Change Failure Rate', desc: '% de deploys que causam degradação ou exigem hotfix/rollback.' },
                    { title: 'Estabilidade 2 · MTTR', desc: 'Tempo médio para restaurar o serviço quando um incidente ocorre.' }
                ]
            },
            {
                badge: '🏛️ VISÃO EXECUTIVA C-LEVEL',
                badgeBg: '#f5f3ff', badgeColor: '#6d28d9',
                items: [
                    { title: 'Previsibilidade Probabilística', desc: 'Substituir datas únicas chutadas por SLE (P85) e Simulação Monte Carlo.' },
                    { title: 'Equilíbrio Fluxo × Valor', desc: 'Conectar DORA/Flow Metrics a KPIs de negócio (Receita, Retenção, NPS).' },
                    { title: 'Lei de Goodhart (Anti-Gaming)', desc: '"Quando uma métrica vira meta punitiva, deixa de ser uma boa métrica."' }
                ]
            }
        ],
        modules: [
            {
                id: 'met-mod-flow-p85',
                title: 'As 4 Flow Metrics & Por Que Médias Mentem (Percentil 85% / SLE)',
                executiveSummary: 'Domine as 4 métricas fundamentais de fluxo e descubra por que prometer prazos pela "média" destrói a credibilidade com executivos — substituindo por SLE (Percentil 85%) e previsibilidade real.',
                didacticExplanation: 'Se você tem 9 entregas de 3 dias e 1 entrega travada de 43 dias, a média é 7 dias — mas dizer "levamos 7 dias" esconde um risco enorme. O Percentil 85% olha a distribuição real dos dados e diz com honestidade científica: "85% das vezes entregamos em até X dias".',
                coreUseCases: [
                    'Responder com segurança à pergunta executiva: "Quando fica pronto?"',
                    'Monitorar saúde operacional de times Scrum, Kanban ou Scrumban sem Story Points.',
                    'Detectar atrasos antes que estourem usando Aging WIP.'
                ],
                implementationBottlenecks: [
                    'Comparar Throughput ou Story Points entre squads diferentes (gera manipulação imediata!).',
                    'Usar média aritmética em distribuições com cauda longa assimétrica.',
                    'Medir apenas itens concluídos (Lead Time) e esquecer os itens travados hoje (Aging WIP).'
                ],
                successMetrics: [
                    '85%+ dos itens entregues dentro do SLE comunicado.',
                    'Estreitamento progressivo da cauda longa no Scatterplot (menor variância).',
                    'Conversas executivas baseadas em risco probabilístico e não em palpites.'
                ],
                tradeOffs: [
                    { factor: 'Percentil 85% (SLE) vs. Média', advantage: 'Alta confiabilidade (acerta ~85% das vezes) e protege reputação do time.', disadvantage: 'O número parece maior que a média no primeiro contato, exigindo educação executiva.' }
                ],
                failureCases: [
                    { scenario: 'Diretor transformou Throughput em meta individual de bônus.', failureReason: 'Lei de Goodhart: devs quebraram cada botão em 10 micro-cards inúteis para inflar o número.', prevention: 'Métricas de fluxo são sempre no nível do SISTEMA/TIME e combinadas com métrica de valor (Outcome).' }
                ],
                readinessChecklist: [
                    { check: 'Temos histórico mínimo de 15–20 itens concluídos com data de início e fim?', rationale: 'Amostra mínima para calcular P85 e Throughput confiáveis.' },
                    { check: 'Todos entendem a diferença entre Média e Percentil 85%?', rationale: 'Evita mal-entendidos ao apresentar previsões para liderança.' }
                ],
                antipatterns: [
                    'Ranqueamento de times por velocidade/pontos.',
                    'Excluir os outliers (itens muito demorados) para "deixar o gráfico bonito".'
                ],
                expertInsights: [
                    'Nunca remova outliers do Scatterplot! Os outliers são exatamente onde moram os maiores problemas sistêmicos para resolver na Retrospectiva!'
                ],
                metricFormulas: [
                    {
                        name: 'Previsão de Escopo com Margem Probabilística (P85)',
                        formulaExpression: '(ItensEscopo / ThroughputSemanal) * 1.25',
                        unit: 'semanas (P85)',
                        explanation: 'Estima quantas semanas um pacote de itens levará considerando o Throughput semanal real e um fator conservador de variância (~P85) em vez da conta ingênua pela média.',
                        applicationContext: 'Use para dar previsões honestas de release ou trimestre para o C-Level.',
                        variables: [
                            { id: 'ItensEscopo', name: 'Itens fatiados no escopo', defaultValue: 24, min: 5, max: 80, step: 5 },
                            { id: 'ThroughputSemanal', name: 'Throughput médio (itens/sem)', defaultValue: 5, min: 1, max: 15, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'ItensEscopo', min: 10, max: 60, step: 5 },
                        evalFn: (v) => v.ThroughputSemanal > 0 ? (v.ItensEscopo / v.ThroughputSemanal) * 1.25 : 0,
                        noteFn: (v, r) => `🎯 Previsão P85: ~${r.toFixed(1)} semanas (média otimista seria ${(v.ItensEscopo / v.ThroughputSemanal).toFixed(1)} sem). Comunique ${Math.ceil(r)} semanas com 85% de confiança!`
                    }
                ],
                mastery: {
                    moduleTitle: 'As 4 Flow Metrics & Por Que Médias Mentem (Percentil 85% / SLE)',
                    feynmanExplanation: {
                        child: 'Se você atravessa a rua em 10 segundos quase todo dia, mas às vezes um trem passa e você espera 5 minutos, dizer "leva em média 1 minuto" não ajuda! Melhor saber: "na maioria das vezes (85%) levo até 15 segundos".',
                        teen: 'Média engana fácil quando tem valores extremos (tipo Bill Gates entrando numa sala e todo mundo virando bilionário "na média"). Por isso em Agilidade a gente usa Percentil 85% pra prever prazos de verdade!',
                        college: 'As 4 Flow Metrics (WIP, Throughput, Cycle Time e Work Item Age) fornecem observabilidade completa de sistemas de entrega. Como distribuições de Cycle Time seguem curvas Weibull assimétricas à direita, percentis (P50, P85, P95) superam médias em acurácia preditiva.',
                        expert: 'Ao ancorar o SLE no 85º percentil do Cycle Time histórico e acoplá-lo a simulações de Monte Carlo sobre a série temporal de Throughput, o líder substitui estimativas subjetivas (Story Points) por inferência probabilística auditável.'
                    },
                    mentalModels: [
                        {
                            title: 'A Sala do Bilionário (Por Que a Média Mente)',
                            analogy: 'Se 9 pessoas ganham R$ 3 mil e 1 bilionário entra na sala, a renda média vira R$ 100 milhões — mas 90% da sala continua ganhando R$ 3 mil.',
                            mapping: [
                                { source: 'Renda média distorcida', target: 'Média aritmética de Lead Time', explanation: 'Poucos cards travados meses distorcem a média e enganam expectativas.' },
                                { source: 'Faixa que cobre 85% da sala', target: 'Percentil 85% (SLE)', explanation: 'Retrata a realidade confiável da grande maioria das entregas.' },
                                { source: 'Casos extremos fora da curva', target: 'Outliers no Scatterplot', explanation: 'Sinalizam bloqueios sistêmicos que precisam de investigação.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Previsibilidade vale mais que velocidade errática', explanation: 'Negócio prefere saber com 85% de certeza que sai em 10 dias do que oscilar entre 2 e 40 dias.', whyItMatters: 'Reduzir variância constrói confiança executiva.' },
                        { principle: 'Métricas medem o sistema, nunca indivíduos', explanation: 'Punir pessoas com base em números gera manipulação imediata (Lei de Goodhart).', whyItMatters: 'Preserva integridade dos dados e segurança psicológica.' },
                        { principle: 'Prevenir hoje > explicar ontem', explanation: 'Aging WIP olha para os cards vivos antes que estourem o SLE.', whyItMatters: 'É a única métrica de fluxo com ação preventiva imediata.' }
                    ],
                    problemContext: {
                        theProblem: 'Equipes prometiam prazos baseados na média ou em Story Points chutados e falhavam 50% das vezes, gerando desconfiança no C-Level.',
                        theOldWay: 'Cobrar estimativas em horas de cada tarefa e pressionar devs quando o real estourava o chute.',
                        theSolution: 'Adotar as 4 Flow Metrics, calcular SLE (P85) sobre dados históricos e agir diariamente sobre o Aging WIP.',
                        paradigmShift: 'De "chutes determinísticos que falham metade das vezes" para "previsões probabilísticas honestas (P85)".'
                    },
                    mechanics: [
                        {
                            phase: '1. Coletar Datas de Início e Fim (Commitment → Delivery)',
                            description: 'Extraia os últimos 20–30 itens concluídos e calcule `Cycle Time = DataFim - DataInicio + 1`.',
                            technicalDetails: 'Ordene do menor para o maior; em 20 itens, o 17º valor já representa o seu Percentil 85% (SLE)!',
                            codeOrConfigExample: '20 entregas ordenadas: [2,3,3,4,4,5,5,6,6,7,7,8,8,9,10,11, 12(P85), 18,24,39]\n→ SLE oficial = 12 dias (85% de confiança)!'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'VP cobrando data exata para entrega de 20 novas integrações até o fim do trimestre',
                            inputs: [
                                { name: 'Escopo', value: '20 integrações fatiadas' },
                                { name: 'Throughput Real', value: '3–5 entregas / semana' },
                                { name: 'Janela Disponível', value: '6 semanas' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Rodar Simulação Histórica', action: 'Usaram o Throughput das últimas 10 semanas para simular 6 semanas de entrega.', result: 'P85 = 18 itens; P50 = 23 itens' },
                                { step: '2. Negociar Trade-off c/ VP', action: 'Mostraram: "Para 85% de chance na data, priorizamos as 18 de maior valor."', result: 'VP aprovou corte de 2 itens' },
                                { step: '3. Monitorar Aging Diário', action: 'Acompanharam o SLE de 9 dias durante as 6 semanas.', result: '19 entregues no prazo!' }
                            ],
                            finalOutput: '19 de 20 integrações entregues na data exata com zero hora extra e transparência total!',
                            businessImpact: 'Credibilidade executiva restaurada e substituição definitiva de planilhas de horas.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Vamos comparar o Throughput da Squad A (12/sem) com a Squad B (5/sem) para ver quem trabalha mais.', reality: 'Cada squad fatia itens em granularidades e complexidades distintas; comparar gera inflação artificial de micro-cards.', howToAvoid: 'Compare cada squad apenas contra a PRÓPRIA tendência histórica ao longo do tempo.' }
                    ],
                    expertNuances: [
                        { nuance: 'Lei de Goodhart na Prática', scenario: 'Empresa vincula bônus a "diminuir Cycle Time" e o número cai 50% num mês, mas clientes reclamam de entregas pela metade.', expertApproach: 'Sempre pareie métricas de velocidade com métricas de estabilidade/valor (ex.: Cycle Time + Change Failure Rate + Adoção) para tornar gaming impossível.' }
                    ],
                    activeRecall: [
                        { question: 'Quais são as 4 Flow Metrics fundamentais?', hint: 'Quantidade aberta, vazão, tempo decorrido e idade atual.', answer: '**WIP** (Trabalho em Andamento), **Throughput** (Vazão), **Cycle/Lead Time** (Tempo de Entrega) e **Work Item Age / Aging WIP** (Idade dos itens ativos).' },
                        { question: 'Em uma lista ordenada de 20 Cycle Times concluídos, qual posição representa o Percentil 85% (SLE)?', hint: '85% de 20.', answer: 'A **17ª posição** (0,85 × 20 = 17) — indicando que 85% das entregas históricas ocorreram até aquele número de dias.' }
                    ]
                }
            },
            {
                id: 'met-mod-graficos',
                title: 'Leitura Clínica de Gráficos Kanban (CFD, Scatterplot & Aging WIP)',
                executiveSummary: 'Aprenda a ler em 30 segundos o diagnóstico completo de qualquer squad olhando os 3 gráficos essenciais: Cumulative Flow Diagram (CFD), Cycle Time Scatterplot e Aging Work in Progress.',
                didacticExplanation: 'Um gráfico de fluxo bem lido funciona como um eletrocardiograma do time: bandas se abrindo no CFD denunciam gargalo crescendo, pontos espalhados no Scatterplot revelam imprevisibilidade e barras subindo no Aging WIP gritam exatamente qual card salvar hoje!',
                coreUseCases: [
                    'Diagnosticar gargalos invisíveis em auditorias de Agile Coaching em menos de 5 minutos.',
                    'Facilitar Retrospectivas e Service Delivery Reviews com evidência visual irrefutável.',
                    'Identificar quando o time está com escada ("mini-cascata") em vez de fluxo contínuo.'
                ],
                implementationBottlenecks: [
                    'Gerar gráficos lindos no Jira/PowerBI que ninguém sabe interpretar nem usa para tomar decisões.',
                    'Misturar itens de naturezas radicalmente diferentes (Épicos + Bugs de 1h) no mesmo Scatterplot.'
                ],
                successMetrics: [
                    'Bandas paralelas e suaves no CFD (fluxo estável).',
                    'Pontos concentrados abaixo da linha P85 no Scatterplot.',
                    'Zero itens cruzando a zona vermelha no gráfico de Aging WIP.'
                ],
                tradeOffs: [
                    { factor: 'Aging WIP (Uso Diário) vs. CFD/Scatterplot (Quinzenal)', advantage: 'Cada gráfico tem o momento exato de uso sem poluir a rotina.', disadvantage: 'Misturar gráficos estratégicos na Daily faz a reunião perder agilidade.' }
                ],
                failureCases: [
                    { scenario: 'CFD mostrava padrão de "escada" gigante a cada 14 dias e o time achava que estava fluindo bem.', failureReason: 'Entregas só aconteciam no último dia da Sprint em grandes lotes.', prevention: 'Usar a imagem do CFD na Retro para reduzir tamanho dos lotes e integrar diariamente.' }
                ],
                readinessChecklist: [
                    { check: 'Separamos itens por tipo (Feature vs. Bug) ao analisar o Scatterplot?', rationale: 'Evita misturar laranjas com melancias na leitura do SLE.' },
                    { check: 'A linha do Percentil 85% está traçada no Scatterplot e no Aging WIP?', rationale: 'Dá referência visual instantânea de saúde do fluxo.' }
                ],
                antipatterns: [
                    'Olhar gráfico de fluxo só no fim do trimestre quando o atraso já aconteceu.',
                    'Usar Burndown de horas como único gráfico de gestão.'
                ],
                expertInsights: [
                    'No CFD: **altura vertical** entre linhas = WIP; **largura horizontal** = Lead Time aproximado; **inclinação da linha Done** = Throughput! Tudo da Lei de Little num único desenho!'
                ],
                metricFormulas: [
                    {
                        name: 'Radar de Alerta Aging WIP (% do SLE Consumido)',
                        formulaExpression: '(IdadeAtualCard / SLE_P85) * 100',
                        unit: '% do SLE',
                        explanation: 'Calcula o nível de risco de um card ainda em aberto comparando sua idade atual com o SLE (P85) do time. Acima de 70%, acione Swarming na Daily!',
                        applicationContext: 'Aplique na Daily para decidir qual card ativo merece ajuda coletiva imediata.',
                        variables: [
                            { id: 'IdadeAtualCard', name: 'Idade atual do card aberto (dias)', defaultValue: 7, min: 1, max: 20, step: 1 },
                            { id: 'SLE_P85', name: 'SLE do time — P85 (dias)', defaultValue: 10, min: 3, max: 25, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'IdadeAtualCard', min: 1, max: 16, step: 1 },
                        evalFn: (v) => v.SLE_P85 > 0 ? (v.IdadeAtualCard / v.SLE_P85) * 100 : 0,
                        noteFn: (v, r) => r < 50
                            ? `🟢 Zona Verde (${r.toFixed(0)}% do SLE): card fluindo normalmente.`
                            : r <= 80
                                ? `🟡 Zona Amarela (${r.toFixed(0)}% do SLE): atenção na Daily — cheque dependências hoje!`
                                : `🔴 Zona Vermelha (${r.toFixed(0)}% do SLE): risco iminente de estourar o prazo — Swarming imediato!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Leitura Clínica de Gráficos Kanban (CFD, Scatterplot & Aging WIP)',
                    feynmanExplanation: {
                        child: 'O CFD é igual ao nível da água na banheira: se entra mais água pela torneira do que sai pelo ralo, a banda engrossa e vai transbordar!',
                        teen: 'São 3 radares: o CFD mostra se o trânsito tá engarrafando, o Scatterplot mostra quanto tempo cada entrega levou no passado, e o Aging WIP pisca vermelho nos cards que estão demorando demais HOJE.',
                        college: 'O Cumulative Flow Diagram visualiza WIP, Lead Time e Throughput simultaneamente; o Cycle Time Scatterplot evidencia dispersão e percentis (P50/P85/P95); o Aging WIP Chart projeta a idade dos itens ativos contra os percentis históricos por coluna.',
                        expert: 'A triangulação CFD (estabilidade de entrada × saída), Scatterplot (identificação de regimes bimodais ou cauda longa) e Aging Chart (intervenção em tempo real) substitui gestão reativa por controle estatístico de processo.'
                    },
                    mentalModels: [
                        {
                            title: 'Painel de Bordo do Carro (Passado × Presente)',
                            analogy: 'Dirigir olhando só o retrovisor (Lead Time) garante batida; você precisa do para-brisa e do alerta de temperatura do motor (Aging WIP) olhando para frente!',
                            mapping: [
                                { source: 'Temperatura do motor subindo', target: 'Aging WIP Chart', explanation: 'Alerta em tempo real para agir antes de fundir o prazo.' },
                                { source: 'Histórico de consumo da viagem', target: 'Cycle Time Scatterplot', explanation: 'Revela padrões, variância e calibra o SLE (P85).' },
                                { source: 'Fluxo de entrada vs. saída de tráfego', target: 'CFD (Diagrama Cumulativo)', explanation: 'Expõe exatamente em qual etapa a fila está engordando.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Bandas abrindo no CFD = WIP crescendo fora de controle', explanation: 'Quando a taxa de chegada supera a de saída, a distância vertical aumenta e o prazo explode.', whyItMatters: 'Diagnóstico visual instantâneo em 5 segundos.' },
                        { principle: 'Escada no CFD = entregas em lote (batch)', explanation: 'Linha "Done" reta por 13 dias que dá um salto no dia 14 indica falta de entrega contínua.', whyItMatters: 'Aumenta risco de integração e atrasa feedback.' },
                        { principle: 'Outliers no Scatterplot são ouro para melhoria', explanation: 'Investigar os 3 pontos mais altos do mês revela gargalos sistêmicos reais.', whyItMatters: 'Foca a Retrospectiva no que mais atrasa o cliente.' }
                    ],
                    problemContext: {
                        theProblem: 'Times olhavam apenas tabelas de tarefas e só descobriam gargalos em QA ou homologação meses depois.',
                        theOldWay: 'Usar Burndown de horas ou relatórios manuais em PowerPoint desconectados do fluxo real.',
                        theSolution: 'Adotar o trio CFD + Scatterplot + Aging WIP diretamente dos dados do board.',
                        paradigmShift: 'De "planilhas estáticas de status" para "telemetria visual em tempo real do fluxo".'
                    },
                    mechanics: [
                        {
                            phase: '1. Ler o CFD em 3 Perguntas (Quinzenal)',
                            description: 'Cheque: (1) As bandas estão paralelas ou abrindo? (2) A linha Done sobe suave ou em escada? (3) Qual coluna está engordando?',
                            technicalDetails: 'Distância vertical = WIP; distância horizontal = Lead Time aproximado; inclinação = Throughput.',
                            codeOrConfigExample: 'CFD Saudável: bandas paralelas + inclinação constante\nCFD Doente: banda "Review/QA" abrindo feito boca de jacaré!'
                        },
                        {
                            phase: '2. Usar Aging WIP na Daily + Scatterplot na Retro',
                            description: 'Olhe o Aging WIP na Daily para salvar cards amarelos/vermelhos e use o Scatterplot na Retro para revisar o SLE.',
                            technicalDetails: 'Qualquer item acima de 70% do SLE vira prioridade de Swarming no dia.'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Auditoria rápida em squad que dizia "o gargalo é falta de desenvolvedores"',
                            inputs: [
                                { name: 'Banda Dev no CFD', value: 'Estável (WIP 4)' },
                                { name: 'Banda Homologação', value: 'Abrindo 3× em 4 semanas' },
                                { name: 'Scatterplot P85', value: '22 dias (meta: 10d)' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Expor CFD na Review', action: 'Mostraram que a banda "Pronto p/ Homologar" era onde os cards ficavam 14 dias parados.', result: 'Mito de "falta dev" derrubado' },
                                { step: '2. Ativar Aging WIP Diário', action: 'Card parado > 2 dias em Homologação dispara alerta direto ao negócio.', result: 'Espera caiu de 14d → 3d' },
                                { step: '3. Reavaliar Scatterplot', action: 'Após 30 dias, recalcularam o P85 das novas entregas.', result: 'P85 caiu de 22d → 9d' }
                            ],
                            finalOutput: 'Lead Time P85 caiu de 22 para 9 dias sem contratar 1 único dev — apenas destravando Homologação!',
                            businessImpact: 'Economia de R$ 400k/ano em contratações desnecessárias e entregas 2,4× mais rápidas.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Uma linha de CFD descendo significa que o time ficou mais rápido.', reality: 'No CFD cumulativo as linhas NUNCA deveriam descer — queda indica itens deletados ou movidos para trás no fluxo!', howToAvoid: 'Investigue imediatamente qualquer queda no CFD: sinal de retrabalho ou manipulação de cards.' }
                    ],
                    expertNuances: [
                        { nuance: 'Scatterplot Bimodal (Duas Nuvens de Pontos)', scenario: 'Você vê uma nuvem de pontos em 2–4 dias e outra nuvem em 25–35 dias no mesmo gráfico.', expertApproach: 'Sinal clássico de que você misturou dois tipos de trabalho distintos (ex.: Bugs simples + Épicos grandes). Separe os filtros e crie SLEs distintos!' }
                    ],
                    activeRecall: [
                        { question: 'No CFD, o que representam a distância vertical, a distância horizontal e a inclinação da linha Done?', hint: 'As 3 variáveis da Lei de Little!', answer: 'Distância **vertical = WIP**; distância **horizontal = Lead Time aproximado**; **inclinação da linha Done = Throughput**.' },
                        { question: 'Qual dos 3 gráficos você deve olhar TODOS OS DIAS na Daily para agir antes de atrasar?', hint: 'O único que olha para itens ainda em aberto.', answer: 'O **Aging WIP Chart** (idade dos itens em andamento comparado ao SLE).' }
                    ]
                }
            },
            {
                id: 'met-mod-dora',
                title: 'DORA Metrics & Dashboard Executivo C-Level',
                executiveSummary: 'Como conectar engenharia de elite (4 Métricas DORA: Deploy Frequency, Lead Time for Changes, CFR e MTTR) a resultados executivos de negócio sem criar guerra entre velocidade e qualidade.',
                didacticExplanation: 'Durante décadas acreditou-se que entregar mais rápido piorava a qualidade. A pesquisa DORA (Google / Accelerate) provou o oposto em mais de 30.000 profissionais: times de elite entregam MUITO mais rápido E com MUITO menos falhas porque trabalham em lotes pequenos automatizados.',
                coreUseCases: [
                    'Construir dashboards de engenharia para CTO, VP de Produto e Diretoria.',
                    'Justificar investimentos em CI/CD, testes automatizados e observabilidade com números.',
                    'Diagnosticar se o time está sacrificando estabilidade para correr com entregas.'
                ],
                implementationBottlenecks: [
                    'Medir só velocidade (Deploy Frequency) ignorando estabilidade (CFR e MTTR).',
                    'Fazer deploy "falso" de lotes vazios só para bater meta de frequência.',
                    'Relatórios executivos cheios de jargão técnico sem conexão com receita/risco.'
                ],
                successMetrics: [
                    'Deploy sob demanda (múltiplos por semana/dia) com Lead Time for Changes < 1 dia.',
                    'Change Failure Rate (CFR) abaixo de 15% (elite < 5%).',
                    'MTTR (recuperação de incidentes) abaixo de 1 hora.'
                ],
                tradeOffs: [
                    { factor: 'Lotes Pequenos + CI/CD vs. Releases Mensais Gigantes', advantage: 'Menos risco por deploy, rollback instantâneo e feedback rápido.', disadvantage: 'Exige investimento inicial em pipeline, feature flags e testes automatizados.' }
                ],
                failureCases: [
                    { scenario: 'CTO cobrou dobrar frequência de deploy sem investir em testes automatizados.', failureReason: 'Aumentou a velocidade sem rede de segurança — Change Failure Rate disparou para 45%.', prevention: 'Apresentar sempre as 4 DORA em par: Velocidade (DF + LT) equilibrada por Estabilidade (CFR + MTTR).' }
                ],
                readinessChecklist: [
                    { check: 'Nosso painel executivo mostra as 4 DORA juntas (nunca velocidade isolada)?', rationale: 'Evita que times quebrem produção correndo para bater meta de velocidade.' },
                    { check: 'Conectamos métricas de fluxo/DORA a pelo menos 2 KPIs de negócio (Receita, Retenção, Custo)?', rationale: 'Fala a língua do C-Level e gera patrocínio para melhorias técnicas.' }
                ],
                antipatterns: [
                    'Exigir aprovação manual de CAB (Comitê de Mudanças) de 5 dias para todo deploy pequeno.',
                    'Usar DORA para ranquear squads em um placar público punitivo.'
                ],
                expertInsights: [
                    'A pesquisa Accelerate/DORA provou que **CABs pesados (aprovação manual externa)** NÃO reduzem falhas — apenas aumentam o tamanho dos lotes e PIORAM a estabilidade!'
                ],
                metricFormulas: [
                    {
                        name: 'Custo Mensal de Falhas de Mudança (Impacto do CFR)',
                        formulaExpression: 'DeploysMes * (CFR / 100) * CustoIncidente',
                        unit: 'R$/mês perdidos',
                        explanation: 'Traduz a métrica técnica Change Failure Rate (CFR %) para a língua do C-Level (Reais perdidos por mês em rollbacks, hotfixes e horas paradas).',
                        applicationContext: 'Use para aprovar budget de automação de testes, CI/CD e pagamento de dívida técnica com CFO/CTO!',
                        variables: [
                            { id: 'DeploysMes', name: 'Deploys em produção por mês', defaultValue: 20, min: 4, max: 60, step: 2 },
                            { id: 'CFR', name: 'Change Failure Rate — CFR (%)', defaultValue: 25, min: 2, max: 50, step: 2 },
                            { id: 'CustoIncidente', name: 'Custo médio por incidente/hotfix (R$)', defaultValue: 4500, min: 1000, max: 20000, step: 500 }
                        ],
                        chartConfig: { varyingVariableId: 'CFR', min: 5, max: 45, step: 5 },
                        evalFn: (v) => v.DeploysMes * (v.CFR / 100) * v.CustoIncidente,
                        noteFn: (v, r) => `💰 Com CFR de ${v.CFR}%, falhas custam ~R$ ${r.toLocaleString('pt-BR')}/mês (~R$ ${(r * 12).toLocaleString('pt-BR')}/ano) — argumento direto para investir em qualidade!`
                    }
                ],
                mastery: {
                    moduleTitle: 'DORA Metrics & Dashboard Executivo C-Level',
                    feynmanExplanation: {
                        child: 'Um carro de Fórmula 1 não ganha só porque tem motor rápido — ele ganha porque tem freios incríveis e pit stop de 2 segundos! Velocidade e segurança andam juntas.',
                        teen: 'DORA são 4 placares que mostram se um time de tecnologia é de elite: quantas vezes lança coisa nova, quanto tempo leva pra subir, quantas vezes quebra quando sobe e quão rápido conserta se quebrar.',
                        college: 'As 4 Métricas DORA (Deployment Frequency, Lead Time for Changes, Change Failure Rate e MTTR), validadas no livro Accelerate (Forsgren, Humble & Kim), demonstram empiricamente que alta velocidade e alta estabilidade se reforçam mutuamente.',
                        expert: 'A arquitetura executiva moderna integra DORA (eficiência do pipeline de entrega técnica), Flow Metrics (fluxo ponta a ponta da ideia à produção) e Business Outcomes (receita, retenção, eficiência operacional), substituindo governança burocrática (CAB) por guardrails automatizados.'
                    },
                    mentalModels: [
                        {
                            title: 'Carro de Fórmula 1 (Motor + Freios + Pit Stop)',
                            analogy: 'Freios excelentes existem justamente para permitir que o piloto ande mais rápido com total controle!',
                            mapping: [
                                { source: 'Aceleração na reta', target: 'Deploy Frequency & Lead Time for Changes', explanation: 'Capacidade de colocar valor rápido nas mãos do cliente.' },
                                { source: 'Freios de carbono confiáveis', target: 'Change Failure Rate (CFR baixo)', explanation: 'Testes automatizados e lotes pequenos evitam acidentes.' },
                                { source: 'Pit stop de 2 segundos', target: 'MTTR (Recuperação Rápida)', explanation: 'Observabilidade e rollback rápido restauram o serviço em minutos.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Velocidade e estabilidade não são opostas', explanation: 'Lotes menores são mais fáceis de testar, mais rápidos de subir e mais seguros de reverter.', whyItMatters: 'Derruba o mito de "ir mais devagar para errar menos".' },
                        { principle: 'Executivos compram impacto, não jargão', explanation: 'Traduzir CFR e Lead Time para R$ economizados e time-to-market destrava patrocínio.', whyItMatters: 'Alinha tecnologia e negócios na mesma mesa.' },
                        { principle: 'Cultura generativa (Westrum) prevê performance', explanation: 'Times onde falhas geram aprendizado (post-mortem sem culpa) recuperam muito mais rápido.', whyItMatters: 'Segurança psicológica é infraestrutura crítica de MTTR.' }
                    ],
                    problemContext: {
                        theProblem: 'CTO e CEO não conseguiam saber se os investimentos em times ágeis estavam acelerando entregas ou apenas gerando mais incidentes.',
                        theOldWay: 'Relatórios mensais com % de cronograma concluído (sempre "verde" até atrasar) e horas trabalhadas.',
                        theSolution: 'Painel executivo unindo as 4 DORA + Flow Metrics (P85) + KPIs de Negócio.',
                        paradigmShift: 'De "controle de horas e comitês lentos" para "telemetria contínua de velocidade, estabilidade e valor".'
                    },
                    mechanics: [
                        {
                            phase: '1. Instrumentar as 4 Métricas DORA no Pipeline CI/CD',
                            description: 'Capture automaticamente data de commit, deploy em produção, incidentes vinculados e tempo de restauração.',
                            technicalDetails: 'Comece simples (GitHub Actions / GitLab / Jira) — precisão de 85% já gera ótimas decisões!',
                            codeOrConfigExample: 'Benchmarks Elite DORA:\n• Deploy Freq: Sob demanda (diário+) | • Lead Time: < 1 dia\n• CFR: < 5–15%                       | • MTTR: < 1 hora'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Fintech com deploys mensais (CAB manual) sofrendo 35% de incidentes a cada release',
                            inputs: [
                                { name: 'Deploy Frequency', value: '1× por mês (lote gigante)' },
                                { name: 'CFR Inicial', value: '35% com rollback/hotfix' },
                                { name: 'MTTR', value: '6 horas em média' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Reduzir Lotes + Feature Flags', action: 'Trocaram release mensal por deploys semanais pequenos atrás de feature flags.', result: 'Lote 4× menor' },
                                { step: '2. Automatizar Smoke Tests', action: 'Substituíram checklist manual do CAB por pipeline automatizado no CI.', result: 'CFR caiu de 35% → 9%' },
                                { step: '3. Rollback em 1 Clique', action: 'Padronizaram deploy blue-green com alerta automático.', result: 'MTTR caiu de 6h → 18 min' }
                            ],
                            finalOutput: 'Deploys 4× mais frequentes + 74% menos falhas + recuperação 20× mais rápida!',
                            businessImpact: 'Redução drástica de indisponibilidade e lançamentos comerciais semanais sem pânico.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Para reduzir falhas em produção, precisamos diminuir os deploys para 1 vez por mês com aprovação manual.', reality: 'A pesquisa DORA provou o inverso: acumular 1 mês de código num único deploy multiplica o risco de explosão.', howToAvoid: 'Diminua o tamanho de cada deploy e automatize a rede de testes.' }
                    ],
                    expertNuances: [
                        { nuance: 'DORA + SPACE Framework', scenario: 'Métricas DORA melhoram, mas a equipe está entrando em burnout por plantões excessivos.', expertApproach: 'Complemente DORA com **SPACE** (Satisfaction, Performance, Activity, Communication, Efficiency) para garantir sustentabilidade humana.' }
                    ],
                    activeRecall: [
                        { question: 'Quais são as 4 Métricas DORA (2 de Velocidade + 2 de Estabilidade)?', hint: 'Deploy, Tempo, Falha e Recuperação.', answer: 'Velocidade: **Deployment Frequency** e **Lead Time for Changes**. Estabilidade: **Change Failure Rate (CFR)** e **Mean Time to Restore (MTTR)**.' },
                        { question: 'Segundo a pesquisa Accelerate/DORA, comitês pesados de aprovação manual (CAB) reduzem falhas?', hint: 'Pense no tamanho do lote acumulado.', answer: '**Não!** A pesquisa mostrou que aprovações externas pesadas atrasam o Lead Time e aumentam o tamanho dos lotes sem melhorar a estabilidade.' }
                    ]
                }
            }
        ]
    };

    // =========================================================================
    // 5. PRODUCT DISCOVERY (4 RISCOS · DUAL TRACK · OST · DESIGN SPRINT)
    // =========================================================================
    window.ENSINA_TUDO_CATALOG['discovery-view'] = {
        themeColor: '#0284c7',
        icon: '🔍',
        kicker: 'Trilha Estruturada · Validação Antes do Delivery (Cagan & Torres)',
        subject: 'Product Discovery (Validação Antes do Delivery)',
        overview: 'Product Discovery existe para responder à pergunta mais cara da tecnologia antes de escrever código caro: estamos construindo a coisa certa? Domine os 4 Riscos de Marty Cagan, Dual Track Agile, Continuous Discovery (OST) e Design Sprint.',
        corePhilosophy: 'Apaixone-se pelo problema, nunca pela sua primeira ideia de solução. Valide Valor, Usabilidade, Viabilidade Técnica e Negócio em dias com protótipos e experimentos baratos — e só escale engenharia após evidência real.',
        pillarsTitle: 'Pilares do Product Discovery Moderno',
        pillarsBadge: 'Inspired (Marty Cagan) · Continuous Discovery (Teresa Torres)',
        pillars: [
            {
                badge: '🛡️ OS 4 RISCOS (MARTY CAGAN)',
                badgeBg: '#eff6ff', badgeColor: '#1d4ed8',
                items: [
                    { title: '1. Risco de Valor (PM)', desc: 'O cliente realmente quer, usa ou paga por essa solução?' },
                    { title: '2. Risco de Usabilidade (UX)', desc: 'O usuário consegue entender e concluir a tarefa sem travar?' },
                    { title: '3. Viabilidade Técnica (Eng)', desc: 'Temos stack, dados, tempo e arquitetura para construir com segurança?' },
                    { title: '4. Viabilidade de Negócio (Biz)', desc: 'Faz sentido financeiro, jurídico, comercial e de marca?' }
                ]
            },
            {
                badge: '💎 DUPLO DIAMANTE & DUAL TRACK',
                badgeBg: '#ecfdf5', badgeColor: '#047857',
                items: [
                    { title: 'Diamante 1 · Espaço do Problema', desc: 'Divergir (pesquisar dores reais) → Convergir (definir o problema certo).' },
                    { title: 'Diamante 2 · Espaço da Solução', desc: 'Divergir (múltiplas ideias) → Convergir (prototipar e testar).' },
                    { title: 'Dual Track Agile (1 Time)', desc: 'O MESMO time multifuncional roda Discovery (futuro) e Delivery (presente) juntos.' }
                ]
            },
            {
                badge: '⚡ OS 5 FRAMEWORKS CHAVE',
                badgeBg: '#f5f3ff', badgeColor: '#6d28d9',
                items: [
                    { title: 'OST (Teresa Torres)', desc: 'Outcome → Oportunidades (entrevistas semanais) → Soluções → Experimentos.' },
                    { title: 'Design Sprint (Google Ventures)', desc: '5 dias: Mapa → Esboço → Decisão → Protótipo → Teste com 5 usuários.' },
                    { title: 'Lean Inception & PBB', desc: 'Aterrisar o Discovery validado em Canvas MVP, Story Map e PBIs prontos.' }
                ]
            }
        ],
        modules: [
            {
                id: 'disc-mod-4riscos',
                title: 'Os 4 Riscos de Cagan & Dual Track Agile (1 Único Time)',
                executiveSummary: 'Como blindar o time contra construir funcionalidades inúteis testando os 4 Riscos de Marty Cagan em conjunto (Product Trio: PM + Designer + Tech Lead) dentro de um Dual Track Agile verdadeiro.',
                didacticExplanation: 'O erro mais caro em tecnologia é fazer "Discovery em fase separada" onde designers entregam telas bonitas que a engenharia nunca viu, ou pular direto para código sem testar se o cliente realmente quer. No Dual Track real, o Product Trio valida os 4 riscos continuamente.',
                coreUseCases: [
                    'Evitar investir 3 meses de engenharia em ideias que não geram adoção.',
                    'Integrar PM, Product Designer e Tech Lead desde o primeiro dia da descoberta.',
                    'Substituir "fábrica de features" por times empoderados focados em problemas.'
                ],
                implementationBottlenecks: [
                    'Separar "Time de Discovery" e "Time de Delivery" em equipes distintas (cria novo silo!).',
                    'Testar apenas Usabilidade (protótipo bonito) esquecendo Risco de Valor e Viabilidade Técnica.',
                    'Paralisia por análise: ficar 4 meses pesquisando sem testar nada real.'
                ],
                successMetrics: [
                    '30–50% das ideias iniciais descartadas ou pivotadas barato antes de virar código.',
                    'Redução drástica de retrabalho técnico e features com <10% de uso.',
                    'Engenheiros participando de entrevistas e decisões desde o Discovery.'
                ],
                tradeOffs: [
                    { factor: 'Product Trio (PM + UX + Tech Lead)', advantage: 'Cobre Valor, Usabilidade e Viabilidade Técnica simultaneamente desde o dia 1.', disadvantage: 'Exige reservar 15–25% da agenda do Tech Lead para Discovery.' }
                ],
                failureCases: [
                    { scenario: 'UX e PM desenharam um fluxo lindo de recomendação por IA em 4 semanas, mas os dados não existiam no banco.', failureReason: 'Deixaram a Engenharia fora do Discovery (ignoraram o Risco de Viabilidade Técnica).', prevention: 'Tech Lead é membro permanente do Product Trio desde a primeira entrevista.' }
                ],
                readinessChecklist: [
                    { check: 'PM, Designer e Tech Lead validam juntos as hipóteses antes de virar backlog?', rationale: 'Garante cobertura dos 4 Riscos de Cagan sem handoffs.' },
                    { check: 'Temos um critério claro de "matar ou pivotar" uma ideia após o experimento?', rationale: 'Evita apego emocional à solução.' }
                ],
                antipatterns: [
                    'Chamar "Discovery" de fase longa de documentação em cascata antes do código.',
                    'Criar duas squads separadas (uma pensa, outra só coda).'
                ],
                expertInsights: [
                    'No Dual Track Agile, **descartar uma ideia ruim em 3 dias** economiza R$ 200 mil — celebre descartes validados na Review!'
                ],
                metricFormulas: [
                    {
                        name: 'ROI da Validação Barata (Discovery vs. Construir Errado)',
                        formulaExpression: '((CustoConstruir - CustoValidar) / CustoValidar) * 100',
                        unit: '% economia ROI',
                        explanation: 'Compara o custo de validar uma hipótese em 5 dias de Discovery (protótipo/teste) vs. construir direto em 6 semanas de engenharia e descobrir que o cliente não queria.',
                        applicationContext: 'Mostre para executivos impacientes por que 1 semana de Discovery economiza meses de código desperdiçado!',
                        variables: [
                            { id: 'CustoValidar', name: 'Custo de Validar no Discovery (R$ mil)', defaultValue: 12, min: 3, max: 40, step: 1 },
                            { id: 'CustoConstruir', name: 'Custo de Construir Direto (R$ mil)', defaultValue: 120, min: 30, max: 400, step: 10 }
                        ],
                        chartConfig: { varyingVariableId: 'CustoConstruir', min: 30, max: 300, step: 30 },
                        evalFn: (v) => v.CustoValidar > 0 ? ((v.CustoConstruir - v.CustoValidar) / v.CustoValidar) * 100 : 0,
                        noteFn: (v, r) => `💰 Validar antes custa apenas ${((v.CustoValidar / v.CustoConstruir) * 100).toFixed(0)}% do desenvolvimento — economia direta de R$ ${(v.CustoConstruir - v.CustoValidar)} mil por ideia descartada!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Os 4 Riscos de Cagan & Dual Track Agile (1 Único Time)',
                    feynmanExplanation: {
                        child: 'Antes de construir uma casa na árvore gigante, você faz uma maquete de papelão e pergunta pros amigos se eles querem brincar lá — se ninguém gostar, você só gastou papelão!',
                        teen: 'Discovery é checar 4 coisas antes de gastar meses programando: o cliente quer? É fácil de usar? Dá pra programar? E dá dinheiro/pode por lei? E quem testa isso é o MESMO time que vai construir.',
                        college: 'Marty Cagan (Inspired) estrutura Product Discovery em torno dos 4 Riscos (Value, Usability, Feasibility, Business Viability), operados em paralelo ao Delivery (Dual Track Agile) pelo Product Trio.',
                        expert: 'O Dual Track Agile verdadeiro elimina o handoff entre pesquisa e implementação mantendo um único time multifuncional co-responsável por reduzir incerteza no fluxo Upstream antes de comprometer capacidade cara de engenharia no Downstream.'
                    },
                    mentalModels: [
                        {
                            title: 'A Maquete de Arquitetura antes do Concreto',
                            analogy: 'Mudar uma parede na maquete custa R$ 10 e 5 minutos; quebrar uma parede de concreto pronta custa R$ 50 mil e 3 semanas.',
                            mapping: [
                                { source: 'Maquete de papelão', target: 'Protótipo / Experimento de Discovery', explanation: 'Barato, rápido e descartável sem dor.' },
                                { source: 'Derrubar concreto pronto', target: 'Refazer feature em produção', explanation: 'Custo 10× a 50× maior + atraso de oportunidade.' },
                                { source: 'Arquiteto + Engenheiro + Cliente na maquete', target: 'Product Trio (PM + UX + Tech Lead)', explanation: 'Valida os 4 Riscos antes da obra começar.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Pelo menos metade das nossas ideias não funciona', explanation: 'Mesmo em empresas de elite (Google, Amazon, Netflix), a maioria das hipóteses falha no primeiro teste.', whyItMatters: 'Testar rápido e barato é questão de sobrevivência.' },
                        { principle: 'Engenharia é fonte de inovação, não mão de obra barata', explanation: 'Quando devs veem a dor real do cliente, propõem soluções 10× mais simples e criativas.', whyItMatters: 'Product Trio sempre inclui Tech Lead.' },
                        { principle: 'Dual Track são duas trilhas, NÃO dois times', explanation: 'Separar "quem pensa" de "quem faz" recria a cascata com nome bonito.', whyItMatters: 'Mantém contexto vivo e responsabilidade compartilhada.' }
                    ],
                    problemContext: {
                        theProblem: 'Times ágeis entregavam código limpo toda Sprint, mas 60% das funcionalidades lançadas tinham adoção quase zero.',
                        theOldWay: 'Pular direto da ideia do diretor para o backlog de desenvolvimento sem validar os 4 riscos.',
                        theSolution: 'Operar Dual Track Agile com Product Trio validando Valor, Usabilidade, Viabilidade Técnica e Negócio antes de escalar código.',
                        paradigmShift: 'De "quão rápido conseguimos codar essa ideia?" para "como provamos em 5 dias se essa ideia merece virar código?".'
                    },
                    mechanics: [
                        {
                            phase: '1. Formar o Product Trio & Checar os 4 Riscos',
                            description: 'Antes de qualquer iniciativa média/grande entrar em Delivery, PM, UX e Tech Lead pontuam onde está o maior risco.',
                            technicalDetails: 'Ataque sempre a suposição mais arriscada primeiro (Riskiest Assumption Test — RAT).',
                            codeOrConfigExample: 'Checklist 4 Riscos:\n[?] Valor (cliente usa?)  [?] Usabilidade (entende?)  [?] Técnico (viável?)  [?] Negócio (rentável/legal?)'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Ideia de criar um "Assistente de Compras por Voz" estimado em R$ 180 mil (3 meses)',
                            inputs: [
                                { name: 'Custo Estimado', value: 'R$ 180 mil (3 meses)' },
                                { name: 'Maior Risco', value: 'Valor (cliente falaria no app?)' },
                                { name: 'Experimento RAT', value: 'Botão "Fake Door" + 8 entrevistas' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Protótipo + Fake Door (4 dias)', action: 'Colocaram botão de microfone monitorado + entrevista com quem clicou.', result: 'Apenas 1,8% clicou!' },
                                { step: '2. Entrevistas (3 dias)', action: 'Descobriram que clientes queriam "recomprar último carrinho em 1 clique", não voz.', result: 'Dor real descoberta' },
                                { step: '3. Pivotar Solução', action: 'Descartaram voz e lançaram "Repetir Pedido" em 2 semanas.', result: '34% dos clientes usaram!' }
                            ],
                            finalOutput: 'Economizaram R$ 168 mil evitando feature que ninguém queria e acertaram em cheio na dor real!',
                            businessImpact: 'Aumento de 22% na recorrência de compras com 1/6 do custo planejado.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Vamos criar uma squad só de Discovery para alimentar a squad de Delivery.', reality: 'Cria handoff, perda de contexto e devs desengajados atuando como "fábrica de código".', howToAvoid: 'Mantenha Discovery e Delivery dentro da mesma squad com o Product Trio puxando a validação.' }
                    ],
                    expertNuances: [
                        { nuance: 'Discovery de Produtos de IA (5º Risco: Dados & Alucinação)', scenario: 'Time valida valor e UX num protótipo Figma, mas o modelo de IA alucina em 30% dos casos reais.', expertApproach: 'Em produtos de IA, valide viabilidade técnica + qualidade dos dados reais (Evals) JÁ na semana 1 com um protótipo funcional mínimo, nunca só no Figma!' }
                    ],
                    activeRecall: [
                        { question: 'Quais são os 4 Riscos de Produto de Marty Cagan e quem lidera cada um?', hint: 'PM, UX, Engenharia e Negócio.', answer: '**Valor** (PM), **Usabilidade** (UX/Designer), **Viabilidade Técnica** (Engenharia/Tech Lead) e **Viabilidade de Negócio** (PM + Stakeholders/Jurídico/Comercial).' },
                        { question: 'Qual o maior anti-padrão ao tentar implementar Dual Track Agile?', hint: 'Pense na divisão de times.', answer: 'Dividir em **dois times separados** ("Time de Discovery" vs. "Time de Delivery"), recriando silos e handoffs.' }
                    ]
                }
            },
            {
                id: 'disc-mod-ost',
                title: 'Continuous Discovery & Árvore de Oportunidades — OST (Teresa Torres)',
                executiveSummary: 'Como sair de pesquisas esporádicas de uma vez por ano para um hábito semanal sustentável: entrevistar clientes toda semana e mapear tudo na Opportunity Solution Tree (Outcome → Oportunidades → Soluções → Experimentos).',
                didacticExplanation: 'Sem um mapa visual, entrevistas viram pilhas de notas esquecidas no Notion. A Árvore OST (Teresa Torres) conecta visualmente cada entrevista e experimento diretamente à meta de negócio (Outcome), impedindo que o time se apaixone por uma única solução.',
                coreUseCases: [
                    'Estruturar descoberta contínua semanal em times de produto maduros.',
                    'Comparar 3 soluções diferentes para a mesma dor antes de escolher qual construir.',
                    'Mostrar para a liderança exatamente POR QUE o time escolheu testar a solução X.'
                ],
                implementationBottlenecks: [
                    'Fazer entrevistas perguntando "você gostou da minha ideia?" (viés de confirmação!).',
                    'Pular a camada de Oportunidades e pendurar Soluções direto abaixo do Outcome.',
                    'Testar a solução inteira de uma vez em vez de testar as suposições individuais.'
                ],
                successMetrics: [
                    'Pelo menos 1 contato/entrevista com cliente real toda semana.',
                    'Sempre ≥ 3 ideias de solução comparadas por oportunidade prioritária.',
                    'Múltiplos micro-experimentos de suposição rodando por semana.'
                ],
                tradeOffs: [
                    { factor: 'Testar Suposições vs. Testar Soluções Inteiras', advantage: 'Micro-testes de suposição levam horas/dias e reduzem risco drasticamente.', disadvantage: 'Exige disciplina para quebrar uma ideia nas suas premissas invisíveis.' }
                ],
                failureCases: [
                    { scenario: 'Time entrevistou 10 clientes perguntando "Você usaria um app com IA?" e 9 disseram sim — mas no lançamento ninguém usou.', failureReason: 'Perguntas hipotéticas sobre o futuro geram respostas educadas falsas ("Mom Test" violado).', prevention: 'Pergunte sempre sobre histórias específicas do PASSADO recente ("Conte a última vez que você tentou fazer X").' }
                ],
                readinessChecklist: [
                    { check: 'Nossa OST tem 4 níveis claros: Outcome → Oportunidades → Soluções → Experimentos?', rationale: 'Mantém o foco no problema antes de pular para soluções.' },
                    { check: 'Entrevistamos clientes sobre fatos passados reais (nunca "você usaria se...")?', rationale: 'Comportamento passado prevê comportamento futuro; opinião hipotética mente.' }
                ],
                antipatterns: [
                    'Usar a OST só para justificar uma solução que o diretor já mandou fazer.',
                    'Fazer 20 entrevistas em janeiro e zero nos 11 meses seguintes.'
                ],
                expertInsights: [
                    'Regra de ouro de Teresa Torres: **nunca pergunte "você gostaria de X?"** — peça: *"Me conte passo a passo a última vez que você passou por isso."*!'
                ],
                metricFormulas: [
                    {
                        name: 'Cadência de Aprendizado Contínuo (Experimentos/Trimestre)',
                        formulaExpression: 'ExperimentosPorSemana * 12',
                        unit: 'experimentos / Q',
                        explanation: 'Mostra o volume de aprendizado real acumulado em 1 trimestre (12 semanas) quando o Product Trio mantém o hábito semanal de testar micro-suposições.',
                        applicationContext: 'Use para calibrar o ritmo do Continuous Discovery na sua squad.',
                        variables: [
                            { id: 'ExperimentosPorSemana', name: 'Micro-experimentos testados/semana', defaultValue: 2, min: 0.5, max: 5, step: 0.5 }
                        ],
                        chartConfig: { varyingVariableId: 'ExperimentosPorSemana', min: 0.5, max: 5, step: 0.5 },
                        evalFn: (v) => v.ExperimentosPorSemana * 12,
                        noteFn: (v, r) => r >= 18
                            ? `🚀 Ritmo de elite! ${r.toFixed(0)} experimentos validados por trimestre transformam decisões em evidência pura.`
                            : `🌱 Bom início (${r.toFixed(0)}/trimestre): tente quebrar soluções em testes menores de suposição para acelerar!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Continuous Discovery & Árvore de Oportunidades — OST (Teresa Torres)',
                    feynmanExplanation: {
                        child: 'É uma árvore de detetive: no topo está o tesouro que queremos achar (Outcome), nos galhos estão as pistas e dores das pessoas (Oportunidades), nas folhas estão ideias de como ajudar (Soluções) e nos testes descobrimos qual funciona!',
                        teen: 'Em vez de chutar 1 ideia só e torcer, você conversa com usuários toda semana, anota as dores reais numa árvore visual, pensa em 3 soluções diferentes pra melhor dor e faz testes rápidos antes de programar.',
                        college: 'A Opportunity Solution Tree (Teresa Torres) organiza Continuous Discovery em 4 níveis hierárquicos (Outcome → Opportunities → Solutions → Assumption Tests), promovendo pensamento divergente estruturado e testes rápidos de suposições.',
                        expert: 'Ao decompor cada solução candidata em suas suposições críticas de Valor, Usabilidade, Viabilidade e Ética e testá-las continuamente via contatos semanais com clientes, a OST reduz viés de confirmação e maximiza eficiência de alocação de P&D.'
                    },
                    mentalModels: [
                        {
                            title: 'A Árvore Decisória de 4 Camadas (OST)',
                            analogy: 'Não corte o primeiro galho que ver — mapeie a copa inteira para escolher o ramo com mais frutos maduros.',
                            mapping: [
                                { source: 'Raiz / Topo da Árvore', target: 'Outcome (Meta Mensurável)', explanation: 'Ex.: Aumentar ativação em 7 dias de 30% para 45%.' },
                                { source: 'Galhos Principais', target: 'Oportunidades (Dores / Desejos)', explanation: 'Extraídas de histórias reais de entrevistas com usuários.' },
                                { source: 'Ramos Secundários', target: 'Soluções (Mínimo 3 por dor)', explanation: 'Evita o erro de "ou fazemos A ou nada" (compare A vs. B vs. C!).' },
                                { source: 'Frutos / Provas', target: 'Testes de Suposição', explanation: 'Experimentos rápidos (1–3 dias) que validam cada premissa.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Compare múltiplas soluções (Compare & Contrast)', explanation: 'Avaliar 1 ideia isolada gera viés; comparar 3 opções revela imediatamente falhas e sinergias.', whyItMatters: 'Eleva drasticamente a qualidade das decisões de produto.' },
                        { principle: 'Fatos passados > opiniões futuras', explanation: 'Humanos são péssimos prevendo o próprio comportamento futuro, mas ótimos lembrando dores reais recentes.', whyItMatters: 'Base de entrevistas confiáveis (Story-based interviewing).' },
                        { principle: 'Pequenos hábitos semanais vencem maratonas anuais', explanation: 'Conversar com 1 cliente por semana mantém o mapa mental sempre atualizado.', whyItMatters: 'Evita decisões baseadas em pesquisas obsoletas.' }
                    ],
                    problemContext: {
                        theProblem: 'Times faziam grandes projetos de pesquisa 1× por ano e depois passavam 11 meses construindo features no escuro.',
                        theOldWay: 'Listas de soluções soltas desconectadas de entrevistas e metas de negócio.',
                        theSolution: 'Manter a Árvore OST viva atualizada toda semana com entrevistas baseadas em histórias reais e testes de suposição.',
                        paradigmShift: 'De "pesquisa pontual e soluções isoladas" para "descoberta contínua semanal mapeada visualmente na OST".'
                    },
                    mechanics: [
                        {
                            phase: '1. Montar a OST do Outcome até os Testes de Suposição',
                            description: 'Defina 1 Outcome claro no topo, mapeie Oportunidades das entrevistas, gere 3 Soluções para a melhor oportunidade e teste as suposições.',
                            technicalDetails: 'Automatize o recrutamento de clientes (pop-up in-app ou convite via CS) para ter 1 entrevista toda semana sem esforço.',
                            codeOrConfigExample: '[Outcome: Retenção +15%]\n   ├── Oportunidade: "Esqueço de renovar assinatura"\n   │      ├── Solução A: Lembrete WhatsApp  → Teste: Envio manual p/ 20 clientes\n   │      └── Solução B: Renovação 1-clique → Teste: Protótipo clicável (5 usuários)'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'SaaS B2B com 45% de abandono durante o onboarding na primeira semana',
                            inputs: [
                                { name: 'Outcome Alvo', value: 'Ativação D7: 55% → 75%' },
                                { name: 'Cadência Entrevistas', value: '2 clientes / semana' },
                                { name: 'Soluções Comparadas', value: '3 opções p/ maior dor' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Entrevistas (2 semanas)', action: 'Ouviram 4 novos clientes contando a última tentativa de configurar a conta.', result: 'Dor #1: importar planilha' },
                                { step: '2. Gerar 3 Soluções na OST', action: 'Compararam: (A) Vídeo tutorial, (B) Template pronto, (C) Importador guiado.', result: 'Testaram B e C em 3 dias' },
                                { step: '3. Escalar a Vencedora', action: 'Template pronto + importador reduziu travamento em 70% nos testes.', result: 'Ativação subiu p/ 74%' }
                            ],
                            finalOutput: 'Ativação saltou de 55% para 74% (+19 p.p.) descartando o vídeo tutorial que ninguém assistia!',
                            businessImpact: 'Aumento direto de receita recorrente (MRR) sem gastar 1 real extra em aquisição.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Oportunidade na OST é o mesmo que "colocar uma solução disfarçada" (ex.: "Falta de botão de exportar").', reality: '"Falta de botão" já é solução! A oportunidade é a dor do usuário ("Preciso compartilhar o relatório com meu chefe toda segunda").', howToAvoid: 'Reescreva toda oportunidade na 1ª pessoa expressando a dor/necessidade do cliente sem citar interface.' }
                    ],
                    expertNuances: [
                        { nuance: 'Recrutamento Contínuo Sem Fricção', scenario: 'Product Trio desiste de entrevistas semanais porque dá muito trabalho agendar clientes.', expertApproach: 'Instale um gatilho automático no produto (ex.: banner discreto após ação-chave oferecendo gift card + link Calendly) para o calendário se preencher sozinho toda semana.' }
                    ],
                    activeRecall: [
                        { question: 'Quais são os 4 níveis da Opportunity Solution Tree (OST) de cima para baixo?', hint: 'Meta → Dor → Ideia → Prova.', answer: '**1. Outcome** (Meta desejada) → **2. Oportunidades** (Dores/necessidades) → **3. Soluções** (Múltiplas ideias) → **4. Testes de Suposição** (Experimentos).' },
                        { question: 'Por que devemos evitar perguntar "Você usaria essa funcionalidade?" nas entrevistas?', hint: 'Lembre do viés de educação ("Mom Test").', answer: 'Porque perguntas hipotéticas sobre o futuro geram **falsos positivos** (as pessoas querem ser educadas). Pergunte sempre por **fatos e histórias reais do passado**.' }
                    ]
                }
            },
            {
                id: 'disc-mod-design-sprint',
                title: 'Design Sprint (5 Dias) & Pretotipagem de Experimentos',
                executiveSummary: 'Como comprimir meses de debate em 5 dias estruturados (Google Ventures: Mapa → Esboço → Decisão → Protótipo → Teste com 5 usuários) e usar pretotipagem para validar demanda real antes do MVP.',
                didacticExplanation: 'Quando um desafio é grande, estratégico e arriscado, debater em reuniões infinitas não traz respostas. Em 5 dias de Design Sprint você constrói uma "fachada realista" (sem backend!) e observa 5 usuários reais reagindo na sexta-feira.',
                coreUseCases: [
                    'Desafios de alto risco ou inovação onde ninguém sabe qual o melhor caminho.',
                    'Alinhar executivos, design e engenharia em 1 semana com prova real de usuários.',
                    'Testar novos produtos ou fluxos críticos antes de investir meses de código.'
                ],
                implementationBottlenecks: [
                    'Querer construir um protótipo "perfeito demais" na quinta-feira com código real.',
                    'Esquecer de recrutar os 5 usuários reais logo na segunda/terça-feira.',
                    'Não ter o Decisor (Decider) participando nos momentos-chave de escolha.'
                ],
                successMetrics: [
                    '5 entrevistas reais concluídas na sexta-feira com padrões claros observados.',
                    'Decisão objetiva no fim do Dia 5: Avançar, Ajustar ou Descartar.',
                    '85% dos problemas críticos de usabilidade descobertos com apenas 5 usuários (Lei de Nielsen).'
                ],
                tradeOffs: [
                    { factor: 'Design Sprint (5 Dias Focados)', advantage: 'Velocidade absurda de aprendizado com custo fixo de 1 semana.', disadvantage: 'Não serve para problemas triviais do dia a dia (exige agenda dedicada).' }
                ],
                failureCases: [
                    { scenario: 'Time rodou Design Sprint de segunda a quinta, mas esqueceu de agendar os 5 usuários para sexta.', failureReason: 'Recrutamento deixado para última hora.', prevention: 'Iniciar o recrutamento dos 5 usuários no Dia 1 (segunda-feira de manhã)!' }
                ],
                readinessChecklist: [
                    { check: 'Temos um Decisor (Decider) confirmado e um desafio estratégico claro?', rationale: 'Evita retrabalho ou veto executivo na sexta-feira.' },
                    { check: 'Os 5 usuários reais já estão agendados para a sexta-feira?', rationale: 'Sem teste real com usuários, o Design Sprint vira apenas workshop interno.' }
                ],
                antipatterns: [
                    'Testar o protótipo só com colegas da própria empresa (viés interno).',
                    'Tentar codar backend de verdade na quinta-feira do Design Sprint.'
                ],
                expertInsights: [
                    'A pesquisa clássica de Jakob Nielsen provou que testar com **5 usuários reais** já revela ~85% dos problemas críticos de usabilidade — mais do que isso começa a gerar retorno decrescente!'
                ],
                metricFormulas: [
                    {
                        name: 'Curva de Nielsen — % de Problemas Descobertos por Nº de Usuários',
                        formulaExpression: '1 − (1 − 0,31)^Usuários  (%)',
                        unit: '% problemas encontrados',
                        explanation: 'Fórmula empírica de Jakob Nielsen: cada usuário revela ~31% das falhas ainda ocultas, fazendo com que apenas 5 usuários já descubram ~85% dos problemas críticos em 1 único dia!',
                        applicationContext: 'Use para defender testes rápidos com 5 usuários em vez de esperar pesquisas caras com 50 pessoas.',
                        presets: [
                            { label: '🟡 1 Usuário (31%)', values: { Usuarios: 1 } },
                            { label: '🔵 3 Usuários (67%)', values: { Usuarios: 3 } },
                            { label: '🟢 5 Usuários — Ponto Doce (84%)', values: { Usuarios: 5 } },
                            { label: '🏛️ 10 Usuários (98%)', values: { Usuarios: 10 } }
                        ],
                        variables: [
                            { id: 'Usuarios', name: 'Número de usuários testados', defaultValue: 5, min: 1, max: 12, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'Usuarios', min: 1, max: 10, step: 1 },
                        evalFn: (v) => (1 - Math.pow(0.69, v.Usuarios)) * 100,
                        liveEquationFn: (v, r) => `1 − (0,69)^${v.Usuarios} = ${(1 - Math.pow(0.69, v.Usuarios)).toFixed(2).replace('.', ',')} ⇒ ${Math.round(r)}% das falhas`,
                        noteFn: (v, r) => v.Usuarios >= 5
                            ? `✅ Ponto ótimo de Nielsen! Com ${v.Usuarios} usuários você já descobre ~${Math.round(r)}% das falhas críticas!`
                            : `⚠️ Com apenas ${v.Usuarios} usuário(s), ~${Math.round(100 - r)}% das falhas ainda passam despercebidas — mire em 5 usuários!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Design Sprint (5 Dias) & Pretotipagem de Experimentos',
                    feynmanExplanation: {
                        child: 'Em Hollywood, eles constroem só a frente das casas de madeira para gravar o filme rapidinho — não constroem encanamento nem quarto! No Design Sprint você faz uma fachada parecida e testa na sexta-feira.',
                        teen: 'Design Sprint é um atalho no tempo: em 5 dias (Seg Mapa → Ter Ideias → Qua Escolha → Qui Protótipo → Sex Teste c/ 5 pessoas) você descobre se sua ideia funciona sem gastar 3 meses programando.',
                        college: 'O Design Sprint (Jake Knapp / Google Ventures) condensa entendimento do problema, divergência individual (Crazy 8s), decisão estruturada, prototipagem de fachada e validação qualitativa com 5 usuários (curva de Nielsen) em 5 dias.',
                        expert: 'Combinar Design Sprint para desbloquear apostas estratégicas de alto risco com pretotipagem Lean (Alberto Savoia — Fake Door, Wizard of Oz, Concierge) testa intenção real de mercado ("skin in the game") com fração mínima do custo de um MVP codificado.'
                    },
                    mentalModels: [
                        {
                            title: 'Cenário de Cinema (Fachada de Hollywood)',
                            analogy: 'Parece 100% real para quem olha de frente na câmera, mas leva 1 dia para montar e não tem nada pesado por trás.',
                            mapping: [
                                { source: 'Fachada realista de madeira', target: 'Protótipo Figma Clicável (Dia 4)', explanation: 'Qualidade visual suficiente para reações autênticas sem 1 linha de código.' },
                                { source: 'Estreia teste com plateia', target: 'Teste com 5 Usuários (Dia 5)', explanation: 'Mostra exatamente onde as pessoas sorriem ou travam.' },
                                { source: 'Regravar cena barata', target: 'Ajustar ou Descartar antes do Delivery', explanation: 'Evita gastar o orçamento inteiro num filme que não empolga.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Trabalhar sozinho juntos > brainstorm barulhento', explanation: 'No Design Sprint, todos esboçam em silêncio (Crazy 8s) antes de votar — evitando que só os extrovertidos dominem.', whyItMatters: 'Extrai as melhores ideias de introspectivos e especialistas.' },
                        { principle: 'Reação real > opinião em sala de reunião', explanation: '5 minutos vendo um usuário real travar encerram 5 semanas de debate interno.', whyItMatters: 'Substitui achismo por evidência observável.' },
                        { principle: '5 usuários já entregam ~85% dos insights', explanation: 'Curva de Nielsen garante retorno máximo com esforço mínimo.', whyItMatters: 'Cabe inteiro na sexta-feira!' }
                    ],
                    problemContext: {
                        theProblem: 'Decisões de produto estratégicas se arrastavam por meses em reuniões circulares sem consenso nem prova com clientes.',
                        theOldWay: 'Debates intermináveis baseados em opinião até construir um MVP caro de 4 meses no escuro.',
                        theSolution: 'Executar um Design Sprint de 5 dias com protótipo de fachada validado por 5 usuários reais na sexta.',
                        paradigmShift: 'De "debater meses e codar no escuro" para "aprender em 5 dias com evidência real de 5 usuários".'
                    },
                    mechanics: [
                        {
                            phase: '1. Os 5 Dias do Design Sprint (Ritmo Exato)',
                            description: 'Seg: Mapear alvo · Ter: Esboçar (Crazy 8s) · Qua: Decidir (Super Voto + Storyboard) · Qui: Protótipo Fachada · Sex: Testar c/ 5 usuários.',
                            technicalDetails: 'Reserve 1 sala (ou Miro) com 5–7 pessoas (incluindo o Decisor) e zero reuniões paralelas.',
                            codeOrConfigExample: 'SEG Mapa → TER Crazy 8s → QUA Storyboard → QUI Fachada (Figma) → SEX 5 Usuários (85% insights!)'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Seguradora querendo lançar contratação 100% digital sem saber por que clientes abandonavam a cotação',
                            inputs: [
                                { name: 'Tempo Alocado', value: '5 dias (Seg → Sex)' },
                                { name: 'Equipe Sprint', value: '6 pessoas + Diretor (Decisor)' },
                                { name: 'Usuários na Sexta', value: '5 clientes reais' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Seg–Qua: Foco & Storyboard', action: 'Focaram na tela de cotação e escolheram fluxo de 3 perguntas simples.', result: 'Storyboard aprovado pelo Decisor' },
                                { step: '2. Qui: Protótipo Figma', action: 'Montaram fachada clicável completa em 7 horas sem backend.', result: 'Protótipo indistinguível de app real' },
                                { step: '3. Sex: 5 Entrevistas', action: '4 de 5 usuários travaram na pergunta técnica de "franquia reduzida" — simplificaram a linguagem.', result: 'Falha crítica descoberta em 1 dia' }
                            ],
                            finalOutput: 'Fluxo validado em 5 dias com descoberta que teria custado 2 meses de retrabalho pós-lançamento!',
                            businessImpact: 'Conversão da nova cotação digital subiu 41% logo no lançamento.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Se o teste de sexta-feira mostrar que os usuários não gostaram, o Design Sprint falhou!', reality: 'Pelo contrário! Descobrir que uma ideia não funciona em 5 dias (em vez de 5 meses) é uma VITÓRIA gigantesca.', howToAvoid: 'Alinhe com a liderança na segunda-feira que o objetivo do Design Sprint é APRENDER rápido, não confirmar ego.' }
                    ],
                    expertNuances: [
                        { nuance: 'Pretotipagem "Skin in the Game" (Alberto Savoia)', scenario: 'Usuários elogiam o protótipo no Figma, mas você precisa saber se eles realmente pagariam.', expertApproach: 'Complemente com pretotipagem de mercado (Landing page com botão "Reservar agora", Fake Door ou Concierge manual) para medir comportamento real, não só elogio.' }
                    ],
                    activeRecall: [
                        { question: 'Qual a sequência exata dos 5 dias do Design Sprint (Google Ventures)?', hint: 'M → E → D → P → T.', answer: '**Seg:** Mapear o alvo · **Ter:** Esboçar soluções (Crazy 8s) · **Qua:** Decidir & Storyboard · **Qui:** Prototipar fachada · **Sex:** Testar com 5 usuários reais.' },
                        { question: 'Por que o Design Sprint testa exatamente com 5 usuários na sexta-feira?', hint: 'Lembre da curva de Jakob Nielsen.', answer: 'Porque segundo a curva de **Jakob Nielsen**, **5 usuários** já revelam cerca de **85% dos problemas críticos**, sendo o ponto ótimo entre velocidade e aprendizado.' }
                    ]
                }
            }
        ]
    };
})();
