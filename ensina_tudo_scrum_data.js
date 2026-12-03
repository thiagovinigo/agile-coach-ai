// Conteúdo Completo de Imersão "Ensina-Tudo" para Scrum Guide 2020 (Piloto Oficial em #scrum)
(function () {
    window.ENSINA_TUDO_DATA = window.ENSINA_TUDO_DATA || {};

    window.ENSINA_TUDO_DATA['scrum-view'] = {
        subject: 'Scrum Guide 2020 (Schwaber & Sutherland)',
        icon: '🔵',
        accent: '#2563eb',
        foundationsTitle: 'Arquitetura Oficial 3-3-5-3 + 5 Valores (Todos Listados)',
        overview: 'O Scrum é um framework leve e propositalmente incompleto que ajuda pessoas, times e organizações a gerar valor por meio de soluções adaptativas para problemas complexos — apoiado no Empirismo, no Lean Thinking e nos 5 Valores Humanos.',
        philosophy: 'Scrum não é uma metodologia prescritiva nem fábrica de reuniões: ele torna visível a eficácia relativa do seu produto e da sua forma de trabalhar em ciclos curtos (Sprints), para que o próprio Scrum Team inspecione evidências reais e se adapte continuamente.',
        foundations: [
            {
                category: '🏛️ 3 Pilares Empíricos + 5 Valores (Todos)',
                color: '#2563eb', bg: '#eff6ff',
                items: [
                    { name: 'Pilar 1 · Transparência', description: 'Processo e trabalho emergente 100% visíveis para quem faz e quem recebe.' },
                    { name: 'Pilar 2 · Inspeção', description: 'Checagem frequente dos artefatos rumo às metas para detectar desvios cedo.' },
                    { name: 'Pilar 3 · Adaptação', description: 'Ajuste imediato do produto ou processo assim que algo foge do aceitável.' },
                    { name: 'Valor 1 · Comprometimento', description: 'Dedicação genuína a alcançar as metas e apoiar uns aos outros.' },
                    { name: 'Valor 2 · Foco', description: 'Concentrar energia no trabalho da Sprint para maximizar progresso real.' },
                    { name: 'Valor 3 · Abertura', description: 'Franqueza sobre o trabalho e os desafios sem esconder problemas.' },
                    { name: 'Valor 4 · Respeito', description: 'Reconhecer cada membro como pessoa capaz e independente.' },
                    { name: 'Valor 5 · Coragem', description: 'Fazer a coisa certa e enfrentar problemas difíceis no Dia 2 (não no Dia 10).' }
                ]
            },
            {
                category: '👥 3 Responsabilidades + 3 Artefatos/Compromissos',
                color: '#059669', bg: '#ecfdf5',
                items: [
                    { name: 'Resp. 1 · Product Owner (1 pessoa)', description: 'Maximiza o valor do produto e ordena o Product Backlog com autoridade real.' },
                    { name: 'Resp. 2 · Scrum Master', description: 'Responde pela eficácia do Scrum, remove impedimentos e treina autogestão.' },
                    { name: 'Resp. 3 · Developers', description: 'Todos que criam o Incremento utilizável (devs, QA, UX, dados) em 1 único Scrum Team (≤10).' },
                    { name: 'Artefato 1 · Product Backlog → Product Goal', description: 'Lista viva ordenada guiada pela estrela-guia de longo prazo do produto.' },
                    { name: 'Artefato 2 · Sprint Backlog → Sprint Goal', description: 'Por quê + O quê + Como da Sprint guiados por um objetivo único coerente.' },
                    { name: 'Artefato 3 · Increment → Definition of Done', description: 'Degrau utilizável verificado; sem atender a DoD, não nasce Incremento!' }
                ]
            },
            {
                category: '🔁 Os 5 Eventos Oficiais (Todos com Timebox)',
                color: '#7c3aed', bg: '#f5f3ff',
                items: [
                    { name: '1. The Sprint (≤ 1 mês)', description: 'Container fixo onde ideias viram valor; nova Sprint começa imediatamente após a anterior.' },
                    { name: '2. Sprint Planning (máx. 8h / mês)', description: 'Responde 3 tópicos: 1) Por quê (Sprint Goal) · 2) O quê · 3) Como.' },
                    { name: '3. Daily Scrum (15 min fixos)', description: 'Evento dos Developers para inspecionar rumo ao Sprint Goal e adaptar plano de 24h.' },
                    { name: '4. Sprint Review (máx. 4h / mês)', description: 'Inspecionar o Incremento real com stakeholders e adaptar o Product Backlog.' },
                    { name: '5. Sprint Retrospective (máx. 3h / mês)', description: 'Inspecionar pessoas, processos, ferramentas e DoD e planejar melhorias concretas.' }
                ]
            }
        ],
        essentialTools: [
            'Quadro Scrum (Sprint Goal no Topo)', 'Walk the Board (Direita → Esquerda)', 'Definition of Done Visível',
            'Refinamento Contínuo (3C’s + INVEST + BDD)', 'Burndown / Burnup Real', 'Retros Vivas (Starfish, Sailboat, TRIZ, 15% Solutions)',
            'Checklist Anti-Zombie Scrum', 'Planning Poker / Fatiamento Vertical'
        ],
        expertTips: [
            'Regra de ouro da virada 2020: acabou o "Time de Desenvolvimento" separado — PO, Scrum Master e Developers são UM único Scrum Team sem hierarquia interna.',
            'Em Sprints menores (1 ou 2 semanas), Planning, Review e Retro ficam proporcionalmente menores — mas a Daily Scrum permanece SEMPRE em 15 minutos!',
            'Se um item não satisfaz 100% da Definition of Done, ele NÃO pode ser apresentado na Sprint Review nem contado como entregue.',
            'Daily Scrum não é relatório de status para o chefe: leia o quadro da direita para a esquerda ("pare de começar e comece a terminar!").'
        ],
        modules: [
            // =================================================================
            // MÓDULO 1 — EMPIRISMO, 5 VALORES & SCRUM TEAM 2020
            // =================================================================
            {
                id: 'scrum-mod-empirismo',
                title: 'Empirismo, Os 5 Valores & 1 Único Scrum Team (Virada 2020)',
                executiveSummary: 'Por que o Scrum funciona em ambientes complexos: decisões baseadas em fatos observados (Transparência, Inspeção e Adaptação), sustentadas por Segurança Psicológica (5 Valores) e operadas por um único time multifuncional e auto-gerenciável.',
                didacticExplanation: 'Projetos complexos falham quando tentamos prever todos os detalhes com 6 meses de antecedência. O Scrum substitui o controle preditivo pelo Controle de Processo Empírico: tornamos o trabalho real transparente, inspecionamos com frequência nos 5 eventos e adaptamos imediatamente. Em 2020, o Scrum Guide eliminou os subtimes ("nós vs. eles") unindo Product Owner, Scrum Master e Developers em um único Scrum Team de até 10 pessoas.',
                coreUseCases: [
                    'Desenvolvimento de produtos digitais evolutivos onde requisitos e tecnologia mudam com o aprendizado.',
                    'Equipes travadas por silos ("negócio joga especificação por cima do muro para TI").',
                    'Times que sofrem com falta de transparência e só descobrem atrasos na véspera da entrega.'
                ],
                implementationBottlenecks: [
                    'Cultura punitiva onde pessoas escondem impedimentos por medo (matando os 5 Valores e a Transparência).',
                    'Product Owner sem autonomia real ("comitê" ou mero anotador de pedidos de diretores).',
                    'Scrum Team grande demais (16+ pessoas) ou sem habilidades-chave (dependendo de QA/UX externos).'
                ],
                successMetrics: [
                    'Bloqueios expostos no Dia 1–2 em vez de escondidos até o fim da Sprint.',
                    'Incrementos utilizáveis chegando a usuários reais a cada 1–2 semanas.',
                    'Decisões de backlog reordenadas com base em evidência real de uso na Review.'
                ],
                tradeOffs: [
                    { factor: 'Sprints Curtas (1–2 semanas)', advantage: 'Feedback ultra rápido, risco limitado a poucos dias e adaptação ágil.', disadvantage: 'Exige disciplina para fatiar histórias pequenas e automação mínima de testes/deploy.' },
                    { factor: '1 Único Scrum Team Auto-gerenciável', advantage: 'Fim dos silos internos, comunicação direta e dono coletivo do valor.', disadvantage: 'Exige maturidade da liderança para abandonar microgerenciamento de tarefas.' },
                    { factor: 'Framework Propositalmente Incompleto', advantage: 'Flexibilidade para acoplar BDD, Kanban/WIP, CI/CD e métricas conforme a realidade.', disadvantage: 'Times imaturos podem sentir falta de "receita pronta" e cair no improviso.' }
                ],
                failureCases: [
                    { scenario: 'Time fazia todas as cerimônias há 1 ano mas o produto nunca crescia em adoção.', failureReason: 'Inspeção sem Adaptação: o backlog continuava congelado num roadmap anual sem reagir aos feedbacks da Review.', prevention: 'Exigir que cada Sprint Review termine com adaptação real e visível do Product Backlog.' },
                    { scenario: 'Developers escondiam atrasos na Daily dizendo "tudo verde" até sexta-feira explodir tudo.', failureReason: 'Ausência de Segurança Psicológica (Coragem, Abertura e Respeito) — erros eram punidos.', prevention: 'Liderança e Scrum Master agradecem publicamente quem traz risco cedo e atacam causas no processo.' }
                ],
                readinessChecklist: [
                    { check: 'Nosso Product Owner é UMA única pessoa física com autoridade reconhecida para ordenar o backlog?', rationale: 'Comitês de PO paralisam decisões e diluem responsabilidade pelo valor.' },
                    { check: 'O Scrum Team tem ≤10 pessoas e reúne todas as habilidades necessárias para fechar um Incremento?', rationale: 'Dependências externas constantes quebram o ritmo da Sprint.' },
                    { check: 'Todos no time sabem os 5 Valores e têm segurança para sinalizar um bloqueio sem medo?', rationale: 'Sem segurança psicológica, a Transparência morre e o Empirismo vira teatro.' }
                ],
                antipatterns: [
                    'Manter "PO vs. Time de TI" como dois times separados com metas conflitantes.',
                    'Transformar o Scrum Master em gerente que distribui tarefas e cobra status individual.',
                    'Inspecionar métricas apenas para caçar culpados em vez de adaptar o sistema.'
                ],
                expertInsights: [
                    'Transparência sem Coragem e Respeito gera o "Efeito Melancia": tudo verde por fora no dashboard, mas vermelho por dentro!',
                    'O Scrum Guide 2020 trocou "auto-organizável" por "auto-gerenciável": o time decide quem, o quê e como dentro da Sprint.'
                ],
                metricFormulas: [
                    {
                        name: 'Custo do Risco por Comprimento do Ciclo de Feedback',
                        formulaExpression: 'Semanas × Pessoas × 5 dias × Custo/Dia',
                        unit: 'R$ em risco',
                        explanation: 'Calcula quanto dinheiro da equipe fica investido no escuro antes de o cliente validar um Incremento real. Quanto mais longa a espera entre feedbacks, maior o prejuízo se o rumo estiver errado.',
                        applicationContext: 'Use para convencer liderança/negócio sobre o valor financeiro de Sprints curtas (1–2 semanas) com Incrementos reais na mão de stakeholders.',
                        presets: [
                            { label: '🟢 Sprint Curta (1 sem)', values: { SemanasCiclo: 1, Pessoas: 7, CustoDiario: 800 } },
                            { label: '🟢 Sprint Padrão (2 sem)', values: { SemanasCiclo: 2, Pessoas: 7, CustoDiario: 800 } },
                            { label: '🟡 Ciclo Mensal (4 sem)', values: { SemanasCiclo: 4, Pessoas: 7, CustoDiario: 800 } },
                            { label: '🔴 Cascata (12 sem)', values: { SemanasCiclo: 12, Pessoas: 7, CustoDiario: 800 } }
                        ],
                        variables: [
                            { id: 'SemanasCiclo', name: 'Duração do Ciclo até Feedback Real (semanas)', defaultValue: 2, min: 1, max: 12, step: 1 },
                            { id: 'Pessoas', name: 'Tamanho do Scrum Team (pessoas)', defaultValue: 7, min: 3, max: 10, step: 1 },
                            { id: 'CustoDiario', name: 'Custo Médio/Pessoa/Dia (R$)', defaultValue: 800, min: 400, max: 2000, step: 100 }
                        ],
                        chartConfig: { varyingVariableId: 'SemanasCiclo', min: 1, max: 12, step: 1 },
                        evalFn: (v) => v.SemanasCiclo * v.Pessoas * 5 * v.CustoDiario,
                        liveEquationFn: (v, r) => `${v.SemanasCiclo} sem × ${v.Pessoas} pessoas × 5 dias × R$ ${v.CustoDiario.toLocaleString('pt-BR')} = R$ ${Math.round(r).toLocaleString('pt-BR')}`,
                        noteFn: (v, r) => v.SemanasCiclo <= 2
                            ? `✅ Risco controlado! Em ${v.SemanasCiclo} semana(s), o time aprende cedo limitando a exposição a R$ ${r.toLocaleString('pt-BR')}.`
                            : v.SemanasCiclo <= 4
                                ? `⚠️ Atenção: esperar ${v.SemanasCiclo} semanas coloca R$ ${r.toLocaleString('pt-BR')} sem validação real — avalie encurtar para 2 semanas.`
                                : `🚨 Exposição crítica! Esperar ${v.SemanasCiclo} semanas sem feedback arrisca R$ ${r.toLocaleString('pt-BR')} antes da primeira validação!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Empirismo, Os 5 Valores & 1 Único Scrum Team (Virada 2020)',
                    feynmanExplanation: {
                        child: 'Imagine cozinhar uma sopa nova: você não espera 3 horas para provar no final! Você prova um pouquinho a cada 10 minutos (Inspeção) e coloca mais sal se precisar (Adaptação) com todo mundo da cozinha ajudando junto!',
                        teen: 'É igual jogar um game difícil em equipe: em vez de decorar um plano gigante de 2 horas que dá errado no minuto 1, vocês jogam rodadas curtas, veem o que deu certo no replay e ajustam a tática juntos sem ficar botando culpa um no outro.',
                        college: 'O Scrum aplica o Controle de Processo Empírico (Transparência, Inspeção e Adaptação) em problemas complexos de alta incerteza. Na revisão 2020, PO, Scrum Master e Developers atuam como uma única unidade coesa e auto-gerenciável (≤10 pessoas) sustentada pelos 5 Valores.',
                        expert: 'Em domínios complexos (Cynefin), a correlação causa-efeito só emerge retrospectivamente. O Scrum reduz o horizonte de risco a um timebox fixo (The Sprint), acoplando segurança psicológica (5 Valores) como pré-condição estrutural para integridade dos artefatos empíricos.'
                    },
                    mentalModels: [
                        {
                            title: 'A Navegação por GPS vs. Mapa de Papel Fixo',
                            analogy: 'Em estrada com trânsito imprevisível, você recalcula a rota a cada cruzamento em vez de seguir um papel impresso ontem.',
                            mapping: [
                                { source: 'Mapa atualizado com trânsito real', target: 'Transparência', explanation: 'Se o GPS esconder congestionamentos, qualquer rota calculada estará errada.' },
                                { source: 'Olhar o painel a cada trecho', target: 'Inspeção (Os 5 Eventos)', explanation: 'Checagem leve e recorrente sem precisar parar o carro toda hora.' },
                                { source: 'Recalcular o desvio na hora', target: 'Adaptação', explanation: 'Inspecionar o engarrafamento e continuar entrando nele é desperdício puro.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Incerteza não se resolve com mais papel, e sim com feedback real', explanation: 'Em sistemas complexos, o cliente só descobre metade do que precisa quando vê algo funcionando.', whyItMatters: 'Incrementos curtos valem 10x mais que especificações de 80 páginas.' },
                        { principle: 'Sem confiança, os dados são maquiados', explanation: 'Pessoas com medo escondem atrasos e problemas técnicos até ser tarde demais.', whyItMatters: 'Os 5 Valores não são "bonitinhos": são engenharia básica de Transparência.' },
                        { principle: 'Um único time elimina passagens de bastão', explanation: 'Quando PO, SM e Developers compartilham o mesmo objetivo, desaparece o "minha parte eu fiz".', whyItMatters: 'Acelera decisões e eleva qualidade do produto de ponta a ponta.' }
                    ],
                    problemContext: {
                        theProblem: 'Projetos tradicionais em cascata passavam 9 meses planejando e construindo para descobrir no lançamento que o mercado já tinha mudado.',
                        theOldWay: 'Dividir áreas em silos rígidos (Analistas → Devs → QAs → Operações) seguindo um cronograma fixo que punia desvios.',
                        theSolution: 'Unir todas as habilidades em 1 único Scrum Team multifuncional operando ciclos empíricos curtos com metas claras.',
                        paradigmShift: 'De "seguir um plano preditivo à risca" para "aprender mais rápido que a incerteza entregando Incrementos reais".'
                    },
                    mechanics: [
                        {
                            phase: '1. Estruturar o Scrum Team Único (≤10 pessoas)',
                            description: 'Reúna 1 PO, 1 SM e Developers multifuncionais focados em um mesmo produto sem hierarquia interna.',
                            technicalDetails: 'QA, UX, Dados e Engenharia são todos Developers no Scrum Guide 2020.',
                            codeOrConfigExample: 'Scrum Team (7 pessoas) = 1 PO (Valor) + 1 SM (Eficácia) + 5 Developers (Dev + QA + UX)'
                        },
                        {
                            phase: '2. Blindar os 3 Pilares no Dia a Dia',
                            description: 'Quadro público atualizado + inspeção nos 5 eventos + permissão explícita para adaptar o plano.',
                            technicalDetails: 'Combine o acordo: "Sinalizar bloqueio no Dia 2 é atitude de Coragem — esconder até o Dia 9 quebra o time."'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Squad travada por silos entre Negócio (PO externo) e TI (6 devs + 2 QAs)',
                            inputs: [
                                { name: 'Tamanho', value: '9 pessoas (separadas em 3 silos)' },
                                { name: 'Ciclo anterior', value: '6 semanas até cliente ver algo' },
                                { name: 'Retrabalho', value: '35% das entregas devolvidas' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Unificar Scrum Team', action: 'PO e QAs entraram na mesma cadência e acordos do time único.', result: 'Fim dos muros internos' },
                                { step: '2. Reduzir Sprint p/ 2 sem', action: 'Definiram Sprint Goal claro e Review quinzenal com usuários.', result: 'Feedback 3x mais cedo' },
                                { step: '3. Praticar os 5 Valores', action: 'Estabeleceram transparência de bloqueios já no Dia 2.', result: 'Zero surpresas na sexta' }
                            ],
                            finalOutput: 'Retrabalho caiu de 35% para 8% e entregas prontas dobraram em 3 Sprints!',
                            businessImpact: 'Redução drástica de desperdício e aumento direto da confiança dos stakeholders.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'O Product Owner é o chefe dos Developers e o Scrum Master é o secretário.', reality: 'Não existe hierarquia dentro do Scrum Team: são 3 responsabilidades complementares jogando juntas.', howToAvoid: 'Faça um acordo explícito de responsabilidades no kickoff do time.' },
                        { misconception: 'Auto-gerenciável significa que o time não precisa dar satisfação nem ter metas.', reality: 'Autogestão opera DENTRO de limites claros: Product Goal, Sprint Goal e Definition of Done.', howToAvoid: 'Deixe metas e critérios de qualidade visíveis no topo do quadro.' }
                    ],
                    expertNuances: [
                        { nuance: 'Scrum Team com 15+ pessoas', scenario: 'A empresa vai colocando mais devs no mesmo Scrum esperando entregar mais rápido.', expertApproach: 'O Scrum Guide recomenda ≤10 pessoas. Se crescer demais, divida em 2 Scrum Teams coesos compartilhando o mesmo Product Goal, Product Backlog e Product Owner!' }
                    ],
                    activeRecall: [
                        { question: 'Qual foi a principal mudança sobre papéis/time no Scrum Guide 2020?', hint: 'Pense em "Time de Desenvolvimento" vs. unidade única.', answer: 'Eliminou o subtime "Time de Desenvolvimento": agora **PO, Scrum Master e Developers** formam **UM único Scrum Team** auto-gerenciável de até 10 pessoas, sem hierarquia interna.' },
                        { question: 'Por que sem os 5 Valores o Empirismo quebra na prática?', hint: 'Conecte Segurança Psicológica ao pilar de Transparência.', answer: 'Porque sem **Comprometimento, Foco, Abertura, Respeito e Coragem**, as pessoas escondem atrasos e problemas por medo, destruindo a **Transparência** e tornando Inspeção e Adaptação inúteis.' }
                    ]
                }
            },

            // =================================================================
            // MÓDULO 2 — OS 5 EVENTOS & SAUDÁVEL VS ZOMBIE SCRUM
            // =================================================================
            {
                id: 'scrum-mod-eventos',
                title: 'Os 5 Eventos Oficiais & Antídoto Contra Zombie Scrum',
                executiveSummary: 'Como rodar The Sprint, Planning (3 tópicos), Daily (15m Walk the Board), Review (produto vivo) e Retrospectiva (experimentos concretos) sem cair na armadilha do "Zombie Scrum" e da mini-cascata na sexta-feira.',
                didacticExplanation: 'Os 5 eventos existem para criar regularidade e MINIMIZAR reuniões desnecessárias fora do Scrum. Cada evento é uma oportunidade formal de inspecionar e adaptar um artefato específico. Quando o time faz os ritos no piloto automático (Daily como fila de status, Review em PowerPoint, Em Progresso lotado), nasce o Zombie Scrum.',
                coreUseCases: [
                    'Tirar a Daily Scrum do marasmo das 3 perguntas robóticas e focar em fechar cards.',
                    'Transformar a Sprint Planning de uma maratona exaustiva em um alinhamento focado no Sprint Goal.',
                    'Garantir que a Retrospectiva gere melhorias reais em vez de listas de reclamações.'
                ],
                implementationBottlenecks: [
                    'Itens chegam crus na Planning (sem refinamento prévio), travando o time por horas.',
                    'Gestores transformando a Daily em prestação de contas individual de 40 minutos.',
                    'Coluna "Em Progresso" lotada levando tudo para "90% pronto" no último dia da Sprint.'
                ],
                successMetrics: [
                    'Daily Scrum consistentemente ≤15 min conduzida pelos Developers (direita → esquerda).',
                    'Entregas fechando ao longo de toda a Sprint (não só na sexta-feira final).',
                    'Pelo menos 1 melhoria de Retrospectiva efetivamente concluída na Sprint seguinte.'
                ],
                tradeOffs: [
                    { factor: 'Daily "Walk the Board" (Direita → Esquerda)', advantage: 'Foca no fluxo e em fechar itens quase prontos antes de abrir novos.', disadvantage: 'Exige que o quadro esteja atualizado antes da Daily.' },
                    { factor: 'Review com Software Vivo + Usuários', advantage: 'Feedback genuíno que evita construir features erradas.', disadvantage: 'Expõe imediatamente se algo não ficou realmente pronto (DoD).' },
                    { factor: 'Timeboxes Rígidos', advantage: 'Protege o tempo de construção e força objetividade nas decisões.', disadvantage: 'Exige preparação prévia (Refinamento) para não estourar o relógio.' }
                ],
                failureCases: [
                    { scenario: 'Daily durava 45 minutos todos os dias e os devs odiavam a reunião.', failureReason: 'Virava debate técnico profundo de 2 pessoas enquanto outras 6 assistiam passivas.', prevention: 'Cronômetro de 15 min + técnica "Estacionamento" (assuntos profundos ficam para logo após a Daily só com os envolvidos).' },
                    { scenario: 'Tudo ficava "em teste" na quinta à tarde e 60% da Sprint escorregava (carry-over).', failureReason: 'Mini-cascata interna + excesso de WIP (cada dev abrindo 3 itens ao mesmo tempo).', prevention: 'Limitar WIP dentro da Sprint (1 item por pessoa) e fatiar histórias para fechar nos Dias 3–4.' }
                ],
                readinessChecklist: [
                    { check: 'A Sprint Planning sempre começa pelo Tópico 1 ("Por quê esta Sprint é valiosa?" → Sprint Goal)?', rationale: 'Sem Sprint Goal, o time vira apenas uma fábrica desconexa de tickets.' },
                    { check: 'A Daily Scrum dura 15 min fixos e olha os cards da direita para a esquerda?', rationale: 'Elimina relatório de status e acelera fechamento de Incrementos.' },
                    { check: 'A Retrospectiva termina com 1–2 experimentos pequenos com dono visíveis no próximo Sprint Backlog?', rationale: 'Garante adaptação real ciclo após ciclo.' }
                ],
                antipatterns: [
                    'Fazer Sprint Review só com slides de PowerPoint sem demonstrar produto real funcionando.',
                    'Alterar escopo no meio da Sprint colocando em risco o Sprint Goal.',
                    'Cancelar a Retrospectiva "porque estamos atrasados" — é exatamente quando o time mais precisa dela!'
                ],
                expertInsights: [
                    'Timebox é TETO máximo, não meta de gasto: se a Planning de 2 semanas fechou bem em 2 horas, encerre e vá construir!',
                    'Se >50% dos itens só ficam prontos nos últimos 2 dias da Sprint, você está rodando uma mini-cascata disfarçada de Scrum.'
                ],
                metricFormulas: [
                    {
                        name: 'Calculadora de Timeboxes Oficiais & Foco da Sprint',
                        formulaExpression: 'Planning (2h/s) + Dailies (1,25h/s) + Review (1h/s) + Retro (0,75h/s)',
                        unit: 'h em eventos',
                        explanation: 'Calcula o teto máximo oficial dos 4 eventos do Scrum Guide 2020 proporcional à duração da Sprint (ex.: Sprint de 4 sem = 8h Planning, 5h Dailies de 15m/dia, 4h Review e 3h Retro = 20h em 160h totais).',
                        applicationContext: 'Use para derrubar o mito de que "Scrum tem reunião demais" — mesmo usando 100% do teto máximo, sobram ~88% da Sprint livres para construir valor!',
                        presets: [
                            { label: '⚡ Sprint 1 sem', values: { Semanas: 1 } },
                            { label: '🟢 Sprint 2 sem (Mais comum)', values: { Semanas: 2 } },
                            { label: '🔵 Sprint 3 sem', values: { Semanas: 3 } },
                            { label: '🏛️ Sprint 4 sem (Máx. Guia)', values: { Semanas: 4 } }
                        ],
                        variables: [
                            { id: 'Semanas', name: 'Duração da Sprint (semanas)', defaultValue: 2, min: 1, max: 4, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'Semanas', min: 1, max: 4, step: 1 },
                        evalFn: (v) => (v.Semanas * 2) + (v.Semanas * 5 * 0.25) + (v.Semanas * 1) + (v.Semanas * 0.75),
                        liveEquationFn: (v, h) => {
                            const p = v.Semanas * 2, d = (v.Semanas * 1.25).toFixed(2).replace('.', ','), rv = v.Semanas * 1, rt = (v.Semanas * 0.75).toFixed(2).replace('.', ',');
                            return `Planning ${p}h + Dailies ${d}h + Review ${rv}h + Retro ${rt}h = ${h.toFixed(1).replace('.', ',')}h (de ${v.Semanas * 40}h totais)`;
                        },
                        noteFn: (v, h) => {
                            const pct = Math.round((h / (v.Semanas * 40)) * 100);
                            return `✅ Apenas ~${pct}% do tempo máximo da Sprint vai para cerimônias — sobram ${100 - pct}% (${(v.Semanas * 40 - h).toFixed(1).replace('.', ',')}h) livres para foco e entrega!`;
                        }
                    }
                ],
                mastery: {
                    moduleTitle: 'Os 5 Eventos Oficiais & Antídoto Contra Zombie Scrum',
                    feynmanExplanation: {
                        child: 'Toda semana o time tem 4 paradas combinadas: combinar a missão (Planning), bater um papo rapidinho de 15 min todo dia (Daily), mostrar o brinquedo pronto (Review) e ver como brincar ainda melhor na próxima (Retro)!',
                        teen: 'Os 5 eventos são o ritmo de treino de um time: planeja o jogo, alinha rápido todo dia sem enrolar, joga pra valer mostrando resultado e assiste ao replay pra melhorar — sem perder tempo em reuniões inúteis.',
                        college: 'The Sprint é o container fixo que engloba Planning (Por quê/O quê/Como), Daily Scrum (15m fixos dos Developers), Sprint Review (inspeção do Incremento + adaptação do Product Backlog) e Sprint Retrospective (melhoria de processo/DoD).',
                        expert: 'Cada evento do Scrum possui um alvo formal de inspeção-adaptação e um timebox estrito que substitui reuniões ad-hoc. Quando os eventos são mantidos mecanicamente sem empoderamento, WIP baixo ou stakeholders reais, degeneram em Zombie Scrum.'
                    },
                    mentalModels: [
                        {
                            title: 'Batimento Cardíaco (Cadência Empírica)',
                            analogy: 'Um coração saudável bate num ritmo regular constante — nem parado nem em arritmia caótica.',
                            mapping: [
                                { source: 'Ciclo completo do batimento', target: 'The Sprint (≤1 mês)', explanation: 'Cria cadência previsível; termina uma, começa imediatamente a outra.' },
                                { source: 'Alinhamento de 15 min no vestiário', target: 'Daily Scrum (Walk the Board)', explanation: 'Rápido, tático e dos próprios jogadores para fechar jogadas hoje.' },
                                { source: 'Replay pós-jogo', target: 'Sprint Retrospective', explanation: 'Gera 1–2 ajustes táticos reais para o próximo jogo.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Eventos do Scrum existem para REDUZIR reuniões, não multiplicar', explanation: 'Cadência previsível elimina dezenas de calls de "me passa status".', whyItMatters: 'Protege blocos longos de foco profundo dos Developers.' },
                        { principle: 'Pare de começar e comece a terminar', explanation: 'Fechar 1 história 100% pronta no Dia 3 vale mais que 5 histórias 80% prontas no Dia 9.', whyItMatters: 'Walk the Board na Daily elimina a mini-cascata na sexta-feira.' },
                        { principle: 'Inspeção de produto ≠ inspeção de processo', explanation: 'Review olha o PRODUTO com stakeholders; Retro olha o TIME/PROCESSO com segurança.', whyItMatters: 'Misturar as duas estraga ambas as conversas.' }
                    ],
                    problemContext: {
                        theProblem: 'Times viviam em reuniões infinitas de status enquanto os projetos acumulavam trabalho inacabado até o último minuto.',
                        theOldWay: 'Reuniões semanais de 2 horas reportando planilhas de % concluído para gerentes.',
                        theSolution: 'Cadência enxuta de 5 eventos com timeboxes claros, Walk the Board na Daily e Review com produto real.',
                        paradigmShift: 'De "reportar status para cima" para "colaborar horizontalmente para entregar Incrementos prontos".'
                    },
                    mechanics: [
                        {
                            phase: '1. Sprint Planning em 3 Blocos (Por quê → O quê → Como)',
                            description: 'Sempre comece definindo o Sprint Goal antes de puxar qualquer card.',
                            technicalDetails: 'Tópico 1 (20%): Por quê/Sprint Goal · Tópico 2 (40%): O quê cabe · Tópico 3 (40%): Como executar.',
                            codeOrConfigExample: 'Sprint Goal: "Permitir pagamento via Pix com confirmação instantânea no app"'
                        },
                        {
                            phase: '2. Daily Scrum Walk the Board (15 min fixos)',
                            description: 'Leia o quadro da direita para a esquerda começando por Revisão/QA → Em Progresso → A Fazer.',
                            technicalDetails: 'Se surgir debate técnico longo, diga "vamos estacionar para as 09:16 só eu e você" e proteja o timebox.'
                        },
                        {
                            phase: '3. Review + Retro de Alta Retenção',
                            description: 'Review com software rodando + feedback no Product Backlog; Retro fechando com 1 experimento com dono.',
                            technicalDetails: 'Alterne dinâmicas de Retro (Starfish, Sailboat, TRIZ, 15% Solutions) para evitar piloto automático.'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Resgatando uma Squad em "Zombie Scrum" (carry-over de 65% por Sprint)',
                            inputs: [
                                { name: 'Daily anterior', value: '38 min (fila de status)' },
                                { name: 'WIP na Sprint', value: '18 cards abertos p/ 6 devs' },
                                { name: 'Carry-over', value: '65% escorregando p/ próxima' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Sprint Goal Único', action: 'Passaram a abrir a Planning cravando 1 frase clara no topo do board.', result: 'Foco compartilhado' },
                                { step: '2. Daily Walk the Board + WIP', action: 'Cronômetro de 15m direita→esquerda e máx. 1 card/dev.', result: 'Daily caiu p/ 12 min' },
                                { step: '3. Review Viva + 1 Ação Retro', action: 'Aboliram slides na Review e levaram 1 ação real da Retro no backlog.', result: 'Carry-over caiu p/ 14%' }
                            ],
                            finalOutput: 'Entregas concluídas dentro da DoD saltaram de 35% para 86% em 3 Sprints!',
                            businessImpact: 'Time mais leve, stakeholders participativos e previsibilidade restaurada.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Em Sprint de 1 semana a Daily Scrum cai para 5 minutos.', reality: 'FALSO! A Daily Scrum é SEMPRE de 15 minutos, independentemente da duração da Sprint.', howToAvoid: 'Reduza proporcionalmente Planning, Review e Retro, mas mantenha 15 min cravados na Daily.' },
                        { misconception: 'O Scrum Master precisa facilitar e falar em todas as Dailies.', reality: 'A Daily é um evento DOS DEVELOPERS — o SM ensina o time a conduzi-la sozinho.', howToAvoid: 'Faça rodízio entre os Developers na condução do quadro.' }
                    ],
                    expertNuances: [
                        { nuance: 'Quando cancelar uma Sprint?', scenario: 'Mudança radical de mercado ou decisão estratégica torna o Sprint Goal completamente inútil no Dia 4.', expertApproach: 'Apenas o Product Owner tem autoridade para cancelar uma Sprint — e isso é raríssimo porque Sprints já são curtas. Se cancelar, itens prontos (DoD) são revisados e o resto volta ao Product Backlog.' }
                    ],
                    activeRecall: [
                        { question: 'Quais são os 3 tópicos obrigatórios da Sprint Planning no Scrum Guide 2020?', hint: 'Um deles foi adicionado oficialmente na versão 2020.', answer: '1) **Por quê** esta Sprint é valiosa? (crava o Sprint Goal) · 2) **O quê** pode ser feito nesta Sprint? · 3) **Como** o trabalho selecionado será realizado?' },
                        { question: 'Qual a duração da Daily Scrum em uma Sprint de 2 semanas?', hint: 'Atenção à exceção da regra de proporcionalidade!', answer: 'Continua sendo **15 minutos fixos**! Apenas Planning, Review e Retro encurtam proporcionalmente em Sprints menores.' }
                    ]
                }
            },

            // =================================================================
            // MÓDULO 3 — 3 ARTEFATOS, 3 COMPROMISSOS & QUANDO ESCOLHER SCRUM
            // =================================================================
            {
                id: 'scrum-mod-artefatos',
                title: '3 Artefatos, 3 Compromissos (DoD) & Scrum vs. Kanban vs. Scrumban',
                executiveSummary: 'O casamento oficial do Guia 2020 (Product Backlog→Product Goal · Sprint Backlog→Sprint Goal · Increment→DoD) e os critérios práticos para saber quando usar Scrum, Kanban ou Scrumban.',
                didacticExplanation: 'No Scrum Guide 2020, cada um dos 3 artefatos ganhou um Compromisso oficial que reforça foco e transparência mensurável. A Definition of Done (DoD) é o selo inegociável de qualidade: trabalho "quase pronto" volta para o Product Backlog. E saber escolher entre Scrum (ciclos planejáveis), Kanban (fluxo contínuo volátil) e Scrumban (híbrido) evita forçar Scrum onde ele não encaixa.',
                coreUseCases: [
                    'Acabar com a síndrome do "pronto no meu PC" impondo uma Definition of Done real.',
                    'Alinhar expectativas entre PO e Developers sobre Product Goal, Sprint Goal e critérios de qualidade.',
                    'Decidir de forma técnica se uma squad deve operar com Scrum, Kanban ou Scrumban.'
                ],
                implementationBottlenecks: [
                    'Definition of Done genérica no Confluence que ninguém checa antes de mover o card para "Done".',
                    'Forçar Scrum em time de sustentação/suporte onde 70% das demandas são urgências diárias.',
                    'Fatiar histórias por camada técnica (Front / Back / QA) em vez de fatias verticais de valor.'
                ],
                successMetrics: [
                    '100% dos Incrementos apresentados na Review atendendo à Definition of Done.',
                    'Queda consistente de bugs escapando para produção após endurecer a DoD.',
                    'Alinhamento claro do time sabendo explicar o Product Goal e o Sprint Goal em 1 frase.'
                ],
                tradeOffs: [
                    { factor: 'Scrum (Ciclos Fixos)', advantage: 'Cadência protegida, foco forte no Sprint Goal e ritmo claro de aprendizado.', disadvantage: 'Sofre quando chegam muitas interrupções urgentes diárias que quebram o plano.' },
                    { factor: 'Kanban (Fluxo Contínuo)', advantage: 'Absorve repriorizações no Commitment Point sem quebrar Sprints.', disadvantage: 'Sem disciplina de Limite de WIP e cadências, pode perder ritmo de entrega.' },
                    { factor: 'Scrumban (Híbrido)', advantage: 'Combina Limite de WIP e Replenishment sob demanda com Review e Retro.', disadvantage: 'Exige clareza de políticas para não virar "nem Scrum nem Kanban".' }
                ],
                failureCases: [
                    { scenario: 'Time entregava 10 histórias por Sprint, mas toda release tinha 25 bugs críticos.', failureReason: 'Definition of Done fraca (não incluía testes automatizados nem validação de critérios BDD).', prevention: 'Evoluir a DoD a cada Retrospectiva fechando as brechas por onde bugs escapam.' },
                    { scenario: 'Time de suporte N2 tentou rodar Sprints de 2 semanas e quebrava o Sprint Backlog toda terça-feira.', failureReason: 'Escolha errada de abordagem para fila altamente volátil.', prevention: 'Migrar esse serviço para Kanban (com Classes de Serviço e SLE) ou Scrumban.' }
                ],
                readinessChecklist: [
                    { check: 'Nosso Product Backlog tem um Product Goal único e visível no topo?', rationale: 'Dá norte estratégico para decidir o que entra e o que é descartado.' },
                    { check: 'Nossa Definition of Done tem 5–8 critérios objetivos colados ao lado da coluna Concluído?', rationale: 'Garante transparência real de qualidade e elimina o "90% pronto".' },
                    { check: 'Confirmamos que <30% da nossa demanda são urgências imprevistas (cenário ideal para Scrum)?', rationale: 'Se >40% são urgências diárias, Kanban ou Scrumban atendem muito melhor.' }
                ],
                antipatterns: [
                    'Criar "Sprint de Estabilização / Hardening" só para consertar bugs que deveriam estar na DoD.',
                    'Contabilizar Story Points de itens inacabados ("fizemos 80%, conta 4 pontos").',
                    'Usar Scrum como religião obrigatória até em filas de atendimento imediato.'
                ],
                expertInsights: [
                    'Múltiplos Incrementos podem nascer e ir para produção DENTRO da mesma Sprint — a Sprint Review nunca é um portão burocrático de deploy!',
                    'Se o time usa Scrum, ainda pode (e deve!) usar Limite de WIP dentro do Sprint Backlog para fechar itens mais cedo.'
                ],
                metricFormulas: [
                    {
                        name: 'Taxa de Fechamento na DoD vs. WIP Paralelo na Sprint',
                        formulaExpression: '100% − (WIP/Dev − 1) × 24%  (piso: 20%)',
                        unit: '% concluído (DoD)',
                        explanation: 'Cada item paralelo extra além de 1 por Developer custa ~24% em troca de contexto, bloqueios e filas de revisão — derrubando drasticamente o percentual de Incrementos realmente fechados na Definition of Done.',
                        applicationContext: 'Use na Sprint Planning ou Retrospectiva para combinar um limite saudável de itens simultâneos dentro da Sprint e eliminar o "tudo 90% pronto".',
                        presets: [
                            { label: '🟢 Foco Total (1 item/dev)', values: { WipPorPessoa: 1 } },
                            { label: '🟢 Saudável (1,5 itens/dev)', values: { WipPorPessoa: 1.5 } },
                            { label: '🟡 Atenção (2,5 itens/dev)', values: { WipPorPessoa: 2.5 } },
                            { label: '🔴 Caos Paralelo (4 itens/dev)', values: { WipPorPessoa: 4 } }
                        ],
                        variables: [
                            { id: 'WipPorPessoa', name: 'Itens Em Progresso por Developer', defaultValue: 1.5, min: 1, max: 4, step: 0.5 }
                        ],
                        chartConfig: { varyingVariableId: 'WipPorPessoa', min: 1, max: 4, step: 0.5 },
                        evalFn: (v) => Math.max(20, 100 - (v.WipPorPessoa - 1) * 24),
                        liveEquationFn: (v, r) => {
                            const extra = Number((v.WipPorPessoa - 1).toFixed(1));
                            const perda = Math.round(extra * 24);
                            return `100% − (${String(v.WipPorPessoa).replace('.', ',')} − 1) × 24% = 100% − ${perda}% = ${Math.round(r)}%`;
                        },
                        noteFn: (v, r) => v.WipPorPessoa <= 1.5
                            ? `🚀 Excelente foco! Com ${String(v.WipPorPessoa).replace('.', ',')} item/dev, ~${Math.round(r)}% das entregas fecham limpas dentro da DoD!`
                            : v.WipPorPessoa <= 2.5
                                ? `⚠️ Atenção: tocar ${String(v.WipPorPessoa).replace('.', ',')} itens simultâneos já reduz o fechamento na DoD para ~${Math.round(r)}%.`
                                : `🚨 Risco crítico de "90% pronto"! Com ${String(v.WipPorPessoa).replace('.', ',')} itens/dev, apenas ~${Math.round(r)}% chegam prontos na DoD — acione Swarming!`
                    }
                ],
                mastery: {
                    moduleTitle: '3 Artefatos, 3 Compromissos (DoD) & Scrum vs. Kanban vs. Scrumban',
                    feynmanExplanation: {
                        child: 'Imagine construir uma cidade de Lego: a foto na caixa é o Product Goal, a casinha que vamos montar hoje é o Sprint Goal, e a regra de "não pode faltar telhado nem porta" é a Definition of Done!',
                        teen: 'Cada lista do Scrum tem uma "promessa oficial" pra ninguém enrolar: Backlog do Produto promete o Objetivo do Produto; Backlog da Sprint promete a Meta da Sprint; e o Incremento promete passar 100% no checklist de qualidade (DoD).',
                        college: 'Os 3 artefatos do Scrum (Product Backlog, Sprint Backlog, Increment) são ancorados em 3 Compromissos (Product Goal, Sprint Goal, Definition of Done) para maximizar transparência e foco. Quando a demanda é volátil e contínua, Kanban ou Scrumban superam o ciclo fechado da Sprint.',
                        expert: 'Os Commitments introduzidos no Scrum Guide 2020 formalizam critérios objetivos de alinhamento estratégico (Product Goal), coerência tática (Sprint Goal) e integridade técnica (DoD). A escolha entre Scrum, Kanban e Scrumban deve ser guiada por variabilidade de demanda, custo de transação de replanejamento e perfil de Cost of Delay.'
                    },
                    mentalModels: [
                        {
                            title: 'Casamento dos 3 Artefatos (Âncoras de Transparência)',
                            analogy: 'Um artefato sem compromisso é só uma lista de papel; o compromisso diz o que significa "sucesso".',
                            mapping: [
                                { source: 'Product Backlog', target: 'Product Goal', explanation: 'Estrela-guia de médio prazo: um objetivo por vez antes de abrir o próximo.' },
                                { source: 'Sprint Backlog', target: 'Sprint Goal', explanation: 'Coerência da Sprint: dá flexibilidade de escopo preservando o resultado.' },
                                { source: 'Increment', target: 'Definition of Done (DoD)', explanation: 'Selo de qualidade: item fora da DoD volta ao Product Backlog.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Qualidade não é negociável para "bater prazo"', explanation: 'Cortar testes hoje gera 3x mais lentidão na próxima Sprint (Débito Técnico).', whyItMatters: 'A Definition of Done protege a velocidade sustentável do produto.' },
                        { principle: 'Board Scrum reseta; Board Kanban flui', explanation: 'Scrum foca no compromisso de uma Sprint; Kanban foca em fluxo contínuo perpétuo.', whyItMatters: 'Escolher o modelo errado para sua demanda gera atrito toda semana.' },
                        { principle: 'Fatia vertical vence camada horizontal', explanation: 'Uma história pequena funcionando de ponta a ponta gera feedback real; só banco de dados não.', whyItMatters: 'Permite nascer Incrementos utilizáveis dentro de qualquer Sprint.' }
                    ],
                    problemContext: {
                        theProblem: 'Times entregavam "itens concluídos" que ainda precisavam de 2 semanas de QA e correção antes de ir para o cliente.',
                        theOldWay: 'Chamar código na branch do dev de "pronto" e empurrar testes para uma fase separada no fim do trimestre.',
                        theSolution: 'Formalizar a Definition of Done como compromisso oficial do Incremento e entregar fatias verticais testadas a cada Sprint.',
                        paradigmShift: 'De "pronto pra mim (dev)" para "utilizável em produção atendendo 100% da DoD".'
                    },
                    mechanics: [
                        {
                            phase: '1. Escrever uma Definition of Done Objetiva',
                            description: 'Defina 5–8 critérios binários (Sim/Não) que todo item deve passar.',
                            technicalDetails: 'Se a organização já tiver padrões mínimos (segurança/LGPD), a DoD do time parte deles e pode ir além.',
                            codeOrConfigExample: 'DoD do Time:\n[x] Code Review aprovado  [x] Testes unit./integração verdes\n[x] Critérios BDD validados  [x] Zero bugs críticos  [x] Pronto p/ deploy'
                        },
                        {
                            phase: '2. Aplicar Critério Objetivo Scrum vs. Kanban vs. Scrumban',
                            description: 'Meça a taxa de urgências não planejadas nas últimas 4 semanas.',
                            technicalDetails: '<25% imprevistos → Scrum · 25–45% misto → Scrumban · >45% fila volátil → Kanban.'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Eliminando a "Sprint de Testes" com uma Definition of Done real',
                            inputs: [
                                { name: 'Bugs por release', value: '22 defeitos críticos' },
                                { name: 'DoD anterior', value: '"Código mergeado em Dev"' },
                                { name: 'Tempo até produção', value: '6 semanas (3 Sprints)' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Co-criar DoD', action: 'Time definiu 6 critérios obrigatórios incluindo BDD e automação.', result: 'Qualidade explícita' },
                                { step: '2. Fatiar Menor (INVEST)', action: 'Histórias passaram a caber em 2–3 dias com QA desde o Dia 1.', result: 'Incremento já na 1ª sem' },
                                { step: '3. Revisar na Retro', action: 'Cada bug escapado gerou 1 reforço na DoD e nos testes.', result: 'Bugs caíram p/ 3' }
                            ],
                            finalOutput: 'Bugs críticos caíram 86% (22 → 3) e entregas passaram a ir para produção toda Sprint!',
                            businessImpact: 'Fim das "Sprints de estabilização" e aumento imediato da satisfação dos clientes.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Podemos mostrar na Sprint Review o que está "quase pronto" só para dar satisfação.', reality: 'Pelo Scrum Guide, trabalho fora da DoD NÃO é um Incremento e volta para o Product Backlog.', howToAvoid: 'Fatie menor para fechar itens 100% prontos cedo e seja transparente sobre o que não fechou.' }
                    ],
                    expertNuances: [
                        { nuance: 'Múltiplos Scrum Teams no mesmo Produto', scenario: '3 squads desenvolvem juntas o mesmo aplicativo.', expertApproach: 'Todas compartilham o MESMO Product Backlog, o MESMO Product Goal e aderem juntas a uma Definition of Done mínima comum para garantir um Incremento integrado único!' }
                    ],
                    activeRecall: [
                        { question: 'Quais são os 3 Artefatos do Scrum e seus 3 respectivos Compromissos oficiais (2020)?', hint: 'Cada artefato tem 1 compromisso único.', answer: '**Product Backlog → Product Goal** · **Sprint Backlog → Sprint Goal** · **Increment → Definition of Done (DoD)**.' },
                        { question: 'O que acontece se um item do Sprint Backlog NÃO atender à Definition of Done no fim da Sprint?', hint: 'Ele pode ir para a Review como Incremento?', answer: 'Ele **NÃO nasce como Incremento**, não pode ser liberado nem apresentado como concluído na Review — retorna ao **Product Backlog** para futura consideração.' }
                    ]
                }
            }
        ]
    };
})();
