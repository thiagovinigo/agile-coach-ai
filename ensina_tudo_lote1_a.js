// Dados Oficiais de Imersão "Ensina-Tudo Studio" — Lote 1A: Kanban & Scrumban
(function () {
    window.ENSINA_TUDO_CATALOG = window.ENSINA_TUDO_CATALOG || {};

    // =========================================================================
    // 1. KANBAN (KANBAN UNIVERSITY · 9-6-6-3 + STATIK)
    // =========================================================================
    window.ENSINA_TUDO_CATALOG['kanban-view'] = {
        themeColor: '#0ea5e9',
        icon: '🩵',
        kicker: 'Trilha Estruturada · Base Oficial Kanban University (9-6-6-3)',
        subject: 'Método Kanban (Kanban University)',
        overview: 'O Método Kanban é uma abordagem evolutiva de gestão de mudança e entrega de serviços que torna o trabalho invisível visível, limita o trabalho em andamento (WIP) e transforma times sobrecarregados em sistemas de fluxo puxado previsíveis — sem choque cultural.',
        corePhilosophy: 'Comece exatamente com o que você faz hoje, respeite papéis e processos atuais e evolua continuamente com base em dados reais de fluxo (Lead Time, Throughput, Aging WIP e Eficiência de Fluxo). Pare de começar e comece a terminar!',
        pillarsTitle: 'Pilares Fundamentais Oficiais (Código 9-6-6-3)',
        pillarsBadge: 'Base Oficial: Essential Kanban Condensed (Anderson & Burrows)',
        pillars: [
            {
                badge: '💎 OS 9 VALORES (COMPLETOS)',
                badgeBg: '#ecfdf5', badgeColor: '#047857',
                items: [
                    { title: '1. Respeito (Valor Central)', desc: 'Valorizar, entender e respeitar pessoas; criticar filas e o sistema, nunca indivíduos.' },
                    { title: '2. Transparência & 3. Equilíbrio', desc: 'Tornar o fluxo, gargalos e políticas visíveis; equilibrar demanda com capacidade sustentável.' },
                    { title: '4. Colaboração & 5. Foco no Cliente', desc: 'Trabalhar juntos no fluxo para entregar valor real (Fitness for Purpose) ao cliente.' },
                    { title: '6. Fluxo & 7. Liderança', desc: 'Otimizar entrega contínua ponta a ponta e estimular atos de liderança em todos os níveis.' },
                    { title: '8. Entendimento & 9. Acordo', desc: 'Conhecer o estado atual (ponto de partida) e evoluir mediante acordos explícitos.' }
                ]
            },
            {
                badge: '⚙️ OS 6 PRINCÍPIOS (3 + 3)',
                badgeBg: '#eff6ff', badgeColor: '#1d4ed8',
                items: [
                    { title: 'Mudança 1 · Comece com o que faz hoje', desc: 'Zero choque cultural: entenda os processos e papéis atuais antes de mudar qualquer peça.' },
                    { title: 'Mudança 2 · Evolução Incremental', desc: 'Busque melhoria contínua e evolutiva (Kaizen) em vez de revoluções traumáticas.' },
                    { title: 'Mudança 3 · Liderança em Todos os Níveis', desc: 'Qualquer pessoa pode sinalizar bloqueios, propor políticas e melhorar o sistema.' },
                    { title: 'Serviço 1 · Foque nas Necessidades do Cliente', desc: 'Compreenda o que o cliente realmente precisa e espera de qualidade e prazo.' },
                    { title: 'Serviço 2 · Gerencie o Trabalho, não as Pessoas', desc: 'Deixe pessoas se auto-organizarem em torno do fluxo em vez de microgerenciar.' },
                    { title: 'Serviço 3 · Evolua Políticas para Melhorar', desc: 'Revise regras e acordos periodicamente com base em métricas reais de entrega.' }
                ]
            },
            {
                badge: '🛠️ AS 6 PRÁTICAS + 3 AGENDAS',
                badgeBg: '#f5f3ff', badgeColor: '#6d28d9',
                items: [
                    { title: '1. Visualizar & 2. Limitar WIP', desc: 'Tornar filas, bloqueios e capacidade explícitos no board para ativar Sistema Puxado.' },
                    { title: '3. Gerenciar o Fluxo', desc: 'Atacar Aging WIP, bloqueios recorrentes e filas de espera todos os dias.' },
                    { title: '4. Tornar Políticas Explícitas', desc: 'Critérios claros de entrada/saída por coluna, DoR/DoD e regras de Classes de Serviço.' },
                    { title: '5. Loops de Feedback & 6. Melhorar c/ Modelos', desc: 'Cadências Kanban guiadas por ciência (Lei de Little, CFD, Teoria das Restrições).' },
                    { title: '3 Agendas (Por quê?)', desc: 'Sustentabilidade (aliviar sobrecarga), Orientação a Serviços (encantar clientes) e Sobrevivência (mercado).' }
                ]
            }
        ],
        modules: [
            {
                id: 'kb-mod-wip-little',
                title: 'Fluxo Puxado, Limite de WIP & Lei de Little',
                executiveSummary: 'O coração matemático do Kanban: como limitar o Trabalho em Andamento (WIP) derruba drasticamente o Lead Time, elimina o caos da multitarefa e ativa colaboração real (Swarming) sem precisar contratar mais gente.',
                didacticExplanation: 'Colocar cartões em colunas sem Limite de WIP é apenas um quadro de post-its bonito operando em sistema empurrado. Quando você instala Limites de WIP e puxa novos itens apenas ao abrir vaga, a Lei de Little (Lead Time = WIP ÷ Throughput) reduz o tempo de entrega automaticamente.',
                coreUseCases: [
                    'Times sobrecarregados com dezenas de cards "90% prontos" e entregas atrasadas.',
                    'Squads de produto, sustentação ou operações com alto volume de interrupções paralelas.',
                    'Líderes que precisam reduzir prazos sem fazer horas extras ou aumentar headcount.'
                ],
                implementationBottlenecks: [
                    'Medo gerencial de "ver alguém ocioso" quando uma coluna atinge o limite de WIP.',
                    'Definir WIP = 1 logo no primeiro dia sem maturidade (gerando rejeição ao método).',
                    'Ignorar trabalhos invisíveis ("por fora do quadro") que continuam drenando capacidade.'
                ],
                successMetrics: [
                    'Queda de 30–60% no Lead Time médio (P85) mantendo o mesmo tamanho de time.',
                    'Redução de cards bloqueados e envelhecidos (Aging WIP sob controle).',
                    'Aumento da taxa de finalização semanal (Throughput estável).'
                ],
                tradeOffs: [
                    { factor: 'Limite de WIP Estrito por Coluna', advantage: 'Expõe gargalos imediatamente e força colaboração (Swarming) no ponto travado.', disadvantage: 'Causa desconforto inicial quando o time precisa parar de puxar tarefa nova.' },
                    { factor: 'CONWIP (Limite Global do Quadro)', advantage: 'Mais flexível para times multifuncionais maduros sem micro-regras por coluna.', disadvantage: 'Pode esconder acúmulo de fila em uma coluna específica (ex.: Code Review/QA).' },
                    { factor: 'Sem Limite de WIP (Sistema Empurrado)', advantage: 'Sensação ilusória de todos 100% ocupados o tempo inteiro.', disadvantage: 'Explode troca de contexto, retrabalho, defeitos e Lead Time imprevisível.' }
                ],
                failureCases: [
                    { scenario: 'Time colocou Limite de WIP no Jira, mas aumentava o teto toda vez que a coluna ficava vermelha.', failureReason: 'Tratou o limite como alerta cosmético em vez de gatilho para destravar o gargalo.', prevention: 'Política explícita: coluna vermelha = Swarming imediato antes de abrir novo card.' },
                    { scenario: 'Desenvolvedores criaram tarefas paralelas no Slack fora do board para "não violar o WIP".', failureReason: 'Cultura punitiva cobrando ocupação individual de 100% em vez de vazão do time.', prevention: 'Todo trabalho entra no quadro (Prática 1) e a liderança mede entregas concluídas, não horas ocupadas.' }
                ],
                readinessChecklist: [
                    { check: 'Todo trabalho real do time (projetos, bugs, suporte) está visível no mesmo quadro?', rationale: 'Trabalho oculto invalida o limite de WIP e distorce a Lei de Little.' },
                    { check: 'Cada coluna ativa do Downstream possui um número explícito de Limite de WIP?', rationale: 'Sem teto explícito não existe sinal puxado (Pull System).' },
                    { check: 'O time tem um combinado claro do que fazer quando a coluna bate no limite?', rationale: 'Evita paralisia: 1) Destrave bloqueios 2) Revise PR/QA 3) Pareie no gargalo.' }
                ],
                antipatterns: [
                    'Usar WIP como limite individual por pessoa em vez de limite da etapa do fluxo.',
                    'Medir sucesso por quantos cards foram iniciados na semana em vez de concluídos.',
                    'Deixar cards "em pausa" parados por meses sem sinalização de Aging WIP.'
                ],
                expertInsights: [
                    'Pela Lei de Little, cortar o WIP pela metade com o mesmo Throughput corta o Lead Time médio pela metade — matemática pura!',
                    'Na Daily Kanban ("Walk the Board"), leia sempre da direita para a esquerda: o card mais perto de "Pronto" vale mais que iniciar um novo.'
                ],
                metricFormulas: [
                    {
                        name: 'Lei de Little — Lead Time vs. Limite de WIP',
                        formulaExpression: 'WIP / Throughput',
                        unit: 'semanas',
                        explanation: 'Em um sistema estável, o Lead Time médio é diretamente proporcional ao WIP dividido pelo Throughput. Mova o WIP e veja a queda imediata do prazo!',
                        applicationContext: 'Use na reunião com liderança para provar matematicamente por que começar menos coisas entrega tudo mais rápido.',
                        variables: [
                            { id: 'WIP', name: 'WIP Atual (cards em andamento)', defaultValue: 12, min: 2, max: 30, step: 1 },
                            { id: 'Throughput', name: 'Throughput Médio (cards/semana)', defaultValue: 4, min: 1, max: 12, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'WIP', min: 2, max: 24, step: 2 },
                        evalFn: (v) => v.Throughput > 0 ? v.WIP / v.Throughput : 0,
                        noteFn: (v, r) => r <= 2
                            ? `✅ Fluxo enxuto! Com WIP=${v.WIP}, cada entrega cruza o quadro em ~${r.toFixed(1)} semanas (~${Math.round(r * 7)} dias).`
                            : `⚠️ Gargalo por excesso de WIP: com ${v.WIP} itens abertos, cada cliente espera ~${r.toFixed(1)} semanas (~${Math.round(r * 7)} dias)!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Fluxo Puxado, Limite de WIP & Lei de Little',
                    feynmanExplanation: {
                        child: 'Imagine um escorregador no parquinho: se 10 crianças tentarem descer juntas ao mesmo tempo, elas ficam presas e ninguém chega lá embaixo. Se descerem 2 de cada vez, todo mundo escorrega rapidinho!',
                        teen: 'Sabe quando você abre 15 abas de game, YouTube e tarefa de escola ao mesmo tempo e o PC trava? Limite de WIP é fechar as abas extras: você termina uma missão de cada vez e acaba tudo na metade do tempo.',
                        college: 'Pela Lei de Little (L = λ × W), em um sistema estável o Lead Time médio equivale ao Work in Progress dividido pelo Throughput. Limitar o WIP reduz filas, diminui troca de contexto e estabiliza o fluxo puxado.',
                        expert: 'Limites de WIP funcionam como acoplamento de feedback negativo (pull signal) que converte filas implícitas em capacidade visível, comprimindo a variância do Cycle Time (cauda longa p85/p95) e induzindo swarming imediato sobre a restrição sistêmica (TOC).'
                    },
                    mentalModels: [
                        {
                            title: 'A Rodovia no Horário de Pico (Capacidade × Fluxo)',
                            analogy: 'Quando uma rodovia atinge 100% de ocupação de carros, a velocidade cai para 0 km/h — ela entrega mais carros por hora quando roda a 75% de ocupação!',
                            mapping: [
                                { source: 'Carros na pista', target: 'WIP (Trabalho em Andamento)', explanation: 'Carros demais travam uns aos outros; cards demais criam bloqueios e troca de contexto.' },
                                { source: 'Carros cruzando o pedágio/hora', target: 'Throughput (Vazão)', explanation: 'Só conta quantas entregas chegam prontas ao cliente, não quantas começaram.' },
                                { source: 'Duração total da viagem', target: 'Lead Time', explanation: 'Com pista fluida (WIP limitado), cada entrega atravessa rápido e previsível.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Troca de contexto destrói capacidade real', explanation: 'Cada tarefa paralela extra consome 15–20% de energia cognitiva só para recarregar o contexto mental.', whyItMatters: 'Quem toca 4 itens simultâneos perde até metade da semana só relembrando onde parou.' },
                        { principle: 'Trabalho inacabado é estoque perecível', explanation: 'Código pronto pela metade gera conflitos de merge, obsolescência de requisito e zero retorno financeiro.', whyItMatters: 'Só entrega concluída no Delivery Point gera aprendizado e receita.' },
                        { principle: 'Restrições visíveis geram colaboração real', explanation: 'Com limite de WIP explícito, a coluna cheia obriga o time a ajudar no gargalo em vez de abrir nova tarefa.', whyItMatters: 'Transforma indivíduos ocupados em um time de alta vazão.' }
                    ],
                    problemContext: {
                        theProblem: 'Times trabalhavam no limite da exaustão (100% ocupados), mas clientes reclamavam que qualquer pedido simples levava 6 semanas para sair.',
                        theOldWay: 'Empurrar ainda mais tarefas para "não deixar ninguém ocioso" e cobrar relatórios individuais de horas trabalhadas.',
                        theSolution: 'Instalar Limites de WIP explícitos por coluna e operar em Sistema Puxado: ninguém puxa novo card enquanto não abrir vaga.',
                        paradigmShift: 'Sair de "Eficiência de Recursos (todo mundo 100% ocupado)" para "Eficiência de Fluxo (cada entrega atravessa o quadro sem parar)".'
                    },
                    mechanics: [
                        {
                            phase: '1. Fotografar o WIP Real Atual',
                            description: 'Conte cada card realmente aberto (incluindo trabalhos paralelos "por fora" e itens bloqueados).',
                            technicalDetails: 'Se um time de 6 pessoas tem 18 itens abertos, o WIP/pessoa é 3.0 — sinal claro de sobrecarga e filas ocultas.',
                            codeOrConfigExample: 'WIP Atual: 18 itens | Throughput: 3/sem\nLead Time Médio (Little): 18 ÷ 3 = 6,0 semanas (42 dias)'
                        },
                        {
                            phase: '2. Definir o Primeiro Teto de WIP (Política Explícita)',
                            description: 'Reduza o WIP progressivamente (~25% abaixo do atual) e escreva o limite no topo de cada coluna.',
                            technicalDetails: 'Colunas de Revisão/QA devem ter WIP ainda mais apertado (ex.: 2–3) para virar prioridade imediata de fechamento.',
                            codeOrConfigExample: '[Pronto: 4] → [Dev Fazendo: 4 | Pronto: 2] → [Review/QA: 3] → [Concluído]'
                        },
                        {
                            phase: '3. Operar o Sinal Puxado na Daily (Walk the Board)',
                            description: 'Quando uma coluna atinge o limite, bloqueia novas entradas e aciona swarming na etapa gargalo.',
                            technicalDetails: 'Pergunta de ouro na Daily: "Qual item mais à direita ou com maior Aging WIP conseguimos fechar hoje?"'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Squad de Pagamentos (6 pessoas) sofrendo com Lead Time de 4 semanas',
                            inputs: [
                                { name: 'WIP Inicial', value: '16 cards abertos' },
                                { name: 'Throughput Médio', value: '4 cards / semana' },
                                { name: 'Lead Time Inicial', value: '4,0 semanas (~28 dias)' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Congelar Entrada', action: 'Travaram novas puxadas no Commitment Point até concluir 8 cards já quase prontos.', result: 'WIP caiu de 16 → 8' },
                                { step: '2. Aplicar Limite de WIP', action: 'Definiram teto WIP = 6 no Downstream (máx. 2 em Code Review/QA).', result: 'Swarming diário ativado' },
                                { step: '3. Medir Fluxo Estabilizado', action: 'Compararam Throughput e Lead Time real das 20 entregas pós-limite.', result: 'Throughput subiu p/ 5/sem' }
                            ],
                            finalOutput: 'Novo Lead Time = 6 ÷ 5 = 1,2 semana (~8,5 dias) — redução de 69% no prazo!',
                            businessImpact: 'Mesmo time, zero hora extra: entregas 3× mais rápidas e previsibilidade de 85% validada pelos stakeholders.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Se alguém ficar 1 hora sem tarefa nova porque o WIP bateu no limite, estamos perdendo dinheiro.', reality: 'A pessoa não fica parada: ela faz code review, pareia, destrava QA, automatiza testes ou ataca o gargalo.', howToAvoid: 'Escreva um mini-menu visível no board com as prioridades de Swarming quando a coluna encher.', example: 'Coluna cheia? Siga a ordem:\n1º Salvar card bloqueado / Aging\n2º Fechar item em Review/QA\n3º Só depois puxar item novo' },
                        { misconception: 'Vamos pôr WIP = 1 em tudo logo no Dia 1.', reality: 'Limites radicais demais sem maturidade geram frustração e abandono do quadro.', howToAvoid: 'Comece ~25% abaixo do WIP atual e aperte o parafuso a cada 2–3 semanas (Kaizen).' }
                    ],
                    expertNuances: [
                        { nuance: 'As 5 Premissas da Lei de Little', scenario: 'Liderança aplica WIP ÷ Throughput num quadro onde itens somem, ficam 90 dias esquecidos ou o WIP cresce sem teto.', expertApproach: 'A Lei de Little exige sistema estável (taxa de entrada ≈ saída, todo item que entra sai, WIP controlado e unidades consistentes). Estabilize primeiro, preveja depois!' },
                        { nuance: 'CONWIP vs. WIP por Coluna', scenario: 'Time multifuncional muito maduro se sente engessado por micro-limites em 6 colunas pequenas.', expertApproach: 'Aplique CONWIP (limite global único cobrindo todo o Downstream, ex.: máx. 6 cards) combinado com alertas rigorosos de Aging WIP.' }
                    ],
                    activeRecall: [
                        { question: 'Um time tem WIP médio = 15 e entrega 3 itens/semana. Qual o Lead Time médio e o que acontece se reduzir o WIP para 6?', hint: 'Aplique Lei de Little: Lead Time = WIP ÷ Throughput.', answer: 'Com WIP 15 → **15 ÷ 3 = 5 semanas**. Reduzindo WIP para 6 (mesmo Throughput 3) → **6 ÷ 3 = 2 semanas** (queda de 60% no prazo sem aumentar esforço!).' },
                        { question: 'O que fazer quando você termina um card, mas a coluna seguinte já bateu o Limite de WIP?', hint: 'Lembre do Sistema Puxado e Swarming.', answer: '**NÃO puxar** item novo! Olhar da direita para a esquerda e ajudar a escoar a coluna congestionada (revisar PR, parear, testar ou destravar bloqueio).' },
                        { question: 'Por que o Aging WIP é mais acionável na Daily do que o Lead Time?', hint: 'Compare passado (autópsia) vs. presente (alerta vivo).', answer: 'O **Lead Time** só existe após o card acabar; o **Aging WIP** alerta hoje quais cards ativos estão envelhecendo perto do SLE, permitindo agir antes de atrasar.' }
                    ]
                }
            },
            {
                id: 'kb-mod-statik',
                title: 'STATIK (8 Passos), Upstream/Downstream & Eficiência de Fluxo',
                executiveSummary: 'Como desenhar um quadro Kanban sob medida com o framework STATIK (sem copiar quadros de outros times), separar Opções (Upstream) de Compromisso (Downstream) e atacar o tempo parado em filas.',
                didacticExplanation: 'A maioria dos quadros Kanban falha porque copia colunas genéricas (To Do / Doing / Done) sem diagnosticar o serviço real. O STATIK mapeia insatisfações, demanda, capacidade e filas invisíveis — elevando a Eficiência de Fluxo (como no case Encoparts: 34% → 67% em 2 meses).',
                coreUseCases: [
                    'Implantar Kanban do zero em times de produto, tecnologia, operações, jurídico ou RH.',
                    'Redesenhar um board atual que ninguém atualiza e que esconde gargalos reais.',
                    'Separar ideias em descoberta (Upstream) do que já virou compromisso com cliente (Downstream).'
                ],
                implementationBottlenecks: [
                    'Desenhar o quadro sozinho sem envolver quem faz o trabalho e quem consome o serviço.',
                    'Misturar ideias cruas na mesma fila do desenvolvimento comprometido.',
                    'Omitir colunas de espera ("Aguardando Aprovação/Deploy"), mascarando baixa Eficiência de Fluxo.'
                ],
                successMetrics: [
                    'Eficiência de Fluxo subindo de ~15–30% para >50–65%.',
                    'Taxa saudável de descarte no Upstream (ideias fracas cortadas antes de virar código).',
                    'Queda de bloqueios por falta de definição no Downstream.'
                ],
                tradeOffs: [
                    { factor: 'Colunas com Subdivisão Fazendo / Pronto', advantage: 'Expõe com precisão cirúrgica onde os cards ficam parados em fila de passagem.', disadvantage: 'Exige disciplina inicial do time para mover cards no momento exato.' },
                    { factor: 'Upstream Separado com Commitment Point', advantage: 'Protege o time de prometer prazos para ideias imaturas e barateia descartes.', disadvantage: 'Exige participação ativa de PO/SRM no Replenishment.' }
                ],
                failureCases: [
                    { scenario: 'Time copiou o board Kanban de outra squad e abandonou em 60 dias.', failureReason: 'Pulou o STATIK — o board não refletia o fluxo real nem as dores do próprio serviço.', prevention: 'Conduzir workshop STATIK de 2 horas com o próprio time antes de configurar Jira/Trello.' },
                    { scenario: 'Backlog com 300 itens marcados como "comprometidos" há 1 ano.', failureReason: 'Ausência de Commitment Point separando Opções (Upstream) de Compromisso (Downstream).', prevention: 'Traçar linha vermelha explícita no Commitment Point e limitar a fila de opções.' }
                ],
                readinessChecklist: [
                    { check: 'Mapeamos o propósito do serviço e as 3 maiores insatisfações internas e externas?', rationale: 'Sem dor clara, ninguém vê motivo para mudar hábitos.' },
                    { check: 'Existe linha visível marcando Commitment Point e Delivery Point?', rationale: 'Define exatamente quando o relógio do Lead Time começa e para.' },
                    { check: 'Etapas de espera/buffer estão visíveis no quadro?', rationale: 'Sem visualizar espera, é impossível melhorar a Eficiência de Fluxo.' }
                ],
                antipatterns: [
                    'Chamar "Dev Concluído" de Delivery Point enquanto o card ainda espera 12 dias em homologação.',
                    'Rodar STATIK uma única vez e nunca revisar o desenho do quadro.',
                    'Cobrar velocidade de codificação ignorando filas de aprovação externa.'
                ],
                expertInsights: [
                    'No case real Encoparts, expor filas com STATIK fez a Eficiência de Fluxo saltar de 34% para 67% em 2 meses!',
                    'No Upstream, descartar uma ideia fraca é VITÓRIA — economiza semanas preciosas do Downstream.'
                ],
                metricFormulas: [
                    {
                        name: 'Eficiência de Fluxo (Flow Efficiency %)',
                        formulaExpression: '(TempoAtivo / (TempoAtivo + TempoEspera)) * 100',
                        unit: '%',
                        explanation: 'Revela qual fração do Lead Time total o item esteve realmente sendo trabalhado vs. parado em filas de espera ou bloqueios.',
                        applicationContext: 'Mostre aos gestores por que cortar 5 dias de fila de aprovação acelera muito mais do que pressionar desenvolvedores.',
                        variables: [
                            { id: 'TempoAtivo', name: 'Tempo de Trabalho Ativo (dias)', defaultValue: 4, min: 1, max: 15, step: 1 },
                            { id: 'TempoEspera', name: 'Tempo Parado em Filas/Bloqueios (dias)', defaultValue: 10, min: 0, max: 30, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'TempoEspera', min: 0, max: 20, step: 2 },
                        evalFn: (v) => (v.TempoAtivo + v.TempoEspera) > 0 ? (v.TempoAtivo / (v.TempoAtivo + v.TempoEspera)) * 100 : 0,
                        noteFn: (v, r) => r >= 45
                            ? `✅ Excelente eficiência (${r.toFixed(0)}%)! Filas de espera estão sob controle.`
                            : `⚠️ Apenas ${r.toFixed(0)}% do prazo é trabalho real — ${(100 - r).toFixed(0)}% é espera parada! Ataque as filas.`
                    }
                ],
                mastery: {
                    moduleTitle: 'STATIK (8 Passos), Upstream/Downstream & Eficiência de Fluxo',
                    feynmanExplanation: {
                        child: 'No restaurante, escolher o prato no cardápio é o Upstream; quando o pedido vai pra cozinha começa o Downstream! Se o prato fica 40 minutos esfriando no balcão esperando garçom, esse tempo parado estraga a experiência.',
                        teen: 'Antes de montar um board qualquer, você faz um raio-X de onde tudo trava (STATIK). Em quase toda empresa, a tarefa leva 2 dias pra fazer, mas fica 12 dias parada esperando alguém aprovar!',
                        college: 'STATIK (Systems Thinking Approach to Introducing Kanban) aplica 8 passos (+ Passo 0) para modelar propósito, insatisfações, demanda, capacidade, fluxo, classes de serviço e políticas antes de desenhar o quadro, elevando a Flow Efficiency.',
                        expert: 'A modelagem STATIK acopla análise de Fitness for Purpose ao mapeamento explícito de buffers (filas de espera), convertendo desperdício de espera (Muda) em métrica acionável e governando a transição de opções descartáveis (Upstream) para compromissos mensuráveis (Commitment Point).'
                    },
                    mentalModels: [
                        {
                            title: 'Hospital: Triagem vs. Centro Cirúrgico',
                            analogy: 'Nem todo paciente da triagem precisa de cirurgia — e ninguém deveria esperar 6 horas num corredor após ser operado.',
                            mapping: [
                                { source: 'Triagem e Exames', target: 'Upstream Kanban', explanation: 'Qualifica, investiga e descarta o que não exige capacidade cara do time.' },
                                { source: 'Centro Cirúrgico', target: 'Commitment Point → Downstream', explanation: 'Capacidade limitada e valiosa, blindada contra sobrecarga.' },
                                { source: 'Espera por maca/laudo', target: 'Fila (Baixa Eficiência de Fluxo)', explanation: 'Cortar espera acelera a alta sem apressar o cirurgião!' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'O mapa precisa refletir a realidade, não o desejo', explanation: 'Desenhar o fluxo idealizado esconde bloqueios reais e gera abandono do board.', whyItMatters: 'Você só consegue melhorar gargalos que consegue enxergar.' },
                        { principle: '80% do prazo em serviços costuma ser espera', explanation: 'Na maioria das empresas, a Eficiência de Fluxo gira entre 10% e 25%.', whyItMatters: 'Eliminar 4 dias de fila entrega mais ganho do que dobrar horas de código.' },
                        { principle: 'Compromisso tardio reduz desperdício', explanation: 'Postergar o Commitment Point até a opção estar madura permite descartes baratos.', whyItMatters: 'Evita gastar semanas construindo funcionalidades que ninguém usa.' }
                    ],
                    problemContext: {
                        theProblem: 'Times copiavam boards genéricos ("A Fazer / Fazendo / Feito") que não mostravam onde as entregas paravam e não geravam melhoria.',
                        theOldWay: 'Configurar o Jira em 10 minutos sem ouvir o time nem separar ideias de promessas ao cliente.',
                        theSolution: 'Aplicar o workshop STATIK em 8 passos com o próprio time, separando Upstream (Opções) e Downstream (Compromisso) com filas explícitas.',
                        paradigmShift: 'De "quadro de tarefas genérico" para "sistema de fluxo desenhado sob medida para a realidade do serviço".'
                    },
                    mechanics: [
                        {
                            phase: '1. Mapear Propósito, Insatisfações e Demanda (STATIK 0–3)',
                            description: 'Liste serviços, dores internas/externas e analise tipos reais de demanda vs. capacidade histórica.',
                            technicalDetails: 'Categorize demanda por tipo (Feature, Bug, Suporte, Regulatório) e frequência de chegada.',
                            codeOrConfigExample: 'Passo 0: Serviços → 1: Propósito → 2: Insatisfações → 3: Demanda → 4: Capacidade'
                        },
                        {
                            phase: '2. Modelar Fluxo, Buffers e Commitment Point (STATIK 5–8)',
                            description: 'Desenhe as etapas reais com colunas Fazendo/Pronto, defina Classes de Serviço e publique políticas.',
                            technicalDetails: 'Deixe uma linha vertical destacada marcando onde a opção vira compromisso (início do Lead Time).',
                            codeOrConfigExample: '[Upstream: Ideias | Refino] ┃COMMITMENT┃ [Dev Fazendo|Pronto] → [QA] ┃DELIVERY┃ [Produção]'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Time B2B levando 18 dias para entregas que exigem apenas 3 dias de código',
                            inputs: [
                                { name: 'Trabalho Ativo', value: '3 dias' },
                                { name: 'Espera Oculta', value: '15 dias (Aprovação + QA)' },
                                { name: 'Eficiência Inicial', value: '16,7%' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Workshop STATIK (2h)', action: 'Expuseram colunas "Aguardando Aprovação PO" e "Pronto p/ QA" que estavam invisíveis.', result: 'Gargalo de 9 dias exposto' },
                                { step: '2. Políticas & SLA Interno', action: 'Definiram acordo de aprovação em até 24h e WIP = 2 na fila de QA.', result: 'Espera caiu de 15 → 4 dias' },
                                { step: '3. Medir Novo Fluxo', action: 'Recalcularam Flow Efficiency após 30 dias de operação.', result: 'Eficiência saltou p/ 43%' }
                            ],
                            finalOutput: 'Lead Time caiu de 18 para 7 dias (-61%) sem mudar 1 minuto do tempo de desenvolvimento!',
                            businessImpact: 'Redução drástica de reclamações comerciais e previsibilidade real para o cliente.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Vamos usar apenas 3 colunas (To Do / Doing / Done) para ficar simples.', reality: 'Simples demais esconde onde os itens ficam empilhados esperando revisão, aprovação ou deploy.', howToAvoid: 'Mapeie cada ponto onde o card costuma ficar parado mais de 1 dia como coluna ou buffer explícito.' },
                        { misconception: 'O Delivery Point é quando o dev termina o código.', reality: 'Para o cliente, só acabou quando está entregue e gerando valor em produção.', howToAvoid: 'Estenda o quadro até o deploy/validação real em produção (ponta a ponta).' }
                    ],
                    expertNuances: [
                        { nuance: 'Taxa de Descarte no Upstream', scenario: 'Time comemora que 100% das ideias do Upstream entram no Downstream.', expertApproach: 'Se nada é descartado no Upstream, ele virou apenas um backlog longo! Um Upstream saudável descarta 30–60% das ideias fracas antes de consumir engenharia.' }
                    ],
                    activeRecall: [
                        { question: 'Quantos passos oficiais tem o STATIK (Kanban University) e qual o erro mais comum antes dele?', hint: 'Pense em copiar quadros prontos.', answer: 'O STATIK tem **8 passos oficiais (+ Passo 0: Identificar Serviços)**. O erro mais comum é **copiar um quadro pronto** de outro time sem mapear insatisfações, demanda e fluxo reais.' },
                        { question: 'Um item leva 3 dias ativos e fica 12 dias esperando aprovação/QA. Qual a Eficiência de Fluxo?', hint: 'Ativo ÷ (Ativo + Espera).', answer: '**3 ÷ (3 + 12) = 20%** — ou seja, 80% do prazo total é espera pura, onde está o maior ganho rápido!' }
                    ]
                }
            },
            {
                id: 'kb-mod-classes-sle',
                title: 'Classes de Serviço, Cadências Kanban & Previsibilidade (SLE / P85)',
                executiveSummary: 'Como priorizar pelo Custo do Atraso (Expedite, Data Fixa, Standard e Intangível), rodar as cadências certas e prometer prazos reais usando Percentil 85% (SLE) em vez de chutes.',
                didacticExplanation: 'Nem todo card tem o mesmo risco econômico se atrasar. Classes de Serviço criam regras explícitas de atendimento, enquanto o SLE (Service Level Expectation no percentil 85%) substitui promessas baseadas em média enganosa por previsibilidade estatística.',
                coreUseCases: [
                    'Acabar com a síndrome de "tudo é urgente/Expedite" que destrói o fluxo do time.',
                    'Estabelecer expectativas de prazo transparentes (SLE) com diretoria e clientes.',
                    'Implantar as cadências Kanban sem burocratizar a agenda da squad.'
                ],
                implementationBottlenecks: [
                    'Permitir 4 ou 5 itens Expedite simultâneos (quando tudo é prioridade, nada é prioridade).',
                    'Prometer prazos usando a média aritmética (que erra quase metade das vezes).',
                    'Nunca reservar capacidade para Intangíveis (dívida técnica acaba virando incidente Expedite).'
                ],
                successMetrics: [
                    '85%+ das entregas cumprindo o SLE acordado.',
                    'Máximo de 1 Expedite ativo por vez (ou <10% da capacidade).',
                    'Queda contínua de incidentes emergenciais via alocação de Intangíveis.'
                ],
                tradeOffs: [
                    { factor: 'Raia Expedite com Limite = 1', advantage: 'Atende emergências críticas reais sem paralisar todo o restante do quadro.', disadvantage: 'Exige critério firme de negócio para barrar "falsas urgências".' },
                    { factor: 'Alocação de Capacidade por Classe (ex.: 60/20/20)', advantage: 'Garante espaço contínuo para dívida técnica e previne colapsos futuros.', disadvantage: 'Requer alinhamento claro com stakeholders de produto.' }
                ],
                failureCases: [
                    { scenario: 'Toda diretoria marcava seus pedidos como Expedite para furar fila.', failureReason: 'Ausência de política explícita de Custo do Atraso e teto rígido para Expedite.', prevention: 'Limitar Expedite a 1 card no board inteiro e exigir justificativa econômica explícita.' }
                ],
                readinessChecklist: [
                    { check: 'Temos política escrita definindo o que qualifica um card como Expedite?', rationale: 'Sem critério objetivo, quem grita mais alto fura a fila.' },
                    { check: 'Calculamos nosso Percentil 85% (SLE) nos últimos 20–30 itens concluídos?', rationale: 'Dá uma âncora estatística honesta para negociar prazos.' },
                    { check: 'Rodamos Replenishment, Kanban Meeting (Daily) e Service Delivery Review?', rationale: 'Cadências fecham os loops de feedback (Prática 5).' }
                ],
                antipatterns: [
                    'Ignorar cards Intangíveis até virarem panes graves em produção.',
                    'Fazer promessa de data usando a média histórica em vez do percentil 85%.',
                    'Transformar a Daily Kanban em relatório individual de status ("ontem fiz X").'
                ],
                expertInsights: [
                    'O SLE ("85% dos nossos itens levam X dias ou menos") é o melhor escudo contra pressão por datas irreais.',
                    'Intangível hoje ignorado é o Expedite de amanhã às 3h da manhã!'
                ],
                metricFormulas: [
                    {
                        name: 'Impacto do Expedite na Capacidade da Squad (%)',
                        formulaExpression: '(ExpeditesMes × 2 ÷ CapacidadeTotalMes) × 100%',
                        unit: '% consumido',
                        explanation: 'Mostra qual fração da capacidade mensal do time é drenada por urgências Expedite (cada Expedite consome peso 2× por interrupção e troca de contexto do restante do quadro).',
                        applicationContext: 'Use na Service Delivery Review para negociar o limite de 1 Expedite ativo e investir em prevenção.',
                        variables: [
                            { id: 'ExpeditesMes', name: 'Itens Expedite no mês (peso 2×)', defaultValue: 4, min: 0, max: 15, step: 1 },
                            { id: 'CapacidadeTotalMes', name: 'Capacidade Mensal Normal (itens)', defaultValue: 20, min: 5, max: 40, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'ExpeditesMes', min: 0, max: 10, step: 1 },
                        evalFn: (v) => v.CapacidadeTotalMes > 0 ? Math.min(100, ((v.ExpeditesMes * 2) / v.CapacidadeTotalMes) * 100) : 0,
                        liveEquationFn: (v, r) => `(${v.ExpeditesMes} × 2 ÷ ${v.CapacidadeTotalMes}) × 100% = ${Math.round(r)}% da capacidade real`,
                        noteFn: (v, r) => r <= 20
                            ? `✅ Urgências sob controle (${r.toFixed(0)}% da capacidade efetiva). Fluxo Standard protegido.`
                            : `🚨 Alerta! Urgências estão drenando ${r.toFixed(0)}% da capacidade real e atrasando todos os compromissos Standard!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Classes de Serviço, Cadências Kanban & Previsibilidade (SLE / P85)',
                    feynmanExplanation: {
                        child: 'No pronto-socorro tem pulseira vermelha (emergência), amarela (urgente), verde (normal) e vacina (prevenção). Se todo mundo ganhar pulseira vermelha, quem está mal de verdade não é atendido!',
                        teen: 'No Kanban você não trata tudo igual: emergência real fura fila (máx. 1), data fixa entra na hora certa, normal segue a fila e manutenção preventiva tem espaço garantido pra nada quebrar depois.',
                        college: 'Classes de Serviço (Expedite, Fixed Date, Standard e Intangible) traduzem perfis distintos de Custo do Atraso em políticas explícitas de fluxo, enquanto o SLE (Percentil 85% do Cycle Time histórico) sustenta previsibilidade probabilística.',
                        expert: 'A combinação de alocação explícita de capacidade por Classe de Serviço, governança via cadências (Replenishment, SDR, Operations Review) e monitoramento de Aging WIP contra o SLE (P85) elimina a cauda longa das distribuições assimétricas de Lead Time.'
                    },
                    mentalModels: [
                        {
                            title: 'Triagem de Manchester no Pronto-Socorro',
                            analogy: 'O hospital não atende por ordem de chegada nem por quem grita mais alto — atende pelo risco real de esperar.',
                            mapping: [
                                { source: 'Pulseira Vermelha (Infarto)', target: 'Expedite (Limite = 1)', explanation: 'Custo do atraso imediato e altíssimo — para o fluxo para resolver.' },
                                { source: 'Cirurgia Agendada', target: 'Data Fixa (Fixed Date)', explanation: 'Custo dispara após uma data específica (ex.: lei, Black Friday).' },
                                { source: 'Consulta Regular', target: 'Standard', explanation: 'Fluxo padrão FIFO controlado pelo SLE (P85).' },
                                { source: 'Vacina / Check-up', target: 'Intangível (Dívida Técnica)', explanation: 'Parece poder esperar hoje, mas evita catástrofes amanhã.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Nem todo atraso custa igual', explanation: 'Um bug no checkout custa milhares por hora; uma tela interna pode esperar 5 dias.', whyItMatters: 'Políticas de Classe de Serviço otimizam valor econômico, não apenas ordem de chegada.' },
                        { principle: 'Médias escondem a cauda longa', explanation: 'Lead Times de software são assimétricos: a média costuma acertar só ~50% das vezes.', whyItMatters: 'Percentil 85% (SLE) cria confiança real com stakeholders.' },
                        { principle: 'Prevenção evita incêndios', explanation: 'Reservar 15–20% para Intangíveis reduz drasticamente futuros Expedites.', whyItMatters: 'Sustentabilidade (Agenda 1 do Kanban) mantém o ritmo alto no longo prazo.' }
                    ],
                    problemContext: {
                        theProblem: 'Qualquer diretor que gritava mais alto furava a fila, atrasando todo o roadmap e quebrando prazos prometidos.',
                        theOldWay: 'Tratar tudo como "Urgente P0" e chutar datas otimistas baseadas em médias ou achismo.',
                        theSolution: 'Instalar as 4 Classes de Serviço com política explícita (Expedite ≤ 1) e calibrar expectativas pelo SLE (P85).',
                        paradigmShift: 'De "quem grita mais alto fura fila + datas no chute" para "regras econômicas explícitas + previsibilidade estatística".'
                    },
                    mechanics: [
                        {
                            phase: '1. Publicar Políticas das 4 Classes no Quadro',
                            description: 'Defina cores/raias e critérios objetivos de entrada para Expedite, Data Fixa, Standard e Intangível.',
                            technicalDetails: 'Trave a raia Expedite com Limite de WIP = 1 no quadro inteiro.',
                            codeOrConfigExample: '🔴 Expedite (WIP=1) | 🟠 Data Fixa (puxa no prazo certo) | 🔵 Standard (FIFO · SLE 10d) | 🟣 Intangível (20% cap.)'
                        },
                        {
                            phase: '2. Calcular SLE (P85) e Revisar nas Cadências',
                            description: 'Ordene os últimos 20–30 Cycle Times do menor para o maior e pegue o valor na posição 85%.',
                            technicalDetails: 'Use o SLE na Daily (Aging WIP > 70% do SLE = alerta!) e na Service Delivery Review quinzenal.'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Time de Plataforma afogado em 9 urgências simultâneas sem conseguir entregar o roadmap',
                            inputs: [
                                { name: 'Expedites Simultâneos', value: '9 cards "urgentes"' },
                                { name: 'Cumprimento SLE', value: '38% no prazo' },
                                { name: 'Alocação Intangível', value: '0% (zero manutenção)' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Travar Raia Expedite = 1', action: 'Regra explícita: para entrar novo Expedite, um diretor precisa trocar o atual.', result: 'Falsas urgências caíram 75%' },
                                { step: '2. Reservar 20% Intangível', action: 'Alocaram 1 de cada 5 slots do fluxo para pagar causas-raiz dos incidentes.', result: 'Incidentes caíram pela metade' },
                                { step: '3. Publicar SLE de 9 dias', action: 'Passaram a negociar prazos com base no P85 histórico em vez de média.', result: 'Cumprimento subiu p/ 87%' }
                            ],
                            finalOutput: 'Previsibilidade saltou de 38% → 87% e urgências caíram de 9 para 1–2 reais por mês!',
                            businessImpact: 'Fim da guerra política por prioridade e confiança restaurada com a diretoria.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Data Fixa deve furar fila imediatamente assim que chega no backlog.', reality: 'Data Fixa só precisa ser iniciada na janela certa (Data Alvo − SLE − margem), não no dia 1.', howToAvoid: 'Calcule a data ideal de puxada usando o SLE (P85) para não atrasar itens Standard à toa.' }
                    ],
                    expertNuances: [
                        { nuance: 'Cadências Desacopladas', scenario: 'Time acha que precisa fazer Replenishment, Delivery e Retrospectiva no mesmo dia como no Scrum.', expertApproach: 'No Kanban as cadências são independentes e ajustadas ao ritmo do negócio (ex.: Replenishment semanal, Deploy diário, SDR quinzenal).' }
                    ],
                    activeRecall: [
                        { question: 'Quais são as 4 Classes de Serviço clássicas do Kanban e qual o limite recomendado para Expedite?', hint: 'Pense no pronto-socorro.', answer: '**Expedite, Data Fixa, Standard e Intangível**. Para Expedite, o limite clássico é **no máximo 1 item ativo** no quadro inteiro.' },
                        { question: 'Por que o SLE usa o Percentil 85% em vez da média do Lead Time?', hint: 'Lembre da cauda longa em dados de software.', answer: 'Porque a média falha em quase 50% dos casos devido à cauda longa assimétrica; o **P85** garante que **85% das entregas** cabem dentro daquela expectativa.' }
                    ]
                }
            }
        ]
    };

    // =========================================================================
    // 2. SCRUMBAN (VISÃO KCP · PULL FLOW + CADÊNCIAS ENXUTAS)
    // =========================================================================
    window.ENSINA_TUDO_CATALOG['scrumban-view'] = {
        themeColor: '#8b5cf6',
        icon: '🔀',
        kicker: 'Trilha Estruturada · Híbrido Real (Visão KCP · Corey Ladas)',
        subject: 'Scrumban (Pull Flow + Cadências Enxutas)',
        overview: 'O Scrumban não é "Scrum sem regras": é a evolução intencional que preserva a cultura colaborativa e as cadências de alinhamento do Scrum, substituindo o planejamento em lotes fixos (Sprint Backlog congelado) por Fluxo Puxado, Limites de WIP e Replenishment sob demanda.',
        corePhilosophy: 'Quando a demanda é volátil demais para congelar 2 semanas de escopo, mantenha a colaboração e a melhoria contínua do time, mas mude o motor de execução para Pull Flow com Order Point, Commitment Point e limites explícitos de WIP.',
        pillarsTitle: 'Pilares do Scrumban de Alta Performance',
        pillarsBadge: 'Evolução Estruturada: Scrum → Scrumban → Kanban',
        pillars: [
            {
                badge: '🔀 DNA HÍBRIDO REAL',
                badgeBg: '#f5f3ff', badgeColor: '#6d28d9',
                items: [
                    { title: 'Do Scrum: Cultura & Cadências', desc: 'Daily curta, Review/Demo com stakeholders, Retrospectiva e time multifuncional.' },
                    { title: 'Do Kanban: Pull Flow & WIP', desc: 'Fluxo contínuo, limites de WIP por coluna, políticas explícitas e Classes de Serviço.' },
                    { title: 'Zero "Scrum Malfeito"', desc: 'Cada regra removida (ex.: estimativa em lote) é substituída por disciplina de fluxo.' }
                ]
            },
            {
                badge: '🚦 MECÂNICA PULL FLOW',
                badgeBg: '#ecfdf5', badgeColor: '#047857',
                items: [
                    { title: 'Order Point (Ponto de Pedido)', desc: 'Quando a fila Ready cai abaixo do mínimo (ex.: 3 cards), dispara o Replenishment!' },
                    { title: 'Commitment Point', desc: 'Linha clara separando o que ainda é opção do que o time assumiu entregar.' },
                    { title: 'Limites de WIP Explícitos', desc: 'Substituem o lote da Sprint como proteção contra sobrecarga e multitarefa.' }
                ]
            },
            {
                badge: '🔁 CADÊNCIAS & MÉTRICAS',
                badgeBg: '#eff6ff', badgeColor: '#1d4ed8',
                items: [
                    { title: 'Daily de Fluxo (Direita → Esquerda)', desc: 'Foco nos cards mais próximos de pronto, bloqueios e Aging WIP.' },
                    { title: 'Replenishment Sob Demanda', desc: 'Planejamento leve e frequente puxando só o que cabe na fila Ready.' },
                    { title: 'Métricas Contínuas', desc: 'Lead Time, Throughput, CFD e Aging substituem Burndown de Sprint.' }
                ]
            }
        ],
        modules: [
            {
                id: 'sb-mod-transicao',
                title: 'Quando Migrar para Scrumban (e Evitar o "Scrum Malfeito")',
                executiveSummary: 'O diagnóstico objetivo para saber se sua squad precisa de Scrum puro, Scrumban ou Kanban — e como fazer a transição em 30 dias sem perder disciplina, previsibilidade ou cadência de valor.',
                didacticExplanation: 'Muitos times dizem que fazem Scrumban quando na verdade apenas abandonaram a Sprint Planning e a Retrospectiva. Scrumban verdadeiro exige MAIS disciplina visual (Limites de WIP, Order Point, Políticas Explícitas e métricas de fluxo) — não menos!',
                coreUseCases: [
                    'Squads que misturam evolução de produto com alto volume de sustentação/bugs/chamados urgentes.',
                    'Times que sofrem com >30% de interrupções por Sprint quebrando o Sprint Goal toda semana.',
                    'Equipes maduras em Scrum que querem eliminar desperdício de planejamento em grandes lotes.'
                ],
                implementationBottlenecks: [
                    'Remover o timebox da Sprint sem instalar Limite de WIP no mesmo dia (gera caos total!).',
                    'Perder o ritmo de entregas/demos com stakeholders por não ter cadência de Review.',
                    'Achar que Scrumban dispensa clareza de prioridades (PO continua essencial!).'
                ],
                successMetrics: [
                    'Fim das Sprints "quebradas" e redução do estresse com replanejamento constante.',
                    'Estabilização do Lead Time (P85) mesmo com entrada de demandas emergenciais.',
                    'Economia de 40–60% do tempo gasto em cerimônias longas de planejamento em lote.'
                ],
                tradeOffs: [
                    { factor: 'Scrumban vs. Scrum Puro', advantage: 'Absorve mudanças rápidas de prioridade sem quebrar compromisso de 2 semanas.', disadvantage: 'Exige métricas de fluxo (Aging/SLE) para não perder senso de urgência.' },
                    { factor: 'Scrumban vs. Kanban Puro', advantage: 'Preserva rituais familiares de time (Demo, Retro, PO/SM), reduzindo choque de transição.', disadvantage: 'Pode manter hábitos legados de Scrum que não agregam valor ao fluxo contínuo.' }
                ],
                failureCases: [
                    { scenario: 'Time parou de fazer Planning e Sprint, mas não colocou Limite de WIP nem Order Point.', failureReason: 'Caiu no "Caosban" (falso Scrumban) — 35 itens abertos ao mesmo tempo e zero previsibilidade.', prevention: 'Regra inegociável: só desligue o timebox da Sprint depois de ligar Limites de WIP e Daily de Fluxo.' }
                ],
                readinessChecklist: [
                    { check: 'Mais de 25–30% das demandas da Sprint mudam ou surgem no meio do ciclo?', rationale: 'Sinal clássico de que lotes congelados de 2 semanas estão gerando atrito constante.' },
                    { check: 'Já definimos Limites de WIP e o Order Point da coluna Ready?', rationale: 'São os freios de segurança que substituem o container da Sprint.' },
                    { check: 'Mantivemos cadência quinzenal de Demo e Retrospectiva orientada a fluxo?', rationale: 'Sem Demo e Retro o time perde alinhamento com negócio e melhoria contínua.' }
                ],
                antipatterns: [
                    'Usar "fazemos Scrumban" como desculpa para não ter métricas nem retrospectivas.',
                    'Continuar estimando Story Points de tudo quando os itens já têm tamanho parecido e fluem contínuo.',
                    'Deixar o backlog Ready infinito sem Order Point.'
                ],
                expertInsights: [
                    'Se o seu time tem menos de 15% de interrupções e um objetivo claro de produto a cada 2 semanas, Scrum puro costuma ser superior!',
                    'No Scrumban, o senso de urgência vem do **Aging WIP** (card envelhecendo), não do último dia da Sprint.'
                ],
                metricFormulas: [
                    {
                        name: 'Termômetro de Volatilidade — Scrum vs. Scrumban',
                        formulaExpression: '(DemandasNaoPlanejadas / TotalDemandasCiclo) * 100',
                        unit: '% volatilidade',
                        explanation: 'Mede a porcentagem de demandas que entram de surpresa durante o ciclo. Acima de 30%, o lote fixo do Scrum sofre ruptura constante e o Scrumban brilha!',
                        applicationContext: 'Use na Retrospectiva para decidir com dados objetivos se o time deve ficar no Scrum ou evoluir para Scrumban.',
                        variables: [
                            { id: 'DemandasNaoPlanejadas', name: 'Itens urgentes / fora do plano no ciclo', defaultValue: 6, min: 0, max: 20, step: 1 },
                            { id: 'TotalDemandasCiclo', name: 'Total de itens trabalhados no ciclo', defaultValue: 15, min: 5, max: 30, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'DemandasNaoPlanejadas', min: 0, max: 15, step: 1 },
                        evalFn: (v) => v.TotalDemandasCiclo > 0 ? Math.min(100, (v.DemandasNaoPlanejadas / v.TotalDemandasCiclo) * 100) : 0,
                        noteFn: (v, r) => r < 20
                            ? `🔵 Baixa volatilidade (${r.toFixed(0)}%): Scrum puro com Sprint Goal protegido funciona super bem aqui!`
                            : r <= 35
                                ? `🔀 Zona Híbrida (${r.toFixed(0)}%): Scrumban com Limite de WIP e buffer de capacidade é forte candidato.`
                                : `🩵 Alta volatilidade (${r.toFixed(0)}%): Fluxo puxado contínuo (Scrumban / Kanban) elimina replanejamento desperdiçado!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Quando Migrar para Scrumban (e Evitar o "Scrum Malfeito")',
                    feynmanExplanation: {
                        child: 'Scrum é um trem com horário fixo para sair da estação; Scrumban é um metrô contínuo onde o próximo vagão sai assim que o da frente libera espaço!',
                        teen: 'Se toda semana entra bug urgente e quebra o plano da sua Sprint, insistir em fingir que o plano não mudou é perda de tempo. O Scrumban troca o plano travado de 15 dias por uma fila enxuta com limite de tarefas abertas.',
                        college: 'Criado por Corey Ladas, o Scrumban aplica princípios Pull do Kanban (Limites de WIP, Order Point, fluxo contínuo) sobre a estrutura colaborativa do Scrum, sendo ideal para contextos com alta volatilidade de demanda ou manutenção + produto.',
                        expert: 'O Scrumban desacopla a cadência de planejamento (reabastecimento sob demanda via Order Point) das cadências de entrega e melhoria, substituindo a restrição temporal (Sprint timebox) pela restrição de fluxo (WIP limits + SLE).'
                    },
                    mentalModels: [
                        {
                            title: 'Supermercado Reposto por Estoque Mínimo vs. Compra Mensal',
                            analogy: 'Em vez de comprar 2 carrinhos gigantes uma vez por mês (e metade estragar), você repõe a prateleira toda vez que sobram só 3 unidades.',
                            mapping: [
                                { source: 'Prateleira com máx. 5 itens', target: 'Coluna Ready com WIP = 5', explanation: 'Evita refinar 50 histórias que vão mudar antes de serem codadas.' },
                                { source: 'Aviso "restam só 2 unidades"', target: 'Order Point (Gatilho de Replenishment)', explanation: 'Dispara uma reunião rápida de 30 min só quando precisa reabastecer.' },
                                { source: 'Repor apenas o que vendeu', target: 'Sistema Puxado (Pull Flow)', explanation: 'A capacidade real do time dita o ritmo de entrada.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Planejar em lote grande em ambiente volátil gera estoque morto', explanation: 'Quanto maior o tempo entre planejar e codar, maior a chance de o requisito mudar.', whyItMatters: 'Replenishment Just-in-Time corta desperdício de refinamento.' },
                        { principle: 'Remover regras sem colocar limites de fluxo vira caos', explanation: 'A Sprint era a "cerca" do time; se você tira a cerca, precisa colocar Limites de WIP.', whyItMatters: 'É o que separa Scrumban real de "Scrum preguiçoso".' },
                        { principle: 'Cadências de inspeção continuam vitais', explanation: 'Mesmo sem Sprints rígidas, o time precisa de Demo e Retrospectiva periódicas.', whyItMatters: 'Garante aprendizado contínuo com usuários e melhoria do sistema.' }
                    ],
                    problemContext: {
                        theProblem: 'Times de sustentação/produto viviam frustrados: passavam 4 horas na Sprint Planning e na terça-feira já tinham 5 bugs críticos destruindo o plano.',
                        theOldWay: 'Forçar Sprints rígidas ignorando urgências ou simplesmente abandonar tudo e trabalhar sem método ("cada um pega o que grita mais").',
                        theSolution: 'Migrar para Scrumban: manter Daily, Demo e Retro, mas trocar o lote da Sprint por Limites de WIP, Order Point e Classes de Serviço.',
                        paradigmShift: 'De "prometer um pacote fechado a cada 2 semanas" para "sustentar um fluxo contínuo, previsível e adaptável sob demanda".'
                    },
                    mechanics: [
                        {
                            phase: '1. Instalar Limites de WIP e Daily de Fluxo (Semanas 1–2)',
                            description: 'Mantenha o time atual, instale Limites de WIP nas colunas e conduza a Daily da direita para a esquerda.',
                            technicalDetails: 'Não mude tudo no dia 1: valide primeiro o respeito aos limites de WIP.',
                            codeOrConfigExample: 'Board Scrumban: [Backlog] → [Ready (WIP 4 · Order=2)] ┃ [Dev (WIP 4)] → [Review/QA (WIP 2)] → [Done]'
                        },
                        {
                            phase: '2. Trocar Sprint Planning por Replenishment via Order Point (Semanas 3–4)',
                            description: 'Quando a coluna Ready cair para o número do Order Point (ex.: 2), o PO e o time fazem um Replenishment de 30–45 min.',
                            technicalDetails: 'Mantenha Demo e Retrospectiva em ritmo fixo (ex.: a cada 2 semanas) para não perder feedback.'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Squad de Core Banking (50% features + 50% incidentes regulatórios) quebrando 80% das Sprints',
                            inputs: [
                                { name: 'Volatilidade', value: '45% fora do plano' },
                                { name: 'Tempo em Planning', value: '4h a cada 2 semanas' },
                                { name: 'Sprints Concluídas', value: '2 de 10 no último semestre' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Ativar WIP + Raia Expedite', action: 'Colocaram WIP = 5 no Downstream e raia Expedite = 1 para incidentes críticos.', result: 'Multitarefa caiu pela metade' },
                                { step: '2. Ligar Order Point = 3', action: 'Trocaram Planning de 4h por Replenishment de 30 min quando Ready ≤ 3.', result: 'Economia de 70% em reuniões' },
                                { step: '3. Manter Demo & Retro Quinzenal', action: 'Apresentam tudo que saiu em produção nos últimos 14 dias + Aging WIP na Retro.', result: 'Lead Time caiu de 19 → 7 dias' }
                            ],
                            finalOutput: 'Fim das Sprints quebradas + Lead Time reduzido em 63% + economia de 3h quinzenais!',
                            businessImpact: 'Time menos estressado, incidentes resolvidos sem paralisar features e entregas quinzenais consistentes.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Scrumban significa trabalhar sem PO, sem prioridades e sem prazos.', reality: 'O PO continua ordenando o que gera mais valor antes do Commitment Point e o SLE (P85) garante previsibilidade.', howToAvoid: 'Mantenha políticas claras de Replenishment e acompanhe Throughput + P85 na Demo quinzenal.' }
                    ],
                    expertNuances: [
                        { nuance: 'Scrumban + OKRs sem Sprint Goal', scenario: 'Sem Sprint Goal quinzenal, o time começa a fechar tickets soltos sem direção estratégica.', expertApproach: 'Conecte o Replenishment diretamente aos Key Results do trimestre: cada item puxado na fila Ready precisa declarar qual KR movimenta.' }
                    ],
                    activeRecall: [
                        { question: 'O que é o Order Point no Scrumban e o que ele dispara?', hint: 'Lembre da prateleira do supermercado.', answer: 'É o **nível mínimo de itens na coluna Ready** (ex.: 2 ou 3 cards). Quando a fila cai para esse número, ele dispara automaticamente uma sessão rápida de **Replenishment**.' },
                        { question: 'Qual o erro fatal ao migrar de Scrum para Scrumban?', hint: 'Pense em "tirar a cerca" sem colocar outra proteção.', answer: 'Remover o timebox da Sprint **sem instalar Limites de WIP e métricas de fluxo** — o que transforma o time em "Caosban" sem foco nem previsibilidade.' }
                    ]
                }
            },
            {
                id: 'sb-mod-replenishment',
                title: 'Replenishment Sob Demanda, Order Point & Commitment Point',
                executiveSummary: 'A engrenagem de abastecimento contínuo do Scrumban: como calibrar o tamanho ideal da fila Ready, evitar estoque envelhecido de refinamento e negociar compromissos limpos.',
                didacticExplanation: 'Em vez de gastar meio dia planejando 20 tarefas que podem mudar amanhã, o Scrumban mantém uma pequena fila Ready abastecida Just-in-Time pelo Order Point, garantindo que o time sempre tenha o item mais valioso pronto para puxar sem desperdício.',
                coreUseCases: [
                    'Eliminar reuniões de Planning de 4–6 horas que exaurem o time.',
                    'Evitar refinamento excessivo de histórias que ficam mofando 2 meses no backlog.',
                    'Dar previsibilidade para stakeholders sobre quando novas demandas entram no fluxo.'
                ],
                implementationBottlenecks: [
                    'Order Point alto demais (gera estoque parado) ou baixo demais (time fica sem nada pronto).',
                    'PO chegar ao Replenishment sem clareza de critério de aceite ou prioridade.',
                    'Permitir que stakeholders enfiem cards direto em "Em Progresso" pulando o Commitment Point.'
                ],
                successMetrics: [
                    'Zero ociosidade por falta de cards prontos na coluna Ready.',
                    'Tempo médio de um card esperando em Ready menor que 5 dias.',
                    'Sessões de Replenishment durando 20–40 minutos com alta clareza.'
                ],
                tradeOffs: [
                    { factor: 'Replenishment por Gatilho (Order Point)', advantage: 'Zero reunião desnecessária; só acontece quando há vaga real.', disadvantage: 'Exige agenda flexível do PO e do time.' },
                    { factor: 'Replenishment Semanal Fixo (Cadência)', advantage: 'Mais fácil de sincronizar com stakeholders externos ocupados.', disadvantage: 'Pode ocorrer quando a fila ainda está cheia se o fluxo travar.' }
                ],
                failureCases: [
                    { scenario: 'Coluna Ready tinha 28 cards "prontos" há 3 meses e metade ficou obsoleta.', failureReason: 'Falta de Limite de WIP na coluna Ready.', prevention: 'Coluna Ready também tem Limite de WIP (ex.: máx. 5 cards) e Order Point (ex.: 2).' }
                ],
                readinessChecklist: [
                    { check: 'A coluna Ready tem Limite de WIP máximo E número de Order Point visíveis?', rationale: 'Controla o estoque mínimo e máximo de trabalho pronto.' },
                    { check: 'Existe política explícita de saída da coluna Ready (critérios mínimos de prontidão)?', rationale: 'Evita puxar cards mal definidos que vão travar em desenvolvimento.' }
                ],
                antipatterns: [
                    'Refinar 3 meses de backlog de uma vez ("mini-cascata").',
                    'Furar o Commitment Point mandando pedido direto no privado do dev.'
                ],
                expertInsights: [
                    'Fórmula prática do Order Point: `Throughput por dia × Dias para refinar + 1 card de segurança`. Simples e infalível!'
                ],
                metricFormulas: [
                    {
                        name: 'Cálculo do Order Point (Gatilho de Replenishment)',
                        formulaExpression: 'ThroughputDia * DiasRefino + Buffer',
                        unit: 'cards em Ready',
                        explanation: 'Define o número exato de cards na coluna Ready que deve disparar uma nova sessão de Replenishment para o time nunca ficar sem trabalho pronto nem acumular estoque velho.',
                        applicationContext: 'Configure o alerta visual no seu board Scrumban com o valor calculado aqui.',
                        variables: [
                            { id: 'ThroughputDia', name: 'Throughput Médio (cards/dia útil)', defaultValue: 1, min: 0.5, max: 4, step: 0.5 },
                            { id: 'DiasRefino', name: 'Tempo p/ agendar & refinar (dias)', defaultValue: 2, min: 1, max: 5, step: 1 },
                            { id: 'Buffer', name: 'Margem de Segurança (cards)', defaultValue: 1, min: 0, max: 3, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'DiasRefino', min: 1, max: 5, step: 1 },
                        evalFn: (v) => Math.ceil(v.ThroughputDia * v.DiasRefino + v.Buffer),
                        noteFn: (v, r) => `🔔 Gatilho configurado: quando Ready cair para ${r} card(s), dispare o Replenishment! (Limite máximo sugerido de Ready = ${r + 2}).`
                    }
                ],
                mastery: {
                    moduleTitle: 'Replenishment Sob Demanda, Order Point & Commitment Point',
                    feynmanExplanation: {
                        child: 'É igual à gasolina do carro: quando acende a luz da reserva (Order Point), você passa no posto e abastece o tanque — não espera acabar no meio da estrada nem carrega 5 galões extras no porta-malas!',
                        teen: 'Order Point é o aviso de "restam 2 cards prontos na fila de entrada": na hora que baixa pra 2, o time faz uma reunião rápida de 30 minutos e puxa os próximos 3 cards mais importantes.',
                        college: 'O mecanismo de Replenishment via Order Point implementa abastecimento Just-in-Time no Commitment Point, minimizando inventário de requisitos perecíveis (Muda) enquanto protege a continuidade do fluxo Downstream.',
                        expert: 'Calibrar Order Point em função da taxa de consumo (λ) e do lead time de refinamento Upstream equilibra risco de starvation (inanição do fluxo) contra custo de carregamento de opções já refinadas.'
                    },
                    mentalModels: [
                        {
                            title: 'Luz da Reserva de Combustível',
                            analogy: 'A luz acende na hora exata em que ainda há combustível suficiente para chegar ao próximo posto com tranquilidade.',
                            mapping: [
                                { source: 'Luz da reserva acesa', target: 'Order Point atingido', explanation: 'Gatilho objetivo que elimina discussões de "quando planejar?".' },
                                { source: 'Abastecer até completar o tanque', target: 'Replenishment até o WIP da fila Ready', explanation: 'Reabastece apenas as vagas abertas — sem excesso.' },
                                { source: 'Combustível indo para o motor', target: 'Cruzar o Commitment Point', explanation: 'A partir daqui o relógio do Lead Time começou a contar.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Requisitos envelhecem como pão fresco', explanation: 'Histórias refinadas 2 meses antes perdem contexto técnico e de negócio.', whyItMatters: 'Fila Ready pequena garante contexto fresco na hora de desenvolver.' },
                        { principle: 'Compromisso claro gera foco', explanation: 'Separar o que é "ideia" do que é "compromisso" reduz ruído político.', whyItMatters: 'Stakeholders sabem exatamente o que está na fila comprometida.' },
                        { principle: 'Reuniões curtas e frequentes vencem maratonas', explanation: '30 min focado em 3 cards tem 5× mais qualidade cognitiva do que 4h em 20 cards.', whyItMatters: 'Menos fadiga decisória e critérios de aceite muito mais claros.' }
                    ],
                    problemContext: {
                        theProblem: 'Times gastavam horas refinando dezenas de itens que mudavam de prioridade antes mesmo de entrar em desenvolvimento.',
                        theOldWay: 'Sprint Plannings exaustivas de 4–6 horas no início de cada quinzena.',
                        theSolution: 'Limitar a coluna Ready e reabastecer apenas quando atingir o Order Point (Replenishment Just-in-Time).',
                        paradigmShift: 'De "estocar trabalho planejado em grandes lotes" para "reabastecer continuamente na medida exata da vazão".'
                    },
                    mechanics: [
                        {
                            phase: '1. Definir Limite e Order Point da Coluna Ready',
                            description: 'Estabeleça o teto da fila Ready (ex.: WIP = 5) e o gatilho de reabastecimento (ex.: Order Point = 2).',
                            technicalDetails: 'Escreva ambos os números no topo da coluna para todo o time enxergar.',
                            codeOrConfigExample: 'Coluna Ready: [WIP Máx: 5 | 🔔 Order Point: ≤ 2 → Disparar Replenishment (30 min)]'
                        },
                        {
                            phase: '2. Rodar o Replenishment focado em Valor e Claras Políticas',
                            description: 'PO traz os 3–4 itens mais valiosos, o time tira dúvidas rápidas, valida tamanho e move para Ready.',
                            technicalDetails: 'Se um item for grande demais (> SLE), fatie ali mesmo antes de cruzar o Commitment Point.'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Squad com 35 cards "prontos" mofando na fila e reuniões de 3h toda semana',
                            inputs: [
                                { name: 'Fila Ready Atual', value: '35 cards acumulados' },
                                { name: 'Throughput', value: '5 cards / semana' },
                                { name: 'Retrabalho de Refino', value: '40% re-refinados' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Limpar e Travar Ready = 5', action: 'Moveram 30 cards de volta ao Backlog de Opções e travaram WIP Ready = 5.', result: 'Foco instantâneo no Top 5' },
                                { step: '2. Ativar Order Point = 2', action: 'Combinaram Replenishment de 30 min sempre que Ready cair para 2.', result: 'Refino Just-in-Time' },
                                { step: '3. Medir Retrabalho', action: 'Acompanharam por 4 semanas quantos cards precisaram ser re-refinados.', result: 'Retrabalho caiu de 40% → 5%' }
                            ],
                            finalOutput: 'Reuniões reduzidas de 3h para 30 min e 87% menos retrabalho de refinamento!',
                            businessImpact: 'PO foca no que importa agora e devs pegam contexto quente no mesmo dia.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Quanto maior a fila Ready, mais seguro o time fica.', reality: 'Fila Ready gigante gera contexto frio, requisitos desatualizados e falsa sensação de prontidão.', howToAvoid: 'Mantenha Ready para no máximo 1 semana de consumo (ex.: 4–6 cards).' }
                    ],
                    expertNuances: [
                        { nuance: 'Fatiamento no Commitment Point (Right-Sizing)', scenario: 'Time abandonou Story Points, mas começaram a entrar épicos gigantes que levam 45 dias.', expertApproach: 'Use a pergunta de Right-Sizing no Replenishment: "Este item cabe dentro do nosso SLE (ex.: ≤ 8 dias)?" Se não couber, fatie antes de puxar!' }
                    ],
                    activeRecall: [
                        { question: 'Por que a coluna Ready também precisa de Limite de WIP no Scrumban?', hint: 'Pense em "requisitos como pão fresco".', answer: 'Para evitar **estoque envelhecido de requisitos** que ficam obsoletos antes de entrar em desenvolvimento, garantindo contexto fresco Just-in-Time.' },
                        { question: 'Como garantir que itens não fiquem gigantes no Scrumban mesmo sem usar Story Points?', hint: 'Pense em Right-Sizing + SLE.', answer: 'Aplicando **Right-Sizing** no Replenishment: checar se cada item cabe no **SLE (P85)** do time; se for maior, fatiar antes de cruzar o Commitment Point.' }
                    ]
                }
            },
            {
                id: 'sb-mod-daily-bloqueios',
                title: 'Daily de Fluxo, Bloqueios, Expedite & Retro Guiada por Dados',
                executiveSummary: 'Como conduzir uma Daily de 10–15 minutos que realmente destrava entregas (lendo o quadro da direita para a esquerda), gerenciar bloqueios visíveis e usar dados reais na Retrospectiva.',
                didacticExplanation: 'Se a sua Daily virou uma fila de 8 pessoas recitando "ontem fiz X, hoje vou fazer Y", você está desperdiçando o melhor momento do dia. No Scrumban, a Daily analisa os cards (não as pessoas), ataca bloqueios e Aging WIP primeiro e fecha trabalho antes de abrir novo.',
                coreUseCases: [
                    'Revitalizar Dailies chatas e burocráticas que ninguém presta atenção.',
                    'Reduzir tempo de itens bloqueados esperando dependências externas.',
                    'Transformar Retrospectivas em sessões de engenharia de fluxo baseadas em evidência.'
                ],
                implementationBottlenecks: [
                    'Continuar fazendo rodada pessoa-por-pessoa sem olhar o board compartilhado.',
                    'Deixar cards bloqueados mudarem para "em espera" sem dono nem plano de destrave.',
                    'Retrospectivas focadas só em desabafos sem inspecionar Aging, Bloqueios e Throughput.'
                ],
                successMetrics: [
                    'Dailies concluídas em 10–12 minutos com decisões claras de Swarming.',
                    'Redução de 50%+ no tempo médio de bloqueio (Blocked Time).',
                    'Ações de Retrospectiva com impacto visível no Lead Time no mês seguinte.'
                ],
                tradeOffs: [
                    { factor: 'Walk the Board (Direita → Esquerda)', advantage: 'Foca no fluxo, revela bloqueios e evita relatório individual de status.', disadvantage: 'Exige que o quadro esteja minimamente atualizado antes da Daily.' }
                ],
                failureCases: [
                    { scenario: 'Cards ficavam 11 dias com bandeira vermelha de bloqueio sem ninguém escalar.', failureReason: 'Falta de política explícita de escalonamento de bloqueios (ex.: >24h sobe pro SM/gestão).', prevention: 'Registrar data/causa do bloqueio e definir gatilho automático de ação em 24h.' }
                ],
                readinessChecklist: [
                    { check: 'Compartilhamos o board na tela e lemos da direita para a esquerda na Daily?', rationale: 'Prioriza fechar entregas quase prontas antes de iniciar novas.' },
                    { check: 'Todo bloqueio recebe tag vermelha + causa + dono do destrave?', rationale: 'Gera dados reais de "Clustering de Bloqueios" para a Retrospectiva.' }
                ],
                antipatterns: [
                    'Esconder card bloqueado jogando de volta para o Backlog.',
                    'Resolver problemas técnicos de 40 minutos dentro da Daily.'
                ],
                expertInsights: [
                    'Faça **Blocker Clustering** na Retrospectiva: agrupe os 10 bloqueios do mês por causa raiz e ataque o Top 1 — é o Kaizen de maior ROI que existe!'
                ],
                metricFormulas: [
                    {
                        name: 'Tempo Perdido por Bloqueios no Mês (Blocked Time %)',
                        formulaExpression: '(DiasBloqueado / (DiasAtivos + DiasBloqueado)) * 100',
                        unit: '% travado',
                        explanation: 'Quantifica quanto do prazo dos cards está sendo devorado por bloqueios externos ou dependências não resolvidas.',
                        applicationContext: 'Leve esse número para a Retrospectiva e para negociações com áreas dependentes (Infra, Dados, Segurança).',
                        variables: [
                            { id: 'DiasBloqueado', name: 'Soma de dias bloqueados (média/card)', defaultValue: 4, min: 0, max: 15, step: 1 },
                            { id: 'DiasAtivos', name: 'Dias de trabalho efetivo (média/card)', defaultValue: 5, min: 1, max: 15, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'DiasBloqueado', min: 0, max: 12, step: 1 },
                        evalFn: (v) => (v.DiasAtivos + v.DiasBloqueado) > 0 ? (v.DiasBloqueado / (v.DiasAtivos + v.DiasBloqueado)) * 100 : 0,
                        noteFn: (v, r) => r <= 15
                            ? `✅ Bloqueios sob controle (${r.toFixed(0)}% do prazo). Continue monitorando na Daily!`
                            : `🛑 Alerta! ${r.toFixed(0)}% do prazo está travado em bloqueios — faça Blocker Clustering na próxima Retro!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Daily de Fluxo, Bloqueios, Expedite & Retro Guiada por Dados',
                    feynmanExplanation: {
                        child: 'Em vez de cada jogador contar o que fez ontem no vestiário, o time olha para a bola no campo e pergunta: "Qual gol está a 1 passo de entrar hoje e quem está travado precisando de passe?"',
                        teen: 'Na Daily de Fluxo você olha o quadro da direita pra esquerda (do quase pronto pro começo) e pergunta: o que tá envelhecendo, o que tá travado e quem ajuda quem pra fechar hoje!',
                        college: 'A prática Walk the Board acoplada ao gerenciamento de bloqueios (Blocker Clustering) e monitoramento de Aging WIP desloca o foco da supervisão individual para a otimização do sistema de fluxo.',
                        expert: 'Combinar inspeção diária orientada à direita com análise mensal de causa-raiz dos bloqueios (Blocker Clustering) e métricas de Flow Efficiency cria um motor científico de melhoria contínua (Prática 6 do Kanban).'
                    },
                    mentalModels: [
                        {
                            title: 'Torre de Controle de Aeroporto',
                            analogy: 'A torre prioriza pousar os aviões que já estão circulando no ar (direita do board) antes de autorizar novas decolagens (esquerda do board).',
                            mapping: [
                                { source: 'Aviões prontos para pousar', target: 'Cards em Review / QA / Deploy', explanation: 'Foco nº 1 da Daily: fechar e liberar pista.' },
                                { source: 'Pista interditada', target: 'Card Bloqueado (Tag Vermelha)', explanation: 'Mobiliza ajuda imediata para liberar o fluxo.' },
                                { source: 'Avião esperando na cabeceira', target: 'Cards em Ready', explanation: 'Só decolam quando o espaço aéreo (WIP) libera vaga.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Gerencie o trabalho, não as pessoas', explanation: 'Falar dos cards remove clima de cobrança pessoal e ativa inteligência coletiva.', whyItMatters: 'Aumenta segurança psicológica e velocidade de resolução.' },
                        { principle: 'Todo bloqueio recorrente é sintoma sistêmico', explanation: 'Se 6 cards travaram esperando acesso ao banco, o problema não é azar — é processo.', whyItMatters: 'Atacar a causa-raiz economiza dezenas de dias futuros.' },
                        { principle: 'Aging WIP é o alarme de fumaça do fluxo', explanation: 'Detectar um card parado no Dia 4 evita que ele vire um atraso de 25 dias.', whyItMatters: 'Ação preventiva sempre custa menos que gestão de crise.' }
                    ],
                    problemContext: {
                        theProblem: 'Dailies demoravam 30 minutos com pessoas desengajadas repetindo relatórios individuais enquanto cards ficavam 12 dias parados em Review.',
                        theOldWay: 'Fazer rodada de 3 perguntas por pessoa sem olhar o quadro nem medir idade dos cards.',
                        theSolution: 'Conduzir a Daily olhando o quadro da direita para a esquerda, destacando cards bloqueados e envelhecidos (Aging WIP).',
                        paradigmShift: 'De "prestação de contas individual" para "sincronização coletiva para escoar entregas".'
                    },
                    mechanics: [
                        {
                            phase: '1. Rodar a Daily da Direita para a Esquerda (10–15 min)',
                            description: 'Comece pela coluna mais próxima de Done, passando só por bloqueios, Aging WIP alto e cards que precisam de ajuda.',
                            technicalDetails: 'Estacionamento ("Parking Lot"): discussões técnicas longas ficam para logo após a Daily apenas com os envolvidos.',
                            codeOrConfigExample: 'Roteiro Daily: 1) Raia Expedite → 2) Cards Bloqueados/Aging → 3) QA/Review → 4) Dev → 5) Precisa de Swarming?'
                        },
                        {
                            phase: '2. Blocker Clustering na Retrospectiva Quinzenal',
                            description: 'Exporte todos os bloqueios dos últimos 14 dias, agrupe por causa e escolha 1 experimento sistêmico.',
                            technicalDetails: 'Meça o impacto na quinzena seguinte comparando o novo Blocked Time %.'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Daily de 35 minutos com 8 pessoas onde 4 PRs ficavam 6 dias sem revisão',
                            inputs: [
                                { name: 'Duração da Daily', value: '35 min (status individual)' },
                                { name: 'Tempo em Code Review', value: '6 dias médios' },
                                { name: 'Blocked Time', value: '38% do prazo' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Adotar Walk the Board', action: 'Passaram a abrir o quadro e começar pela coluna Code Review/QA todos os dias.', result: 'Daily caiu para 12 min' },
                                { step: '2. Alerta Aging > 2 dias', action: 'Qualquer PR com >2 dias ganha destaque e vira prioridade nº 1 de revisão pela manhã.', result: 'Review caiu de 6d → 1d' },
                                { step: '3. Blocker Clustering na Retro', action: 'Descobriram que 60% dos bloqueios eram massa de teste em QA e criaram script seed.', result: 'Blocked Time caiu p/ 11%' }
                            ],
                            finalOutput: 'Daily 3× mais rápida + Code Review de 6 dias para 1 dia + bloqueios reduzidos em 71%!',
                            businessImpact: 'Aceleração real do fluxo sem contratar ninguém e equipe muito mais engajada.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Na Daily todo mundo tem que falar mesmo que não haja impedimento nem decisão.', reality: 'O objetivo é coordenar o fluxo de trabalho, não preencher cota de fala.', howToAvoid: 'Foque nos cards que precisam de ação hoje: bloqueados, envelhecidos e prontos para revisão.' }
                    ],
                    expertNuances: [
                        { nuance: 'Taxa de Bloqueio vs. Fluxo Oculto', scenario: 'Time tem "0% de bloqueios" registrados no board, mas o Lead Time continua em 25 dias.', expertApproach: 'Sinal claro de que bloqueios estão sendo escondidos ou normalizados como "espera normal". Audite cards com maior Aging e incentive registrar qualquer parada > 4 horas.' }
                    ],
                    activeRecall: [
                        { question: 'Por que a Daily de Fluxo lê o quadro da direita para a esquerda?', hint: 'Lembre da torre de controle de aeroporto.', answer: 'Porque cards mais à direita estão mais perto de virar valor entregue (pousar) — fechá-los libera WIP e gera retorno antes de iniciar trabalho novo.' },
                        { question: 'O que é Blocker Clustering e quando usá-lo?', hint: 'Pense em agrupar causas-raiz na Retrospectiva.', answer: 'É agrupar todos os bloqueios do ciclo por **causa raiz comum** na Retrospectiva para atacar o maior gargalo sistêmico com um experimento focado.' }
                    ]
                }
            }
        ]
    };
})();
