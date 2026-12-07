// Dados Oficiais de Imersão "Ensina-Tudo Studio" — Lote 3B: Dinâmicas do Facilitador & Técnicas de Facilitação
(function () {
    window.ENSINA_TUDO_CATALOG = window.ENSINA_TUDO_CATALOG || {};

    // =========================================================================
    // 3. PLAYBOOK DO FACILITADOR — DINÂMICAS ÁGEIS (209 DINÂMICAS + CANVAS)
    // =========================================================================
    window.ENSINA_TUDO_CATALOG['facilitador-dinamicas-view'] = {
        themeColor: '#f97316',
        icon: '📖',
        kicker: 'Trilha Estruturada · Desenho & Condução de Workshops (209 Dinâmicas)',
        subject: 'Playbook do Facilitador (Dinâmicas & Workshops)',
        overview: 'Facilitar não é animar gincana nem apenas controlar relógio: é desenhar o arco cognitivo certo (Abertura → Divergência → Convergência → Ação) para transformar reuniões caóticas em decisões coletivas rápidas, memoráveis e com plano de execução real.',
        corePhilosophy: 'A melhor dinâmica não é a mais divertida ou famosa — é a que resolve exatamente a dor atual da sala, dá voz igual a introspectivos e extrovertidos e termina com donos e próximos passos concretos.',
        pillarsTitle: 'Pilares da Facilitação de Dinâmicas de Alto Impacto',
        pillarsBadge: '209 Dinâmicas · Arco de Workshop · 5 Etapas de Retro · Canvas Visual',
        pillars: [
            {
                badge: '🎭 ARCO DO WORKSHOP (DIAMANTE)',
                badgeBg: '#fff7ed', badgeColor: '#c2410c',
                items: [
                    { title: '1. Abertura & Check-in (10%)', desc: 'Quebrar gelo, alinhar objetivo/regras e ativar voz de todos nos primeiros 5 min.' },
                    { title: '2. Divergência (35%)', desc: 'Gerar múltiplas perspectivas em silêncio primeiro (evitando efeito manada).' },
                    { title: '3. Convergência & Ação (55%)', desc: 'Agrupar padrões, priorizar (Dot Voting) e fechar plano com dono e prazo.' }
                ]
            },
            {
                badge: '🔄 RETROSPECTIVAS (5 ETAPAS)',
                badgeBg: '#eff6ff', badgeColor: '#1d4ed8',
                items: [
                    { title: '1. Preparar Palco + 2. Coletar Dados', desc: 'Segurança psicológica (Diretiva Primária) + fatos reais antes de opiniões.' },
                    { title: '3. Gerar Insights (Causas-Raiz)', desc: 'Ir além dos sintomas (5 Porquês, Espinha de Peixe, Sailboat, Starfish).' },
                    { title: '4. Decidir o Que Fazer + 5. Fechar', desc: '1–2 experimentos SMART com dono + ROTI (Retorno sobre o Tempo Investido).' }
                ]
            },
            {
                badge: '🧩 CANVASES & JOGOS DE FLUXO',
                badgeBg: '#ecfdf5', badgeColor: '#047857',
                items: [
                    { title: 'Lean Inception & Produto (50)', desc: 'É/Não Faz, Personas, Sequenciador, Story Map e Canvas MVP prontos.' },
                    { title: 'Design Thinking & Ideação (50)', desc: 'Mapa de Empatia, Crazy 8s, Como Poderíamos (HMW) e Matriz Impacto×Esforço.' },
                    { title: 'Kanban & Jogos de Fluxo (59)', desc: 'Simulações vivenciais (WIP Game, Pizza, Penny Game) que convencem na prática.' }
                ]
            }
        ],
        modules: [
            {
                id: 'din-mod-arco',
                title: 'Arquitetura de Workshops: Abertura, Divergência, Convergência & Fechamento',
                executiveSummary: 'O segredo dos facilitadores de elite: como estruturar o Diamante da Participação (Sam Kaner), controlar a "Zona de Gemido" (Groan Zone) e garantir que todo workshop termine com decisões reais.',
                didacticExplanation: 'A maioria das reuniões falha porque tenta gerar ideias (divergir) e criticar/decidir (convergir) ao mesmo tempo — matando a criatividade nos primeiros 3 minutos! Separar os 4 momentos do Diamante de Participação multiplica a qualidade das decisões.',
                coreUseCases: [
                    'Desenhar workshops de alinhamento, planejamento trimestral, Discovery ou Kickoffs.',
                    'Evitar que reuniões terminem com "muito papo bom e nenhuma decisão fechada".',
                    'Conduzir grupos mistos (executivos + técnicos) mantendo tempo e energia sob controle.'
                ],
                implementationBottlenecks: [
                    'Criticar ideias durante a fase de divergência (trava imediatamente o grupo).',
                    'Estourar o tempo na coleta de ideias e correr nos últimos 3 minutos sem definir ações.',
                    'Facilitador tentar opinar sobre o conteúdo em vez de proteger o processo.'
                ],
                successMetrics: [
                    'ROTI (Return on Time Invested) médio ≥ 4,2 / 5 ao final dos workshops.',
                    '100% dos workshops fechando com decisões registradas, donos e prazos.'
                ],
                tradeOffs: [
                    { factor: 'Escrita Silenciosa Antes do Debate vs. Brainstorm Aberto', advantage: 'Escrita silenciosa (post-its individuais) gera 2× mais ideias e inclui 100% dos introspectivos.', disadvantage: 'Exige 5 minutos de silêncio inicial que podem parecer estranhos na primeira vez.' }
                ],
                failureCases: [
                    { scenario: 'Workshop de 2 horas passou 1h50 debatendo o problema e fechou sem nenhuma ação definida.', failureReason: 'Falta de timebox por etapa (não reservou os últimos 25–30% para convergência e plano de ação).', prevention: 'Usar a regra 10 / 35 / 40 / 15 e timer visível na tela!' }
                ],
                readinessChecklist: [
                    { check: 'O objetivo claro (saída esperada) do workshop foi comunicado no convite?', rationale: 'Sem entrega esperada clara, o grupo divaga.' },
                    { check: 'Reservamos tempo explícito e protegido para Convergência + Plano de Ação?', rationale: 'A decisão final é onde o ROI da reunião acontece.' }
                ],
                antipatterns: [
                    'Facilitador virar "dono do assunto" e induzir a resposta que ele prefere.',
                    'Pular o Check-in achando que é "perda de tempo" (pessoas silenciosas no minuto 1 ficam caladas a hora inteira!).'
                ],
                expertInsights: [
                    'Regra da Primeira Voz: se uma pessoa falar (mesmo 10 segundos no Check-in) nos primeiros 5 minutos, a chance dela contribuir o resto do workshop aumenta em **300%**!'
                ],
                metricFormulas: [
                    {
                        name: 'Alocador de Timebox de Workshop (Regra 10 · 35 · 40 · 15)',
                        formulaExpression: 'Convergência + Ações = 55% da Duração Total',
                        unit: 'min p/ Decisão/Ação',
                        explanation: 'Calcula o tempo mínimo que o facilitador precisa BLINDAR para Convergência (40%) e Fechamento/Ações (15%) — impedindo que a discussão infinita engula o plano de ação no final!',
                        applicationContext: 'Use ao montar a pauta cronometrada de qualquer workshop (60, 90, 120 ou 180 min) no Miro ou presencial.',
                        presets: [
                            { label: '⚡ Sessão Curta (60 min)', values: { DuracaoMin: 60 } },
                            { label: '🟢 Padrão Retro/Workshop (90 min)', values: { DuracaoMin: 90 } },
                            { label: '🔵 Alinhamento Profundo (120 min)', values: { DuracaoMin: 120 } },
                            { label: '🏛️ Meio Período (180 min)', values: { DuracaoMin: 180 } }
                        ],
                        variables: [
                            { id: 'DuracaoMin', name: 'Duração total do workshop (minutos)', defaultValue: 90, min: 30, max: 240, step: 15 }
                        ],
                        chartConfig: { varyingVariableId: 'DuracaoMin', min: 30, max: 180, step: 30 },
                        evalFn: (v) => v.DuracaoMin * 0.55,
                        liveEquationFn: (v, r) => `Abertura ${Math.round(v.DuracaoMin * 0.1)}m · Divergir ${Math.round(v.DuracaoMin * 0.35)}m · Convergir ${Math.round(v.DuracaoMin * 0.4)}m · Fechar ${Math.round(v.DuracaoMin * 0.15)}m`,
                        noteFn: (v, r) => `✅ Reserve ${Math.round(r)} min (${Math.round(v.DuracaoMin * 0.4)}m convergência + ${Math.round(v.DuracaoMin * 0.15)}m ações/ROTI) — jamais deixe o plano de ação pros últimos 3 minutos!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Arquitetura de Workshops: Abertura, Divergência, Convergência & Fechamento',
                    feynmanExplanation: {
                        child: 'Para arrumar um quarto bagunçado, primeiro você abre todas as gavetas e espalha os brinquedos no chão pra ver tudo (Divergir), depois separa o que fica e guarda cada coisa na sua caixa (Convergir)!',
                        teen: 'Todo workshop top tem 4 tempos: esquenta rápido (10%), todo mundo joga ideias sem julgamento (35%), agrupa e vota no que importa (40%) e sai com quem faz o quê até quando (15%).',
                        college: 'O Modelo do Diamante da Participação (Sam Kaner) separa deliberadamente o pensamento divergente (exploração livre), a Groan Zone (integração de perspectivas conflitantes) e o pensamento convergente (decisão e fechamento).',
                        expert: 'Facilitadores sêniores atuam como arquitetos de atenção e neutralidade de processo: protegem o tempo de divergência contra crítica prematura, normalizam o desconforto da Groan Zone e conduzem convergência por critérios explícitos.'
                    },
                    mentalModels: [
                        {
                            title: 'O Diamante da Participação (Sam Kaner)',
                            analogy: 'No meio do diamante existe a "Zona de Gemido" (confusão criativa) — facilitadores amadores entram em pânico e cortam o debate cedo; mestres atravessam até o insight!',
                            mapping: [
                                { source: 'Lado Esquerdo (Abre)', target: 'Divergência (Escrita Silenciosa)', explanation: 'Multiplicar opções sem censura nem debate precoce.' },
                                { source: 'Centro Turbulento', target: 'Groan Zone (Integração)', explanation: 'Momento desconfortável onde visões opostas se chocam e geram clareza.' },
                                { source: 'Lado Direito (Fecha)', target: 'Convergência (Dot Voting + Ações)', explanation: 'Escolher prioridades e firmar compromissos concretos.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Nunca divirja e convirja ao mesmo tempo', explanation: 'Julgar uma ideia no segundo em que nasce destrói o fluxo criativo do grupo.', whyItMatters: 'Dobra o volume e originalidade das opções.' },
                        { principle: 'Neutralidade do facilitador cria confiança', explanation: 'Se o grupo percebe que o facilitador tem lado, para de colaborar genuinamente.', whyItMatters: 'Protege a legitimidade das decisões.' },
                        { principle: 'Tempo visível educa o grupo', explanation: 'Timer na tela elimina a sensação de corte arbitrário do facilitador.', whyItMatters: 'Mantém ritmo alto e respeito ao relógio.' }
                    ],
                    problemContext: {
                        theProblem: 'Workshops viravam debates caóticos dominados por 2 pessoas falantes que terminavam sem plano de ação.',
                        theOldWay: 'Abrir uma sala vazia com "vamos conversar sobre X" sem estrutura nem timebox.',
                        theSolution: 'Aplicar o arco 10/35/40/15 com divergência silenciosa, canvas visual e fechamento ROTI.',
                        paradigmShift: 'De "reuniões de debate livre sem saída" para "sessões estruturadas de decisão coletiva".'
                    },
                    mechanics: [
                        {
                            phase: '1. Preparar o Canvas Visual + ROTI no Fechamento',
                            description: 'Monte 4 zonas no Miro (Check-in → Post-its → Agrupamento/Voto → Plano Quem/O quê/Quando) e feche com ROTI de 1 a 5 dedos.',
                            technicalDetails: 'No ROTI, pergunte aos votos ≤ 3: "O que faria este workshop subir 1 ponto na próxima vez?"',
                            codeOrConfigExample: 'Escala ROTI (30 seg no fim):\n1 = Perdi tempo | 2 = Pouco útil | 3 = Neutro | 4 = Bom retorno | 5 = Excelente!'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Reunião mensal de alinhamento de 12 pessoas que sempre estourava 2h sem decisões',
                            inputs: [
                                { name: 'Participantes', value: '12 pessoas (só 3 falavam)' },
                                { name: 'Duração', value: '90 min (10/35/40/15)' },
                                { name: 'ROTI Inicial', value: '2,4 / 5' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Check-in de 1 Palavra (8 min)', action: 'Todos os 12 falaram 1 frase nos primeiros 8 minutos.', result: '100% da sala engajada' },
                                { step: '2. Divergência Silenciosa (25 min)', action: '7 min de post-its individuais + agrupamento por temas no Miro.', result: '38 ideias de todos os perfis' },
                                { step: '3. Dot Voting + Ações (45 min)', action: 'Elegeram Top 3 temas e definiram donos/prazos + ROTI.', result: 'ROTI saltou p/ 4,6 / 5!' }
                            ],
                            finalOutput: 'Reunião fechada em 85 min com 3 decisões claras e ROTI saltando de 2,4 → 4,6!',
                            businessImpact: 'Fim da fadiga de reuniões e decisões com comprometimento real.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Facilitar bem é fazer a sala rir com dinâmicas super elaboradas.', reality: 'A dinâmica serve ao objetivo da reunião — se o grupo está estressado com prazo, uma gincana infantil gera irritação.', howToAvoid: 'Leia o clima da sala e escolha a dinâmica mais simples que resolve a dor real.' }
                    ],
                    expertNuances: [
                        { nuance: 'Atravessando a Groan Zone com Elegância', scenario: 'No minuto 45 a sala trava num impasse emocional entre duas áreas.', expertApproach: 'Nomeie em voz alta: *"Pessoal, chegamos na parte difícil onde as duas visões têm pontos legítimos — vamos listar em 2 colunas o que NÃO podemos abrir mão de cada lado."* Nomear a tensão reduz imediatamente a ansiedade!' }
                    ],
                    activeRecall: [
                        { question: 'Por que nunca devemos misturar Divergência e Convergência ao mesmo tempo num workshop?', hint: 'Pense no efeito da crítica imediata.', answer: 'Porque criticar ou filtrar ideias enquanto elas estão nascendo **trava a criatividade e silencia perfis introspectivos** — primeiro gera-se volume livremente, depois filtra e decide.' },
                        { question: 'O que é ROTI no fechamento de workshops e qual sua escala?', hint: 'Retorno sobre o Tempo Investido.', answer: '**Return on Time Invested** — votação rápida de 1 a 5 (30 segundos) para medir se o workshop valeu o tempo do grupo e melhorar continuamente a facilitação.' }
                    ]
                }
            },
            {
                id: 'din-mod-retros',
                title: 'Retrospectivas Memoráveis (5 Etapas de Derby & Larsen + Ações SMART)',
                executiveSummary: 'Como acabar com o "tédio da Retrospectiva" onde sempre surgem as mesmas reclamações sem nada mudar — dominando o framework de 5 etapas, variando dinâmicas com propósito e rastreando a taxa de conclusão de ações.',
                didacticExplanation: 'Quando um time repete "o que foi bom / o que foi ruim" toda quinzena e nunca executa as ações combinadas, a Retrospectiva vira terapia sem cura. Aplicar as 5 etapas (Derby & Larsen) + limitar a 1–2 experimentos SMART puxados para o board da próxima Sprint transforma a Retro no motor de evolução do time.',
                coreUseCases: [
                    'Revitalizar Retrospectivas repetitivas e desengajadas.',
                    'Aumentar a execução real das ações combinadas na Retro (de ~20% para >80%).',
                    'Escolher a dinâmica certa (Sailboat, Starfish, 4Ls, Mad/Sad/Glad, Timeline) conforme o contexto.'
                ],
                implementationBottlenecks: [
                    'Sair da Retro com 9 ações genéricas ("melhorar comunicação") sem dono nem critério.',
                    'Esquecer de revisar no início da Retro seguinte o que aconteceu com as ações da anterior.'
                ],
                successMetrics: [
                    'Taxa de conclusão das ações de Retrospectiva acima de 75–85%.',
                    'Mudança perceptível em métricas de fluxo ou clima após experimentos.'
                ],
                tradeOffs: [
                    { factor: '1–2 Ações SMART no Board da Sprint vs. Lista de 10 Desejos', advantage: '1 ação executada muda a realidade; 10 desejos no Confluence mudam zero.', disadvantage: 'Exige coragem do grupo para priorizar e deixar outros temas para o próximo ciclo.' }
                ],
                failureCases: [
                    { scenario: 'O mesmo problema ("falta de clareza nas histórias") apareceu em 6 Retrospectivas seguidas.', failureReason: 'Ação anterior era vaga ("PO melhorar histórias") sem experimento concreto nem acompanhamento.', prevention: 'Transformar em experimento SMART: "Nas próximas 2 Sprints, rodar 3 Amigos 30 min toda terça com 2 cenários BDD — Dono: Ana & João."' }
                ],
                readinessChecklist: [
                    { check: 'Começamos toda Retrospectiva revisando em 5 min as ações da Retro anterior?', rationale: 'Mostra que os acordos são levados a sério.' },
                    { check: 'A ação eleita entra como card visível no Sprint Backlog / Board Kanban?', rationale: 'O que não está no board acaba esquecido no meio da correria.' }
                ],
                antipatterns: [
                    'Trocar de dinâmica engraçadinha toda semana sem nunca aprofundar a causa-raiz (5 Porquês).',
                    'Permitir que gestores externos participem sem convite (quebra a segurança da sala).'
                ],
                expertInsights: [
                    'Métrica secreta do Agile Coach sênior: **Taxa de Conclusão de Ações da Retrospectiva**! Se está abaixo de 50%, o problema não é a dinâmica — é excesso de ações vagas fora do board!'
                ],
                metricFormulas: [
                    {
                        name: 'Taxa de Execução das Ações de Retrospectiva (Eficácia do Kaizen)',
                        formulaExpression: '(AcoesConcluidas ÷ AcoesCriadas) × 100%',
                        unit: '% executadas',
                        explanation: 'Mede qual fração das melhorias combinadas nas últimas Retrospectivas realmente saiu do papel. Menos ações (1–2 SMART por ciclo) quase sempre dispara essa taxa!',
                        applicationContext: 'Acompanhe nos últimos 3 ciclos para garantir que a Retrospectiva gera evolução real e não apenas desabafo.',
                        presets: [
                            { label: '🔴 Retro "Terapia" (20%)', values: { AcoesConcluidas: 2, AcoesCriadas: 10 } },
                            { label: '🟡 Em Ajuste (50%)', values: { AcoesConcluidas: 3, AcoesCriadas: 6 } },
                            { label: '🟢 Kaizen Real (83%)', values: { AcoesConcluidas: 5, AcoesCriadas: 6 } }
                        ],
                        variables: [
                            { id: 'AcoesConcluidas', name: 'Ações concluídas nos últimos 3 ciclos', defaultValue: 4, min: 0, max: 15, step: 1 },
                            { id: 'AcoesCriadas', name: 'Total de ações criadas nos últimos 3 ciclos', defaultValue: 6, min: 1, max: 15, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'AcoesConcluidas', min: 0, max: 10, step: 1 },
                        evalFn: (v) => v.AcoesCriadas > 0 ? Math.min(100, (v.AcoesConcluidas / v.AcoesCriadas) * 100) : 0,
                        liveEquationFn: (v, r) => `(${v.AcoesConcluidas} concluídas ÷ ${v.AcoesCriadas} criadas) × 100% = ${Math.round(r)}% de execução`,
                        noteFn: (v, r) => r >= 75
                            ? `🚀 Excelente Kaizen (${Math.round(r)}%)! A Retrospectiva está gerando mudança real e contínua.`
                            : r >= 45
                                ? `⚠️ Execução mediana (${Math.round(r)}%): reduza para máx. 2 ações por Retro e coloque-as no board da Sprint!`
                                : `🚨 Retrospectiva virando muro de lamentações (${Math.round(r)}%)! Corte para 1 único experimento SMART pequeno com dono claro!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Retrospectivas Memoráveis (5 Etapas de Derby & Larsen + Ações SMART)',
                    feynmanExplanation: {
                        child: 'Depois de cada partida, o time para 10 minutos para ver 1 coisa que funcionou muito bem e escolher 1 jogada nova para treinar no próximo jogo — não tenta mudar 10 coisas de uma vez!',
                        teen: 'Retrospectiva boa segue 5 passos: aquece a sala, olha fatos reais da quinzena, descobre a causa de verdade (não só o sintoma), escolhe 1 ou 2 ações bem específicas com dono e fecha avaliando a reunião.',
                        college: 'O framework clássico de Esther Derby & Diana Larsen estrutura a Retrospectiva em 5 fases (Set the Stage → Gather Data → Generate Insights → Decide What to Do → Close), prevenindo saltos prematuros para soluções superficiais.',
                        expert: 'Acoplar a fase Gather Data a métricas objetivas (Aging WIP, Blocker Clustering, CFD) e converter decisões em hipóteses experimentais limitadas a WIP=1–2 no Sprint Backlog cria ciclos compostos de melhoria contínua.'
                    },
                    mentalModels: [
                        {
                            title: 'A Consulta Médica (Sintoma → Exame → Diagnóstico → Receita)',
                            analogy: 'O médico não prescreve antibiótico no segundo em que você diz "dor de cabeça" — primeiro colhe dados e descobre a causa!',
                            mapping: [
                                { source: 'Acolhimento no consultório', target: '1. Preparar o Palco (Check-in + Diretiva)', explanation: 'Cria segurança para falar a verdade.' },
                                { source: 'Exames objetivos', target: '2. Coletar Dados (Linha do Tempo + Métricas)', explanation: 'Fatos reais antes de opiniões soltas.' },
                                { source: 'Descobrir causa-raiz', target: '3. Gerar Insights (5 Porquês / Espinha de Peixe)', explanation: 'Evita remédios paliativos que não curam.' },
                                { source: 'Receita com dose e prazo', target: '4. Decidir Ação SMART (Máx. 2 c/ Dono)', explanation: 'Experimento verificável na próxima Sprint.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Fatos antes de soluções', explanation: 'Pular direto para "o que fazer" sem coletar dados e causas gera soluções superficiais.', whyItMatters: 'Cura o problema em vez de mascarar.' },
                        { principle: '1 ação concluída > 10 ações esquecidas', explanation: 'Limitar o WIP das melhorias garante execução real.', whyItMatters: 'Constrói confiança no processo de Retro.' },
                        { principle: 'A dinâmica deve servir ao momento do time', explanation: 'Após crise = Timeline/5 Porquês; time cansado = Sailboat/Kudos; fluxo travado = Blocker Clustering.', whyItMatters: 'Facilitação intencional.' }
                    ],
                    problemContext: {
                        theProblem: 'Times odiavam a Retrospectiva porque sentiam que reclamavam das mesmas coisas há meses sem nada mudar.',
                        theOldWay: 'Usar sempre 2 colunas ("Bom / Ruim") e sair com 8 ações vagas perdidas numa ata.',
                        theSolution: 'Seguir as 5 etapas de Derby & Larsen, cruzar dados reais na Etapa 2 e colocar no máx. 2 ações SMART no board.',
                        paradigmShift: 'De "muro de lamentações repetitivo" para "laboratório quinzenal de experimentos de melhoria".'
                    },
                    mechanics: [
                        {
                            phase: '1. Transformar Reclamação Vaga em Experimento SMART',
                            description: 'Converta "melhorar comunicação" em: O quê exatamente faremos + Por quanto tempo + Quem puxa + Como saberemos se funcionou.',
                            technicalDetails: 'Coloque o card do experimento no topo do Sprint Backlog ou em uma raia dedicada de Kaizen.',
                            codeOrConfigExample: '❌ Vago: "Melhorar Code Review"\n✅ SMART: "Reservar 9h30–10h todo dia p/ zerar PRs abertos durante 2 Sprints (Dono: Pedro · Meta: PR < 1 dia)"'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Time com apenas 15% de execução de ações de Retro e alto cinismo nas cerimônias',
                            inputs: [
                                { name: 'Ações/Retro Antes', value: '8 ações vagas no Confluence' },
                                { name: 'Taxa Conclusão', value: '15%' },
                                { name: 'Novo Formato', value: '5 Etapas + Máx. 2 Cards no Board' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Trava de Máx. 2 Ações', action: 'Combinaram eleger no máximo 2 ações SMART por Retro e colocá-las no Jira.', result: 'Foco absoluto na execução' },
                                { step: '2. Check de 5 min na Abertura', action: 'Toda Retro começou celebrando o que foi concluído da anterior.', result: 'Senso de progresso voltou!' },
                                { step: '3. Medir Após 4 Sprints', action: '7 de 8 ações executadas com impacto direto em QA e deploys.', result: 'Conclusão saltou p/ 88%!' }
                            ],
                            finalOutput: 'Taxa de execução saltou de 15% → 88% e a Retro voltou a ser a cerimônia favorita da squad!',
                            businessImpact: 'Melhoria contínua real refletida em velocidade e moral do time.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'O Scrum Master é o dono de executar todas as ações da Retrospectiva.', reality: 'Ações pertencem ao TIME; o SM facilita e ajuda a destravar impedimentos externos, nunca faz tudo sozinho.', howToAvoid: 'Pergunte sempre: "Quem da equipe quer puxar ou co-liderar este experimento?"' }
                    ],
                    expertNuances: [
                        { nuance: 'A Dinâmica do Barco a Vela (Sailboat) com Foco em Riscos', scenario: 'Time só olha para trás (reclamações passadas) e não enxerga riscos do próximo trimestre.', expertApproach: 'Use **Sailboat**: Vento (impulsiona), Âncoras (seguram), Ilha (objetivo) e **Recifes/Pedras à frente** (riscos futuros que o time pode evitar já!).' }
                    ],
                    activeRecall: [
                        { question: 'Quais são as 5 etapas clássicas de uma Retrospectiva (Derby & Larsen)?', hint: 'Palco → Dados → Insights → Decidir → Fechar.', answer: '1) **Preparar o Palco**; 2) **Coletar Dados**; 3) **Gerar Insights**; 4) **Decidir o Que Fazer**; 5) **Fechar a Retrospectiva**.' },
                        { question: 'Qual a forma mais eficaz de garantir que uma ação da Retrospectiva realmente seja executada?', hint: 'Quantidade + formato + visibilidade.', answer: 'Limitar a **1–2 ações SMART** com dono claro e colocá-las **como cards visíveis no board da próxima Sprint**, revisando nos 5 minutos iniciais da Retro seguinte.' }
                    ]
                }
            },
            {
                id: 'din-mod-jogos-dt',
                title: 'Dinâmicas de Design Thinking, Produto & Jogos de Fluxo (Vivencial)',
                executiveSummary: 'Como usar dinâmicas vivenciais (Penny Game, Pizza Kanban, Crazy 8s, Mapa de Empatia) para gerar "Aha Moments" imediatos — convencendo céticos sobre Limite de WIP, empatia com o cliente e colaboração em 20 minutos.',
                didacticExplanation: 'Explicar a Lei de Little ou Empatia com 40 slides raramente muda comportamento. Mas rodar 15 minutos do **Penny Game** (lotes de 20 moedas vs. lotes de 1 moeda) ou **Crazy 8s** faz qualquer executivo ou dev SENTIR na pele o ganho — criando mudança cultural imediata!',
                coreUseCases: [
                    'Convencer gestores céticos sobre o poder de lotes pequenos e Limite de WIP em 15 minutos (Penny Game).',
                    'Desbloquear criatividade de times técnicos em ideação de produto (Crazy 8s + HMW).',
                    'Conduzir workshops grandes (15–40 pessoas) sem perder dinamismo usando subgrupos paralelos.'
                ],
                implementationBottlenecks: [
                    'Rodar um jogo divertido e esquecer o **Debriefing** (conectar a vivência ao trabalho real do dia a dia!).',
                    'Manter 20 pessoas debatendo numa única roda onde só 3 conseguem falar.'
                ],
                successMetrics: [
                    'Insights práticos extraídos no debriefing virando acordos imediatos na squad.',
                    'Alta participação simultânea via salas/mesas de 4–5 pessoas.'
                ],
                tradeOffs: [
                    { factor: 'Dinâmica em Subgrupos (4–5 pessoas) vs. Plenária Única', advantage: 'Multiplica em 4× o tempo de fala de cada participante e elimina timidez.', disadvantage: 'Exige instruções cristalinas e síntese rápida de 2 min por grupo no retorno.' }
                ],
                failureCases: [
                    { scenario: 'Facilitador rodou jogo da Torre de Marshmallow por 40 min, todo mundo riu, e fechou a sala sem debriefing.', failureReason: 'Faltou conectar a lição da iteração rápida ao projeto real da empresa.', prevention: 'Sempre reservar **pelo menos 30% do tempo** do jogo para o Debriefing ("O quê? E daí? E agora?").' }
                ],
                readinessChecklist: [
                    { check: 'O Debriefing (O quê vimos → O que isso ensina → Como aplicamos amanhã) está no roteiro?', rationale: 'Sem debriefing, o jogo vira apenas entretenimento.' },
                    { check: 'Para grupos > 8 pessoas, planejamos quebra em subgrupos de 4–5 pessoas?', rationale: 'Garante voz ativa e energia alta.' }
                ],
                antipatterns: [
                    'Rodar jogos infantis sem conexão clara com o desafio de negócio da audiência.'
                ],
                expertInsights: [
                    'No **Penny Game** (ou Ball Point Game), reduzir o tamanho do lote de 20 para 1 entrega o primeiro item **10× mais rápido** e termina o lote inteiro muito antes — nenhum slide convence melhor um diretor!'
                ],
                metricFormulas: [
                    {
                        name: 'Tempo Real de Voz por Pessoa (Plenária Única vs. Subgrupos)',
                        formulaExpression: '(MinutosDebate ÷ TamanhoGrupo)',
                        unit: 'min/pessoa',
                        explanation: 'Mostra quanto tempo efetivo cada participante consegue falar durante um debate de 30 minutos: numa roda de 20 pessoas sobra só 1,5 min/pessoa; dividindo em mesas de 4 pessoas, cada um ganha 7,5 min (5× mais participação!).',
                        applicationContext: 'Use ao planejar workshops com >8 pessoas para decidir o tamanho ideal das breakout rooms / mesas.',
                        presets: [
                            { label: '🟢 Mesa Ideal (4 pessoas)', values: { MinutosDebate: 30, TamanhoGrupo: 4 } },
                            { label: '🔵 Squad Média (8 pessoas)', values: { MinutosDebate: 30, TamanhoGrupo: 8 } },
                            { label: '🔴 Plenária Lotada (20 pessoas)', values: { MinutosDebate: 30, TamanhoGrupo: 20 } }
                        ],
                        variables: [
                            { id: 'MinutosDebate', name: 'Tempo de discussão disponível (min)', defaultValue: 30, min: 10, max: 60, step: 5 },
                            { id: 'TamanhoGrupo', name: 'Pessoas falando na mesma roda/sala', defaultValue: 5, min: 2, max: 25, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'TamanhoGrupo', min: 2, max: 20, step: 2 },
                        evalFn: (v) => v.TamanhoGrupo > 0 ? v.MinutosDebate / v.TamanhoGrupo : 0,
                        liveEquationFn: (v, r) => `${v.MinutosDebate} min ÷ ${v.TamanhoGrupo} pessoas = ${r.toFixed(1).replace('.', ',')} min de voz ativa/pessoa`,
                        noteFn: (v, r) => r >= 5
                            ? `🚀 Alta participação (${r.toFixed(1).replace('.', ',')} min/pessoa)! Tamanho ideal de subgrupo para engajamento real.`
                            : r >= 2.5
                                ? `⚠️ Participação apertada (${r.toFixed(1).replace('.', ',')} min/pessoa): considere dividir em 2 mesas menores!`
                                : `🚨 Sala lotada (${r.toFixed(1).replace('.', ',')} min/pessoa)! Só os 2–3 mais falantes terão voz — quebre em subgrupos de 4!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Dinâmicas de Design Thinking, Produto & Jogos de Fluxo (Vivencial)',
                    feynmanExplanation: {
                        child: 'Você aprende a andar de bicicleta pedalando, não lendo um manual! Os jogos ágeis fazem o time "pedalar" um problema em 15 minutos para entender na prática.',
                        teen: 'Crazy 8s (dobrar uma folha em 8 e desenhar 8 ideias em 8 minutos) destrava a criatividade de quem acha que não sabe desenhar; Penny Game prova em 10 minutos que trabalhar em pedaços pequenos ganha de lavada!',
                        college: 'A aprendizagem experiencial (Ciclo de Kolb: Experiência → Reflexão → Conceituação → Aplicação) aplicada via jogos de fluxo e dinâmicas de Design Thinking gera mudança de modelo mental muito superior a aulas expositivas.',
                        expert: 'O núcleo pedagógico de dinâmicas vivenciais está no debriefing estruturado (W³: What? So What? Now What?) e na arquitetura de micro-grupos (4–5 pessoas) que maximiza tempo de fala e descoberta autônoma.'
                    },
                    mentalModels: [
                        {
                            title: 'Ciclo Experiencial de Kolb (Viver → Refletir → Aplicar)',
                            analogy: 'Sem o momento de reflexão após o jogo, a lição evapora no corredor assim que a reunião acaba.',
                            mapping: [
                                { source: '1. Rodar o Jogo (15 min)', target: 'Experiência Concreta', explanation: 'Gera surpresa emocional e dados reais na sala.' },
                                { source: '2. O quê aconteceu? (5 min)', target: 'Observação Reflexiva', explanation: 'Grupo compara os tempos da Rodada 1 vs. Rodada 2.' },
                                { source: '3. Como usamos amanhã? (10 min)', target: 'Experimentação Ativa', explanation: 'Traduz a vivência em 1 regra concreta no trabalho real.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Sentir convence 10× mais que ouvir', explanation: 'Experiência própria neutraliza ceticismo executivo instantaneamente.', whyItMatters: 'Acelera mudanças culturais difíceis.' },
                        { principle: 'O Debriefing é onde mora o aprendizado', explanation: 'Nunca sacrifique o tempo de fechamento para estender o jogo.', whyItMatters: 'Conecta metáfora à prática real.' },
                        { principle: 'Grupos de 4–5 pessoas maximizam inteligência coletiva', explanation: 'Acima de 8 pessoas numa roda, metade se cala.', whyItMatters: 'Desenho estrutural de workshops grandes.' }
                    ],
                    problemContext: {
                        theProblem: 'Treinamentos teóricos de Agilidade e Design Thinking empolgavam no dia, mas na segunda-feira ninguém mudava um único hábito.',
                        theOldWay: 'Apresentações longas de 80 slides explicando teoria de fluxo e empatia.',
                        theSolution: 'Dinâmicas vivenciais curtas (Penny Game, Crazy 8s, Empatia) em subgrupos de 4–5 pessoas + Debriefing W³.',
                        paradigmShift: 'De "ensinar por palestra expositiva" para "provocar descoberta prática por vivência + debriefing".'
                    },
                    mechanics: [
                        {
                            phase: '1. Conduzir o Debriefing W³ (What? So What? Now What?)',
                            description: '1) What: O que vocês observaram no jogo? → 2) So What: Onde isso acontece no nosso trabalho hoje? → 3) Now What: Qual 1 mudança fazemos na segunda?',
                            technicalDetails: 'Reserve 10–15 minutos invioláveis para essas 3 perguntas após qualquer dinâmica vivencial.',
                            codeOrConfigExample: 'Penny Game (3 rodadas):\n• Lote 20 moedas → 1ª entrega em 42s | Total 68s\n• Lote 1 moeda  → 1ª entrega em 4s!  | Total 22s!'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Diretoria cética recusando adotar Limites de WIP porque "trabalhar em lotes grandes é mais eficiente"',
                            inputs: [
                                { name: 'Público', value: '12 gestores céticos' },
                                { name: 'Dinâmica', value: 'Penny Game (2 mesas de 6)' },
                                { name: 'Duração Total', value: '25 minutos (15 jogo + 10 W³)' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Rodada Lote Grande', action: 'Cada gestor virou 20 moedas antes de passar ao próximo da mesa.', result: '1ª moeda saiu só aos 45s' },
                                { step: '2. Rodada Fluxo Unitário', action: 'Passaram 1 moeda de cada vez (WIP = 1).', result: '1ª saiu em 4s · Total 3× menor!' },
                                { step: '3. Debriefing W³', action: 'Diretor de Operações conectou imediatamente aos projetos parados em fila.', result: 'Aprovaram piloto WIP na hora!' }
                            ],
                            finalOutput: 'Em 25 minutos, 12 gestores céticos aprovaram Limites de WIP sem precisar de 1 único slide de teoria!',
                            businessImpact: 'Destravamento político instantâneo da transformação Kanban na diretoria.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Fazer Crazy 8s pedindo desenhos bonitos com estética perfeita.', reality: 'A pressão por beleza trava pessoas não-designers — rabiscos feios com caixas e setas são o padrão ouro!', howToAvoid: 'Comece desenhando um boneco palito bem feio na frente de todos dizendo: "Esse é o nível oficial exigido hoje!"' }
                    ],
                    expertNuances: [
                        { nuance: 'Adaptação Online de Jogos Físicos', scenario: 'Time 100% remoto não pode usar moedas físicas na mesa.', expertApproach: 'Use versões digitais cronometradas no Miro/Excel (ex.: digitar nomes em colunas por lote vs. linha a linha) — o choque de velocidade entre lote grande e fluxo unitário é idêntico!' }
                    ],
                    activeRecall: [
                        { question: 'Quais são as 3 perguntas da estrutura de debriefing W³ após uma dinâmica?', hint: 'O quê? E daí? E agora?', answer: '**What?** (O que aconteceu/observamos?), **So What?** (O que isso significa no nosso contexto?) e **Now What?** (Qual ação prática faremos a partir disso?).' },
                        { question: 'Por que dividir um workshop de 20 pessoas em 5 grupos de 4 muda radicalmente o engajamento?', hint: 'Calcule o tempo de fala por pessoa.', answer: 'Multiplica em **5× o tempo real de fala de cada participante** e cria segurança psicológica para introspectivos contribuírem ativamente.' }
                    ]
                }
            }
        ]
    };

    // =========================================================================
    // 4. TÉCNICAS DE FACILITAÇÃO (LIBERATING STRUCTURES · M3.0 · REMOTA · SENSEMAKING)
    // =========================================================================
    window.ENSINA_TUDO_CATALOG['tecnicas-facilitacao-view'] = {
        themeColor: '#8b5cf6',
        icon: '🧠',
        kicker: 'Trilha Estruturada · 205 Técnicas Comportamentais & Liderança de Grupos',
        subject: 'Técnicas de Facilitação (LS, M3.0, Remota & Sensemaking)',
        overview: 'Domine as microestruturas comportamentais que destravam qualquer sala — presencial ou remota: Liberating Structures (1-2-4-All, TRIZ, Troika), Management 3.0 (Moving Motivators, Kudo, Celebration Grid), Facilitação Remota de alta energia e Sensemaking de conflitos.',
        corePhilosophy: 'Pequenas mudanças na forma como você estrutura uma conversa (quem fala, em que ordem, em que grupo e em quanto tempo) liberam inteligência coletiva que reuniões tradicionais sufocam.',
        pillarsTitle: 'Os 4 Pilares Comportamentais da Facilitação',
        pillarsBadge: '205 Técnicas · LS (50) · M3.0 (55) · Remota (50) · Sensemaking (50)',
        pillars: [
            {
                badge: '🕊️ LIBERATING STRUCTURES (50)',
                badgeBg: '#f5f3ff', badgeColor: '#6d28d9',
                items: [
                    { title: '1-2-4-All (Pilar Central)', desc: '1 min sozinho → 2 min em dupla → 4 min quarteto → 5 min plenária: 100% de voz ativa!' },
                    { title: 'TRIZ (Inversão Criativa)', desc: 'Perguntar "como garantir o PIOR resultado?" para expor tabus com humor e segurança.' },
                    { title: 'Troika Consulting & 15% Solutions', desc: 'Consultoria rápida entre pares + focar no que JÁ podemos fazer sem pedir permissão.' }
                ]
            },
            {
                badge: '⚡ MANAGEMENT 3.0 (55)',
                badgeBg: '#eff6ff', badgeColor: '#1d4ed8',
                items: [
                    { title: 'Moving Motivators (CHAMPFROGS)', desc: '10 motivadores intrínsecos para entender o que realmente energiza cada pessoa.' },
                    { title: 'Celebration Grid', desc: 'Celebrar o APRENDIZADO tanto em experimentos que deram certo quanto nos que falharam.' },
                    { title: 'Kudo Cards & Personal Maps', desc: 'Reconhecimento entre pares e construção rápida de empatia e conexão humana.' }
                ]
            },
            {
                badge: '🌐 REMOTA & SENSEMAKING (100)',
                badgeBg: '#ecfdf5', badgeColor: '#047857',
                items: [
                    { title: 'Facilitação Remota de Alta Energia', desc: 'Blocos curtos (≤50 min), pausas reais, check-ins visuais e colaboração assíncrona.' },
                    { title: 'Sensemaking & Cynefin', desc: 'Dar sentido coletivo a cenários ambíguos antes de correr para soluções.' },
                    { title: 'Mediação de Conflitos', desc: 'Separar posições rígidas de interesses comuns usando escuta ativa e visualização.' }
                ]
            }
        ],
        modules: [
            {
                id: 'tf-mod-ls',
                title: 'Liberating Structures: 1-2-4-All, TRIZ, Troika & 15% Solutions',
                executiveSummary: 'Como substituir reuniões tradicionais chatas (onde 1 pessoa fala e 15 ficam no celular) por microestruturas simples de 12 minutos que engajam 100% do grupo simultaneamente.',
                didacticExplanation: 'Reuniões tradicionais usam só 5 microestruturas velhas (apresentação, debate aberto, status, painel, brainstorm) que privilegiam os mais extrovertidos ou hierárquicos. Liberating Structures (Henri Lipmanowicz & Keith McCandless) oferecem 33+ receitas rápidas que incluem TODOS sem precisar de preparo complexo.',
                coreUseCases: [
                    'Engajar simultaneamente grupos de 6 a 200 pessoas em apenas 12 minutos (1-2-4-All).',
                    'Fazer um time falar verdades difíceis e tabus sem medo usando humor inteligente (TRIZ).',
                    'Destravar times que dizem "não podemos fazer nada sem aprovação do diretor" (15% Solutions).'
                ],
                implementationBottlenecks: [
                    'Pular o minuto silencioso individual do 1-2-4-All (rouba o tempo de reflexão dos introspectivos!).',
                    'Não dar instruções curtas e precisas sobre tempo e pergunta central antes de abrir as duplas.'
                ],
                successMetrics: [
                    '100% dos presentes gerando ideias nos primeiros 3 minutos da sessão.',
                    'Aumento de propostas vindas de perfis que normalmente ficam quietos.'
                ],
                tradeOffs: [
                    { factor: '1-2-4-All vs. Debate Aberto em Plenária', advantage: 'Inclui 100% da sala, evita ancoragem do chefe e refina ideias antes de ir à plenária.', disadvantage: 'Exige coordenação firme de timer (1 + 2 + 4 + 5 min).' }
                ],
                failureCases: [
                    { scenario: 'Facilitador perguntou "alguém tem uma ideia?" na call de 18 pessoas e ficaram 30 segundos de silêncio constrangedor.', failureReason: 'Usou debate aberto em plenária onde ninguém quer se expor primeiro.', prevention: 'Troque por **1-2-4-All**: 1 min silencioso no chat/papel → 2 min em duplas → ninguém fica exposto sozinho!' }
                ],
                readinessChecklist: [
                    { check: 'Formulamos UMA pergunta central clara e aberta antes de iniciar o 1-2-4-All?', rationale: 'A qualidade das respostas depende diretamente da clareza da pergunta.' },
                    { check: 'Respeitamos rigorosamente o 1 minuto de silêncio individual antes das duplas?', rationale: 'É o segredo que inclui pensadores profundos e introspectivos.' }
                ],
                antipatterns: [
                    'Usar Liberating Structures complicadas demais quando um simples 1-2-4-All resolveria.'
                ],
                expertInsights: [
                    '**TRIZ** é mágica para times travados: pergunte *"O que precisamos fazer para GARANTIR o pior fracasso possível neste projeto?"* → depois pergunte: *"O que dessa lista já estamos fazendo hoje sem perceber?"* — risadas + verdades libertadoras na hora!'
                ],
                metricFormulas: [
                    {
                        name: 'Índice de Voz Ativa Simultânea (Debate Aberto vs. 1-2-4-All)',
                        formulaExpression: '1-2-4-All (Duplas) = 50% falando ao mesmo tempo vs. Debate Aberto (1 ÷ N)',
                        unit: '× mais participação',
                        explanation: 'Mostra quantas vezes mais pessoas falam simultaneamente na etapa de duplas do 1-2-4-All (metade da sala falando ao mesmo tempo!) em comparação a um debate aberto onde apenas 1 pessoa fala por vez.',
                        applicationContext: 'Use para convencer líderes a trocar debates abertos em salas grandes por 1-2-4-All!',
                        presets: [
                            { label: '🟢 Squad Pequena (8 pessoas → 4×)', values: { PessoasNaSala: 8 } },
                            { label: '🔵 Tribo Média (20 pessoas → 10×)', values: { PessoasNaSala: 20 } },
                            { label: '🚀 All-Hands (60 pessoas → 30×)', values: { PessoasNaSala: 60 } }
                        ],
                        variables: [
                            { id: 'PessoasNaSala', name: 'Número de pessoas na reunião/workshop', defaultValue: 16, min: 4, max: 80, step: 2 }
                        ],
                        chartConfig: { varyingVariableId: 'PessoasNaSala', min: 4, max: 60, step: 4 },
                        evalFn: (v) => v.PessoasNaSala / 2,
                        liveEquationFn: (v, r) => `Sala de ${v.PessoasNaSala}: 1-2-4-All tem ${Math.round(r)} pessoas falando ao mesmo tempo vs. só 1 no debate aberto (${Math.round(r)}× mais voz!)`,
                        noteFn: (v, r) => r >= 5
                            ? `🚀 Ganho massivo (${Math.round(r)}× mais voz simultânea)! Em sala de ${v.PessoasNaSala} pessoas, 1-2-4-All elimina totalmente o monopólio de fala.`
                            : `✅ Mesmo em grupo pequeno (${v.PessoasNaSala} pessoas), 1-2-4-All multiplica em ${Math.round(r)}× a voz ativa e inclui 100% dos introspectivos!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Liberating Structures: 1-2-4-All, TRIZ, Troika & 15% Solutions',
                    feynmanExplanation: {
                        child: 'Se a professora faz uma pergunta pra 30 alunos juntos, só os 2 mais falantes levantam a mão. Se ela pede pra cada um pensar 1 minutinho e contar pro colega do lado, TODOS os 30 participam!',
                        teen: '1-2-4-All (1 min sozinho, 2 em dupla, 4 em quarteto, 5 com todo mundo) e TRIZ ("como fazer o pior projeto do mundo?") são hacks simples de reunião que acabam com o silêncio e trazem ideias incríveis.',
                        college: 'Liberating Structures (Lipmanowicz & McCandless) são microestruturas de interação de fácil adoção que distribuem controle equitativamente, combinando espaço de reflexão individual, validação em pares e síntese coletiva.',
                        expert: 'Encadear Liberating Structures em "Strings" (ex.: Impromptu Networking → TRIZ → 1-2-4-All → 15% Solutions) permite conduzir workshops complexos de estratégia ou mudança organizacional com dezenas de pessoas sem burocracia nem domínio hierárquico.'
                    },
                    mentalModels: [
                        {
                            title: 'A Escada de Confiança do 1-2-4-All',
                            analogy: 'Falar primeiro para 1 colega ao lado dá 10× mais coragem do que abrir o microfone do zero para 30 pessoas!',
                            mapping: [
                                { source: '1 min · Sozinho', target: 'Reflexão sem Ancoragem', explanation: 'Cada mente forma sua ideia livre do viés do grupo.' },
                                { source: '2 min · Em Dupla', target: 'Segurança Máxima', explanation: 'Até o mais tímido testa e fortalece sua ideia com 1 par.' },
                                { source: '4 min · Em Quarteto', target: 'Polinização Cruzada', explanation: 'Padrões fortes emergem e ideias fracas se combinam.' },
                                { source: '5 min · Plenária (All)', target: 'Síntese de Ouro', explanation: 'Só os melhores insights sobem para a sala inteira!' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'A estrutura dita o comportamento', explanation: 'Não culpe o grupo por "não participar" — mude a microestrutura da conversa.', whyItMatters: '1-2-4-All resolve silêncio em 60 segundos.' },
                        { principle: 'Inverter o problema libera tabus (TRIZ)', explanation: 'Rir do "como destruir o projeto" permite apontar falhas reais sem acusar ninguém.', whyItMatters: 'Corta elefantes brancos na sala.' },
                        { principle: 'Foque nos seus 15% de autonomia', explanation: 'Sempre existe algo que podemos melhorar HOJE sem esperar orçamento ou permissão externa.', whyItMatters: 'Combate vitimismo e paralisia.' }
                    ],
                    problemContext: {
                        theProblem: 'Reuniões grandes viravam monólogos dos 2 líderes mais falantes enquanto 80% do time ficava mudo no mudo.',
                        theOldWay: 'Pedir "pessoal, participem mais!" no formato tradicional de plenária aberta.',
                        theSolution: 'Aplicar Liberating Structures (1-2-4-All, TRIZ, Troika Consulting e 15% Solutions).',
                        paradigmShift: 'De "torcer para as pessoas participarem" para "desenhar microestruturas onde é impossível NÃO participar".'
                    },
                    mechanics: [
                        {
                            phase: '1. Rodar a Sequência "String" de Alto Impacto (35 min)',
                            description: 'TRIZ (15 min: "Como garantir fracasso?" → "O que já fazemos disso?") → 15% Solutions (10 min: "Qual 1 passo você já tem autonomia p/ mudar amanhã?") → Síntese (10 min).',
                            technicalDetails: 'No remoto, use Breakout Rooms de 2 e 4 pessoas com aviso de tempo no broadcast.',
                            codeOrConfigExample: 'String Matadora (35 min): TRIZ (expõe problemas ocultos) → 1-2-4-All (gera soluções) → 15% Solutions (ação imediata!)'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'All-Hands de 32 pessoas onde ninguém trazia problemas reais na frente da diretoria',
                            inputs: [
                                { name: 'Participantes', value: '32 pessoas (4 squads + líderes)' },
                                { name: 'Estrutura', value: 'TRIZ + 1-2-4-All + 15% Solutions' },
                                { name: 'Duração', value: '45 minutos' }
                            ],
                            stepByStepExecution: [
                                { step: '1. TRIZ em Quartetos (15 min)', action: 'Listaram com humor como "garantir atraso de 100% das entregas" e marcaram o que já faziam.', result: '6 tabus reais expostos sem climão!' },
                                { step: '2. 15% Solutions (15 min)', action: 'Cada squad listou o que já podia resolver amanhã sem aprovação externa.', result: '11 ações autônomas criadas' },
                                { step: '3. Plenária Rápida (15 min)', action: 'Cada mesa compartilhou seu Top 1 insight em 90 segundos.', result: 'ROTI 4,8 / 5!' }
                            ],
                            finalOutput: '32 pessoas 100% ativas em 45 min, 6 tabus destravados e 11 ações imediatas sem burocracia!',
                            businessImpact: 'Salto imediato na transparência entre times e diretoria.'
                        }
                    ],
                    pitfalls: [
                        { misconception: '1-2-4-All leva tempo demais para uma reunião curta.', reality: 'A estrutura completa leva exatamente **12 minutos** (1 + 2 + 4 + 5) — muito mais rápida e rica que 30 min de debate circular!', howToAvoid: 'Siga os tempos com timer visível e foque na síntese de 1 ideia principal por quarteto.' }
                    ],
                    expertNuances: [
                        { nuance: 'Troika Consulting para Desafios de Liderança', scenario: 'Agile Masters ou Tech Leads se sentem sozinhos com problemas difíceis.', expertApproach: 'Use **Troika Consulting** (trios de 10 min por pessoa): Cliente expõe dor (1m) → 2 Consultores perguntam (2m) → Cliente vira de costas/câmera off e ouve os consultores debaterem soluções (4m) → Cliente volta e agradece (1m). Poderosíssimo!' }
                    ],
                    activeRecall: [
                        { question: 'Qual é a cadência exata do 1-2-4-All e por que o primeiro minuto é silencioso?', hint: '1 + 2 + 4 + 5 minutos.', answer: '**1 min individual em silêncio → 2 min em dupla → 4 min em quarteto → 5 min síntese em plenária**. O 1º minuto silencioso evita ancoragem e permite que introspectivos organizem suas ideias.' },
                        { question: 'O que busca a estrutura "15% Solutions"?', hint: 'Autonomia imediata sem esperar permissão.', answer: 'Identificar o que cada pessoa ou time **já tem liberdade e recursos para fazer imediatamente (seus 15%)** sem depender de aprovações externas ou orçamento novo.' }
                    ]
                }
            },
            {
                id: 'tf-mod-m30',
                title: 'Management 3.0: Moving Motivators, Celebration Grid & Kudo Cards',
                executiveSummary: 'Como cultivar motivação intrínseca, reconhecimento genuíno entre pares e cultura de experimentação segura usando as ferramentas mais icônicas do Management 3.0 (Jurgen Appelo).',
                didacticExplanation: 'Bônus financeiro mal desenhado não compra engajamento duradouro — o que move pessoas de conhecimento são motivadores intrínsecos (Curiosidade, Maestria, Propósito, Liberdade, Relacionamento). Management 3.0 traz jogos simples e visuais para tornar motivação e aprendizado tangíveis.',
                coreUseCases: [
                    'Entender o que realmente motiva cada membro da squad em 1:1s ou durante grandes mudanças (Moving Motivators).',
                    'Construir cultura de experimentação onde falhar aprendendo é celebrado (Celebration Grid).',
                    'Aumentar reconhecimento espontâneo entre pares (Kudo Box / Kudo Wall).'
                ],
                implementationBottlenecks: [
                    'Fazer Kudo Cards obrigatórios por cota ("cada um tem que escrever 2 hoje") — perde a sinceridade!',
                    'Punir experimentos que falharam enquanto prega "cultura de inovação" na parede.'
                ],
                successMetrics: [
                    'Redução de turnover voluntário e melhora no clima de reconhecimento.',
                    'Aumento no volume de experimentos controlados rodando na squad (Celebration Grid).'
                ],
                tradeOffs: [
                    { factor: 'Celebration Grid vs. Celebrar Só Sucessos', advantage: 'Valorizar o aprendizado de experimentos falhos incentiva inovação segura.', disadvantage: 'Exige maturidade da liderança para diferenciar "experimento inteligente que falhou" de "erro por negligência".' }
                ],
                failureCases: [
                    { scenario: 'Time teve medo de propor melhorias novas depois que um teste A/B deu negativo e o gerente cobrou culpados.', failureReason: 'Cultura punia falha de experimento (zona vermelha da Celebration Grid).', prevention: 'Usar a Celebration Grid na Retro celebrando o aprendizado extraído tanto de sucessos quanto de experimentos refutados.' }
                ],
                readinessChecklist: [
                    { check: 'Conhecemos os Top 3 motivadores (CHAMPFROGS) de cada pessoa do nosso time?', rationale: 'Evita propor mudanças ou promoções que desmotivam sem querer.' },
                    { check: 'Temos um espaço simples e voluntário de Kudo Cards aberto para reconhecimento entre pares?', rationale: 'Reconhecimento frequente entre pares gera muito mais engajamento que elogio raro do chefe.' }
                ],
                antipatterns: [
                    'Tratar todos os membros do time como se fossem motivados exatamente pelas mesmas coisas.'
                ],
                expertInsights: [
                    'Na **Celebration Grid** (Jurgen Appelo), há 3 colunas (**Erros**, **Práticas**, **Experimentos**) × 2 linhas (**Sucesso**, **Falha**): o ponto doce de ouro onde a empresa mais aprende é a coluna **Experimentos** (dando certo OU errado)!'
                ],
                metricFormulas: [
                    {
                        name: 'Índice de Aprendizado na Celebration Grid (Zona de Experimentos)',
                        formulaExpression: '(ExperimentosDocumentados ÷ TotalIniciativasCiclo) × 100%',
                        unit: '% cultura experimental',
                        explanation: 'Mede qual percentual das ações de melhoria do ciclo foi conduzido como experimento consciente com aprendizado documentado (sucesso ou falha) em vez de apenas repetir práticas velhas no piloto automático.',
                        applicationContext: 'Use na Retrospectiva para incentivar o time a testar 1–2 novas hipóteses por ciclo sem medo de errar.',
                        presets: [
                            { label: '🔴 Zona Estagnada (10%)', values: { ExperimentosDocumentados: 1, TotalIniciativasCiclo: 10 } },
                            { label: '🟡 Começando (30%)', values: { ExperimentosDocumentados: 3, TotalIniciativasCiclo: 10 } },
                            { label: '🟢 Cultura Aprendizagem (60%)', values: { ExperimentosDocumentados: 6, TotalIniciativasCiclo: 10 } }
                        ],
                        variables: [
                            { id: 'ExperimentosDocumentados', name: 'Experimentos com aprendizado (sucesso ou falha)', defaultValue: 4, min: 0, max: 12, step: 1 },
                            { id: 'TotalIniciativasCiclo', name: 'Total de ações/mudanças no trimestre', defaultValue: 10, min: 2, max: 15, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'ExperimentosDocumentados', min: 0, max: 10, step: 1 },
                        evalFn: (v) => v.TotalIniciativasCiclo > 0 ? Math.min(100, (v.ExperimentosDocumentados / v.TotalIniciativasCiclo) * 100) : 0,
                        liveEquationFn: (v, r) => `(${v.ExperimentosDocumentados} experimentos ÷ ${v.TotalIniciativasCiclo} ações) × 100% = ${Math.round(r)}% de cultura experimental`,
                        noteFn: (v, r) => r >= 50
                            ? `🚀 Cultura de Aprendizado Ativa (${Math.round(r)}%)! Time testa hipóteses seguras e celebra aprendizados.`
                            : r >= 25
                                ? `✅ Em evolução (${Math.round(r)}%): reserve espaço na Celebration Grid para celebrar 1 experimento falho que trouxe ótimo aprendizado!`
                                : `⚠️ Piloto automático (${Math.round(r)}%): medo de errar pode estar travando inovação — comece com 1 micro-experimento seguro!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Management 3.0: Moving Motivators, Celebration Grid & Kudo Cards',
                    feynmanExplanation: {
                        child: 'Cada amigo gosta de um sabor diferente de sorvete (Moving Motivators), gosta de ouvir "obrigado!" quando ajuda (Kudo Cards) e aprende mais quando pode testar receitas novas sem levar bronca se queimar (Celebration Grid)!',
                        teen: 'Management 3.0 é tratar o time como um ecossistema vivo, não como máquinas: você descobre o que motiva cada um nas 10 cartas CHAMPFROGS e celebra o aprendizado de todo experimento!',
                        college: 'O Management 3.0 (Jurgen Appelo) aplica teoria da complexidade à liderança de pessoas através de ferramentas práticas de motivação intrínseca (CHAMPFROGS / Moving Motivators), reconhecimento horizontal (Kudo Cards) e aprendizagem organizacional (Celebration Grid).',
                        expert: 'Utilizar Moving Motivators como simulador de impacto de mudanças ("se mudarmos para remoto/híbrido, quais cartas sobem ou descem para você?") antecipa resistências emocionais ocultas e personaliza planos de retenção.'
                    },
                    mentalModels: [
                        {
                            title: 'Acrônimo CHAMPFROGS (Os 10 Motivadores Intrínsecos)',
                            analogy: 'O mesmo anúncio de mudança motiva um colega (Liberdade sobe!) e assusta outro (Ordem desce!) — conhecer o mapa evita choques invisíveis.',
                            mapping: [
                                { source: 'C · H · A · M · P', target: 'Curiosidade · Honra · Aceitação · Maestria · Poder', explanation: 'Impulso por aprender, ética, pertencimento, excelência e influência.' },
                                { source: 'F · R · O · G · S', target: 'Liberdade · Relação · Ordem · Meta · Status', explanation: 'Impulso por autonomia, conexões, estabilidade, propósito e reconhecimento.' },
                                { source: 'Subir / Descer Cartas', target: 'Simular Impacto de Uma Mudança', explanation: 'Revela em 5 min como uma reorganização afeta cada pessoa.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Motivação intrínseca vence cenoura e porrete', explanation: 'Trabalho criativo exige autonomia, maestria e propósito (Daniel Pink).', whyItMatters: 'Sustenta engajamento alto no longo prazo.' },
                        { principle: 'Reconhecimento horizontal multiplica moral', explanation: 'Kudo Cards entre colegas são mais autênticos e frequentes que elogios hierárquicos.', whyItMatters: 'Fortalece laços na squad.' },
                        { principle: 'Não celebre só acertos — celebre aprendizados', explanation: 'Boas práticas que dão certo são esperadas; experimentos bem pensados que falham ensinam ouro.', whyItMatters: 'Base da Celebration Grid.' }
                    ],
                    problemContext: {
                        theProblem: 'Líderes não entendiam por que pessoas talentosas desengajavam mesmo com bons salários e por que ninguém ousava experimentar coisas novas.',
                        theOldWay: 'Tratar motivação apenas com bônus anual e punir qualquer erro de tentativa.',
                        theSolution: 'Aplicar Moving Motivators nos 1:1s, Kudo Wall contínuo e Celebration Grid nas Retrospectivas.',
                        paradigmShift: 'De "gerenciar pessoas por controle e bônus" para "energizar pessoas e cultivar aprendizado seguro".'
                    },
                    mechanics: [
                        {
                            phase: '1. Rodar Moving Motivators em 20 Minutos (1:1 ou Time)',
                            description: '1) Ordene as 10 cartas da mais importante (esquerda) à menos (direita); 2) Escolha uma mudança recente/futura; 3) Mova p/ cima o que melhora e p/ baixo o que piora → converse!',
                            technicalDetails: 'Excelente também no onboarding de novos membros junto ao Personal Map (mapa mental pessoal).',
                            codeOrConfigExample: 'CHAMPFROGS: Curiosity · Honor · Acceptance · Mastery · Power · Freedom · Relatedness · Order · Goal · Status'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Desenvolvedor sênior recusou promoção para gestão e começou a se desmotivar',
                            inputs: [
                                { name: 'Dinâmica', value: 'Moving Motivators (1:1 de 25 min)' },
                                { name: 'Top 3 dele', value: 'Maestria, Curiosidade, Liberdade' },
                                { name: 'Últimos dele', value: 'Poder e Status' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Ordenar CHAMPFROGS', action: 'Ficou cristalino que Poder/Status estavam no fim e Maestria/Curiosidade no topo!', result: 'Alinhamento instantâneo' },
                                { step: '2. Desenhar Trilha Y (Staff)', action: 'Criaram desafio técnico de arquitetura + mentoria sem gestão burocrática de pessoas.', result: '3 cartas do topo subiram!' },
                                { step: '3. Abrir Kudo Wall no Time', action: 'Colegas passaram a reconhecer suas mentorias toda sexta no Slack.', result: 'Engajamento voltou a 100%!' }
                            ],
                            finalOutput: 'Talento crítico retido sem gastar 1 real extra — apenas alinhando o trabalho aos motivadores reais!',
                            businessImpact: 'Evitou custo de reposição de dev sênior e elevou nível técnico da squad.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Celebration Grid significa comemorar erros de descuido ou falta de teste.', reality: 'A Celebration Grid separa claramente **Erros** (descuido — onde não se celebra) de **Experimentos** (hipóteses conscientes — onde celebramos o aprendizado!).', howToAvoid: 'Explique sempre a diferença entre negligência e experimento controlado.' }
                    ],
                    expertNuances: [
                        { nuance: 'Personal Maps no Início de Squads Remotas', scenario: 'Time remoto trabalha junto há 6 meses mas quase não se conhece como seres humanos.', expertApproach: 'Rode **Personal Maps** (mapa mental de 6 ramos: Casa, Hobbies, Valores, Trabalho, Amigos, Metas) em duplas de 15 min — cria conexão humana instantânea que eleva a confiança em conflitos futuros!' }
                    ],
                    activeRecall: [
                        { question: 'Quais são as 3 colunas da Celebration Grid (Management 3.0) e em qual delas mora o maior aprendizado?', hint: 'Erros, Práticas e...', answer: '**Erros**, **Práticas** e **Experimentos**. O maior aprendizado (a zona de celebração!) mora na coluna **Experimentos** — tanto quando dão certo quanto quando falham.' },
                        { question: 'Como o Moving Motivators ajuda a prever reações a uma grande mudança na empresa?', hint: 'Mover cartas para cima ou para baixo.', answer: 'Após ordenar os 10 motivadores (CHAMPFROGS), cada pessoa move para cima o que a mudança **fortalece** e para baixo o que ela **ameaça**, revelando riscos ocultos antes de implementar.' }
                    ]
                }
            },
            {
                id: 'tf-mod-remota-sense',
                title: 'Facilitação Remota de Alta Energia & Sensemaking de Conflitos',
                executiveSummary: 'Como eliminar a "fadiga de Zoom", manter atenção e participação em workshops 100% remotos e usar Sensemaking para mediar conflitos complexos sem tomar partido.',
                didacticExplanation: 'Transportar uma reunião presencial de 3 horas para o Teams/Zoom é receita garantida de câmeras fechadas e gente respondendo e-mail no segundo monitor. Facilitação remota de elite usa blocos curtos (≤50 min), interação a cada 7–10 min, pausas reais e quadros visuais compartilhados.',
                coreUseCases: [
                    'Conduzir workshops remotos ou híbridos onde todos participam de verdade (não só os presenciais).',
                    'Mediar impasses tensos entre áreas usando visualização neutra e Sensemaking.',
                    'Combinar preparação assíncrona (antes da call) com decisão síncrona (na call).'
                ],
                implementationBottlenecks: [
                    'Reuniões híbridas onde quem está na sala presencial esquece quem está na chamada remota.',
                    'Maratonas de 2 horas seguidas sem intervalo (queda drástica de atenção após 45–50 min).'
                ],
                successMetrics: [
                    'Interação ativa de todos a cada 7–10 min no board/chat/voz.',
                    'Pausas de 10 min respeitadas a cada 50 min de workshop remoto.'
                ],
                tradeOffs: [
                    { factor: 'Híbrido "Remote-First" (Todos no Notebook/Miro) vs. Sala Física Dominante', advantage: 'Coloca remotos e presenciais em pé de igualdade total no mesmo quadro visual.', disadvantage: 'Exige que pessoas na sala usem seus laptops/microfones de forma organizada.' }
                ],
                failureCases: [
                    { scenario: 'Workshop híbrido usou post-its de papel na parede da sala e os 4 remotos não conseguiam ler nada.', failureReason: 'Desenhou para o presencial deixando remotos como cidadãos de 2ª classe.', prevention: 'Regra de ouro do híbrido: **se 1 pessoa está remota, TODOS usam o quadro digital (Miro/Mural)!**' }
                ],
                readinessChecklist: [
                    { check: 'Nosso workshop remoto tem uma interação planejada a cada 7–10 minutos?', rationale: 'Mantém energia cognitiva e evita multitarefa no segundo monitor.' },
                    { check: 'Se o encontro passa de 60 min, há pausa real de 10 min na pauta?', rationale: 'Cérebro remoto fadiga 2× mais rápido olhando para telas.' }
                ],
                antipatterns: [
                    'Ler slides densos por 40 minutos seguidos no Zoom e perguntar "alguma dúvida?" no fim.'
                ],
                expertInsights: [
                    'A regra **50/10** da facilitação remota: a cada **50 minutos** de foco intenso, dê **10 minutos reais** longe da tela (com música e timer regressivo) — a produtividade da segunda hora dobra!'
                ],
                metricFormulas: [
                    {
                        name: 'Índice de Fadiga Remota (Duração Sem Pausa × Tamanho da Call)',
                        formulaExpression: '((MinSemPausa ÷ 60) × 55) + ((PessoasCall ÷ 20) × 45)  (máx 100%)',
                        unit: '% risco fadiga',
                        explanation: 'Estima o risco de desconexão, câmeras apagadas e multitarefa numa sessão remota com base no tempo corrido sem pausa e no tamanho da sala sem breakout rooms.',
                        applicationContext: 'Use ao planejar workshops online para definir o ponto exato de pausa (≤50 min) e quebra em subgrupos!',
                        presets: [
                            { label: '🟢 Bloco Enxuto (35m · 6 pessoas)', values: { MinSemPausa: 35, PessoasCall: 6 } },
                            { label: '🟡 Atenção (60m · 12 pessoas)', values: { MinSemPausa: 60, PessoasCall: 12 } },
                            { label: '🔴 Fadiga Severa (110m · 20 pessoas)', values: { MinSemPausa: 110, PessoasCall: 20 } }
                        ],
                        variables: [
                            { id: 'MinSemPausa', name: 'Minutos contínuos sem pausa real', defaultValue: 50, min: 15, max: 120, step: 5 },
                            { id: 'PessoasCall', name: 'Pessoas juntas na mesma sala (sem breakouts)', defaultValue: 10, min: 3, max: 30, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'MinSemPausa', min: 15, max: 120, step: 15 },
                        evalFn: (v) => Math.min(100, ((v.MinSemPausa / 60) * 55) + ((v.PessoasCall / 20) * 45)),
                        liveEquationFn: (v, r) => `Tempo (${Math.round((v.MinSemPausa / 60) * 55)}%) + Sala (${Math.round((v.PessoasCall / 20) * 45)}%) = ${Math.round(r)}% de fadiga`,
                        noteFn: (v, r) => r <= 50
                            ? `✅ Energia protegida (${Math.round(r)}%)! Bloco enxuto com ótimo espaço de participação.`
                            : r <= 75
                                ? `⚠️ Fadiga crescendo (${Math.round(r)}%): encaixe uma pausa de 10 min ou quebre em breakout rooms de 4–5 pessoas!`
                                : `🚨 Alerta de Zoom Fatigue (${Math.round(r)}%)! Metade da sala já está no WhatsApp — divida em blocos de 45–50 min + pausa!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Facilitação Remota de Alta Energia & Sensemaking de Conflitos',
                    feynmanExplanation: {
                        child: 'Assistir aula na tela por 2 horas sem levantar dá sono em qualquer um! Quando o facilitador faz perguntas rápidas, usa desenhos coloridos e dá recreio de 10 minutos, todo mundo fica ligado.',
                        teen: 'Sensemaking é juntar as peças do quebra-cabeça quando ninguém entende direito o que tá acontecendo — você coloca todas as visões no quadro sem julgar até o padrão aparecer na frente de todo mundo.',
                        college: 'A facilitação remota eficaz combina engenharia de atenção (regra 50/10, micro-interações a cada 7–10 min, preparo assíncrono e igualdade híbrida) com Sensemaking coletivo (Karl Weick) para transformar ambiguidade e conflito em significado compartilhado.',
                        expert: 'Ao mediar conflitos complexos remotamente, externalizar as tensões em um artefato neutro compartilhado (Miro/Mural) desloca o confronto de "pessoa contra pessoa" para "todos juntos olhando o problema no quadro".'
                    },
                    mentalModels: [
                        {
                            title: 'O Quadro como Terceiro Ponto Neutro (Mediação Visual)',
                            analogy: 'Quando duas pessoas discutem olhando uma para a outra, vira duelo; quando olham juntas para um mapa na parede, viram parceiras resolvendo um quebra-cabeça!',
                            mapping: [
                                { source: 'Duelo frente a frente', target: 'Discussão verbal sem visualização', explanation: 'Ativa ego, interrupções e memória seletiva.' },
                                { source: 'Mapa compartilhado na tela', target: 'Quadro Visual de Sensemaking', explanation: 'Externaliza fatos, interesses e riscos de forma neutra.' },
                                { source: 'Pausa estratégica + Breakout', target: 'Regulação Emocional Remota', explanation: 'Esfria ânimos e devolve clareza cognitiva.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Se 1 está remoto, todos operam remote-first', explanation: 'Garante equidade de participação em reuniões híbridas.', whyItMatters: 'Evita exclusão silenciosa de quem está online.' },
                        { principle: 'Assíncrono prepara; síncrono decide', explanation: 'Enviar contexto 24h antes libera o tempo ao vivo para debate e decisão.', whyItMatters: 'Corta 40% da duração das reuniões.' },
                        { principle: 'Desacordo sobre posições esconde interesses comuns', explanation: 'Sensemaking investiga "o que ambos queremos proteger?" (ex.: estabilidade E velocidade).', whyItMatters: 'Destrava soluções ganha-ganha.' }
                    ],
                    problemContext: {
                        theProblem: 'Workshops remotos de 2 horas terminavam com câmeras fechadas, silêncio e conflitos não resolvidos entre áreas.',
                        theOldWay: 'Replicar palestras presenciais no Zoom falando sem parar por 90 minutos.',
                        theSolution: 'Blocos 50/10, interação a cada 7–10 min, leitura assíncrona prévia e mediação visual de Sensemaking.',
                        paradigmShift: 'De "call cansativa de transmissão unilateral" para "espaço visual interativo de construção coletiva".'
                    },
                    mechanics: [
                        {
                            phase: '1. Protocolo Remoto 3×3 (Antes · Durante · Depois)',
                            description: 'Antes: vídeo/doc de 3 min assíncrono + link do board testado. Durante: Check-in 5m + interação a cada 8m + pausa 10m a cada 50m. Depois: foto das decisões + donos em 1h.',
                            technicalDetails: 'Use um "Co-facilitador de Bastidores" em salas >15 pessoas para cuidar do chat, breakout rooms e timer.',
                            codeOrConfigExample: 'Checklist Remoto:\n✅ Regra 50/10  ✅ Interação a cada 8 min  ✅ Se 1 remoto = Miro p/ todos  ✅ Co-facilitador (>15 pessoas)'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Workshop remoto de 3 horas para destravar conflito crônico entre Produto e Infraestrutura',
                            inputs: [
                                { name: 'Participantes', value: '14 pessoas (7 Produto + 7 Infra)' },
                                { name: 'Clima Inicial', value: 'Tenso e defensivo' },
                                { name: 'Formato', value: '3 blocos de 50m + 10m pausa' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Pré-trabalho Assíncrono', action: 'Cada lado postou seus 3 maiores desafios no Miro 24h antes.', result: 'Economia de 40 min na call' },
                                { step: '2. Sensemaking em Duplas Mistas', action: 'Pares 1 Produto + 1 Infra mapearam o que tinham em comum (ambos queriam zero incidente + entrega!).', result: 'Tensão derreteu em 20 min' },
                                { step: '3. Acordos Visuais + Pausa 50/10', action: 'Fecharam 3 políticas explícitas de deploy + janela de manutenção.', result: 'ROTI 4,7 / 5!' }
                            ],
                            finalOutput: 'Conflito de 6 meses resolvido em 1 manhã remota com 100% de câmeras abertas e 3 acordos reais!',
                            businessImpact: 'Deploys 2× mais rápidos e colaboração genuína entre Produto e Infra.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Obrigar todo mundo a ligar a câmera por decreto resolve o engajamento remoto.', reality: 'Câmera ligada sem interação real só aumenta a fadiga; o que gera engajamento é ter voz ativa em tarefas curtas no quadro.', howToAvoid: 'Convide câmeras abertas no Check-in mas conquiste atenção com micro-interações envolventes a cada 8 min.' }
                    ],
                    expertNuances: [
                        { nuance: 'Escuta Silenciosa + Chat Waterfall', scenario: 'Sempre que você faz uma pergunta no Zoom, a mesma pessoa responde em 2 segundos.', expertApproach: 'Use **Chat Waterfall**: *"Escrevam sua resposta no chat mas NÃO apertem Enter ainda... 3, 2, 1, ENTER!"* — 15 respostas autênticas aparecem ao mesmo tempo sem ancoragem!' }
                    ],
                    activeRecall: [
                        { question: 'Qual é a regra de ouro para reuniões híbridas (parte presencial, parte remota)?', hint: 'Igualdade de acesso ao quadro.', answer: 'Se houver **pelo menos 1 pessoa remota**, **todos operam Remote-First** usando o mesmo quadro digital compartilhado (Miro/Mural) para ninguém ficar excluído.' },
                        { question: 'Como funciona a técnica "Chat Waterfall" na facilitação remota?', hint: 'Escrever sem apertar Enter.', answer: 'Todos escrevem a resposta no chat em silêncio e **enviam juntos na contagem 3-2-1** — eliminando o viés de ancoragem e trazendo 100% das vozes ao mesmo tempo.' }
                    ]
                }
            }
        ]
    };
})();
