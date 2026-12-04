// Dados Oficiais de Imersão "Ensina-Tudo Studio" — Lote 2A: Transformação Ágil & Digital + Técnicas de Estimativa
(function () {
    window.ENSINA_TUDO_CATALOG = window.ENSINA_TUDO_CATALOG || {};

    // =========================================================================
    // 1. TRANSFORMAÇÃO ÁGIL & DIGITAL (MANIFESTO 4V·12P · ÁGIL vs DIGITAL · NUBANK)
    // =========================================================================
    window.ENSINA_TUDO_CATALOG['agil-view'] = {
        themeColor: '#06b6d4',
        icon: '🔄',
        kicker: 'Trilha Estruturada · Manifesto Ágil, Cultura & Transformação Digital',
        subject: 'Transformação Ágil & Digital',
        overview: 'Transformação Ágil muda a cultura, a autonomia e a forma como pessoas entregam valor; Transformação Digital usa tecnologia, nuvem e dados para reinventar o modelo de negócio. Separadas geram frustração — juntas criam empresas exponenciais como o Nubank.',
        corePhilosophy: 'Agilidade não é fazer rituais de post-its nem renomear gerentes para "Scrum Masters" mantendo comando e controle. É reduzir o tempo entre uma hipótese de negócio e o aprendizado real com clientes em produção.',
        pillarsTitle: 'Pilares da Transformação Ágil & Digital',
        pillarsBadge: 'Manifesto Ágil (2001) · Cultura · Arquitetura Digital',
        pillars: [
            {
                badge: '🧭 OS 4 VALORES DO MANIFESTO',
                badgeBg: '#ecfeff', badgeColor: '#0e7490',
                items: [
                    { title: '1. Indivíduos e Interações > Processos', desc: 'Ferramentas ajudam, mas comunicação direta e confiança resolvem problemas complexos.' },
                    { title: '2. Software Funcionando > Documentação', desc: 'Progresso real é valor rodando na mão do cliente, não contratos de 120 páginas.' },
                    { title: '3. Colaboração c/ Cliente > Contratos', desc: 'Parceria contínua vence disputas rígidas de aditivo e escopo congelado.' },
                    { title: '4. Responder a Mudanças > Plano Rígido', desc: 'Aprender e ajustar rota rápido é vantagem competitiva em mercados incertos.' }
                ]
            },
            {
                badge: '⚖️ ÁGIL vs. DIGITAL (SINERGIA)',
                badgeBg: '#eff6ff', badgeColor: '#1d4ed8',
                items: [
                    { title: 'Transformação Ágil = Pessoas & Fluxo', desc: 'Foco em autonomia, times multifuncionais, ciclos curtos e segurança psicológica.' },
                    { title: 'Transformação Digital = Tech & Modelo', desc: 'Foco em nuvem, APIs, dados, IA, automação e novos canais digitais de receita.' },
                    { title: 'A Regra de Ouro', desc: 'Digital sem Ágil = burocracia rápida na nuvem. Ágil sem Digital = times velozes travados em legado!' }
                ]
            },
            {
                badge: '💜 LIÇÕES DO CASE NUBANK',
                badgeBg: '#f5f3ff', badgeColor: '#6d28d9',
                items: [
                    { title: 'Obsessão pelo Cliente (Fanático)', desc: 'Atacar dores reais (filas, tarifas ocultas) com experiência simples 100% mobile.' },
                    { title: 'Squads Autônomas + Dados', desc: 'Times pequenos orientados a métricas claras com deploy contínuo dezenas de vezes/dia.' },
                    { title: 'Cultura de Aprendizado', desc: 'Experimentação rápida (testes A/B) substituindo comitês hierárquicos lentos.' }
                ]
            }
        ],
        modules: [
            {
                id: 'ag-mod-manifesto',
                title: 'Manifesto Ágil (4V · 12P) vs. "Teatro Ágil" (Cargo Cult)',
                executiveSummary: 'Como distinguir agilidade verdadeira (autonomia, entrega contínua de valor e aprendizado rápido) do "Teatro Ágil" onde a empresa adota nomes modernos mantendo a mesma burocracia em cascata.',
                didacticExplanation: 'Os 4 Valores do Manifesto Ágil não dizem que processos, documentação ou planos não têm valor — dizem que valorizamos MAIS os itens da esquerda. Quando uma empresa instala Jira e Daily mas continua exigindo aprovação de 6 comitês para um deploy, ela caiu no Cargo Cult Agile.',
                coreUseCases: [
                    'Diagnosticar se a agilidade da empresa é real ou apenas cosmética ("Agile Theater").',
                    'Educar executivos e lideranças médias sobre o que realmente precisa mudar na gestão.',
                    'Reconectar times cansados de cerimônias mecânicas ao propósito original do Manifesto.'
                ],
                implementationBottlenecks: [
                    'Liderança cobrar entregas ágeis mantendo orçamento anual congelado e punição a erros.',
                    'Usar o Manifesto como desculpa para "não documentar nada e não planejar nada".',
                    'Transformar agilidade em projeto de TI isolado sem envolver Produto, Jurídico e Negócio.'
                ],
                successMetrics: [
                    'Redução real do tempo entre ideia aprovada e valor em produção (Time-to-Market).',
                    'Times decidindo prioridades com base em feedback real de usuários, não só hierarquia.',
                    'Aumento do engajamento e segurança psicológica nas pesquisas de clima.'
                ],
                tradeOffs: [
                    { factor: 'Autonomia com Alinhamento vs. Comando e Controle', advantage: 'Decisões 5× mais rápidas por quem está perto do cliente e do código.', disadvantage: 'Exige liderança madura focada em direção clara (OKRs) em vez de microgestão.' }
                ],
                failureCases: [
                    { scenario: 'Banco contratou 30 Agile Coaches, renomeou departamentos para "Tribes" e manteve deploy semestral.', failureReason: 'Mudou o vocabulário sem alterar estrutura de decisão, arquitetura nem cultura ("Spotify copy-paste").', prevention: 'Atacar gargalos reais de fluxo (aprovações, silos, deploy) antes de mudar nomes de cargos.' }
                ],
                readinessChecklist: [
                    { check: 'A liderança média entende seu novo papel de remover obstáculos em vez de cobrar tarefas?', rationale: 'A camada gerencial média é onde 70% das transformações travam se não for engajada.' },
                    { check: 'Nosso time consegue colocar valor em produção pelo menos a cada 2 semanas?', rationale: 'Sem entrega frequente funcionando, os 4 Valores ficam só na parede.' }
                ],
                antipatterns: [
                    'Copiar o "Modelo Spotify" achando que nomes bonitos geram cultura ágil.',
                    'Fazer "Mini-Cascata": 1 mês de especificação → 1 mês de código → 1 mês de QA.'
                ],
                expertInsights: [
                    'Fazer Ágil (Doing Agile = cerimônias) é fácil de copiar em 1 semana; Ser Ágil (Being Agile = mentalidade empírica) se mede pela velocidade com que a empresa aprende e se adapta!'
                ],
                metricFormulas: [
                    {
                        name: 'Termômetro de Agilidade Real vs. Teatro Ágil',
                        formulaExpression: '(Autonomia + EntregaFrequente + SegurancaPsicologica) ÷ 3',
                        unit: '% maturidade',
                        explanation: 'Avalia o equilíbrio real da transformação em 3 pilares (0 a 100 cada): autonomia de decisão do time, frequência de entregas reais em produção e segurança psicológica para expor problemas.',
                        applicationContext: 'Aplique no diagnóstico inicial com liderança e times para revelar se existe "Teatro Ágil" (alto ritual, baixa entrega/autonomia).',
                        presets: [
                            { label: '🔴 Teatro Ágil (25%)', values: { Autonomia: 20, EntregaFrequente: 25, SegurancaPsicologica: 30 } },
                            { label: '🟡 Em Transição (55%)', values: { Autonomia: 50, EntregaFrequente: 60, SegurancaPsicologica: 55 } },
                            { label: '🟢 Ágil Maduro (85%)', values: { Autonomia: 85, EntregaFrequente: 90, SegurancaPsicologica: 80 } }
                        ],
                        variables: [
                            { id: 'Autonomia', name: 'Autonomia real de decisão do time (0–100)', defaultValue: 55, min: 0, max: 100, step: 5 },
                            { id: 'EntregaFrequente', name: 'Entrega frequente em produção (0–100)', defaultValue: 60, min: 0, max: 100, step: 5 },
                            { id: 'SegurancaPsicologica', name: 'Segurança psicológica / cultura (0–100)', defaultValue: 50, min: 0, max: 100, step: 5 }
                        ],
                        chartConfig: { varyingVariableId: 'Autonomia', min: 0, max: 100, step: 10 },
                        evalFn: (v) => (v.Autonomia + v.EntregaFrequente + v.SegurancaPsicologica) / 3,
                        liveEquationFn: (v, r) => `(${v.Autonomia} + ${v.EntregaFrequente} + ${v.SegurancaPsicologica}) ÷ 3 = ${Math.round(r)}% de agilidade real`,
                        noteFn: (v, r) => r >= 75
                            ? `✅ Agilidade Real (${Math.round(r)}%)! Cultura, autonomia e entrega contínua se reforçam.`
                            : r >= 45
                                ? `⚠️ Zona de Transição (${Math.round(r)}%): ataque o pilar mais baixo antes de escalar novos rituais.`
                                : `🚨 Alerta de Teatro Ágil (${Math.round(r)}%)! Rituais sem autonomia e sem entrega frequente geram cinismo.`
                    }
                ],
                mastery: {
                    moduleTitle: 'Manifesto Ágil (4V · 12P) vs. "Teatro Ágil" (Cargo Cult)',
                    feynmanExplanation: {
                        child: 'Vestir a camisa do time de futebol não faz ninguém jogar bem — o que faz jogar bem é treinar passes juntos, olhar onde está o gol e mudar a jogada quando o adversário bloqueia!',
                        teen: 'Teatro Ágil é fazer Daily de 40 minutos só pra chefe controlar todo mundo e chamar projeto atrasado de "Sprint". Agilidade de verdade é entregar pedaços úteis rápido, ouvir o cliente e ajustar o rumo sem drama.',
                        college: 'O Manifesto Ágil (Snowbird, 2001) sintetiza 4 valores e 12 princípios centrados em entrega contínua de valor, adaptação empírica e empoderamento de times. Cargo Cult Agile ocorre quando práticas superficiais são copiadas sem os princípios subjacentes.',
                        expert: 'Transformações sustentáveis atuam simultaneamente em 3 camadas: arquitetura técnica desacoplada (Lei de Conway), modelo operacional orientado a fluxo de valor (Value Streams) e cultura generativa de liderança servidora.'
                    },
                    mentalModels: [
                        {
                            title: 'Culto à Carga (Cargo Cult) das Ilhas do Pacífico',
                            analogy: 'Construir torres de controle de bambu na praia imitando aeroportos reais não faz aviões de suprimento pousarem!',
                            mapping: [
                                { source: 'Torre de bambu vazia', target: 'Cerimônias mecânicas sem adaptação', explanation: 'Parece ágil por fora, mas não muda o resultado.' },
                                { source: 'Rádio e pista reais', target: 'CI/CD + Autonomia + Feedback do cliente', explanation: 'A infraestrutura invisível que faz o valor realmente pousar.' },
                                { source: 'Aviões trazendo carga', target: 'Valor real e aprendizado em produção', explanation: 'O único critério real de sucesso da transformação.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Cultura segue estrutura (Lei de Larman)', explanation: 'Se você mantém silos departamentais e metas individuais, os comportamentos antigos sobrevivem.', whyItMatters: 'Mude incentivos e estrutura de times, não só palestras.' },
                        { principle: 'Os 4 Valores não anulam o lado direito', explanation: 'Documentação enxuta e planos leves continuam úteis — apenas servem ao valor, nunca o substituem.', whyItMatters: 'Combate o mito de "ágil = bagunça sem documento".' },
                        { principle: 'Agilidade é meio, nunca fim', explanation: 'Nenhuma empresa existe para "ser ágil" — existe para encantar clientes e crescer de forma sustentável.', whyItMatters: 'Sempre conecte agilidade a métricas de negócio.' }
                    ],
                    problemContext: {
                        theProblem: 'Empresas investiam milhões em consultorias ágeis, mas 1 ano depois continuavam lentas e frustradas.',
                        theOldWay: 'Impor frameworks de cima para baixo (top-down) focando apenas em rituais e ferramentas.',
                        theSolution: 'Alinhar liderança aos 4 Valores, eliminar gargalos de entrega real e empoderar times multifuncionais ponta a ponta.',
                        paradigmShift: 'De "fazer rituais ágeis por obrigação" para "entregar valor frequente com autonomia e aprendizado empírico".'
                    },
                    mechanics: [
                        {
                            phase: '1. Auditar os 4 Valores no Comportamento Real da Empresa',
                            description: 'Compare o que está no discurso com o que realmente é premiado e punido no dia a dia.',
                            technicalDetails: 'Pergunte: "O que acontece quando um time descobre na Sprint 2 que uma ideia do diretor não funciona?"',
                            codeOrConfigExample: 'Teste Ácido:\n• Teatro Ágil → Esconde o dado e entrega o escopo até o fim.\n• Ágil Real   → Celebra o aprendizado cedo e pivota o backlog!'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Empresa tradicional com 10 squads fazendo Scrum há 1 ano mas com apenas 2 releases por ano',
                            inputs: [
                                { name: 'Rituais Scrum', value: '100% em dia' },
                                { name: 'Releases/Ano', value: '2 (semestrais)' },
                                { name: 'Causa Raiz', value: 'CAB manual + QA separado' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Expor o Gargalo Real', action: 'Mapearam que 70% do tempo era fila de QA externo e aprovação de janela semestral.', result: 'Liderança viu o Teatro Ágil' },
                                { step: '2. Integrar QA + CI/CD', action: 'Colocaram QA dentro da squad e automatizaram regressão crítica.', result: 'Releases quinzenais ativados' },
                                { step: '3. Medir Valor', action: 'Passaram a coletar feedback de clientes reais a cada 15 dias.', result: 'Retrabalho caiu 58%' }
                            ],
                            finalOutput: 'De 2 releases/ano para 24 releases/ano sem adicionar uma única reunião nova!',
                            businessImpact: 'Resposta rápida a concorrentes e fim do cinismo das equipes.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Ágil significa que não podemos ter documentação nem datas de referência.', reality: 'O Manifesto valoriza documentação útil e enxuta ("just enough") e previsibilidade baseada em dados reais.', howToAvoid: 'Documente decisões arquiteturais (ADRs) e contratos vivos; elimine relatórios mortos que ninguém lê.' }
                    ],
                    expertNuances: [
                        { nuance: 'Lei de Conway Reversa', scenario: 'Arquitetura monolítica obriga 6 squads a sincronizar cada deploy manualmente.', expertApproach: 'Redesenhe equipes em torno de domínios de negócio desacoplados (Team Topologies: Stream-Aligned Teams) para que a arquitetura evolua com autonomia real.' }
                    ],
                    activeRecall: [
                        { question: 'Quais são os 4 Valores oficiais do Manifesto Ágil (2001)?', hint: 'Indivíduos, Software, Colaboração e Mudanças.', answer: '1) **Indivíduos e interações** > processos; 2) **Software em funcionamento** > documentação abrangente; 3) **Colaboração com o cliente** > negociação de contratos; 4) **Responder a mudanças** > seguir um plano.' },
                        { question: 'O que caracteriza o "Teatro Ágil" (Cargo Cult Agile)?', hint: 'Pense em rituais copiados sem entrega nem autonomia.', answer: 'Copiar cerimônias e nomes modernos (Daily, Sprint, Squads) **mantendo comando e controle, silos e entregas lentas** sem aprendizado empírico.' }
                    ]
                }
            },
            {
                id: 'ag-mod-digital',
                title: 'Transformação Ágil vs. Transformação Digital (Fases & Sinergia)',
                executiveSummary: 'Por que digitalizar um processo burocrático apenas cria "burocracia mais rápida" — entenda a diferença exata entre Ágil e Digital e como sincronizar as fases das duas jornadas.',
                didacticExplanation: 'Muitos confundem comprar nuvem ou criar um app com Transformação Digital, ou acham que Ágil e Digital são sinônimos. Digitalização é tecnologia e modelo de negócio; Agilidade é o sistema operacional humano que permite iterar essa tecnologia na velocidade do mercado.',
                coreUseCases: [
                    'Alinhar diretoria de Negócio, CIO e Agile Coaches na mesma estratégia de transformação.',
                    'Evitar investir milhões em plataformas digitais que ninguém consegue atualizar rápido.',
                    'Sequenciar as fases de maturidade (Despertar → Pilotos → Escala → Cultura Viva).'
                ],
                implementationBottlenecks: [
                    'Comprar ferramentas caras (CRM/Cloud/IA) mantendo processos manuais engessados por trás.',
                    'Fazer "big bang" transformando 500 pessoas num único fim de semana sem pilotos validados.'
                ],
                successMetrics: [
                    'Novas fontes de receita digital combinadas com ciclos curtos de evolução (< 2 semanas).',
                    'Redução de etapas manuais e aumento de autosserviço do cliente (NPS subindo).'
                ],
                tradeOffs: [
                    { factor: 'Pilotos Verticais vs. Rollout Big Bang', advantage: 'Pilotos geram cases internos reais que convencem céticos pelo exemplo.', disadvantage: 'Exigem proteção executiva contra a "imunidade organizacional" nos primeiros 90 dias.' }
                ],
                failureCases: [
                    { scenario: 'Varejista criou aplicativo mobile moderno, mas qualquer troca de texto levava 45 dias de aprovação.', failureReason: 'Investiu em casca Digital sem Transformação Ágil nos processos internos.', prevention: 'Sincronizar modernização tecnológica com autonomia do time dono do canal.' }
                ],
                readinessChecklist: [
                    { check: 'Temos clareza do problema de negócio que a Transformação Digital + Ágil quer resolver?', rationale: 'Transformação sem meta de negócio vira modismo sem patrocínio.' },
                    { check: 'Escolhemos 1–2 fluxos de valor piloto de ponta a ponta antes de escalar?', rationale: 'Sucesso visível em 90 dias constrói tração orgânica.' }
                ],
                antipatterns: [
                    'Achar que colocar papel em PDF é Transformação Digital (isso é apenas digitização!).',
                    'Terceirizar 100% da transformação para consultoria sem desenvolver liderança interna.'
                ],
                expertInsights: [
                    'Diferença cirúrgica: **Digitização** = papel → PDF; **Digitalização** = processo no sistema; **Transformação Digital** = repensar a experiência e o modelo de negócio com o cliente no centro!'
                ],
                metricFormulas: [
                    {
                        name: 'Custo de Digitalizar Processo Quebrado (Desperdício Evitável)',
                        formulaExpression: 'InvestimentoDigital × (RetrabalhoSemAgilidade ÷ 100)',
                        unit: 'R$ mil desperdiçados',
                        explanation: 'Mostra quanto de um investimento em tecnologia/digitalização vira retrabalho quando a empresa constrói em cascata sem validação ágil contínua com clientes.',
                        applicationContext: 'Use com C-Level para justificar por que Transformação Digital precisa caminhar junto com Agilidade e Discovery.',
                        presets: [
                            { label: '🟢 Com Ágil + Discovery (10%)', values: { InvestimentoDigital: 1000, RetrabalhoPct: 10 } },
                            { label: '🟡 Parcial (30%)', values: { InvestimentoDigital: 1000, RetrabalhoPct: 30 } },
                            { label: '🔴 Sem Ágil / Cascata (55%)', values: { InvestimentoDigital: 1000, RetrabalhoPct: 55 } }
                        ],
                        variables: [
                            { id: 'InvestimentoDigital', name: 'Investimento no programa digital (R$ mil)', defaultValue: 1000, min: 200, max: 5000, step: 200 },
                            { id: 'RetrabalhoPct', name: '% de escopo refeito ou não usado', defaultValue: 35, min: 5, max: 70, step: 5 }
                        ],
                        chartConfig: { varyingVariableId: 'RetrabalhoPct', min: 5, max: 65, step: 10 },
                        evalFn: (v) => v.InvestimentoDigital * (v.RetrabalhoPct / 100),
                        liveEquationFn: (v, r) => `R$ ${v.InvestimentoDigital.toLocaleString('pt-BR')} mil × ${v.RetrabalhoPct}% = R$ ${Math.round(r).toLocaleString('pt-BR')} mil perdidos`,
                        noteFn: (v, r) => v.RetrabalhoPct <= 15
                            ? `✅ Baixo desperdício! Ciclos ágeis curtos protegem R$ ${Math.round(v.InvestimentoDigital - r).toLocaleString('pt-BR')} mil do investimento.`
                            : v.RetrabalhoPct <= 35
                                ? `⚠️ Atenção: R$ ${Math.round(r).toLocaleString('pt-BR')} mil estão virando retrabalho — acople Discovery e Sprints curtas!`
                                : `🚨 Desperdício crítico! Digitalizar sem agilidade queima R$ ${Math.round(r).toLocaleString('pt-BR')} mil em funcionalidades que o cliente não usa!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Transformação Ágil vs. Transformação Digital (Fases & Sinergia)',
                    feynmanExplanation: {
                        child: 'Comprar um carro super moderno (Digital) sem aprender a dirigir no trânsito (Ágil) não te leva longe — você precisa do carro bom E do motorista habilidoso!',
                        teen: 'Transformação Digital é trocar a locadora de DVD pelo streaming; Transformação Ágil é conseguir lançar melhorias no app toda semana ouvindo o que os assinantes querem.',
                        college: 'Enquanto a Transformação Digital redesenha canais, arquitetura de dados e proposta de valor via tecnologia, a Transformação Ágil reconfigura o modelo operacional (times, cadências, governança) para operar sob alta incerteza.',
                        expert: 'O acoplamento entre agilidade empresarial (Business Agility) e plataformas digitais componíveis (API-first, Cloud-native, Data-driven) cria a capacidade dinâmica de reconfigurar fluxos de valor com baixo custo marginal de mudança.'
                    },
                    mentalModels: [
                        {
                            title: 'Hardware (Digital) × Sistema Operacional (Ágil)',
                            analogy: 'O computador mais caro do mundo trava se rodar um sistema operacional burocrático dos anos 90.',
                            mapping: [
                                { source: 'Processador, Nuvem & IA', target: 'Transformação Digital', explanation: 'Habilita escala, dados em tempo real e novos modelos de receita.' },
                                { source: 'Sistema Operacional Fluido', target: 'Transformação Ágil', explanation: 'Define como pessoas decidem, colaboram e entregam valor.' },
                                { source: 'App rodando suave p/ usuário', target: 'Business Agility Real', explanation: 'Sinergia que gera velocidade + inovação sustentável.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Tecnologia amplifica o processo existente', explanation: 'Automatizar um processo ruim só produz erros mais rápido (Bill Gates).', whyItMatters: 'Simplifique o fluxo antes de codar ou comprar software.' },
                        { principle: 'Pilotos geram prova social interna', explanation: 'Um caso real de sucesso dentro da empresa vence 100 slides de consultoria.', whyItMatters: 'Comece pequeno, prove valor em 90 dias, depois escale.' },
                        { principle: 'O cliente é o norte das duas jornadas', explanation: 'Tanto Ágil quanto Digital existem para entregar mais valor com menos fricção.', whyItMatters: 'Evita vaidade tecnológica desconectada do cliente.' }
                    ],
                    problemContext: {
                        theProblem: 'Empresas lançavam programas "Digitais" caríssimos geridos em cascata tradicional que chegavam obsoletos ao mercado.',
                        theOldWay: 'Tratar TI como fábrica de projetos isolados comprando tecnologia sem mudar cultura nem autonomia.',
                        theSolution: 'Sincronizar modernização tecnológica (Cloud/APIs/Dados) com times ágeis multifuncionais orientados a produto.',
                        paradigmShift: 'De "projetos digitais pontuais em cascata" para "produtos digitais vivos evoluídos continuamente".'
                    },
                    mechanics: [
                        {
                            phase: '1. Sequenciar em 4 Fases (Despertar → Piloto → Escala → Cultura)',
                            description: 'Alinhe o "porquê" na diretoria, prove em 1–2 fluxos de valor piloto, remova entraves estruturais e expanda.',
                            technicalDetails: 'Meça cada fase por Lead Time de valor + NPS/receita, nunca por "% de pessoas treinadas".',
                            codeOrConfigExample: 'Fase 1 Alinhamento → Fase 2 Piloto 90d (Valor Real) → Fase 3 Escala por Value Stream → Fase 4 Evolução Contínua'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Seguradora digitalizando sinistros que levavam 21 dias manuais em papel',
                            inputs: [
                                { name: 'Prazo Anterior', value: '21 dias (7 departamentos)' },
                                { name: 'Abordagem', value: '1 Squad Ágil + App Digital' },
                                { name: 'Janela Piloto', value: '90 dias (MVP auto)' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Mapear Jornada do Cliente', action: 'Cortaram 5 etapas internas de carimbo antes de escrever código.', result: 'Fluxo caiu de 11 → 4 passos' },
                                { step: '2. Lançar MVP Digital', action: 'Envio de fotos pelo celular + aprovação automática p/ casos simples.', result: 'Sinistro simples em 48h' },
                                { step: '3. Iterar Semanalmente', action: 'Ajustaram tela de fotos com feedback real dos primeiros 500 segurados.', result: 'NPS saltou +34 pontos' }
                            ],
                            finalOutput: 'Sinistros de 21 dias para 48 horas + NPS +34 pontos já no piloto de 90 dias!',
                            businessImpact: 'Redução de 42% no custo operacional e patrocínio imediato para escalar às demais linhas.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Transformação Digital tem data para acabar (ex.: projeto de 12 meses).', reality: 'É uma capacidade organizacional contínua de adaptação — nunca "termina".', howToAvoid: 'Substitua mentalidade de "projeto com fim" por times estáveis donos de produtos vivos.' }
                    ],
                    expertNuances: [
                        { nuance: 'Orçamento Dinâmico vs. Orçamento Anual Engessado', scenario: 'Times ágeis validam oportunidade nova em março, mas precisam esperar o orçamento do ano que vem.', expertApproach: 'Migre de orçamento por projeto anual para financiamento trimestral de Value Streams (Beyond Budgeting / Lean Portfolio Management).' }
                    ],
                    activeRecall: [
                        { question: 'Qual a diferença essencial entre Transformação Ágil e Transformação Digital?', hint: 'Pessoas/Fluxo vs. Tecnologia/Modelo de Negócio.', answer: '**Transformação Ágil** muda cultura, autonomia e velocidade de entrega de valor; **Transformação Digital** usa tecnologia, dados e canais digitais para reinventar a experiência e o modelo de negócio.' },
                        { question: 'O que acontece quando uma empresa faz Transformação Digital SEM Transformação Ágil?', hint: 'Lembre do processo quebrado.', answer: 'Apenas **digitaliza a burocracia existente** — constrói produtos caros em cascata que demoram meses para atualizar e acumulam alto retrabalho.' }
                    ]
                }
            },
            {
                id: 'ag-mod-nubank',
                title: 'O Case Nubank & Maturidade de Organizações Exponenciais',
                executiveSummary: 'O estudo de caso prático do Nubank: como cultura obcecada pelo cliente, engenharia moderna (Clojure/Microsserviços/Cloud), autonomia de squads e dados em tempo real derrotaram estruturas bancárias centenárias.',
                didacticExplanation: 'O Nubank não venceu bancos gigantes porque tinha mais dinheiro — começou com um time minúsculo enfrentando um mercado concentrado. Venceu eliminando fricção real (zero agências, app simples, atendimento humano empoderado) com engenharia de altíssima velocidade.',
                coreUseCases: [
                    'Inspirar lideranças tradicionais com um caso brasileiro real de Ágil + Digital na prática.',
                    'Extrair princípios aplicáveis em empresas de qualquer porte (sem tentar copiar cegamente o tamanho).',
                    'Entender como cultura, engenharia e atendimento ao cliente formam um único produto.'
                ],
                implementationBottlenecks: [
                    'Achar que "isso só funciona em startup nascida digital" e não aplicar os princípios em empresas tradicionais.',
                    'Copiar o roxo e o discurso sem dar autonomia real ao atendimento e às squads.'
                ],
                successMetrics: [
                    'NPS elevado sustentado por resolução no 1º contato.',
                    'Custo de servir por cliente drasticamente menor que modelos legados.',
                    'Dezenas de experimentos e deploys diários com estabilidade.'
                ],
                tradeOffs: [
                    { factor: 'Empoderar a Ponta (Atendimento/Squads) vs. Scripts Rígidos', advantage: 'Encanta clientes e resolve problemas em minutos sem escalar 5 níveis.', disadvantage: 'Exige contratação criteriosa, cultura forte e guardrails claros.' }
                ],
                failureCases: [
                    { scenario: 'Empresa copiou "atendimento descolado com emojis" mas o atendente ainda não tinha permissão para resolver nada.', failureReason: 'Estética sem autonomia real na ponta.', prevention: 'Dar ferramentas e limites claros de alçada para quem fala com o cliente resolver na hora.' }
                ],
                readinessChecklist: [
                    { check: 'Mapeamos os 3 pontos de maior fricção/raiva do nosso cliente hoje?', rationale: 'Todo case exponencial começa atacando uma dor real ignorada pelo mercado.' },
                    { check: 'Nossos times têm dados reais de uso e feedback dos clientes sem esperar relatórios mensais?', rationale: 'Autonomia sem dados vira chute; dados + autonomia viram velocidade.' }
                ],
                antipatterns: [
                    'Usar "não somos o Nubank" como desculpa para manter fricções óbvias que dependem só de decisão interna.'
                ],
                expertInsights: [
                    'O maior segredo do Case Nubank não foi só tecnologia: foi tratar **atendimento (Xpeers) como parte do produto**, usando cada conversa para eliminar causas-raiz no app!'
                ],
                metricFormulas: [
                    {
                        name: 'Alavanca de Escala Digital (Custo de Servir Manual vs. Digital)',
                        formulaExpression: 'AtendimentosMes × (CustoManual − CustoDigital)',
                        unit: 'R$ economizados/mês',
                        explanation: 'Ilustra o poder econômico de transformar jornadas manuais/presenciais em autosserviço digital bem desenhado (como no Case Nubank): quanto maior a escala, maior a economia composta.',
                        applicationContext: 'Use para construir o business case executivo de digitalização + eliminação de fricções na jornada do cliente.',
                        presets: [
                            { label: '🟢 Operação Média (10 mil/mês)', values: { AtendimentosMes: 10000, CustoManual: 18, CustoDigital: 2 } },
                            { label: '🔵 Escala Alta (50 mil/mês)', values: { AtendimentosMes: 50000, CustoManual: 18, CustoDigital: 2 } },
                            { label: '🚀 Escala Massiva (100 mil/mês)', values: { AtendimentosMes: 100000, CustoManual: 18, CustoDigital: 2 } }
                        ],
                        variables: [
                            { id: 'AtendimentosMes', name: 'Volume de atendimentos/operações por mês', defaultValue: 20000, min: 5000, max: 100000, step: 5000 },
                            { id: 'CustoManual', name: 'Custo unitário no modelo legado/manual (R$)', defaultValue: 18, min: 5, max: 50, step: 1 },
                            { id: 'CustoDigital', name: 'Custo unitário no autosserviço digital (R$)', defaultValue: 2, min: 1, max: 15, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'AtendimentosMes', min: 10000, max: 100000, step: 10000 },
                        evalFn: (v) => Math.max(0, v.AtendimentosMes * (v.CustoManual - v.CustoDigital)),
                        liveEquationFn: (v, r) => `${v.AtendimentosMes.toLocaleString('pt-BR')} × (R$ ${v.CustoManual} − R$ ${v.CustoDigital}) = R$ ${Math.round(r).toLocaleString('pt-BR')}/mês`,
                        noteFn: (v, r) => `✅ Economia de R$ ${Math.round(r).toLocaleString('pt-BR')}/mês (~R$ ${Math.round(r * 12).toLocaleString('pt-BR')}/ano) além de liberar clientes de filas!`
                    }
                ],
                mastery: {
                    moduleTitle: 'O Case Nubank & Maturidade de Organizações Exponenciais',
                    feynmanExplanation: {
                        child: 'Enquanto os bancos antigos faziam as pessoas pegarem fila na agência e assinar 10 papéis, o Nubank colocou tudo num botão simples do celular e tratou cada pessoa como amigo!',
                        teen: 'O Nubank combinou 3 superpoderes: time de tecnologia muito rápido (lançando melhorias todo dia), zero agências físicas caras e atendimento humano que realmente resolve o problema em vez de jogar pra 5 setores.',
                        college: 'O Case Nubank demonstra o efeito multiplicador de alinhar Cultura (customer centricity + autonomia), Arquitetura (cloud-native + dados) e Fluxo Ágil (squads multidisciplinares + experimentação contínua), derrubando o custo de servir em ordens de magnitude.',
                        expert: 'Ao eliminar custos fixos legados, estruturar times autônomos por domínio com plataformas internas fortes (Platform Engineering) e retroalimentar o Product Discovery diretamente com sinais do atendimento, o Nubank converteu excelência operacional em fosso competitivo.'
                    },
                    mentalModels: [
                        {
                            title: 'Círculo Virtuoso do Custo de Servir',
                            analogy: 'Cada fricção removida no app reduz ligações no suporte, o que libera orçamento para melhorar ainda mais o app.',
                            mapping: [
                                { source: 'Ticket repetido no suporte', target: 'Sinal de Discovery para a Squad', explanation: 'Em vez de contratar mais atendentes, corrige-se a causa no produto.' },
                                { source: 'Autosserviço simples no app', target: 'Queda no Custo de Servir', explanation: 'Cliente resolve em 10 segundos sem esperar na linha.' },
                                { source: 'Cliente encantado (NPS alto)', target: 'Crescimento Orgânico (Boca a Boca)', explanation: 'Reduz custo de aquisição (CAC) e acelera escala.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Elimine a causa do suporte no produto', explanation: 'O melhor atendimento é aquele que o cliente nem precisou abrir porque o fluxo foi óbvio.', whyItMatters: 'Reduz custo e eleva satisfação simultaneamente.' },
                        { principle: 'Velocidade de aprendizado vence tamanho de orçamento', explanation: 'Squads pequenas iterando toda semana superam comitês gigantes que decidem a cada semestre.', whyItMatters: 'Base de qualquer transformação competitiva.' },
                        { principle: 'Cultura se prova nos detalhes', explanation: 'Autonomia sem burocracia na ponta cria lealdade que propaganda não compra.', whyItMatters: 'Diferencial difícil de copiar por concorrentes.' }
                    ],
                    problemContext: {
                        theProblem: 'Bancos tradicionais acumulavam burocracia, tarifas opacas, filas físicas e sistemas legados lentos para mudar.',
                        theOldWay: 'Atendimento por scripts rígidos em call centers terceirizados e projetos de TI de 18 meses.',
                        theSolution: 'Unir obsessão pelo cliente, squads autônomas, engenharia cloud-native e decisões guiadas por dados.',
                        paradigmShift: 'De "complexidade interna repassada ao cliente" para "simplicidade radical sustentada por agilidade + tecnologia".'
                    },
                    mechanics: [
                        {
                            phase: '1. Aplicar os 3 Princípios do Case na Sua Realidade Hoje',
                            description: '1) Liste os Top 5 motivos de contato no suporte; 2) Empodere 1 squad multifuncional para eliminar o nº 1 em 30 dias; 3) Meça queda de tickets e NPS.',
                            technicalDetails: 'Você não precisa nascer digital para aplicar o ciclo Suporte → Discovery → Produto!',
                            codeOrConfigExample: 'Loop Exponencial: Top 1 Motivo de Reclamação → Squad elimina fricção no fluxo → Menos tickets + Maior NPS!'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Empresa tradicional com 8.000 chamados/mês só para "reemitir 2ª via de boleto"',
                            inputs: [
                                { name: 'Volume Mensal', value: '8.000 chamados/mês' },
                                { name: 'Custo Atendimento', value: 'R$ 14 / chamado' },
                                { name: 'Esforço Solução', value: '2 Sprints (autoatendimento)' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Ouvir o Suporte', action: 'Squad sentou 2 horas com atendentes e viu que 40% das ligações eram só 2ª via.', result: 'Maior dor mapeada' },
                                { step: '2. Botão 1-Clique no App/WhatsApp', action: 'Entregaram envio automático de boleto em 2 semanas.', result: '78% migraram pro digital' },
                                { step: '3. Medir ROI', action: 'Contabilizaram queda de chamados no mês seguinte.', result: 'R$ 87k/mês economizados' }
                            ],
                            finalOutput: 'Retorno de R$ 1 milhão/ano com 2 semanas de desenvolvimento + clientes resolvendo em 10 segundos!',
                            businessImpact: 'Prova interna irrefutável do valor de unir Cultura de Cliente + Ágil + Digital.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Só startups sem legado conseguem aplicar os princípios do Case Nubank.', reality: 'Qualquer empresa tradicional pode começar eliminando o Top 1 ponto de fricção do cliente com uma squad empoderada.', howToAvoid: 'Foque nos princípios (cliente + dados + ciclos curtos), não em copiar o tamanho ou a stack do Nubank.' }
                    ],
                    expertNuances: [
                        { nuance: 'Escalar Cultura Sem Perder Velocidade', scenario: 'Empresa cresce de 50 para 2.000 pessoas e começa a ficar lenta como empresas tradicionais.', expertApproach: 'Invista em **Platform Engineering** (serviços internos self-service para squads) e mantenha times pequenos orientados a domínios claros para preservar autonomia na escala.' }
                    ],
                    activeRecall: [
                        { question: 'Como o Case Nubank conecta Atendimento ao Cliente com Product Discovery?', hint: 'Pense em eliminar a causa-raiz no produto.', answer: 'Trata o atendimento como parte do produto: os motivos recorrentes de contato retroalimentam as squads para **eliminar a fricção direto no app**, derrubando o custo de servir e elevando o NPS.' },
                        { question: 'Por que empresas tradicionais podem aplicar as lições do Nubank mesmo tendo legado?', hint: 'Comece pelo Top 1 atrito do cliente.', answer: 'Porque os princípios (empoderar squads pequenas, atacar o maior atrito real do cliente em ciclos curtos e medir impacto) funcionam em **qualquer fluxo de valor**, começando por pilotos focados.' }
                    ]
                }
            }
        ]
    };

    // =========================================================================
    // 2. TÉCNICAS DE ESTIMATIVA ÁGIL & PREVISÃO PROBABILÍSTICA
    // =========================================================================
    window.ENSINA_TUDO_CATALOG['estimativas-view'] = {
        themeColor: '#f59e0b',
        icon: '📏',
        kicker: 'Trilha Estruturada · 8 Técnicas · Fibonacci · WSJF · IA · Monte Carlo',
        subject: 'Técnicas de Estimativa & Previsão Ágil',
        overview: 'Estimar em Agilidade não é adivinhar horas exatas para cobrar desenvolvedores — é criar entendimento compartilhado sobre complexidade, expor riscos ocultos antes do código e construir previsões honestas com dados históricos reais.',
        corePhilosophy: 'Humanos são péssimos chutando durações absolutas ("vai levar 17 horas"), mas excelentes comparando tamanhos relativos ("isso dá o dobro daquela tarefa") — e melhores ainda quando substituem chutes por Throughput histórico e Simulação de Monte Carlo.',
        pillarsTitle: 'Pilares da Estimativa & Previsão Moderna',
        pillarsBadge: 'Relativa · Econômica · IA-Assisted · Probabilística',
        pillars: [
            {
                badge: '🃏 RELATIVA & CONSENSO (4)',
                badgeBg: '#fffbeb', badgeColor: '#b45309',
                items: [
                    { title: 'Planning Poker (Fibonacci)', desc: 'Votação simultânea sem ancoragem para gerar debate sobre incerteza e complexidade.' },
                    { title: 'T-Shirt Sizing (PP · P · M · G · GG)', desc: 'Estimativa macro ultra-rápida para Discovery e roadmaps trimestrais.' },
                    { title: 'Affinity & Magic Estimation', desc: 'Estimar 30–50 itens em 20 minutos por agrupamento visual silencioso.' }
                ]
            },
            {
                badge: '💰 ECONÔMICA & IA-ASSISTED (3)',
                badgeBg: '#eff6ff', badgeColor: '#1d4ed8',
                items: [
                    { title: 'WSJF (Cost of Delay ÷ Tamanho)', desc: 'Sequenciar trabalho pelo retorno econômico por unidade de esforço.' },
                    { title: 'Dot Voting', desc: 'Priorização democrática instantânea de riscos, dívidas técnicas e ideias.' },
                    { title: 'Estimativa Aumentada por IA', desc: 'Agentes lêem specs, propõem fatias e lembram edge cases — humanos decidem!' }
                ]
            },
            {
                badge: '🎲 PROBABILÍSTICA (#NOESTIMATES)',
                badgeBg: '#ecfdf5', badgeColor: '#047857',
                items: [
                    { title: 'Right-Sizing (Fatiar Igual)', desc: 'Quebrar histórias para caberem dentro do SLE (ex.: ≤ 5–8 dias).' },
                    { title: 'Throughput Histórico Real', desc: 'Contar quantos itens prontos o time realmente fecha por semana.' },
                    { title: 'Simulação de Monte Carlo (P85)', desc: 'Rodar milhares de simulações sobre dados reais para responder "Quando?" com 85% de confiança.' }
                ]
            }
        ],
        modules: [
            {
                id: 'est-mod-relativa',
                title: 'Estimativa Relativa (Planning Poker, T-Shirt, Affinity & Magic)',
                executiveSummary: 'Por que Fibonacci (1, 2, 3, 5, 8, 13) vence estimativas em horas, como eliminar o viés de ancoragem no Planning Poker e quando acelerar 5× usando T-Shirt Sizing ou Magic Estimation.',
                didacticExplanation: 'O valor do Planning Poker NÃO é o número final — é a conversa entre quem jogou "3" e quem jogou "13"! Essa divergência expõe em 2 minutos um risco de banco de dados ou requisito oculto que custaria dias de atraso.',
                coreUseCases: [
                    'Alinhar complexidade técnica e riscos ocultos em times Scrum recém-formados.',
                    'Estimar rapidamente 40+ itens de um trimestre usando T-Shirt ou Magic Estimation.',
                    'Evitar que o tech lead ou gerente ancore toda a sala falando o número primeiro.'
                ],
                implementationBottlenecks: [
                    'Converter Story Points em tabela fixa de horas ("1 ponto = 4 horas") — destrói o método!',
                    'Debater 25 minutos para decidir se um card é "3" ou "5".',
                    'Usar Story Points para comparar produtividade entre duas equipes diferentes.'
                ],
                successMetrics: [
                    'Refinamentos mais rápidos revelando edge cases antes da Sprint.',
                    'Time alinhado sobre 1 história-âncora (ex.: "o que é um 3 clássico neste time").',
                    'Redução de surpresas técnicas no meio do desenvolvimento.'
                ],
                tradeOffs: [
                    { factor: 'Planning Poker vs. Magic Estimation', advantage: 'Planning Poker aprofunda debate item a item; Magic Estimation estima 40 itens em 20 min.', disadvantage: 'Planning Poker fica lento em backlogs grandes; Magic Estimation exige mais maturidade.' }
                ],
                failureCases: [
                    { scenario: 'Gerente exigiu "1 Story Point = 8 horas" e cobrou justificativa quando um card de 2 pts levou 20h.', failureReason: 'Confundiu complexidade relativa com relógio determinístico.', prevention: 'Story Points medem esforço + complexidade + incerteza combinados — nunca horas exatas.' }
                ],
                readinessChecklist: [
                    { check: 'O time tem uma história-referência ("âncora") clara de tamanho 2 ou 3 para comparar?', rationale: 'Sem âncora de comparação, cada dev chuta numa escala diferente.' },
                    { check: 'A votação é revelada simultaneamente (evitando viés de ancoragem)?', rationale: 'Garante que juniores e especialistas opinem livremente antes de ouvir a liderança.' }
                ],
                antipatterns: [
                    'Fazer média aritmética das cartas (Ana jogou 2, João jogou 8 → "então fica 5" sem conversar!).',
                    'Pressionar o time para "aumentar a Velocity" (gera inflação instantânea de pontos!).'
                ],
                expertInsights: [
                    'Na sequência de Fibonacci, o salto cresce propositalmente (5 → 8 → 13 → 21) para refletir a **Lei de Weber**: quanto maior o item, menor a precisão — se deu 13+, NÃO discuta o número, **fatie a história**!'
                ],
                metricFormulas: [
                    {
                        name: 'Economia de Tempo: Planning Poker vs. Magic Estimation',
                        formulaExpression: '(Itens × 6 min) − (Itens × 1,2 min)',
                        unit: 'min economizados',
                        explanation: 'Compara o tempo gasto estimando um backlog grande item a item no Planning Poker (~6 min/item) vs. agrupamento silencioso no Magic Estimation (~1,2 min/item).',
                        applicationContext: 'Use ao planejar Release Planning ou trimestres com muitos itens para escolher a técnica certa para o volume!',
                        presets: [
                            { label: '🟢 Backlog Curto (10 itens)', values: { Itens: 10 } },
                            { label: '🟡 Trimestre (30 itens)', values: { Itens: 30 } },
                            { label: '🔴 Release Grande (60 itens)', values: { Itens: 60 } }
                        ],
                        variables: [
                            { id: 'Itens', name: 'Quantidade de histórias a estimar', defaultValue: 30, min: 5, max: 80, step: 5 }
                        ],
                        chartConfig: { varyingVariableId: 'Itens', min: 10, max: 80, step: 10 },
                        evalFn: (v) => (v.Itens * 6) - (v.Itens * 1.2),
                        liveEquationFn: (v, r) => `Poker (${v.Itens * 6} min) − Magic (${Math.round(v.Itens * 1.2)} min) = ${Math.round(r)} min economizados (${(r / 60).toFixed(1).replace('.', ',')}h)`,
                        noteFn: (v, r) => v.Itens <= 15
                            ? `✅ Para ${v.Itens} itens, Planning Poker cabe em ~${v.Itens * 6} min e gera excelente conversa!`
                            : `🚀 Para ${v.Itens} itens, Magic Estimation / Affinity economiza ~${(r / 60).toFixed(1).replace('.', ',')} horas da squad inteira!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Estimativa Relativa (Planning Poker, T-Shirt, Affinity & Magic)',
                    feynmanExplanation: {
                        child: 'Se alguém perguntar quantos centímetros exatos tem um prédio, você erra! Mas se perguntar "esse prédio tem o dobro da altura daquela casa?", você acerta na hora — isso é estimativa relativa!',
                        teen: 'No Planning Poker todo mundo escolhe a carta em segredo e vira junto (igual jogar carta na mesa). Se um escolheu 2 e outro escolheu 13, eles conversam 2 minutos e descobrem um problema escondido antes de programar!',
                        college: 'Técnicas de estimativa relativa (Planning Poker, T-Shirt Sizing, Affinity/Magic Estimation) exploram a precisão superior da comparação relativa humana (Lei de Weber-Fechner) e mitigam viés de ancoragem via revelação simultânea.',
                        expert: 'O ROI principal da estimativa relativa reside no alinhamento cognitivo e descoberta de risco (não no número escalar). Escalas não-lineares (Fibonacci) forçam fatiamento de itens de alta incerteza (≥13) antes do compromisso.'
                    },
                    mentalModels: [
                        {
                            title: 'A Altura dos Prédios (Comparação vs. Fita Métrica)',
                            analogy: 'A olho nu você erra a altura em metros de um edifício, mas sabe imediatamente se ele é P, M ou G comparado ao prédio vizinho.',
                            mapping: [
                                { source: 'Prédio vizinho conhecido', target: 'História-Âncora (ex.: 3 pontos)', explanation: 'Referência fixa para calibrar todas as comparações do time.' },
                                { source: 'Adivinhar centímetros exatos', target: 'Estimar em horas exatas', explanation: 'Falsa precisão que gera frustração e estresse.' },
                                { source: 'Olhar dois ângulos diferentes', target: 'Revelação Simultânea de Cartas', explanation: 'Revela riscos invisíveis que só uma pessoa da equipe percebeu.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'O valor está na conversa, não no número', explanation: 'Divergências extremas (2 vs. 13) são ouro puro para clarificar escopo e riscos.', whyItMatters: 'Evita surpresas no meio da Sprint.' },
                        { principle: 'Incerteza cresce exponencialmente com o tamanho', explanation: 'É por isso que Fibonacci pula de 5 → 8 → 13 → 21.', whyItMatters: 'Itens ≥ 13 gritam "me fatie antes de puxar!".' },
                        { principle: 'A ferramenta segue o volume', explanation: '10 itens = Planning Poker; 50 itens = Affinity / Magic / T-Shirt.', whyItMatters: 'Evita reuniões exaustivas de 4 horas.' }
                    ],
                    problemContext: {
                        theProblem: 'Times perdiam horas discutindo se uma tarefa levaria "14h ou 18h" e ainda assim estouravam o prazo por riscos ocultos.',
                        theOldWay: 'O Tech Lead chutava horas para todo o time e o gerente cobrava como contrato fixo.',
                        theSolution: 'Usar estimativa relativa coletiva (Planning Poker / T-Shirt / Magic) revelando cartas simultaneamente.',
                        paradigmShift: 'De "falsa precisão em horas individuais" para "alinhamento coletivo de complexidade e risco".'
                    },
                    mechanics: [
                        {
                            phase: '1. Rodar Planning Poker em 4 Passos Rápidos (≤ 5 min/item)',
                            description: '1) PO lê história; 2) Dúvidas rápidas; 3) Voto secreto + vira junto; 4) Só quem votou MENOR e MAIOR explica o porquê → revota 1×.',
                            technicalDetails: 'Se o debate passar de 3 minutos sem consenso, marque como Spike de investigação ou fatie o card.',
                            codeOrConfigExample: 'Regra do Poker: Ana votou 2 (já temos lib) · João votou 8 (precisa migrar tabela legado) → Convergem em 5 com risco mapeado!'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Release Planning com 45 histórias onde Planning Poker levaria 5 horas seguidas',
                            inputs: [
                                { name: 'Volume', value: '45 histórias novas' },
                                { name: 'Tempo Disponível', value: '60 minutos' },
                                { name: 'Técnica Escolhida', value: 'Magic Estimation' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Colunas Fibonacci na Mesa', action: 'Colocaram 1, 2, 3, 5, 8, 13 + história-âncora em cada coluna.', result: 'Escala visual clara' },
                                { step: '2. Distribuição Silenciosa (15 min)', action: 'Todos posicionaram os 45 cards em silêncio e marcaram os que "dançavam" de coluna.', result: '37 cards consensuais na hora' },
                                { step: '3. Debater Só os 8 Divergentes (25 min)', action: 'Focaram toda energia nos 8 cards polêmicos e fatiaram 3 que deram 13+.', result: 'Tudo estimado em 45 min!' }
                            ],
                            finalOutput: '45 histórias estimadas e riscos mapeados em 45 minutos (economia de 4 horas da squad)!',
                            businessImpact: 'Time descansado, backlog calibrado e riscos críticos descobertos cedo.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Vamos fazer a média das cartas quando o time diverge (2 e 8 → 5) para ir mais rápido.', reality: 'Fazer média sem conversar joga fora o único motivo de existir do Planning Poker: descobrir o risco que quem jogou 8 viu!', howToAvoid: 'Sempre dê 60 segundos para o menor e o maior voto explicarem o motivo antes de revotar.' }
                    ],
                    expertNuances: [
                        { nuance: 'Inflação de Story Points (Point Inflation)', scenario: 'Velocity sobe de 25 para 50 pontos em 3 meses, mas o número de entregas reais em produção continuou idêntico.', expertApproach: 'Sinal de que a liderança pressionou por "mais pontos". Abandone metas de Velocity e acompanhe Throughput real + Outcomes.' }
                    ],
                    activeRecall: [
                        { question: 'Por que as cartas do Planning Poker são reveladas simultaneamente?', hint: 'Pense em um viés cognitivo famoso.', answer: 'Para eliminar o **viés de ancoragem** — evitando que a opinião do líder ou do primeiro a falar influencie toda a sala.' },
                        { question: 'Quando usar Magic Estimation / Affinity em vez de Planning Poker?', hint: 'Pense no volume de histórias.', answer: 'Quando há **grandes volumes** (30–100 itens, ex.: Release Planning) e pouco tempo, concentrando o debate apenas nos poucos itens com forte divergência.' }
                    ]
                }
            },
            {
                id: 'est-mod-ia-wsjf',
                title: 'Estimativa Aumentada por IA (AI-Assisted) & Priorização WSJF',
                executiveSummary: 'Como usar agentes de IA (Claude Code / Specs) para acelerar refinamentos em até 70% levantando edge cases, testes e quebras de épicos — combinando inteligência artificial com validação humana e priorização econômica WSJF.',
                didacticExplanation: 'A IA lê uma especificação ou base de código em segundos e lembra cenários de erro, migrações e testes que humanos frequentemente esquecem na pressa. Mas só o time humano conhece o débito técnico oculto e o contexto político — IA acelera, humanos decidem!',
                coreUseCases: [
                    'Acelerar a quebra de épicos grandes em histórias fatiadas com critérios BDD.',
                    'Usar IA como "revisor cético" no refinamento para apontar riscos e edge cases esquecidos.',
                    'Combinar tamanho sugerido + Custo do Atraso (WSJF) para ordenar o backlog.'
                ],
                implementationBottlenecks: [
                    'Aceitar cegamente o número sugerido pela IA sem debate humano (viés de automação!).',
                    'Alimentar a IA com prompts vagos sem contexto da arquitetura real do projeto.'
                ],
                successMetrics: [
                    'Redução de 50–70% no tempo de preparação de refinamentos.',
                    'Queda de "esquecimentos" de testes, segurança e migração de dados no meio da Sprint.'
                ],
                tradeOffs: [
                    { factor: 'IA como Copiloto de Refinamento', advantage: 'Checklist instantâneo de edge cases, impactos em APIs e sugestões de fatiamento.', disadvantage: 'Não conhece instabilidades humanas/legadas fora do repositório.' }
                ],
                failureCases: [
                    { scenario: 'Time aceitou estimativa "2 pontos" sugerida pela IA sem notar que a API parceira exigia homologação manual de 10 dias.', failureReason: 'Confiança cega na IA sem revisão humana de dependências externas.', prevention: 'Sempre rodar revisão rápida de 5 min do time sobre a proposta da IA (Human-in-the-Loop).' }
                ],
                readinessChecklist: [
                    { check: 'Usamos a IA para sugerir quebra e riscos, mantendo a decisão final 100% com o time?', rationale: 'A IA acelera análise; a responsabilidade pelo compromisso é humana.' },
                    { check: 'Fornecemos contexto real (PRD, arquitetura, critérios) no prompt de refinamento?', rationale: 'Contexto rico elimina sugestões genéricas.' }
                ],
                antipatterns: [
                    'Substituir a conversa dos 3 Amigos por um texto gerado por IA que ninguém leu.'
                ],
                expertInsights: [
                    'Peça para a IA listar **"os 5 motivos mais prováveis desta história atrasar ou quebrar em produção"** — isso vale 10× mais do que pedir só um número de pontos!'
                ],
                metricFormulas: [
                    {
                        name: 'Ganho de Velocidade no Refinamento (Manual vs. IA + Revisão Humana)',
                        formulaExpression: '((HorasManual − HorasComIA) ÷ HorasManual) × 100%',
                        unit: '% tempo ganho',
                        explanation: 'Calcula o ganho de produtividade ao usar IA para preparar fatiamentos, critérios BDD e análise de riscos antes da sessão de validação humana.',
                        applicationContext: 'Use para mensurar o ROI de adotar copilotos de engenharia no refinamento e Discovery da squad.',
                        presets: [
                            { label: '🟡 Ganho Conservador (33%)', values: { HorasManual: 6, HorasComIA: 4 } },
                            { label: '🟢 Padrão Squad c/ IA (60%)', values: { HorasManual: 5, HorasComIA: 2 } },
                            { label: '🚀 Alta Maturidade Spec+IA (75%)', values: { HorasManual: 8, HorasComIA: 2 } }
                        ],
                        variables: [
                            { id: 'HorasManual', name: 'Horas de refinamento manual / Sprint', defaultValue: 6, min: 2, max: 16, step: 1 },
                            { id: 'HorasComIA', name: 'Horas com preparo IA + revisão humana', defaultValue: 2, min: 0.5, max: 10, step: 0.5 }
                        ],
                        chartConfig: { varyingVariableId: 'HorasComIA', min: 1, max: 8, step: 1 },
                        evalFn: (v) => v.HorasManual > 0 ? Math.max(0, ((v.HorasManual - v.HorasComIA) / v.HorasManual) * 100) : 0,
                        liveEquationFn: (v, r) => `((${v.HorasManual}h − ${String(v.HorasComIA).replace('.', ',')}h) ÷ ${v.HorasManual}h) × 100% = ${Math.round(r)}% (${(v.HorasManual - v.HorasComIA).toFixed(1).replace('.', ',')}h livres/Sprint)`,
                        noteFn: (v, r) => r >= 50
                            ? `🚀 Excelente ganho (${Math.round(r)}%)! A squad libera ${(v.HorasManual - v.HorasComIA).toFixed(1).replace('.', ',')}h por Sprint para foco em entrega e qualidade.`
                            : r >= 25
                                ? `✅ Bom ganho (${Math.round(r)}%). Padronize prompts de fatiamento SPIDR + BDD para evoluir ainda mais.`
                                : `⚠️ Ganho baixo (${Math.round(r)}%): revise se a IA está recebendo contexto real (arquitetura/PRD) antes da reunião.`
                    }
                ],
                mastery: {
                    moduleTitle: 'Estimativa Aumentada por IA (AI-Assisted) & Priorização WSJF',
                    feynmanExplanation: {
                        child: 'A IA é como um assistente super rápido que já separa todas as peças do quebra-cabeça por cor antes de você sentar na mesa — mas quem decide onde cada peça encaixa é você!',
                        teen: 'Antes da reunião, você joga a ideia na IA e pede: "quebra isso em partes pequenas, escreve os testes e me diz o que pode dar errado". O time entra na call já com 80% pronto e só ajusta o que a IA não sabe do sistema antigo!',
                        college: 'A estimativa aumentada por IA (AI-Assisted Estimation) combina análise automatizada de especificações e código (edge cases, impactos em módulos, critérios Gherkin) com validação humana (Human-in-the-Loop) e priorização econômica WSJF.',
                        expert: 'Integrar agentes de IA no refinamento Upstream reduz carga cognitiva mecânica e aumenta cobertura de cenários de borda, enquanto a calibração humana neutraliza o viés de automação incorporando débito técnico implícito e dependências organizacionais.'
                    },
                    mentalModels: [
                        {
                            title: 'Piloto Comercial + Piloto Automático / Radar',
                            analogy: 'O radar meteorológico detecta tempestades a 200 km antes do olho humano, mas o comandante decide a rota final.',
                            mapping: [
                                { source: 'Radar de tempestades', target: 'Agente de IA lendo Spec + Código', explanation: 'Expõe edge cases, testes e migrações esquecidas em segundos.' },
                                { source: 'Comandante na cabine', target: 'Squad (PO + Devs + QA)', explanation: 'Avalia contexto real, legado e confirma o compromisso.' },
                                { source: 'Plano de voo otimizado', target: 'Backlog fatiado + WSJF', explanation: 'Refinamento rápido com altíssima qualidade.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'IA acelera análise; humanos assumem compromisso', explanation: 'Nunca terceirize a responsabilidade da entrega para uma previsão de LLM.', whyItMatters: 'Mantém propriedade coletiva do time.' },
                        { principle: 'O maior valor da IA no refino são os riscos ocultos', explanation: 'Descobrir 3 edge cases antes de codar vale mais que adivinhar pontos.', whyItMatters: 'Reduz bugs e retrabalho na Sprint.' },
                        { principle: 'Contexto bom gera análise boa', explanation: 'Fornecer código/PRD/BDD reais elimina respostas genéricas.', whyItMatters: 'Base de engenharia agêntica madura.' }
                    ],
                    problemContext: {
                        theProblem: 'Times gastavam 6 horas por Sprint escrevendo histórias do zero e mesmo assim esqueciam cenários críticos de erro.',
                        theOldWay: 'Refinamentos manuais lentos começando numa tela em branco.',
                        theSolution: 'Usar IA para gerar pré-fatiamento, checklist de riscos e rascunho BDD, seguido de revisão rápida dos 3 Amigos.',
                        paradigmShift: 'De "escrever tudo do zero em reuniões longas" para "revisar, criticar e decidir sobre análise prévia assistida por IA".'
                    },
                    mechanics: [
                        {
                            phase: '1. Protocolo de Refinamento AI-Assisted (15 min)',
                            description: 'Alimente a IA com o problema + arquitetura → gere 3–5 fatias SPIDR + cenários BDD + Top 5 riscos → valide com o time.',
                            technicalDetails: 'Peça explicitamente: "O que pode dar errado em produção, segurança, performance ou dados legados?"',
                            codeOrConfigExample: 'Prompt Ouro: "Analise este épico, sugira fatiamento vertical SPIDR (≤3 dias/item), escreva 3 cenários BDD e liste 5 riscos ocultos."'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Épico complexo de "Integração com Gateway de Pagamento" para refinar em 1 hora',
                            inputs: [
                                { name: 'Escopo', value: 'Épico Gateway + Webhooks' },
                                { name: 'Pré-análise IA', value: '10 minutos antes da call' },
                                { name: 'Revisão 3 Amigos', value: '35 minutos' }
                            ],
                            stepByStepExecution: [
                                { step: '1. IA Analisa Spec + Repo', action: 'Propôs 5 histórias verticais e alertou sobre idempotência de webhooks duplicados.', result: 'Risco crítico pego cedo!' },
                                { step: '2. Time Ajusta Contexto', action: 'Tech Lead lembrou da instabilidade de homologação e ajustou tamanho de 8 → 13 (e fatiou em 2).', result: 'Calibração humana precisa' },
                                { step: '3. Priorizar com WSJF', action: 'Ordenaram primeiro pagamento Pix (maior WSJF) e deixaram boleto p/ Sprint seguinte.', result: 'Entrega 2 semanas antes' }
                            ],
                            finalOutput: 'Refinamento fechado em 45 min (em vez de 3h) com risco de pagamento duplicado prevenido antes da 1ª linha de código!',
                            businessImpact: 'Zero incidente financeiro no lançamento e maior velocidade do time.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Já que a IA estimou 3 pontos, não precisamos mais conversar na reunião.', reality: 'A IA não sabe se o ambiente de homologação caiu hoje nem conhece acordos informais de outros times.', howToAvoid: 'Use a saída da IA como ponto de partida para o debate de 15 min dos 3 Amigos, nunca como veredito final.' }
                    ],
                    expertNuances: [
                        { nuance: 'Neutralizando o Viés de Automação', scenario: 'Devs juniores ficam com receio de discordar da estimativa gerada pela IA.', expertApproach: 'Na facilitação, peça primeiro ao time para apontar **"o que a IA NÃO viu ou subestimou"** — estimula senso crítico ativo!' }
                    ],
                    activeRecall: [
                        { question: 'Qual o papel ideal da IA na estimativa e refinamento ágil?', hint: 'Copiloto vs. Decisor.', answer: 'Atuar como **copiloto preparador** (sugerir fatias, critérios BDD e expor edge cases/riscos ocultos), enquanto o **time humano** traz o contexto real e toma a decisão final.' },
                        { question: 'Qual é o risco de aceitar sem revisão o número sugerido pela IA?', hint: 'O que a IA não enxerga fora do texto?', answer: 'O **viés de automação** — a IA pode ignorar débito técnico oculto, instabilidades de ambiente e dependências humanas/externas.' }
                    ]
                }
            },
            {
                id: 'est-mod-montecarlo',
                title: '#NoEstimates, Right-Sizing & Previsão por Monte Carlo (P85)',
                executiveSummary: 'Como times maduros eliminam horas gastas pontuando Story Points usando Right-Sizing (itens pequenos de tamanho semelhante) + Throughput histórico + Simulação de Monte Carlo com 85% de confiança.',
                didacticExplanation: 'Em vez de gastar 4 horas por Sprint debatendo se algo vale 5 ou 8 pontos, você garante que toda história caiba no seu SLE (Right-Sizing) e usa o histórico real de quantos itens o time entrega por semana para simular milhares de futuros possíveis — exatamente como a meteorologia prevê a rota de um furacão!',
                coreUseCases: [
                    'Responder "Quantos itens entregamos até o fim do trimestre?" ou "Quando fechamos estes 40 itens?" com ciência.',
                    'Eliminar guerras políticas sobre Story Points e inflação de Velocity.',
                    'Recalcular prazos em 10 segundos toda vez que o escopo muda.'
                ],
                implementationBottlenecks: [
                    'Tentar usar Throughput contando juntos bugs de 1 hora e épicos de 2 meses (sem Right-Sizing!).',
                    'Não ter pelo menos 6–8 semanas de histórico real de entregas.'
                ],
                successMetrics: [
                    'Previsões de release acertando >85% das vezes sem 1 minuto gasto em Planning Poker.',
                    'Zero discussão sobre conversão de Story Points em horas.'
                ],
                tradeOffs: [
                    { factor: 'Monte Carlo + Right-Sizing vs. Story Points', advantage: 'Baseado em fatos reais (não opinião), zero custo de pontuação e atualiza instantaneamente.', disadvantage: 'Exige disciplina de fatiar itens grandes antes de cruzar o Commitment Point.' }
                ],
                failureCases: [
                    { scenario: 'Time parou de estimar mas deixou histórias gigantes de 30 dias entrarem sem fatiar.', failureReason: 'Confundiu #NoEstimates com "não quebrar trabalho".', prevention: 'Right-Sizing obrigatório no Replenishment: "Cabe no nosso SLE (ex.: ≤ 8 dias)?"' }
                ],
                readinessChecklist: [
                    { check: 'Temos histórico das últimas 8–12 semanas de Throughput (itens concluídos/semana)?', rationale: 'É a matéria-prima da simulação probabilística.' },
                    { check: 'Fatiamento (Right-Sizing) garante que itens sejam relativamente pequenos?', rationale: 'Mantém a distribuição estável e previsível.' }
                ],
                antipatterns: [
                    'Achar que #NoEstimates significa dizer "fica pronto quando ficar pronto" para o cliente.'
                ],
                expertInsights: [
                    '#NoEstimates NÃO é "sem previsão" — é **previsão MELHOR** (probabilística, contínua e baseada em dados reais em vez de palpites subjetivos)!'
                ],
                metricFormulas: [
                    {
                        name: 'Simulador Probabilístico (Média vs. Monte Carlo P85)',
                        formulaExpression: '(ItensRestantes ÷ ThroughputMedio) × (1 + Variancia% ÷ 100)',
                        unit: 'semanas (P85)',
                        explanation: 'Simula como a variabilidade do Throughput histórico amplia a margem segura (P85): quanto mais instável o fluxo, maior o colchão necessário para garantir 85% de confiança!',
                        applicationContext: 'Use ao negociar prazos de entrega de projetos ou releases com executivos sem depender de Story Points.',
                        presets: [
                            { label: '🟢 Fluxo Estável (15% var.)', values: { ItensRestantes: 30, ThroughputMedio: 6, VarianciaPct: 15 } },
                            { label: '🟡 Fluxo Moderado (30% var.)', values: { ItensRestantes: 30, ThroughputMedio: 6, VarianciaPct: 30 } },
                            { label: '🔴 Fluxo Instável (55% var.)', values: { ItensRestantes: 30, ThroughputMedio: 6, VarianciaPct: 55 } }
                        ],
                        variables: [
                            { id: 'ItensRestantes', name: 'Itens fatiados restantes no escopo', defaultValue: 30, min: 10, max: 100, step: 5 },
                            { id: 'ThroughputMedio', name: 'Throughput histórico (itens/semana)', defaultValue: 6, min: 2, max: 15, step: 1 },
                            { id: 'VarianciaPct', name: 'Variabilidade / risco histórico (%)', defaultValue: 25, min: 10, max: 60, step: 5 }
                        ],
                        chartConfig: { varyingVariableId: 'VarianciaPct', min: 10, max: 60, step: 5 },
                        evalFn: (v) => v.ThroughputMedio > 0 ? (v.ItensRestantes / v.ThroughputMedio) * (1 + v.VarianciaPct / 100) : 0,
                        liveEquationFn: (v, r) => `(${v.ItensRestantes} ÷ ${v.ThroughputMedio}) × (1 + ${v.VarianciaPct}%) = ${(v.ItensRestantes / v.ThroughputMedio).toFixed(1).replace('.', ',')} × ${(1 + v.VarianciaPct / 100).toFixed(2).replace('.', ',')} = ${r.toFixed(1).replace('.', ',')} sem`,
                        noteFn: (v, r) => v.VarianciaPct <= 20
                            ? `✅ Fluxo estável! Com ${v.VarianciaPct}% de variância, preveja ~${Math.ceil(r)} semanas com 85% de confiança.`
                            : v.VarianciaPct <= 35
                                ? `⚠️ Variabilidade moderada (${v.VarianciaPct}%): comunique ~${Math.ceil(r)} semanas (P85) e ataque bloqueios para estreitar o prazo!`
                                : `🚨 Alta instabilidade (${v.VarianciaPct}%): o prazo P85 salta para ~${Math.ceil(r)} semanas — estabilize WIP e Right-Sizing primeiro!`
                    }
                ],
                mastery: {
                    moduleTitle: '#NoEstimates, Right-Sizing & Previsão por Monte Carlo (P85)',
                    feynmanExplanation: {
                        child: 'Para saber quando vai acabar um pote com 30 biscoitos, você não mede o peso de cada biscoito com balança: você olha quantos biscoitos a família comeu nas últimas 5 semanas e calcula na hora!',
                        teen: 'Monte Carlo é rodar 10.000 simulações no computador sorteando sua velocidade real das semanas anteriores pra descobrir: "em 85% dos cenários a gente termina até o dia 20 de março". Sem precisar chutar pontos!',
                        college: 'A previsão probabilística via Simulação de Monte Carlo amostra empiricamente a série histórica de Throughput semanal (combinada com Right-Sizing) para gerar distribuições de data/escopo em percentis (P50, P85, P95), superando estimativas determinísticas.',
                        expert: 'Sob condições de fluxo estável e Right-Sizing disciplinado, a contagem simples de itens (Throughput) entrega correlação >0,90 com somatórios de Story Points — eliminando integralmente o custo de transação da estimativa subjetiva.'
                    },
                    mentalModels: [
                        {
                            title: 'Cone de Previsão de Furacão (Meteorologia)',
                            analogy: 'Meteorologistas não chutam uma linha única mágica — rodam milhares de simulações e mostram a faixa de 85% de probabilidade, recalculando todo dia.',
                            mapping: [
                                { source: 'Dados reais de vento e pressão', target: 'Throughput das últimas 8–12 semanas', explanation: 'Fatos observados substituem opinião otimista.' },
                                { source: '10.000 rotas simuladas', target: 'Simulação de Monte Carlo', explanation: 'Incorpora naturalmente semanas boas e semanas com feriados/bugs.' },
                                { source: 'Cone de 85% de probabilidade', target: 'Data P85 (Previsão Honesta)', explanation: 'Recalculada semanalmente conforme escopo e fluxo evoluem.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Histórico real vence otimismo humano', explanation: 'O cérebro sofre da Falácia do Planejamento — sempre subestima imprevistos; o histórico já embute feriados, bugs e bloqueios.', whyItMatters: 'Previsões deixam de ser desejos e viram estatística.' },
                        { principle: 'Right-Sizing substitui pontuação complexa', explanation: 'Se os itens cabem no SLE, contar itens funciona tão bem quanto pontuar cada um.', whyItMatters: 'Economiza horas da equipe toda semana.' },
                        { principle: 'Previsão é contínua, não estática', explanation: 'Rode novamente a cada 1–2 semanas para ajustar cedo se o escopo crescer.', whyItMatters: 'Zero surpresa no último dia.' }
                    ],
                    problemContext: {
                        theProblem: 'Equipes passavam horas estimando Story Points e mesmo assim erravam datas de entrega em 40–60% dos projetos.',
                        theOldWay: 'Somar horas/pontos chutados no início do trimestre e congelar uma data única rígida.',
                        theSolution: 'Aplicar Right-Sizing + Throughput histórico + Simulação de Monte Carlo (P85) recalculada continuamente.',
                        paradigmShift: 'De "chutes determinísticos caros" para "previsão probabilística contínua em 10 segundos".'
                    },
                    mechanics: [
                        {
                            phase: '1. Aplicar a Pergunta de Right-Sizing + Rodar Monte Carlo',
                            description: 'No refinamento, pergunte apenas: "Cabe dentro do nosso SLE (ex.: ≤ 7 dias)?" Se sim, entra; se não, fatia. Depois simule sobre o Throughput semanal.',
                            technicalDetails: 'Você pode rodar Monte Carlo gratuito em planilhas simples ou ActionableAgile/Jira em segundos.',
                            codeOrConfigExample: 'Histórico Throughput (últimas 8 sem): [4, 6, 5, 7, 3, 6, 5, 6]\nEscopo: 30 itens → Monte Carlo (10k rodadas) → P85 = 7 semanas!'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Squad madura gastando 4h/quinzena no Planning Poker com a mesma previsibilidade de contagem simples',
                            inputs: [
                                { name: 'Tempo em Poker', value: '8 horas/mês da squad' },
                                { name: 'SLE Atual', value: '8 dias (itens pequenos)' },
                                { name: 'Histórico', value: '12 semanas de Throughput' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Teste Paralelo (1 mês)', action: 'Compararam previsões via Story Points vs. contagem simples + Monte Carlo.', result: 'Acurácia idêntica (88%)' },
                                { step: '2. Adotar Right-Sizing', action: 'Trocaram pontuação pela checagem "Cabe em ≤ 8 dias?" e mantiveram conversa de risco.', result: 'Zero tempo em número' },
                                { step: '3. Reporte Executivo P85', action: 'Passaram a atualizar o forecast P85 toda sexta para o VP.', result: 'Confiança executiva máxima' }
                            ],
                            finalOutput: '8 horas/mês da equipe inteira devolvidas ao produto + previsibilidade de 88% comprovada!',
                            businessImpact: 'Menos burocracia, mais entregas e conversas executivas baseadas em risco real.'
                        }
                    ],
                    pitfalls: [
                        { misconception: '#NoEstimates significa que não precisamos mais conversar sobre requisitos nem quebrar histórias.', reality: 'A conversa técnica de entendimento e fatiamento CONTINUA — você só elimina o tempo gasto escolhendo um número.', howToAvoid: 'Mantenha refinamento dos 3 Amigos focado em BDD + Right-Sizing.' }
                    ],
                    expertNuances: [
                        { nuance: 'Correlação Contagem × Pontos', scenario: 'Stakeholder duvida que contar itens funcione sem Story Points.', expertApproach: 'Faça um gráfico rápido com os últimos 3 meses comparando Throughput (itens) vs. Velocity (pontos) do próprio time — em 90% dos times as curvas se sobrepõem quase perfeitamente!' }
                    ],
                    activeRecall: [
                        { question: 'Qual é o pré-requisito indispensável para usar #NoEstimates e Monte Carlo com precisão?', hint: 'Pense no tamanho relativo das histórias.', answer: '**Right-Sizing** (quebrar itens grandes para caberem dentro do SLE) + **histórico mínimo de Throughput** (6–12 semanas).' },
                        { question: 'Por que o histórico de Throughput já supera chutes humanos na Falácia do Planejamento?', hint: 'O que já está embutido nos dados reais das últimas semanas?', answer: 'Porque os dados históricos já carregam automaticamente **feriados, reuniões, bugs, bloqueios e interrupções reais** que o otimismo humano sempre esquece.' }
                    ]
                }
            }
        ]
    };
})();
