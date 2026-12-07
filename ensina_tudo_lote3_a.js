// Dados Oficiais de Imersão "Ensina-Tudo Studio" — Lote 3A: Oráculo Practitioner & Oráculo Specialist (Miro)
(function () {
    window.ENSINA_TUDO_CATALOG = window.ENSINA_TUDO_CATALOG || {};

    // =========================================================================
    // 1. ORÁCULO PRACTITIONER (ACORDOS · 3C's/INVEST/DoR/DoD · 4Q · CNV & M3.0)
    // =========================================================================
    window.ENSINA_TUDO_CATALOG['oraculo-practitioner-view'] = {
        themeColor: '#7c3aed',
        icon: '🔮',
        kicker: 'Trilha Estruturada · Acervo Prático de Campo (Oráculo Practitioner · 529 Frames)',
        subject: 'Oráculo Practitioner (Prática Diária de Agile Master)',
        overview: 'O kit de sobrevivência completo do Agile Master / Scrum Master em campo: desde cocriar Acordos de Time e blindar a qualidade das histórias (3C’s, INVEST, DoR/DoD) até diagnosticar times com Assessment 4Q e conduzir conversas difíceis com CNV, Feedback Wrap e GROW.',
        corePhilosophy: 'Um Agile Practitioner excelente não decora slides teóricos — ele tem na ponta dos dedos ferramentas visuais práticas para criar acordos claros, diagnosticar maturidade com evidência e desenvolver pessoas com empatia e firmeza.',
        pillarsTitle: 'Pilares do Oráculo Practitioner',
        pillarsBadge: 'Do Acordo de Time ao Coaching 1:1 (529 Frames Miro)',
        pillars: [
            {
                badge: '🤝 ACORDOS & BACKLOG SAUDÁVEL',
                badgeBg: '#f5f3ff', badgeColor: '#6d28d9',
                items: [
                    { title: 'Acordos de Time (Modelos 01/02/03)', desc: 'Regras vivas cocriadas pelo time cobrindo ritos, comunicação, PRs, horários e conflitos.' },
                    { title: '3C’s & INVEST + BDD', desc: 'Card (lembrete) + Conversation (diálogo) + Confirmation (critérios testáveis).' },
                    { title: 'DoR & DoD Explícitos', desc: 'Fronteiras claras do que entra pronto para refino e do que sai pronto para produção.' }
                ]
            },
            {
                badge: '🩺 DIAGNÓSTICO & RETROS',
                badgeBg: '#eff6ff', badgeColor: '#1d4ed8',
                items: [
                    { title: 'Assessment 4Q & Mapa de Calor', desc: 'Avaliação visual em 4 quadrantes (Pessoas, Processo, Produto, Engenharia).' },
                    { title: 'Diretiva Primária (Norm Kerth)', desc: 'Blindar Retrospectivas contra caça às bruxas: "todos fizeram o melhor que podiam".' },
                    { title: 'Reports Executivos (O/T/E)', desc: 'Comunicar Objetivos, Tendências e Entraves + Matriz Poder × Interesse de Stakeholders.' }
                ]
            },
            {
                badge: '💬 PESSOAS, CNV & COACHING',
                badgeBg: '#ecfdf5', badgeColor: '#047857',
                items: [
                    { title: 'CNV (4 Passos de Rosenberg)', desc: 'Observação sem julgamento → Sentimento → Necessidade → Pedido concreto.' },
                    { title: 'Feedback Wrap (Management 3.0)', desc: 'Contexto + Observações + Emoções + Valor + Sugestão — substitui o "sanduíche falso".' },
                    { title: 'Delegation Poker & GROW/PDI', desc: '7 níveis de delegação + conversas 1:1 estruturadas (Goal, Reality, Options, Will).' }
                ]
            }
        ],
        modules: [
            {
                id: 'op-mod-acordos-dor',
                title: 'Acordos de Time, Histórias 3C’s / INVEST & DoR / DoD',
                executiveSummary: 'Como construir Acordos de Time que realmente saem do papel e blindar a entrada e saída das entregas com 3C’s, INVEST, Definition of Ready (DoR) e Definition of Done (DoD).',
                didacticExplanation: '90% dos conflitos diários de uma squad nascem de expectativas implícitas ("eu achei que você ia testar isso!"). Acordos de Time + DoR + DoD transformam expectativas invisíveis em contratos visuais cocriados pelo próprio grupo.',
                coreUseCases: [
                    'Formação de nova squad ou reinício após entrada/saída de pessoas.',
                    'Acabar com histórias mal escritas entrando na Sprint e entregas inacabadas na Review.',
                    'Estabelecer critérios objetivos para Code Review, horário de foco e escalonamento de bloqueios.'
                ],
                implementationBottlenecks: [
                    'Usar o DoR como "muro burocrático" para recusar trabalho em vez de colaborar no refinamento.',
                    'Escrever Acordos de Time bonitos no Miro e nunca revisá-los nas Retrospectivas.'
                ],
                successMetrics: [
                    'Queda de 60%+ em atritos de comunicação e histórias travadas por falta de clareza.',
                    '100% dos Incrementos cumprindo o checklist de DoD acordado.'
                ],
                tradeOffs: [
                    { factor: 'DoR como Guia Colaborativo vs. Portão Rígido', advantage: 'Como guia, alinha 3 Amigos cedo e reduz retrabalho sem criar burocracia.', disadvantage: 'Como portão rígido, recria o contrato cascata entre PO e Devs.' }
                ],
                failureCases: [
                    { scenario: 'Devs recusavam qualquer história que não tivesse 100% dos detalhes escritos pelo PO no DoR.', failureReason: 'Transformaram DoR em muro defensivo ("passa por baixo da porta").', prevention: 'Reforçar os 3C’s: Card é convite para Conversation — PO e Devs refinam juntos!' }
                ],
                readinessChecklist: [
                    { check: 'Nosso Acordo de Time está visível no board e é revisado a cada 2–3 meses?', rationale: 'Acordo que ninguém lê vira decoração.' },
                    { check: 'DoR e DoD têm no máximo 5–7 critérios objetivos e verificáveis?', rationale: 'Checklists curtos são usados de verdade; listas de 30 itens são ignoradas.' }
                ],
                antipatterns: [
                    'SM escrever o Acordo de Time sozinho e mandar por e-mail.',
                    'Confundir Critérios de Aceite (específicos da história) com DoD (padrão global de qualidade).'
                ],
                expertInsights: [
                    'Diferença cirúrgica: **Critério de Aceite** muda a cada história ("cupom expirado dá erro X"); **DoD** vale para TODAS as histórias ("código revisado, testes automatizados verdes, deployável").'
                ],
                metricFormulas: [
                    {
                        name: 'Índice de Prontidão & Qualidade do Fluxo (DoR + 3C’s)',
                        formulaExpression: '(CriteriosAtendidos ÷ TotalCriterios) × 100%',
                        unit: '% prontidão',
                        explanation: 'Avalia a aderência média das histórias que entram na Sprint aos 6 critérios essenciais (Valor claro, Fatia pequena INVEST, Exemplos BDD, Sem bloqueio externo, Alinhado 3 Amigos e DoD conhecido).',
                        applicationContext: 'Use no início do Refinamento ou na Retrospectiva para diagnosticar por que histórias travam no meio da Sprint.',
                        presets: [
                            { label: '🔴 Entrada no Escuro (33%)', values: { CriteriosAtendidos: 2, TotalCriterios: 6 } },
                            { label: '🟡 Parcial (67%)', values: { CriteriosAtendidos: 4, TotalCriterios: 6 } },
                            { label: '🟢 Prontidão Sólida (100%)', values: { CriteriosAtendidos: 6, TotalCriterios: 6 } }
                        ],
                        variables: [
                            { id: 'CriteriosAtendidos', name: 'Critérios 3C’s / DoR cumpridos antes da Sprint', defaultValue: 5, min: 0, max: 6, step: 1 },
                            { id: 'TotalCriterios', name: 'Total de critérios combinados no DoR', defaultValue: 6, min: 4, max: 8, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'CriteriosAtendidos', min: 0, max: 6, step: 1 },
                        evalFn: (v) => v.TotalCriterios > 0 ? Math.min(100, (v.CriteriosAtendidos / v.TotalCriterios) * 100) : 0,
                        liveEquationFn: (v, r) => `(${v.CriteriosAtendidos} ÷ ${v.TotalCriterios}) × 100% = ${Math.round(r)}% de prontidão`,
                        noteFn: (v, r) => r >= 80
                            ? `✅ Excelente clareza (${Math.round(r)}%)! Baixíssimo risco de surpresas e retrabalho na execução.`
                            : r >= 50
                                ? `⚠️ Atenção (${Math.round(r)}%): faltam alinhamentos dos 3 Amigos — refine cenários BDD antes de puxar!`
                                : `🚨 Entrada no escuro (${Math.round(r)}%)! Alto risco de bloqueios e retrabalho — pare 20 min para conversar nos 3C’s!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Acordos de Time, Histórias 3C’s / INVEST & DoR / DoD',
                    feynmanExplanation: {
                        child: 'Antes de começar uma brincadeira nova no recreio, todo mundo combina as regras juntos ("não vale empurrar, vale pedir tempo") — assim ninguém briga no meio do jogo!',
                        teen: '3C’s significa: o card é só o lembrete (Card), o que importa é o papo rápido pra tirar dúvidas (Conversation) e combinar como vamos testar se ficou bom (Confirmation).',
                        college: 'Os Acordos de Time estabelecem normas explícitas de convivência e fluxo, enquanto 3C’s (Ron Jeffries), INVEST (Bill Wake), DoR e DoD estruturam a qualidade de entrada e saída dos itens do backlog.',
                        expert: 'Combinar Working Agreements evolutivos com políticas leves de DoR (guia de prontidão) e DoD rigoroso (qualidade não-negociável do Incremento) reduz variância de entrega e protege segurança psicológica.'
                    },
                    mentalModels: [
                        {
                            title: 'Os 3C’s como Receita + Conversa na Cozinha + Prova do Prato',
                            analogy: 'Um post-it nunca substitui conversar 10 minutos com quem pediu o prato e combinar o ponto da carne.',
                            mapping: [
                                { source: 'Anotação curta do pedido', target: 'Card (Cartão no Board)', explanation: 'Resumo visual — nunca um livro de 20 páginas.' },
                                { source: 'Papo entre chef e cliente', target: 'Conversation (3 Amigos)', explanation: 'Onde 90% das dúvidas e riscos são resolvidos.' },
                                { source: 'Critério de ponto perfeito', target: 'Confirmation (Critérios BDD + DoD)', explanation: 'Prova objetiva de que está realmente pronto.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'O combinado não sai caro', explanation: 'Regras explícitas cocriadas reduzem 80% dos conflitos interpessoais.', whyItMatters: 'Protege confiança e clareza na squad.' },
                        { principle: 'Conversa vale mais que ticket perfeito', explanation: '3C’s prioriza diálogo vivo sobre documentação unilateral.', whyItMatters: 'Cria entendimento compartilhado real.' },
                        { principle: 'DoD protege o futuro do produto', explanation: 'Relaxar o DoD para "entregar mais rápido" gera dívida técnica e lentidão no mês seguinte.', whyItMatters: 'Qualidade interna sustenta velocidade.' }
                    ],
                    problemContext: {
                        theProblem: 'Times discutiam toda Sprint sobre atrasos em reuniões, PRs parados, histórias vagas e "pronto que não estava testado".',
                        theOldWay: 'Regras tácitas na cabeça do chefe e tickets escritos sem conversa prévia.',
                        theSolution: 'Cocriar Acordos de Time visuais (Modelos 01/02/03 do Oráculo) + DoR leve + DoD rigoroso.',
                        paradigmShift: 'De "expectativas invisíveis que geram atrito" para "acordos explícitos cocriados e revisados pelo time".'
                    },
                    mechanics: [
                        {
                            phase: '1. Facilitar Acordos de Time + DoR/DoD em 60 Minutos',
                            description: 'Divida o board em 6 blocos: Ritos, Comunicação, Code Review, Foco/Horários, DoR (entrada) e DoD (saída). Todos propõem post-its e validam por consentimento.',
                            technicalDetails: 'Use "Polegar para cima / lado / baixo" (Fist of Five) para fechar acordos sem unanimidade travada.',
                            codeOrConfigExample: 'Checklist INVEST: Independent · Negotiable · Valuable · Estimable · Small · Testable'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Squad nova juntando 3 áreas com hábitos diferentes de horário, testes e revisão de código',
                            inputs: [
                                { name: 'Conflito Inicial', value: 'Atrasos + PRs sem revisão' },
                                { name: 'Workshop', value: 'Acordos de Time (60 min)' },
                                { name: 'Artefato Vivo', value: 'Quadro fixado no Miro/Teams' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Co-criar 8 Acordos', action: 'Combinaram "horário nobre de foco 14h–17h" e "revisar PRs todo dia às 9h30".', result: 'Fim das interrupções à tarde' },
                                { step: '2. Fechar DoR & DoD (5 itens)', action: 'Definiram DoD com testes unitários + review + validação PO em HML.', result: 'Bugs em PROD caíram 60%' },
                                { step: '3. Revisar na Retro', action: 'A cada mês ajustam 1 acordo que deixou de fazer sentido.', result: 'Cultura de autonomia viva' }
                            ],
                            finalOutput: 'Alinhamento total em 60 minutos + redução de 60% nos bugs escapados para produção!',
                            businessImpact: 'Aceleração do ramp-up de novas squads de 3 meses para 3 semanas.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Depois de fazer o Acordo de Time no Dia 1, ele nunca mais precisa mudar.', reality: 'O time evolui e o contexto muda — acordos congelados viram regras mortas.', howToAvoid: 'Revise os acordos a cada 6–8 semanas ou sempre que entrar/sair alguém na squad.' }
                    ],
                    expertNuances: [
                        { nuance: 'Acordos por Consentimento (Sociocracia)', scenario: '1 pessoa trava um acordo que 7 pessoas querem testar por buscar perfeição.', expertApproach: 'Pergunte: *"É seguro o suficiente para testar por 2 semanas e revisar na Retro?"* — consentimento destrava experimentos muito melhor que unanimidade!' }
                    ],
                    activeRecall: [
                        { question: 'O que significam os 3C’s de uma User Story (Ron Jeffries)?', hint: 'Cartão, Diálogo e Teste.', answer: '**Card** (lembrete curto no quadro), **Conversation** (diálogo colaborativo para construir entendimento) e **Confirmation** (critérios de aceite testáveis).' },
                        { question: 'Qual a diferença entre Critérios de Aceite e Definition of Done (DoD)?', hint: 'Um é específico do item; o outro é global do produto.', answer: '**Critérios de Aceite** definem regras de negócio específicas de UMA história; **DoD** é o padrão global de qualidade obrigatório para TODOS os Incrementos.' }
                    ]
                }
            },
            {
                id: 'op-mod-assessment-4q',
                title: 'Assessment 4Q, Mapa de Calor & Retrospectivas com Diretiva Primária',
                executiveSummary: 'Como medir a maturidade real de squads sem cair em checklists burocráticos — usando o Assessment 4 Quadrantes (Pessoas, Processo, Produto, Engenharia), Mapa de Calor e Retrospectivas seguras guiadas pela Diretiva Primária.',
                didacticExplanation: 'Melhorar um time no achismo dispersa energia. O Assessment 4Q cria um raio-X visual em 4 dimensões (Pessoas, Processo, Produto e Engenharia) que revela exatamente onde o Mapa de Calor está vermelho — alimentando um plano de evolução trimestral focado.',
                coreUseCases: [
                    'Diagnosticar rapidamente 1 ou 10 squads ao assumir um novo papel de Agile Master/Coach.',
                    'Construir planos de evolução trimestrais alinhados com liderança e time.',
                    'Facilitar Retrospectivas profundas (MasterChef, Barco, Estrela do Mar) sob segurança psicológica.'
                ],
                implementationBottlenecks: [
                    'Transformar o Assessment em "nota escolar" para punir squads com nota baixa.',
                    'Fazer um plano de ação com 18 iniciativas ao mesmo tempo e não concluir nenhuma.'
                ],
                successMetrics: [
                    'Evolução visível no Mapa de Calor entre ciclos trimestrais (vermelho → amarelo → verde).',
                    'Plano de evolução focado em 2–3 ações prioritárias concluídas no trimestre.'
                ],
                tradeOffs: [
                    { factor: 'Autoavaliação Facilitada vs. Auditoria Externa', advantage: 'Autoavaliação gera ownership do próprio time sobre os pontos de melhoria.', disadvantage: 'Exige facilitação habilidosa para evitar autoengano ou notas infladas.' }
                ],
                failureCases: [
                    { scenario: 'Agile Coach aplicou Assessment de 80 perguntas e mandou o ranking das squads para o VP.', failureReason: 'Usou ferramenta de aprendizado como arma de controle — no ciclo seguinte todos mentiram nota 5.', prevention: 'Assessment é espelho para o TIME melhorar; para executivos, mostre apenas tendências sistêmicas agregadas.' }
                ],
                readinessChecklist: [
                    { check: 'Lemos e honramos a Diretiva Primária de Norm Kerth antes de Retrospectivas tensas?', rationale: 'Acalma defesas e muda o foco de "quem errou" para "como melhorar".' },
                    { check: 'Nosso Assessment cobre equilíbrio entre Pessoas, Processo, Produto e Engenharia?', rationale: 'Evita melhorar só cerimônias enquanto a engenharia ou produto afunda.' }
                ],
                antipatterns: [
                    'Avaliar maturidade ágil apenas por "faz Daily? faz Planning?" (checklist de teatro ágil).'
                ],
                expertInsights: [
                    'A **Diretiva Primária** (Norm Kerth): *"Independentemente do que descobrirmos, entendemos e acreditamos verdadeiramente que todos fizeram o melhor trabalho que podiam, dado o que sabiam naquele momento."* — leia em voz alta antes de qualquer Retro difícil!'
                ],
                metricFormulas: [
                    {
                        name: 'Score Consolidado do Assessment 4Q (Mapa de Calor)',
                        formulaExpression: '(Pessoas + Processo + Produto + Engenharia) ÷ 4',
                        unit: '% maturidade 4Q',
                        explanation: 'Calcula o índice equilibrado dos 4 Quadrantes do Oráculo Practitioner (0 a 100 cada). Permite visualizar rapidamente qual quadrante puxa o time para baixo!',
                        applicationContext: 'Use ao fechar o workshop de Assessment 4Q para definir o foco de evolução dos próximos 90 dias.',
                        presets: [
                            { label: '🔴 Fase Inicial (35%)', values: { Pessoas: 40, Processo: 35, Produto: 30, Engenharia: 35 } },
                            { label: '🟡 Desequilibrado (61%)', values: { Pessoas: 75, Processo: 80, Produto: 55, Engenharia: 35 } },
                            { label: '🟢 Squad Madura (85%)', values: { Pessoas: 85, Processo: 85, Produto: 80, Engenharia: 90 } }
                        ],
                        variables: [
                            { id: 'Pessoas', name: 'Q1 · Pessoas & Cultura (0–100)', defaultValue: 70, min: 0, max: 100, step: 5 },
                            { id: 'Processo', name: 'Q2 · Processo & Fluxo (0–100)', defaultValue: 65, min: 0, max: 100, step: 5 },
                            { id: 'Produto', name: 'Q3 · Produto & Valor (0–100)', defaultValue: 55, min: 0, max: 100, step: 5 },
                            { id: 'Engenharia', name: 'Q4 · Engenharia & Qualidade (0–100)', defaultValue: 50, min: 0, max: 100, step: 5 }
                        ],
                        chartConfig: { varyingVariableId: 'Engenharia', min: 0, max: 100, step: 10 },
                        evalFn: (v) => (v.Pessoas + v.Processo + v.Produto + v.Engenharia) / 4,
                        liveEquationFn: (v, r) => `(${v.Pessoas} + ${v.Processo} + ${v.Produto} + ${v.Engenharia}) ÷ 4 = ${Math.round(r)}% consolidado`,
                        noteFn: (v, r) => r >= 75
                            ? `🚀 Alta maturidade (${Math.round(r)}%)! Mantenha equilíbrio nos 4 quadrantes e acelere experimentação.`
                            : r >= 50
                                ? `⚠️ Em evolução (${Math.round(r)}%): ataque primeiro o quadrante mais baixo no Mapa de Calor nos próximos 90 dias!`
                                : `🚨 Base fragilizada (${Math.round(r)}%)! Foque em Segurança Psicológica (Q1) e fluxo básico (Q2) antes de avançar.`
                    }
                ],
                mastery: {
                    moduleTitle: 'Assessment 4Q, Mapa de Calor & Retrospectivas com Diretiva Primária',
                    feynmanExplanation: {
                        child: 'É igual a uma bicicleta com 4 peças importantes (rodas, freio, corrente e guidão): não adianta a corrente brilhar se o pneu estiver furado! O Mapa de Calor mostra exatamente qual peça arrumar primeiro.',
                        teen: 'O Assessment 4Q dá nota de 0 a 100 em 4 áreas do time (Pessoas, Processo, Produto e Engenharia) e pinta um mapa de cores — assim o time não fica chutando no que melhorar!',
                        college: 'O Assessment 4 Quadrantes aplica diagnóstico sistêmico multidimensional (Cultura/Pessoas, Fluxo/Processo, Discovery/Produto e Práticas Técnicas/Engenharia), visualizado via Mapa de Calor para priorizar intervenções de Agile Coaching.',
                        expert: 'Combinar Assessments participativos (4Q) com dados objetivos de fluxo e Retrospectivas protegidas pela Diretiva Primária cria governança evolutiva sem gerar comportamento defensivo (gaming).'
                    },
                    mentalModels: [
                        {
                            title: 'A Lei do Barril de Liebig (A Tábua Mais Curta)',
                            analogy: 'Um barril de madeira só segura água até a altura da tábua MAIS CURTA — não adianta alongar as tábuas que já são altas!',
                            mapping: [
                                { source: 'Tábua mais curta do barril', target: 'Quadrante Vermelho no Mapa de Calor', explanation: 'Gargalo real que limita o resultado do time inteiro.' },
                                { source: 'Nível de água suportado', target: 'Valor real entregue ao cliente', explanation: 'Sobe imediatamente quando você reforça o ponto mais fraco.' },
                                { source: 'Inspeção trimestral do barril', target: 'Reaplicação do Assessment 4Q', explanation: 'Mostra evolução real e qual virou o novo ponto de atenção.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Diagnóstico precede prescrição', explanation: 'Receitar práticas antes de diagnosticar os 4 quadrantes gera rejeição e desperdício.', whyItMatters: 'Foca energia onde o retorno é máximo.' },
                        { principle: 'Equilíbrio vence excelência isolada', explanation: 'Processo 95% com Engenharia 30% continua gerando bugs e atrasos.', whyItMatters: 'Visão holística dos 4Q.' },
                        { principle: 'Sem culpa, o aprendizado acelera', explanation: 'A Diretiva Primária transforma reuniões defensivas em laboratórios de melhoria.', whyItMatters: 'Base de Retrospectivas reais.' }
                    ],
                    problemContext: {
                        theProblem: 'Agile Masters passavam meses aplicando dinâmicas soltas sem conseguir provar evolução concreta das squads.',
                        theOldWay: 'Checklists burocráticos focados só em cerimônias ou planos no achismo.',
                        theSolution: 'Aplicar o Assessment 4Q com o próprio time, gerar o Mapa de Calor e atacar os 2 pontos críticos por trimestre.',
                        paradigmShift: 'De "melhorias soltas no achismo" para "evolução sistêmica guiada por Mapa de Calor nos 4 Quadrantes".'
                    },
                    mechanics: [
                        {
                            phase: '1. Rodar Assessment 4Q + Plano de 90 Dias (90 min)',
                            description: 'Time vota de 1 a 5 nos indicadores de cada quadrante → calcula média e pinta Vermelho/Amarelo/Verde → elege Top 2 ações do trimestre.',
                            technicalDetails: 'Combine o Report Executivo (O/T/E: Objetivos, Tendências, Entraves) para alinhar apoio da liderança nos entraves externos.',
                            codeOrConfigExample: 'Report Executivo O/T/E:\n• O (Objetivos): Onde estamos nos OKRs\n• T (Tendências): Lead Time / Qualidade subindo ou caindo\n• E (Entraves): Onde precisamos de decisão executiva'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Tribo com 4 squads estagnadas sem saber por que a entrega não acelerava',
                            inputs: [
                                { name: 'Q1 Pessoas / Q2 Processo', value: 'Verde (78% e 82%)' },
                                { name: 'Q3 Produto', value: 'Amarelo (55%)' },
                                { name: 'Q4 Engenharia', value: 'Vermelho (34% — zero CI)' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Expor Mapa de Calor', action: 'Mostraram que Processo já era forte, mas Q4 Engenharia travava toda a tribo.', result: 'Foco unânime em Engenharia' },
                                { step: '2. Plano 90 Dias (2 Ações)', action: 'Investiram 20% da capacidade em testes automatizados + pipeline CI.', result: 'Q4 subiu de 34% → 71%' },
                                { step: '3. Report O/T/E p/ Diretor', action: 'Apresentaram evolução do Mapa de Calor + queda de 55% nos bugs.', result: 'Patrocínio executivo ampliado' }
                            ],
                            finalOutput: 'Engenharia saltou de 34% → 71% em 90 dias + queda de 55% nos bugs em produção!',
                            businessImpact: 'Prova concreta do impacto do Agile Coaching em resultados de negócio.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Tentar corrigir todos os 15 itens amarelos e vermelhos do Assessment ao mesmo tempo.', reality: 'Mudança simultânea demais sobrecarrega o time e faz tudo falhar.', howToAvoid: 'Escolha no máximo 2 prioridades por trimestre (Limite de WIP da melhoria contínua!).' }
                    ],
                    expertNuances: [
                        { nuance: 'Matriz Poder × Interesse de Stakeholders', scenario: 'Excelente trabalho na squad é sabotado por um diretor influente que nunca foi envolvido.', expertApproach: 'Mapeie stakeholders na Matriz Poder × Interesse: **Alto Poder + Alto Interesse = Gerenciar de perto** com Report O/T/E quinzenal e convite para Review!' }
                    ],
                    activeRecall: [
                        { question: 'Quais são os 4 Quadrantes avaliados no Assessment 4Q?', hint: 'Os 4 pilares completos de uma squad saudável.', answer: '**Pessoas (Cultura)**, **Processo (Fluxo)**, **Produto (Valor/Discovery)** e **Engenharia (Qualidade Técnica)**.' },
                        { question: 'Qual é o propósito da Diretiva Primária de Norm Kerth nas Retrospectivas?', hint: 'Segurança psicológica vs. caça às bruxas.', answer: 'Estabelecer um ambiente seguro assumindo que **todos fizeram o melhor que podiam** com o conhecimento e recursos da época, focando a energia em melhorar o sistema e não em culpar pessoas.' }
                    ]
                }
            },
            {
                id: 'op-mod-cnv-grow',
                title: 'CNV (4 Passos), Feedback Wrap, Delegation Poker & Coaching GROW',
                executiveSummary: 'A caixa de ferramentas humana do Agile Practitioner para conversas difíceis, feedbacks que realmente desenvolvem pessoas, delegação clara sem microgerenciamento e sessões 1:1 com o modelo GROW.',
                didacticExplanation: 'O "feedback sanduíche" (elogio falso → crítica → elogio falso) cria desconfiança porque todo mundo percebe o truque. Combinar CNV (Observação → Sentimento → Necessidade → Pedido), Feedback Wrap e o modelo GROW transforma conflitos em crescimento genuíno.',
                coreUseCases: [
                    'Dar feedbacks difíceis sem gerar postura defensiva ou ressentimento.',
                    'Alinhar autonomia real entre líderes e times usando os 7 Níveis do Delegation Poker.',
                    'Conduzir conversas de 1:1 e Plano de Desenvolvimento Individual (PDI) usando GROW.'
                ],
                implementationBottlenecks: [
                    'Misturar julgamento pessoal com observação de fato ("você é descompromissado" vs. "nas últimas 3 Dailies você entrou 10 min depois").',
                    'Fazer 1:1 virar relatório de status de tarefas em vez de conversa de desenvolvimento (GROW).'
                ],
                successMetrics: [
                    'Resolução construtiva de conflitos entre pares sem escalar para RH.',
                    'Clareza explícita de autonomia (Delegation Board publicado) reduzindo gargalos de aprovação.'
                ],
                tradeOffs: [
                    { factor: 'Feedback Wrap (M3.0) vs. Feedback Sanduíche', advantage: 'Feedback Wrap é honesto, baseado em fatos e abre diálogo real de melhoria.', disadvantage: 'Exige 3 minutos de preparo para separar fatos objetivos de interpretações emocionais.' }
                ],
                failureCases: [
                    { scenario: 'Líder disse "você tem autonomia total" mas vetou todas as decisões do time na semana seguinte.', failureReason: 'Falta de alinhamento nos 7 níveis do Delegation Poker (era Nível 3 Consultar, não Nível 7 Delegar).', prevention: 'Jogar Delegation Poker sobre as 8 principais decisões da área e publicar o Delegation Board.' }
                ],
                readinessChecklist: [
                    { check: 'No meu próximo feedback, separei claramente FATOS observáveis de julgamentos?', rationale: 'Fatos abrem conversa; julgamentos disparam defesa automática.' },
                    { check: 'Nosso 1:1 termina com um compromisso concreto (W = Will do GROW)?', rationale: 'Sem próximo passo concreto, o 1:1 vira só bate-papo agradável.' }
                ],
                antipatterns: [
                    'Guardar feedback por 6 meses para descarregar tudo na avaliação anual.',
                    'Dar conselhos prontos no 1:1 em vez de fazer boas perguntas (GROW).'
                ],
                expertInsights: [
                    'No Delegation Poker, **Delegar NÃO é binário (0 ou 100%)** — existem **7 níveis graduais** (1 Dizer → 2 Vender → 3 Consultar → 4 Acordar → 5 Aconselhar → 6 Perguntar → 7 Delegar)!'
                ],
                metricFormulas: [
                    {
                        name: 'Índice de Autonomia no Delegation Poker (Nível 1 a 7)',
                        formulaExpression: '((NivelMedio − 1) ÷ 6) × 100%',
                        unit: '% delegação',
                        explanation: 'Converte a média das cartas jogadas no Delegation Poker (1 = Dizer/Comando total até 7 = Delegação plena) em um termômetro claro do grau de empoderamento do time.',
                        applicationContext: 'Use após o workshop de Delegation Poker para visualizar onde a liderança ainda centraliza decisões e planejar a evolução gradual de autonomia.',
                        presets: [
                            { label: '🔴 Comando & Controle (Nível 1,5)', values: { NivelMedio: 1.5 } },
                            { label: '🟡 Consultivo / Acordo (Nível 3,5)', values: { NivelMedio: 3.5 } },
                            { label: '🟢 Empoderamento Alto (Nível 5,5)', values: { NivelMedio: 5.5 } },
                            { label: '🚀 Autonomia Plena (Nível 6,5)', values: { NivelMedio: 6.5 } }
                        ],
                        variables: [
                            { id: 'NivelMedio', name: 'Nível médio no Delegation Board (1 a 7)', defaultValue: 4, min: 1, max: 7, step: 0.5 }
                        ],
                        chartConfig: { varyingVariableId: 'NivelMedio', min: 1, max: 7, step: 0.5 },
                        evalFn: (v) => ((v.NivelMedio - 1) / 6) * 100,
                        liveEquationFn: (v, r) => `((${String(v.NivelMedio).replace('.', ',')} − 1) ÷ 6) × 100% = ${Math.round(r)}% de autonomia delegada`,
                        noteFn: (v, r) => v.NivelMedio >= 5
                            ? `🚀 Alta autonomia (${Math.round(r)}% · Nível ${String(v.NivelMedio).replace('.', ',')})! Líder atua aconselhando/perguntando enquanto o time decide rápido.`
                            : v.NivelMedio >= 3
                                ? `✅ Zona de Colaboração (${Math.round(r)}% · Nível ${String(v.NivelMedio).replace('.', ',')}). Avalie quais decisões já podem subir 1 nível este trimestre!`
                                : `🚨 Alta centralização (${Math.round(r)}% · Nível ${String(v.NivelMedio).replace('.', ',')})! Líder vira gargalo — escolha 2 decisões seguras para subir ao Nível 4/5.`
                    }
                ],
                mastery: {
                    moduleTitle: 'CNV (4 Passos), Feedback Wrap, Delegation Poker & Coaching GROW',
                    feynmanExplanation: {
                        child: 'Quando um amigo pega seu brinquedo sem pedir, em vez de gritar "você é chato!", você diz: "Quando você pega sem pedir (fato), eu fico triste (sentimento) porque gosto de combinar (necessidade); pode perguntar antes? (pedido)"!',
                        teen: 'Delegation Poker é um jogo de cartas de 1 a 7 pra chefe e time combinarem quem decide o quê (ex.: férias é nível 6, arquitetura é nível 5, salário é nível 2) — acaba com o mal-entendido de "achei que eu podia decidir"!',
                        college: 'A Comunicação Não-Violenta (Marshall Rosenberg), o Feedback Wrap (Jurgen Appelo), o Delegation Poker (7 níveis) e o Coaching GROW (John Whitmore) compõem o núcleo relacional da liderança servidora.',
                        expert: 'Aplicar CNV + Feedback Wrap desacopla fatos de interpretações defensivas; Delegation Board explicita fronteiras de autoridade adaptativa; e o modelo GROW transfere agência de resolução de problemas do líder para o liderado.'
                    },
                    mentalModels: [
                        {
                            title: 'Os 4 Degraus da CNV (Fato → Emoção → Valor → Pedido)',
                            analogy: 'Separar a câmera de vídeo (o que realmente aconteceu) do comentarista emocional (o que eu senti) evita guerras de ego.',
                            mapping: [
                                { source: '1. Câmera de Vídeo', target: 'Observação sem Julgamento', explanation: '"Nas últimas 3 reuniões, você interrompeu a fala da Ana."' },
                                { source: '2. Termômetro Interno', target: 'Sentimento Real', explanation: '"Fiquei preocupado / desconfortável..."' },
                                { source: '3. Por que importa', target: 'Necessidade / Valor', explanation: '"...porque valorizo que todas as vozes sejam ouvidas."' },
                                { source: '4. Próximo passo claro', target: 'Pedido Concreto & Positivo', explanation: '"Podemos combinar de esperar cada pessoa concluir antes de comentar?"' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Fatos unem; rótulos dividem', explanation: 'Ninguém discute um fato objetivo; todo mundo se defende contra um rótulo pessoal.', whyItMatters: 'Desarma 90% da defensividade em feedbacks.' },
                        { principle: 'Autonomia precisa de fronteiras claras', explanation: 'Delegation Poker explicita exatamente até onde vai a alçada do time.', whyItMatters: 'Elimina frustração e microgerenciamento.' },
                        { principle: 'Perguntas poderosas desenvolvem mais que respostas prontas', explanation: 'No GROW (Goal → Reality → Options → Will), o liderado constrói a própria solução.', whyItMatters: 'Cria profissionais autônomos em vez de dependentes.' }
                    ],
                    problemContext: {
                        theProblem: 'Conflitos eram varridos para debaixo do tapete até explodirem em pedidos de demissão, e feedbacks "sanduíche" soavam falsos.',
                        theOldWay: 'Evitar conversas difíceis ou dar broncas genéricas baseadas em rótulos pessoais.',
                        theSolution: 'Praticar CNV + Feedback Wrap, explicitar autonomia no Delegation Board e estruturar 1:1s no modelo GROW.',
                        paradigmShift: 'De "feedback punitivo/evitado e autoridade ambígua" para "conversas francas, empáticas e fronteiras claras de autonomia".'
                    },
                    mechanics: [
                        {
                            phase: '1. Roteiro Prático do Coaching GROW em 30 Minutos (1:1)',
                            description: 'G (Goal): O que você quer alcançar? → R (Reality): O que está acontecendo hoje? → O (Options): Que caminhos existem? → W (Will): Qual 1º passo você assume até sexta?',
                            technicalDetails: 'Fale no máximo 25% do tempo e ouça ativamente 75% durante uma sessão GROW!',
                            codeOrConfigExample: 'Feedback Wrap (5 passos):\n1. Descreva o Contexto → 2. Liste Observações (fatos) → 3. Expresse Emoções → 4. Explique o Valor → 5. Termine com Sugestão!'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Tech Lead brilhante interrompendo colegas juniores nas reuniões e criando silêncio na squad',
                            inputs: [
                                { name: 'Sintoma', value: 'Juniores pararam de opinar' },
                                { name: 'Técnica', value: '1:1 c/ Feedback Wrap + GROW' },
                                { name: 'Duração', value: '25 minutos (privado)' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Fatos + Valor (CNV)', action: 'Citou 2 momentos concretos da Planning sem rotular e conectou ao valor de segurança psicológica.', result: 'Tech Lead ouviu sem defesa!' },
                                { step: '2. Explorar Opções (GROW)', action: 'Perguntou: "Como você poderia ajudar juniores a falarem primeiro?" → ele propôs ser o último a opinar.', result: 'Solução nasceu dele mesmo' },
                                { step: '3. Acompanhar 2 Sprints', action: 'Na Planning seguinte, Tech Lead puxou opinião de todos antes de falar.', result: 'Engajamento disparou!' }
                            ],
                            finalOutput: 'Mudança comportamental real em 1 conversa de 25 minutos sem gerar conflito ou clima pesado!',
                            businessImpact: 'Retenção de talentos e decisões técnicas muito mais ricas.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Feedback Sanduíche (elogio + crítica + elogio) é a forma mais educada de dar feedback.', reality: 'Pessoas experientes passam a desconfiar de TODO elogio achando que vem uma crítica logo atrás.', howToAvoid: 'Use **Feedback Wrap** (fatos + contexto + impacto + sugestão) com empatia e transparência direta.' }
                    ],
                    expertNuances: [
                        { nuance: 'Nível 4 (Acordar) vs. Nível 5 (Aconselhar)', scenario: 'Líder acha que "Acordar juntos" (Nível 4) já é o máximo de autonomia.', expertApproach: 'No Nível 4 o líder ainda tem poder de veto; a verdadeira virada para autonomia acontece no **Nível 5 (Aconselhar)**, onde o líder opina mas **a decisão final pertence ao time**!' }
                    ],
                    activeRecall: [
                        { question: 'Quais são os 4 componentes da Comunicação Não-Violenta (CNV)?', hint: 'O → S → N → P.', answer: '**Observação** (fatos sem julgamento), **Sentimento**, **Necessidade** (valor em jogo) e **Pedido** (ação concreta e positiva).' },
                        { question: 'O que representa cada letra do modelo de coaching GROW?', hint: 'Meta, Realidade, Opções, Compromisso.', answer: '**G**oal (Objetivo), **R**eality (Realidade atual), **O**ptions (Alternativas possíveis) e **W**ill / Way Forward (Compromisso com próximo passo).' }
                    ]
                }
            }
        ]
    };

    // =========================================================================
    // 2. ORÁCULO SPECIALIST (LEAN INCEPTION · JTBD · STACEY · STORY MAP · SAFe+KANBAN)
    // =========================================================================
    window.ENSINA_TUDO_CATALOG['oraculo-specialist-view'] = {
        themeColor: '#0d9488',
        icon: '🎯',
        kicker: 'Trilha Estruturada · Estratégia, Produto & Escala (Oráculo Specialist · 677 Frames)',
        subject: 'Oráculo Specialist (Produto, Complexidade & Escala)',
        overview: 'A visão estratégica do Agile Specialist / Enterprise Coach: navegar complexidade com a Matriz de Stacey, descobrir necessidades reais com JTBD & Mom Test, estruturar Roadmaps e Story Maps 2D, alinhar OKRs e escalar fluxo multi-squad (SAFe + Kanban · Case ACME).',
        corePhilosophy: 'Escalar agilidade NÃO significa multiplicar reuniões nem burocracia — significa desacoplar dependências entre squads, alinhar todos à mesma North Star / OKRs e escolher a abordagem certa para o grau de complexidade do problema.',
        pillarsTitle: 'Pilares do Oráculo Specialist',
        pillarsBadge: 'Estratégia · Discovery · Escala Multi-Squad (677 Frames Miro)',
        pillars: [
            {
                badge: '🧭 DISCOVERY & COMPLEXIDADE',
                badgeBg: '#f0fdfa', badgeColor: '#0f766e',
                items: [
                    { title: 'JTBD (Jobs to Be Done)', desc: '"Quando [situação], eu quero [motivação], para poder [resultado esperado]."' },
                    { title: 'The Mom Test (Entrevistas)', desc: 'Falar da vida do cliente (fatos passados), nunca vender sua ideia nem pedir elogios.' },
                    { title: 'Matriz de Stacey & Cynefin', desc: 'Simples → Complicado → Complexo (onde Ágil brilha!) → Caótico.' }
                ]
            },
            {
                badge: '🗺️ ESTRUTURAÇÃO DE PRODUTO',
                badgeBg: '#eff6ff', badgeColor: '#1d4ed8',
                items: [
                    { title: 'Lean Inception & MVP Canvas', desc: 'Alinhamento executivo e técnico do menor experimento viável em 5 dias.' },
                    { title: 'Story Map 2D & PBB', desc: 'Organizar entregas em Agora / Depois / Não Fazer preservando a narrativa do usuário.' },
                    { title: 'WSJF & OKRs Conectados', desc: 'Priorizar portfólio por Custo do Atraso e medir progresso por Key Results.' }
                ]
            },
            {
                badge: '🏛️ ESCALA & MÉTRICAS DE VALOR',
                badgeBg: '#f5f3ff', badgeColor: '#6d28d9',
                items: [
                    { title: 'SAFe + Kanban (Case ACME)', desc: 'Sincronizar múltiplas squads (ART / Flight Levels) sem perder fluxo puxado.' },
                    { title: 'Gestão de Dependências', desc: 'Program Board visual expondo riscos cruzados antes da execução.' },
                    { title: 'North Star Metric & DORA', desc: 'Conectar métrica estrela do cliente à performance de engenharia em escala.' }
                ]
            }
        ],
        modules: [
            {
                id: 'os-mod-stacey-jtbd',
                title: 'Matriz de Stacey, Jobs to Be Done (JTBD) & The Mom Test',
                executiveSummary: 'Como diagnosticar o nível de incerteza do seu desafio com a Matriz de Stacey e descobrir o verdadeiro "trabalho" que o cliente contrata seu produto para resolver usando JTBD e The Mom Test.',
                didacticExplanation: 'Aplicar plano rígido em problema Complexo garante fracasso; aplicar experimentos longos em problema Simples desperdiça tempo. A Matriz de Stacey calibra o método à incerteza, enquanto JTBD + Mom Test impedem que você construa algo baseado em elogios falsos.',
                coreUseCases: [
                    'Escolher quando usar cascata/checklist vs. Scrum/Kanban/Discovery em novos projetos.',
                    'Descobrir a motivação profunda do cliente além de dados demográficos vazios.',
                    'Treinar PMs e especialistas para conduzir entrevistas sem viés de confirmação.'
                ],
                implementationBottlenecks: [
                    'Confundir JTBD com especificação de interface ("o usuário quer clicar num gráfico").',
                    'Usar perguntas tendenciosas nas entrevistas ("você não acha genial essa tela?").'
                ],
                successMetrics: [
                    'Hipóteses de Discovery ancoradas em Jobs reais e evidências comportamentais passadas.',
                    'Escolha consciente do método certo conforme o quadrante de Stacey.'
                ],
                tradeOffs: [
                    { factor: 'JTBD vs. Personas Demográficas Tradicionais', advantage: 'JTBD explica POR QUE duas pessoas de idades opostas compram o mesmo produto na mesma situação.', disadvantage: 'Exige entrevistas qualitativas mais profundas do que preencher perfil demográfico.' }
                ],
                failureCases: [
                    { scenario: 'Startup construiu plataforma de 6 meses baseada em 30 entrevistas onde 28 disseram "eu compraria!".', failureReason: 'Violaram The Mom Test — pediram opinião hipotética em vez de provar histórico de gasto ou esforço passado.', prevention: 'Regra do Mom Test: pergunte quanto tempo/dinheiro o cliente JÁ gastou tentando resolver esse problema hoje.' }
                ],
                readinessChecklist: [
                    { check: 'Mapeamos a incerteza de O Quê (Requisitos) e Como (Tecnologia) na Matriz de Stacey?', rationale: 'Evita aplicar método errado para o tipo de problema.' },
                    { check: 'Nossas entrevistas focam em comportamentos passados concretos (Mom Test)?', rationale: 'Elimina falsos positivos educados.' }
                ],
                antipatterns: [
                    'Tratar problemas Complexos (alta incerteza de produto e IA) com cronograma fixo preditivo.'
                ],
                expertInsights: [
                    'O famoso exemplo de Clayton Christensen (JTBD): as pessoas não compram uma furadeira de ¼ de polegada — elas "contratam" a furadeira para fazer um **furo na parede** (ou pendurar uma foto da família)!'
                ],
                metricFormulas: [
                    {
                        name: 'Radar da Matriz de Stacey (Índice de Complexidade)',
                        formulaExpression: '(IncertezaRequisitos + IncertezaTecnologia) ÷ 2',
                        unit: '% complexidade',
                        explanation: 'Cruza os dois eixos oficiais da Matriz de Stacey (0–100): Incerteza sobre O Quê construir (Requisitos/Mercado) e Incerteza sobre Como construir (Tecnologia/Dados), recomendando o método ideal.',
                        applicationContext: 'Use no kickoff com executivos para provar por que projetos com alta incerteza exigem ciclos empíricos (Scrum/Discovery) e não Gantt fixo!',
                        presets: [
                            { label: '🟢 Simples (15% → Checklist)', values: { IncertezaRequisitos: 15, IncertezaTecnologia: 15 } },
                            { label: '🔵 Complicado (40% → Especialistas)', values: { IncertezaRequisitos: 35, IncertezaTecnologia: 45 } },
                            { label: '🟡 Complexo (70% → Ágil/Discovery)', values: { IncertezaRequisitos: 75, IncertezaTecnologia: 65 } },
                            { label: '🔴 Caótico (95% → Estabilizar Já)', values: { IncertezaRequisitos: 95, IncertezaTecnologia: 95 } }
                        ],
                        variables: [
                            { id: 'IncertezaRequisitos', name: 'Incerteza em O Quê fazer / Mercado (0–100)', defaultValue: 70, min: 0, max: 100, step: 5 },
                            { id: 'IncertezaTecnologia', name: 'Incerteza em Como fazer / Tech (0–100)', defaultValue: 60, min: 0, max: 100, step: 5 }
                        ],
                        chartConfig: { varyingVariableId: 'IncertezaRequisitos', min: 0, max: 100, step: 10 },
                        evalFn: (v) => (v.IncertezaRequisitos + v.IncertezaTecnologia) / 2,
                        liveEquationFn: (v, r) => `(Requisitos ${v.IncertezaRequisitos}% + Tech ${v.IncertezaTecnologia}%) ÷ 2 = ${Math.round(r)}% de complexidade`,
                        noteFn: (v, r) => r < 25
                            ? `✅ Domínio Simples (${Math.round(r)}%): receita conhecida — use checklist/automação padrão sem over-engineering!`
                            : r < 50
                                ? `🔵 Domínio Complicado (${Math.round(r)}%): analisável por especialistas — plano enxuto + engenharia sólida.`
                                : r < 85
                                    ? `⚠️ Domínio Complexo (${Math.round(r)}%): zona nobre do Ágil! Use Discovery, experimentos curtos, Scrum/Kanban e empirismo.`
                                    : `🚨 Domínio Caótico (${Math.round(r)}%)! Aja rápido para conter a crise e estabilizar antes de planejar.`
                    }
                ],
                mastery: {
                    moduleTitle: 'Matriz de Stacey, Jobs to Be Done (JTBD) & The Mom Test',
                    feynmanExplanation: {
                        child: 'Se você perguntar para a sua mãe se o seu desenho ficou lindo, ela sempre vai dizer que sim porque te ama (Mom Test)! Para saber a verdade, observe se as pessoas realmente querem colar o desenho na geladeira.',
                        teen: 'Matriz de Stacey é um mapa com 2 perguntas: sabemos exatamente o que fazer? Sabemos exatamente como fazer? Quando as duas respostas são "mais ou menos", é zona Complexa — só funciona testando pequeno!',
                        college: 'A Matriz de Stacey classifica contextos decisórios pelos eixos de concordância (requisitos) e certeza (tecnologia), enquanto JTBD (Christensen) e The Mom Test (Rob Fitzpatrick) fornecem rigor empírico às entrevistas de Discovery.',
                        expert: 'Alinhar a estratégia de gestão ao regime de complexidade (Stacey/Cynefin) evita o erro sistêmico de aplicar gestão preditiva em domínios emergentes; JTBD desloca a análise de características demográficas para forças causais de troca (Four Forces of Progress).'
                    },
                    mentalModels: [
                        {
                            title: 'A Furadeira vs. O Furo na Parede (JTBD)',
                            analogy: 'Clientes não amam sua ferramenta — eles a "contratam" para fazer um progresso específico na vida deles.',
                            mapping: [
                                { source: 'A Furadeira (Recurso)', target: 'Sua Feature / Produto', explanation: 'É apenas o meio temporário — substituível por algo melhor.' },
                                { source: 'O Furo / Quadro na Parede', target: 'Job to Be Done (Progresso)', explanation: 'Estável ao longo de décadas; onde moram as reais oportunidades.' },
                                { source: 'Perguntar "você gostou da broca?"', target: 'Violar The Mom Test', explanation: 'Gera elogio vazio em vez de revelar a dor real.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Método errado no domínio errado falha sempre', explanation: 'Gantt em problema Complexo falha; burocracia em problema Simples atrasa.', whyItMatters: 'Matriz de Stacey orienta decisões executivas.' },
                        { principle: 'Elogios são dinheiro falso (Mom Test)', explanation: 'Apenas tempo investido, dinheiro pago ou comportamento passado contam como validação.', whyItMatters: 'Protege o orçamento contra ideias ilusórias.' },
                        { principle: 'Jobs explicam concorrentes invisíveis', explanation: 'O concorrente do Netflix não é só a Disney+ — também é o sono e o Instagram!', whyItMatters: 'Amplia visão estratégica de produto.' }
                    ],
                    problemContext: {
                        theProblem: 'Times tentavam prever projetos altamente inovadores com cronogramas fechados e validavam ideias pedindo elogios a clientes.',
                        theOldWay: 'Pesquisas de opinião ("de 0 a 10 você compraria?") + gestão em cascata para tudo.',
                        theSolution: 'Diagnosticar o contexto via Matriz de Stacey e entrevistar com JTBD + The Mom Test.',
                        paradigmShift: 'De "perguntar opiniões e seguir plano rígido" para "investigar fatos passados e adaptar empiricamente à complexidade".'
                    },
                    mechanics: [
                        {
                            phase: '1. Formular JTBD + 3 Perguntas de Ouro do Mom Test',
                            description: 'Escreva o Job Story (`Quando... quero... para poder...`) e entreviste usando apenas perguntas sobre o passado concreto.',
                            technicalDetails: 'Jamais apresente sua ideia nos primeiros 15 minutos da entrevista!',
                            codeOrConfigExample: '3 Perguntas Mom Test:\n1) "Qual a parte mais chata de fazer isso hoje?"\n2) "Me conte a última vez que isso aconteceu."\n3) "O que você já tentou pagar ou usar para resolver?"'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Time criando módulo de IA para RH onde 90% dos entrevistados "amaram a ideia" mas ninguém testou o beta',
                            inputs: [
                                { name: 'Complexidade Stacey', value: '80% (Domínio Complexo)' },
                                { name: 'Erro Anterior', value: 'Mostravam pitch antes de ouvir' },
                                { name: 'Ajuste', value: '10 entrevistas Mom Test + JTBD' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Proibir Pitch nas Entrevistas', action: 'Passaram a pedir para os recrutadores compartilharem a tela mostrando a última triagem real.', result: 'Dor real: copiar dados p/ Excel' },
                                { step: '2. Redefinir Job Story', action: 'Trocaram "IA que entrevista" por "Quando recebo 200 CVs, quero filtrar requisitos obrigatórios em 5 min".', result: 'Escopo 4× mais simples!' },
                                { step: '3. Testar Compromisso Real', action: 'Pediram 15 min de setup + base real de vagas para testar o piloto.', result: '8 de 10 entraram no piloto!' }
                            ],
                            finalOutput: 'Escopo reduzido em 75% e adesão real saltou de 0% para 80% no piloto!',
                            businessImpact: 'Produto lançado em 4 semanas gerando receita real desde o mês 1.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Usar a Matriz de Stacey para provar que "tudo precisa ser Scrum".', reality: 'Problemas Simples funcionam melhor com automação/checklist; problemas de fluxo estável brilham no Kanban!', howToAvoid: 'Use Stacey com honestidade técnica para escolher o melhor encaixe.' }
                    ],
                    expertNuances: [
                        { nuance: 'As 4 Forças do Progresso no JTBD', scenario: 'Seu produto é objetivamente melhor que o concorrente, mas os clientes não trocam.', expertApproach: 'Avalie as 4 forças: **Empurrão da dor atual + Atração da nova solução** precisam vencer **Ansiedade do novo + Hábito atual**. Reduza a ansiedade de migração (importação 1-clique, garantia)!' }
                    ],
                    activeRecall: [
                        { question: 'Em qual região da Matriz de Stacey os frameworks ágeis (Scrum, Kanban, Discovery) entregam maior retorno?', hint: 'Onde há incerteza moderada/alta em O Quê e Como.', answer: 'No **Domínio Complexo** — onde causa e efeito só ficam claros com inspeção, experimentos curtos e adaptação empírica.' },
                        { question: 'Qual é a regra central do livro The Mom Test para entrevistas com clientes?', hint: 'Fatos passados vs. sua ideia.', answer: 'Fale sobre a **vida do cliente e fatos concretos do passado**, nunca sobre a sua ideia nem sobre opiniões hipotéticas do futuro.' }
                    ]
                }
            },
            {
                id: 'os-mod-storymap-pbb',
                title: 'User Story Mapping 2D, PBB & Roadmap Agora / Depois / Não Fazer',
                executiveSummary: 'Como projetar produtos de ponta a ponta num mapa bidimensional vivo (Story Map 2D), cortar gorduras com Agora / Depois / Não Fazer e desdobrar tudo em PBIs prontos com PBB.',
                didacticExplanation: 'Um backlog plano de 120 linhas esconde buracos críticos na experiência do usuário. O Story Map 2D coloca a jornada horizontal no topo (Backbone) e fatia Releases como camadas horizontais — deixando óbvio o que entra no Agora (MVP), no Depois e no Não Fazer.',
                coreUseCases: [
                    'Planejar releases de novos produtos ou grandes jornadas (e-commerce, app, onboarding).',
                    'Negociar cortes de escopo visualmente com diretoria mantendo uma jornada completa utilizável.',
                    'Conectar PBB diretamente ao Story Map sem perder contexto do usuário.'
                ],
                implementationBottlenecks: [
                    'Fazer um Story Map gigante e esquecer de traçar a linha da Release 1 (tudo fica no "Agora").',
                    'Construir o Story Map sozinho sem UX e Engenharia.'
                ],
                successMetrics: [
                    'Release 1 (Agora) focada em ≤ 25–35% do mapa total cobrindo 100% da jornada essencial.',
                    'Zero buracos críticos na experiência ponta a ponta.'
                ],
                tradeOffs: [
                    { factor: 'Roadmap Now / Next / Later vs. Gantt com Datas Fixas', advantage: 'Comunica direção estratégica honesta sem prometer datas falsas para daqui a 9 meses.', disadvantage: 'Exige educação executiva inicial para diferenciar compromisso de curto prazo de visão de longo prazo.' }
                ],
                failureCases: [
                    { scenario: 'Time construiu 100% das telas de cadastro super elaboradas mas esqueceu o fluxo de recuperação de senha na Release 1.', failureReason: 'Usaram lista plana linear em vez de olhar a jornada ponta a ponta no Story Map 2D.', prevention: 'Sempre validar o "caminho feliz completo" da esquerda para a direita na linha da Release 1.' }
                ],
                readinessChecklist: [
                    { check: 'A linha da Release 1 (Agora) percorre toda a jornada essencial do início ao fim?', rationale: 'Garante que o usuário consiga completar o objetivo central já na v1.' },
                    { check: 'Existe uma área explícita de "Não Fazer Agora" visível no quadro?', rationale: 'Protege o foco contra o retorno silencioso de ideias cortadas.' }
                ],
                antipatterns: [
                    'Transformar o Story Map em diagrama estático que nunca é atualizado após o kickoff.'
                ],
                expertInsights: [
                    'Jeff Patton (criador do Story Mapping): *"O objetivo não é escrever histórias melhores — é construir entendimento compartilhado contando a história do usuário juntos!"*'
                ],
                metricFormulas: [
                    {
                        name: 'Índice de Foco da Release 1 (Enxugamento do Story Map)',
                        formulaExpression: '(ItensAgoraMVP ÷ TotalItensMapa) × 100%',
                        unit: '% na Release 1',
                        explanation: 'Mede quanto do mapa inteiro de ideias foi concentrado na primeira fatia (Agora / MVP). Um corte disciplinado mantém a Release 1 enxuta (~20–35%) para lançar cedo e aprender com usuários reais!',
                        applicationContext: 'Use ao traçar a linha de corte "Agora / Depois / Não Fazer" no Story Map 2D com stakeholders.',
                        presets: [
                            { label: '🟢 MVP Ultra-Focado (25%)', values: { ItensAgoraMVP: 10, TotalItensMapa: 40 } },
                            { label: '🟡 Escopo Moderado (45%)', values: { ItensAgoraMVP: 18, TotalItensMapa: 40 } },
                            { label: '🔴 Tudo no Agora / Big Bang (80%)', values: { ItensAgoraMVP: 32, TotalItensMapa: 40 } }
                        ],
                        variables: [
                            { id: 'ItensAgoraMVP', name: 'Histórias selecionadas para a Release 1 (Agora)', defaultValue: 12, min: 4, max: 50, step: 2 },
                            { id: 'TotalItensMapa', name: 'Total de histórias mapeadas no Story Map 2D', defaultValue: 40, min: 15, max: 80, step: 5 }
                        ],
                        chartConfig: { varyingVariableId: 'ItensAgoraMVP', min: 4, max: 36, step: 4 },
                        evalFn: (v) => v.TotalItensMapa > 0 ? Math.min(100, (v.ItensAgoraMVP / v.TotalItensMapa) * 100) : 0,
                        liveEquationFn: (v, r) => `(${v.ItensAgoraMVP} itens no Agora ÷ ${v.TotalItensMapa} no mapa) × 100% = ${Math.round(r)}% na Release 1`,
                        noteFn: (v, r) => r <= 35
                            ? `🚀 Excelente foco (${Math.round(r)}%)! Você cortou ${Math.round(100 - r)}% de gordura para validar cedo com clientes reais!`
                            : r <= 55
                                ? `⚠️ Escopo inchando (${Math.round(r)}%): revise se há itens "legais de ter" que podem descer para o "Depois".`
                                : `🚨 Síndrome do "Tudo é MVP" (${Math.round(r)}%)! Mova pelo menos metade para Depois/Não Fazer para não atrasar meses!`
                    }
                ],
                mastery: {
                    moduleTitle: 'User Story Mapping 2D, PBB & Roadmap Agora / Depois / Não Fazer',
                    feynmanExplanation: {
                        child: 'Planejar uma viagem numa lista só confunde tudo! No Story Map você desenha a viagem da esquerda pra direita (Arrumar Mala → Aeroporto → Hotel → Passeios) e coloca em cima só o essencial pra viajar já!',
                        teen: 'Story Map 2D é um mapa com duas direções: na horizontal é a jornada do usuário passo a passo; na vertical é a prioridade (em cima o que entra AGORA no MVP, embaixo o que fica pra DEPOIS).',
                        college: 'User Story Mapping (Jeff Patton) estrutura o backlog em duas dimensões (Backbone temporal × prioridade vertical de releases), integrando-se ao PBB e a roadmaps orientados a horizonte (Now / Next / Later).',
                        expert: 'Ao substituir backlogs unidimensionais por mapas bidimensionais vivos ancorados em Outcomes, o time preserva coerência sistêmica da jornada, acelera negociação visual de trade-offs e impede fatiamento horizontal técnico.'
                    },
                    mentalModels: [
                        {
                            title: 'A Pintura da Mona Lisa (Esboço Completo → Camadas de Detalhe)',
                            analogy: 'Um pintor não desenha o olho esquerdo em 4K deixando o resto da tela em branco — primeiro esboça o quadro inteiro (Release 1) e depois refina camadas!',
                            mapping: [
                                { source: 'Contorno completo na tela', target: 'Linha Horizontal Release 1 (Agora)', explanation: 'Jornada inteira funcionando de ponta a ponta (versão simples).' },
                                { source: 'Sombras e cores ricas', target: 'Release 2 (Depois)', explanation: 'Enriquecimento guiado pelo feedback real da v1.' },
                                { source: 'Moldura dourada excessiva', target: 'Zona "Não Fazer"', explanation: 'Descartado explicitamente para proteger o foco.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'A jornada inteira simples > 1 pedaço perfeito isolado', explanation: 'Usuário precisa completar seu objetivo do início ao fim já na v1.', whyItMatters: 'Evita lançar fluxos quebrados.' },
                        { principle: 'Cortar visualmente gera consenso', explanation: 'Quando stakeholders veem o mapa inteiro na parede, aceitam mover itens para "Depois" com muito menos resistência.', whyItMatters: 'Reduz conflito político de escopo.' },
                        { principle: 'Horizonte reduz falsa precisão', explanation: 'Now = comprometido; Next = em Discovery; Later = visão estratégica.', whyItMatters: 'Roadmaps honestos que não precisam ser reescritos toda semana.' }
                    ],
                    problemContext: {
                        theProblem: 'Backlogs gigantes em listas planas faziam times perderem o todo e entregarem funcionalidades isoladas sem jornada completa.',
                        theOldWay: 'Planilhas de 200 requisitos ordenados sem contexto da jornada do usuário.',
                        theSolution: 'Construir Story Map 2D colaborativo + fatiamento Agora / Depois / Não Fazer + PBB.',
                        paradigmShift: 'De "lista plana de tarefas desconectadas" para "mapa visual 2D fatiado por jornadas de valor".'
                    },
                    mechanics: [
                        {
                            phase: '1. Montar o Story Map 2D em 3 Camadas',
                            description: 'Topo (Atividades macro da jornada) → Linha 2 (Passos do usuário) → Corpo abaixo (Histórias ordenadas por importância e divididas por faixas horizontais de Release).',
                            technicalDetails: 'Use cores distintas: Azul = Atividades, Amarelo = Passos, Verde = Histórias MVP, Cinza = Depois.',
                            codeOrConfigExample: '[Buscar] → [Comparar] → [Reservar] → [Avaliar]\n── AGORA (MVP) ──────────────────────────────\n── DEPOIS (v2) ──────────────────────────────'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'App de Viagens com 52 histórias no backlog e prazo de 8 semanas para lançamento piloto',
                            inputs: [
                                { name: 'Backlog Inicial', value: '52 histórias em lista plana' },
                                { name: 'Prazo Piloto', value: '8 semanas (capacidade ~14)' },
                                { name: 'Dinâmica', value: 'Story Map 2D + PBB (2h)' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Desenhar Backbone (4 Etapas)', action: 'Organizaram as 52 histórias sob Pesquisar → Escolher → Pagar → Viajar.', result: '3 lacunas críticas achadas!' },
                                { step: '2. Traçar Linha do Agora', action: 'Selecionaram 13 histórias cobrindo as 4 etapas essenciais (25% do mapa).', result: 'MVP coeso e viável' },
                                { step: '3. Publicar Now/Next/Later', action: 'Alinharam com diretoria o que viria na Onda 2 conforme adoção da Onda 1.', result: 'Lançado no prazo exato!' }
                            ],
                            finalOutput: 'MVP lançado em 8 semanas cobrindo 100% da jornada com apenas 25% do escopo original!',
                            businessImpact: 'Entrada antecipada no mercado e aprendizado real guiando a v2.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Deixar a coluna "Depois" escondida para stakeholders não cobrarem.', reality: 'A transparência do Agora / Depois / Não Fazer é justamente o que acalma stakeholders sabendo que sua ideia foi registrada e avaliada.', howToAvoid: 'Mantenha o Story Map público e vivo revisado na Review.' }
                    ],
                    expertNuances: [
                        { nuance: 'Story Map de Fluxo de Valor Interno', scenario: 'Seu produto não é um app de consumidor, mas uma plataforma interna ou API.', expertApproach: 'Use como "usuário" o desenvolvedor consumidor da API ou operador interno — o Backbone 2D funciona exatamente igual (Descobrir API → Autenticar → Integrar → Monitorar)!' }
                    ],
                    activeRecall: [
                        { question: 'O que representam os eixos horizontal e vertical de um User Story Map 2D?', hint: 'Tempo da jornada vs. Prioridade de release.', answer: '**Horizontal** = narrativa temporal da jornada do usuário (Backbone); **Vertical** = prioridade e fatiamento de releases (Agora no topo, Depois abaixo).' },
                        { question: 'Qual a vantagem do roadmap Now / Next / Later sobre um Gantt anual de datas fixas?', hint: 'Falsa precisão no longo prazo.', answer: 'Comunica direção estratégica clara mantendo **alta precisão no curto prazo (Now)** e **flexibilidade para aprender e adaptar no médio/longo prazo (Next/Later)**.' }
                    ]
                }
            },
            {
                id: 'os-mod-escala-okrs',
                title: 'OKRs, Escala SAFe + Kanban (Case ACME) & Gestão de Dependências',
                executiveSummary: 'Como escalar agilidade para dezenas ou centenas de pessoas (Case ACME — 110 pessoas) sem virar burocracia: alinhar múltiplos times via OKRs + Flight Levels, enxergar dependências no Program Board e proteger a North Star Metric.',
                didacticExplanation: 'Quando uma empresa cresce de 1 squad para 10 squads (100+ pessoas), o maior vilão deixa de ser a velocidade interna de cada time e passa a ser as **dependências entre times**! Escala inteligente desacopla times primeiro e sincroniza o que sobrar com cadências leves e Program Board visual.',
                coreUseCases: [
                    'Sincronizar 4 a 15 squads trabalhando no mesmo produto ou portfólio (ART / Tribo).',
                    'Conectar OKRs estratégicos da diretoria aos backlogs reais das squads.',
                    'Reduzir atrasos causados por dependências cruzadas usando Program Board + Flight Levels.'
                ],
                implementationBottlenecks: [
                    'Escalar antes de desacoplar: criar camadas de gestores para coordenar times travados uns nos outros.',
                    'Transformar OKRs em lista de tarefas (Output) em vez de resultados mensuráveis (Key Results).'
                ],
                successMetrics: [
                    'Queda consistente no número de fios vermelhos (dependências entre squads) a cada PI / trimestre.',
                    'OKRs medidos por mudança real na North Star Metric e KPIs de negócio.'
                ],
                tradeOffs: [
                    { factor: 'Desacoplar Times (Team Topologies) vs. Coordenação Pesada', advantage: 'Menos dependências = autonomia real + entrega muito mais rápida em escala.', disadvantage: 'Exige ajustes graduais de arquitetura e composição de squads.' }
                ],
                failureCases: [
                    { scenario: 'Empresa com 110 pessoas copiou 100% dos rituais pesados do SAFe sem limitar WIP de portfólio.', failureReason: 'Iniciou 45 iniciativas gigantes ao mesmo tempo, travando todas as 10 squads em fila cruzada.', prevention: 'Aplicar **Flight Level 3 (Portfólio Kanban)** limitando quantas iniciativas estratégicas rodam simultaneamente!' }
                ],
                readinessChecklist: [
                    { check: 'Limitamos o WIP no nível de Portfólio (quantos Épicos estratégicos rodam juntos)?', rationale: 'Portfólio sem limite de WIP sufoca todas as squads abaixo.' },
                    { check: 'Nossos Key Results (KRs) medem impacto/resultado (nunca "entregar tela X")?', rationale: 'OKR de tarefa vira apenas cronograma disfarçado.' }
                ],
                antipatterns: [
                    'Criar OKRs em cascata top-down sem participação dos times (mata engajamento).',
                    'Fazer PI Planning de 2 dias apenas para congelar um Gantt trimestral.'
                ],
                expertInsights: [
                    'Regra de Ouro da Escala (Klaus Leopold — Flight Levels): **antes de escalar cerimônias, limite o WIP do Portfólio e reduza dependências entre times**!'
                ],
                metricFormulas: [
                    {
                        name: 'Custo de Atraso por Dependências Multi-Squad (Efeito Cascata)',
                        formulaExpression: 'DependenciasCruzadas × DiasEsperaMedia',
                        unit: 'dias extras/trimestre',
                        explanation: 'Mostra quantos dias de atraso acumulado um programa multi-squad sofre apenas esperando passagens de bastão entre times diferentes no trimestre (Flight Level 2).',
                        applicationContext: 'Use na PI Planning / Operations Review para justificar desacoplar arquitetura e formar squads verdadeiramente multifuncionais!',
                        presets: [
                            { label: '🟢 Times Desacoplados (6 dias)', values: { DependenciasCruzadas: 2, DiasEsperaMedia: 3 } },
                            { label: '🟡 Acoplamento Médio (30 dias)', values: { DependenciasCruzadas: 6, DiasEsperaMedia: 5 } },
                            { label: '🔴 Teia de Dependências (96 dias)', values: { DependenciasCruzadas: 12, DiasEsperaMedia: 8 } }
                        ],
                        variables: [
                            { id: 'DependenciasCruzadas', name: 'Dependências entre squads no trimestre', defaultValue: 6, min: 0, max: 20, step: 1 },
                            { id: 'DiasEsperaMedia', name: 'Espera média por passagem de bastão (dias)', defaultValue: 5, min: 1, max: 15, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'DependenciasCruzadas', min: 0, max: 16, step: 2 },
                        evalFn: (v) => v.DependenciasCruzadas * v.DiasEsperaMedia,
                        liveEquationFn: (v, r) => `${v.DependenciasCruzadas} dependências × ${v.DiasEsperaMedia} dias de espera = ${Math.round(r)} dias acumulados travados`,
                        noteFn: (v, r) => r <= 12
                            ? `✅ Baixo acoplamento (${Math.round(r)} dias): times autônomos fluindo em paralelo!`
                            : r <= 35
                                ? `⚠️ Atenção (${Math.round(r)} dias perdidos em filas cruzadas): mapeie no Program Board e antecipe alinhamentos!`
                                : `🚨 Gargalo severo de escala (${Math.round(r)} dias travados)! Reorganize squads por fluxo de valor (Stream-Aligned) para quebrar dependências!`
                    }
                ],
                mastery: {
                    moduleTitle: 'OKRs, Escala SAFe + Kanban (Case ACME) & Gestão de Dependências',
                    feynmanExplanation: {
                        child: 'Se 5 crianças precisam correr uma corrida com os cadarços amarrados uns nos outros, todo mundo tropeça! Escalar bem é desamarrar os cadarços e combinar a mesma linha de chegada (OKR)!',
                        teen: 'Quando a empresa tem 10 times, o maior problema não é programar devagar — é o Time A ficar 2 semanas esperando uma API do Time B. Escalar com inteligência é organizar times independentes olhando pro mesmo painel de dependências.',
                        college: 'A escala ágil sustentável combina alinhamento estratégico (OKRs + North Star Metric), coordenação enxuta de fluxos multi-squad (Flight Levels / Program Board / SAFe + Kanban) e redução estrutural de dependências (Team Topologies).',
                        expert: 'No Case ACME (110 pessoas), acoplar cadências de sincronização (PI / Operations Review) com Limite de WIP no Portfólio (Flight Level 3) e métricas DORA/Flow evita que o framework de escala degenere em burocracia corporativa.'
                    },
                    mentalModels: [
                        {
                            title: 'Os 3 Níveis de Voo (Flight Levels — Klaus Leopold)',
                            analogy: 'Um avião precisa de controle na cabine (squad), na torre de coordenação (múltiplos times) e na malha aérea (portfólio) — otimizar só a cabine não resolve o aeroporto lotado!',
                            mapping: [
                                { source: 'Nível 1 · Operacional', target: 'Board da Squad', explanation: 'Otimiza o fluxo diário das entregas de um time.' },
                                { source: 'Nível 2 · Coordenação', target: 'Program Board (Dependências)', explanation: 'Coordena entregas que cruzam 2 ou mais squads.' },
                                { source: 'Nível 3 · Estratégico', target: 'Portfólio Kanban + OKRs', explanation: 'Limita quantas apostas estratégicas rodam juntas na empresa.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Desescale antes de escalar', explanation: 'Reduzir dependências entre times entrega 5× mais velocidade que adicionar camadas de coordenação.', whyItMatters: 'Protege a agilidade conforme a empresa cresce.' },
                        { principle: 'OKR é resultado, não lista de tarefas', explanation: 'KR bom tem métrica "de X para Y"; tarefa pertence ao backlog.', whyItMatters: 'Dá autonomia ao time para encontrar o melhor caminho.' },
                        { principle: 'Limite de WIP no Portfólio destrava toda a empresa', explanation: 'Começar 30 projetos estratégicos juntos garante que nenhum termine cedo.', whyItMatters: 'Foco executivo multiplica vazão global.' }
                    ],
                    problemContext: {
                        theProblem: 'Organização de 110 pessoas (Case ACME) com 10 squads tinha 40 projetos paralelos, dependências surpresa e atrasos crônicos.',
                        theOldWay: 'Reuniões de gerentes semanais em planilhas gigantes tentando sincronizar tudo na força bruta.',
                        theSolution: 'Alinhar OKRs trimestrais + Limite de WIP no Portfólio (FL3) + Program Board visual + cadências Kanban/SAFe enxutas.',
                        paradigmShift: 'De "coordenação burocrática sobre 40 projetos paralelos" para "portfólio enxuto alinhado por OKRs e times desacoplados".'
                    },
                    mechanics: [
                        {
                            phase: '1. Conectar OKRs → Portfólio WIP → Program Board',
                            description: 'Defina 3 OKRs trimestrais claros → limite a 5–6 iniciativas ativas no Portfólio → mapeie dependências no Program Board antes do trimestre começar.',
                            technicalDetails: 'Acompanhe semanalmente em 30 min (Scrum of Scrums / Flow Review) apenas bloqueios cruzados e risco nos KRs.',
                            codeOrConfigExample: 'OKR Bom:\nO: Tornar o onboarding inesquecível\nKR1: Elevar ativação D7 de 48% → 68%\nKR2: Reduzir tempo de setup de 25 min → 6 min'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Case ACME (110 pessoas · 10 squads) travada com 38 iniciativas simultâneas e entregas de 6 meses',
                            inputs: [
                                { name: 'Iniciativas Paralelas', value: '38 abertas ao mesmo tempo' },
                                { name: 'Dependências/Q', value: '18 fios vermelhos no trimestre' },
                                { name: 'Lead Time Épico', value: '6,5 meses' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Portfólio Kanban (WIP = 8)', action: 'Diretoria escolheu os 8 épicos de maior WSJF e pausou os outros 30 na fila.', result: 'Foco imediato em toda a empresa' },
                                { step: '2. Program Board Trimestral', action: '10 squads mapearam dependências em 1 manhã e reorganizaram 2 squads por domínio.', result: 'Dependências caíram de 18 → 5' },
                                { step: '3. North Star + Flow Review', action: 'Sincronização semanal de 30 min olhando Aging dos 8 épicos e KRs.', result: 'Lead Time caiu p/ 2,1 meses!' }
                            ],
                            finalOutput: 'Lead Time de iniciativas caiu de 6,5 para 2,1 meses (-68%) + 72% menos dependências cruzadas!',
                            businessImpact: 'Escala real mantendo ritmo ágil e visibilidade executiva cristalina.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Escrever Key Results como tarefas ("KR1: Lançar módulo de relatórios até março").', reality: 'Lançar módulo é Output (entrega), não Key Result (resultado). Se ninguém usar o relatório, o KR "bateu 100%" e o negócio perdeu dinheiro!', howToAvoid: 'Sempre pergunte "para quê?": troque por "KR1: 40% dos clientes ativos gerando relatórios semanalmente".' }
                    ],
                    expertNuances: [
                        { nuance: 'North Star Metric + Guardrail Metrics', scenario: 'Time otimiza apenas "novos cadastros" e atrai usuários desqualificados que cancelam no mês seguinte.', expertApproach: 'Sempre proteja a **North Star Metric** com **Guardrail Metrics** (ex.: Crescimento de Ativação protegido por Retenção D30 e Margem/Qualidade).' }
                    ],
                    activeRecall: [
                        { question: 'Quais são os 3 níveis do modelo Flight Levels (Klaus Leopold)?', hint: 'Time, Coordenação e Estratégia.', answer: '**Nível 1 (Operacional)** — fluxo da squad; **Nível 2 (Coordenação)** — dependências entre múltiplos times; **Nível 3 (Estratégico)** — Portfólio Kanban e OKRs.' },
                        { question: 'Qual a diferença entre um Key Result (KR) verdadeiro e uma tarefa disfarçada de KR?', hint: 'Outcome mensurável vs. Output binário.', answer: 'Um **KR verdadeiro** mede uma mudança mensurável de comportamento/negócio (ex.: "de 30% para 50%"); uma tarefa disfarçada mede apenas se algo foi entregue ("lançar tela X").' }
                    ]
                }
            }
        ]
    };
})();
