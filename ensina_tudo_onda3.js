// Dados Oficiais de Imersão "Ensina-Tudo Studio" — Onda 3 (4 Novos Tópicos P1/P2):
// Growth & Analytics · Liderança & PACC · Gestão Híbrida & ROAM · Hub de Workshops Autorais
(function () {
    window.ENSINA_TUDO_CATALOG = window.ENSINA_TUDO_CATALOG || {};

    // =========================================================================
    // 1. PRODUCT GROWTH, PLG & PRODUCT ANALYTICS (growth-analytics-view)
    // =========================================================================
    window.ENSINA_TUDO_CATALOG['growth-analytics-view'] = {
        themeColor: '#db2777',
        icon: '📈',
        kicker: 'Trilha Estruturada · Crescimento Orientado a Produto & Dados (PM3)',
        subject: 'Product Growth, PLG & Product Analytics',
        overview: 'Como transformar o próprio produto no motor de crescimento sustentável: Funil Pirata (AARRR) e Growth Loops, Product-Led Growth (PLG), economia unitária (LTV/CAC), Análise de Cohort e experimentação rigorosa com CRO e Testes A/B.',
        corePhilosophy: 'Crescer não é jogar tráfego num balde furado — é reter primeiro, encurtar o caminho até o Aha Moment (PLG) e escalar experimentos com rigor estatístico.',
        pillarsTitle: 'Pilares de Product Growth & Analytics',
        pillarsBadge: 'AARRR · PLG · Cohort · CRO & A/B',
        pillars: [
            {
                badge: '📈 AARRR & RETENTION FIRST',
                badgeBg: '#fdf2f8', badgeColor: '#be185d',
                items: [
                    { title: 'Retenção antes de Aquisição', desc: 'Estabilizar curva de Cohort D30/D90 antes de acelerar mídia paga.' },
                    { title: 'Ativação & Aha Moment', desc: 'Encurtar Time-to-Value (TTV) para que o usuário sinta valor em minutos.' },
                    { title: 'Growth Loops Compostos', desc: 'Usuários satisfeitos trazem novos usuários de forma orgânica e recorrente.' }
                ]
            },
            {
                badge: '🚀 PLG & ECONOMIA UNITÁRIA',
                badgeBg: '#eff6ff', badgeColor: '#1d4ed8',
                items: [
                    { title: 'Product-Led Growth (PLG)', desc: 'Self-service, Freemium/Trial e Product-Qualified Leads (PQLs).' },
                    { title: 'Razão LTV ÷ CAC', desc: 'Garantir saúde financeira (LTV ≥ 3× CAC) e payback sustentável.' },
                    { title: 'SEO & Produto como Canal', desc: 'Usar páginas, templates e conteúdo gerado pelo produto para aquisição orgânica.' }
                ]
            },
            {
                badge: '🧪 ANALYTICS, CRO & A/B',
                badgeBg: '#ecfdf5', badgeColor: '#047857',
                items: [
                    { title: 'North Star & Cohorts', desc: 'Acompanhar hábito real (DAU/MAU) e retenção por safra de entrada.' },
                    { title: 'Otimização de Conversão (CRO)', desc: 'Remover fricção nos pontos de maior queda do funil.' },
                    { title: 'Testes A/B sem Peeking', desc: 'Hipótese clara, amostra definida antes e significância estatística.' }
                ]
            }
        ],
        modules: [
            {
                id: 'grw-mod-aarrr-plg',
                title: 'Funil Pirata (AARRR), Ativação (PLG) & Growth Loops',
                executiveSummary: 'Como diagnosticar gargalos de conversão no funil AARRR e projetar fluxos Product-Led Growth (PLG) que multiplicam clientes ativos sem inflar CAC.',
                didacticExplanation: 'Pequenos ganhos combinados em cada etapa do funil multiplicam o resultado final exponencialmente! Subir Ativação de 30% para 45% gera muito mais receita sustentável do que dobrar gasto em anúncios.',
                coreUseCases: ['Diagnosticar onde os usuários abandonam o onboarding PLG.', 'Construir Growth Loops virais ou baseados em conteúdo/templates.', 'Alinhar Produto, Marketing e Vendas em torno de PQLs.'],
                implementationBottlenecks: ['Investir pesado em anúncios com retenção D30 próxima de zero.', 'Pedir 15 campos de formulário antes de entregar o primeiro valor.'],
                successMetrics: ['Taxa de ativação no Aha Moment > 40%.', 'Crescimento orgânico/PLG representando > 30% das novas contas.'],
                tradeOffs: [{ factor: 'PLG Self-Service vs. Sales-Led Tradicional', advantage: 'Escala com CAC baixo e ciclo de venda rápido.', disadvantage: 'Exige produto extremamente intuitivo e onboarding sem fricção.' }],
                failureCases: [{ scenario: 'Startup triplicou verba de Ads com onboarding quebrado (ativação 12%).', failureReason: 'Acelerou aquisição antes de consertar ativação e retenção.', prevention: 'Sempre otimizar Retenção → Ativação → Aquisição.' }],
                readinessChecklist: [{ check: 'Sabemos exatamente qual ação define o Aha Moment do nosso produto?', rationale: 'Sem Aha Moment claro não existe métrica de ativação.' }],
                antipatterns: ['Celebrar "total de cadastros acumulados" (vanity metric) ignorando usuários ativos.'],
                expertInsights: ['No PLG, **cada etapa removida do cadastro aumenta a conversão**, mas o ganho real vem de entregar uma vitória rápida nos primeiros 3 minutos!'],
                metricFormulas: [
                    {
                        name: 'Conversão Ponta a Ponta do Funil PLG (Visitante → Pagante)',
                        formulaExpression: '(TaxaCadastro × TaxaAtivacao × TaxaConversaoPaga) ÷ 10000',
                        unit: '% conversão final',
                        explanation: 'Calcula o percentual de visitantes que viram clientes pagantes multiplicando as 3 taxas críticas do funil PLG (Cadastro × Ativação no Aha Moment × Conversão Paga).',
                        applicationContext: 'Use em revisões de Growth para simular qual etapa do funil gera o maior salto de receita com menor esforço.',
                        presets: [
                            { label: '🔴 Funil com Fricção (0,45%)', values: { TaxaCadastro: 15, TaxaAtivacao: 30, TaxaConversaoPaga: 10 } },
                            { label: '🟡 PLG Saudável (1,80%)', values: { TaxaCadastro: 20, TaxaAtivacao: 45, TaxaConversaoPaga: 20 } },
                            { label: '🟢 PLG Elite (4,50%)', values: { TaxaCadastro: 30, TaxaAtivacao: 60, TaxaConversaoPaga: 25 } }
                        ],
                        variables: [
                            { id: 'TaxaCadastro', name: 'Visitantes que criam conta (%)', defaultValue: 20, min: 2, max: 50, step: 2 },
                            { id: 'TaxaAtivacao', name: 'Cadastrados que atingem o Aha Moment (%)', defaultValue: 45, min: 5, max: 90, step: 5 },
                            { id: 'TaxaConversaoPaga', name: 'Ativados que viram pagantes (%)', defaultValue: 20, min: 2, max: 50, step: 2 }
                        ],
                        chartConfig: { varyingVariableId: 'TaxaAtivacao', min: 10, max: 90, step: 10 },
                        evalFn: (v) => (v.TaxaCadastro * v.TaxaAtivacao * v.TaxaConversaoPaga) / 10000,
                        liveEquationFn: (v, r) => `${v.TaxaCadastro}% × ${v.TaxaAtivacao}% × ${v.TaxaConversaoPaga}% = ${r.toFixed(2)}% de conversão final`,
                        noteFn: (v, r) => r >= 2.5
                            ? `🚀 Funil PLG de alta performance (${r.toFixed(2)}%)! Cada 1.000 visitantes geram ~${Math.round(r * 10)} novos pagantes.`
                            : r >= 1.0
                                ? `✅ Funil saudável (${r.toFixed(2)}%): testar melhoria na Ativação (Aha Moment) costuma ser a alavanca mais barata.`
                                : `🚨 Conversão muito baixa (${r.toFixed(2)}%)! Conserte fricções no cadastro e no Aha Moment antes de investir em tráfego!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Funil Pirata (AARRR), Ativação (PLG) & Growth Loops',
                    feynmanExplanation: {
                        child: 'Se você convida 100 amigos para experimentar seu jogo, mas 90 desistem porque a tela inicial é confusa, não adianta convidar mais amigos — primeiro deixa o começo super divertido!',
                        teen: 'Funil AARRR mede cada degrau (chegar, experimentar, voltar, pagar e indicar). Melhorar a Ativação multiplica todo o resto!',
                        college: 'A modelagem AARRR combinada ao Product-Led Growth trata a experiência inicial (TTV e Aha Moment) como alavanca multiplicativa sobre toda a aquisição subsequente.',
                        expert: 'Growth maduro migra de funis pagos lineares para Growth Loops compostos ancorados em retenção de cohort e sinais comportamentais de PQL.'
                    },
                    mentalModels: [{ title: 'O Balde Furado vs. Motor Composto', analogy: 'Tampe os furos de retenção e ativação antes de abrir a torneira de aquisição.', mapping: [{ source: 'Torneira', target: 'Aquisição', explanation: 'Traz novos visitantes.' }, { source: 'Furos no Balde', target: 'Fricção de Ativação & Churn', explanation: 'Drenam o investimento.' }, { source: 'Água Retida', target: 'Cohort Retida & Loops', explanation: 'Gera receita composta.' }] }],
                    firstPrinciples: [{ principle: 'Multiplicação vence soma no funil', explanation: '+20% em 3 etapas gera +73% no final.', whyItMatters: 'Pequenas otimizações bem escolhidas transformam o negócio.' }],
                    problemContext: { theProblem: 'Times queimavam verba em aquisição enquanto 80% dos usuários abandonavam no 1º dia.', theOldWay: 'Tratar Marketing e Produto como silos separados.', theSolution: 'Otimizar Aha Moment (PLG), Retenção e Growth Loops integrados.', paradigmShift: 'De "comprar crescimento" para "embutir crescimento no produto".' },
                    mechanics: [{ phase: '1. Mapear Aha Moment em 3 Passos', description: 'Compare usuários retidos no Dia 30 vs. churnados: qual ação os retidos fizeram na 1ª semana? Desenhe o onboarding para levar 100% dos novos usuários até essa ação em < 5 min.', technicalDetails: 'Instrumente eventos-chave (`signup`, `core_action_1`, `invited_peer`, `upgraded`) no Product Analytics.', codeOrConfigExample: 'Aha Moment Exemplo: "Criou 1º projeto + compartilhou com 1 colega em até 24h"' }],
                    practicalApplications: [{ scenario: 'SaaS B2B travado em 0,6% de conversão trial → pago', inputs: [{ name: 'Gargalo', value: 'Ativação em 22% (onboarding vazio)' }, { name: 'Ação PLG', value: 'Templates prontos no 1º clique' }], stepByStepExecution: [{ step: '1. Diagnóstico', action: 'Analisaram cohort: quem começava de tela em branco abandonava.', result: 'Causa clara de drop-off' }, { step: '2. Template 1-Clique', action: 'Criaram 3 templates pré-carregados no onboarding.', result: 'Ativação subiu de 22% para 54%' }], finalOutput: 'Conversão final mais que dobrou (0,6% → 1,5%) sem gastar R$ 1 extra em anúncios!', businessImpact: 'Aumento direto de MRR com payback imediato.' }],
                    pitfalls: [{ misconception: 'PLG significa demitir o time comercial.', reality: 'PLG qualifica os melhores leads (PQLs) para vendas focar em contas enterprise de alto ticket.', howToAvoid: 'Combine PLG self-service na entrada com Product-Led Sales para contas grandes.' }],
                    expertNuances: [{ nuance: 'Time-to-Value (TTV) antes do Cadastro', scenario: 'Visitantes saem na tela de login sem ver o valor.', expertApproach: 'Permita experimentar um simulador ou template interativo **antes** de pedir e-mail/senha — eleva ativação drasticamente!' }],
                    activeRecall: [{ question: 'Por que devemos consertar Retenção e Ativação ANTES de escalar Aquisição paga?', hint: 'Pense no balde furado.', answer: 'Porque acelerar tráfego em um funil com baixa ativação ou alto churn apenas **queima verba (CAC)** sem reter receita sustentável.' }]
                }
            },
            {
                id: 'grw-mod-ltv-cac',
                title: 'Economia Unitária: LTV, CAC, Churn & Saúde do Crescimento',
                executiveSummary: 'Como calcular LTV ÷ CAC e Payback para saber se seu produto está crescendo de forma saudável ou pagando para ter prejuízo a cada cliente novo.',
                didacticExplanation: 'Vender muito perdendo dinheiro em cada cliente quebra empresas rápido! A razão **LTV ÷ CAC** mostra quantas vezes cada cliente paga o custo de adquiri-lo — o padrão saudável de mercado é **≥ 3,0x**.',
                coreUseCases: ['Avaliar viabilidade de novos canais de aquisição.', 'Demonstrar o impacto financeiro brutal de reduzir o Churn mensal em 1–2%.', 'Calibrar metas de Pricing e retenção junto ao CFO.'],
                implementationBottlenecks: ['Calcular LTV usando receita bruta em vez de margem de contribuição.', 'Ignorar custo de equipe/ferramentas no cálculo do CAC.'],
                successMetrics: ['Razão LTV ÷ CAC ≥ 3,0x.', 'Redução contínua de Churn mensal expandindo LTV organicamente.'],
                tradeOffs: [{ factor: 'Reduzir Churn vs. Baratear CAC', advantage: 'Reduzir churn de 5% para 2,5% DOBRA o LTV de toda a base.', disadvantage: 'Exige trabalho contínuo de valor real no produto, não apenas ajuste de campanha.' }],
                failureCases: [{ scenario: 'Empresa escalou canal pago com CAC de R$ 900 e LTV de R$ 1.100 (1,2x).', failureReason: 'Churn mensal de 9% destruía o valor antes de recuperar o investimento.', prevention: 'Só escalar aquisição quando LTV ÷ CAC superar 3x de forma consistente.' }],
                readinessChecklist: [{ check: 'Acompanhamos LTV ÷ CAC separado por canal de aquisição e segmento?', rationale: 'Média global esconde canais deficitários.' }],
                antipatterns: ['Usar CAC apenas de mídia paga esquecendo salários e comissões de vendas.'],
                expertInsights: ['Como `LTV ≈ Ticket ÷ Churn`, cortar o **Churn mensal pela metade dobra automaticamente o seu LTV**!'],
                metricFormulas: [
                    {
                        name: 'Saúde Unitária de Growth — Razão LTV ÷ CAC',
                        formulaExpression: '(TicketMensal ÷ (ChurnMensal ÷ 100)) ÷ CAC',
                        unit: 'x (LTV/CAC)',
                        explanation: 'Calcula quantas vezes o Lifetime Value (valor gerado pelo cliente ao longo do tempo) supera o Custo de Aquisição (CAC). Referência SaaS/Digital: < 1x prejuízo, 1–3x atenção, ≥ 3x saudável.',
                        applicationContext: 'Use para avaliar se um produto ou canal de aquisição está pronto para receber escala de investimento.',
                        presets: [
                            { label: '🔴 Insustentável (1,3x)', values: { TicketMensal: 100, ChurnMensal: 8, CAC: 950 } },
                            { label: '🟡 Margem Apertada (2,5x)', values: { TicketMensal: 150, ChurnMensal: 5, CAC: 1200 } },
                            { label: '🟢 Saudável / Escalável (5,0x)', values: { TicketMensal: 150, ChurnMensal: 3, CAC: 1000 } }
                        ],
                        variables: [
                            { id: 'TicketMensal', name: 'Receita líquida média mensal por cliente — ARPU (R$)', defaultValue: 150, min: 30, max: 1000, step: 10 },
                            { id: 'ChurnMensal', name: 'Taxa de cancelamento mensal — Churn (%)', defaultValue: 4, min: 1, max: 15, step: 0.5 },
                            { id: 'CAC', name: 'Custo de Aquisição por Cliente — CAC (R$)', defaultValue: 1000, min: 100, max: 4000, step: 50 }
                        ],
                        chartConfig: { varyingVariableId: 'ChurnMensal', min: 1, max: 10, step: 1 },
                        evalFn: (v) => v.ChurnMensal > 0 && v.CAC > 0 ? (v.TicketMensal / (v.ChurnMensal / 100)) / v.CAC : 0,
                        liveEquationFn: (v, r) => `(R$ ${v.TicketMensal} ÷ ${v.ChurnMensal}%) ÷ R$ ${v.CAC} = ${r.toFixed(1)}x (LTV ≈ R$ ${Math.round(v.TicketMensal / (v.ChurnMensal / 100)).toLocaleString('pt-BR')})`,
                        noteFn: (v, r) => r >= 3
                            ? `🚀 Economia unitária saudável (${r.toFixed(1)}x)! Canal pronto para escalar com segurança financeira.`
                            : r >= 1.8
                                ? `⚠️ Atenção (${r.toFixed(1)}x): abaixo do alvo ideal de 3x — ataque o Churn (${v.ChurnMensal}%) ou reduza o CAC antes de acelerar.`
                                : `🚨 Alerta de Prejuízo (${r.toFixed(1)}x)! Você está comprando clientes caros demais para o tempo que ficam — freie aquisição e melhore retenção!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Economia Unitária: LTV, CAC, Churn & Saúde do Crescimento',
                    feynmanExplanation: { child: 'Se você gasta R$ 10 em limonada para conquistar um freguês e ele compra R$ 40 ao longo do ano, seu negócio vale muito a pena (4x)!', teen: 'LTV é quanto o cliente deixa antes de cancelar; CAC é quanto custou trazê-lo. Se LTV ÷ CAC for 3x ou mais, o motor está saudável!', college: 'A razão LTV/CAC sintetiza a sustentabilidade econômica de um produto digital, relacionando ARPU, taxa de churn (1/churn = vida média) e custo total de aquisição.', expert: 'Gerir LTV/CAC por cohort e canal previne crescimento destrutivo de capital e orienta decisões entre investimento em retenção, pricing ou aquisição.' },
                    mentalModels: [{ title: 'A Balança do Crescimento Sustentável', analogy: 'Retorno do cliente de um lado, custo de aquisição do outro.', mapping: [{ source: 'Ticket ÷ Churn', target: 'LTV (Valor no Ciclo)', explanation: 'Cresce rápido quando o churn cai.' }, { source: 'Mídia + Vendas', target: 'CAC (Custo de Entrada)', explanation: 'Precisa ser pago em < 12 meses.' }, { source: 'Alvo ≥ 3x', target: 'Motor Escalável', explanation: 'Margem para reinvestir e crescer.' }] }],
                    firstPrinciples: [{ principle: 'Churn baixo tem efeito exponencial no LTV', explanation: 'De 10% para 2% de churn, o LTV multiplica por 5x.', whyItMatters: 'Retenção é a maior alavanca financeira de produto.' }],
                    problemContext: { theProblem: 'Times olhavam apenas volume de vendas sem medir se cada cliente novo gerava lucro ou prejuízo.', theOldWay: 'Crescer faturamento a qualquer custo sem acompanhar churn e CAC.', theSolution: 'Monitorar LTV ÷ CAC (alvo ≥ 3x) por canal e atacar churn como prioridade nº 1.', paradigmShift: 'De "crescer a qualquer custo" para "crescimento com economia unitária saudável".' },
                    mechanics: [{ phase: '1. Revisão Mensal de Economia Unitária', description: 'Calcule ARPU × Margem Bruta ÷ Churn Mensal = LTV; divida pelo CAC total (Mídia + Equipe de Vendas/Marketing ÷ Novos Clientes).', technicalDetails: 'Acompanhe também **CAC Payback** (`CAC ÷ Margem Mensal por Cliente`) buscando retorno em ≤ 12 meses.', codeOrConfigExample: 'Ticket: R$ 150 | Churn: 3%/mês → Vida média: 33 meses → LTV: R$ 4.950\nCAC: R$ 1.000 → LTV/CAC = 4,95x | Payback = 6,7 meses ✅' }],
                    practicalApplications: [{ scenario: 'Decisão de orçamento entre Dobrar Mídia vs. Squad de Retenção', inputs: [{ name: 'Churn Atual', value: '6%/mês (LTV/CAC = 2,1x)' }, { name: 'Meta Retenção', value: '3%/mês (LTV/CAC = 4,2x)' }], stepByStepExecution: [{ step: '1. Simular Impacto', action: 'Mostraram ao CFO que reduzir churn em 3 p.p. dobrava o LTV.', result: 'Aprovação da squad de Retenção' }, { step: '2. Executar', action: 'Melhoraram onboarding + alertas proativos de uso baixo.', result: 'Churn caiu para 3,2% em 1 trimestre' }], finalOutput: 'LTV/CAC saltou de 2,1x para 4,0x, destravando nova rodada de escala!', businessImpact: 'Dobrou a eficiência de capital da operação de growth.' }],
                    pitfalls: [{ misconception: 'LTV/CAC de 10x significa que estamos fazendo tudo perfeito.', reality: 'Às vezes 10x indica subinvestimento em aquisição — deixando mercado aberto para concorrentes!', howToAvoid: 'Equilibre LTV/CAC saudável (3x–6x) com velocidade competitiva de captura de mercado.' }],
                    expertNuances: [{ nuance: 'Net Revenue Retention (NRR > 100%)', scenario: 'Clientes existentes fazem upgrade e expandem assentos mais do que o churn cancela.', expertApproach: 'Em B2B SaaS maduro, **NRR > 110%** cria crescimento composto mesmo se você parar de adquirir clientes novos!' }],
                    activeRecall: [{ question: 'O que acontece com o LTV quando você reduz o Churn mensal de 6% para 3%?', hint: 'LTV = Ticket ÷ Churn.', answer: 'O **LTV dobra** (a vida média do cliente sobe de ~16,7 meses para ~33,3 meses), dobrando também a razão LTV ÷ CAC!' }]
                }
            },
            {
                id: 'grw-mod-cro-ab',
                title: 'CRO, Testes A/B & Levantamento de Impacto (Lift)',
                executiveSummary: 'Como calcular o ganho relativo (Lift) de um experimento A/B e traduzir melhorias percentuais de conversão em impacto real de clientes e receita mensal.',
                didacticExplanation: 'Subir uma página de checkout de 4,0% para 4,8% parece "só 0,8%", mas na prática é um **Lift relativo de +20%** — ou seja, 20% mais receita com o exato mesmo tráfego!',
                coreUseCases: ['Priorizar experimentos de CRO pelo impacto incremental em receita.', 'Apresentar resultados de Testes A/B com clareza para executivos.', 'Evitar falsos positivos definindo amostra e duração antes do lançamento.'],
                implementationBottlenecks: ['Parar o teste no Dia 2 assim que a variante B fica na frente (viés de peeking).', 'Testar 6 mudanças grandes ao mesmo tempo sem saber qual causou o efeito.'],
                successMetrics: ['Cadência constante de experimentos com taxa de aprendizado documentada.', 'Ganho cumulativo anual em conversão nas telas críticas do funil.'],
                tradeOffs: [{ factor: 'Teste A/B Controlado vs. Lançar Direto e Olhar Antes/Depois', advantage: 'Isola sazonalidade e campanhas externas com prova causal limpa.', disadvantage: 'Exige volume mínimo de tráfego e paciência de 1–2 semanas.' }],
                failureCases: [{ scenario: 'Equipe encerrou teste A/B com 40 conversões no Dia 3 celebrando +35%; após rollout, a receita caiu.', failureReason: 'Amostra minúscula sem significância estatística (ruído aleatório).', prevention: 'Calcular amostra mínima antes e rodar pelo menos 7–14 dias completos.' }],
                readinessChecklist: [{ check: 'Definimos métrica primária, guardrail e tamanho mínimo de amostra antes de ligar o teste?', rationale: 'Garante rigor científico e evita decisões por sorte.' }],
                antipatterns: ['P-hacking: fatiar segmentos até achar um subgrupo qualquer que "deu positivo".'],
                expertInsights: ['Nem toda ideia boa ganha — nos melhores times de Growth do mundo, apenas **20% a 35% dos testes A/B vencem**; o diferencial está na velocidade de aprendizado e em não lançar o que piora!'],
                metricFormulas: [
                    {
                        name: 'Lift Relativo do Teste A/B (Variante B vs. Controle A)',
                        formulaExpression: '((ConversaoB − ConversaoA) ÷ ConversaoA) × 100%',
                        unit: '% lift relativo',
                        explanation: 'Calcula o ganho (ou perda) percentual relativo da Variante B em comparação com a versão Controle A em um experimento de CRO / Teste A/B.',
                        applicationContext: 'Use ao fechar um Teste A/B (após atingir amostra mínima e significância) para comunicar o impacto percentual real na receita/conversão.',
                        presets: [
                            { label: '🔴 Regressão (-10%)', values: { ConversaoA: 4.0, ConversaoB: 3.6 } },
                            { label: '🟡 Ganho Discreto (+7,5%)', values: { ConversaoA: 4.0, ConversaoB: 4.3 } },
                            { label: '🟢 Vitória Forte (+20%)', values: { ConversaoA: 4.0, ConversaoB: 4.8 } }
                        ],
                        variables: [
                            { id: 'ConversaoA', name: 'Taxa de conversão do Controle A (%)', defaultValue: 4.0, min: 0.5, max: 30, step: 0.2 },
                            { id: 'ConversaoB', name: 'Taxa de conversão da Variante B (%)', defaultValue: 4.8, min: 0.5, max: 35, step: 0.2 }
                        ],
                        chartConfig: { varyingVariableId: 'ConversaoB', min: 2.0, max: 6.0, step: 0.5 },
                        evalFn: (v) => v.ConversaoA > 0 ? ((v.ConversaoB - v.ConversaoA) / v.ConversaoA) * 100 : 0,
                        liveEquationFn: (v, r) => `((${v.ConversaoB.toFixed(1)}% − ${v.ConversaoA.toFixed(1)}%) ÷ ${v.ConversaoA.toFixed(1)}%) × 100% = ${r >= 0 ? '+' : ''}${r.toFixed(1)}% lift`,
                        noteFn: (v, r) => r >= 10
                            ? `🚀 Lift expressivo (+${r.toFixed(1)}%)! Confirme significância (p < 0,05) e guardrails antes do rollout 100%.`
                            : r > 0
                                ? `✅ Lift positivo (+${r.toFixed(1)}%): valide se a amostra atingiu poder estatístico suficiente antes de declarar vencedor.`
                                : `🚨 Regressão (${r.toFixed(1)}%)! A variante B piorou o funil — faça rollback, registre o aprendizado e itere a hipótese!`
                    }
                ],
                mastery: {
                    moduleTitle: 'CRO, Testes A/B & Levantamento de Impacto (Lift)',
                    feynmanExplanation: { child: 'É como colocar 2 placas diferentes na barraca de suco no mesmo dia para descobrir de verdade qual chama mais gente — sem chutar!', teen: 'Subir de 4% para 4,8% é um Lift de +20% nas vendas! Mas só vale comemorar depois de completar a amostra mínima sem dar espiadinha prematura.', college: 'Testes A/B aplicam inferência estatística controlada para mensurar o Lift causal de mudanças de produto/UX, exigindo amostra pré-definida e controle de erros Tipo I/II.', expert: 'A disciplina de CRO combina priorização por impacto esperado, proteção contra peeking/sazonalidade e guardrails de receita/latência para compor ganhos ao longo do ano.' },
                    mentalModels: [{ title: 'Experimento Científico no Funil', analogy: 'Grupo A (controle) e Grupo B (variante) rodando ao mesmo tempo eliminam desculpas externas.', mapping: [{ source: 'Controle A', target: 'Versão Atual (50%)', explanation: 'Referência limpa no mesmo período.' }, { source: 'Variante B', target: 'Hipótese Nova (50%)', explanation: 'Muda 1 variável principal.' }, { source: 'Lift + p < 0,05', target: 'Decisão Baseada em Prova', explanation: 'Ship ou rollback sem ego.' }] }],
                    firstPrinciples: [{ principle: 'Opinião é hipótese; dado controlado é evidência', explanation: 'Muitas mudanças "óbvias" pioram conversão.', whyItMatters: 'Protege receita contra achismo.' }],
                    problemContext: { theProblem: 'Times lançavam redesigns inteiros no achismo e depois não sabiam por que a conversão caiu.', theOldWay: 'Decisão pela opinião do executivo mais sênior (HiPPO).', theSolution: 'Rodar Testes A/B controlados com hipótese, amostra mínima e cálculo claro de Lift.', paradigmShift: 'De "redesign no escuro" para "experimentação contínua baseada em evidência".' },
                    mechanics: [{ phase: '1. Protocolo de 4 Etapas para Teste A/B', description: '1) Defina hipótese + MDE; 2) Calcule amostra mínima e trave duração (mín. 7–14 dias); 3) Divida tráfego 50/50 aleatoriamente; 4) Avalie Lift + significância + guardrails no fechamento.', technicalDetails: 'Verifique SRM (Sample Ratio Mismatch): se o split 50/50 veio 54/46, há bug na telemetria e o teste é inválido!', codeOrConfigExample: 'Controle A: 4,0% (400/10.000) | Variante B: 4,8% (480/10.000)\nLift Relativo: +20,0% | p-value: 0,006 (< 0,05) → Ship 100% ✅' }],
                    practicalApplications: [{ scenario: 'Simplificação do passo de pagamento de 4 etapas para 1 página', inputs: [{ name: 'Controle A', value: '4,0% de checkout concluído' }, { name: 'Variante B', value: '4,8% (+20% Lift relativo)' }], stepByStepExecution: [{ step: '1. Trava de Amostra', action: 'Rodaram 14 dias completos (20.000 sessões) sem interromper.', result: 'Poder estatístico atingido' }, { step: '2. Rollout', action: 'Confirmaram p = 0,006 e zero aumento de chargeback.', result: '+20% de faturamento no checkout' }], finalOutput: 'Lift validado de +20% gerando impacto imediato na receita mensal recorrente!', businessImpact: 'Um único teste bem feito pagou a squad inteira pelo resto do ano.' }],
                    pitfalls: [{ misconception: 'Se o gráfico mostrar 95% de confiança no Dia 2, já posso encerrar o teste.', reality: 'Parar cedo ("peeking") infla falsos positivos para mais de 30%!', howToAvoid: 'Só tome a decisão final quando atingir o tamanho de amostra e o ciclo semanal planejado.' }],
                    expertNuances: [{ nuance: 'Checagem de SRM (Sample Ratio Mismatch)', scenario: 'A variante B ganhou bonito, mas recebeu 53% do tráfego em vez de 50%.', expertApproach: 'Descarte o resultado imediatamente e corrija o bucket/tracking — SRM quase sempre indica bug de redirecionamento ou cache corrompendo a medição.' }],
                    activeRecall: [{ question: 'Se a conversão sobe de 4,0% para 4,8%, qual é o Lift relativo e por que ele importa?', hint: '(4,8 − 4,0) ÷ 4,0.', answer: 'É um **Lift relativo de +20%** (`0,8 ÷ 4,0`), o que significa **20% mais clientes e receita** com o exato mesmo volume de tráfego.' }]
                }
            }
        ]
    };

    // =========================================================================
    // 2. LIDERANÇA ÁGIL, COACHING (PACC) & MODERN AGILE (lideranca-pacc-view)
    // =========================================================================
    window.ENSINA_TUDO_CATALOG['lideranca-pacc-view'] = {
        themeColor: '#7c3aed',
        icon: '🧭',
        kicker: 'Trilha Estruturada · Coaching Executivo, PACC & Agilidade em Escala',
        subject: 'Liderança Ágil, Coaching (PACC) & Modern Agile',
        overview: 'Como liderar transformações reais unindo os 6 Canvas do PACC (Alinhamento Executivo, Papéis, Talent Canvas), as 4 Posturas do Agile Coach, os 4 princípios do Modern Agile e governança leve em escala (RTE).',
        corePhilosophy: 'Liderança ágil não controla pessoas — projeta o ambiente de segurança, clareza de papéis e autonomia onde times extraordinários florescem.',
        pillarsTitle: 'Pilares de Liderança Ágil & PACC',
        pillarsBadge: 'PACC · Modern Agile · Coaching · Escala',
        pillars: [
            { badge: '🧭 TOOLKIT PACC (6 CANVAS)', badgeBg: '#f5f3ff', badgeColor: '#6d28d9', items: [{ title: 'Alinhamento Executivo & Papéis', desc: 'Clareza de fronteiras entre patrocínio, PO, Agile Coach e Tech Lead.' }, { title: 'Agile Project Canvas & 5W2H', desc: 'Direção visual de iniciativas sem planos engessados.' }, { title: 'Talent Canvas & Autoconhecimento', desc: 'Evolução de fortalezas e PDIs conectados ao propósito.' }] },
            { badge: '🛡️ MODERN AGILE (4 PRINCÍPIOS)', badgeBg: '#ecfdf5', badgeColor: '#047857', items: [{ title: 'Safety as a Prerequisite', desc: 'Segurança psicológica e técnica antes de qualquer meta de velocidade.' }, { title: 'Make People Awesome', desc: 'Foco genuíno no sucesso de clientes e colaboradores.' }, { title: 'Experiment & Deliver Continuously', desc: 'Aprendizado rápido e entrega frequente de valor.' }] },
            { badge: '🚀 ESCALA & COACHING (RTE)', badgeBg: '#eff6ff', badgeColor: '#1d4ed8', items: [{ title: '4 Posturas (Lyssa Adkins)', desc: 'Alternar conscientemente entre Ensinar, Mentorar, Facilitar e Coaching.' }, { title: 'Coordenação Multi-Squad (RTE)', desc: 'Sincronizar dependências e cadências entre 5–10 squads sem burocracia.' }, { title: 'Maturidade Organizacional', desc: 'Evoluir autonomia e delegação de forma mensurável.' }] }
        ],
        modules: [
            {
                id: 'lid-mod-modern-agile',
                title: 'Modern Agile & Radar de Segurança Psicológica / Maturidade',
                executiveSummary: 'Como diagnosticar o nível real dos 4 princípios do Modern Agile na sua organização e identificar qual pilar está travando a evolução do time.',
                didacticExplanation: 'Times sem segurança psicológica não admitem erros, escondem atrasos e jamais experimentam. Medir os 4 princípios do Modern Agile revela rapidamente onde a liderança precisa agir primeiro.',
                coreUseCases: ['Avaliação trimestral de cultura com a planilha Assessment Modern Agile.', 'Destravar times que têm ritos perfeitos mas zero inovação ou franqueza.', 'Alinhar gestores sobre liderança servidora na prática.'],
                implementationBottlenecks: ['Falar de segurança psicológica no discurso mas punir erros em público.'],
                successMetrics: ['Score médio Modern Agile ≥ 7,5/10 com equilíbrio entre os 4 princípios.'],
                tradeOffs: [{ factor: 'Segurança Psicológica + Alta Cobrança de Excelência vs. Zona de Conforto', advantage: 'Combina acolhimento humano com padrões altos (Zona de Aprendizado).', disadvantage: 'Exige maturidade emocional da liderança para dar feedbacks francos e respeitosos.' }],
                failureCases: [{ scenario: 'Líder cobrava "experimentem mais!", mas deu bronca pública no 1º experimento que não deu certo.', failureReason: 'Quebra imediata do princípio Safety as a Prerequisite.', prevention: 'Celebrar o aprendizado documentado de experimentos seguros que falharam barato.' }],
                readinessChecklist: [{ check: 'As pessoas conseguem levantar uma bandeira vermelha em reunião sem medo de retaliação?', rationale: 'É o teste definitivo de segurança psicológica.' }],
                antipatterns: ['Confundir segurança psicológica com ausência de responsabilidade ou metas.'],
                expertInsights: ['Amy Edmondson: **Segurança Psicológica + Baixa Responsabilidade = Apatia**; **Segurança Psicológica + Alta Responsabilidade = Zona de Alta Performance!**'],
                metricFormulas: [
                    {
                        name: 'Índice Consolidado Modern Agile (4 Princípios)',
                        formulaExpression: '(PessoasIncriveis + Seguranca + Experimentacao + ValorContinuo) ÷ 4',
                        unit: 'nota (1–10)',
                        explanation: 'Calcula o índice médio de maturidade nos 4 princípios do Modern Agile (Joshua Kerievsky) destacando automaticamente se Segurança está abaixo do limite crítico.',
                        applicationContext: 'Use após rodar o Assessment Modern Agile com a squad ou liderança para escolher o foco cultural do trimestre.',
                        presets: [
                            { label: '🔴 Cultura Comando-Controle (3,8)', values: { PessoasIncriveis: 4, Seguranca: 3, Experimentacao: 3, ValorContinuo: 5 } },
                            { label: '🟡 Transição Ágil (6,5)', values: { PessoasIncriveis: 7, Seguranca: 6, Experimentacao: 6, ValorContinuo: 7 } },
                            { label: '🟢 Cultura Modern Agile (8,8)', values: { PessoasIncriveis: 9, Seguranca: 9, Experimentacao: 8, ValorContinuo: 9 } }
                        ],
                        variables: [
                            { id: 'PessoasIncriveis', name: 'Make People Awesome (1–10)', defaultValue: 7, min: 1, max: 10, step: 1 },
                            { id: 'Seguranca', name: 'Make Safety a Prerequisite (1–10)', defaultValue: 7, min: 1, max: 10, step: 1 },
                            { id: 'Experimentacao', name: 'Experiment & Learn Rapidly (1–10)', defaultValue: 6, min: 1, max: 10, step: 1 },
                            { id: 'ValorContinuo', name: 'Deliver Value Continuously (1–10)', defaultValue: 8, min: 1, max: 10, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'Seguranca', min: 1, max: 10, step: 1 },
                        evalFn: (v) => (v.PessoasIncriveis + v.Seguranca + v.Experimentacao + v.ValorContinuo) / 4,
                        liveEquationFn: (v, r) => `(${v.PessoasIncriveis} + ${v.Seguranca} + ${v.Experimentacao} + ${v.ValorContinuo}) ÷ 4 = ${r.toFixed(1)} / 10`,
                        noteFn: (v, r) => v.Seguranca <= 5
                            ? `🚨 Alerta em Segurança (${v.Seguranca}/10)! Sem segurança como pré-requisito, os outros 3 pilares ficam travados — priorize clima e blameless culture!`
                            : r >= 7.5
                                ? `🚀 Cultura Modern Agile sólida (${r.toFixed(1)}/10)! Excelente base para alta autonomia e inovação contínua.`
                                : `⚠️ Cultura em construção (${r.toFixed(1)}/10): escolha o menor dos 4 princípios como experimento cultural do trimestre.`
                    }
                ],
                mastery: {
                    moduleTitle: 'Modern Agile & Radar de Segurança Psicológica / Maturidade',
                    feynmanExplanation: { child: 'Um time só dá ideias incríveis quando sabe que ninguém vai rir se uma ideia der errado!', teen: 'Modern Agile resume a agilidade em 4 regras simples: cuidar das pessoas, garantir segurança, testar rápido e entregar valor sempre.', college: 'Modern Agile abstrai cerimônias específicas em 4 princípios universais aplicáveis a qualquer área da organização, tendo segurança psicológica e técnica como fundação.', expert: 'A evolução cultural exige equilibrar os 4 vetores do Modern Agile — quando Segurança cai abaixo de 6/10, ela atua como limitador sistêmico sobre experimentação e transparência.' },
                    mentalModels: [{ title: 'Os 4 Pilares do Modern Agile', analogy: 'Mesa de 4 pés: se o pé da Segurança é curto, a mesa inteira balança.', mapping: [{ source: 'Pé 1 (Base)', target: 'Segurança', explanation: 'Psicológica, técnica e operacional.' }, { source: 'Pé 2 (Propósito)', target: 'Pessoas Incríveis', explanation: 'Clientes e equipe no centro.' }, { source: 'Pés 3 e 4 (Motor)', target: 'Experimentar + Entregar', explanation: 'Aprendizado rápido com valor real.' }] }],
                    firstPrinciples: [{ principle: 'Segurança é pré-requisito, não bônus', explanation: 'Sem segurança não existe transparência nem melhoria.', whyItMatters: 'Destrava todos os outros princípios.' }],
                    problemContext: { theProblem: 'Times aplicavam ritos mecânicos sem confiança nem aprendizado real.', theOldWay: 'Cobrar cumprimento de cerimônias ignorando clima e segurança.', theSolution: 'Medir e evoluir os 4 princípios do Modern Agile continuamente.', paradigmShift: 'De "fazer ritos ágeis" para "viver princípios universais de excelência".' },
                    mechanics: [{ phase: '1. Roda do Modern Agile na Retro (30 min)', description: 'Cada pessoa dá nota anônima de 1–10 nos 4 princípios; discutam o de menor nota e definam 1 experimento prático para o próximo mês.', technicalDetails: 'Use a planilha `Assessment_Modern_Agile.xlsx` disponível em Downloads.', codeOrConfigExample: 'Safety: 5 | Awesome: 7 | Experiment: 6 | Value: 8 → Foco do mês: Post-mortem blameless + Diretiva Primária' }],
                    practicalApplications: [{ scenario: 'Área de TI com medo de reportar atrasos', inputs: [{ name: 'Segurança Inicial', value: '4/10' }, { name: 'Ação', value: 'Post-mortems sem culpa + líderes admitindo próprios erros' }], stepByStepExecution: [{ step: '1. Diagnóstico', action: 'Assessment expôs nota 4 em Segurança.', result: 'Liderança enxergou o bloqueio' }, { step: '2. Novo Ritual', action: 'Implantaram blameless RCA e celebração de alertas precoces.', result: 'Segurança subiu para 8/10 em 90 dias' }], finalOutput: 'Alertas de risco passaram a chegar 2 semanas antes, reduzindo atrasos graves em 60%!', businessImpact: 'Previsibilidade e engajamento dispararam.' }],
                    pitfalls: [{ misconception: 'Segurança psicológica significa nunca discordar de ninguém.', reality: 'Pelo contrário: é sentir-se seguro para **discordar francamente de ideias** sem atacar pessoas!', howToAvoid: 'Modele debate duro com ideias e gentil com pessoas.' }],
                    expertNuances: [{ nuance: 'Segurança Técnica (CI/CD & Feature Flags)', scenario: 'Time tem medo de fazer deploy porque quebrar produção vira caos.', expertApproach: 'Segurança no Modern Agile também é **técnica**: rollback em 1 clique + testes automatizados reduzem ansiedade e aceleram experimentação!' }],
                    activeRecall: [{ question: 'Quais são os 4 princípios do Modern Agile?', hint: 'Pessoas, Segurança, Experimentar e Valor.', answer: '1) **Make People Awesome**, 2) **Make Safety a Prerequisite**, 3) **Experiment & Learn Rapidly** e 4) **Deliver Value Continuously**.' }]
                }
            },
            {
                id: 'lid-mod-pacc-papeis',
                title: 'PACC: Alinhamento Executivo, Papéis & Delegação Inteligente',
                executiveSummary: 'Como eliminar conflitos de fronteira usando o Canvas de Alinhamento de Papéis do PACC e calibrar autonomia da squad com os 7 Níveis de Delegação.',
                didacticExplanation: 'Metade das tensões entre PO, Agile Coach, Tech Lead e Gestor nasce de zonas cinzentas ("quem decide prioridades técnicas? quem aprova férias?"). O Canvas de Alinhamento de Papéis + Delegation Board resolve isso em 1 hora!',
                coreUseCases: ['Alinhar fronteiras em squads novas ou reestruturadas.', 'Aumentar o nível de autonomia real de times maduros de forma segura.', 'Conduzir sessões de alinhamento com executivos usando os 6 Canvas PACC.'],
                implementationBottlenecks: ['Delegar nível 7 ("faça tudo sozinho") para um time iniciante sem contexto nem suporte.'],
                successMetrics: ['100% das decisões-chave mapeadas com nível de delegação explícito.'],
                tradeOffs: [{ factor: 'Autonomia Progressiva (Níveis 3→5→6) vs. Controle Centralizado (Nível 1)', advantage: 'Desenvolve liderança distribuída e reduz gargalo no gestor.', disadvantage: 'Exige transparência de contexto e acordos claros de contorno.' }],
                failureCases: [{ scenario: 'Gestor sumiu achando que "ser ágil é deixar o time se virar" (abandono, não autonomia).', failureReason: 'Saltou do nível 1 para o 7 sem alinhamento de papéis nem coaching.', prevention: 'Evoluir gradualmente no Delegation Board (3 Consultar → 4 Concordar → 5 Aconselhar → 6 Perguntar).' }],
                readinessChecklist: [{ check: 'Temos um Canvas de Alinhamento de Papéis visível para toda a squad e liderança?', rationale: 'Elimina atritos silenciosos e decisões travadas.' }],
                antipatterns: ['Deixar decisões críticas sem dono esperando "auto-organização mágica".'],
                expertInsights: ['Autonomia **não é ausência de limites** — é liberdade total **dentro de fronteiras e objetivos cristalinos**!'],
                metricFormulas: [
                    {
                        name: 'Índice de Autonomia & Delegação da Squad (Escala 1–7)',
                        formulaExpression: '((NiveisDelegacaoSoma ÷ QuantidadeDecisoes) ÷ 7) × 100%',
                        unit: '% autonomia real',
                        explanation: 'Converte o nível médio de delegação do time (escala Management 3.0 de 1=Mandar até 7=Delegar) em um índice percentual de autonomia organizacional.',
                        applicationContext: 'Use após facilitar o Alinhamento de Papéis (PACC) + Delegation Poker para acompanhar a evolução de autonomia da squad a cada trimestre.',
                        presets: [
                            { label: '🔴 Comando-Controle (29% · Nív 2)', values: { NivelMedioDelegacao: 2.0 } },
                            { label: '🟡 Colaborativo (57% · Nív 4)', values: { NivelMedioDelegacao: 4.0 } },
                            { label: '🟢 Alta Autonomia (79% · Nív 5.5)', values: { NivelMedioDelegacao: 5.5 } }
                        ],
                        variables: [
                            { id: 'NivelMedioDelegacao', name: 'Nível médio de delegação da squad (1 a 7)', defaultValue: 4.5, min: 1, max: 7, step: 0.5 }
                        ],
                        chartConfig: { varyingVariableId: 'NivelMedioDelegacao', min: 1, max: 7, step: 1 },
                        evalFn: (v) => (v.NivelMedioDelegacao / 7) * 100,
                        liveEquationFn: (v, r) => `(Nível ${v.NivelMedioDelegacao.toFixed(1)} ÷ 7) × 100% = ${r.toFixed(1)}% de autonomia`,
                        noteFn: (v, r) => r >= 70
                            ? `🚀 Alta autonomia (${r.toFixed(1)}%)! Time maduro operando em níveis 5–6 com clareza de fronteiras.`
                            : r >= 45
                                ? `✅ Zona colaborativa saudável (${r.toFixed(1)}%): ótimo estágio de transição (Consultar/Concordar) — delegue 1 decisão extra por trimestre.`
                                : `🚨 Forte centralização (${r.toFixed(1)}%)! Decisões presas na gestão viram gargalo — rode um Workshop de Alinhamento de Papéis + Delegation Poker!`
                    }
                ],
                mastery: {
                    moduleTitle: 'PACC: Alinhamento Executivo, Papéis & Delegação Inteligente',
                    feynmanExplanation: { child: 'Num time de futebol, todo mundo sabe quem joga no gol e quem chuta — mas quando precisa, todo mundo ajuda sem trombar!', teen: 'Alinhamento de Papéis + Delegation Board deixa claro quem decide o quê (e em qual nível de 1 a 7), acabando com brigas de território.', college: 'Os Canvas do PACC combinados aos 7 níveis de delegação criam contratos explícitos de governança distribuída, evoluindo times de dependência hierárquica para autonomia responsável.', expert: 'A delegação eficaz é situacional por tipo de decisão (não binária): mapear explicitamente o nível de cada decisão acelera velocidade decisória sem sacrificar governança.' },
                    mentalModels: [{ title: 'Os 7 Degraus da Delegação', analogy: 'Do piloto automático guiado (1–2) até a condução autônoma com reporte (6–7).', mapping: [{ source: 'Níveis 1–2', target: 'Mandar / Vender', explanation: 'Gestor decide (emergências/compliance).' }, { source: 'Níveis 3–4', target: 'Consultar / Concordar', explanation: 'Decisão conjunta (ponto de transição).' }, { source: 'Níveis 5–7', target: 'Aconselhar / Perguntar / Delegar', explanation: 'Time decide com autonomia.' }] }],
                    firstPrinciples: [{ principle: 'Clareza de fronteiras gera velocidade', explanation: 'Ninguém espera aprovação quando sabe que a decisão é sua.', whyItMatters: 'Corta filas decisórias.' }],
                    problemContext: { theProblem: 'Decisões simples travavam dias por ninguém saber se precisava de aprovação do gerente, PO ou arquiteto.', theOldWay: 'Hierarquia implícita e zonas cinzentas de responsabilidade.', theSolution: 'Facilitar Canvas de Alinhamento de Papéis (PACC) + Delegation Board.', paradigmShift: 'De "pedir permissão para tudo" para "autonomia explícita por tipo de decisão".' },
                    mechanics: [{ phase: '1. Alinhamento em 60 Minutos', description: 'Liste as 8 decisões que mais travam a squad (escopo, arquitetura, férias, deploy, bugs) e definam juntos o nível (1–7) de cada uma usando o Canvas PACC.', technicalDetails: 'Baixe os 6 Canvas PACC em PNG na aba Downloads para importar direto no Miro.', codeOrConfigExample: 'Deploy em Prod: Nível 6 (Time faz e avisa) | Contratação: Nível 4 (Concordar) | Orçamento Anual: Nível 3 (Consultar)' }],
                    practicalApplications: [{ scenario: 'Squad com 3 lideranças sobrepostas (Gerente, PO e Tech Lead)', inputs: [{ name: 'Dor', value: 'Retrabalho por ordens contraditórias' }, { name: 'Ferramenta', value: '04_PACC_Alinhamento_de_Papeis.png' }], stepByStepExecution: [{ step: '1. Mapear Zonas Cinzentas', action: 'Listaram 10 decisões críticas e votaram o nível atual vs. desejado.', result: 'Acordo transparente em 1h' }, { step: '2. Publicar', action: 'Fixaram o quadro no Miro da squad.', result: 'Conflitos de papel caíram 80%' }], finalOutput: 'Velocidade de decisão dobrou e autonomia subiu de nível 2,5 para 5,0 em 2 trimestres!', businessImpact: 'Gestor liberou 10h/semana para estratégia.' }],
                    pitfalls: [{ misconception: 'Delegação significa abrir mão de qualquer acompanhamento.', reality: 'Níveis 5 e 6 mantêm alinhamento e visibilidade sem microgerenciar.', howToAvoid: 'Defina claramente o nível exato de cada decisão e revise a cada 3 meses.' }],
                    expertNuances: [{ nuance: 'Ponte com o Sponsor (Canvas 05 Alinhamento Executivo)', scenario: 'A diretoria pede "agilidade" mas continua cobrando Gantt fixo.', expertApproach: 'Use o **05_PACC_Alinhamento_Executivo.png** no primeiro encontro com o C-Level para pactuar explicitamente o que muda nos indicadores e na governança!' }],
                    activeRecall: [{ question: 'Por que delegação não é "tudo ou nada" (0% ou 100%)?', hint: 'Escala de 1 a 7.', answer: 'Porque existem **7 níveis graduais** (Mandar → Vender → Consultar → Concordar → Aconselhar → Perguntar → Delegar), permitindo calibrar autonomia conforme a maturidade e o risco de cada decisão.' }]
                }
            },
            {
                id: 'lid-mod-escala-rte',
                title: 'Agilidade em Escala (RTE), Dependências Multi-Squad & Coaching 1:1',
                executiveSummary: 'Como coordenar múltiplas squads (tribo / trem ágil) medindo a taxa de previsibilidade de compromissos trimestrais e removendo dependências cross-squad.',
                didacticExplanation: 'Quando 6 squads dependem umas das outras sem sincronização, todas correm rápido mas nada vai para produção! O papel de liderança em escala (RTE / Agile Coach de Tribo) existe para **enxergar e desembaraçar o sistema entre as squads**.',
                coreUseCases: ['Facilitar Big Room / PI Planning trimestral de múltiplas squads.', 'Reduzir dependências bloqueadoras entre times.', 'Medir previsibilidade de objetivos de tribo (alvo 80%–100%).'],
                implementationBottlenecks: ['Transformar agilidade em escala em burocracia pesada cheia de reuniões sem valor.'],
                successMetrics: ['Previsibilidade de objetivos trimestrais da tribo entre 80% e 100%.', 'Queda contínua no número de dependências bloqueadoras entre squads.'],
                tradeOffs: [{ factor: 'Times Cross-Funcionais (Quebrar Dependência) vs. Coordenar Dependência', advantage: 'Redesenhar fronteiras (Team Topologies) elimina o problema na raiz.', disadvantage: 'Enquanto há dependências, cadência leve de sincronização é indispensável.' }],
                failureCases: [{ scenario: 'Tribo de 7 squads tinha 42 dependências cruzadas no trimestre e entregou apenas 35% dos objetivos.', failureReason: 'Times fatiados por camada técnica (Front, Back, DBA) em vez de fluxo de valor.', prevention: 'Medir dependências por squad, evoluir para times Stream-Aligned e rodar Sync semanal focado em desbloqueio.' }],
                readinessChecklist: [{ check: 'Temos um mural único de dependências entre squads atualizado toda semana?', rationale: 'Dependência invisível vira atraso garantido.' }],
                antipatterns: ['Usar Scrum of Scrums como leitura burocrática de status individual de cada time.'],
                expertInsights: ['Melhor métrica de escala: **não é quão bem você gerencia dependências, e sim quantas dependências você conseguiu ELIMINAR no último trimestre!**'],
                metricFormulas: [
                    {
                        name: 'Índice de Previsibilidade da Tribo / PI (Objetivos Entregues)',
                        formulaExpression: '(ValorEntregue ÷ ValorPlanejado) × 100%',
                        unit: '% previsibilidade',
                        explanation: 'Mede o percentual do valor planejado para o ciclo trimestral (PI / QBR) efetivamente entregue pelas squads. Zona ideal de previsibilidade em escala: 80% a 100%.',
                        applicationContext: 'Use no Inspect & Adapt / QBR trimestral para avaliar confiabilidade de entrega da tribo sem estimular metas fáceis demais.',
                        presets: [
                            { label: '🔴 Imprevisível (50%)', values: { ValorEntregue: 25, ValorPlanejado: 50 } },
                            { label: '🟡 Oscilante (72%)', values: { ValorEntregue: 36, ValorPlanejado: 50 } },
                            { label: '🟢 Zona de Confiança (88%)', values: { ValorEntregue: 44, ValorPlanejado: 50 } }
                        ],
                        variables: [
                            { id: 'ValorEntregue', name: 'Pontos de Valor de Negócio entregues no trimestre', defaultValue: 42, min: 0, max: 60, step: 2 },
                            { id: 'ValorPlanejado', name: 'Pontos de Valor de Negócio comprometidos no PI/QBR', defaultValue: 50, min: 10, max: 60, step: 2 }
                        ],
                        chartConfig: { varyingVariableId: 'ValorEntregue', min: 10, max: 50, step: 5 },
                        evalFn: (v) => v.ValorPlanejado > 0 ? Math.min(100, (v.ValorEntregue / v.ValorPlanejado) * 100) : 0,
                        liveEquationFn: (v, r) => `(${v.ValorEntregue} ÷ ${v.ValorPlanejado}) × 100% = ${r.toFixed(1)}% de previsibilidade`,
                        noteFn: (v, r) => r >= 80
                            ? `🚀 Alta confiabilidade (${r.toFixed(1)}%)! Tribo na zona ideal (80%–100%), gerando confiança executiva.`
                            : r >= 65
                                ? `⚠️ Previsibilidade moderada (${r.toFixed(1)}%): investigue excesso de dependências cross-squad ou supercomprometimento.`
                                : `🚨 Baixa previsibilidade (${r.toFixed(1)}%)! Reduza WIP de iniciativas, mapeie dependências cedo e aplique ROAM nos riscos!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Agilidade em Escala (RTE), Dependências Multi-Squad & Coaching 1:1',
                    feynmanExplanation: { child: 'Se 5 amigos montam um trem de brinquedo, cada um faz um vagão, mas alguém precisa conferir se os engates encaixam na mesma hora!', teen: 'Escalar agilidade não é criar 10 chefes — é sincronizar os engates entre squads, eliminar dependências e manter a tribo previsível (80%+).', college: 'A liderança em escala (RTE / Coach de Tribo) atua sobre o sistema multi-squad gerindo cadências sincronizadas, transparência de dependências e previsibilidade de valor trimestral.', expert: 'A sustentabilidade em escala requer combinar sincronização leve (PI/QBR + Sync de bloqueios) com evolução estrutural de topologia de times para minimizar acoplamento.' },
                    mentalModels: [{ title: 'Orquestra Sincronizada', analogy: 'Cada músico domina seu instrumento; o maestro garante o tempo comum.', mapping: [{ source: 'Músicos', target: 'Squads Autônomas', explanation: 'Decidem o "como" local.' }, { source: 'Partitura Trimestral', target: 'PI / QBR Objectives', explanation: 'Direção compartilhada.' }, { source: 'Maestro / Engates', target: 'RTE + Mapa de Dependências', explanation: 'Remove colisões entre times.' }] }],
                    firstPrinciples: [{ principle: 'Eliminar dependência vence gerenciar dependência', explanation: 'Cada dependência extra reduz probabilisticamente a chance de entrega no prazo.', whyItMatters: 'Multiplica velocidade da tribo.' }],
                    problemContext: { theProblem: 'Squads locais iam bem, mas entregas integradas sempre atrasavam meses por desalinhamento entre times.', theOldWay: 'Reuniões de status sem visibilidade de dependências.', theSolution: 'Sincronização trimestral + mapa vivo de dependências + métrica de previsibilidade (80–100%).', paradigmShift: 'De "silos rápidos que não integram" para "tribo sincronizada entregando valor ponta a ponta".' },
                    mechanics: [{ phase: '1. Sync Semanal de Tribo em 25 Minutos', description: 'Zero status repetitivo! Olhem apenas: (1) Dependências vermelhas/amarelas dos próximos 14 dias, (2) Riscos ROAM abertos e (3) Decisões cross-squad necessárias hoje.', technicalDetails: 'Consulte `Regras_RTE_Agilidade_Escala.xlsx` na aba Downloads.', codeOrConfigExample: 'Regra de Ouro Sync: Só entra na pauta o que precisa de OUTRA squad para destravar!' }],
                    practicalApplications: [{ scenario: 'Tribo de 5 squads subindo previsibilidade de 52% para 86% em 2 trimestres', inputs: [{ name: 'Antes', value: '52% previsibilidade · 28 dependências' }, { name: 'Ação', value: 'Big Room Planning + ROAM + redução para 9 dependências' }], stepByStepExecution: [{ step: '1. Expor Dependências', action: 'Fizeram mural físico/Miro com barbantes vermelhos entre squads.', result: 'Gargalos ficaram óbvios' }, { step: '2. Reorganizar Escopo', action: 'Juntaram perfis faltantes nas squads principais.', result: 'Dependências caíram 68%' }], finalOutput: 'Previsibilidade subiu de 52% para 86% e a diretoria passou a confiar plenamente no roadmap!', businessImpact: 'Fim das guerras de prioridade entre gerências.' }],
                    pitfalls: [{ misconception: 'Quanto mais ritos de escala adicionarmos, mais controle teremos.', reality: 'Excesso de ritos drena energia de execução; mantenha apenas os pontos mínimos de sincronização real.', howToAvoid: 'Corte qualquer reunião de escala que não produza decisões ou desbloqueios concretos.' }],
                    expertNuances: [{ nuance: 'Lei da Probabilidade das Dependências', scenario: 'Uma entrega depende de 4 squads e cada uma tem 80% de chance de entregar no prazo.', expertApproach: 'Mostre a conta: `0,8 × 0,8 × 0,8 × 0,8 = 41%` de chance combinada! Essa conta simples convence qualquer diretor a reduzir dependências estruturais!' }],
                    activeRecall: [{ question: 'Qual é a faixa ideal de Previsibilidade de Valor em entregas trimestrais de tribo?', hint: 'Nem baixo demais, nem 100% rígido sem ambição.', answer: 'Entre **80% e 100%** — demonstra alta confiabilidade de entrega para o negócio sem engessar completamente a adaptabilidade.' }]
                }
            }
        ]
    };

    // =========================================================================
    // 3. REQUISITOS & GESTÃO HÍBRIDA — PMBOK · ITIL · ROAM × ÁGIL (gestao-hibrida-view)
    // =========================================================================
    window.ENSINA_TUDO_CATALOG['gestao-hibrida-view'] = {
        themeColor: '#0284c7',
        icon: '🔄',
        kicker: 'Trilha Estruturada · Ponte Corporativa, Compliance & Infraestrutura',
        subject: 'Requisitos & Gestão Híbrida (PMBOK · ITIL · ROAM × Ágil)',
        overview: 'Como construir pontes pragmáticas entre governança corporativa tradicional (Engenharia de Requisitos RUP/Use Case, PMBOK 7, ITIL v4, Infra/Telecom/Segurança) e agilidade moderna, usando ROAM Board para gestão viva de riscos.',
        corePhilosophy: 'Agilidade em empresas reguladas não vence brigando com PMO, Auditoria e Infra — vence traduzindo requisitos, riscos (ROAM) e governança em fluxos empíricos rastreáveis.',
        pillarsTitle: 'Pilares da Gestão Híbrida Pragmática',
        pillarsBadge: 'Requisitos · ROAM Board · PMBOK 7 & ITIL',
        pillars: [
            { badge: '📐 REQUISITOS × BACKLOG ÁGIL', badgeBg: '#eff6ff', badgeColor: '#1d4ed8', items: [{ title: 'RUP / Use Case ↔ Stories BDD', desc: 'Preservar rigor funcional e rastreabilidade sem congelar escopo por 6 meses.' }, { title: 'Especificação Just-in-Time', desc: 'Detalhar profundamente apenas o que entra nas próximas 2–3 semanas.' }, { title: 'Rastreabilidade Automatizada', desc: 'Issue ↔ Commit ↔ PR ↔ Teste no TFS/Git substitui planilhas manuais.' }] },
            { badge: '🛡️ ROAM BOARD DE RISCOS', badgeBg: '#fef2f2', badgeColor: '#b91c1c', items: [{ title: 'Resolved · Owned', desc: 'Eliminar riscos na hora ou atribuir dono explícito com prazo.' }, { title: 'Accepted · Mitigated', desc: 'Aceitar conscientemente baixo impacto ou executar plano de mitigação.' }, { title: 'Zero Planilha Morta', desc: 'Risco visível e revisado semanalmente nas cadências.' }] },
            { badge: '🏛️ PMBOK 7, ITIL & INFRA', badgeBg: '#ecfdf5', badgeColor: '#047857', items: [{ title: 'PMBOK 7 (Princípios & Valor)', desc: '100% alinhado à entrega incremental e adaptativa.' }, { title: 'ITIL v4 + Kanban', desc: 'Incidentes, mudanças e requisições fluindo por Classes de Serviço.' }, { title: 'Infra, Telecom & InfoSec', desc: 'Fluxo puxado com proteção de WIP para ambientes de alta interrupção.' }] }
        ],
        modules: [
            {
                id: 'hib-mod-roam-riscos',
                title: 'ROAM Board: Gestão Visual de Riscos em 4 Etapas',
                executiveSummary: 'Como medir o Índice de Tratamento Ativo de Riscos no ROAM Board e garantir que nenhum risco crítico fique "solto" sem dono ou plano de mitigação.',
                didacticExplanation: 'Planilhas tradicionais de risco ficam escondidas numa pasta e só são abertas depois que o projeto atrasa. No **ROAM Board**, todo risco vira um cartão visível classificado em **Resolved, Owned, Accepted ou Mitigated** — garantindo 100% de clareza de ação!',
                coreUseCases: ['Gestão de riscos em PI Planning, Inceptions e grandes projetos regulados.', 'Substituir atas estáticas de PMO por quadro visual atualizado semanalmente.', 'Alinhar patrocinadores sobre riscos aceitos conscientemente.'],
                implementationBottlenecks: ['Jogar todos os riscos difíceis em "Accepted" por preguiça de mitigar.'],
                successMetrics: ['≥ 80% dos riscos altos/críticos em Resolved ou Mitigated antes do go-live.'],
                tradeOffs: [{ factor: 'ROAM Visual Vivo vs. Matriz de Risco Formal Pesada', advantage: 'Rápido, colaborativo e realmente atualizado toda semana.', disadvantage: 'Em auditorias formais, pode exigir exportar snapshot do ROAM ao fim do mês.' }],
                failureCases: [{ scenario: 'Risco de licença de fornecedor ficou 6 semanas sem dono e parou o lançamento.', failureReason: 'Nenhum risco pode sair da reunião sem cair em R, O, A ou M.', prevention: 'Regra de ouro do ROAM: se é alto impacto e não está Resolvido nem Mitigado, precisa de um **Owner** com nome e data hoje!' }],
                readinessChecklist: [{ check: 'Todos os riscos críticos do projeto estão classificados no ROAM com dono e data de revisão?', rationale: 'Risco sem dono é incidente esperando para acontecer.' }],
                antipatterns: ['Deixar riscos em "Owned" por 2 meses sem mover para Mitigated ou Resolved.'],
                expertInsights: ['Na reunião semanal de 15 min, revise **apenas** os cartões em **Owned** (cobrando plano) e **Mitigated** (validando se a contingência está ativa)!'],
                metricFormulas: [
                    {
                        name: 'Índice de Controle de Riscos no ROAM Board',
                        formulaExpression: '((Resolvidos + Mitigados) ÷ TotalRiscosCriticos) × 100%',
                        unit: '% riscos controlados',
                        explanation: 'Mede o percentual de riscos críticos/altos do projeto já efetivamente eliminados (Resolved) ou sob plano ativo de contenção (Mitigated) frente ao total mapeado no ROAM Board.',
                        applicationContext: 'Use em comitês de projeto, PI Planning e pré-release para avaliar se o nível de exposição a riscos permite avançar com segurança.',
                        presets: [
                            { label: '🔴 Exposição Alta (30%)', values: { Resolvidos: 1, Mitigados: 2, TotalRiscosCriticos: 10 } },
                            { label: '🟡 Em Tratamento (60%)', values: { Resolvidos: 2, Mitigados: 4, TotalRiscosCriticos: 10 } },
                            { label: '🟢 Riscos Blindados (90%)', values: { Resolvidos: 5, Mitigados: 4, TotalRiscosCriticos: 10 } }
                        ],
                        variables: [
                            { id: 'Resolvidos', name: 'Riscos já Resolvidos (R)', defaultValue: 4, min: 0, max: 15, step: 1 },
                            { id: 'Mitigados', name: 'Riscos com plano ativo de Mitigação (M)', defaultValue: 4, min: 0, max: 15, step: 1 },
                            { id: 'TotalRiscosCriticos', name: 'Total de riscos críticos/altos no ROAM', defaultValue: 10, min: 2, max: 20, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'Mitigados', min: 0, max: 6, step: 1 },
                        evalFn: (v) => v.TotalRiscosCriticos > 0 ? Math.min(100, ((v.Resolvidos + v.Mitigados) / v.TotalRiscosCriticos) * 100) : 0,
                        liveEquationFn: (v, r) => `((${v.Resolvidos} R + ${v.Mitigados} M) ÷ ${v.TotalRiscosCriticos}) × 100% = ${r.toFixed(1)}% controlados`,
                        noteFn: (v, r) => r >= 80
                            ? `🚀 Exposição sob controle (${r.toFixed(1)}%)! Excelente governança de riscos para seguir ao próximo marco.`
                            : r >= 55
                                ? `⚠️ Atenção (${r.toFixed(1)}%): acelere os riscos que ainda estão em Owned antes de travar entregas críticas.`
                                : `🚨 Exposição Crítica (${r.toFixed(1)}%)! Muitos riscos altos sem mitigação — acione sponsors imediatamente!`
                    }
                ],
                mastery: {
                    moduleTitle: 'ROAM Board: Gestão Visual de Riscos em 4 Etapas',
                    feynmanExplanation: { child: 'Antes de acampar, você olha o que pode dar errado (chuva!) e decide: ou leva capa (Mitigado), ou alguém cuida da barraca (Com Dono), ou aceita molhar o tênis (Aceito)!', teen: 'ROAM transforma riscos chatos em 4 colunas simples: Resolvido, Com Dono, Aceito ou Mitigado — nada fica solto no ar.', college: 'O ROAM Board operacionaliza gestão de riscos ágil em 4 estados mutuamente exclusivos, integrando governança corporativa com cadências visuais de baixo atrito.', expert: 'Combinar ROAM Board com revisão semanal focada em transição O → M → R elimina a inércia de registros estáticos de PMO e eleva previsibilidade em programas complexos.' },
                    mentalModels: [{ title: 'Os 4 Quadrantes ROAM', analogy: 'Todo risco precisa ter destino claro antes de fechar a reunião.', mapping: [{ source: 'R / M', target: 'Resolved / Mitigated', explanation: 'Risco neutralizado ou contido.' }, { source: 'O', target: 'Owned', explanation: 'Alguém assumiu ação com data.' }, { source: 'A', target: 'Accepted', explanation: 'Decisão consciente de não agir.' }] }],
                    firstPrinciples: [{ principle: 'Risco visível e com dono perde poder de surpresa', explanation: 'O pior risco é o que todo mundo sabe mas ninguém escreve.', whyItMatters: 'Protege prazo e reputação.' }],
                    problemContext: { theProblem: 'Planilhas de risco do PMO ninguém lia e riscos conhecidos estouravam sem dono.', theOldWay: 'Excel de 30 colunas atualizado só em auditoria.', theSolution: 'ROAM Board visual atualizado toda semana em 15 minutos.', paradigmShift: 'De "burocracia de risco" para "governança visual viva".' },
                    mechanics: [{ phase: '1. Facilitar ROAM em 20 Minutos', description: 'Colete todos os riscos em post-its, vote nos críticos e passe 1 por 1 decidindo coletivamente: R, O (com nome + prazo), A (com aprovação do sponsor) ou M (com plano concreto).', technicalDetails: 'Baixe `Template_ROAM_Board_4_Etapas.xlsx` na aba Downloads.', codeOrConfigExample: 'Risco: Aprovação LGPD atrasar → [O] Dono: Jurídico/PO (10/12) → [M] Revisão prévia no protótipo' }],
                    practicalApplications: [{ scenario: 'Programa regulado com 10 riscos críticos pré-go-live', inputs: [{ name: 'Semana 1', value: '30% controlados' }, { name: 'Semana 4', value: '90% em R ou M' }], stepByStepExecution: [{ step: '1. Rodar ROAM', action: 'Deram dono e prazo para 7 riscos parados.', result: 'Responsabilidade clara' }, { step: '2. Revisar Semanalmente', action: 'Em 3 semanas 9 de 10 riscos estavam resolvidos ou mitigados.', result: 'Go-live no prazo sem incidentes' }], finalOutput: 'Controle subiu de 30% para 90% em 1 mês garantindo lançamento regulatório perfeito!', businessImpact: 'Zero multas e credibilidade máxima com auditoria.' }],
                    pitfalls: [{ misconception: 'Colocar um risco em "Accepted" resolve o problema.', reality: 'Só se aceita risco de baixo impacto ou custo proibitivo — e com ciência explícita do patrocinador!', howToAvoid: 'Exija assinatura/ciência do sponsor para qualquer risco alto movido para Accepted.' }],
                    expertNuances: [{ nuance: 'ROAM no Kick-off de Épicos Grandes', scenario: 'Não espere o PI Planning trimestral para mapear riscos.', expertApproach: 'Faça um mini-ROAM de 10 minutos sempre que iniciar um Épico novo com integrações externas!' }],
                    activeRecall: [{ question: 'O que significa cada letra da sigla ROAM na gestão ágil de riscos?', hint: '4 estados de destino.', answer: '**R**esolved (Resolvido), **O**wned (Com Dono), **A**ccepted (Aceito) e **M**itigated (Mitigado).' }]
                }
            },
            {
                id: 'hib-mod-requisitos-justintime',
                title: 'Engenharia de Requisitos × Ágil: Rastreabilidade sem Burocracia',
                executiveSummary: 'Como comparar o esforço desperdiçado em especificações antecipadas (Big Design Up Front) contra o refinamento Just-in-Time + BDD mantendo 100% de rastreabilidade para auditorias.',
                didacticExplanation: 'Escrever 120 páginas de Casos de Uso no Mês 1 para algo que só será codado no Mês 6 gera **50%+ de retrabalho** porque o negócio muda no meio do caminho! O Refinamento Just-in-Time detalha profundamente apenas o horizonte das próximas 2–3 semanas.',
                coreUseCases: ['Migrar analistas de requisitos RUP para PO/Business Analysts ágeis.', 'Atender auditorias (ISO/SOX/TFS) usando rastreabilidade automática Issue → PR → Teste.', 'Comparar esforço de documentação antecipada vs. evolutiva.'],
                implementationBottlenecks: ['Achar que "ser ágil" significa zero documentação (gera caos em sistemas regulados).'],
                successMetrics: ['Queda de 50%+ em retrabalho de especificação obsoleta.', '100% de rastreabilidade automática no Git/Azure DevOps.'],
                tradeOffs: [{ factor: 'Detalhamento Just-in-Time vs. Especificação Completa Antecipada', advantage: 'Elimina estoque morto de requisitos que mudam antes do código.', disadvantage: 'Exige participação contínua do negócio nos refinamentos semanais.' }],
                failureCases: [{ scenario: 'Equipe passou 4 meses escrevendo casos de uso detalhados; na hora de programar, 45% das regras fiscais já tinham mudado.', failureReason: 'Big Design Up Front em ambiente volátil.', prevention: 'Definir visão geral leve (1–2 págs.) e detalhar regras/BDD apenas 1–2 Sprints antes do desenvolvimento.' }],
                readinessChecklist: [{ check: 'Nossos requisitos críticos têm testes BDD automatizados ligados ao Work Item no TFS/Jira?', rationale: 'Documentação viva que nunca fica obsoleta.' }],
                antipatterns: ['Manter 6 meses de histórias 100% detalhadas mofando no fundo do backlog.'],
                expertInsights: ['**Testes BDD automatizados (`Given/When/Then`) são a melhor especificação de requisitos do mundo:** explicam a regra de negócio para auditores E validam o código todo dia!'],
                metricFormulas: [
                    {
                        name: 'Custo de Obsolescência de Requisitos (BDUF vs. Just-in-Time)',
                        formulaExpression: 'HorasEspecificacao × (TaxaMudancaNegocio ÷ 100)',
                        unit: 'horas desperdiçadas',
                        explanation: 'Estima quantas horas de análise e documentação detalhada antecipada viram retrabalho morto conforme o percentual de mudança das regras de negócio até o momento do código.',
                        applicationContext: 'Use para explicar a PMOs e áreas de negócio por que detalhar requisitos Just-in-Time (1–2 Sprints antes) economiza centenas de horas.',
                        presets: [
                            { label: '🟢 Just-in-Time (4h · 10% mud.)', values: { HorasEspecificacao: 40, TaxaMudancaNegocio: 10 } },
                            { label: '🟡 Lote Médio (45h · 30% mud.)', values: { HorasEspecificacao: 150, TaxaMudancaNegocio: 30 } },
                            { label: '🔴 BDUF 6 Meses (180h · 45% mud.)', values: { HorasEspecificacao: 400, TaxaMudancaNegocio: 45 } }
                        ],
                        variables: [
                            { id: 'HorasEspecificacao', name: 'Horas investidas em especificação antecipada (h)', defaultValue: 160, min: 20, max: 500, step: 20 },
                            { id: 'TaxaMudancaNegocio', name: 'Percentual de regras que mudam até codar (%)', defaultValue: 35, min: 5, max: 70, step: 5 }
                        ],
                        chartConfig: { varyingVariableId: 'TaxaMudancaNegocio', min: 5, max: 65, step: 10 },
                        evalFn: (v) => v.HorasEspecificacao * (v.TaxaMudancaNegocio / 100),
                        liveEquationFn: (v, r) => `${v.HorasEspecificacao}h × ${v.TaxaMudancaNegocio}% = ${r.toFixed(0)} horas de especificação desperdiçadas`,
                        noteFn: (v, r) => r <= 20
                            ? `🚀 Baixíssimo desperdício (${r.toFixed(0)}h)! Refinamento Just-in-Time mantendo o estoque de requisitos enxuto e fresco.`
                            : r <= 80
                                ? `⚠️ Desperdício moderado (${r.toFixed(0)}h): reduza o horizonte de detalhamento detalhado para no máx. 2 Sprints à frente.`
                                : `🚨 Estoque morto de requisitos (${r.toFixed(0)}h perdidas)! Abandone BDUF e migre para Visão Enxuta + Refinamento Just-in-Time + BDD!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Engenharia de Requisitos × Ágil: Rastreabilidade sem Burocracia',
                    feynmanExplanation: { child: 'Não faz sentido cozinhar a comida do mês inteiro hoje se ela estraga na geladeira — você faz a lista geral e cozinha fresquinho toda semana!', teen: 'Detalhar tudo 6 meses antes faz metade virar lixo quando a regra muda. No Ágil você define o mapa geral e detalha cada história pertinho da hora de codar.', college: 'O refinamento Just-in-Time minimiza estoque de especificações obsoletas, substituindo documentos estáticos RUP por especificação executável (BDD) e rastreabilidade automatizada no ALM.', expert: 'Em contextos regulados, combinar PRD leve + cenários Gherkin versionados + vínculo automático Work Item ↔ PR ↔ CI entrega rastreabilidade superior ao Waterfall com fração do custo.' },
                    mentalModels: [{ title: 'Cozinha Fresca (JIT) vs. Estoque Congelado (BDUF)', analogy: 'Especificação tem prazo de validade curto.', mapping: [{ source: 'Cardápio Geral', target: 'Visão & Épicos', explanation: 'Horizonte trimestral leve.' }, { source: 'Prato do Dia', target: 'User Stories + BDD', explanation: 'Detalhadas 1–2 Sprints antes.' }, { source: 'Nota Fiscal', target: 'Rastreabilidade Git/TFS', explanation: 'Auditoria 100% automática.' }] }],
                    firstPrinciples: [{ principle: 'Especificação antecipada é inventário que deprecia', explanation: 'Quanto maior a fila entre escrever e codar, maior o retrabalho.', whyItMatters: 'Economiza tempo precioso de negócio e engenharia.' }],
                    problemContext: { theProblem: 'Times gastavam meses escrevendo casos de uso que já nasciam desatualizados na hora do desenvolvimento.', theOldWay: 'Big Design Up Front (RUP/Waterfall) desconectado dos testes.', theSolution: 'Visão enxuta + Refinamento Just-in-Time + BDD automatizado + rastreabilidade no TFS/Git.', paradigmShift: 'De "documentar tudo antes e torcer para não mudar" para "especificação viva no momento certo".' },
                    mechanics: [{ phase: '1. Horizonte de Detalhamento em 3 Camadas', description: 'Trimestre: Épicos (1 parágrafo); Próximo mês: Features (regras macro); Próximas 2 semanas: User Stories detalhadas com critérios BDD + 3 Amigos.', technicalDetails: 'Confira `Comparativo_Engenharia_Requisitos_x_Agil.xlsx` na aba Downloads.', codeOrConfigExample: 'Rastreabilidade Automática: WorkItem #4821 → Branch feat/4821 → PR #312 → 14 testes BDD verdes ✅' }],
                    practicalApplications: [{ scenario: 'Transição de analistas de negócio RUP em projeto fiscal (eSocial)', inputs: [{ name: 'Antes', value: '350h de specs antecipadas · 40% retrabalho' }, { name: 'Depois', value: 'Refino JIT + BDD · 8% retrabalho' }], stepByStepExecution: [{ step: '1. Traduzir Papéis', action: 'Mapearam Casos de Uso → Features e fluxos alternativos → Cenários BDD.', result: 'Analistas se sentiram valorizados' }, { step: '2. Automatizar Rastreio', action: 'Vincularam Work Items no Azure DevOps direto aos PRs.', result: 'Auditoria aprovou com elogios' }], finalOutput: 'Retrabalho de especificação caiu de 40% para 8% com auditoria 100% automatizada!', businessImpact: 'Aceleração de 2 meses na entrega regulatória.' }],
                    pitfalls: [{ misconception: 'No Ágil não podemos documentar nada para auditoria.', reality: 'O Manifesto diz "software funcionando MAIS que documentação abrangente" — documente o que gera valor ou compliance de forma enxuta e automatizada!', howToAvoid: 'Use ADRs, Specs curtas no Git e testes BDD como documentação viva.' }],
                    expertNuances: [{ nuance: 'Especificação por Exemplo (Gojko Adzic)', scenario: 'Regra tributária complexa gera 3 páginas de texto ambíguo.', expertApproach: 'Substitua 3 páginas de prosa por uma **tabela de 6 exemplos numéricos concretos** (Entrada → Saída Esperada) — negócio, dev, QA e auditoria entendem instantaneamente!' }],
                    activeRecall: [{ question: 'Qual é a melhor forma de atender auditorias de rastreabilidade sem voltar à burocracia manual do Waterfall?', hint: 'Conecte ticket, código e teste.', answer: 'Usar **rastreabilidade automática** no ALM/Git (**Work Item ↔ Branch/PR ↔ Testes BDD executados no CI**), gerando prova auditável contínua.' }]
                }
            },
            {
                id: 'hib-mod-infra-itil-kanban',
                title: 'Agilidade em Infra, Telecom, Segurança & ITIL v4 com Classes de Serviço',
                executiveSummary: 'Como proteger times de Infraestrutura, Operações e InfoSec contra a tirania das interrupções urgentes calibrando a capacidade entre Expedite (Incidentes) e Trabalho Planejado.',
                didacticExplanation: 'Times de Infra/Sec que não reservam capacidade para urgências vivem num ciclo de culpa: planejam 100% em projetos, chegam 50% de incidentes/chamados e tudo atrasa! Com **Kanban + Alocação de Capacidade + Limite de Expedite**, a operação ganha paz e previsibilidade.',
                coreUseCases: ['Implantar Kanban + ITIL v4 em times de Infra, Cloud, Redes e Segurança.', 'Definir SLA claro por Classe de Serviço (Expedite, Data Fixa, Padrão, Intangível).', 'Provar para a diretoria quanto os incidentes estão roubando dos projetos estratégicos.'],
                implementationBottlenecks: ['Classificar 60% dos chamados como "Expedite / Crítico" (quando tudo é urgente, nada é urgente).'],
                successMetrics: ['Expedite limitado a ≤ 10%–15% da capacidade total.', 'Cumprimento de SLA > 85% nas entregas planejadas e de melhoria estrutural.'],
                tradeOffs: [{ factor: 'Reserva Explícita de Capacidade vs. Planejar 100% Projetos', advantage: 'Prazos reais cumpridos e redução drástica de burnout na operação.', disadvantage: 'Exige transparência executiva sobre o custo real das interrupções.' }],
                failureCases: [{ scenario: 'Squad de Infra tentou rodar Scrum fixo de 2 semanas; 70% das Sprints falhavam por incidentes de rede.', failureReason: 'Framework errado para demanda altamente interruptiva.', prevention: 'Migrar para Kanban + Classes de Serviço + reserva de capacidade para incidentes e automação.' }],
                readinessChecklist: [{ check: 'Temos política explícita definindo o que realmente qualifica como Expedite (e WIP máx. = 1)?', rationale: 'Protege o fluxo contra urgências falsas.' }],
                antipatterns: ['Deixar 0% de capacidade para automação/dívida técnica (perpetua o incêndio eterno).'],
                expertInsights: ['Regra de ouro em Infra/SRE: reserve no mínimo **15%–20% de capacidade intocável para automação e eliminação de toil** — é o único jeito de diminuir os incidentes do próximo trimestre!'],
                metricFormulas: [
                    {
                        name: 'Capacidade Líquida para Projetos em Times de Infra / Operações',
                        formulaExpression: 'CapacidadeTotal × (1 − (PercIncidentes + PercAutomacao) ÷ 100)',
                        unit: 'horas/mês p/ projetos',
                        explanation: 'Calcula quantas horas reais sobram para projetos e evoluções após descontar honestamente o percentual consumido por incidentes/chamados (ITIL) e a reserva protegida para automação/eliminação de toil.',
                        applicationContext: 'Use com gestores de Infra, Telecom, SRE e Segurança para negociar metas realistas de projetos sem sacrificar estabilidade nem automação.',
                        presets: [
                            { label: '🔴 Modo Bombeiro (10% · 40h)', values: { CapacidadeTotal: 400, PercIncidentes: 75, PercAutomacao: 15 } },
                            { label: '🟡 Operação em Transição (40% · 160h)', values: { CapacidadeTotal: 400, PercIncidentes: 40, PercAutomacao: 20 } },
                            { label: '🟢 Operação Madura SRE (65% · 260h)', values: { CapacidadeTotal: 400, PercIncidentes: 15, PercAutomacao: 20 } }
                        ],
                        variables: [
                            { id: 'CapacidadeTotal', name: 'Capacidade mensal total do time (horas)', defaultValue: 400, min: 100, max: 1000, step: 50 },
                            { id: 'PercIncidentes', name: 'Tempo consumido por incidentes / chamados (%)', defaultValue: 40, min: 5, max: 85, step: 5 },
                            { id: 'PercAutomacao', name: 'Reserva protegida para automação / toil (%)', defaultValue: 20, min: 0, max: 40, step: 5 }
                        ],
                        chartConfig: { varyingVariableId: 'PercIncidentes', min: 10, max: 80, step: 10 },
                        evalFn: (v) => Math.max(0, v.CapacidadeTotal * (1 - (v.PercIncidentes + v.PercAutomacao) / 100)),
                        liveEquationFn: (v, r) => `${v.CapacidadeTotal}h × (1 − (${v.PercIncidentes}% + ${v.PercAutomacao}%)) = ${r.toFixed(0)}h/mês para projetos`,
                        noteFn: (v, r) => v.PercIncidentes <= 25
                            ? `🚀 Operação saudável (${r.toFixed(0)}h/mês livres para projetos)! Baixo volume de incêndios e automação ativa.`
                            : v.PercIncidentes <= 50
                                ? `⚠️ Atenção (${v.PercIncidentes}% em incidentes): proteja os ${v.PercAutomacao}% de automação para reduzir chamados recorrentes.`
                                : `🚨 Modo Bombeiro (${v.PercIncidentes}% em incêndios)! Só sobram ${r.toFixed(0)}h/mês — pare de prometer novos projetos e ataque causa raiz dos incidentes!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Agilidade em Infra, Telecom, Segurança & ITIL v4 com Classes de Serviço',
                    feynmanExplanation: { child: 'Se os bombeiros passam o dia apagando fogo na mesma fábrica, precisam separar um tempinho para consertar o fio desencapado — senão nunca vão construir nada novo!', teen: 'Times de Infra não funcionam bem com Sprint engessada; o segredo é Kanban com reserva honesta para incidentes + 20% fixos para automatizar e reduzir trabalho braçal.', college: 'A integração ITIL v4 + Kanban aplica alocação explícita de capacidade por classe de serviço e orçamento de engenharia de confiabilidade (eliminação de toil) para estabilizar operações de alta variabilidade.', expert: 'Tornar explícita a divisão de capacidade entre trabalho não-planejado (incidentes), engenharia preventiva (automação) e valor novo (projetos) elimina a ilusão de 100% de capacidade em áreas de Infra e Sec.' },
                    mentalModels: [{ title: 'Os 3 Baldes de Capacidade em Infra / SRE', analogy: 'Sem o balde da Automação, o balde de Incidentes engole tudo.', mapping: [{ source: 'Balde 1', target: 'Incidentes / ITIL (Expedite)', explanation: 'Medido e limitado — nunca escondido.' }, { source: 'Balde 2', target: 'Automação / Toil (≥ 15–20%)', explanation: 'Encolhe o Balde 1 todo mês.' }, { source: 'Balde 3', target: 'Projetos & Evolução', explanation: 'Comprometido de forma realista.' }] }],
                    firstPrinciples: [{ principle: 'Trabalho não-planejado precisa aparecer no quadro', explanation: 'O que não está no Kanban rouba tempo no escuro.', whyItMatters: 'Cria negociação justa de prazos.' }],
                    problemContext: { theProblem: 'Times de Infra e Segurança sofriam burnout por prometerem 100% em projetos enquanto apagavam incêndios o dia todo.', theOldWay: 'Forçar Scrum de 2 semanas ignorando chamados operacionais.', theSolution: 'Kanban + Classes de Serviço ITIL + Alocação explícita de capacidade (Incidentes / Automação / Projetos).', paradigmShift: 'De "prometer 100% e viver atrasado" para "capacidade honesta que reduz incêndios mês a mês".' },
                    mechanics: [{ phase: '1. Configurar Quadro Kanban de Infra/Sec', description: 'Crie 4 raias (Expedite WIP=1, Data Fixa, Projetos Padrão, Automação/Toil 20%); registre TODOS os chamados relevantes no quadro e revise a fatia mensal na Service Delivery Review.', technicalDetails: 'Consulte `Programa_Agilidade_Infra_Telecom_Seguranca.pdf` na aba Downloads.', codeOrConfigExample: 'Política de Raia Expedite: Somente P1 (serviço fora do ar / brecha crítica) · WIP Máximo = 1' }],
                    practicalApplications: [{ scenario: 'Time de Redes e Segurança com 70% do tempo em chamados manuais', inputs: [{ name: 'Antes', value: '70% incidentes · 0% automação' }, { name: 'Depois (6 meses)', value: '25% incidentes · 20% automação · 55% projetos' }], stepByStepExecution: [{ step: '1. Dar Visibilidade', action: 'Colocaram todos os chamados no Kanban provando 70% de dreno.', result: 'Diretoria aprovou 20% fixos para automação' }, { step: '2. Automatizar Top 5', action: 'Automatizaram aprovisionamento de firewall e acessos.', result: 'Chamados caíram de 70% para 25%' }], finalOutput: 'Capacidade para projetos estratégicos saltou de 30% para 55% em 6 meses!', businessImpact: 'Redução drástica de SLA de atendimento e fim das horas extras.' }],
                    pitfalls: [{ misconception: 'Podemos cortar a reserva de automação este mês para entregar um projeto urgente.', reality: 'Cortar automação garante que os mesmos incidentes continuem roubando 50% do time o ano inteiro.', howToAvoid: 'Trate os 15%–20% de automação como investimento obrigatório de sobrevivência.' }],
                    expertNuances: [{ nuance: 'Link Direto com Service Desk (ITIL)', scenario: 'Usuários continuam chamando no WhatsApp/Teams pulando a fila.', expertApproach: 'Regra visual firme: **se não virou card no Kanban, não existe prioridade** — canal único de entrada protege foco e gera dados reais de demanda!' }],
                    activeRecall: [{ question: 'Por que times de Infra, Telecom e Segurança se beneficiam mais de Kanban + Classes de Serviço do que de Scrum rígido?', hint: 'Alta variabilidade e interrupções.', answer: 'Porque convivem com **alta taxa de trabalho não-planejado (incidentes/chamados)**; Kanban com Classes de Serviço e reserva explícita de capacidade absorve urgências sem quebrar o planejamento.' }]
                }
            }
        ]
    };

    // =========================================================================
    // 4. HUB DE WORKSHOPS AUTORAIS & INCEPTION (hub-workshops-view)
    // =========================================================================
    window.ENSINA_TUDO_CATALOG['hub-workshops-view'] = {
        themeColor: '#ea580c',
        icon: '🎓',
        kicker: 'Trilha Estruturada · Playbooks Prontos de Sala, Cadências & Inception',
        subject: 'Hub de Workshops Autorais & Inception',
        overview: 'Como preparar, cronometrar e facilitar os seus 4 grandes workshops corporativos (O Papel do Agilista, Cadências Ágeis, Gestão Visual e Facilitação de Inception) garantindo alto engajamento, zero estouro de tempo e plano de ação concreto no fechamento.',
        corePhilosophy: 'Um workshop inesquecível tem 70% de prática/diálogo e 30% de teoria — e sempre termina com decisões concretas, donos e datas, nunca apenas com "slides bonitos".',
        pillarsTitle: 'Pilares de Workshops de Alto Impacto',
        pillarsBadge: 'Design · Timing · Gestão Visual · Inception',
        pillars: [
            { badge: '🎓 CULTURA & CADÊNCIAS', badgeBg: '#fff7ed', badgeColor: '#c2410c', items: [{ title: 'O Papel do Agilista (v67)', desc: 'Desmistifica o papel estratégico e alinha expectativas com squads e gestores.' }, { title: 'Workshop Cadências (v9)', desc: 'Enxuga reuniões improdutivas e dá propósito claro a cada rito.' }, { title: 'Roteiro de Fala & Timing', desc: 'Transições cronometradas com buffer de 20% para debates.' }] },
            { badge: '🎨 GESTÃO VISUAL NA PRÁTICA', badgeBg: '#eff6ff', badgeColor: '#1d4ed8', items: [{ title: 'Regra dos 10 Segundos', desc: 'Qualquer pessoa entende prioridade, bloqueio e gargalo em 10s.' }, { title: 'Sinalização de Aging & WIP', desc: 'Cores e limites visuais tornam problemas impossíveis de ignorar.' }, { title: 'Políticas Explícitas no Board', desc: 'Critérios de entrada/saída visíveis no topo de cada coluna.' }] },
            { badge: '🚀 FACILITAÇÃO DE INCEPTION', badgeBg: '#ecfdf5', badgeColor: '#047857', items: [{ title: 'Alinhamento Negócio + TI', desc: 'Visão, É/Não É, Personas, Jornadas e MVP Canvas em conjunto.' }, { title: 'Caderno do Facilitador', desc: 'Checklist pré-workshop, materiais e controle de energia do grupo.' }, { title: 'Saída Acionável (Onda 1)', desc: 'Backlog inicial fatiado + riscos ROAM prontos para começar amanhã.' }] }
        ],
        modules: [
            {
                id: 'ws-mod-design-timing',
                title: 'Design de Workshop, Regra 70/30 & Gestão do Tempo em Sala',
                executiveSummary: 'Como desenhar a agenda de qualquer workshop (60 a 240 min) equilibrando teoria curta, prática participativa (70%), buffer de debate e fechamento com próximos passos.',
                didacticExplanation: 'O erro mais comum de quem facilita workshops é lotar 90 minutos com 85 slides de palestra: o grupo desliga nos primeiros 15 minutos e estoura o horário antes da dinâmica! A regra **30% Conteúdo / 50% Prática / 20% Buffer & Fechamento** garante energia alta e conclusão no prazo.',
                coreUseCases: ['Planejar a agenda dos workshops O Papel do Agilista, Cadências e Gestão Visual.', 'Recuperar o timing ao vivo quando um debate importante se estende.', 'Garantir participação ativa em workshops remotos ou híbridos.'],
                implementationBottlenecks: ['Cortar o tempo de fechamento e próximos passos porque a palestra atrasou.'],
                successMetrics: ['≥ 50% do tempo total em interação/prática do grupo.', '100% dos workshops encerrados no horário com próximos passos registrados.'],
                tradeOffs: [{ factor: 'Menos Slides + Mais Prática vs. Cobrir 100% da Teoria', advantage: 'Retenção 3x maior e engajamento real do grupo.', disadvantage: 'Exige coragem para cortar slides "bonitos mas não essenciais".' }],
                failureCases: [{ scenario: 'Facilitador falou 75 min seguidos num workshop de 90 min; sobraram 15 min corridos para a dinâmica principal.', failureReason: 'Proporção invertida (83% palestra) e zero buffer de tempo.', prevention: 'Planejar no máx. 25%–30% de exposição teórica e travar 10 min sagrados de fechamento no cronômetro.' }],
                readinessChecklist: [{ check: 'Minha agenda tem no mínimo 50% de prática/interação e 15%–20% de buffer?', rationale: 'Garante fluidez mesmo com discussões ricas.' }],
                antipatterns: ['Ler texto longo no slide de costas para o público.'],
                expertInsights: ['Regra de ouro de engajamento remoto: **nunca fale mais de 7 minutos seguidos sem uma micro-interação** (pergunta no chat, enquete, post-it ou votação)!'],
                metricFormulas: [
                    {
                        name: 'Índice de Engajamento Prático do Workshop (Prática ÷ Total)',
                        formulaExpression: '(MinutosPraticaInteracao ÷ DuracaoTotalMin) × 100%',
                        unit: '% tempo prático',
                        explanation: 'Mede qual percentual da agenda do workshop está dedicado a dinâmicas, prática e diálogo ativo (vs. palestra unilateral). Faixa ideal para retenção e engajamento: 50% a 75%.',
                        applicationContext: 'Use ao montar ou revisar o cronograma de qualquer workshop (Papel do Agilista, Cadências, Gestão Visual ou Inception).',
                        presets: [
                            { label: '🔴 Palestra Monótona (17%)', values: { MinutosPraticaInteracao: 20, DuracaoTotalMin: 120 } },
                            { label: '🟡 Equilíbrio Básico (42%)', values: { MinutosPraticaInteracao: 50, DuracaoTotalMin: 120 } },
                            { label: '🟢 Workshop Envolvente (67%)', values: { MinutosPraticaInteracao: 80, DuracaoTotalMin: 120 } }
                        ],
                        variables: [
                            { id: 'MinutosPraticaInteracao', name: 'Tempo em dinâmicas, prática e debate ativo (min)', defaultValue: 75, min: 10, max: 180, step: 5 },
                            { id: 'DuracaoTotalMin', name: 'Duração total do workshop (min)', defaultValue: 120, min: 45, max: 240, step: 15 }
                        ],
                        chartConfig: { varyingVariableId: 'MinutosPraticaInteracao', min: 15, max: 105, step: 15 },
                        evalFn: (v) => v.DuracaoTotalMin > 0 ? Math.min(100, (v.MinutosPraticaInteracao / v.DuracaoTotalMin) * 100) : 0,
                        liveEquationFn: (v, r) => `(${v.MinutosPraticaInteracao} min ÷ ${v.DuracaoTotalMin} min) × 100% = ${r.toFixed(1)}% prático`,
                        noteFn: (v, r) => r >= 55
                            ? `🚀 Workshop altamente engajador (${r.toFixed(1)}% prático)! Máxima retenção e cocriação real.`
                            : r >= 40
                                ? `⚠️ Equilíbrio intermediário (${r.toFixed(1)}%): corte 20% dos slides teóricos e transforme em exercício em duplas/trios.`
                                : `🚨 Alerta de Palestra (${r.toFixed(1)}% prático)! Alto risco de dispersão — redesenhe o roteiro colocando o grupo para construir!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Design de Workshop, Regra 70/30 & Gestão do Tempo em Sala',
                    feynmanExplanation: { child: 'A gente aprende muito mais brincando e montando junto do que ficando sentado ouvindo alguém falar sem parar!', teen: 'Workshop bom tem no máximo 30% de slides e pelo menos 55% de mão na massa — e sempre fecha no horário com próximos passos.', college: 'O design instrucional andragógico (Training from the Back of the Room) maximiza retenção combinando blocos expositivos curtos, prática experiencial majoritária e fechamento acionável.', expert: 'Controlar o rácio prática/exposição (≥ 55%) e proteger buffers de facilitação transforma workshops corporativos em catalisadores reais de mudança comportamental.' },
                    mentalModels: [{ title: 'Os 4 Cs do Workshop Inesquecível (Sharon Bowman)', analogy: 'Conectar → Conceituar → Praticar → Concluir.', mapping: [{ source: 'C1 Conexão (10%)', target: 'Quebra-Gelo + Contexto', explanation: 'Ativa voz e energia de todos.' }, { source: 'C2 Conceito (25%)', target: 'Teoria Curta (Slides)', explanation: 'Pílulas claras de 7–10 min.' }, { source: 'C3 Prática + C4 Conclusão (65%)', target: 'Dinâmica + Plano de Ação', explanation: 'Onde o aprendizado realmente fixa.' }] }],
                    firstPrinciples: [{ principle: 'Quem fala mais, aprende mais', explanation: 'Coloque os participantes para explicar e construir.', whyItMatters: 'Multiplica retenção.' }],
                    problemContext: { theProblem: 'Workshops corporativos viravam palestras longas sem engajamento e sem mudança prática no dia seguinte.', theOldWay: 'Deck de 80 slides lido do começo ao fim.', theSolution: 'Estrutura 4 Cs com ≥ 55% prática, micro-interações a cada 7 min e fechamento com donos/datas.', paradigmShift: 'De "apresentador de slides" para "arquiteto de experiências práticas".' },
                    mechanics: [{ phase: '1. Template de Cronograma de 120 Minutos', description: '0–10m: Quebra-Gelo & Objetivo · 10–30m: Conceito Central · 30–75m: Prática em Subgrupos (Miro) · 75–95m: Plenária & Síntese · 95–110m: Acordos & Próximos Passos · 110–120m: Buffer & Checkout.', technicalDetails: 'Use os decks PDF baixados em `downloads/workshops/` como base visual imediata.', codeOrConfigExample: 'Agenda 120m: 20m Teoria (17%) + 80m Prática/Debate (67%) + 20m Abertura/Fechamento/Buffer (16%)' }],
                    practicalApplications: [{ scenario: 'Aplicação do Workshop "O Papel do Agilista" para 25 líderes e membros de squad', inputs: [{ name: 'Duração', value: '120 minutos' }, { name: 'Prática', value: '75 min (62,5%)' }], stepByStepExecution: [{ step: '1. Alinhar Mitos', action: 'Dinâmica inicial "O que o agilista É vs. NÃO É" em trios.', result: 'Quebrou estereótipos em 15 min' }, { step: '2. Contrato Prático', action: 'Fecharam 5 combinados reais entre PO, SM e Gestores.', result: 'Saída acionável imediata' }], finalOutput: 'NPS 96 do workshop e alinhamento imediato de papéis em 4 squads!', businessImpact: 'Fim da visão de agilista como "secretário de ata".' }],
                    pitfalls: [{ misconception: 'Se eu cortar slides, vão achar que o workshop tem pouco conteúdo.', reality: 'Qualidade de workshop se mede pela clareza e ação gerada, nunca pela quantidade de slides.', howToAvoid: 'Entregue o guia completo como material extra em PDF e mantenha os slides leves.' }],
                    expertNuances: [{ nuance: 'Estacionamento (Parking Lot) Elegante', scenario: 'Um participante abre um debate paralelo importante mas fora do objetivo de hoje.', expertApproach: 'Anote ao vivo no quadro **Parking Lot** dizendo: *"Excelente ponto! Vou registrar aqui para garantir que tratemos depois sem perder o objetivo de hoje."*' }],
                    activeRecall: [{ question: 'Qual é o percentual mínimo recomendado de tempo prático/interativo em um workshop de alto impacto?', hint: 'Mais da metade do tempo.', answer: 'Pelo menos **55% a 70%** do tempo total em dinâmicas, prática e diálogo ativo (com no máximo 25%–30% de exposição teórica).' }]
                }
            },
            {
                id: 'ws-mod-gestao-visual-cadencias',
                title: 'Workshop Cadências & Gestão Visual (Regra dos 10 Segundos)',
                executiveSummary: 'Como auditar e enxugar a agenda de reuniões da squad (Workshop Cadências) e desenhar quadros de Gestão Visual que comunicam saúde do fluxo em 10 segundos.',
                didacticExplanation: 'Muitas squads gastam 30% da semana em reuniões sem saída clara porque ninguém nunca fez uma **faxina de cadências**! Ao mesmo tempo, um quadro de **Gestão Visual** bem desenhado substitui metade das reuniões de status automaticamente.',
                coreUseCases: ['Enxugar reuniões redundantes da squad liberando horas de foco profundo.', 'Redesenhar boards no Jira, Azure DevOps/TFS ou Miro aplicando boas práticas visuais.', 'Padronizar entradas e saídas obrigatórias de cada cadência.'],
                implementationBottlenecks: ['Adicionar novas cerimônias ágeis em cima das reuniões antigas sem cancelar nenhuma.'],
                successMetrics: ['Tempo em reuniões da squad mantido abaixo de 15%–20% da semana.', 'Board respondendo prioridade, gargalo e bloqueios em < 10 segundos.'],
                tradeOffs: [{ factor: 'Gestão Visual Assíncrona vs. Reuniões de Status', advantage: 'Libera horas de foco dos devs e dá transparência 24/7 para liderança.', disadvantage: 'Exige disciplina diária de manter o board atualizado (higiene visual).' }],
                failureCases: [{ scenario: 'Squad tinha Daily (40 min) + Status PMO (1h) + Alinhamento Gerente (1h) falando das mesmas tarefas.', failureReason: 'Board desatualizado + falta de mapa de cadências.', prevention: 'Conduzir Workshop de Cadências cortando redundâncias e direcionar lideranças para o board visual vivo.' }],
                readinessChecklist: [{ check: 'Cada reunião recorrente da squad tem propósito único, timebox rígido e saída concreta?', rationale: 'Reunião sem decisão vira desperdício de tempo.' }],
                antipatterns: ['Fazer reunião só para ler o que já está escrito no board.'],
                expertInsights: ['Teste da Gestão Visual: chame alguém de fora da squad para olhar o quadro por **10 segundos** — se ela não souber dizer qual card está travado ou atrasado, o design visual precisa melhorar!'],
                metricFormulas: [
                    {
                        name: 'Horas de Foco Recuperadas por Semana (Faxina de Cadências)',
                        formulaExpression: 'PessoasNoTime × HorasReuniaoEliminadas',
                        unit: 'horas-pessoa/sem',
                        explanation: 'Calcula o ganho real de capacidade coletiva de foco profundo recuperada toda semana quando o Workshop de Cadências elimina reuniões redundantes ou reduz Dailies/status inchados.',
                        applicationContext: 'Use no fechamento do Workshop de Cadências para quantificar imediatamente o tempo produtivo devolvido à equipe.',
                        presets: [
                            { label: '🟡 Ajuste Leve (12h/sem)', values: { PessoasNoTime: 6, HorasReuniaoEliminadas: 2 } },
                            { label: '🟢 Faxina Sólida (28h/sem)', values: { PessoasNoTime: 7, HorasReuniaoEliminadas: 4 } },
                            { label: '🚀 Virada Completa (48h/sem)', values: { PessoasNoTime: 8, HorasReuniaoEliminadas: 6 } }
                        ],
                        variables: [
                            { id: 'PessoasNoTime', name: 'Pessoas na squad beneficiadas', defaultValue: 7, min: 3, max: 15, step: 1 },
                            { id: 'HorasReuniaoEliminadas', name: 'Horas de reuniões inúteis cortadas por pessoa/semana', defaultValue: 4, min: 0.5, max: 10, step: 0.5 }
                        ],
                        chartConfig: { varyingVariableId: 'HorasReuniaoEliminadas', min: 1, max: 8, step: 1 },
                        evalFn: (v) => v.PessoasNoTime * v.HorasReuniaoEliminadas,
                        liveEquationFn: (v, r) => `${v.PessoasNoTime} pessoas × ${v.HorasReuniaoEliminadas}h/sem = ${r.toFixed(1)} horas-pessoa/sem recuperadas`,
                        noteFn: (v, r) => r >= 25
                            ? `🚀 Ganho massivo (${r.toFixed(1)}h/sem = ~${Math.round(r * 4)}h/mês)! Equivale a ganhar quase um profissional extra focado no produto.`
                            : r >= 12
                                ? `✅ Bom ganho (${r.toFixed(1)}h/sem): combine com blocos protegidos de foco (No-Meeting Afternoons).`
                                : `⚠️ Ganho inicial discreto (${r.toFixed(1)}h/sem): audite reuniões recorrentes com > 5 pessoas para cortar mais desperdício.`
                    }
                ],
                mastery: {
                    moduleTitle: 'Workshop Cadências & Gestão Visual (Regra dos 10 Segundos)',
                    feynmanExplanation: { child: 'Se os brinquedos estão organizados em caixas com etiquetas coloridas, você não precisa ficar perguntando para a mãe onde está cada peça!', teen: 'Um board claro elimina reuniões de status chatas e devolve horas inteiras da semana para o time realmente construir.', college: 'A Gestão Visual reduz custos de coordenação ao externalizar estado, WIP e bloqueios em radiadores de informação, permitindo enxugar cadências exclusivamente para tomada de decisão.', expert: 'Auditar o portfólio de reuniões junto à reengenharia do quadro visual recupera dezenas de horas-pessoa semanais de trabalho profundo (maker time) sem perder alinhamento.' },
                    mentalModels: [{ title: 'Radiador de Informação vs. Reunião de Status', analogy: 'Painel de aeroporto mostra voos atrasados em segundos — ninguém faz reunião para ler horários.', mapping: [{ source: 'Painel de Voos', target: 'Board de Gestão Visual', explanation: 'Status instantâneo 24/7.' }, { source: 'Alerta Vermelho', target: 'Tag Bloqueio + Aging', explanation: 'Chama ação imediata.' }, { source: 'Torre de Controle', target: 'Cadências Curtas de Decisão', explanation: 'Só para resolver exceções e rumo.' }] }],
                    firstPrinciples: [{ principle: 'Reunião é o meio mais caro de comunicação', explanation: '1h com 8 pessoas custa 1 dia inteiro de trabalho.', whyItMatters: 'Exige retorno claro de decisão.' }],
                    problemContext: { theProblem: 'Times reclamavam de viver em reuniões o dia inteiro e não ter tempo para entregar.', theOldWay: 'Acumular novas cerimônias sem revisar reuniões antigas.', theSolution: 'Workshop de Cadências + Gestão Visual pela Regra dos 10 Segundos.', paradigmShift: 'De "reunião para descobrir status" para "board vivo + cadências curtas para decidir".' },
                    mechanics: [{ phase: '1. Matriz de Faxina de Cadências (30 min)', description: 'Liste todas as reuniões da semana em 4 colunas: Manter como está · Encurtar / Reduzir participantes · Trocar por Assíncrono/Board · Cancelar.', technicalDetails: 'Use os PDFs `Workshop_Agilista_Cadencias.pdf` e `Workshop_Gestao_Visual.pdf` na aba Downloads.', codeOrConfigExample: 'Canceladas: Status PMO (1h) + Sync redundante (1h) | Encurtada: Daily 35m → 15m | Ganho: +3,5h/pessoa/sem' }],
                    practicalApplications: [{ scenario: 'Squad de 7 pessoas sufocada por 14 horas semanais de reuniões', inputs: [{ name: 'Antes', value: '14h/sem em reuniões' }, { name: 'Depois', value: '9,5h/sem (+31,5h-pessoa/sem de foco!)' }], stepByStepExecution: [{ step: '1. Mapear Agenda', action: 'Plotaram todas as reuniões no Miro com custo em horas-pessoa.', result: 'Choque positivo imediato' }, { step: '2. Aplicar Gestão Visual', action: 'Criaram visão executiva direto no board substituindo 2 reuniões de status.', result: '31,5 horas/semana devolvidas ao time' }], finalOutput: 'Mais de 120 horas/mês de foco profundo recuperadas para a squad sem contratar ninguém!', businessImpact: 'Aumento direto de throughput e satisfação da equipe.' }],
                    pitfalls: [{ misconception: 'Cancelar reuniões de status deixa a gestão no escuro.', reality: 'Um board limpo + One-Page Report dá MAIS transparência em tempo real do que uma reunião semanal!', howToAvoid: 'Combine o corte da reunião com o link direto do board atualizado.' }],
                    expertNuances: [{ nuance: 'Horário Sagrado de Foco (Maker Schedule)', scenario: 'Reuniões picadas às 10h, 14h e 16h quebram o dia inteiro em pedaços improdutivos.', expertApproach: 'Agrupe cadências no período da manhã e proteja blocos contínuos de 3 horas livres à tarde — dobra a produtividade de engenharia!' }],
                    activeRecall: [{ question: 'O que é a "Regra dos 10 Segundos" na Gestão Visual?', hint: 'Clareza instantânea.', answer: 'Qualquer pessoa (mesmo de fora da squad) deve conseguir olhar o quadro por **10 segundos** e identificar imediatamente a **prioridade, bloqueios, aging e onde está o gargalo**.' }]
                }
            },
            {
                id: 'ws-mod-inception-mvp',
                title: 'Facilitação de Inception & Fatiamento Cirúrgico do MVP',
                executiveSummary: 'Como conduzir uma Inception completa (Caderno do Facilitador) saindo com alinhamento total entre negócio e TI e um MVP realmente enxuto e validável em semanas.',
                didacticExplanation: 'Sem Inception, negócio e TI entram num projeto achando que combinaram a mesma coisa — e descobrem 3 meses depois que estavam construindo produtos diferentes! Uma boa Inception alinha tudo em 3–5 dias e corta **50%–70% do escopo desnecessário** no MVP Canvas.',
                coreUseCases: ['Abrir novos produtos ou grandes iniciativas (como ONS Inception / Lean Inception).', 'Quebrar um escopo gigante de 12 meses em um MVP validável em 4–6 semanas.', 'Neutralizar conflitos entre áreas de negócio, UX e engenharia logo no início.'],
                implementationBottlenecks: ['Colocar 90% das funcionalidades no "MVP" por medo de dizer não (MVP Frankenstein).'],
                successMetrics: ['MVP enxuto representando ≤ 35%–40% das funcionalidades totais mapeadas.', 'Alinhamento unânime de visão, escopo e riscos ROAM ao final da semana.'],
                tradeOffs: [{ factor: 'Investir 1 Semana de Inception vs. Começar a Codar no Dia 1', advantage: 'Evita meses construindo a coisa errada e alinha todo o time numa única visão.', disadvantage: 'Exige agenda dedicada dos decisores-chave por alguns dias.' }],
                failureCases: [{ scenario: 'Inception durou 5 dias, mas no Sequenciador o sponsor marcou 28 de 30 funcionalidades como "obrigatórias no MVP".', failureReason: 'Falta de critério de corte (Onda 1 vs. Incremento 2/3) e ausência do patrocinador com poder de decisão.', prevention: 'Aplicar o Semáforo (Esforço × Valor × Confiança) e exigir que a Onda 1 (MVP) contenha apenas o mínimo para validar a hipótese principal!' }],
                readinessChecklist: [{ check: 'Todos os decisores-chave (Negócio, UX e Tech) estão confirmados na agenda antes de começar?', rationale: 'Inception sem quem decide vira debate sem validade.' }],
                antipatterns: ['Pular o "É / Não É / Faz / Não Faz" (é onde moram 80% das brigas futuras de escopo!).'],
                expertInsights: ['No Sequenciador da Inception, a pergunta que desarma o "tudo é obrigatório" é: **"Se tivéssemos que lançar para os 10 primeiros usuários em 4 semanas para provar valor, qual funcionalidade você cortaria primeiro?"**'],
                metricFormulas: [
                    {
                        name: 'Índice de Enxugamento do MVP na Inception',
                        formulaExpression: '((TotalFeaturesMapeadas − FeaturesNoMVP) ÷ TotalFeaturesMapeadas) × 100%',
                        unit: '% escopo cortado p/ MVP',
                        explanation: 'Mede quanto do escopo bruto mapeado no brainstorming da Inception foi disciplinadamente postergado para ondas futuras, garantindo um MVP (Onda 1) enxuto e rápido de validar.',
                        applicationContext: 'Use na etapa do Sequenciador / Canvas MVP da Inception para checar se o grupo realmente priorizou ou criou um "MVP Frankenstein".',
                        presets: [
                            { label: '🔴 MVP Frankenstein (10% corte)', values: { TotalFeaturesMapeadas: 30, FeaturesNoMVP: 27 } },
                            { label: '🟡 Corte Moderado (40% corte)', values: { TotalFeaturesMapeadas: 30, FeaturesNoMVP: 18 } },
                            { label: '🟢 MVP Cirúrgico (70% corte)', values: { TotalFeaturesMapeadas: 30, FeaturesNoMVP: 9 } }
                        ],
                        variables: [
                            { id: 'TotalFeaturesMapeadas', name: 'Total de funcionalidades mapeadas no brainstorming', defaultValue: 30, min: 10, max: 60, step: 2 },
                            { id: 'FeaturesNoMVP', name: 'Funcionalidades selecionadas para a Onda 1 (MVP)', defaultValue: 10, min: 3, max: 50, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'FeaturesNoMVP', min: 5, max: 30, step: 5 },
                        evalFn: (v) => v.TotalFeaturesMapeadas > 0 ? Math.max(0, Math.min(100, ((v.TotalFeaturesMapeadas - v.FeaturesNoMVP) / v.TotalFeaturesMapeadas) * 100)) : 0,
                        liveEquationFn: (v, r) => `((${v.TotalFeaturesMapeadas} − ${v.FeaturesNoMVP}) ÷ ${v.TotalFeaturesMapeadas}) × 100% = ${r.toFixed(1)}% postergado (MVP com ${v.FeaturesNoMVP} features)`,
                        noteFn: (v, r) => r >= 60
                            ? `🚀 MVP Cirúrgico (${v.FeaturesNoMVP} de ${v.TotalFeaturesMapeadas} features · ${r.toFixed(1)}% enxugado)! Rápido de construir e validar.`
                            : r >= 35
                                ? `⚠️ MVP ainda grande (${v.FeaturesNoMVP} features): desafie o grupo a mover mais 3–4 itens para a Onda 2.`
                                : `🚨 Alerta de MVP Frankenstein (só ${r.toFixed(1)}% cortado)! Tudo virou prioridade nº 1 — aplique a regra do Sequenciador para fatiar o MVP!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Facilitação de Inception & Fatiamento Cirúrgico do MVP',
                    feynmanExplanation: { child: 'Em vez de construir um parque de diversões inteiro antes de abrir o portão, você monta primeiro o escorregador mais legal, vê se as crianças adoram e depois constrói o resto!', teen: 'A Inception junta negócio, design e devs por alguns dias pra alinhar a visão e cortar 60%–70% das ideias pro MVP sair rápido e provar valor.', college: 'A facilitação de Inception (Lean / ONS Inception) conduz o grupo por divergência e convergência estruturadas (Visão, Personas, Jornadas, Revisão Técnica/Negócio, Sequenciador e Canvas MVP) para alinhar o primeiro incremento mínimo viável.', expert: 'O sucesso de uma Inception é medido pelo alinhamento compartilhado e pela disciplina de corte no Sequenciador: um MVP que corta ≥ 60% do escopo inicial reduz drasticamente risco de mercado e time-to-learn.' },
                    mentalModels: [{ title: 'O Diamante Duplo da Inception', analogy: 'Abrir para explorar ideias juntos, fechar para escolher o MVP mínimo.', mapping: [{ source: 'Abertura', target: 'Visão + É/Não É + Personas', explanation: 'Alinha fronteiras e empatia.' }, { source: 'Divergência', target: 'Jornadas + Brainstorming', explanation: 'Mapeia todas as possibilidades.' }, { source: 'Convergência', target: 'Sequenciador + Canvas MVP', explanation: 'Corta 60%+ e define a Onda 1.' }] }],
                    firstPrinciples: [{ principle: 'Alinhamento antes de velocidade', explanation: 'Correr rápido em direções opostas desperdiça meses.', whyItMatters: 'Alinha todos na mesma página na Semana 1.' }],
                    problemContext: { theProblem: 'Projetos começavam com expectativas conflitantes e MVPs gigantes que levavam 9 meses para ir ao ar.', theOldWay: 'Reuniões isoladas de levantamento de requisitos sem visão compartilhada.', theSolution: 'Facilitar Inception estruturada com Caderno do Facilitador, Sequenciador e corte cirúrgico do MVP.', paradigmShift: 'De "levantamento solitário de escopo gigante" para "alinhamento coletivo de MVP enxuto".' },
                    mechanics: [{ phase: '1. Sequência Clássica de Facilitar uma Inception', description: 'Dia 1: Visão + É/Não É/Faz/Não Faz + Objetivos · Dia 2: Personas + Jornadas · Dia 3: Brainstorming + Revisão Técnica/UX/Negócio (Semáforo) · Dia 4: Sequenciador + Canvas MVP + ROAM + Showcase Executivo.', technicalDetails: 'Baixe `Caderno_do_Facilitador_Inception.pdf` e `Deck_Facilitar_Inception.pdf` na aba Downloads.', codeOrConfigExample: 'Regra do Sequenciador: Cada onda tem no máx. 3 cartões; nunca mais de 1 cartão vermelho (alta incerteza) por onda!' }],
                    practicalApplications: [{ scenario: 'Inception de App de Campo (Monitoramento Operacional)', inputs: [{ name: 'Mapeadas', value: '32 funcionalidades' }, { name: 'MVP Onda 1', value: '9 funcionalidades (72% enxugado)' }], stepByStepExecution: [{ step: '1. Alinhar É / Não É', action: 'Cortaram 2 módulos administrativos logo no Dia 1.', result: 'Foco absoluto no operador de campo' }, { step: '2. Sequenciar Ondas', action: 'Separaram 9 itens essenciais no MVP (6 semanas) e 23 nas Ondas 2 e 3.', result: 'Aprovação unânime no Showcase' }], finalOutput: 'MVP lançado em campo em 6 semanas validando 100% da hipótese operacional!', businessImpact: 'Economia de 5 meses de desenvolvimento e altíssima adoção pelos usuários reais.' }],
                    pitfalls: [{ misconception: 'MVP significa entregar um produto malfeito e cheio de bugs.', reality: 'MVP significa **menor escopo com alta qualidade** que já entrega valor real e valida aprendizado!', howToAvoid: 'Corte quantidade de funcionalidades, nunca qualidade nem usabilidade básica.' }],
                    expertNuances: [{ nuance: 'Showcase Executivo de 30 Minutos no Final', scenario: 'Diretores não puderam participar dos 4 dias inteiros.', expertApproach: 'Traga os executivos nos **últimos 30 minutos** para que o próprio time apresente o **Canvas MVP + ROAM** — gera aprovação instantânea e comprometimento real!' }],
                    activeRecall: [{ question: 'Por que a dinâmica "É / Não É / Faz / Não Faz" é uma das mais valiosas da Inception?', hint: 'Fronteiras de escopo.', answer: 'Porque torna explícito o que está **fora de escopo** logo no Dia 1, eliminando 80% das suposições ocultas e brigas futuras entre negócio e TI.' }]
                }
            }
        ]
    };
})();
