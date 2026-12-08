// Dados Oficiais de Imersão "Ensina-Tudo Studio" — Onda 2 (Novos Tópicos P0): OKRs & Lean/PDCA/A3
(function () {
    window.ENSINA_TUDO_CATALOG = window.ENSINA_TUDO_CATALOG || {};

    // =========================================================================
    // 1. OKRs & ESTRATÉGIA DE RESULTADOS (okrs-view)
    // =========================================================================
    window.ENSINA_TUDO_CATALOG['okrs-view'] = {
        themeColor: '#0f766e',
        icon: '🎯',
        kicker: 'Trilha Estruturada · Alinhamento Estratégico & Gestão por Outcomes',
        subject: 'OKRs & Estratégia de Resultados',
        overview: 'Como transformar estratégia abstrata em foco trimestral mensurável: desenhar Objetivos inspiradores e Key Results baseados em Outcomes (nunca listas de tarefas), cascatear de forma bidirecional com OKR Canvas, conduzir Check-ins semanais de confiança e conectar o Product Backlog aos KRs.',
        corePhilosophy: 'OKR não serve para controlar tarefas — serve para concentrar a energia finita da empresa nos poucos resultados mensuráveis que realmente mudam o jogo neste trimestre.',
        pillarsTitle: 'Pilares da Disciplina de OKRs',
        pillarsBadge: 'Outcomes · Alinhamento · Cadência Semanal',
        pillars: [
            {
                badge: '🎯 OUTCOMES > OUTPUTS',
                badgeBg: '#f0fdfa', badgeColor: '#0f766e',
                items: [
                    { title: 'Objetivo Inspirador + 3 KRs', desc: 'Direção qualitativa clara ancorada em 2 a 4 indicadores "De X → Para Y".' },
                    { title: 'Roofshots vs. Moonshots', desc: 'Separar compromissos obrigatórios (100%) de metas aspiracionais (zona 0.7).' },
                    { title: 'Guardrail Metrics', desc: 'Contrapesos de qualidade/margem impedem bater metas destruindo valor futuro.' }
                ]
            },
            {
                badge: '🧭 ALINHAMENTO BIDIRECIONAL',
                badgeBg: '#eff6ff', badgeColor: '#1d4ed8',
                items: [
                    { title: '60% Bottom-Up / 40% Top-Down', desc: 'Diretoria dá direção estratégica; squads propõem como mover as alavancas.' },
                    { title: 'OKR Canvas em 1 Página', desc: 'Conecta Objetivo, KRs, Guardrails, Hipóteses e Dependências antes do Dia 1.' },
                    { title: 'Alinhamento Horizontal', desc: 'Mural cross-squad elimina metas conflitantes entre áreas antes de começar.' }
                ]
            },
            {
                badge: '🔄 CHECK-IN & BACKLOG VIVO',
                badgeBg: '#ecfdf5', badgeColor: '#047857',
                items: [
                    { title: 'Check-in Semanal (15 min)', desc: 'Progresso real, termômetro de confiança (0–10), bloqueios e prioridades.' },
                    { title: 'Scoring 0.0–1.0 sem Punição', desc: 'Avaliação transparente para aprendizado — nunca fórmula mecânica de PLR.' },
                    { title: 'Tag KR no Backlog', desc: 'Garantir que 60%–75% da capacidade da squad realmente alimente os OKRs.' }
                ]
            }
        ],
        modules: [
            {
                id: 'okr-mod-design-outcomes',
                title: 'Anatomia de OKRs: Outcomes vs. Outputs, Moonshots & Guardrails',
                executiveSummary: 'Como escrever Objetivos memoráveis e Key Results quantitativos orientados a mudança de comportamento — eliminando a armadilha dos "OKRs disfarçados de lista de projetos".',
                didacticExplanation: 'Se o seu KR diz "entregar o módulo de relatórios até junho", você pode entregar no prazo e ninguém usar — ou seja, 100% de Output e 0% de impacto! Um KR de verdade mede o **Outcome** ("aumentar uso semanal do módulo de relatórios por clientes ativos de 18% para 55%").',
                coreUseCases: [
                    'Reescrever metas vagas ou listas de tarefas da diretoria em OKRs trimestrais claros.',
                    'Calibrar metas esticadas (Moonshots, alvo 0.7) vs. compromissos operacionais (Roofshots, alvo 1.0).',
                    'Definir métricas de guarda (Guardrails) para impedir otimizações tóxicas.'
                ],
                implementationBottlenecks: [
                    'Definir 7 Objetivos e 25 KRs por área (dispersão total de foco).',
                    'Escolher métricas de vaidade ou sem fonte de dados confiável para medir toda semana.'
                ],
                successMetrics: [
                    '100% dos KRs expressos como mudança mensurável "De X → Para Y" com dado atualizado semanalmente.',
                    'No máximo 3 Objetivos por squad/nível com clareza total de prioridade.'
                ],
                tradeOffs: [
                    { factor: 'OKR Orientado a Outcome vs. Lista de Entregas', advantage: 'Empodera o time a pivotar soluções quando uma feature não move o ponteiro.', disadvantage: 'Exige maturidade de liderança para tolerar incerteza nas iniciativas.' }
                ],
                failureCases: [
                    { scenario: 'Squad fechou 100% das 14 features prometidas no trimestre, mas a retenção de clientes caiu 5%.', failureReason: 'Todos os KRs eram entregas (outputs) sem medição de uso ou retenção (outcome).', prevention: 'Aplicar o teste do "e daí?": pergunte *"se lançarmos isso, qual comportamento humano vai mudar?"* — essa resposta é o KR!' }
                ],
                readinessChecklist: [
                    { check: 'Cada KR tem baseline (X), meta (Y) e fonte de dado automatizada?', rationale: 'Sem baseline não existe progresso mensurável.' },
                    { check: 'O time consegue distinguir claramente o que é KR (resultado) e o que é Iniciativa (hipótese)?', rationale: 'Iniciativas mudam; o KR permanece como norte.' }
                ],
                antipatterns: [
                    'Escrever KRs binários ("0 ou 1: lançar projeto X").',
                    'Usar OKR sem métrica de guarda (ex.: crescer vendas derrubando NPS).'
                ],
                expertInsights: [
                    'Fórmula infalível para converter tarefa em KR: pegue a entrega (*"Lançar checkout PIX"*) e pergunte **"por quê?"** duas vezes → *"Reduzir abandono de carrinho de 42% para 28%"*!'
                ],
                metricFormulas: [
                    {
                        name: 'Score Consolidado do Objetivo (Escala Oficial 0.0 – 1.0)',
                        formulaExpression: '(KR1 + KR2 + KR3) ÷ 300',
                        unit: 'score (0.00–1.00)',
                        explanation: 'Calcula a pontuação oficial de um Objetivo na escala Google (0.0 a 1.0) a partir do atingimento percentual (%) de seus 3 Key Results, classificando automaticamente em Vermelho, Amarelo ou Zona Verde de Sucesso (≥ 0.70).',
                        applicationContext: 'Use no Check-in quinzenal e no fechamento trimestral para calibrar a ambição dos OKRs da squad.',
                        presets: [
                            { label: '🔴 Crítico / Travado (0.30)', values: { KR1: 40, KR2: 30, KR3: 20 } },
                            { label: '🟡 Progresso Parcial (0.57)', values: { KR1: 70, KR2: 55, KR3: 45 } },
                            { label: '🟢 Sucesso Moonshot (0.77)', values: { KR1: 85, KR2: 75, KR3: 70 } },
                            { label: '⚠️ Fácil Demais? (1.00)', values: { KR1: 100, KR2: 100, KR3: 100 } }
                        ],
                        variables: [
                            { id: 'KR1', name: 'Atingimento do Key Result 1 (%)', defaultValue: 80, min: 0, max: 100, step: 5 },
                            { id: 'KR2', name: 'Atingimento do Key Result 2 (%)', defaultValue: 70, min: 0, max: 100, step: 5 },
                            { id: 'KR3', name: 'Atingimento do Key Result 3 (%)', defaultValue: 65, min: 0, max: 100, step: 5 }
                        ],
                        chartConfig: { varyingVariableId: 'KR1', min: 0, max: 100, step: 10 },
                        evalFn: (v) => (v.KR1 + v.KR2 + v.KR3) / 300,
                        liveEquationFn: (v, r) => `(${v.KR1}% + ${v.KR2}% + ${v.KR3}%) ÷ 300 = ${r.toFixed(2)} (escala 0.0–1.0)`,
                        noteFn: (v, r) => r >= 0.95
                            ? `⚠️ Score ${r.toFixed(2)}: se for Roofshot (compromisso), parabéns! Se for Moonshot, pode indicar metas conservadoras demais (sandbagging).`
                            : r >= 0.70
                                ? `🚀 Zona Verde de Sucesso (${r.toFixed(2)})! Alinhamento excelente para OKRs aspiracionais (sweet spot 0.70–0.85).`
                                : r >= 0.40
                                    ? `⚠️ Zona Amarela (${r.toFixed(2)}): houve avanço real, mas faltou tração — investigue quais iniciativas não moveram o ponteiro.`
                                    : `🚨 Zona Vermelha (${r.toFixed(2)})! Progresso insuficiente — revise foco, bloqueios sistêmicos ou premissa do Objetivo!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Anatomia de OKRs: Outcomes vs. Outputs, Moonshots & Guardrails',
                    feynmanExplanation: {
                        child: 'Seu objetivo não é "estudar 2 horas por dia" (tarefa); seu objetivo é "mandar super bem em matemática", medido por subir a nota de 6 para 9!',
                        teen: 'Output é o que você fez (lançar tela); Outcome é o resultado real (usuários comprando mais rápido). OKR mede Outcome — e bater 0.7 numa meta difícil já é vitória!',
                        college: 'OKRs estruturam alinhamento estratégico separando direção qualitativa (Objective), indicadores quantitativos de impacto (Key Results) e hipóteses mutáveis de execução (Initiatives), balanceados por Guardrails.',
                        expert: 'A eficácia de um sistema de OKRs depende de substituir governança baseada em entrega (outputs) por governança baseada em evidência de mudança (outcomes), calibrando explicitamente metas committed (1.0) vs. aspirational (0.7).'
                    },
                    mentalModels: [
                        {
                            title: 'A Escada do Valor: Iniciativa → Output → Outcome (KR)',
                            analogy: 'Cozinhar o prato é Output; o cliente repetir e recomendar o restaurante é Outcome.',
                            mapping: [
                                { source: 'Receita Testada', target: 'Iniciativa (Backlog)', explanation: 'Pode ser trocada se não funcionar.' },
                                { source: 'Prato Entregue', target: 'Output (Feature)', explanation: 'Meio, nunca o fim.' },
                                { source: 'Cliente Encantado', target: 'Outcome (Key Result)', explanation: 'Mudança mensurável real (De X → Para Y).' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Menos objetivos = mais resultado', explanation: 'Focar em 2–3 objetivos dobra a chance de sucesso frente a 10 objetivos.', whyItMatters: 'Atenção organizacional é o recurso mais escasso.' },
                        { principle: 'Iniciativas são hipóteses descartáveis', explanation: 'O compromisso é com o KR, não com a primeira ideia de solução.', whyItMatters: 'Liberta o time para inovar e pivotar.' },
                        { principle: 'Toda meta forte precisa de Guardrail', explanation: 'Maximizar um número isolado distorce o sistema.', whyItMatters: 'Protege sustentabilidade e qualidade.' }
                    ],
                    problemContext: {
                        theProblem: 'Times trabalhavam no limite entregando dezenas de tarefas sem mover nenhum indicador real do negócio.',
                        theOldWay: 'Listas anuais de projetos engessados cobrados apenas por prazo e escopo.',
                        theSolution: 'Definir até 3 Objetivos trimestrais medidos por Key Results de Outcome (De X → Para Y) + Guardrails.',
                        paradigmShift: 'De "fábrica de entregas (outputs)" para "times orientados a impacto mensurável (outcomes)".'
                    },
                    mechanics: [
                        {
                            phase: '1. Teste Rápido de 30 Segundos para Validar um KR',
                            description: 'Leia o KR em voz alta: (1) Tem verbo de resultado + número "De X para Y"? (2) Pode ser medido toda semana? (3) Se entregarmos a feature e o cliente ignorar, o KR continua 0%? Se sim para os 3, é um KR legítimo!',
                            technicalDetails: 'Separe sempre 1 linha visual no OKR Canvas para "Guardrail Metric" (ex.: manter taxa de erro < 0,5%).',
                            codeOrConfigExample: 'O: Tornar o autoatendimento o canal preferido do cliente\nKR1: Subir resolução sem humano de 32% → 60%\nKR2: Reduzir tempo médio de resposta de 14h → 2h\nGuardrail: Manter CSAT do canal >= 4,6/5'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Reescrita de OKRs de uma squad de Onboarding que só tinha tarefas no Q1',
                            inputs: [
                                { name: 'Antes (Output)', value: '"Entregar 5 telas novas de cadastro"' },
                                { name: 'Depois (Outcome)', value: '"Ativação D1 de 38% → 62%"' },
                                { name: 'Guardrail', value: 'Taxa de fraude <= 0,3%' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Aplicar Teste "E Daí?"', action: 'Descobriram que o problema real era 45% de abandono no upload de documento.', result: 'KR real definido com baseline' },
                                { step: '2. Pivotar Iniciativa', action: 'Em vez de 5 telas novas, testaram OCR automático em 2 semanas.', result: 'Ativação saltou para 58%' },
                                { step: '3. Fechar Score', action: 'Bateram 0.83 no KR gastando 60% menos esforço de engenharia!', result: 'Cultura de Outcome provada' }
                            ],
                            finalOutput: 'Score 0.83 atingido com metade das telas previstas — foco total no que moveu o indicador!',
                            businessImpact: 'Aumento direto de 20 p.p. na conversão de novos clientes ativos.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Se o time bateu 0.70 no OKR, ele falhou e perdeu 30% da meta.', reality: 'Em OKRs aspiracionais (Moonshots), 0.70–0.85 é exatamente o ponto ideal de alta ambição!', howToAvoid: 'Deixe explícito na criação se cada OKR é Committed (1.0) ou Aspirational (0.7).' }
                    ],
                    expertNuances: [
                        { nuance: 'Leading vs. Lagging Key Results', scenario: 'Receita anual só aparece 6 meses depois — o time fica cego durante o trimestre.', expertApproach: 'Combine 1 KR **Lagging** (conversão/receita) com 2 KRs **Leading** (ativação semanal, uso recorrente) que reagem em dias e antecipam o resultado final!' }
                    ],
                    activeRecall: [
                        { question: 'Como transformar uma tarefa ("Lançar novo filtro de busca") em um Key Result real de Outcome?', hint: 'Pergunte "e daí?" sobre o comportamento do usuário.', answer: 'Medindo a mudança de comportamento esperada: ex., **"Reduzir tempo médio até a 1ª compra via busca de 4,5 min para 2,0 min"** ou **"Aumentar conversão de buscas de 12% para 22%"**.' },
                        { question: 'Qual a diferença entre um OKR Committed (Roofshot) e um Aspirational (Moonshot)?', hint: '1.0 vs. 0.7.', answer: '**Committed (Roofshot)** precisa atingir **1.0 (100%)** (compromisso crítico); **Aspirational (Moonshot)** é uma meta esticada onde atingir **0.70+** já representa excelente sucesso.' }
                    ]
                }
            },
            {
                id: 'okr-mod-cascateamento-backlog',
                title: 'Cascateamento Bidirecional, OKR Canvas & Alinhamento do Backlog',
                executiveSummary: 'Como alinhar Empresa → Tribo → Squad sem top-down autoritário e medir que percentual real da capacidade da squad está de fato dedicado aos OKRs.',
                didacticExplanation: 'De nada adianta ter OKRs lindos na parede se 80% do backlog da Sprint é composto por pedidos soltos e incêndios sem relação com nenhum KR! Ao medir o **Alinhamento Estratégico do Backlog**, o PO e a liderança enxergam imediatamente o conflito entre estratégia declarada e capacidade real.',
                coreUseCases: [
                    'Facilitar workshops trimestrais de OKR Canvas alinhando liderança e squads.',
                    'Auditar o backlog da Sprint para descobrir quanto da capacidade está drenada em "BAU / pedidos avulsos".',
                    'Negociar trocas explícitas com stakeholders ("se entrar esta demanda extra, qual KR vamos pausar?").'
                ],
                implementationBottlenecks: [
                    'Cascateamento em cascata rígida que leva 6 semanas do trimestre só para "aprovar os OKRs".',
                    'Tentar encaixar 100% do BAU dentro dos OKRs, poluindo o foco estratégico.'
                ],
                successMetrics: [
                    '60%–75% da capacidade de desenvolvimento alocada a iniciativas vinculadas a KRs.',
                    'OKRs do trimestre fechados e alinhados horizontalmente em até 1 semana.'
                ],
                tradeOffs: [
                    { factor: 'Alinhamento Bidirecional Rápido vs. Cascata Rígida Top-Down', advantage: 'Gera senso de dono real na squad e fecha o ciclo em dias, não meses.', disadvantage: 'Exige lideranças dispostas a dar contexto estratégico claro em vez de microgerenciar.' }
                ],
                failureCases: [
                    { scenario: 'Squad definiu 3 ótimos OKRs, mas o backlog inteiro continuou sendo preenchido por demandas urgentes de vendas sem relação com os KRs.', failureReason: 'Falta de visibilidade da proporção Capacidade OKR × Capacidade BAU/Avulsos.', prevention: 'Etiquetar todo card do board com seu KR (ou `BAU`) e revisar o percentual na Sprint Planning.' }
                ],
                readinessChecklist: [
                    { check: 'Cada card no board indica qual KR pretende mover (ou se é BAU/Sustentação)?', rationale: 'Torna visível o alinhamento real da estratégia.' },
                    { check: 'Houve sessão horizontal entre squads para checar dependências antes do trimestre iniciar?', rationale: 'Evita choques de prioridade na Semana 4.' }
                ],
                antipatterns: [
                    'Criar 1 OKR genérico "Manter a operação rodando" só para enfiar todo trabalho rotineiro dentro.',
                    'Usar OKR como ferramenta de comando-e-controle unilateral.'
                ],
                expertInsights: [
                    'OKR é o **motor de mudança** (onde queremos evoluir); **KPIs de saúde / BAU** são o **painel do carro** (o que precisa continuar saudável). Não misture os dois no mesmo saco!'
                ],
                metricFormulas: [
                    {
                        name: 'Índice de Alinhamento Estratégico do Backlog aos OKRs',
                        formulaExpression: '(ItensLigadosKR ÷ TotalItensSprint) × 100%',
                        unit: '% backlog alinhado',
                        explanation: 'Mede qual percentual real do trabalho puxado pela squad na Sprint ou mês está diretamente conectado a um Key Result ativo (versus sustentação/BAU e demandas avulsas).',
                        applicationContext: 'Use na Sprint Planning ou no Check-in mensal para expor se o dia a dia está engolindo a estratégia da squad.',
                        presets: [
                            { label: '🔴 Estratégia Engolida (20%)', values: { ItensLigadosKR: 4, TotalItensSprint: 20 } },
                            { label: '🟡 Disputa de Foco (45%)', values: { ItensLigadosKR: 9, TotalItensSprint: 20 } },
                            { label: '🟢 Equilíbrio Saudável (70%)', values: { ItensLigadosKR: 14, TotalItensSprint: 20 } }
                        ],
                        variables: [
                            { id: 'ItensLigadosKR', name: 'Itens/esforço diretamente ligados a um KR ativo', defaultValue: 14, min: 0, max: 30, step: 1 },
                            { id: 'TotalItensSprint', name: 'Total de itens puxados no período (KR + BAU + avulsos)', defaultValue: 20, min: 5, max: 30, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'ItensLigadosKR', min: 0, max: 20, step: 2 },
                        evalFn: (v) => v.TotalItensSprint > 0 ? Math.min(100, (v.ItensLigadosKR / v.TotalItensSprint) * 100) : 0,
                        liveEquationFn: (v, r) => `(${v.ItensLigadosKR} ÷ ${v.TotalItensSprint}) × 100% = ${r.toFixed(1)}% alinhado aos OKRs`,
                        noteFn: (v, r) => r >= 60
                            ? `🚀 Excelente foco estratégico (${r.toFixed(1)}%)! A capacidade está de fato investida nos KRs, reservando margem saudável para BAU.`
                            : r >= 40
                                ? `⚠️ Atenção (${r.toFixed(1)}%): mais da metade da capacidade está fora dos OKRs — negocie explicitamente o que sai antes de aceitar novos pedidos.`
                                : `🚨 Alarme Estratégico (${r.toFixed(1)}%)! Os OKRs viraram decoração de parede — o trabalho avulso está drenando a squad!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Cascateamento Bidirecional, OKR Canvas & Alinhamento do Backlog',
                    feynmanExplanation: {
                        child: 'Se você quer construir um castelo de areia, mas passa quase o tempo todo buscando conchinhas longe, o castelo não sai! Olhar onde você gasta o tempo mostra se está perto do objetivo.',
                        teen: 'Alinhar OKR com o Backlog é simples: cada card do quadro precisa dizer qual KR ele ajuda — se menos de 60% ajuda os KRs, o time está só apagando incêndio.',
                        college: 'O alinhamento bidirecional substitui o cascateamento top-down burocrático por co-construção via OKR Canvas e governança de alocação de capacidade (KR vs. BAU) diretamente no backlog.',
                        expert: 'A execução estratégica falha na fricção entre planejamento trimestral e fluxo semanal: rastrear a razão de capacidade alocada a KRs torna os trade-offs explícitos para POs e executivos.'
                    },
                    mentalModels: [
                        {
                            title: 'Painel do Carro (KPI/BAU) vs. GPS de Destino (OKR)',
                            analogy: 'O GPS diz onde você quer chegar; o velocímetro e a temperatura garantem que o motor não funda no caminho.',
                            mapping: [
                                { source: 'Destino do GPS', target: 'OKRs Trimestrais (60–75%)', explanation: 'Mudança estratégica que exige foco.' },
                                { source: 'Painel de Saúde', target: 'KPIs & BAU (25–40%)', explanation: 'Operação estável e guardrails.' },
                                { source: 'Desvios no Caminho', target: 'Pedidos Avulsos', explanation: 'Precisam de trade-off explícito para entrar.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Autonomia exige contexto claro', explanation: 'Squads só criam bons OKRs bottom-up se entenderem a estratégia da empresa.', whyItMatters: 'Substitui controle por alinhamento.' },
                        { principle: 'O que não está no Backlog não acontece', explanation: 'OKR desconectado do Jira/TFS vira desejo de PowerPoint.', whyItMatters: 'Garante execução semanal concreta.' },
                        { principle: 'Dizer SIM a tudo é dizer NÃO aos OKRs', explanation: 'Capacidade é finita; cada pedido fora do KR tem custo de oportunidade.', whyItMatters: 'Protege o foco da equipe.' }
                    ],
                    problemContext: {
                        theProblem: 'Liderança reclamava que os OKRs não avançavam, enquanto as squads reclamavam que viviam soterradas de pedidos urgentes.',
                        theOldWay: 'OKRs numa planilha da diretoria e backlog tocado separadamente sem vínculo.',
                        theSolution: 'OKR Canvas co-criado + etiqueta de KR no backlog + monitoramento da taxa de alinhamento (meta 60–75%).',
                        paradigmShift: 'De "estratégia desconectada da operação" para "capacidade do backlog guiada por KRs visíveis".'
                    },
                    mechanics: [
                        {
                            phase: '1. Ritual de Alinhamento OKR × Backlog em 3 Passos',
                            description: '1) Crie 1 campo/tag `KR` no Jira/TFS; 2) Classifique os itens da Sprint em `KR1 / KR2 / KR3 / BAU / Avulso`; 3) Se `KR < 60%`, leve o gráfico de pizza para a liderança decidir qual demanda pausar.',
                            technicalDetails: 'Combine com o OKR Canvas na semana -1 do trimestre para mapear dependências cross-squad.',
                            codeOrConfigExample: 'Distribuição Alvo de Capacidade:\n- 65% Iniciativas ligadas a KRs\n- 25% BAU / Sustentação / Qualidade\n- 10% Buffer / Exploração'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Tribo com 4 squads que não batia OKRs havia 2 trimestres seguidos',
                            inputs: [
                                { name: 'Diagnóstico', value: 'Apenas 28% do backlog ligado a KRs' },
                                { name: 'Ação', value: 'Tag KR no board + política de trade-off' },
                                { name: 'Resultado', value: 'Alinhamento subiu para 68%' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Raio-X do Backlog', action: 'Classificaram as últimas 3 Sprints: 52% eram pedidos avulsos sem vínculo estratégico.', result: 'Choque de realidade visual' },
                                { step: '2. Acordo com Diretoria', action: 'Combinaram teto de 30% BAU e regra "entra avulso, sai o quê?".', result: 'Foco protegido para os KRs' },
                                { step: '3. Medir Evolução', action: 'Em 1 trimestre, 3 de 4 squads bateram score > 0.75 pela primeira vez.', result: 'Estratégia saiu do papel' }
                            ],
                            finalOutput: 'Alinhamento subiu de 28% para 68% e 3 de 4 squads entraram na zona verde (> 0.75)!',
                            businessImpact: 'Fim da frustração executiva e redução drástica de sobrecarga nos times.'
                        }
                    ],
                    pitfalls: [
                        { misconception: '100% do trabalho da squad precisa estar ligado a um OKR.', reality: 'Ignorar manutenção, bugs e suporte gera explosão operacional no mês seguinte — 60%–75% focado em OKR é o padrão saudável.', howToAvoid: 'Reserve explicitamente uma fatia clara de BAU/saúde e proteja os outros 65–70% para os KRs.' }
                    ],
                    expertNuances: [
                        { nuance: 'OKR Compartilhado entre Squads', scenario: 'Um resultado depende igualmente de Engenharia e Marketing.', expertApproach: 'Crie **1 Objetivo compartilhado** com KRs claros de contribuição de cada área e um Check-in conjunto quinzenal de 20 minutos — elimina o jogo de empurra!' }
                    ],
                    activeRecall: [
                        { question: 'Por que 60%–75% (e não 100%) é a faixa saudável de capacidade dedicada a OKRs?', hint: 'Pense em BAU e sustentação.', answer: 'Porque toda squad precisa de uma fatia explícita (**25%–40%**) para sustentação, qualidade e operação (BAU); tentar 100% mascara o trabalho real e estoura prazos.' },
                        { question: 'Qual é o sinal mais rápido de que um OKR virou "decoração de parede"?', hint: 'Olhe para o board da Sprint.', answer: 'Quando os cards puxados no backlog/Sprint **não têm vínculo com os KRs** (alinhamento abaixo de 40%) e ninguém olha o indicador no Check-in semanal.' }
                    ]
                }
            },
            {
                id: 'okr-mod-checkin-confianca',
                title: 'Check-in Semanal, Termômetro de Confiança & Retrospectiva de OKR',
                executiveSummary: 'Como manter OKRs vivos todas as semanas em 15 minutos usando o Índice de Confiança e ritmo de progresso esperado (Pacing) para reagir cedo antes do fim do trimestre.',
                didacticExplanation: 'Esperar a Semana 12 para descobrir que um KR ficou em 25% é tarde demais. Ao comparar o **progresso atual** contra o **ritmo linear da semana (Pacing)** e checar a confiança toda semana, você detecta desvios já na Semana 4 e ajusta a rota a tempo!',
                coreUseCases: [
                    'Conduzir Check-ins semanais ágeis de 15 minutos sem transformar em reunião burocrática de cobrança.',
                    'Detectar KRs atrasados cedo comparando progresso real vs. semana do trimestre.',
                    'Rodar Retrospectiva Trimestral de OKRs gerando aprendizado real para o próximo ciclo.'
                ],
                implementationBottlenecks: [
                    'Fazer Check-in apenas lendo percentuais sem discutir confiança nem remover bloqueios.',
                    'Punir quem baixa a confiança de 8 para 4 (faz o time mentir "tudo verde" até o desastre).'
                ],
                successMetrics: [
                    '90%+ das semanas com Check-in realizado em até 15 minutos.',
                    'Pivôs de iniciativa decididos até a Semana 6 quando confiança cai abaixo de 5/10.'
                ],
                tradeOffs: [
                    { factor: 'Check-in Semanal Curto (15 min) vs. Revisão Mensal Longa (2h)', advantage: 'Feedback 4x mais rápido, zero teatro de slides e ajustes contínuos.', disadvantage: 'Exige métricas atualizadas automaticamente sem trabalho manual pesado.' }
                ],
                failureCases: [
                    { scenario: 'Todos os KRs ficaram "verdes" da Semana 1 à Semana 10 e viraram "vermelhos" magicamente na Semana 11 ("efeito melancia").', failureReason: 'Cultura de medo + falta de comparação objetiva contra o ritmo esperado (Pacing).', prevention: 'Celebrar quando alguém sinaliza queda de confiança cedo e acompanhar sempre `Progresso Real ÷ Progresso Esperado da Semana`.' }
                ],
                readinessChecklist: [
                    { check: 'O Check-in semanal tem duração fixa de 15 minutos com foco em confiança e bloqueios?', rationale: 'Mantém ritmo leve e de alto valor.' },
                    { check: 'A liderança reage a confiança baixa com "como posso destravar?" em vez de cobrança punitiva?', rationale: 'Única forma de eliminar o "efeito melancia".' }
                ],
                antipatterns: [
                    'Montar apresentação de 20 slides toda semana para o Check-in.',
                    'Manter a mesma iniciativa que não move o KR por 10 semanas seguidas.'
                ],
                expertInsights: [
                    'Pergunta de ouro do Check-in semanal: **"Se não mudarmos NADA no que estamos fazendo hoje, este KR chega em 0.70 na Semana 12?"** — se a resposta for não, o plano muda HOJE!'
                ],
                metricFormulas: [
                    {
                        name: 'Índice de Ritmo do OKR (Pacing Real vs. Esperado na Semana)',
                        formulaExpression: '(ProgressoReal ÷ ((SemanaAtual ÷ 12) × 100)) × 100%',
                        unit: '% do ritmo esperado',
                        explanation: 'Compara o progresso real (%) do Key Result contra o progresso esperado para a semana atual do trimestre (12 semanas), revelando se o KR está adiantado (> 100%), no ritmo (80–100%) ou em risco de atraso (< 80%).',
                        applicationContext: 'Use toda semana no Check-in de 15 minutos para acabar com o "efeito melancia" e decidir pivôs já no meio do trimestre.',
                        presets: [
                            { label: '🔴 Atraso Crítico · Sem 6 (50%)', values: { ProgressoReal: 25, SemanaAtual: 6 } },
                            { label: '🟡 Leve Atraso · Sem 6 (80%)', values: { ProgressoReal: 40, SemanaAtual: 6 } },
                            { label: '🟢 No Ritmo / Forte · Sem 6 (110%)', values: { ProgressoReal: 55, SemanaAtual: 6 } }
                        ],
                        variables: [
                            { id: 'ProgressoReal', name: 'Progresso atual medido do KR (%)', defaultValue: 45, min: 0, max: 100, step: 5 },
                            { id: 'SemanaAtual', name: 'Semana atual do trimestre (1 a 12)', defaultValue: 6, min: 1, max: 12, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'ProgressoReal', min: 0, max: 100, step: 10 },
                        evalFn: (v) => {
                            const esperado = (v.SemanaAtual / 12) * 100;
                            return esperado > 0 ? Math.min(150, (v.ProgressoReal / esperado) * 100) : 0;
                        },
                        liveEquationFn: (v, r) => {
                            const esp = ((v.SemanaAtual / 12) * 100).toFixed(0);
                            return `(${v.ProgressoReal}% real ÷ ${esp}% esperado na Sem ${v.SemanaAtual}) × 100% = ${r.toFixed(0)}% do ritmo`;
                        },
                        noteFn: (v, r) => r >= 90
                            ? `🚀 Excelente ritmo (${r.toFixed(0)}% do esperado)! Continue executando e valide se os Guardrails seguem saudáveis.`
                            : r >= 70
                                ? `⚠️ Atenção (${r.toFixed(0)}% do ritmo): pequeno desvio — remova impedimentos esta semana para retomar a curva.`
                                : `🚨 Risco alto de não entregar (${r.toFixed(0)}% do ritmo)! Haja hoje: pivote iniciativas ou escalone bloqueios no Check-in!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Check-in Semanal, Termômetro de Confiança & Retrospectiva de OKR',
                    feynmanExplanation: {
                        child: 'Numa viagem longa de carro, você olha o relógio e o mapa na metade do caminho — se estiver atrasado, pega um atalho logo em vez de descobrir só quando já anoiteceu!',
                        teen: 'Check-in semanal de 15 min + Pacing mostra na Semana 5 se a meta está no ritmo. Se a confiança cair, você muda a estratégia a tempo de virar o jogo!',
                        college: 'A cadência de Check-in semanal integra monitoramento empírico (Pacing real vs. esperado) e avaliação qualitativa de confiança (0–10), habilitando correção de rota adaptativa intra-trimestre.',
                        expert: 'Sistemas de OKR falham por ausência de feedback rápido e segurança psicológica: institucionalizar check-ins curtos sem punição elimina o "efeito melancia" e converte metas trimestrais em aprendizado contínuo.'
                    },
                    mentalModels: [
                        {
                            title: 'Painel de Voo: Pacing (Dados) + Confiança (Intuição do Time)',
                            analogy: 'O dado mostra o passado recente; a confiança da equipe antecipa turbulências à frente.',
                            mapping: [
                                { source: 'Altímetro / Rota', target: 'Pacing (% Real vs. Esperado)', explanation: 'Sinal objetivo de atraso ou adiantamento.' },
                                { source: 'Radar Meteorológico', target: 'Termômetro de Confiança (0–10)', explanation: 'Capta riscos que ainda não apareceram no gráfico.' },
                                { source: 'Correção de Rota', target: 'Pivô de Iniciativa', explanation: 'Troca o plano enquanto ainda há trimestre.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Frequência vence cerimônia longa', explanation: '15 minutos toda semana valem 10x mais que 3 horas uma vez por trimestre.', whyItMatters: 'Mantém OKR vivo na memória diária.' },
                        { principle: 'Sinal amarelo cedo é ouro', explanation: 'Quanto antes o risco aparece, mais barata é a correção.', whyItMatters: 'Acaba com surpresas na Semana 12.' },
                        { principle: 'Separe aprendizado de punição', explanation: 'Punição gera relatórios maquiados ("melancia").', whyItMatters: 'Preserva dados reais para decisão executiva.' }
                    ],
                    problemContext: {
                        theProblem: 'OKRs só eram lembrados na última semana do trimestre, sempre com surpresas negativas.',
                        theOldWay: 'Relatórios mensais maquiados de "tudo verde" sem espaço seguro para alertar riscos.',
                        theSolution: 'Check-in semanal de 15 min com Pacing objetivo + Termômetro de Confiança + ação imediata.',
                        paradigmShift: 'De "prestação de contas tardia" para "navegação adaptativa semanal".'
                    },
                    mechanics: [
                        {
                            phase: '1. Agenda Cronometrada do Check-in Semanal (15 min)',
                            description: 'Min 0–3: Atualizar números & Pacing; Min 3–8: Discutir apenas KRs cuja confiança caiu ou Pacing < 80%; Min 8–13: Definir 2–3 prioridades da semana para destravar; Min 13–15: Celebrar 1 vitória/aprendizado.',
                            technicalDetails: 'Não gaste tempo detalhando o que já está 100% verde — concentre energia nos desvios.',
                            codeOrConfigExample: 'Check-in Sem 6 | KR1: 40% (Esp: 50% · Pacing 80%)\nConfiança: 6/10 (caiu de 8) | Bloqueio: API parceiro lenta\nAção Sem 7: Implementar cache local + escalar SLA parceiro'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Detecção precoce na Semana 5 salvando o KR principal de conversão',
                            inputs: [
                                { name: 'Semana 5', value: 'Progresso 15% (Pacing 36%) · Confiança 4/10' },
                                { name: 'Ação Imediata', value: 'Pivô para teste A/B de fluxo simplificado' },
                                { name: 'Semana 12', value: 'Fechamento em 78% (Score 0.78)' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Alerta Sem 5', action: 'Time baixou confiança para 4/10 sem medo no Check-in.', result: 'Liderança entrou para remover bloqueio' },
                                { step: '2. Pivotar Hipótese', action: 'Descartaram 2 features pesadas e lançaram simplificação em 5 dias.', result: 'Curva acelerou já na Sem 7' },
                                { step: '3. Fechamento', action: 'Encerraram o trimestre com Score 0.78 e lição registrada.', result: 'Vitória graças ao sinal precoce' }
                            ],
                            finalOutput: 'KR saiu de 36% de Pacing na Semana 5 para Score 0.78 no fechamento graças ao Check-in semanal!',
                            businessImpact: 'Evitou perda de um trimestre inteiro em uma iniciativa ineficaz.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Check-in semanal de OKR é só mais uma reunião de cobrança para a squad.', reality: 'Quando bem facilitado, dura 15 min, elimina relatórios manuais e serve para destravar impedimentos do time.', howToAvoid: 'Foque 80% dos 15 minutos em *como destravar* os itens amarelos/vermelhos.' }
                    ],
                    expertNuances: [
                        { nuance: 'Curvas Não-Lineares (Hockey Stick)', scenario: 'Um KR de lançamento só começa a subir na Semana 8 após go-live.', expertApproach: 'Adicione um **Leading Indicator intermediário** (ex.: adoção no grupo beta na Semana 5) para não ficar às cegas esperando a Semana 8!' }
                    ],
                    activeRecall: [
                        { question: 'O que é o "efeito melancia" nos OKRs e como o Check-in Semanal o combate?', hint: 'Verde por fora, vermelho por dentro.', answer: 'É quando os relatórios mostram tudo **verde** até quase o fim do trimestre e viram **vermelho** de surpresa. Combate-se combinando **Pacing objetivo** + **Termômetro de Confiança** num ambiente sem punição.' },
                        { question: 'Quanto tempo deve durar um Check-in Semanal saudável de OKRs?', hint: 'Curto e focado nos desvios.', answer: 'Aproximadamente **15 minutos**, atualizando os números rápido e dedicando o diálogo aos KRs com queda de confiança ou Pacing abaixo do esperado.' }
                    ]
                }
            }
        ]
    };

    // =========================================================================
    // 2. LEAN, PDCA, A3 & PENSAMENTO SISTÊMICO (lean-pdca-view)
    // =========================================================================
    window.ENSINA_TUDO_CATALOG['lean-pdca-view'] = {
        themeColor: '#d97706',
        icon: '⚙️',
        kicker: 'Trilha Estruturada · Excelência Operacional, Causa Raiz & Melhoria Científica',
        subject: 'Lean, PDCA, A3 & Pensamento Sistêmico',
        overview: 'A base científica que sustenta times ágeis de alto impacto: eliminar os 7 desperdícios no desenvolvimento de software, enxergar o sistema como um todo (Pensamento Sistêmico), investigar causas raízes com rigor (TASC / 5 Porquês / Ishikawa), estruturar decisões em 1 página (Relatório A3) e rodar experimentos contínuos com PDCA/PDSA.',
        corePhilosophy: 'Apagar incêndios todo dia não é melhoria — é desperdício crônico. A melhoria contínua de verdade une olhos treinados para desperdício (Lean), visão do todo (Pensamento Sistêmico) e disciplina científica (A3 + TASC + PDCA).',
        pillarsTitle: 'Pilares da Melhoria Contínua Científica',
        pillarsBadge: 'Lean · Pensamento Sistêmico · A3 & PDCA',
        pillars: [
            {
                badge: '⚙️ LEAN & DESPERDÍCIOS',
                badgeBg: '#fffbeb', badgeColor: '#b45309',
                items: [
                    { title: '5 Princípios Lean', desc: 'Valor, Fluxo de Valor, Fluxo Contínuo, Sistema Puxado e Perfeição (Kaizen).' },
                    { title: '7 Desperdícios no Software', desc: 'WIP parado, features extras, handoffs, filas, troca de contexto e defeitos.' },
                    { title: 'Eficiência de Fluxo', desc: 'Tempo agregando valor ÷ Lead Time total — atacar filas gera 10x mais ganho.' }
                ]
            },
            {
                badge: '🧠 PENSAMENTO SISTÊMICO & TASC',
                badgeBg: '#eef2ff', badgeColor: '#4338ca',
                items: [
                    { title: 'Global > Local', desc: 'Otimizar partes isoladas piora o todo; olhe sempre as interações do sistema.' },
                    { title: 'TASC & 5 Porquês', desc: 'Descer do sintoma até a causa sistêmica/processual sem caça às bruxas.' },
                    { title: 'Pontos de Alavancagem', desc: 'Pequenos ajustes em regras, incentivos e fluxos geram saltos enormes.' }
                ]
            },
            {
                badge: '📄 RELATÓRIO A3 & PDCA',
                badgeBg: '#ecfdf5', badgeColor: '#047857',
                items: [
                    { title: 'Relatório A3 (7 Blocos)', desc: 'Contexto, Situação Atual, Meta, Causa Raiz, Contramedidas, 5W2H e Follow-up.' },
                    { title: 'Ciclo PDCA / PDSA', desc: 'Hipótese explícita → Experimento controlado → Estudo real → Padronização.' },
                    { title: 'Kaizen Visível no Board', desc: '1–2 experimentos ativos por ciclo com indicador claro de eficácia.' }
                ]
            }
        ],
        modules: [
            {
                id: 'lean-mod-desperdicios-fluxo',
                title: 'Lean Software Development & Os 7 Desperdícios no Fluxo de Valor',
                executiveSummary: 'Como identificar os 7 desperdícios invisíveis no desenvolvimento de software e calcular a Eficiência de Fluxo (Tempo de Valor ÷ Lead Time Total) para atacar as filas que travam a entrega.',
                didacticExplanation: 'A maioria das empresas tenta acelerar pedindo aos devs para "digitar mais rápido", quando na verdade um item passa **85% do seu Lead Time parado em filas** esperando aprovação, review, ambiente ou resposta! A métrica **Eficiência de Fluxo** expõe esse desperdício em segundos.',
                coreUseCases: [
                    'Mapear o Value Stream (VSM) de ponta a ponta descobrindo onde o trabalho realmente espera.',
                    'Convencer gestores a eliminar handoffs, aprovações redundantes e troca de contexto.',
                    'Justificar investimentos em CI/CD, automação de testes e squads multidisciplinares.'
                ],
                implementationBottlenecks: [
                    'Focar em "ocupação de 100% das pessoas" (Eficiência de Recurso) em vez de fluidez da entrega (Eficiência de Fluxo).',
                    'Construir features não validadas (o maior desperdício do software: código perfeito para algo que ninguém usa).'
                ],
                successMetrics: [
                    'Elevação da Eficiência de Fluxo de < 15% para > 35%–45%.',
                    'Redução de 40%+ no Lead Time sem aumentar horas extras da equipe.'
                ],
                tradeOffs: [
                    { factor: 'Eficiência de Fluxo vs. Eficiência de Recurso (100% Ocupado)', advantage: 'Foco em fluxo entrega muito mais rápido com menor estresse e menos defeitos.', disadvantage: 'Exige aceitar pequena folga (slack) nas pessoas para absorver variabilidade e destravar filas.' }
                ],
                failureCases: [
                    { scenario: 'Empresa manteve todos os devs e QAs com 100% de alocação em 3 projetos paralelos cada.', failureReason: 'Paradoxo da Utilização: 100% ocupado gera filas infinitas, troca de contexto e Lead Time 4x maior.', prevention: 'Medir Eficiência de Fluxo, limitar WIP e manter equipes dedicadas em fluxo contínuo.' }
                ],
                readinessChecklist: [
                    { check: 'Mapeamos quanto tempo um item fica *sendo trabalhado* vs. *esperando em fila*?', rationale: 'A maior alavanca de velocidade quase sempre está nas filas, não na execução.' },
                    { check: 'Eliminamos a alocação fragmentada de pessoas em múltiplos projetos simultâneos?', rationale: 'Troca de contexto destrói até 40% da capacidade produtiva.' }
                ],
                antipatterns: [
                    'Medir produtividade individual por horas ocupadas em vez de fluxo de valor concluído.',
                    'Aceitar filas de 5 dias em aprovação ou deploy como "normal da empresa".'
                ],
                expertInsights: [
                    'Paradoxo de Modig (*Isto é Lean*): **quanto mais você tenta manter todo mundo 100% ocupado, mais tempo o cliente espera!** Folga estratégica + WIP limitado aceleram a entrega.'
                ],
                metricFormulas: [
                    {
                        name: 'Eficiência de Fluxo Lean (Valor Real ÷ Lead Time Total)',
                        formulaExpression: '(TempoAgregandoValor ÷ (TempoAgregandoValor + TempoEmFilas)) × 100%',
                        unit: '% eficiência de fluxo',
                        explanation: 'Revela qual percentual do Lead Time total o item passou realmente recebendo trabalho de valor versus parado esperando em filas, aprovações, handoffs ou bloqueios.',
                        applicationContext: 'Use após um Value Stream Mapping (VSM) para provar à diretoria que atacar filas gera muito mais velocidade do que pressionar pessoas.',
                        presets: [
                            { label: '🔴 Fluxo Engarrafado (10%)', values: { TempoAgregandoValor: 8, TempoEmFilas: 72 } },
                            { label: '🟡 Fluxo em Evolução (25%)', values: { TempoAgregandoValor: 8, TempoEmFilas: 24 } },
                            { label: '🟢 Fluxo Lean Saudável (50%)', values: { TempoAgregandoValor: 8, TempoEmFilas: 8 } }
                        ],
                        variables: [
                            { id: 'TempoAgregandoValor', name: 'Tempo ativo agregando valor (horas)', defaultValue: 8, min: 2, max: 40, step: 2 },
                            { id: 'TempoEmFilas', name: 'Tempo parado em filas, handoffs e esperas (horas)', defaultValue: 32, min: 0, max: 120, step: 4 }
                        ],
                        chartConfig: { varyingVariableId: 'TempoEmFilas', min: 0, max: 80, step: 10 },
                        evalFn: (v) => {
                            const tot = v.TempoAgregandoValor + v.TempoEmFilas;
                            return tot > 0 ? (v.TempoAgregandoValor / tot) * 100 : 0;
                        },
                        liveEquationFn: (v, r) => `(${v.TempoAgregandoValor}h ÷ (${v.TempoAgregandoValor}h + ${v.TempoEmFilas}h)) × 100% = ${r.toFixed(1)}% de eficiência`,
                        noteFn: (v, r) => r >= 40
                            ? `🚀 Excelente Eficiência de Fluxo (${r.toFixed(1)}%)! Pouquíssimas filas e altíssima fluidez ponta a ponta.`
                            : r >= 20
                                ? `⚠️ Fluxo moderado (${r.toFixed(1)}%): ainda há ${v.TempoEmFilas}h de espera — ataque os 2 maiores pontos de fila (Review/QA/Deploy).`
                                : `🚨 Fluxo severamente travado (${r.toFixed(1)}%)! Mais de 80% do tempo é desperdício de espera — faça um VSM e elimine handoffs e filas!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Lean Software Development & Os 7 Desperdícios no Fluxo de Valor',
                    feynmanExplanation: {
                        child: 'Se você leva 5 minutos para ser atendido no médico, mas ficou 2 horas esperando na recepção, o problema não é o médico ir devagar — é a fila enorme!',
                        teen: 'Eficiência de Fluxo mede quanto tempo o trabalho realmente andou vs. quanto tempo ficou mofando em fila. Em empresas tradicionais, 85% do prazo é só fila!',
                        college: 'Lean Software Development aplica Value Stream Mapping e eliminação dos 7 desperdícios (Poppendieck), deslocando o foco gerencial de eficiência de recurso para eficiência de fluxo.',
                        expert: 'Reduzir tempo de espera (filas, aprovações, handoffs, lotes grandes) entrega ganhos de ordem de grandeza superiores à otimização do tempo de toque, evitando o paradoxo da utilização de 100%.'
                    },
                    mentalModels: [
                        {
                            title: 'A Estrada a 100% de Ocupação = Engarrafamento Parado',
                            analogy: 'Quando uma rodovia atinge 100% de carros, a velocidade cai para zero.',
                            mapping: [
                                { source: 'Carros na Pista', target: 'WIP / Projetos Paralelos', explanation: 'Excesso paralisa tudo.' },
                                { source: 'Pedágios Manuais', target: 'Handoffs & Comitês', explanation: 'Criam filas artificiais.' },
                                { source: 'Faixa Livre (75–80%)', target: 'Fluxo Contínuo Lean', explanation: 'Entrega máxima com tempo mínimo.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Ataque o tempo de espera antes do tempo de trabalho', explanation: 'Cortar fila de 40h para 10h é 5x mais fácil que cortar codificação de 8h para 4h.', whyItMatters: 'Maior ROI de melhoria de fluxo.' },
                        { principle: 'O pior desperdício é construir a coisa errada com perfeição', explanation: 'Feature sem uso custa build + manutenção eterna.', whyItMatters: 'Liga Lean diretamente ao Discovery.' },
                        { principle: 'Qualidade construída na origem', explanation: 'Encontrar bug no minuto 1 custa 100x menos que no mês 3.', whyItMatters: 'Elimina ciclos de retrabalho.' }
                    ],
                    problemContext: {
                        theProblem: 'Diretoria pressionava times para trabalhar mais horas, mas os prazos continuavam longos porque os tickets ficavam dias parados entre áreas.',
                        theOldWay: 'Otimizar ocupação individual (100% alocado) ignorando filas interdepartamentais.',
                        theSolution: 'Mapear o Value Stream, calcular Eficiência de Fluxo e eliminar os 7 desperdícios (especialmente filas e handoffs).',
                        paradigmShift: 'De "manter pessoas ocupadas" para "manter o valor fluindo sem parar".'
                    },
                    mechanics: [
                        {
                            phase: '1. Value Stream Mapping Rápido em 60 Minutos',
                            description: 'Desenhe todas as etapas do pedido até produção. Em cada caixinha anote: **Tempo de Toque (VA)** e **Tempo de Espera (Fila)** antes dela. Some tudo e calcule `VA ÷ (VA + Fila)`.',
                            technicalDetails: 'Concentre o primeiro plano Kaizen nas 2 maiores barras vermelhas de espera.',
                            codeOrConfigExample: 'VSM Exemplo:\nRefino (2h / fila 24h) → Dev (6h / fila 8h) → Review/QA (2h / fila 36h) → Deploy (1h / fila 24h)\nTotal: 11h valor + 92h fila → Eficiência de Fluxo = 10,7%'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'VSM em equipe de sistemas corporativos com Lead Time de 18 dias',
                            inputs: [
                                { name: 'Tempo de Valor (VA)', value: '12 horas' },
                                { name: 'Tempo em Filas', value: '132 horas (91% espera!)' },
                                { name: 'Ação Kaizen', value: 'Deploy automatizado + acordo de Review em 4h' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Expor Filas', action: 'VSM revelou que 70% da espera estava em janela quinzenal de deploy + Review.', result: 'Alvo óbvio sem culpar ninguém' },
                                { step: '2. Remover 2 Filas', action: 'Automatizaram deploy diário e criaram horário de Review às 9h30 e 15h.', result: 'Espera caiu de 132h para 24h' },
                                { step: '3. Medir Eficiência', action: 'Eficiência saltou de 8% para 33% e Lead Time caiu de 18 para 4,5 dias!', result: 'Entrega 4x mais rápida' }
                            ],
                            finalOutput: 'Lead Time reduzido de 18 dias para 4,5 dias apenas removendo 2 filas — zero horas extras!',
                            businessImpact: 'Aceleração brutal do time-to-market com melhoria no clima do time.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Se alguém não está codando 100% do tempo, a empresa está perdendo dinheiro.', reality: '100% de utilização sem folga cria filas exponenciais e derruba a velocidade real de entrega.', howToAvoid: 'Use capacidade livre para revisar PRs, parear, automatizar e melhorar o fluxo (Kaizen).' }
                    ],
                    expertNuances: [
                        { nuance: 'Desperdício Invisível nº 8: Talento Subutilizado', scenario: 'Devs e analistas viram apenas "tiradores de pedido" sem participar da descoberta do problema.', expertApproach: 'Envolva a engenharia cedo no Discovery e nas análises A3 — ideias técnicas muitas vezes resolvem em 2 dias o que levaria 2 meses.' }
                    ],
                    activeRecall: [
                        { question: 'Como se calcula a Eficiência de Fluxo Lean e o que ela revela?', hint: 'Tempo de valor dividido pelo tempo total.', answer: '`Tempo Agregando Valor ÷ (Tempo de Valor + Tempo em Filas) × 100%`. Ela revela quanto do prazo total é trabalho útil versus **desperdício de espera/filas**.' },
                        { question: 'Qual é o Paradoxo da Utilização (Eficiência de Recurso × Eficiência de Fluxo)?', hint: 'Pense na rodovia 100% cheia.', answer: 'Tentar manter pessoas 100% ocupadas em múltiplas tarefas paralelas gera **filas crescentes e troca de contexto**, tornando a entrega final muito mais lenta.' }
                    ]
                }
            },
            {
                id: 'lean-mod-a3-tasc-sistemico',
                title: 'Pensamento Sistêmico, Relatório A3 & Causa Raiz (TASC / GUT)',
                executiveSummary: 'Como evitar soluções apressadas que tratam apenas sintomas — usando Pensamento Sistêmico, Análise Sistemática de Causas (TASC), Matriz GUT e o Relatório A3 em 1 página.',
                didacticExplanation: 'Quando surge um problema sério, o impulso humano é pular direto para a solução ("vamos criar mais uma aprovação!"). O **Relatório A3** + **TASC** obrigam a entender primeiro o sistema e a causa raiz real — e a **Matriz GUT (Gravidade × Urgência × Tendência)** prioriza matematicamente qual causa atacar primeiro!',
                coreUseCases: [
                    'Investigar problemas crônicos (bugs recorrentes, estouro de SLA, queda de conversão, atrasos em releases).',
                    'Apresentar diagnósticos e propostas de melhoria executiva em 1 única página (A3).',
                    'Priorizar causas raízes concorrentes sem debate interminável usando Matriz GUT.'
                ],
                implementationBottlenecks: [
                    'Preencher o A3 de trás para frente ("já decidi a solução, agora vou inventar a causa raiz").',
                    'Parar os 5 Porquês em culpa individual em vez de chegar na falha sistêmica.'
                ],
                successMetrics: [
                    'Redução de 70%+ na reincidência dos problemas tratados via A3 + TASC.',
                    'Decisões executivas de melhoria aprovadas em 1 reunião com 1 folha A3.'
                ],
                tradeOffs: [
                    { factor: 'Investir 60 min em A3 + TASC vs. Reagir no Impulso', advantage: 'Elimina o problema definitivamente em vez de criar remendos burocráticos.', disadvantage: 'Exige disciplina para segurar a ansiedade por "fazer algo imediatamente".' }
                ],
                failureCases: [
                    { scenario: 'Após um erro em produção, gestores criaram 3 novas reuniões de aprovação manual.', failureReason: 'Trataram sintoma com burocracia sem investigar a causa raiz (falta de teste automatizado e ambiente igual à prod).', prevention: 'Rodar TASC/5 Porquês e exigir A3 antes de adicionar qualquer nova camada de processo.' }
                ],
                readinessChecklist: [
                    { check: 'Nosso diagnóstico (lado esquerdo do A3) tem dados reais antes de propor qualquer solução?', rationale: 'Sem dados, toda causa raiz é chute.' },
                    { check: 'A causa raiz aponta uma falha de sistema/processo/ferramenta (nunca culpa de uma pessoa)?', rationale: 'Pessoas mudam; sistemas continuam produzindo os mesmos erros.' }
                ],
                antipatterns: [
                    'Escrever um A3 de 15 slides (perde a essência de síntese executiva em 1 página).',
                    'Atacar 10 causas médias ao mesmo tempo em vez das 2 causas de maior GUT.'
                ],
                expertInsights: [
                    'Regra de ouro do **Relatório A3**: o valor não está no papel pronto, e sim no **diálogo de alinhamento** (*nemawashi*) enquanto você constrói o diagnóstico com quem vive o problema na prática!'
                ],
                metricFormulas: [
                    {
                        name: 'Priorização de Causa Raiz — Matriz GUT (Gravidade × Urgência × Tendência)',
                        formulaExpression: 'Gravidade × Urgencia × Tendencia',
                        unit: 'pts GUT (1–125)',
                        explanation: 'Classifica causas raízes e problemas sistêmicos numa escala de 1 a 125 multiplicando Gravidade (dano), Urgência (prazo de ação) e Tendência (piora se nada for feito) para focar o A3 no que realmente importa.',
                        applicationContext: 'Use na etapa de Análise de Causas (TASC / A3) ou na Retrospectiva para escolher qual 1–2 causas atacar primeiro no ciclo PDCA.',
                        presets: [
                            { label: '🟢 Monitorar (12 pts)', values: { Gravidade: 3, Urgencia: 2, Tendencia: 2 } },
                            { label: '🟡 Ação no Ciclo (48 pts)', values: { Gravidade: 4, Urgencia: 4, Tendencia: 3 } },
                            { label: '🔴 Crítico Imediato (100 pts)', values: { Gravidade: 5, Urgencia: 5, Tendencia: 4 } }
                        ],
                        variables: [
                            { id: 'Gravidade', name: 'Gravidade do impacto (1=leve a 5=extremo)', defaultValue: 4, min: 1, max: 5, step: 1 },
                            { id: 'Urgencia', name: 'Urgência de ação (1=pode esperar a 5=imediata)', defaultValue: 4, min: 1, max: 5, step: 1 },
                            { id: 'Tendencia', name: 'Tendência de piorar (1=estável a 5=piora rápida)', defaultValue: 4, min: 1, max: 5, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'Gravidade', min: 1, max: 5, step: 1 },
                        evalFn: (v) => v.Gravidade * v.Urgencia * v.Tendencia,
                        liveEquationFn: (v, r) => `${v.Gravidade} (G) × ${v.Urgencia} (U) × ${v.Tendencia} (T) = ${r} pts GUT`,
                        noteFn: (v, r) => r >= 75
                            ? `🚨 Prioridade Máxima (${r}/125)! Abra um Relatório A3 + PDCA imediatamente — alto impacto e tendência de escalar!`
                            : r >= 36
                                ? `⚠️ Prioridade Alta (${r}/125): inclua no plano de melhoria contínua desta Sprint/mês com dono claro.`
                                : `✅ Prioridade Controlada (${r}/125): mantenha no radar sem desviar foco das causas críticas.`
                    }
                ],
                mastery: {
                    moduleTitle: 'Pensamento Sistêmico, Relatório A3 & Causa Raiz (TASC / GUT)',
                    feynmanExplanation: {
                        child: 'Se o telhado tem uma goteira, colocar um balde resolve hoje (sintoma), mas subir lá e trocar a telha quebrada resolve para sempre (causa raiz)!',
                        teen: 'A3 é um mapa de 1 página: lado esquerdo entende o problema com fatos e 5 Porquês (TASC), lado direito escolhe a ação e mede se funcionou. E a Matriz GUT diz o que atacar primeiro.',
                        college: 'A combinação de Pensamento Sistêmico, TASC (5 Porquês + Ishikawa), Matriz GUT e Relatório A3 estrutura resolução científica de problemas complexos evitando viés de solução prematura.',
                        expert: 'O A3 operacionaliza o método científico em gestão: força explicitação de evidências, hipóteses causais sistêmicas e métricas de verificação em uma única superfície de alinhamento organizacional.'
                    },
                    mentalModels: [
                        {
                            title: 'As Duas Metades do A3 (Diagnóstico 50% | Solução 50%)',
                            analogy: 'Um médico que receita remédio antes de examinar o paciente causa mais dano que cura.',
                            mapping: [
                                { source: 'Exame Clínico', target: 'A3 Esquerdo (Fatos + TASC)', explanation: 'Evidência + Causa Raiz sistêmica.' },
                                { source: 'Triagem de Risco', target: 'Matriz GUT (1–125)', explanation: 'Define o que precisa de tratamento imediato.' },
                                { source: 'Tratamento + Retorno', target: 'A3 Direito (5W2H + Follow-up)', explanation: 'Contramedidas testáveis e verificação real.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Sintoma nunca é causa raiz', explanation: 'Tratar sintoma garante que o problema volte disfarçado.', whyItMatters: 'Corta retrabalho crônico pela raiz.' },
                        { principle: 'O sistema explica o comportamento', explanation: 'Pessoas boas em sistemas ruins produzem resultados ruins.', whyItMatters: 'Foca melhoria em processos, incentivos e ferramentas.' },
                        { principle: 'Síntese em 1 página prova clareza', explanation: 'Se não cabe num A3, o problema ainda não foi bem compreendido.', whyItMatters: 'Acelera decisões executivas.' }
                    ],
                    problemContext: {
                        theProblem: 'Equipes acumulavam remendos burocráticos em cima de problemas recorrentes sem nunca eliminar a origem.',
                        theOldWay: 'Reuniões longas de culpa + atas esquecidas sem dados nem acompanhamento.',
                        theSolution: 'Diagnóstico sistêmico em 1 página (Relatório A3) + TASC (5 Porquês) + priorização GUT.',
                        paradigmShift: 'De "apagar incêndios com remendos" para "engenharia científica de causas raízes".'
                    },
                    mechanics: [
                        {
                            phase: '1. Conduzir Sessão de A3 + TASC em 45 Minutos',
                            description: '1) Traga 1 gráfico da dor real; 2) Mapeie possíveis causas no Ishikawa (Processo, Ferramenta, Dados, Incentivo); 3) Aplique 5 Porquês nas 2 causas principais; 4) Pontue no GUT e feche contramedidas no lado direito do A3.',
                            technicalDetails: 'Valide os 5 Porquês de baixo para cima usando "portanto...": se a lógica não fechar, faltou um elo causal!',
                            codeOrConfigExample: 'GUT Top 1 (5×5×4 = 100): Falha recorrente em deploy sexta-feira\nCausa Raiz (TASC): Migrações SQL rodam manual sem teste em staging espelho\nContramedida A3: Automatizar migration dry-run no CI antes do merge'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'A3 para atacar taxa de 22% de retrabalho por bugs em entregas de uma tribo',
                            inputs: [
                                { name: 'Dor Medida', value: '22% das histórias voltavam com bug' },
                                { name: 'Top Causa (GUT 100)', value: 'Critérios ambíguos + sem teste de borda' },
                                { name: 'Contramedida A3', value: '3 Amigos (15 min) + BDD no DoR' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Dados Reais', action: 'Analisaram 40 bugs dos últimos 2 meses: 65% eram regra mal entendida, não erro de código.', result: 'Derrubou mito de "falta de atenção dos devs"' },
                                { step: '2. Priorizar GUT', action: 'Causa "ambiguidade de requisito" bateu GUT 100.', result: 'Foco absoluto em 1 alavanca' },
                                { step: '3. Aplicar & Medir', action: 'Implantaram 15 min de 3 Amigos + cenários BDD; retrabalho caiu de 22% para 6%.', result: 'Problema resolvido na raiz!' }
                            ],
                            finalOutput: 'Retrabalho caiu de 22% para 6% em 6 semanas com uma única página A3 e zero burocracia extra!',
                            businessImpact: 'Recuperação equivalente a +1 dev inteiro por squad sem contratar ninguém.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Os 5 Porquês sempre precisam ter exatamente 5 perguntas.', reality: '5 é apenas referência; às vezes a causa sistêmica aparece no 3º "por quê", às vezes no 6º — pare quando achar uma causa acionável no sistema.', howToAvoid: 'Use o teste reverso do "portanto" para confirmar consistência lógica.' }
                    ],
                    expertNuances: [
                        { nuance: 'Teste Reverso do "Portanto"', scenario: 'O time escreveu 5 porquês soltos que parecem chutes sem conexão.', expertApproach: 'Leia da 5ª causa de volta para o problema conectando com **"PORTANTO..."** — qualquer salto lógico falso fica imediatamente escancarado!' }
                    ],
                    activeRecall: [
                        { question: 'O que representam as 3 letras da Matriz GUT e qual sua escala máxima?', hint: 'Dano, tempo e evolução.', answer: '**Gravidade (1–5) × Urgência (1–5) × Tendência (1–5)**, variando de **1 a 125 pontos** para priorizar objetivamente quais causas atacar primeiro.' },
                        { question: 'Por que o Relatório A3 divide a folha ao meio (Lado Esquerdo vs. Lado Direito)?', hint: 'Diagnóstico antes da solução.', answer: 'Para impedir o impulso de pular direto para soluções: o **Lado Esquerdo** exige fatos, meta e causa raiz (TASC) antes que o **Lado Direito** defina contramedidas e 5W2H.' }
                    ]
                }
            },
            {
                id: 'lean-mod-pdca-eficacia',
                title: 'Ciclo PDCA / PDSA & Taxa de Eficácia do Plano de Melhoria Contínua',
                executiveSummary: 'Como tirar planos de ação de Retrospectiva e Kaizen do papel usando ciclos curtos PDCA/PDSA, WIP limitado de melhorias e medição real de eficácia.',
                didacticExplanation: 'A maioria das equipes faz o "P" (Planeja 10 ações na Retro) e o "D" (faz 3 delas pela metade) e **nunca faz o "C" (Check/Study) nem o "A" (Act/Padronizar)**! Sem fechar o giro completo do PDCA, os problemas voltam no mês seguinte.',
                coreUseCases: [
                    'Transformar planos de ação de Retrospectivas e A3 em experimentos mensuráveis que realmente fecham.',
                    'Acompanhar a taxa real de eficácia das ações de melhoria (ações que de fato moveram o indicador).',
                    'Padronizar o que funcionou (DoD, automações, acordos) para travar o ganho sem regressão.'
                ],
                implementationBottlenecks: [
                    'Abrir 10 ações de melhoria simultâneas — nenhuma termina e o time cria cinismo com Retrospectivas.',
                    'Marcar ação como "Concluída" apenas porque foi executada, sem checar se o problema realmente diminuiu.'
                ],
                successMetrics: [
                    'Taxa de Eficácia de PDCA (melhorias validadas com impacto real) acima de 70%.',
                    'Ciclo completo P→D→C→A fechado em 2 a 4 semanas por experimento.'
                ],
                tradeOffs: [
                    { factor: '1–2 Experimentos PDCA Fechados vs. 10 Ações Abertas', advantage: 'Gera melhoria real visível e aumenta confiança do time nos ritos.', disadvantage: 'Exige dizer "não agora" para as outras 8 ideias da lista.' }
                ],
                failureCases: [
                    { scenario: 'Squad acumulou 34 itens na planilha de "Plano de Ação de Melhoria" em 6 meses; apenas 4 foram concluídos e ninguém sabia se ajudaram.', failureReason: 'WIP infinito de melhoria + ausência das fases Check/Study e Act.', prevention: 'Limitar WIP de melhoria a no máx. 2 experimentos PDCA ativos no board + data fixa de Check na próxima Retro.' }
                ],
                readinessChecklist: [
                    { check: 'Cada experimento PDCA tem dono, prazo curto (2–4 sem) e métrica clara para a fase Check?', rationale: 'Sem critério de sucesso, não há como saber se funcionou.' },
                    { check: 'Quando um experimento funciona, ele é padronizado (Act) em código, DoD ou política explícita?', rationale: 'Padronização impede que o time regrida ao hábito antigo.' }
                ],
                antipatterns: [
                    'Fazer "PD" infinito sem nunca rodar "C" (Check) nem "A" (Act).',
                    'Tratar experimento que não funcionou como fracasso em vez de aprendizado valioso.'
                ],
                expertInsights: [
                    'A fase mais negligenciada do PDCA é o **A (Act / Padronizar)**: se uma melhoria funcionou, **torne o caminho certo o caminho mais fácil** (automação, template, checklist no PR) para nunca mais depender de memória!'
                ],
                metricFormulas: [
                    {
                        name: 'Taxa de Eficácia do Ciclo PDCA (Melhorias com Impacto Real)',
                        formulaExpression: '(AcoesComImpactoValidado ÷ TotalAcoesPlanejadas) × 100%',
                        unit: '% eficácia PDCA',
                        explanation: 'Mede qual percentual das ações de melhoria planejadas (Retrospectivas / A3 / PDCA) realmente completou o ciclo P→D→C→A e provou melhoria mensurável no indicador-alvo.',
                        applicationContext: 'Use na Retrospectiva mensal ou na revisão do Plano de Ação de Melhoria para elevar o rigor de execução e limitar WIP de melhorias.',
                        presets: [
                            { label: '🔴 Lista Morta (20%)', values: { AcoesComImpactoValidado: 2, TotalAcoesPlanejadas: 10 } },
                            { label: '🟡 Execução Parcial (50%)', values: { AcoesComImpactoValidado: 4, TotalAcoesPlanejadas: 8 } },
                            { label: '🟢 Kaizen Disciplinado (80%)', values: { AcoesComImpactoValidado: 4, TotalAcoesPlanejadas: 5 } }
                        ],
                        variables: [
                            { id: 'AcoesComImpactoValidado', name: 'Ações PDCA concluídas com melhoria validada (Check OK)', defaultValue: 4, min: 0, max: 12, step: 1 },
                            { id: 'TotalAcoesPlanejadas', name: 'Total de ações de melhoria abertas no período', defaultValue: 5, min: 1, max: 15, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'AcoesComImpactoValidado', min: 0, max: 5, step: 1 },
                        evalFn: (v) => v.TotalAcoesPlanejadas > 0 ? Math.min(100, (v.AcoesComImpactoValidado / v.TotalAcoesPlanejadas) * 100) : 0,
                        liveEquationFn: (v, r) => `(${v.AcoesComImpactoValidado} ÷ ${v.TotalAcoesPlanejadas}) × 100% = ${r.toFixed(1)}% de eficácia PDCA`,
                        noteFn: (v, r) => r >= 70
                            ? `🚀 Excelente disciplina Kaizen (${r.toFixed(1)}%)! Poucas ações abertas, ciclo fechado e padronização real.`
                            : r >= 45
                                ? `⚠️ Eficácia moderada (${r.toFixed(1)}%): reduza o número de ações simultâneas (máx. 2) e marque a data do Check na Retro.`
                                : `🚨 Plano de ação decorativo (${r.toFixed(1)}%)! O time está abrindo muitas promessas sem fechar o ciclo PDCA — limite a 1 melhoria por Sprint!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Ciclo PDCA / PDSA & Taxa de Eficácia do Plano de Melhoria Contínua',
                    feynmanExplanation: {
                        child: 'Para ficar bom em andar de bicicleta, você tenta um ajuste (Plan/Do), vê se equilibrou melhor (Check) e repete do jeito certo até virar automático (Act)!',
                        teen: 'Não adianta criar 10 metas de melhoria na Retro e não checar nenhuma. Escolha 1 ou 2, teste por 2 semanas, confira o resultado de verdade e padronize o que deu certo!',
                        college: 'O ciclo PDCA/PDSA (Deming/Shewhart) aplica empirismo iterativo à melhoria organizacional, exigindo hipótese testável (Plan), execução controlada (Do), validação por dados (Check/Study) e padronização ou ajuste (Act).',
                        expert: 'A eficácia da melhoria contínua correlaciona inversamente com o WIP de ações abertas: limitar melhorias simultâneas e exigir evidência na fase Study/Check transforma planos de ação em evolução cumulativa.'
                    },
                    mentalModels: [
                        {
                            title: 'A Roda PDCA com Calço de Padronização (SDCA)',
                            analogy: 'Sem o calço do padrão (Act), a roda da melhoria rola ladeira abaixo de volta para o caos.',
                            mapping: [
                                { source: 'Girar a Roda (Subir)', target: 'PDCA (Experimento)', explanation: 'Eleva o patamar de desempenho do time.' },
                                { source: 'Checar Altitude', target: 'Check / Study (Dados)', explanation: 'Confirma se realmente subiu.' },
                                { source: 'Travar com Calço', target: 'Act / Padronizar (SDCA)', explanation: 'Impede regressão ao hábito antigo.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Menos ações abertas = mais ciclos fechados', explanation: 'WIP = 1 ou 2 de melhoria gera progresso constante.', whyItMatters: 'Acaba com a fadiga de retrospectivas inúteis.' },
                        { principle: 'Concluir tarefa ≠ resolver problema', explanation: 'A fase Check valida o *efeito*, não apenas o checklist.', whyItMatters: 'Garante impacto real mensurável.' },
                        { principle: 'Padrão é a base do próximo Kaizen', explanation: 'Sem padronizar o ganho (Act), você conserta a mesma coisa todo trimestre.', whyItMatters: 'Cria evolução acumulativa real.' }
                    ],
                    problemContext: {
                        theProblem: 'Times faziam retrospectivas toda quinzena, mas os mesmos problemas reapareciam 3 meses depois porque as ações morriam sem verificação.',
                        theOldWay: 'Planilhas gigantes de ações sem dono, sem métrica de verificação e sem padronização.',
                        theSolution: 'Limitar a 1–2 ciclos PDCA ativos no board com hipótese, data de Check e padronização obrigatória no Act.',
                        paradigmShift: 'De "fábrica de atas de retrospectiva" para "laboratório contínuo de experimentos validados".'
                    },
                    mechanics: [
                        {
                            phase: '1. Cartão PDCA Prático para o Topo do Board',
                            description: 'Coloque 1 card destacado no topo do Kanban: `[PDCA] Hipótese: ... | Métrica Alvo: ... | Dono: ... | Data do Check: DD/MM`. Revise-o por 2 minutos na Daily e faça o Check na Retro.',
                            technicalDetails: 'Ao validar no Check, mova o aprendizado para o `DoD`, `CLAUDE.md`, automação de CI ou Acordo de Time.',
                            codeOrConfigExample: '[PDCA #07]\nPlan: Reduzir tempo em Code Review de 32h → 8h via horário fixo 9h30\nDo: Rodar por 2 Sprints\nCheck (15/12): Média caiu para 6,5h ✅\nAct: Incorporado ao Acordo de Time + alerta Slack 9h25'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Revitalização das Retrospectivas de uma squad cansada de "falar e nada mudar"',
                            inputs: [
                                { name: 'Antes', value: '10 ações/mês · 20% eficácia' },
                                { name: 'Mudança', value: 'Regra máx. 2 PDCAs no board + Check com dado' },
                                { name: 'Depois', value: '4 de 5 PDCAs validados (80% eficácia)' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Zerar Lista Velha', action: 'Arquivaram 22 ações zumbis e escolheram apenas o #1 gargalo.', result: 'Foco imediato e alívio' },
                                { step: '2. Rodar PDCA Visível', action: 'Colocaram o card PDCA no topo do board com meta e data do Check.', result: 'Time acompanhou todo dia' },
                                { step: '3. Padronizar Ganho', action: 'Na Retro seguinte comprovaram a melhora e travaram no DoD.', result: 'Confiança na Retro restaurada!' }
                            ],
                            finalOutput: 'Eficácia das melhorias saltou de 20% para 80% em 2 meses — engajamento na Retro disparou!',
                            businessImpact: 'Cultura genuína de melhoria contínua puxada pelo próprio time.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Se o experimento PDCA não atingiu a meta no Check, foi perda de tempo.', reality: 'Descobrir rapidamente que uma hipótese não move o indicador evita investir meses na direção errada — ajuste no Act e gire o próximo ciclo!', howToAvoid: 'Registre explicitamente o aprendizado e dispare o próximo ciclo com hipótese refinada.' }
                    ],
                    expertNuances: [
                        { nuance: 'Travar o Ganho com Automação (Poka-Yoke)', scenario: 'O PDCA provou que rodar lint + teste de contrato evita 80% dos bugs de integração.', expertApproach: 'Na fase **Act**, não dependa de boa vontade — implemente um **Poka-Yoke** (trava automática no pipeline CI / Hook) para tornar o erro fisicamente impossível!' }
                    ],
                    activeRecall: [
                        { question: 'Por que W. Edwards Deming evoluiu o PDCA para PDSA (trocando Check por Study)?', hint: 'Aprender profundamente vs. só dar um tique.', answer: 'Porque **Study** enfatiza analisar profundamente *por que* o resultado bateu ou divergiu da hipótese (gerando conhecimento), em vez de apenas fazer um "check" superficial.' },
                        { question: 'Qual é o papel da fase Act (A) quando um experimento PDCA dá certo?', hint: 'Impedir regressão.', answer: '**Padronizar a melhoria** (em DoD, acordo de time, template ou automação/Poka-Yoke) para que o novo patamar se mantenha de forma permanente.' }
                    ]
                }
            }
        ]
    };
})();
