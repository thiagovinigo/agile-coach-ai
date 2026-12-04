// Dados Oficiais de Imersão "Ensina-Tudo Studio" — Lote 2B: Time de Elite & Especialista TFS / Azure DevOps
(function () {
    window.ENSINA_TUDO_CATALOG = window.ENSINA_TUDO_CATALOG || {};

    // =========================================================================
    // 3. TIME DE ELITE (CULTURA · ARISTÓTELES · LENCIONI · GITFLOW · DORA · HEALTH)
    // =========================================================================
    window.ENSINA_TUDO_CATALOG['elite-view'] = {
        themeColor: '#eab308',
        icon: '🏆',
        kicker: 'Trilha Estruturada · Playbook Completo de Cultura, Fluxo & Engenharia',
        subject: 'Time de Elite (Cultura, Fluxo & Engenharia)',
        overview: 'Um Time de Elite não nasce apenas contratando seniores brilhantes: nasce da combinação entre Segurança Psicológica (Projeto Aristóteles / Lencioni), fluxo puxado implacável contra Wait Time, engenharia limpa (GitFlow + CI/CD + DORA) e Health Check contínuo.',
        corePhilosophy: 'Pessoas brilhantes em um ambiente tóxico com fluxo quebrado entregam resultados medíocres; pessoas comuns em uma cultura de alta confiança com políticas explícitas e engenharia moderna entregam resultados extraordinários.',
        pillarsTitle: 'Os 3 Pilares de Um Time de Elite',
        pillarsBadge: 'Projeto Aristóteles · 5 Disfunções (Lencioni) · Engenharia & Fluxo',
        pillars: [
            {
                badge: '🧠 CULTURA & CONFIANÇA',
                badgeBg: '#fefce8', badgeColor: '#a16207',
                items: [
                    { title: 'Segurança Psicológica (Aristóteles)', desc: 'Fator nº 1 descoberto pelo Google: liberdade para errar, perguntar e discordar sem punição.' },
                    { title: 'Pirâmide de Lencioni', desc: 'Confiança → Conflito Saudável → Comprometimento → Responsabilidade → Resultados.' },
                    { title: 'Curva de Tuckman', desc: 'Forming → Storming → Norming → Performing (conduzir conflitos sem estagnar).' }
                ]
            },
            {
                badge: '⚙️ FLUXO & ENGENHARIA',
                badgeBg: '#eff6ff', badgeColor: '#1d4ed8',
                items: [
                    { title: 'Políticas, SLA & Right-Sizing', desc: 'Regras explícitas no board + SLA por Classe de Serviço + itens pequenos.' },
                    { title: 'GitFlow Limpo (TST → HML → PROD)', desc: 'Branches curtas, code review rápido, automação e deploys frequentes sem drama.' },
                    { title: 'Touch Time vs. Wait Time', desc: 'Atacar o tempo parado em filas (75%+ do Lead Time) em vez de pressionar horas extras.' }
                ]
            },
            {
                badge: '💚 EVOLUÇÃO CONTÍNUA',
                badgeBg: '#ecfdf5', badgeColor: '#047857',
                items: [
                    { title: 'Retrospectiva de Elite', desc: 'Dados reais de fluxo + segurança psicológica + experimentos mensuráveis.' },
                    { title: 'Gestão de Resistência & IA', desc: 'Conduzir adoção de mudanças e ferramentas de IA com transparência e propósito.' },
                    { title: 'Team Health Check', desc: 'Semáforo periódico (Spotify Health Check) avaliando 10+ dimensões da saúde do time.' }
                ]
            }
        ],
        modules: [
            {
                id: 'el-mod-cultura',
                title: 'Fundação Cultural: Projeto Aristóteles, Lencioni & Curva de Tuckman',
                executiveSummary: 'A ciência por trás dos times de altíssima performance: por que Segurança Psicológica é o fator nº 1 (Google), como destravar conflitos produtivos (Lencioni) e atravessar a fase de Storming (Tuckman).',
                didacticExplanation: 'O Google analisou 180+ times no Projeto Aristóteles e descobriu que NÃO importava tanto quem estava no time (QI ou currículo), mas COMO eles interagiam! Sem Segurança Psicológica e Confiança (base da pirâmide de Lencioni), ninguém aponta riscos e o time vira um grupo silencioso que só descobre problemas tarde demais.',
                coreUseCases: [
                    'Formar novas squads ou recuperar times que vivem em clima de silêncio ou culpa.',
                    'Ajudar líderes a transformar reuniões "mornas" (harmonia artificial) em debates técnicos francos.',
                    'Diagnosticar em que estágio da Curva de Tuckman o time está e qual postura o Coach deve adotar.'
                ],
                implementationBottlenecks: [
                    'Confundir Segurança Psicológica com "passar a mão na cabeça e não cobrar excelência".',
                    'Fugir do conflito saudável por educação (harmonia artificial gera ressentimento e decisões ruins).',
                    'Esperar que um time recém-formado opere em Performing no Dia 1 sem passar pelo Storming.'
                ],
                successMetrics: [
                    'Impedimentos e erros trazidos à tona em horas (não escondidos por semanas).',
                    'Debates técnicos diretos sobre ideias sem ataques pessoais.',
                    'Aumento consistente nos indicadores de confiança do Team Health Check.'
                ],
                tradeOffs: [
                    { factor: 'Alta Segurança + Alta Exigência (Zona de Aprendizado)', advantage: 'Combina acolhimento humano com padrão técnico elevado — onde nascem times de elite.', disadvantage: 'Exige exemplo diário da liderança admitindo erros e dando feedback franco com respeito.' }
                ],
                failureCases: [
                    { scenario: 'Ninguém discordou de uma arquitetura falha na reunião para não contrariar o arquiteto sênior.', failureReason: 'Falta de Segurança Psicológica + Medo de Conflito (2ª disfunção de Lencioni).', prevention: 'Liderança pede ativamente: "Qual o maior furo dessa proposta? Quero ouvir 3 objeções antes de fecharmos!"' }
                ],
                readinessChecklist: [
                    { check: 'Membros juniores se sentem à vontade para fazer perguntas "básicas" e apontar erros de seniores?', rationale: 'Termômetro real de Segurança Psicológica (Amy Edmondson).' },
                    { check: 'Temos acordos explícitos de convivência e tomada de decisão (Working Agreements)?', rationale: 'Acelera a travessia do Storming para o Norming.' }
                ],
                antipatterns: [
                    'Harmonia Artificial: todo mundo sorri na call e reclama no privado depois.',
                    'Post-mortems caçando "quem quebrou produção" em vez de "o que faltou no sistema".'
                ],
                expertInsights: [
                    'Matriz de Amy Edmondson: Alta Segurança Psicológica + **Baixa** Exigência = Zona de Conforto; Alta Segurança + **Alta** Exigência = **Zona de Alta Performance (Elite)**!'
                ],
                metricFormulas: [
                    {
                        name: 'Score de Saúde Cultural de Elite (Aristóteles × Lencioni)',
                        formulaExpression: '(Seguranca + ConflitoSaudavel + Responsabilidade) ÷ 3',
                        unit: '% saúde cultural',
                        explanation: 'Avalia os 3 alicerces comportamentais de um Time de Elite (0 a 100 cada): Segurança Psicológica, Conflito Construtivo (discordar de ideias sem atacar pessoas) e Responsabilidade Coletiva.',
                        applicationContext: 'Rode anonimamente com a squad a cada 6 semanas junto ao Health Check para guiar ações do Agile Coach.',
                        presets: [
                            { label: '🔴 Clima Defensivo (30%)', values: { Seguranca: 25, ConflitoSaudavel: 30, Responsabilidade: 35 } },
                            { label: '🟡 Zona de Conforto (58%)', values: { Seguranca: 80, ConflitoSaudavel: 45, Responsabilidade: 50 } },
                            { label: '🟢 Time de Elite (88%)', values: { Seguranca: 90, ConflitoSaudavel: 85, Responsabilidade: 90 } }
                        ],
                        variables: [
                            { id: 'Seguranca', name: 'Segurança Psicológica (0–100)', defaultValue: 70, min: 0, max: 100, step: 5 },
                            { id: 'ConflitoSaudavel', name: 'Conflito Construtivo sobre ideias (0–100)', defaultValue: 60, min: 0, max: 100, step: 5 },
                            { id: 'Responsabilidade', name: 'Cobrança mútua de padrões / resultados (0–100)', defaultValue: 65, min: 0, max: 100, step: 5 }
                        ],
                        chartConfig: { varyingVariableId: 'Seguranca', min: 0, max: 100, step: 10 },
                        evalFn: (v) => (v.Seguranca + v.ConflitoSaudavel + v.Responsabilidade) / 3,
                        liveEquationFn: (v, r) => `(${v.Seguranca} + ${v.ConflitoSaudavel} + ${v.Responsabilidade}) ÷ 3 = ${Math.round(r)}% de saúde cultural`,
                        noteFn: (v, r) => r >= 80
                            ? `🚀 Zona de Alta Performance (${Math.round(r)}%)! Confiança alta sustentando debates francos e excelência.`
                            : r >= 55
                                ? `⚠️ Em evolução (${Math.round(r)}%): se Segurança é alta mas Conflito/Responsabilidade baixos, cuidado com a Zona de Conforto!`
                                : `🚨 Alerta cultural (${Math.round(r)}%)! Trabalhe Segurança Psicológica e Blameless Post-mortems antes de exigir velocidade.`
                    }
                ],
                mastery: {
                    moduleTitle: 'Fundação Cultural: Projeto Aristóteles, Lencioni & Curva de Tuckman',
                    feynmanExplanation: {
                        child: 'No time de futebol dos amigos, ninguém tem medo de pedir a bola ou avisar que machucou o pé — porque todo mundo sabe que o time vai ajudar em vez de dar bronca!',
                        teen: 'O Google descobriu que times campeões não são os que têm só gênios, mas os que têm Segurança Psicológica: todo mundo pode falar a verdade, discordar numa boa e se cobrar pelo resultado sem climão.',
                        college: 'A alta performance de equipes repousa sobre a Segurança Psicológica (Edmondson / Projeto Aristóteles), a superação das 5 Disfunções de Patrick Lencioni (da Confiança até Resultados) e a facilitação consciente da Curva de Tuckman (Forming → Performing).',
                        expert: 'Times de elite operam no quadrante de alta segurança psicológica combinada a altos padrões de responsabilidade (accountability): falhas sistêmicas são analisadas sem culpa (blameless), enquanto desvios de acordos são tratados diretamente entre pares.'
                    },
                    mentalModels: [
                        {
                            title: 'A Pirâmide das 5 Disfunções (Patrick Lencioni)',
                            analogy: 'Não adianta cobrar o topo da pirâmide (Resultados) se a base (Confiança) está rachada!',
                            mapping: [
                                { source: 'Base: Ausência de Confiança', target: 'Ninguém admite erro ou pede ajuda', explanation: 'Destrói Transparência e atrasa tudo.' },
                                { source: 'Meio: Medo de Conflito', target: 'Harmonia artificial nas reuniões', explanation: 'Decisões técnicas fracas porque ninguém contraria ninguém.' },
                                { source: 'Topo: Desatenção aos Resultados', target: 'Ego individual acima do produto', explanation: 'Só é curado quando a base de confiança + conflito saudável está sólida.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Segurança Psicológica ≠ Baixa Exigência', explanation: 'É poder falar a verdade difícil sem medo de humilhação, mantendo barra técnica altíssima.', whyItMatters: 'Separa Time de Elite de Zona de Conforto.' },
                        { principle: 'Conflito de ideias é combustível de qualidade', explanation: 'Discordar forte da arquitetura sendo gentil com a pessoa gera decisões superiores.', whyItMatters: 'Elimina harmonia artificial.' },
                        { principle: 'Todo time novo passa por Storming', explanation: 'Atrito inicial não é fracasso — é etapa natural rumo ao Norming e Performing.', whyItMatters: 'Evita pânico precoce da liderança.' }
                    ],
                    problemContext: {
                        theProblem: 'Squads cheias de profissionais seniores entregavam menos do que times mais juniores por causa de ego, silêncio defensivo e brigas veladas.',
                        theOldWay: 'Trocar pessoas achando que o problema era só currículo técnico individual.',
                        theSolution: 'Construir Segurança Psicológica deliberada, acordos de time (Working Agreements), Blameless Post-mortems e facilitação ativa de conflitos.',
                        paradigmShift: 'De "coleção de estrelas individuais" para "sistema de alta confiança e cobrança mútua por resultados".'
                    },
                    mechanics: [
                        {
                            phase: '1. Instalar Rituais de Confiança (Working Agreements + Blameless)',
                            description: 'Cocrie 5 acordos de convivência, pratique "elogio em público + feedback direto 1:1" e conduza post-mortems focados no processo.',
                            technicalDetails: 'Líderes e seniores devem ser os PRIMEIROS a dizer "errei aqui / não sei isso" para sinalizar segurança ao grupo.',
                            codeOrConfigExample: 'Pergunta Blameless:\n❌ "Quem subiu esse bug?"\n✅ "O que no nosso pipeline/processo deixou esse bug passar e como blindamos juntos?"'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Squad sênior travada em Storming com PRs agressivos e reuniões silenciosas',
                            inputs: [
                                { name: 'Health Check Confiança', value: 'Vermelho (35%)' },
                                { name: 'Tempo em Review', value: '5 dias (comentários ríspidos)' },
                                { name: 'Intervenção', value: 'Working Agreements + Feedback' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Retro de Acordos (90 min)', action: 'Definiram regras explícitas de Code Review (criticar código, nunca pessoa; propor alternativa).', result: 'Fim dos ataques em PRs' },
                                { step: '2. Blameless Post-Mortem', action: 'No primeiro incidente do mês, Tech Lead agradeceu quem avisou cedo e focou na automação.', result: 'Segurança subiu na hora' },
                                { step: '3. Novo Health Check (6 sem)', action: 'Rodaram votação anônima comparando com o mês anterior.', result: 'Confiança saltou p/ 82%' }
                            ],
                            finalOutput: 'Confiança de 35% → 82% + Code Review caiu de 5 dias para 1 dia!',
                            businessImpact: 'Retenção de talentos críticos e aceleração real das entregas.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Time sem nenhuma discordância nas reuniões é sinal de maturidade.', reality: 'Ausência total de debate quase sempre indica medo de falar ou desinteresse (apathy).', howToAvoid: 'Use técnicas como "Advogado do Diabo" ou 1-2-4-All para garantir que todas as vozes apareçam.' }
                    ],
                    expertNuances: [
                        { nuance: 'Reinício da Curva de Tuckman', scenario: 'Time estava em Performing, mas 2 pessoas saíram e 2 novas entraram — e a produtividade caiu de repente.', expertApproach: 'Qualquer mudança relevante na composição devolve o time temporariamente para **Forming/Storming**! Refaça os Working Agreements logo na primeira semana.' }
                    ],
                    activeRecall: [
                        { question: 'Qual foi o fator nº 1 de eficácia de times descoberto pelo Projeto Aristóteles (Google)?', hint: 'Conceito popularizado por Amy Edmondson.', answer: '**Segurança Psicológica** — a crença compartilhada de que o time é seguro para correr riscos interpessoais, admitir erros e discordar sem punição.' },
                        { question: 'Quais são os 4 estágios clássicos da Curva de Tuckman?', hint: 'F → S → N → P.', answer: '**Forming** (Formação), **Storming** (Conflito/Tormenta), **Norming** (Normatização) e **Performing** (Alta Performance).' }
                    ]
                }
            },
            {
                id: 'el-mod-gitflow',
                title: 'Engenharia de Elite: GitFlow (TST → HML → PROD), SLA & Right-Sizing',
                executiveSummary: 'Como eliminar o "inferno do merge" e filas de homologação alinhando fluxo de branches (TST → HML → PROD), feature flags, SLA por classe de serviço e fatiamento Right-Sizing.',
                didacticExplanation: 'Mesmo o melhor quadro Kanban trava se cada desenvolvedor ficar 15 dias numa branch isolada acumulando 4.000 linhas de código. Times de Elite integram pequeno e frequente (branches curtas + CI verde), reduzem conflitos a quase zero e entregam com segurança.',
                coreUseCases: [
                    'Resolver gargalos crônicos de ambientes (TST / HML travados esperando janelas de deploy).',
                    'Acabar com conflitos de merge gigantes toda sexta-feira antes da release.',
                    'Definir SLAs claros de resposta e entrega por Classe de Serviço.'
                ],
                implementationBottlenecks: [
                    'Branches de feature abertas por 3 semanas gerando horas perdidas resolvendo conflitos.',
                    'Ambiente de Homologação (HML) compartilhado e quebrado travando 4 squads ao mesmo tempo.'
                ],
                successMetrics: [
                    'Tempo médio de vida de uma branch/PR menor que 24–48 horas.',
                    'Taxa de sucesso de builds e deploys acima de 95%.',
                    'Zero "dia do merge" traumático no fim da Sprint.'
                ],
                tradeOffs: [
                    { factor: 'Trunk-Based / Branches Curtas + Feature Flags vs. GitFlow Pesado', advantage: 'Integração contínua diária, zero merge hell e deploys sob demanda.', disadvantage: 'Exige disciplina de testes automatizados e uso consciente de feature flags.' }
                ],
                failureCases: [
                    { scenario: 'Time acumulou 18 features numa branch `develop` por 1 mês e precisou cancelar a release inteira porque 1 feature falhou.', failureReason: 'Acoplamento de múltiplas entregas na mesma branch longa sem feature flags.', prevention: 'Branches curtas (<2 dias) + Feature Flags permitindo subir código desacoplado do lançamento comercial.' }
                ],
                readinessChecklist: [
                    { check: 'Nossos PRs têm tamanho pequeno (<300 linhas) e são revisados no mesmo dia?', rationale: 'PRs pequenos recebem revisões 5× melhores e fluem sem fila.' },
                    { check: 'Cada ambiente (TST, HML, PROD) tem política clara de promoção automatizada?', rationale: 'Elimina passos manuais propensos a erro humano.' }
                ],
                antipatterns: [
                    'PR gigante de 2.500 linhas recebendo "LGTM" sem ninguém conseguir ler de verdade.',
                    'Congelar deploys na sexta-feira por medo (sintoma de falta de testes e rollback rápido).'
                ],
                expertInsights: [
                    'Regra prática de Code Review de Elite: **PR de 50 linhas → encontra bugs reais em 5 min; PR de 1.500 linhas → ninguém lê e passa bug para produção!**'
                ],
                metricFormulas: [
                    {
                        name: 'Custo Oculto de Branches Longas (Horas Perdidas em Merge & Retrabalho)',
                        formulaExpression: 'DiasBranchAberta × DevsNaBase × 0,4 h',
                        unit: 'h perdidas/branch',
                        explanation: 'Estima quantas horas de engenharia são queimadas resolvendo conflitos de merge, re-testando código divergente e aguardando reviews gigantes quando uma branch fica dias isolada.',
                        applicationContext: 'Use na Retrospectiva Técnica para convencer a squad a integrar diariamente com branches curtas (< 2 dias) e Feature Flags!',
                        presets: [
                            { label: '🟢 Integração Diária (1 dia)', values: { DiasBranchAberta: 1, DevsNaBase: 6 } },
                            { label: '🟡 Branch Média (5 dias)', values: { DiasBranchAberta: 5, DevsNaBase: 6 } },
                            { label: '🔴 Branch Longa (15 dias)', values: { DiasBranchAberta: 15, DevsNaBase: 6 } }
                        ],
                        variables: [
                            { id: 'DiasBranchAberta', name: 'Dias que a branch fica aberta sem merge', defaultValue: 5, min: 1, max: 20, step: 1 },
                            { id: 'DevsNaBase', name: 'Devs mexendo no mesmo repositório', defaultValue: 6, min: 2, max: 15, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'DiasBranchAberta', min: 1, max: 20, step: 2 },
                        evalFn: (v) => v.DiasBranchAberta * v.DevsNaBase * 0.4,
                        liveEquationFn: (v, r) => `${v.DiasBranchAberta} dias × ${v.DevsNaBase} devs × 0,4h = ${r.toFixed(1).replace('.', ',')}h de atrito/merge`,
                        noteFn: (v, r) => v.DiasBranchAberta <= 2
                            ? `✅ Integração limpa! Apenas ~${r.toFixed(1).replace('.', ',')}h de atrito — conflitos mínimos e review rápido.`
                            : v.DiasBranchAberta <= 6
                                ? `⚠️ Atrito crescendo (~${r.toFixed(1).replace('.', ',')}h perdidas): fatie em PRs menores com Feature Flags!`
                                : `🚨 Inferno de Merge! ${v.DiasBranchAberta} dias isolados custam ~${r.toFixed(1).replace('.', ',')}h em conflitos e risco de regressão!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Engenharia de Elite: GitFlow (TST → HML → PROD), SLA & Right-Sizing',
                    feynmanExplanation: {
                        child: 'Se 5 crianças montam um castelo de Lego em salas separadas e só juntam tudo no final do dia, nada encaixa! Se juntarem cada pedacinho a cada 10 minutos, tudo encaixa perfeito.',
                        teen: 'Branch longa é ficar 2 semanas codando sozinho sem juntar com o resto do time — na hora de dar merge explode tudo! Time de Elite sobe PR pequeno todo dia protegido por Feature Flag.',
                        college: 'A engenharia contínua (Trunk-Based Development / branches de curta duração, CI/CD automatizado TST→HML→PROD e Feature Flags) minimiza entropia de código, reduz tamanho de lote e habilita entregas frequentes com baixo Change Failure Rate.',
                        expert: 'Desacoplar deployment técnico (código em produção atrás de toggle) de release comercial (ativação para usuários) elimina dependências de janelas de homologação e transforma estabilidade em propriedade arquitetural.'
                    },
                    mentalModels: [
                        {
                            title: 'Interruptor de Luz (Feature Flag)',
                            analogy: 'Você passa toda a fiação elétrica na parede hoje com segurança, mas só liga o interruptor na sala quando o cliente estiver pronto.',
                            mapping: [
                                { source: 'Fiação instalada e testada', target: 'Deploy contínuo em PROD (Flag OFF)', explanation: 'Elimina acúmulo de código morto em branches longas.' },
                                { source: 'Acionar o interruptor', target: 'Ligar Feature Flag para 5% → 100%', explanation: 'Liberação gradual (Canary) com rollback em 1 segundo.' },
                                { source: 'Fios embolados no chão', target: 'Branches abertas por 15 dias', explanation: 'Gera conflitos caros e atrasa o time inteiro.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Dor frequente força automação', explanation: 'Se o deploy dói, faça mais vezes em lotes menores até ficar trivial e automatizado (Martin Fowler).', whyItMatters: 'Quebra o ciclo vicioso de releases raros e traumáticos.' },
                        { principle: 'Deploy ≠ Release', explanation: 'Subir código seguro para produção não obriga expor a tela imediatamente ao cliente.', whyItMatters: 'Feature Flags destravam integração diária.' },
                        { principle: 'PR pequeno = qualidade alta', explanation: 'Revisar 150 linhas gera feedback técnico real; 2.000 linhas geram aprovação cega.', whyItMatters: 'Diminui bugs e acelera Throughput.' }
                    ],
                    problemContext: {
                        theProblem: 'Toda quinta-feira antes da release o time parava 1 dia inteiro resolvendo conflitos de Git e corrigindo ambiente de HML quebrado.',
                        theOldWay: 'Branches longas de 2 semanas acumulando dezenas de mudanças sem integração diária.',
                        theSolution: 'Branches curtas (<48h), PRs pequenos, pipeline automatizado TST → HML → PROD e Feature Flags.',
                        paradigmShift: 'De "integração traumática no fim da Sprint" para "integração contínua diária sem drama".'
                    },
                    mechanics: [
                        {
                            phase: '1. Padronizar PRs Pequenos + Pipeline Automatizado',
                            description: 'Limite PRs a <300 linhas, exija CI verde (testes + lint) e combine SLA de Code Review em até 4 horas úteis.',
                            technicalDetails: 'Use Feature Flags para integrar trabalho incompleto na main sem quebrar usuários.',
                            codeOrConfigExample: 'Fluxo de Elite:\nBranch curta (<24h) → CI Verde → Review (<4h) → Merge → Deploy TST/HML Auto → Feature Flag PROD!'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Time de 7 devs perdendo toda sexta-feira em "Dia do Merge" para subir a Sprint',
                            inputs: [
                                { name: 'Vida Média de Branch', value: '9 dias' },
                                { name: 'Tamanho Médio PR', value: '1.100 linhas' },
                                { name: 'Horas em Merge/Sem', value: '14 horas da squad' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Adotar Feature Flags', action: 'Passaram a quebrar cada história em PRs diários pequenos integrados na main.', result: 'PR caiu p/ 180 linhas' },
                                { step: '2. SLA de Review = 4h', action: 'Priorizaram revisar PRs abertos toda manhã antes de abrir código novo.', result: 'Review caiu de 3d → 3h' },
                                { step: '3. Medir Atrito', action: 'Acompanharam horas perdidas em conflitos após 3 semanas.', result: 'Conflitos caíram 85%' }
                            ],
                            finalOutput: 'Fim do "Dia do Merge" + 12 horas semanais devolvidas à engenharia + deploys 4× mais seguros!',
                            businessImpact: 'Aumento direto do Throughput e drástica queda de bugs pós-release.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Feature Flags deixam o código sujo para sempre.', reality: 'Só ficam sujas se não houver política de limpeza: toda flag nasce com data/card de remoção após 100% de rollout.', howToAvoid: 'Crie automaticamente a tarefa de limpeza da flag assim que a feature estabilizar em produção.' }
                    ],
                    expertNuances: [
                        { nuance: 'Ambiente HML como Gargalo Compartilhado', scenario: '5 squads disputam o mesmo ambiente HML e uma quebra o teste da outra.', expertApproach: 'Invista em testes de contrato (Contract Testing) e ambientes efêmeros por PR (Preview Environments) para eliminar a fila única de HML.' }
                    ],
                    activeRecall: [
                        { question: 'Qual a diferença entre Deploy e Release usando Feature Flags?', hint: 'Pense no interruptor de luz.', answer: '**Deploy** é colocar o código testado em produção (com a flag desligada); **Release** é ativar a funcionalidade para os usuários no momento de negócio desejado.' },
                        { question: 'Por que PRs pequenos (<300 linhas) melhoram simultaneamente velocidade E qualidade?', hint: 'Compare revisar 150 vs. 2.000 linhas.', answer: 'Revisores conseguem ler de verdade (encontrando bugs reais antes de produção) e aprovam em horas em vez de dias, zerando filas de revisão.' }
                    ]
                }
            },
            {
                id: 'el-mod-health',
                title: 'Touch Time vs. Wait Time, Gestão de Resistência & Health Check',
                executiveSummary: 'Como atacar o inimigo invisível dos prazos (Wait Time), conduzir resistência a mudanças sem impor força bruta e rodar o Team Health Check para evoluir continuamente.',
                didacticExplanation: 'Mesmo times técnicos incríveis falham quando ignoram duas forças silenciosas: o Wait Time (cards esperando 80% do tempo parados) e a resistência humana a mudanças impostas. Medir saúde do time com Health Check periódico torna a evolução transparente e coletiva.',
                coreUseCases: [
                    'Reduzir prazos sem acelerar pessoas — apenas cortando tempo parado (Wait Time).',
                    'Conduzir equipes céticas diante de novas práticas ou adoção de IA sem gerar boicote.',
                    'Rodar o Spotify Health Check trimestralmente para mapear dores sistêmicas.'
                ],
                implementationBottlenecks: [
                    'Fazer Health Check e nunca agir sobre os indicadores que ficaram vermelhos (destrói credibilidade!).',
                    'Rotular pessoas resistentes como "difíceis" em vez de investigar qual medo/risco legítimo elas veem.'
                ],
                successMetrics: [
                    'Queda consistente do Wait Time % (elevando Eficiência de Fluxo).',
                    'Tendência positiva (setas verdes) no Health Check entre ciclos trimestrais.'
                ],
                tradeOffs: [
                    { factor: 'Co-criação da Mudança vs. Imposição Top-Down', advantage: 'Quem ajuda a construir a regra defende e sustenta a regra no dia a dia.', disadvantage: 'Leva algumas horas a mais de conversa inicial — mas economiza meses de resistência oculta.' }
                ],
                failureCases: [
                    { scenario: 'Gestão rodou Health Check em 8 squads, 6 deram vermelho em "Qualidade Técnica" e nada mudou por 6 meses.', failureReason: 'Coletar feedback sem ação cria cinismo permanente.', prevention: 'Escolher no máximo 1–2 temas vermelhos por trimestre com dono e prazo visíveis.' }
                ],
                readinessChecklist: [
                    { check: 'Sabemos qual percentual do nosso Lead Time é Touch Time vs. Wait Time?', rationale: 'Mostra exatamente onde está o maior ganho sem hora extra.' },
                    { check: 'Rodamos Health Check periódico transformando o Top 1 vermelho em plano de ação real?', rationale: 'Fecha o loop de melhoria contínua.' }
                ],
                antipatterns: [
                    'Usar o Health Check para punir ou ranquear squads.',
                    'Acelerar ainda mais o Touch Time (codar mais rápido) enquanto o card fica 10 dias parado esperando deploy.'
                ],
                expertInsights: [
                    'Toda "resistência à mudança" traz escondida uma **informação valiosa** (medo de perder qualidade, sobrecarga ou trauma de mudança antiga que deu errado) — ouça antes de convencer!'
                ],
                metricFormulas: [
                    {
                        name: 'Raio-X do Desperdício de Espera (Wait Time % do Lead Time)',
                        formulaExpression: '(WaitTime ÷ (TouchTime + WaitTime)) × 100%',
                        unit: '% espera parada',
                        explanation: 'Revela quanto do tempo total que o cliente espera é puro Wait Time (card parado em filas, bloqueios ou aprovações) versus Touch Time (trabalho ativo real).',
                        applicationContext: 'Use na Retrospectiva de Elite para provar que o caminho mais rápido para acelerar entregas é eliminar esperas, não fazer hora extra!',
                        presets: [
                            { label: '🟢 Time de Elite (30% espera)', values: { TouchTime: 3.5, WaitTime: 1.5 } },
                            { label: '🟡 Fluxo Médio (60% espera)', values: { TouchTime: 4, WaitTime: 6 } },
                            { label: '🔴 Fluxo Travado (82% espera)', values: { TouchTime: 2.5, WaitTime: 11.5 } }
                        ],
                        variables: [
                            { id: 'TouchTime', name: 'Touch Time — Trabalho ativo real (dias)', defaultValue: 3, min: 0.5, max: 15, step: 0.5 },
                            { id: 'WaitTime', name: 'Wait Time — Tempo parado em filas/esperas (dias)', defaultValue: 9, min: 0, max: 25, step: 0.5 }
                        ],
                        chartConfig: { varyingVariableId: 'WaitTime', min: 0, max: 20, step: 2 },
                        evalFn: (v) => (v.TouchTime + v.WaitTime) > 0 ? (v.WaitTime / (v.TouchTime + v.WaitTime)) * 100 : 0,
                        liveEquationFn: (v, r) => `(${String(v.WaitTime).replace('.', ',')}d ÷ ${String(v.TouchTime + v.WaitTime).replace('.', ',')}d totais) × 100% = ${Math.round(r)}% parado`,
                        noteFn: (v, r) => r <= 35
                            ? `🚀 Nível Elite! Apenas ${Math.round(r)}% de espera — eficiência de fluxo de ${Math.round(100 - r)}%!`
                            : r <= 65
                                ? `⚠️ ${Math.round(r)}% do prazo é espera parada (${String(v.WaitTime).replace('.', ',')}d): ataque gargalos de Review, QA e aprovações.`
                                : `🚨 Desperdício extremo! ${Math.round(r)}% do prazo do cliente é o card parado sem ninguém tocar — pare de pressionar velocidade de código e corte as filas!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Touch Time vs. Wait Time, Gestão de Resistência & Health Check',
                    feynmanExplanation: {
                        child: 'Se você vai cortar o cabelo, passa 15 minutos na cadeira (Touch Time) e 1 hora sentado esperando a vez (Wait Time). Para sair mais rápido, não adianta o barbeiro cortar correndo — é só acabar com a fila!',
                        teen: 'Health Check é o "check-up médico" do time: todo mundo vota verde, amarelo ou vermelho em saúde técnica, clareza, diversão e entregas — assim o time cura a dor antes de virar crise.',
                        college: 'A análise Touch Time vs. Wait Time direciona a melhoria contínua para filas e handoffs (onde residem 70–85% do Lead Time), enquanto o Squad Health Check (Henrik Kniberg) provê diagnóstico participativo multidimensional.',
                        expert: 'Combinar telemetria objetiva de Wait Time (hard data) com indicadores qualitativos do Team Health Check (soft data) e abordagem empática à resistência (ADKAR / Kotter) sustenta evolução cultural sem fadiga de mudança.'
                    },
                    mentalModels: [
                        {
                            title: 'A Barbearia (15 min na Cadeira vs. 60 min na Espera)',
                            analogy: 'Pressionar o barbeiro para cortar em 10 min piora o corte e economiza só 5 min; organizar a fila economiza 50 min!',
                            mapping: [
                                { source: '15 min cortando cabelo', target: 'Touch Time (Trabalho Ativo)', explanation: 'Já costuma ser rápido e focado.' },
                                { source: '60 min esperando sentado', target: 'Wait Time (Filas/Aprovações/QA)', explanation: 'Onde mora 80% da oportunidade de ganho real.' },
                                { source: 'Agendamento inteligente', target: 'Limites de WIP + Políticas Explícitas', explanation: 'Corta a espera sem estressar ninguém.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Otimize a espera, não o esforço individual', explanation: 'Cortar Wait Time entrega ganhos 3× a 5× maiores que horas extras.', whyItMatters: 'Sustentabilidade + velocidade real.' },
                        { principle: 'Resistência é dado, não inimigo', explanation: 'Ouvir céticos revela riscos reais que os entusiastas ignoraram.', whyItMatters: 'Transforma críticos em co-autores da solução.' },
                        { principle: 'Feedback sem ação destrói confiança', explanation: 'Um único problema vermelho resolvido vale mais que 10 planos perfeitos engavetados.', whyItMatters: 'Mantém o Health Check vivo e respeitado.' }
                    ],
                    problemContext: {
                        theProblem: 'Times trabalhavam até tarde tentando codar mais rápido, mas os prazos continuavam ruins e o clima caía a cada trimestre.',
                        theOldWay: 'Cobrar horas extras e impor mudanças de processo sem ouvir as dores reais do time.',
                        theSolution: 'Medir Touch vs. Wait Time, co-criar experimentos atacando filas e acompanhar evolução via Team Health Check.',
                        paradigmShift: 'De "trabalhar mais duro sob pressão" para "eliminar esperas sistêmicas e cuidar da saúde do time".'
                    },
                    mechanics: [
                        {
                            phase: '1. Rodar o Team Health Check em 60 Minutos (Semáforo + Tendência)',
                            description: 'Avalie 8–10 cartas (Entrega de Valor, Saúde do Código, Ritmo, Aprendizado, Diversão, Apoio) com Verde/Amarelo/Vermelho + seta (subindo/estável/caindo).',
                            technicalDetails: 'Escolha no máximo 1–2 cartas vermelhas ou em queda para atacar com dono e prazo nos próximos 30 dias.',
                            codeOrConfigExample: 'Health Check (8 cartas): 🟢 Valor ↗ | 🟢 Apoio → | 🟡 Ritmo → | 🔴 Saúde do Código ↘ → FOCO DO MÊS!'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Time resistente à adoção de IA e novas cadências após 2 transformações fracassadas',
                            inputs: [
                                { name: 'Clima Inicial', value: 'Alto ceticismo (Health Check 🔴)' },
                                { name: 'Wait Time Atual', value: '78% do Lead Time' },
                                { name: 'Ação', value: 'Co-criação + 1 experimento/mês' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Ouvir os Céticos Primeiro', action: 'Em vez de impor regras, perguntaram: "O que mais atrapalha seu dia hoje?" → ambiente de teste lento.', result: 'Resistência virou engajamento' },
                                { step: '2. Atacar Wait Time nº 1', action: 'Automatizaram o setup do ambiente que travava 4 dias por card.', result: 'Wait Time caiu de 78% → 44%' },
                                { step: '3. Introduzir IA onde Doía', action: 'Usaram IA para gerar massa de testes chatos (dor real deles!).', result: 'Adoção espontânea de 95%' }
                            ],
                            finalOutput: 'Wait Time reduzido quase pela metade e adoção voluntária de 95% sem impor nada à força!',
                            businessImpact: 'Transformação sustentável liderada pelo próprio time.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Rodar Health Check toda semana para monitorar o time de perto.', reality: 'Frequência excessiva gera fadiga de pesquisa sem tempo real para as melhorias surtirem efeito.', howToAvoid: 'Rode o Health Check a cada 6 a 12 semanas, mantendo ações visíveis no board entre ciclos.' }
                    ],
                    expertNuances: [
                        { nuance: 'Comparação Entre Times no Health Check', scenario: 'Diretor quer transformar o Health Check num ranking entre squads.', expertApproach: 'Nunca ranqueie squads pelo semáforo — senão todas passarão a votar "verde" por medo! Use o painel agregado apenas para a liderança identificar problemas sistêmicos comuns a várias squads.' }
                    ],
                    activeRecall: [
                        { question: 'Por que atacar o Wait Time acelera muito mais as entregas do que pressionar o Touch Time?', hint: 'Lembre da barbearia (15 min vs. 60 min).', answer: 'Porque em times de tecnologia **70% a 85% do Lead Time costuma ser Wait Time** (espera em filas, aprovações e bloqueios) — cortar esperas reduz prazos sem sacrificar qualidade nem gerar burnout.' },
                        { question: 'Qual a regra de ouro para o Team Health Check não perder credibilidade?', hint: 'O que precisa acontecer depois da votação?', answer: 'Sempre converter o **Top 1 ou 2 indicadores vermelhos/em queda em ações reais com dono e acompanhamento** — nunca coletar feedback sem agir.' }
                    ]
                }
            }
        ]
    };

    // =========================================================================
    // 4. ESPECIALISTA TFS / AZURE DEVOPS (HIERARQUIA · BOARDS · BRANCH POLICIES · CLOUD)
    // =========================================================================
    window.ENSINA_TUDO_CATALOG['tfs-view'] = {
        themeColor: '#0078d4',
        icon: '⚙️',
        kicker: 'Trilha Estruturada · Engenharia de Processos no TFS & Azure DevOps',
        subject: 'Especialista TFS & Azure DevOps',
        overview: 'Ferramenta mal configurada vira burocracia; bem configurada vira telemetria automática de ponta a ponta. Domine a hierarquia limpa de Work Items (Epic → Feature → Story → Task), Boards Kanban com Split Columns + WIP Limits, Branch Policies e migração segura para Cloud.',
        corePhilosophy: 'Configure o Azure DevOps para refletir o fluxo real do seu time (nunca o contrário!) garantindo rastreabilidade automática do objetivo estratégico até o commit em produção sem exigir preenchimento manual repetitivo.',
        pillarsTitle: 'Pilares da Excelência em TFS & Azure DevOps',
        pillarsBadge: 'Rastreabilidade · Fluxo Real · Governança Automatizada',
        pillars: [
            {
                badge: '🔗 HIERARQUIA & LINKS',
                badgeBg: '#eff6ff', badgeColor: '#0369a1',
                items: [
                    { title: 'Epic → Feature → Story/PBI → Task', desc: 'Árvore limpa ligando estratégia trimestral até execução diária sem níveis inúteis.' },
                    { title: 'Links Parent / Child & Related', desc: 'Habilita roll-up automático de progresso e mapas de dependências reais.' },
                    { title: 'Commit Linked (#WorkItemID)', desc: 'Rastreabilidade automática código ↔ requisito ↔ build ↔ release.' }
                ]
            },
            {
                badge: '📋 BOARDS KANBAN & WIP',
                badgeBg: '#ecfdf5', badgeColor: '#047857',
                items: [
                    { title: 'Split Columns (Doing / Done)', desc: 'Separa trabalho ativo de fila de espera dentro do Azure Boards (Flow Efficiency!).' },
                    { title: 'WIP Limits & Swimlanes', desc: 'Limites de WIP reais por coluna + raias para Classes de Serviço (Expedite, Standard).' },
                    { title: 'DoD por Coluna + Card Styles', desc: 'Políticas explícitas escritas na coluna e destaque automático para cards bloqueados/Aging.' }
                ]
            },
            {
                badge: '☁️ POLICIES & MIGRAÇÃO CLOUD',
                badgeBg: '#f5f3ff', badgeColor: '#6d28d9',
                items: [
                    { title: 'Branch Policies (Qualidade Auto)', desc: 'Exigir PR + Revisores + Build CI Verde + Work Item vinculado na main.' },
                    { title: 'Analytics Views & Flow Charts', desc: 'CFD, Lead Time e Cycle Time nativos sem precisar exportar planilhas manuais.' },
                    { title: 'Migração TFS → Azure DevOps Cloud', desc: 'Checklist seguro: limpeza de legado, Data Migration Tool, Dry-Run e Cutover.' }
                ]
            }
        ],
        modules: [
            {
                id: 'tfs-mod-hierarquia',
                title: 'Hierarquia de Work Items (E → F → S → T) & Rastreabilidade Ponta a Ponta',
                executiveSummary: 'Como estruturar a árvore limpa Epic → Feature → User Story/PBI → Task/Bug no TFS/Azure DevOps garantindo roll-up automático para executivos e rastreabilidade total do código até o valor entregue.',
                didacticExplanation: 'Quando um time cria Tasks soltas sem pai ou mistura Bugs e Features no mesmo nível, os gráficos de progresso quebram e ninguém sabe quanto falta para fechar uma entrega. Uma hierarquia disciplinada + link automático `#ID` no commit dá visibilidade instantânea sem reuniões de status.',
                coreUseCases: [
                    'Padronizar o backlog de múltiplas squads compartilhando o mesmo portfólio executivo.',
                    'Atender auditorias (SOX, Banco Central, ISO) com rastreabilidade automática commit ↔ história.',
                    'Usar colunas de Roll-up no Azure Boards para acompanhar % concluído em tempo real.'
                ],
                implementationBottlenecks: [
                    'Criar 7 níveis hierárquicos burocráticos que ninguém mantém atualizado.',
                    'Esquecer de vincular Parent/Child deixando dezenas de "itens órfãos" fora dos relatórios.',
                    'Tratar Bugs de produção como Tasks escondidas sem visibilidade no fluxo principal.'
                ],
                successMetrics: [
                    '95%+ dos commits e PRs vinculados automaticamente a um Work Item (`#ID`).',
                    'Zero itens órfãos no backlog ativo (toda Story ligada a uma Feature/Epic).',
                    'Relatórios executivos gerados automaticamente por Roll-up sem PowerPoint manual.'
                ],
                tradeOffs: [
                    { factor: 'Bug no Nível de Requirement vs. Bug como Task', advantage: 'Bug no nível de Requirement aparece no Board Kanban, entra no WIP e gera métricas de Lead Time/CFR.', disadvantage: 'Bugs triviais achados na própria Sprint antes de fechar a Story podem ficar como Task/checklist.' }
                ],
                failureCases: [
                    { scenario: 'Auditoria pediu prova de aprovação de uma mudança em produção e o time levou 3 dias caçando e-mails.', failureReason: 'Commits iam direto para a main sem Branch Policy exigindo `#WorkItemID` vinculado.', prevention: 'Ativar "Check for linked work items" na Branch Policy do Azure Repos (configuração de 2 minutos!).' }
                ],
                readinessChecklist: [
                    { check: 'Cada nível (Epic, Feature, Story, Task) tem definição clara de tamanho e dono?', rationale: 'Evita misturar projetos de 6 meses com tarefas de 2 horas.' },
                    { check: 'A política de exigir Work Item vinculado no PR está ativa no Azure Repos?', rationale: 'Automatiza 100% da rastreabilidade sem depender de memória humana.' }
                ],
                antipatterns: [
                    'Criar uma Task de 15 minutos para cada pequeno passo (microgerenciamento no board!).',
                    'Duplicar o mesmo card em dois projetos diferentes manualmente.'
                ],
                expertInsights: [
                    'Ative a coluna **Progress by Work Items** (Roll-up) nas Views de Features/Epics — executivos acompanham progresso real em tempo real sem interromper a squad!'
                ],
                metricFormulas: [
                    {
                        name: 'Índice de Rastreabilidade Automatizada (Commits c/ #WorkItem)',
                        formulaExpression: '(CommitsVinculados ÷ TotalCommitsMes) × 100%',
                        unit: '% rastreável',
                        explanation: 'Mede qual percentual das mudanças de código em produção tem rastreabilidade automática até a User Story/Bug e aprovação de negócio no Azure DevOps.',
                        applicationContext: 'Use para auditar governança de engenharia e justificar a ativação da Branch Policy obrigatória de Work Item.',
                        presets: [
                            { label: '🔴 Sem Policy (35%)', values: { CommitsVinculados: 35, TotalCommitsMes: 100 } },
                            { label: '🟡 Manual (75%)', values: { CommitsVinculados: 75, TotalCommitsMes: 100 } },
                            { label: '🟢 Policy Ativa (100%)', values: { CommitsVinculados: 100, TotalCommitsMes: 100 } }
                        ],
                        variables: [
                            { id: 'CommitsVinculados', name: 'PRs / Commits vinculados a #WorkItem', defaultValue: 85, min: 0, max: 200, step: 5 },
                            { id: 'TotalCommitsMes', name: 'Total de PRs / Commits no mês', defaultValue: 100, min: 10, max: 200, step: 10 }
                        ],
                        chartConfig: { varyingVariableId: 'CommitsVinculados', min: 10, max: 100, step: 10 },
                        evalFn: (v) => v.TotalCommitsMes > 0 ? Math.min(100, (v.CommitsVinculados / v.TotalCommitsMes) * 100) : 0,
                        liveEquationFn: (v, r) => `(${v.CommitsVinculados} ÷ ${v.TotalCommitsMes}) × 100% = ${Math.round(r)}% de rastreabilidade`,
                        noteFn: (v, r) => r >= 95
                            ? `✅ Governança de Elite (${Math.round(r)}%)! Auditoria e Release Notes podem ser gerados automaticamente.`
                            : r >= 70
                                ? `⚠️ Rastreabilidade parcial (${Math.round(r)}%): ative "Check for linked work items" na Branch Policy para chegar a 100%!`
                                : `🚨 Risco de auditoria (${Math.round(r)}%)! Mais de ${Math.round(100 - r)}% do código entra sem vínculo com demanda — ligue a Branch Policy hoje.`
                    }
                ],
                mastery: {
                    moduleTitle: 'Hierarquia de Work Items (E → F → S → T) & Rastreabilidade Ponta a Ponta',
                    feynmanExplanation: {
                        child: 'É igual a pastas dentro de pastas: a caixa grande é o Projeto (Epic), dentro dela ficam os capítulos (Features), dentro os pedaços que entregamos pro cliente (Stories) e os passinhos técnicos (Tasks)!',
                        teen: 'Quando você escreve `#1234` no Pull Request do Azure DevOps, o sistema conecta automaticamente seu código, o teste, o deploy e a história do PO — zero trabalho manual de relatório!',
                        college: 'A hierarquia padronizada de Work Items (Epic → Feature → User Story/PBI → Task) acoplada a links tipados (Parent/Child, Predecessor/Successor) e vinculação obrigatória em Pull Requests cria um grafo completo de rastreabilidade de portfólio à produção.',
                        expert: 'Configurar Process Templates enxutos, Area Paths alinhados a Value Streams e policies automatizadas no Azure Repos transforma o Azure DevOps em fonte única de verdade (SSOT) para métricas de fluxo, compliance regulatório e Release Notes automáticas.'
                    },
                    mentalModels: [
                        {
                            title: 'Código de Barras da Encomenda (Rastreamento Ponta a Ponta)',
                            analogy: 'Com um único código (`#ID`), você sabe exatamente quem pediu, onde está passando, quem revisou e quando chegou ao destino.',
                            mapping: [
                                { source: 'Pedido do Cliente (Trimestre)', target: 'Epic / Feature', explanation: 'Visão de portfólio e progresso automático via Roll-up.' },
                                { source: 'Pacote Individual Entregável', target: 'User Story / PBI / Bug', explanation: 'Unidade de valor que atravessa o Board Kanban (Lead Time).' },
                                { source: 'Etiqueta de Rastreio no Pacote', target: 'Commit / PR com #WorkItemID', explanation: 'Liga código, build CI e deploy em produção automaticamente.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Menos níveis, mais clareza', explanation: '4 níveis (Epic → Feature → Story → Task) resolvem 99% das empresas.', whyItMatters: 'Evita burocracia que ninguém mantém.' },
                        { principle: 'Automação vence disciplina manual', explanation: 'Uma Branch Policy de 2 cliques garante 100% de rastreabilidade sem cobrar ninguém.', whyItMatters: 'Elimina esquecimentos humanos.' },
                        { principle: 'Área Path = Time · Iteration Path = Tempo', explanation: 'Separar dono (Area) de cadência (Iteration) evita caos em projetos compartilhados.', whyItMatters: 'Arquitetura limpa no Azure DevOps.' }
                    ],
                    problemContext: {
                        theProblem: 'Diretoria não conseguia ver o avanço real das iniciativas e auditorias travavam por falta de vínculo entre demandas e código.',
                        theOldWay: 'Planilhas paralelas no Excel atualizadas manualmente toda sexta-feira pelos Agile Masters.',
                        theSolution: 'Padronizar hierarquia E→F→S→T, ligar Roll-up nativo e exigir `#WorkItemID` via Branch Policy.',
                        paradigmShift: 'De "relatórios manuais em Excel/PPT" para "rastreabilidade viva e automática direto do fluxo de engenharia".'
                    },
                    mechanics: [
                        {
                            phase: '1. Configurar Hierarquia + Branch Policy de Link Obrigatório',
                            description: 'Defina a regra de tamanho por nível e ative `Check for linked work items = Required` na branch `main`.',
                            technicalDetails: 'No Azure Boards, habilite `Working with bugs → Bugs are managed with requirements` para visibilidade real de defeitos.',
                            codeOrConfigExample: 'Epic (Trimestre) → Feature (Mês) → User Story/Bug (≤ 8 dias, vai no Board) → Task (Opcional, horas)'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Empresa financeira levando 4 dias para montar evidências de auditoria de releases',
                            inputs: [
                                { name: 'Rastreabilidade Antes', value: '42% manual' },
                                { name: 'Itens Órfãos', value: '180 stories sem Feature' },
                                { name: 'Tempo Auditoria', value: '4 dias / trimestre' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Saneamento da Árvore', action: 'Vincularam stories ativas às Features e ativaram colunas Roll-up.', result: 'Painel executivo ao vivo' },
                                { step: '2. Ligar Policy #ID na Main', action: 'Configuraram vínculo obrigatório de Work Item em todos os PRs.', result: 'Rastreabilidade foi p/ 100%' },
                                { step: '3. Exportar Evidência no Pipeline', action: 'Azure Pipelines passou a gerar lista automática de Work Items por Release.', result: 'Auditoria em 10 minutos!' }
                            ],
                            finalOutput: 'Tempo de auditoria caiu de 4 dias para 10 minutos + zero planilhas paralelas de status!',
                            businessImpact: 'Compliance 100% garantido e economia de dezenas de horas mensais de gestão.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Toda User Story obrigatoriamente precisa ser quebrada em 10 Tasks de 1 hora no Azure DevOps.', reality: 'Micro-tasks geram trabalho burocrático de ficar movendo card o dia inteiro sem melhorar a entrega.', howToAvoid: 'Use Tasks apenas quando ajudarem a coordenação técnica real (ou use Checklist leve dentro do card).' }
                    ],
                    expertNuances: [
                        { nuance: 'Delivery Plans 2.0 (Dependências Multi-Squad)', scenario: '5 squads no mesmo Azure DevOps descobrem dependências cruzadas só na semana do deploy.', expertApproach: 'Use **Delivery Plans** nativo do Azure Boards com links `Predecessor / Successor` — o painel acende alertas vermelhos automáticos se uma squad atrasar a dependência da outra!' }
                    ],
                    activeRecall: [
                        { question: 'Qual configuração no Azure Repos garante 100% de rastreabilidade entre código e demanda sem depender de memória humana?', hint: 'Fica nas Branch Policies da main.', answer: 'Ativar **`Check for linked work items` (Required)** nas Branch Policies da branch principal (`main`).' },
                        { question: 'Qual a diferença entre Area Path e Iteration Path no Azure DevOps?', hint: 'Quem faz vs. Quando faz.', answer: '**Area Path** identifica a equipe/domínio dono do item; **Iteration Path** define o recorte de tempo (Sprint/Release).' }
                    ]
                }
            },
            {
                id: 'tfs-mod-boards',
                title: 'Boards Kanban Profissionais: Split Columns, WIP Limits & Políticas',
                executiveSummary: 'Como configurar o Azure Boards como um verdadeiro sistema Kanban profissional: colunas divididas (Doing/Done), Limites de WIP reais, Definition of Done escrita em cada coluna, Swimlanes e alertas visuais de bloqueio.',
                didacticExplanation: 'O board padrão do Azure DevOps vem só com `New / Active / Resolved / Closed` — que esconde completamente onde o trabalho trava! Em 15 minutos de configuração (Split Columns, WIP Limits, Styles de cor para bloqueio e DoD na coluna) você transforma o Azure Boards numa máquina de visibilidade.',
                coreUseCases: [
                    'Transformar o Azure Boards padrão em um quadro Kanban de alto nível.',
                    'Revelar filas ocultas entre Dev, Code Review, QA e Homologação usando Split Columns.',
                    'Destacar automaticamente cards bloqueados ou envelhecidos (Card Styling Rules).'
                ],
                implementationBottlenecks: [
                    'Usar apenas as 3 colunas padrão do template Agile/Scrum sem mapear o fluxo real.',
                    'Colocar Limite de WIP no Azure Boards mas ignorar quando o cabeçalho fica vermelho.'
                ],
                successMetrics: [
                    'Identificação imediata de gargalos via Split Columns (Done enchendo = etapa seguinte travada!).',
                    'Zero card bloqueado invisível graças a Card Styling automático (borda/fundo vermelho).'
                ],
                tradeOffs: [
                    { factor: 'Split Columns (Doing / Done) no Azure Boards', advantage: 'Expõe exatamente o Wait Time dentro da própria ferramenta sem precisar criar o dobro de colunas.', disadvantage: 'Exige 10 minutos de alinhamento para o time mover para Done quando termina sua parte.' }
                ],
                failureCases: [
                    { scenario: 'Cards ficavam 8 dias em "Active" e ninguém sabia se o dev estava codando ou esperando revisão.', failureReason: 'Falta de colunas explícitas e Split Column (Doing / Done).', prevention: 'Configurar `Dev (Doing | Done)` → `Review/QA (Doing | Done)` com WIP Limits e DoD em cada coluna.' }
                ],
                readinessChecklist: [
                    { check: 'As colunas ativas têm Split Column (Doing/Done) e Limite de WIP configurado?', rationale: 'Revela filas de espera e ativa Sistema Puxado nativamente.' },
                    { check: 'Configuramos Card Styles (Tag `Blocked` = cartão vermelho) e DoD escrito em cada coluna?', rationale: 'Torna políticas e bloqueios impossíveis de ignorar na Daily.' }
                ],
                antipatterns: [
                    'Criar 18 micro-colunas no Azure Boards deixando o quadro ilegível horizontalmente.',
                    'Usar Swimlanes por pessoa (silos individuais!) em vez de por Classe de Serviço.'
                ],
                expertInsights: [
                    'No Azure Boards, use **Card Styling Rules** com `Tag Contains "Blocked"` pintando o card de vermelho vivo + **Tag Colors** — na Daily de 10 minutos o olho vai direto para o que precisa de ajuda!'
                ],
                metricFormulas: [
                    {
                        name: 'Saturação de WIP no Azure Board (WIP Atual ÷ Limite Saudável)',
                        formulaExpression: '(WIPAtualBoard ÷ LimiteSaudavel) × 100%',
                        unit: '% saturação WIP',
                        explanation: 'Mostra o grau de congestionamento do seu Azure Board: até 100% o sinal puxado está respeitado; acima de 100% o cabeçalho fica vermelho e filas começam a explodir o Lead Time.',
                        applicationContext: 'Use ao calibrar os Limites de WIP nas configurações de coluna do Azure Boards.',
                        presets: [
                            { label: '🟢 Fluxo Saudável (75%)', values: { WIPAtualBoard: 6, LimiteSaudavel: 8 } },
                            { label: '🟡 No Limite (100%)', values: { WIPAtualBoard: 8, LimiteSaudavel: 8 } },
                            { label: '🔴 Superlotado (175%)', values: { WIPAtualBoard: 14, LimiteSaudavel: 8 } }
                        ],
                        variables: [
                            { id: 'WIPAtualBoard', name: 'Cards ativos agora no Downstream do Board', defaultValue: 8, min: 1, max: 24, step: 1 },
                            { id: 'LimiteSaudavel', name: 'Teto de WIP configurado (ex.: Devs + 1)', defaultValue: 8, min: 2, max: 16, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'WIPAtualBoard', min: 2, max: 18, step: 2 },
                        evalFn: (v) => v.LimiteSaudavel > 0 ? (v.WIPAtualBoard / v.LimiteSaudavel) * 100 : 0,
                        liveEquationFn: (v, r) => `(${v.WIPAtualBoard} cards ÷ limite ${v.LimiteSaudavel}) × 100% = ${Math.round(r)}% de saturação`,
                        noteFn: (v, r) => r <= 90
                            ? `✅ Board saudável (${Math.round(r)}%)! Espaço livre para fluxo fluido sem fila oculta.`
                            : r <= 105
                                ? `⚠️ No teto (${Math.round(r)}%): pare de puxar novos cards e ajude a fechar itens mais à direita!`
                                : `🚨 WIP estourado (${Math.round(r)}%)! ${v.WIPAtualBoard - v.LimiteSaudavel} cards acima do teto — congele entradas e faça Swarming!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Boards Kanban Profissionais: Split Columns, WIP Limits & Políticas',
                    feynmanExplanation: {
                        child: 'Coluna dividida (Doing / Done) é igual ao balcão da pizzaria: de um lado o pizzaiolo está assando (Doing), do outro a pizza já está na caixa esperando o entregador pegar (Done) — se encher de caixas, todo mundo vê na hora onde travou!',
                        teen: 'No Azure Boards dá pra configurar em 10 minutos: dividir cada coluna em Fazendo/Pronto, colocar limite de WIP (fica vermelho se estourar), escrever a regra no topo e pintar card bloqueado de vermelho automático!',
                        college: 'A configuração avançada do Azure Boards (Split Columns, WIP Limits, Definition of Done por coluna, Swimlanes por Classe de Serviço e Card Styling) implementa as 6 Práticas do Kanban nativamente e alimenta gráficos CFD e Cycle Time reais.',
                        expert: 'Ao mapear colunas do Azure Boards aos estados reais do fluxo de valor (com buffers Doing/Done explícitos e Analytics Views filtradas), o time obtém observabilidade de Wait Time e Lead Time sem ferramentas externas.'
                    },
                    mentalModels: [
                        {
                            title: 'Balcão da Pizzaria (Doing vs. Done)',
                            analogy: 'Sem o balcão de saída (Done), você nunca sabe se o atraso está no forno lento ou na falta de motoboy!',
                            mapping: [
                                { source: 'Pizza no forno', target: 'Subcoluna Doing (Touch Time)', explanation: 'Trabalho ativo sendo executado agora.' },
                                { source: 'Caixas acumuladas no balcão', target: 'Subcoluna Done (Wait Time)', explanation: 'Sinal visual inequívoco de gargalo na etapa seguinte.' },
                                { source: 'Limite de espaço no balcão', target: 'WIP Limit no Azure Boards', explanation: 'Sinaliza vermelho e aciona Swarming antes de empilhar mais.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'O board deve copiar o fluxo real, não o template default', explanation: 'New/Active/Resolved esconde 90% dos gargalos de engenharia.', whyItMatters: 'Visibilidade real é a Prática 1 do Kanban.' },
                        { principle: 'Swimlanes são para Classes de Serviço, não pessoas', explanation: 'Criar 1 raia por dev incentiva silos; criar raia Expedite incentiva gestão de risco.', whyItMatters: 'Fomenta trabalho em equipe.' },
                        { principle: 'Política escrita na coluna evita discussões repetidas', explanation: 'O campo "Definition of Done" de cada coluna no Azure Boards deixa a regra de saída visível em Markdown.', whyItMatters: 'Alinhamento explícito para novos membros.' }
                    ],
                    problemContext: {
                        theProblem: 'Equipes usavam o Azure Boards padrão de 4 colunas onde 25 cards ficavam amontoados em "Active" sem ninguém entender o que estava travado.',
                        theOldWay: 'Usar configuração de fábrica do Azure DevOps e controlar gargalos em conversas soltas no Teams.',
                        theSolution: 'Configurar colunas reais + Split Doing/Done + WIP Limits + Swimlane Expedite + Card Styles automáticos.',
                        paradigmShift: 'De "lista genérica de tickets" para "painel vivo de controle de fluxo Kanban".'
                    },
                    mechanics: [
                        {
                            phase: '1. Checklist de 5 Configurações Profissionais no Azure Boards',
                            description: 'Abra Board Settings (⚙️): 1) Columns + Split Doing/Done; 2) WIP Limits; 3) DoD por coluna; 4) Swimlane Expedite; 5) Styles (`Blocked` = vermelho).',
                            technicalDetails: 'Habilite também nos Fields do card: `Tags`, `Assigned To` e `Activity/Parent` para leitura rápida na Daily.',
                            codeOrConfigExample: 'Board Settings ⚙️:\n[Ready: WIP 4] → [Dev: Doing|Done (WIP 4)] → [QA: Doing|Done (WIP 2)] → [Deploy] → [Closed]'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Squad com 22 cards parados na coluna genérica "Active" no Azure DevOps',
                            inputs: [
                                { name: 'Colunas Antes', value: 'New / Active / Resolved / Closed' },
                                { name: 'WIP em Active', value: '22 cards sem distinção' },
                                { name: 'Tempo Config.', value: '20 minutos no Settings' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Criar Colunas + Split', action: 'Mapearam Dev (Doing/Done), Code Review e QA (Doing/Done) com WIP Limits.', result: '11 cards estavam parados em QA!' },
                                { step: '2. Ligar Card Styling', action: 'Regra automática pintando Tag `Blocked` de vermelho e `Expedite` com borda laranja.', result: 'Daily caiu de 25 → 11 min' },
                                { step: '3. Usar CFD Nativo', action: 'Passaram a ler o CFD embutido do Azure Boards na Retrospectiva.', result: 'Cycle Time caiu 42% em 30d' }
                            ],
                            finalOutput: 'Gargalo real de QA exposto em 20 minutos de configuração + Cycle Time reduzido em 42%!',
                            businessImpact: 'Zero custo de ferramenta extra — apenas extraindo o poder nativo do Azure Boards.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Criar uma Swimlane (raia horizontal) para cada desenvolvedor para ver o que cada um faz.', reality: 'Transforma o board em silos individuais e mata o Swarming.', howToAvoid: 'Use Swimlanes apenas para Classes de Serviço (ex.: Raia Superior = Expedite; Padrão = Standard).' }
                    ],
                    expertNuances: [
                        { nuance: 'Analytics Views para Power BI & Monte Carlo', scenario: 'Diretoria quer métricas consolidadas de 6 squads do Azure DevOps sem trabalho manual.', expertApproach: 'Configure **Analytics Views** no Azure Boards conectadas via OData ao Power BI — atualiza CFD, Throughput e P85 de todas as squads automaticamente!' }
                    ],
                    activeRecall: [
                        { question: 'Para que servem as Split Columns (Doing / Done) no Azure Boards?', hint: 'Pense no balcão da pizzaria.', answer: 'Separam **trabalho ativo (Doing)** de **fila de espera aguardando puxada (Done)**, expondo exatamente onde o fluxo está congestionando.' },
                        { question: 'Como usar Swimlanes (raias horizontais) corretamente em um Azure Board Kanban?', hint: 'Classes de Serviço vs. Pessoas.', answer: 'Organizar por **Classes de Serviço** (ex.: Expedite no topo, Data Fixa, Standard) — nunca por pessoa individual.' }
                    ]
                }
            },
            {
                id: 'tfs-mod-cloud',
                title: 'Branch Policies, CI/CD & Migração Segura TFS → Azure DevOps Cloud',
                executiveSummary: 'Como blindar a qualidade do código com Branch Policies automatizadas e planejar uma migração sem trauma do TFS On-Premises (Azure DevOps Server) para Azure DevOps Services na Nuvem.',
                didacticExplanation: 'Migrar um TFS antigo para a Nuvem sem planejamento quebra histórico, permissões e pipelines. Usando o Data Migration Tool oficial da Microsoft com saneamento prévio e Dry-Run (ensaio em ambiente de teste), a virada acontece num fim de semana com zero perda de dados!',
                coreUseCases: [
                    'Sair de servidores TFS locais caros e lentos para Azure DevOps Services (Cloud) sempre atualizado.',
                    'Implantar qualidade automatizada com Branch Policies (revisores + build CI + work item).',
                    'Migrar repositórios antigos TFVC para Git moderno de forma segura.'
                ],
                implementationBottlenecks: [
                    'Tentar migrar bancos de dados de 500 GB cheios de anexos mortos de 2012 sem limpeza prévia.',
                    'Pular o Dry-Run (migração ensaio) e descobrir incompatibilidade de Process Template só no domingo à noite.'
                ],
                successMetrics: [
                    'Zero perda de histórico de código e Work Items na migração.',
                    '100% das branches principais protegidas por Branch Policies + Build Validation.',
                    'Queda de 50%+ de bugs chegando em produção graças ao CI obrigatório no PR.'
                ],
                tradeOffs: [
                    { factor: 'Migração Alta Fidelidade (Data Migration Tool) vs. Migração Limpa (Recomeço)', advantage: 'Data Migration Tool preserva 100% do histórico; Recomeço limpa anos de lixo XML legado.', disadvantage: 'Alta fidelidade exige versões suportadas e saneamento de templates customizados.' }
                ],
                failureCases: [
                    { scenario: 'Empresa tentou migrar TFS 2015 direto para Cloud sem passar pelas versões intermediárias nem validar templates.', failureReason: 'Ignorou o `Migrator validate` e o caminho oficial de upgrade.', prevention: 'Sempre rodar `Migrator validate`, corrigir todos os erros de Process Template e executar 1 Dry-Run completo antes do Cutover.' }
                ],
                readinessChecklist: [
                    { check: 'Rodamos `Migrator validate` e executamos ao menos 1 Dry-Run completo antes da virada oficial?', rationale: 'Garante previsibilidade exata do tempo de janela e zero surpresas no Cutover.' },
                    { check: 'Nossas branches principais exigem mínimo de 1–2 revisores + Build CI verde + #WorkItem?', rationale: 'É a rede de segurança mínima de engenharia moderna.' }
                ],
                antipatterns: [
                    'Permitir `git push --force` direto na `main` sem Pull Request.',
                    'Migrar 10 anos de builds binários antigos inchando o banco sem necessidade.'
                ],
                expertInsights: [
                    'Antes de migrar para a Cloud, rode limpeza de retenção de builds/anexos antigos — frequentemente reduz o banco em **60–80%**, cortando a janela de migração de 14 horas para 2 horas!'
                ],
                metricFormulas: [
                    {
                        name: 'Defeitos Evitados em Produção com Branch Policies + CI Obrigatório',
                        formulaExpression: 'BugsAntes × (TaxaBloqueioCI ÷ 100)',
                        unit: 'bugs bloqueados/mês',
                        explanation: 'Estima quantos defeitos deixam de escapar para produção por mês quando você ativa Branch Policies exigindo Code Review + Build CI verde + Testes Automatizados no Pull Request.',
                        applicationContext: 'Use para justificar a proteção rigorosa das branches `main`/`develop` no Azure Repos.',
                        presets: [
                            { label: '🟡 Só Code Review (40%)', values: { BugsAntes: 20, TaxaBloqueioCI: 40 } },
                            { label: '🟢 Review + CI Build (65%)', values: { BugsAntes: 20, TaxaBloqueioCI: 65 } },
                            { label: '🚀 Review + CI + Testes Auto (85%)', values: { BugsAntes: 20, TaxaBloqueioCI: 85 } }
                        ],
                        variables: [
                            { id: 'BugsAntes', name: 'Bugs escapando para produção/mês (antes)', defaultValue: 20, min: 4, max: 60, step: 2 },
                            { id: 'TaxaBloqueioCI', name: '% bloqueado pela Branch Policy + CI', defaultValue: 70, min: 20, max: 90, step: 5 }
                        ],
                        chartConfig: { varyingVariableId: 'TaxaBloqueioCI', min: 20, max: 90, step: 10 },
                        evalFn: (v) => v.BugsAntes * (v.TaxaBloqueioCI / 100),
                        liveEquationFn: (v, r) => `${v.BugsAntes} bugs × ${v.TaxaBloqueioCI}% = ${Math.round(r)} bugs barrados antes de PROD (restam só ${Math.round(v.BugsAntes - r)})`,
                        noteFn: (v, r) => v.TaxaBloqueioCI >= 65
                            ? `🚀 Blindagem forte! ${Math.round(r)} bugs/mês barrados ainda no Pull Request — produção muito mais estável!`
                            : `⚠️ Proteção parcial (${Math.round(r)} barrados): adicione testes automatizados na Build Validation do PR!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Branch Policies, CI/CD & Migração Segura TFS → Azure DevOps Cloud',
                    feynmanExplanation: {
                        child: 'Branch Policy é um porteiro super atento que só deixa o brinquedo entrar na caixa oficial depois de conferir se outro amigo olhou, se não quebrou nada e se tem etiqueta!',
                        teen: 'Migrar TFS pra Nuvem sem testar antes é igual mudar de casa sem medir se o sofá passa na porta. Você limpa o lixo velho, faz um ensaio (Dry-Run) num dia normal e depois faz a mudança oficial tranquilo no fim de semana!',
                        college: 'Branch Policies implementam Quality Gates automatizados (Peer Review, Build Validation, Linked Work Items, Comment Resolution), enquanto a migração TFS → Azure DevOps Services via Data Migration Tool segue fases rígidas: Preparação → Validação → Dry-Run → Cutover.',
                        expert: 'A migração bem-sucedida combina higienização de banco (Attachment/Build retention), conversão de XML Process Templates para Inherited Processes, mapeamento de identidades Entra ID (Azure AD) e transição gradual TFVC → Git.'
                    },
                    mentalModels: [
                        {
                            title: 'Mudança de Casa com Inventário + Ensaio',
                            analogy: 'Você não leva 10 caixas de jornal velho de 2012 para o apartamento novo — faz triagem primeiro e testa o elevador antes do caminhão chegar.',
                            mapping: [
                                { source: 'Jogar fora tralha antiga', target: 'Limpeza de Retenção / Anexos TFS', explanation: 'Encolhe o banco e acelera a migração em até 5×.' },
                                { source: 'Medir portas e elevador', target: 'Migrator Validate + Dry-Run', explanation: 'Revela erros de template e identidade sem impacto na produção.' },
                                { source: 'Fechadura eletrônica na casa nova', target: 'Branch Policies + Entra ID (SSO)', explanation: 'Segurança e qualidade automatizadas desde o Dia 1 na nuvem.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Nunca migre no escuro sem Dry-Run', explanation: 'Um ensaio completo elimina 95% do risco da janela de virada.', whyItMatters: 'Protege o código e o trabalho da empresa inteira.' },
                        { principle: 'Qualidade automatizada não esquece nem fica cansada', explanation: 'Branch Policy bloqueia código quebrado às 23h de sexta com a mesma precisão das 10h de segunda.', whyItMatters: 'Reduz Change Failure Rate (DORA).' },
                        { principle: 'Migração é oportunidade de modernizar', explanation: 'Aproveite para sair de TFVC antigo para Git e de XML legado para Inherited Process.', whyItMatters: 'Evita levar dívida técnica de processo para a nuvem.' }
                    ],
                    problemContext: {
                        theProblem: 'Servidores TFS locais exigiam manutenção cara de infra, ficavam defasados e commits diretos na main quebravam produção toda semana.',
                        theOldWay: 'Manter TFS antigo sem políticas automáticas e adiar a migração por medo de perder histórico.',
                        theSolution: 'Ativar Branch Policies completas e executar migração estruturada (Validate → Dry-Run → Cutover) para Azure DevOps Cloud.',
                        paradigmShift: 'De "infra pesada e qualidade manual" para "plataforma cloud sempre atualizada com guardrails automáticos".'
                    },
                    mechanics: [
                        {
                            phase: '1. Os 4 Passos da Migração Segura (TFS → Cloud)',
                            description: '1) Upgrade p/ versão suportada + Limpeza; 2) `Migrator validate` + mapeamento Entra ID; 3) Dry-Run validado pelos times; 4) Cutover oficial em janela planejada.',
                            technicalDetails: 'Após o Cutover, deixe o TFS antigo em modo Read-Only por 15 dias como backup de consulta.',
                            codeOrConfigExample: 'Branch Policy Mínima (main):\n✅ Min. Reviewers: 1–2  ✅ Linked Work Items: Required\n✅ Build Validation CI  ✅ All Comments Resolved'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Empresa migrando TFS On-Premises de 320 GB com 12 squads para Azure DevOps Cloud',
                            inputs: [
                                { name: 'Banco Inicial', value: '320 GB (builds desde 2016)' },
                                { name: 'Times Impactados', value: '12 squads (90 devs)' },
                                { name: 'Janela Alvo', value: '1 fim de semana' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Limpeza de Retenção', action: 'Purgaram binários de builds antigos (>1 ano) mantendo 100% do código e Work Items.', result: 'Banco caiu de 320 → 68 GB!' },
                                { step: '2. Validate + Dry-Run', action: 'Corrigiram 4 campos XML legados e fizeram Dry-Run completo na quarta-feira.', result: 'Tempo real medido: 3h10' },
                                { step: '3. Cutover + Branch Policies', action: 'Viraram no sábado manhã e ativaram Branch Policies + SSO Entra ID na segunda.', result: 'Zero downtime p/ devs!' }
                            ],
                            finalOutput: 'Migração concluída em 3h10 no sábado com 100% do histórico preservado e zero perda!',
                            businessImpact: 'Fim do custo de servidores locais + recursos modernos de Pipelines e Analytics liberados.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Vamos migrar direto na sexta-feira sem fazer Dry-Run para ganhar tempo.', reality: 'Erros de identidade (AD/Entra ID) ou XML de Process Template travam o processo e deixam toda a engenharia parada na segunda-feira.', howToAvoid: 'Dry-Run é inegociável — sempre teste o fluxo inteiro antes do Cutover.' }
                    ],
                    expertNuances: [
                        { nuance: 'Migração TFVC → Git (`git-tfs`)', scenario: 'Repositório TFVC legado tem 10 anos de histórico e 15 GB de binários commitados.', expertApproach: 'Use `git-tfs` migrando apenas o histórico recente útil (ex.: últimos 12–24 meses) ou tip migration mantendo o TFVC em Read-Only para consultas arqueológicas — garante um repositório Git rápido e limpo!' }
                    ],
                    activeRecall: [
                        { question: 'Quais são as 4 configurações essenciais de uma Branch Policy profissional na `main` no Azure Repos?', hint: 'Revisores, Work Item, Build e Comentários.', answer: '1) **Mínimo de Revisores**; 2) **Check for linked work items** (`#ID`); 3) **Build Validation (CI verde)**; 4) **Check for comment resolution**.' },
                        { question: 'Por que o Dry-Run e a limpeza de retenção são cruciais antes de migrar o TFS para Azure DevOps Cloud?', hint: 'Tamanho do banco + surpresas de template.', answer: 'A limpeza reduz drasticamente o tamanho do banco e o tempo da janela, e o **Dry-Run** valida templates XML e identidades antes da virada oficial com zero risco.' }
                    ]
                }
            }
        ]
    };
})();
