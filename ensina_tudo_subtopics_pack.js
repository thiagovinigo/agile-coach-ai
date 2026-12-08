// Pacote Artesanal de Sub-Imersões (9 Lentes Dedicadas por Assunto) — Ensina-Tudo Studio
// Garante que módulos com múltiplos temas (ex.: Planning Poker + T-Shirt + Magic; IA + WSJF; Scrum vs. Kanban vs. Scrumban)
// ofereçam imersão profunda individual nas 9 lentes para CADA assunto, além da Visão Integrada.
(function () {
    window.ENSINA_TUDO_SUBTOPICS = window.ENSINA_TUDO_SUBTOPICS || {};

    function mkSub(id, label, icon, summary, m) {
        return {
            id,
            label,
            icon: icon || '🎯',
            summary,
            mastery: Object.assign({ moduleTitle: label }, m)
        };
    }

    // 1. ESTIMATIVAS — MOD 1: Planning Poker, T-Shirt Sizing & Magic Estimation
    window.ENSINA_TUDO_SUBTOPICS['est-mod-relativa'] = [
        mkSub('sub-planning-poker', 'Planning Poker (Fibonacci)', '🃏', 'Votação simultânea com cartas Fibonacci para revelar riscos e eliminar viés de ancoragem item a item.', {
            feynmanExplanation: {
                child: 'Cada amigo escolhe em segredo uma carta dizendo se a tarefa é pequenininha ou gigante e todo mundo vira junto na mesa — se um escolheu 2 e outro 13, eles contam o segredo do porquê!',
                teen: 'Planning Poker não é sobre adivinhar horas; é um jogo rápido onde todo mundo vota junto pra ninguém copiar o chefe e onde a diferença de votos revela pegadinhas técnicas.',
                college: 'Técnica de estimativa relativa baseada em consenso (Wideband Delphi ágil) com escala de Fibonacci modificada e revelação simultânea para neutralizar viés de ancoragem e pressão social.',
                expert: 'O Planning Poker maximiza descoberta de risco técnico e alinhamento de escopo em backlogs curtos (≤ 15 itens); a escala não-linear (Lei de Weber) funciona como gatilho automático de fatiamento para itens ≥ 13.'
            },
            mentalModels: [{
                title: 'Mesa de Pôquer como Detector de Riscos Ocultos',
                analogy: 'Mostrar as cartas ao mesmo tempo impede que o jogador mais falante domine a mesa.',
                mapping: [
                    { source: 'Carta virada para baixo', target: 'Voto Secreto', explanation: 'Bloqueia o viés de ancoragem de líderes ou sêniores.' },
                    { source: 'Cartas extremas (2 vs. 13)', target: 'Risco ou Premissa Oculta', explanation: 'Alguém viu uma complexidade que o resto ignorou.' },
                    { source: 'Carta "?" ou "☕"', target: 'Falta de Clareza / Pausa', explanation: 'Sinaliza que o card não está pronto ou o time cansou.' }
                ]
            }],
            firstPrinciples: [
                { principle: 'Revelação simultânea protege vozes diversas', explanation: 'Juniores e QAs enxergam testes e bordas que sêniores às vezes pulam.', whyItMatters: 'Evita pontos cegos.' },
                { principle: 'Nunca faça média das cartas', explanation: 'Média entre 2 e 8 (= 5) joga fora a conversa que justificava o 8.', whyItMatters: 'A conversa é 90% do valor.' }
            ],
            problemContext: {
                theProblem: 'O Tech Lead falava "isso dá 4 horas" e ninguém tinha coragem de discordar — estourando prazos toda Sprint.',
                theOldWay: 'Estimativa unilateral em horas liderada pela voz mais alta na sala.',
                theSolution: 'Voto simultâneo com cartas Fibonacci + 60 segundos de debate entre extremos + 1 revotação.',
                paradigmShift: 'De "obediência ao chute do chefe" para "inteligência coletiva revelando riscos".'
            },
            mechanics: [{
                phase: '1. Ritual Cronometrado de 4 Passos (≤ 5 min/história)',
                description: '1) PO lê a história e critérios BDD; 2) 1 min de dúvidas; 3) Todos votam em segredo e revelam juntos; 4) Apenas o menor e o maior voto explicam em 60s → 1 revotação rápida.',
                technicalDetails: 'Tenha sempre 1 história-âncora de referência (ex.: "nosso clássico 3 pontos") visível na tela.',
                codeOrConfigExample: 'Escala recomendada: 1 · 2 · 3 · 5 · 8 · 13 (≥13 → Fatiar!) · ? (sem clareza)'
            }],
            practicalApplications: [{
                scenario: 'Refinamento semanal de 10 histórias novas para a próxima Sprint',
                inputs: [{ name: 'História', value: 'Exportar relatório fiscal em CSV' }, { name: 'Votos', value: 'Dev Front: 2 · Dev Back: 13 · QA: 5' }],
                stepByStepExecution: [
                    { step: '1. Ouvir Extremos', action: 'Dev Back explicou que a tabela tem 8 milhões de linhas e trava sem fila assíncrona.', result: 'Risco de queda em prod evitado!' },
                    { step: '2. Fatiar na Hora', action: 'PO quebrou em: (A) Export síncrono até 1.000 linhas (3 pts) + (B) Job assíncrono (5 pts).', result: 'Entrega segura já nesta Sprint' }
                ],
                finalOutput: 'Um debate de 2 minutos evitou um incidente de performance e destravou o fatiamento perfeito!',
                businessImpact: 'Redução de 60% em surpresas no meio da Sprint.'
            }],
            pitfalls: [{ misconception: 'Temos que usar Planning Poker para estimar 60 histórias de um roadmap anual.', reality: 'Acima de 15–20 itens o Planning Poker gera fadiga severa — troque para T-Shirt ou Magic Estimation!', howToAvoid: 'Use Planning Poker apenas para o horizonte de 1–2 Sprints.' }],
            expertNuances: [{ nuance: 'Timebox de 2 Rodadas Máximo', scenario: 'Time trava 15 minutos debatendo se a história é 5 ou 8.', expertApproach: 'Após 2 rodadas sem consenso, **adote o maior número (conservador) ou crie um Spike de 2h** e siga em frente — discutir 5 vs. 8 custa mais caro que a diferença!' }],
            activeRecall: [
                { question: 'Por que fazer a média aritmética entre um voto 2 e um voto 8 destrói o Planning Poker?', hint: 'O que se perde sem conversar?', answer: 'Porque o objetivo do Planning Poker não é a média matemática — é **descobrir o risco ou atalho** que fez uma pessoa votar 2 e outra votar 8.' },
                { question: 'O que fazer quando uma história recebe votação 13 ou 21 no Planning Poker?', hint: 'Lei de Weber.', answer: '**Fatiar a história** em pedaços menores e mais claros antes de levá-la para a Sprint.' }
            ]
        }),

        mkSub('sub-tshirt-sizing', 'T-Shirt Sizing (XS · S · M · L · XL)', '👕', 'Classificação ultrarrápida de épicos e iniciativas em tamanhos de camiseta para roadmaps e discovery.', {
            feynmanExplanation: {
                child: 'É igual escolher roupa: você não mede com régua cada centímetro — só bate o olho e sabe se a camiseta é P, M ou G!',
                teen: 'T-Shirt Sizing troca números por P, M, G e GG pra ninguém tentar converter em horas exatas quando a ideia ainda está bem no começo.',
                college: 'Técnica de estimativa macro por categorias ordinais (XS, S, M, L, XL) projetada para horizontes de alta incerteza (épicos, iniciativas trimestrais e portfolio planning).',
                expert: 'T-Shirt Sizing protege o time contra a ilusão de precisão precoce: elimina debates numéricos estéreis em níveis estratégicos enquanto habilita trade-offs rápidos de capacidade em QBR/PI Planning.'
            },
            mentalModels: [{
                title: 'Baldes de Tamanho sem Régua Milimetrada',
                analogy: 'Separar malas em Pequena, Média e Grande para ver o que cabe no porta-malas.',
                mapping: [
                    { source: 'XS / S (Pequena)', target: 'Dias a 1 Sprint', explanation: 'Baixa incerteza, pronta para fatiar rápido.' },
                    { source: 'M (Média)', target: '2 a 3 Sprints', explanation: 'Precisa de refinamento antes de puxar.' },
                    { source: 'L / XL (Grande/Épico)', target: '1+ Trimestre', explanation: 'Obrigatório quebrar em fatias menores (MVP).' }
                ]
            }],
            firstPrinciples: [
                { principle: 'Precisão deve casar com o nível de incerteza', explanation: 'No nível de Épico, números exatos são mentira disfarçada de ciência.', whyItMatters: 'Evita falsas promessas à diretoria.' },
                { principle: 'Zero números = zero conversão tóxica em horas', explanation: 'Ninguém tenta dividir "M" por 8 horas.', whyItMatters: 'Mantém foco em ordem de grandeza.' }
            ],
            problemContext: {
                theProblem: 'Stakeholders pediam estimativa de 25 iniciativas estratégicas em 1 hora e queriam números exatos para fechar o orçamento do ano.',
                theOldWay: 'Chutar Story Points ou dias exatos para ideias de 1 parágrafo.',
                theSolution: 'Classificar rapidamente em XS, S, M, L, XL ancorando 1 exemplo real já entregue em cada tamanho.',
                paradigmShift: 'De "chute numérico enganoso" para "ordem de grandeza honesta em minutos".'
            },
            mechanics: [{
                phase: '1. Calibração de Camisetas em 3 Passos (20 min)',
                description: '1) Escolha 1 entrega passada real como exemplo de S, M e L; 2) Leia cada épico novo em 60s e classifique em S/M/L/XL; 3) Todo item XL precisa ser quebrado antes de entrar em execução.',
                technicalDetails: 'Combine T-Shirt (Esforço) × Valor (Alto/Médio/Baixo) para montar a Matriz Impacto × Esforço na hora!',
                codeOrConfigExample: 'Âncoras do Time:\nS = Novo campo + API simples | M = Nova tela + integração 1 parceiro | L = Novo módulo completo | XL = Quebrar em 2+ ondas!'
            }],
            practicalApplications: [{
                scenario: 'Planejamento Trimestral (QBR) com 22 épicos candidatos e apenas 45 minutos de agenda',
                inputs: [{ name: 'Volume', value: '22 épicos de negócio' }, { name: 'Escala', value: 'S · M · L · XL' }],
                stepByStepExecution: [
                    { step: '1. Definir Âncoras', action: 'Escolheram 3 entregas recentes do Q1 como referência de S, M e L.', result: 'Todos na mesma régua' },
                    { step: '2. Classificar 22 Épicos', action: 'Em 30 min classificaram todos os 22 itens e identificaram 4 "XL" gigantes.', result: '4 XL fatiados em Ondas' }
                ],
                finalOutput: 'Roadmap do trimestre priorizado em 45 minutos com visibilidade honesta de capacidade!',
                businessImpact: 'Eliminou 2 semanas de levantamento artificial de horas.'
            }],
            pitfalls: [{ misconception: 'Depois de fazer T-Shirt, vou criar uma tabela dizendo "S=10h, M=40h, L=120h".', reality: 'Converter camiseta em hora fixa destrói o propósito do método e recria o erro do relógio!', howToAvoid: 'Use faixas probabilísticas históricas (ex.: "nossos Ms historicamente levam de 3 a 6 semanas").' }],
            expertNuances: [{ nuance: 'Casamento T-Shirt + WSJF / RICE', scenario: 'Você precisa alimentar o denominador (Job Size / Effort) sem perder horas estimando.', expertApproach: 'Mapeie internamente apenas para ranking relativo (S=1, M=2, L=5, XL=8) dentro da planilha de priorização — mantendo os debates sempre em tamanho relativo!' }],
            activeRecall: [
                { question: 'Em qual momento do ciclo de produto o T-Shirt Sizing brilha mais do que o Planning Poker?', hint: 'Nível de granularidade e incerteza.', answer: 'Em **horizontes macro** (épicos, iniciativas de roadmap trimestral, Discovery) onde há **alta incerteza** e muitos itens para classificar rapidamente.' }
            ]
        }),

        mkSub('sub-magic-estimation', 'Magic Estimation & Affinity Mapping', '✨', 'Agrupamento silencioso e paralelo para estimar 30 a 100 histórias em menos de 40 minutos.', {
            feynmanExplanation: {
                child: 'Em vez de arrumar 50 brinquedos um por um perguntando para todo mundo, toda a turma arruma em silêncio em 5 caixas por tamanho e só conversa sobre os 4 brinquedos que ninguém concordou onde ficam!',
                teen: 'Magic Estimation é o modo turbo de estimar: coloca colunas 1, 2, 3, 5, 8, 13 na mesa, todo mundo distribui 50 cards em silêncio rapidinho e depois só debate os poucos cards que ficaram mudando de lugar.',
                college: 'Estimativa por afinidade silenciosa (Affinity / Magic Estimation) explora processamento paralelo humano em grandes backlogs, isolando o debate verbal exclusivamente para itens com alta variância cognitiva.',
                expert: 'Magic Estimation reduz em até 80% o tempo de Release Planning (30–100 PBIs) mantendo a integridade do consenso: a movimentação silenciosa com marcação de conflito filtra o sinal (itens ambíguos) do ruído.'
            },
            mentalModels: [{
                title: 'Filtro Silencioso de Exceções (80/20 do Debate)',
                analogy: 'Em 80% dos itens o time já concorda — não gaste 3 horas debatendo o óbvio.',
                mapping: [
                    { source: 'Rodada Silenciosa', target: 'Consenso Rápido (80% dos cards)', explanation: 'Cards que ninguém move já estão calibrados.' },
                    { source: 'Card que muda de coluna 2×', target: 'Sinal de Divergência (20%)', explanation: 'Recebe marcador vermelho e vai para debate focado.' },
                    { source: 'Colunas Fibonacci na Parede/Miro', target: 'Escala Visual Comparativa', explanation: 'Permite comparar todos os cards lado a lado.' }
                ]
            }],
            firstPrinciples: [
                { principle: 'Silêncio na 1ª passada acelera 5× e evita ancoragem verbal', explanation: 'Todos atuam em paralelo em vez de 1 pessoa falando e 7 esperando.', whyItMatters: 'Corta reuniões de 4 horas para 40 minutos.' },
                { principle: 'Concentre energia humana apenas onde há divergência', explanation: 'Debater cards consensuais é puro desperdício.', whyItMatters: 'Mantém o time alerta para os riscos reais.' }
            ],
            problemContext: {
                theProblem: 'Release Plannings com 40–80 histórias usando Planning Poker duravam o dia inteiro e deixavam o time exausto.',
                theOldWay: 'Estimar 60 histórias uma por uma em série.',
                theSolution: 'Magic Estimation em 3 rodadas: distribuição silenciosa → ajuste silencioso marcando conflitos → debate focado só nos conflitos.',
                paradigmShift: 'De "debate serial cansativo de tudo" para "paralelismo silencioso + debate cirúrgico nas exceções".'
            },
            mechanics: [{
                phase: '1. Rodar Magic Estimation em 3 Rodadas (35–45 min)',
                description: 'Rodada 1 (10 min · Silêncio): cada pessoa pega cards e coloca nas colunas `1, 2, 3, 5, 8, 13` (já com 1 âncora por coluna). Rodada 2 (10 min · Silêncio): todos leem as colunas e podem mover cards que discordam; se um card for movido 2×, ganha tag 🔴. Rodada 3 (20 min · Debate): conversem APENAS sobre os cards 🔴!',
                technicalDetails: 'Funciona perfeitamente no Miro/FigJam usando timer visível e cursores ligados.',
                codeOrConfigExample: '45 cards → 37 consensuais em 20 min de silêncio | 8 cards com tag 🔴 debatidos em 20 min → 45/45 estimados em 40 min!'
            }],
            practicalApplications: [{
                scenario: 'Pós-Inception com 50 histórias no backlog precisando de visão de esforço para 3 releases',
                inputs: [{ name: 'Backlog', value: '50 histórias novas' }, { name: 'Tempo', value: '45 minutos' }],
                stepByStepExecution: [
                    { step: '1. Silêncio Paralelo', action: '8 pessoas posicionaram e revisaram os 50 cards no Miro em 18 minutos.', result: '41 cards estáveis sem atrito' },
                    { step: '2. Debate dos 9 🔴', action: 'Debateram os 9 cards polêmicos e quebraram 4 que eram tamanho 13+.', result: 'Roadmap de 3 releases calibrado!' }
                ],
                finalOutput: 'Economia de 4 horas da squad inteira com qualidade superior de comparação lado a lado!',
                businessImpact: 'Permite planejar trimestres sem drenar dias de engenharia.'
            }],
            pitfalls: [{ misconception: 'Na rodada silenciosa, se eu mover um card, posso ficar brigando em silêncio movendo ele de volta 5 vezes.', reality: 'A regra impede "guerra de post-it": moveu 2 vezes → coloca bolinha vermelha 🔴 e deixa para o debate final!', howToAvoid: 'Explique a regra do limite de 2 movimentos antes de ligar o timer.' }],
            expertNuances: [{ nuance: 'Verificação Vertical de Consistência', scenario: 'No final, a coluna "5" tem um card muito mais simples que outro na coluna "3".', expertApproach: 'Dê 3 minutos finais para o time olhar **cada coluna de cima a baixo** ("todos nesta coluna têm esforço parecido?") — essa calibração visual é a grande vantagem sobre o Planning Poker!' }],
            activeRecall: [
                { question: 'Como o Magic Estimation evita discussões infinitas e "guerra de cards" durante a rodada silenciosa?', hint: 'Regra dos 2 movimentos.', answer: 'Se um card é movido **2 vezes** por pessoas diferentes, ele recebe uma **marcação visual (🔴)** e vai direto para a rodada final de debate focado — enquanto os outros ~80% já ficam consensuais!' }
            ]
        })
    ];

    // 2. ESTIMATIVAS — MOD 2: Estimativa com IA & Priorização WSJF
    window.ENSINA_TUDO_SUBTOPICS['est-mod-ia-wsjf'] = [
        mkSub('sub-estimativa-ia', 'Estimativa Aumentada por IA (AI-Assisted)', '🤖', 'Usar LLMs e Agentes sobre Specs + Repo para revelar edge cases, dependências e fatiamento antes da votação humana.', {
            feynmanExplanation: {
                child: 'Antes de montar um quebra-cabeça difícil, um ajudante robô separa todas as peças de borda e avisa quais peças podem dar trabalho — aí você monta muito mais rápido!',
                teen: 'A IA lê o código e a história em segundos e monta um checklist de pegadinhas (banco, segurança, testes) que a galera esquece na pressa — mas quem bate o martelo no tamanho continua sendo o time.',
                college: 'AI-Assisted Estimation combina análise estática/semântica de código e histórico de entregas via LLMs para reduzir pontos cegos no refinamento, preservando o julgamento coletivo humano (Human-in-the-Loop).',
                expert: 'O ganho de IA em estimativas não está em substituir o time por um número mágico, mas em comprimir em 70% o tempo de descoberta técnica (impacto em arquivos, migrações, testes e critérios de borda) antes do consenso.'
            },
            mentalModels: [{
                title: 'Copiloto Cético de Refinamento (Pre-Flight Check)',
                analogy: 'O checklist eletrônico da cabine avisa cada risco antes de o piloto decidir a decolagem.',
                mapping: [
                    { source: 'Leitura do Repo + Spec', target: 'Análise de Impacto pela IA', explanation: 'Lista módulos tocados, APIs e migrações em segundos.' },
                    { source: 'Advogado do Diabo', target: 'Edge Cases & Testes', explanation: 'Expõe cenários de erro que humanos pulam.' },
                    { source: 'Decisão Final', target: 'Consenso da Squad', explanation: 'Considera débito técnico e contexto real.' }
                ]
            }],
            firstPrinciples: [
                { principle: 'IA acelera diagnóstico; humanos assumem o compromisso', explanation: 'Compromisso sem participação humana destrói ownership.', whyItMatters: 'Evita viés de automação.' },
                { principle: 'Qualidade da análise depende do contexto entregue', explanation: 'Sem Spec + arquitetura real, a IA dá estimativas genéricas.', whyItMatters: 'Conecte a IA ao código/CLAUDE.md.' }
            ],
            problemContext: {
                theProblem: 'Times esqueciam migrações, logs, permissões e testes na hora de estimar e estouravam 2× o esforço na Sprint.',
                theOldWay: 'Refinamentos longos olhando apenas 3 linhas de descrição no ticket.',
                theSolution: 'Rodar um agente de pré-refinamento sobre a Spec + codebase levantando fatias, impactos e edge cases antes da reunião.',
                paradigmShift: 'De "chutar no escuro na reunião" para "chegar no refinamento com raio-X técnico pronto".'
            },
            mechanics: [{
                phase: '1. Prompt Padrão de Pré-Refinamento com IA',
                description: 'Antes do refinamento, alimente o agente com a User Story + pastas impactadas e peça: (1) arquivos/contratos afetados, (2) 5 edge cases ocultos, (3) sugestão de fatiamento em fatias ≤ 3 dias, (4) riscos de teste/migração.',
                technicalDetails: 'Use o agente **Story Builder** ou **Backlog Doctor** direto na aba 🤖 AI Agents do portal!',
                codeOrConfigExample: 'Prompt: "Analise esta Story + src/billing/. NÃO estime em horas. Liste: arquivos tocados, 5 edge cases, riscos de regressão e como fatiar em 2 entregas independentes."'
            }],
            practicalApplications: [{
                scenario: 'Refinamento de integração com gateway de pagamento novo',
                inputs: [{ name: 'Antes', value: 'Time estimou 5 pts sem ver webhooks duplicados' }, { name: 'Com IA Pre-Flight', value: 'IA apontou idempotência, retry e estorno parcial' }],
                stepByStepExecution: [
                    { step: '1. Raio-X em 30s', action: 'Agente leu o módulo atual e listou 4 impactos ocultos.', result: 'Time enxergou complexidade real' },
                    { step: '2. Fatiamento + Voto', action: 'Dividiram em 2 histórias limpas (3 pts + 5 pts).', result: 'Zero estouro na execução' }
                ],
                finalOutput: 'Refinamento 60% mais rápido e zero surpresas de arquitetura na Sprint!',
                businessImpact: 'Aumento expressivo da previsibilidade de entregas.'
            }],
            pitfalls: [{ misconception: 'Posso mandar a IA dar os Story Points sozinha e fechar o Planning.', reality: 'A IA não conhece férias, senioridade do par ou bloqueios políticos da semana — aceite o diagnóstico, nunca o número cego!', howToAvoid: 'Proíba a IA de "fechar" o número; use-a para listar impactos e fatiamento.' }],
            expertNuances: [{ nuance: 'Calibração com Histórico Real (Few-Shot)', scenario: 'A IA tende a ser otimista demais em sistemas legados.', expertApproach: 'Forneça 3 exemplos reais de histórias recentes do seu time (uma P, uma M e uma G com tempo real gasto) no contexto — a precisão da IA sobe dramaticamente!' }],
            activeRecall: [
                { question: 'Qual é o maior erro ao usar IA para apoiar estimativas de uma squad?', hint: 'Pense em autonomia vs. decisão cega.', answer: 'Cair no **viés de automação**, aceitando o número sugerido pela IA sem o debate e compromisso humano da squad.' }
            ]
        }),

        mkSub('sub-wsjf', 'WSJF (Weighted Shortest Job First)', '⚖️', 'Priorização econômica (Cost of Delay ÷ Job Size) para maximizar o retorno por semana da squad.', {
            feynmanExplanation: {
                child: 'Se uma loja perde R$ 100 por dia esperando um conserto de 1 dia, e outra perde R$ 50 por dia esperando um conserto de 10 dias, você faz o conserto rapidinho que salva muito dinheiro primeiro!',
                teen: 'WSJF é uma conta simples: quanto dinheiro/valor a gente perde se atrasar isso (Cost of Delay) dividido pelo tamanho do trabalho (Job Size). Quanto maior o resultado, mais urgente de fazer!',
                college: 'Weighted Shortest Job First (Don Reinertsen / SAFe) ordena o backlog maximizando a razão entre Custo do Atraso (Valor de Negócio + Criticidade de Tempo + Redução de Risco/Oportunidade) e Duração/Tamanho do Trabalho.',
                expert: 'WSJF operacionaliza a economia de filas de Reinertsen: em sistemas com restrição de capacidade, sequenciar por maior Cost of Delay por unidade de duração minimiza o custo econômico agregado de espera do portfólio.'
            },
            mentalModels: [{
                title: 'A Equação Econômica da Fila (Custo do Atraso ÷ Tamanho)',
                analogy: 'No pronto-socorro financeiro, atende-se primeiro quem sangra mais dinheiro por dia e pode ser salvo mais rápido.',
                mapping: [
                    { source: 'Valor + Urgência + Risco', target: 'Cost of Delay (Numerador)', explanation: 'Quanto custa esperar mais 1 mês.' },
                    { source: 'Duração / Esforço Relativo', target: 'Job Size (Denominador)', explanation: 'Quanto espaço ocupa no funil.' },
                    { source: 'CoD ÷ Job Size', target: 'Score WSJF', explanation: 'Maior score entra no topo da fila!' }
                ]
            }],
            firstPrinciples: [
                { principle: 'Ignorar o tamanho (Job Size) trava o portfólio inteiro', explanation: 'Um projeto gigante na frente bloqueia 5 entregas rápidas de altíssimo valor.', whyItMatters: 'Dividir pelo tamanho destrava valor rápido.' },
                { principle: 'Use escala relativa (Fibonacci) por coluna', explanation: 'Compare iniciativas entre si coluna por coluna (1, 2, 3, 5, 8, 13, 20) — nunca dê 10 pra tudo!', whyItMatters: 'Garante diferenciação real no ranking.' }
            ],
            problemContext: {
                theProblem: 'Todas as áreas diziam que sua demanda era "Prioridade 1" e o backlog era decidido por quem gritava mais alto (HiPPO).',
                theOldWay: 'Priorização política subjetiva ignorando custo do atraso e tamanho.',
                theSolution: 'Pontuar Valor de Negócio, Criticidade de Tempo, Redução de Risco e Job Size em escala Fibonacci relativa e ordenar por `CoD ÷ Job Size`.',
                paradigmShift: 'De "quem grita mais alto leva" para "economia transparente de retorno por tempo".'
            },
            mechanics: [{
                phase: '1. Rodar Matriz WSJF em 30 Minutos com Stakeholders',
                description: '1) Liste 5–10 iniciativas; 2) Pontue coluna por coluna em Fibonacci (1, 2, 3, 5, 8, 13, 20), garantindo pelo menos UM "1" em cada coluna; 3) Some `Valor + Tempo + Risco = CoD`; 4) Divida pelo `Job Size` → ordene do maior para o menor!',
                technicalDetails: 'Fórmula oficial: `WSJF = (ValorNegocio + CriticidadeTempo + ReducaoRisco) ÷ JobSize`.',
                codeOrConfigExample: 'Item A: (8 + 13 + 5) ÷ 2 = 13,0 🏆 (1º lugar!)\nItem B: (13 + 8 + 8) ÷ 13 = 2,2 (Grande demais — fatie para subir o WSJF!)'
            }],
            practicalApplications: [{
                scenario: 'Desempate entre 2 projetos concorrentes na diretoria: Migração Compliance (prazo legal) vs. Novo Portal Gigante',
                inputs: [{ name: 'Compliance (Pequeno)', value: 'CoD=26 · Size=2 → WSJF = 13,0' }, { name: 'Portal (Gigante)', value: 'CoD=29 · Size=13 → WSJF = 2,2' }],
                stepByStepExecution: [
                    { step: '1. Pontuar em Conjunto', action: 'Diretores validaram as notas coluna por coluna.', result: 'Consenso transparente sem briga' },
                    { step: '2. Fatiar o Portal', action: 'Quebraram o Portal em MVP Size=3 (CoD=18 → WSJF=6,0).', result: 'Entregaram Compliance + MVP do Portal!' }
                ],
                finalOutput: 'Compliance entregue no prazo legal + MVP do Portal em 2º lugar, gerando 3× mais valor no trimestre!',
                businessImpact: 'Fim das guerras políticas de priorização no comitê.'
            }],
            pitfalls: [{ misconception: 'Posso dar nota 13 em todas as colunas para todas as minhas demandas.', reality: 'Inflar notas destrói a escala — a regra de ouro exige começar sempre escolhendo o menor item de cada coluna como "1"!', howToAvoid: 'Pontue sempre na vertical (uma coluna por vez para todos os itens) começando pelo menor (= 1).' }],
            expertNuances: [{ nuance: 'Como Subir o WSJF de um Projeto Grande?', scenario: 'Um projeto estratégico tem alto valor, mas perde no WSJF porque tem `Job Size = 13`.', expertApproach: 'O WSJF está te dando um presente: **fatie o projeto num MVP de `Job Size = 3`** mantendo 70% do valor — o score WSJF dele quadruplica instantaneamente!' }],
            activeRecall: [
                { question: 'Quais são os 3 componentes do Cost of Delay (numerador) no WSJF e pelo que dividimos?', hint: '3 fatores de valor/urgência divididos pelo tamanho.', answer: '`WSJF = (Valor de Negócio + Criticidade de Tempo + Redução de Risco/Habilitação) ÷ Job Size`.' },
                { question: 'Por que devemos pontuar o WSJF coluna por coluna começando pelo item de nota 1?', hint: 'Evitar inflação de notas.', answer: 'Para forçar **comparação relativa honesta** entre as iniciativas e impedir que stakeholders dêem nota máxima para tudo.' }
            ]
        })
    ];

    // 3. ESTIMATIVAS — MOD 3: #NoEstimates & Simulação de Monte Carlo
    window.ENSINA_TUDO_SUBTOPICS['est-mod-montecarlo'] = [
        mkSub('sub-noestimates', '#NoEstimates & Right-Sizing', '✂️', 'Fatiar histórias em tamanhos parecidos (≤ SLE) e contar itens entregues em vez de gastar horas pontuando.', {
            feynmanExplanation: { child: 'Se todas as fatias de bolo têm quase o mesmo tamanho, você só conta quantas fatias consegue comer por dia — não precisa pesar cada migalha na balança!', teen: '#NoEstimates não é "não dar prazo"; é quebrar todas as tarefas em pedaços parecidos e contar quantos cards o time entrega por semana!', college: 'A abordagem #NoEstimates substitui estimativa subjetiva de esforço por decomposição uniforme (Right-Sizing sob SLE) e previsão empírica baseada em Throughput (contagem de itens concluídos).', expert: 'Quando a variabilidade de tamanho é controlada via Right-Sizing (política de entrada ≤ SLE), a contagem simples de Throughput atinge precisão preditiva igual ou superior a Story Points com custo operacional próximo de zero.' },
            mentalModels: [{ title: 'Padronizar o Tamanho do Tijolo', analogy: 'Se os tijolos são parecidos, contar tijolos/dia prevê o muro com altíssima precisão.', mapping: [{ source: 'Pergunta Única no Refino', target: 'Right-Sizing', explanation: '"Cabe dentro do nosso SLE de 5 dias? Se não, fatia!"' }, { source: 'Contador de Entregas', target: 'Throughput Semanal', explanation: 'Substitui Velocity subjetiva em pontos.' }, { source: 'Tempo Poupado', target: 'Mais Entrega Real', explanation: 'Elimina horas debatendo 3 vs. 5 pontos.' }] }],
            firstPrinciples: [{ principle: 'Fatiar bem vale mais que pontuar bem', explanation: 'Itens pequenos fluem rápido, bloqueiam menos e têm menor variância.', whyItMatters: 'Eleva previsibilidade real.' }],
            problemContext: { theProblem: 'Squad madura gastava 3 horas/semana debatendo Story Points, mas a correlação entre pontos e tempo real era quase zero.', theOldWay: 'Pontuar tudo em Fibonacci mesmo já tendo histórico rico de fluxo.', theSolution: 'Adotar Right-Sizing ("cabe no nosso SLE?") + contagem de Throughput.', paradigmShift: 'De "gastar energia estimando tamanho" para "quebrar tudo pequeno e medir vazão real".' },
            mechanics: [{ phase: '1. Migrar para Right-Sizing em 2 Passos', description: '1) Calcule o P85 atual do seu Cycle Time (ex.: 6 dias) e defina como SLE; 2) No refinamento, pergunte apenas: *"Acreditamos que isso termina em ≤ 6 dias? Sim → pronto; Não → fatie agora!"*', technicalDetails: 'Funciona melhor em times com ≥ 2 meses de histórico estável no Kanban/Scrum.', codeOrConfigExample: 'Pergunta única no Refino: "Cabe no SLE de 5 dias?" → [SIM: Puxar] | [NÃO: Fatiar em 2 histórias]' }],
            practicalApplications: [{ scenario: 'Time de produto com 6 meses de dados migrando de Story Points para Throughput', inputs: [{ name: 'Correlação SP × Dias', value: 'R² = 0,14 (muito baixa)' }, { name: 'Throughput Real', value: '5 a 8 itens/semana' }], stepByStepExecution: [{ step: '1. Teste Paralelo', action: 'Por 1 mês compararam previsão por Story Points vs. contagem simples de itens.', result: 'Contagem simples foi MAIS precisa!' }, { step: '2. Adotar Right-Sizing', action: 'Aboliram pontuação e focaram 100% do refino em quebrar histórias pequenas.', result: 'Lead time caiu 25%' }], finalOutput: 'Previsibilidade maior gastando zero minutos discutindo pontos!', businessImpact: 'Refinamentos mais curtos e focados em valor e riscos.' }],
            pitfalls: [{ misconception: '#NoEstimates significa dizer ao cliente "fica pronto quando ficar pronto".', reality: 'Pelo contrário! Você dá datas muito mais confiáveis usando dados reais (Throughput + Monte Carlo)!', howToAvoid: 'Sempre combine #NoEstimates com previsão probabilística (P85).' }],
            expertNuances: [{ nuance: 'Quando NÃO usar #NoEstimates', scenario: 'Time recém-formado sem histórico e com grande disparidade técnica.', expertApproach: 'Com times novos, use Planning Poker por 2–3 meses para estimular diálogo técnico — migre para Right-Sizing quando a conversa já for natural!' }],
            activeRecall: [{ question: 'Qual é a única pergunta de estimativa feita no refinamento quando o time usa Right-Sizing?', hint: 'Compara com o SLE.', answer: '**"Esta história é pequena o suficiente para ser concluída dentro do nosso SLE (ex.: ≤ 5–6 dias)?"** — se não for, fatia antes de puxar!' }]
        }),

        mkSub('sub-monte-carlo', 'Simulação de Monte Carlo (Previsão P85)', '🎲', 'Usar milhares de simulações sobre o Throughput histórico real para responder "Quando fica pronto?" com 85% de confiança.', {
            feynmanExplanation: { child: 'Se você quer saber quantos dias leva para terminar 20 tarefas, joga um dado mágico 10.000 vezes usando o histórico real do time e vê o prazo que deu certo em 85% das vezes!', teen: 'Em vez de chutar uma data mágica pela média (que erra metade das vezes!), Monte Carlo simula 10.000 futuros possíveis com os dados reais da squad e te dá uma data com 85% de confiança.', college: 'A Simulação de Monte Carlo amostra repetidamente a distribuição empírica de Throughput semanal (bootstrap estocástico) para gerar curvas probabilísticas de conclusão (P50, P85, P95).', expert: 'Monte Carlo elimina a "falácia das médias" em sistemas complexos com variabilidade assimétrica, permitindo negociação executiva de escopo × prazo baseada em apetite de risco explícito (percentis).' },
            mentalModels: [{ title: 'Previsão do Tempo Probabilística (Cone de Incerteza Real)', analogy: 'Meteorologistas não dizem "vai chover exatamente 14,2 mm"; dizem "85% de chance até sexta".', mapping: [{ source: 'Média Simples (P50)', target: 'Cara ou Coroa (50% de erro!)', explanation: 'Prometer a média garante atrasar metade dos projetos.' }, { source: '10.000 Sorteios do Histórico', target: 'Simulação Monte Carlo', explanation: 'Incorpora semanas boas, ruins, feriados e bloqueios reais.' }, { source: 'Percentil 85 (P85)', target: 'Compromisso Confiável', explanation: 'Alta confiança executiva sem gordura artificial.' }] }],
            firstPrinciples: [{ principle: 'A média mente em distribuições assimétricas', explanation: 'Prometer a média equivale a jogar uma moeda para cumprir prazo.', whyItMatters: 'Use sempre P85 para compromissos.' }],
            problemContext: { theProblem: 'Diretores perguntavam "quando entrega as 30 features?" e times chutavam otimisticamente atrasando todo mês.', theOldWay: 'Somar horas estimadas de cada dev sem considerar bloqueios e variabilidade.', theSolution: 'Alimentar simulador Monte Carlo com as últimas 8–12 semanas de Throughput real e comunicar a data P85.', paradigmShift: 'De "data determinística chutada" para "previsão probabilística baseada em evidência".' },
            mechanics: [{ phase: '1. Rodar Monte Carlo em 3 Minutos', description: '1) Pegue o Throughput das últimas 10 semanas (ex.: `4, 6, 3, 5, 7, 2, 6, 5, 4, 6`); 2) Informe o backlog restante (ex.: 25 itens); 3) Simule 10.000 vezes sorteando semanas reais até zerar 25 itens → leia a data P85!', technicalDetails: 'O portal possui o **Simulador Monte Carlo ao vivo** no botão `🎛️ 7 Labs` no topo da tela!', codeOrConfigExample: '25 itens | Histórico: [4,6,3,5,7,2,6,5,4,6]\nP50: 5 semanas (arriscado) | P85: 6 semanas (compromisso seguro ✅) | P95: 7 semanas' }],
            practicalApplications: [{ scenario: 'Negociação de data de lançamento com a Diretoria Comercial', inputs: [{ name: 'Escopo', value: '28 histórias fatiadas' }, { name: 'Saída Monte Carlo', value: 'P50 = 6 sem · P85 = 8 sem' }], stepByStepExecution: [
                { step: '1. Mostrar Trade-off', action: 'PO apresentou: "Em 8 semanas temos 85% de chance de entregar as 28; se precisa em 6 semanas, entregamos as 20 mais valiosas com 85% de confiança."', result: 'Diretoria escolheu cortar 8 itens secundários' }
            ], finalOutput: 'Lançamento entregue no dia exato prometido sem horas extras!', businessImpact: 'Elevou a confiança da diretoria na previsibilidade da TI.' }],
            pitfalls: [{ misconception: 'Preciso de 2 anos de dados perfeitos para rodar Monte Carlo.', reality: 'Apenas **8 a 12 semanas** de histórico real já geram projeções surpreendentemente sólidas!', howToAvoid: 'Comece já com os últimos 2–3 meses e atualize semanalmente conforme o time entrega.' }],
            expertNuances: [{ nuance: 'Monte Carlo "Quantos Itens até Data X?"', scenario: 'A data é fixa (ex.: Black Friday ou lei fiscal) e não pode mudar.', expertApproach: 'Inverta a simulação: fixe a data (ex.: 6 semanas) e rode **"How Many"** — o simulador mostra com 85% de confiança **quantos itens** cabem até lá para o PO cortar o escopo certo!' }],
            activeRecall: [{ question: 'Por que prometer prazos usando a média histórica (P50) é arriscado para a credibilidade do time?', hint: 'Chance de atrasar.', answer: 'Porque o **P50 tem 50% de chance de atrasar** (literalmente cara ou coroa). Para compromissos confiáveis, comunique o **P85** (85% de probabilidade estatística).' }]
        })
    ];

    // 4. SCRUM — MOD 3: Scrum vs. Kanban vs. Scrumban
    window.ENSINA_TUDO_SUBTOPICS['scrum-mod-artefatos'] = [
        mkSub('sub-scrum-framework', 'Scrum (Sprints & Empirismo)', '🔵', 'Ciclos curtos fixos (Sprints), papéis claros e meta focada para produtos com alta incerteza.', {
            feynmanExplanation: { child: 'É como construir um castelo em rodadas de 2 semanas: no começo combinamos a parte mais legal, fazemos juntos e no final mostramos pronto para ver o que melhorar!', teen: 'Scrum usa Sprints curtas (1–4 semanas) com 3 papéis claros (PO, SM, Devs) para entregar software funcionando e aprender rápido com o cliente.', college: 'Framework leve baseado em empirismo (Transparência, Inspeção, Adaptação) estruturado em 3 papéis, 5 eventos e 3 artefatos com compromissos explícitos.', expert: 'Scrum maximiza alinhamento de foco e cadência de validação de produto em domínios complexos (Cynefin) onde a direção do produto beneficia-se de metas iterativas (Sprint Goals).' },
            mentalModels: [{ title: 'Ciclo Empírico em Sprints', analogy: 'Navegar ajustando a vela a cada 2 semanas em vez de travar o leme por 1 ano.', mapping: [{ source: 'Sprint Goal', target: 'Norte da Quinzena', explanation: 'Dá coerência às entregas.' }, { source: 'Incremento na DoD', target: 'Prova Real', explanation: 'Substitui promessa por entrega pronta.' }, { source: 'Review + Retro', target: 'Inspeção & Adaptação', explanation: 'Ajusta produto e processo.' }] }],
            firstPrinciples: [{ principle: 'Sprint Goal vale mais que lista de tarefas', explanation: 'Flexibiliza escopo protegendo o objetivo de valor.', whyItMatters: 'Mantém adaptabilidade.' }],
            problemContext: { theProblem: 'Projetos longos descobriam erros tarde demais.', theOldWay: 'Entregas semestrais em cascata.', theSolution: 'Sprints curtas de 2 semanas gerando Incremento utilizável na DoD.', paradigmShift: 'De "plano fixo anual" para "aprendizado validado a cada Sprint".' },
            mechanics: [{ phase: '1. Os 5 Eventos Conectados', description: 'Planning (meta) → Daily (ajuste diário) → Review (inspeção do produto) → Retro (melhoria do time), todos dentro da Sprint.', technicalDetails: 'Respeite os 3 compromissos: Product Goal, Sprint Goal e Definition of Done.', codeOrConfigExample: 'Sprint 2 sem: Planning (2–4h) · Daily (15m/dia) · Review (1–2h) · Retro (1–1,5h)' }],
            practicalApplications: [{ scenario: 'Squad criando novo produto digital do zero', inputs: [{ name: 'Incerteza', value: 'Alta (produto novo)' }, { name: 'Cadência', value: 'Sprints de 2 semanas' }], stepByStepExecution: [{ step: '1. Foco na Meta', action: 'Definiram 1 Sprint Goal clara por ciclo.', result: 'Incremento demonstrável toda quinzena' }], finalOutput: 'Validação rápida com clientes reais a cada 14 dias!', businessImpact: 'Redução drástica do risco de construir o produto errado.' }],
            pitfalls: [{ misconception: 'Scrum funciona bem mesmo em times com 70% de chamados urgentes aleatórios.', reality: 'Interrupções constantes quebram a Sprint Goal toda semana — nesses casos, use Kanban!', howToAvoid: 'Escolha Scrum quando conseguir proteger a Sprint Goal por 1–2 semanas.' }],
            expertNuances: [{ nuance: 'Scrum com Fluxo (Kanban Guide for Scrum Teams)', scenario: 'Time Scrum acumula carry-over porque começa tudo junto.', expertApproach: 'Adicione **limites de WIP e Aging** dentro da própria Sprint — une o melhor do foco do Scrum com a fluidez do Kanban!' }],
            activeRecall: [{ question: 'Quando o Scrum é a melhor escolha frente ao Kanban puro?', hint: 'Previsibilidade da demanda vs. foco em meta.', answer: 'Quando o time constrói um **produto evolutivo** com alta incerteza de negócio e consegue proteger uma **Sprint Goal** por 1–2 semanas sem ser atropelado por chamados diários.' }]
        }),

        mkSub('sub-kanban-method', 'Kanban (Fluxo Contínuo & WIP)', '🩵', 'Sistema puxado evolucionário focado em limitar WIP, eliminar filas e otimizar Lead Time contínuo.', {
            feynmanExplanation: { child: 'É como um escorregador com regra: só desce a próxima criança quando quem está lá embaixo sair — assim ninguém embola e todo mundo desce mais rápido!', teen: 'Kanban não tem Sprint obrigatória: você visualiza o fluxo, coloca limite máximo de coisas ao mesmo tempo (WIP) e entrega contínuo sem parar.', college: 'Método de gestão evolucionária de fluxo baseado em visualização do trabalho, limitação de Work in Progress (WIP), gestão explícita de políticas e previsibilidade pela Lei de Little.', expert: 'Kanban começa exatamente onde a organização está (sem choque de papéis), otimizando fluxo contínuo e absorvendo alta variabilidade de demanda via Classes de Serviço e SLE.' },
            mentalModels: [{ title: 'Sistema Puxado com Limite de WIP', analogy: 'Supermercado só repõe a prateleira quando o cliente tira o produto.', mapping: [{ source: 'WIP Limit', target: 'Válvula de Fluxo', explanation: 'Impede engarrafamento e reduz Lead Time.' }, { source: 'Políticas Explícitas', target: 'Regras Claras por Coluna', explanation: 'Elimina atrito entre etapas.' }, { source: 'Classes de Serviço', target: 'Faixas de Prioridade', explanation: 'Trata Expedite, Data Fixa e Padrão.' }] }],
            firstPrinciples: [{ principle: 'Stop Starting, Start Finishing', explanation: 'Terminar o item em andamento antes de puxar novo reduz Lead Time pela Lei de Little.', whyItMatters: 'Multiplica vazão real.' }],
            problemContext: { theProblem: 'Times de sustentação, dados, operações e produto contínuo tinham Sprints quebradas toda semana por demandas emergentes.', theOldWay: 'Empurrar trabalho ilimitado gerando filas enormes.', theSolution: 'Visualizar fluxo, limitar WIP por coluna, definir Classes de Serviço e acompanhar Lead Time / CFD.', paradigmShift: 'De "empurrar lotes em caixas fixas" para "fluxo puxado contínuo".' },
            mechanics: [{ phase: '1. As 6 Práticas Gerais do Kanban', description: '1) Visualizar; 2) Limitar WIP; 3) Gerenciar o Fluxo; 4) Tornar Políticas Explícitas; 5) Implementar Loops de Feedback; 6) Melhorar Colaborativamente (STATIK).', technicalDetails: 'Acompanhe sempre Aging WIP diariamente — card parado > 50% do SLE pede ação imediata!', codeOrConfigExample: 'Colunas: Refino(4) → Dev(3) → Review(2) → QA(2) → Pronto | Política: WIP estourado = ajudar a destravar antes de puxar novo!' }],
            practicalApplications: [{ scenario: 'Squad de Sustentação & Evolução de APIs com demandas contínuas', inputs: [{ name: 'WIP Antes', value: '19 itens simultâneos (Lead Time 22d)' }, { name: 'WIP Depois', value: '6 itens (Lead Time 6d)' }], stepByStepExecution: [{ step: '1. Limitar WIP', action: 'Cortaram WIP de 19 para 6 e definiram política de Review diário.', result: 'Lead Time caiu 73%' }], finalOutput: 'Entregas 3,5× mais rápidas com SLA cumprido em 90% dos chamados!', businessImpact: 'Fim da frustração com Sprints interrompidas.' }],
            pitfalls: [{ misconception: 'Ter um quadro "To Do / Doing / Done" no Trello já é usar Kanban.', reality: 'Quadro sem **limite de WIP, políticas explícitas e métricas de fluxo** é apenas uma lista visual de tarefas ("Proto-Kanban")!', howToAvoid: 'Coloque limites reais de WIP em cada coluna e monitore Aging e Lead Time.' }],
            expertNuances: [{ nuance: 'Desacoplar Reabastecimento de Entrega', scenario: 'No Scrum tudo acontece no mesmo dia; no Kanban cada cadência segue seu ritmo natural.', expertApproach: 'Reabasteça o board quando o buffer baixar (ex.: toda terça) e faça deploy contínuo assim que cada item ficar pronto!' }],
            activeRecall: [{ question: 'O que diferencia um sistema Kanban de verdade de um simples quadro visual "A Fazer / Fazendo / Feito"?', hint: '3 pilares do fluxo.', answer: 'A presença de **Limites explícitos de WIP (sistema puxado)**, **políticas claras de entrada/saída por coluna** e **gestão ativa do fluxo por métricas** (Lead Time, Aging, CFD).' }]
        }),

        mkSub('sub-scrumban-hybrid', 'Scrumban (Ponte Evolutiva Híbrida)', '🔀', 'Combina a disciplina de ritos/cadências do Scrum com o fluxo puxado contínuo e limites de WIP do Kanban.', {
            feynmanExplanation: { child: 'É pegar o melhor dos dois brinquedos: manter as conversinhas combinadas do Scrum para o time melhorar junto, mas usar o fluxo livre com limite do Kanban para nada ficar travado!', teen: 'Scrumban é ideal quando o time já conhece Scrum mas as demandas mudam rápido demais para Sprints fechadas — mantém a Retro e o ritmo, troca o planejamento rígido por fluxo puxado.', college: 'Scrumban (Corey Ladas) sintetiza cadências de inspeção/adaptação do Scrum com mecânicas pull do Kanban (WIP limits, reabastecimento sob demanda por ponto de gatilho e foco em Lead Time).', expert: 'Scrumban opera como ponte evolucionária segura: reduz o overhead de planejamento em lote (Sprint Planning pesado) mantendo segurança psicológica e ritos de melhoria contínua.' },
            mentalModels: [{ title: 'Ritmo do Scrum + Motor Pull do Kanban', analogy: 'Trocar o motor de um carro mantendo o volante e os espelhos que o motorista já domina.', mapping: [{ source: 'Do Scrum', target: 'Daily · Review · Retro', explanation: 'Mantém cadência humana e aprendizado.' }, { source: 'Do Kanban', target: 'WIP Limits · Fluxo Puxado · Lead Time', explanation: 'Elimina carry-over artificial de fim de Sprint.' }, { source: 'Gatilho (Trigger)', target: 'Reabastecimento Just-in-Time', explanation: 'Só planeja quando a fila "Ready" cai abaixo do limite.' }] }],
            firstPrinciples: [{ principle: 'Planeje sob demanda (Trigger Point), não por calendário artificial', explanation: 'Quando a coluna Ready cai para 3 cards, o time reabastece em 30 minutos.', whyItMatters: 'Corta reuniões longas de Planning.' }],
            problemContext: { theProblem: 'Times Scrum sofriam com carry-over todo fim de Sprint e demandas urgentes, mas tinham receio de abandonar todas as cadências de uma vez.', theOldWay: 'Forçar encerramento artificial de histórias a cada 14 dias.', theSolution: 'Adotar Scrumban: limites de WIP + fila Ready com gatilho de reabastecimento + manter Daily/Retro/Review sob cadência.', paradigmShift: 'De "correria artificial no Dia 10 da Sprint" para "fluxo constante com cadências leves".' },
            mechanics: [{ phase: '1. Configurar Scrumban em 3 Ajustes', description: '1) Defina WIP Limits nas colunas ativas; 2) Crie um **Order Point** (ex.: quando "Ready" cair para ≤ 3 cards, dispare sessão de 30 min de Replenishment); 3) Mantenha Daily diária e Retrospectiva quinzenal.', technicalDetails: 'Substitua Burndown/Velocity por **Throughput semanal + Lead Time P85**.', codeOrConfigExample: 'Ready (Trigger ≤ 3) → Dev (WIP 3) → Review (WIP 2) → Done | Daily 15m · Review/Retro quinzenal' }],
            practicalApplications: [{ scenario: 'Squad híbrida (50% novas features + 50% evoluções rápidas e bugs)', inputs: [{ name: 'Dor no Scrum', value: '45% de carry-over toda Sprint' }, { name: 'Com Scrumban', value: '0 carry-over artificial · Lead time caiu 35%' }], stepByStepExecution: [{ step: '1. Ativar Trigger', action: 'Trocaram Planning de 3h por Replenishment de 30m sempre que Ready ≤ 4.', result: '2,5h poupadas por ciclo' }], finalOutput: 'Fluxo fluido, zero stress de fechamento artificial e entregas contínuas!', businessImpact: 'Aumento de previsibilidade e satisfação do time.' }],
            pitfalls: [{ misconception: 'Scrumban significa "faço um pouco de Scrum e abandono o que dá trabalho" (ScrumBut).', reality: 'Scrumban é **mais disciplinado**, pois exige limites rígidos de WIP, políticas explícitas e acompanhamento real de fluxo!', howToAvoid: 'Meça Lead Time, Aging e cumpra rigorosamente os limites de WIP.' }],
            expertNuances: [{ nuance: 'Retrospectiva Orientada por Dados de Fluxo', scenario: 'Sem Sprint fechada, o que levar para a Retrospectiva?', expertApproach: 'Abra a Retro quinzenal com o gráfico de **Aging/Lead Time** das últimas 2 semanas: investiguem os 2 itens outliers (que demoraram mais) para remover bloqueios reais!' }],
            activeRecall: [{ question: 'O que é o "Trigger Point" (Ponto de Gatilho) no Scrumban?', hint: 'Substitui a Sprint Planning pesada.', answer: 'É o limite mínimo na coluna **Ready** (ex.: ≤ 3 itens) que dispara automaticamente uma sessão rápida de **Reabastecimento (Replenishment)** sob demanda.' }]
        })
    ];

    // 5. PO — MOD 3: BDD, Story Mapping & RICE
    window.ENSINA_TUDO_SUBTOPICS['po-mod-bdd-rice'] = [
        mkSub('sub-bdd', 'BDD (Given / When / Then)', '🧪', 'Alinhar negócio, dev e QA usando exemplos concretos testáveis antes de escrever uma linha de código.', {
            feynmanExplanation: { child: 'É combinar exatamente as regras do jogo com exemplos reais: "Se eu tenho 5 figurinhas (Dado), e troco 2 (Quando), eu fico com 3 (Então)" — assim ninguém discute depois!', teen: 'BDD transforma requisitos confusos em cenários Given/When/Then que todo mundo entende igual e que viram testes automatizados de verdade.', college: 'Behavior-Driven Development (Dan North) promove descoberta colaborativa (3 Amigos) formalizada em especificações executáveis Gherkin que eliminam ambiguidade entre domínio e código.', expert: 'BDD desloca a verificação de qualidade para a esquerda (Shift-Left): cenários concretos de caminho feliz, bordas e falhas funcionam simultaneamente como contrato de negócio, documentação viva e suíte de regressão.' },
            mentalModels: [{ title: 'Os 3 Amigos + Contrato Gherkin', analogy: 'Traduzir intenção para uma linguagem que negócio e computador lêem igual.', mapping: [{ source: 'Given (Dado que)', target: 'Estado Inicial', explanation: 'Contexto e pré-condições exatas.' }, { source: 'When (Quando)', target: 'Ação do Usuário', explanation: 'O evento que dispara a regra.' }, { source: 'Then (Então)', target: 'Resultado Observável', explanation: 'Prova testável sem ambiguidade.' }] }],
            firstPrinciples: [{ principle: 'Exemplos concretos destroem ambiguidade', explanation: 'Números e casos reais revelam exceções que texto genérico esconde.', whyItMatters: 'Corta 60%+ dos bugs de regra.' }],
            problemContext: { theProblem: 'Devs entregavam o que entenderam do texto e o PO dizia "não era bem isso que eu queria!".', theOldWay: 'Requisitos vagos ("o sistema deve validar o cupom adequadamente").', theSolution: 'Sessão de 15 min dos 3 Amigos escrevendo 3–5 cenários Given/When/Then concretos antes de codar.', paradigmShift: 'De "interpretação subjetiva" para "exemplos verificáveis compartilhados".' },
            mechanics: [{ phase: '1. Escrever BDD Completo (Feliz + Borda + Erro)', description: 'Sempre escreva ao menos 1 cenário de caminho feliz, 1 de limite/borda e 1 de erro esperado usando valores reais.', technicalDetails: 'Mantenha cada cenário focado em 1 único comportamento de negócio.', codeOrConfigExample: 'Given carrinho = R$ 100 e cupom "OFF20" expirado ontem\nWhen cliente aplica o cupom\nThen exibe "Cupom expirado" e mantém total = R$ 100' }],
            practicalApplications: [{ scenario: 'Regra de cálculo de frete grátis com 6 exceções regionais', inputs: [{ name: 'Antes', value: '5 bugs por Sprint em frete' }, { name: 'Depois', value: 'Tabela de exemplos BDD nos 3 Amigos' }], stepByStepExecution: [{ step: '1. 3 Amigos (15 min)', action: 'PO, Dev e QA escreveram 6 cenários concretos.', result: 'Zero dúvida de regra' }], finalOutput: 'Bugs de regra de frete caíram a zero já na primeira Sprint!', businessImpact: 'Retrabalho eliminado na origem.' }],
            pitfalls: [{ misconception: 'BDD é só escrever cliques de tela ("Quando clico no botão azul id=btn1").', reality: 'BDD descreve **comportamento de negócio**, nunca detalhes frágeis de UI!', howToAvoid: 'Escreva na linguagem do usuário/domínio ("Quando conclui pagamento com PIX").' }],
            expertNuances: [{ nuance: 'Scenario Outline (Tabela de Exemplos)', scenario: 'Regra tem 8 variações numéricas parecidas.', expertApproach: 'Use `Scenario Outline` com tabela `Examples:` — em 8 linhas você cobre todas as bordas de forma limpa e legível!' }],
            activeRecall: [{ question: 'Quais são os 3 blocos de um cenário BDD em Gherkin e quem participa da sua criação?', hint: '3 palavras + 3 papéis.', answer: '**Given (Dado que), When (Quando) e Then (Então)**, cocriados pelos **3 Amigos (PO/Negócio + Dev + QA)**.' }]
        }),

        mkSub('sub-story-mapping', 'User Story Mapping (Jeff Patton)', '🗺️', 'Mapa bidimensional da jornada do usuário para visualizar o todo e fatiar Releases/MVPs sem perder o contexto.', {
            feynmanExplanation: { child: 'Em vez de uma lista chata de 100 tarefas misturadas, você desenha a historinha em quadrinhos do usuário da esquerda para a direita e passa uma linha escolhendo o mínimo para a 1ª versão!', teen: 'Story Mapping coloca a jornada do cliente no topo (espinha dorsal) e pendura as features embaixo por prioridade — aí você traça uma linha horizontal e nasce o MVP perfeito!', college: 'Técnica visual bidimensional (Jeff Patton) onde o eixo horizontal representa o fluxo cronológico de atividades do usuário (backbone) e o eixo vertical ordena prioridade para fatiamento em releases incrementais.', expert: 'User Story Mapping combate a miopia de backlogs planos (flat backlogs), preservando coerência ponta a ponta da experiência enquanto força fatias verticais de valor real em cada release.' },
            mentalModels: [{ title: 'Mapa Rodoviário 2D vs. Lista Telefônica 1D', analogy: 'Num backlog plano você vê 100 itens soltos; no Story Map você vê a viagem inteira do usuário.', mapping: [{ source: 'Linha do Topo (Backbone)', target: 'Jornada do Usuário', explanation: 'Passos cronológicos de ponta a ponta.' }, { source: 'Eixo Vertical', target: 'Prioridade & Sofisticação', explanation: 'Essencial no topo; luxos embaixo.' }, { source: 'Linhas Horizontais', target: 'Fatiamento de Releases / MVP', explanation: 'Garante jornada completa desde a 1ª entrega.' }] }],
            firstPrinciples: [{ principle: 'MVP atravessa a jornada inteira de forma enxuta', explanation: 'Melhor entregar o carro simples andando do que só a roda perfeita.', whyItMatters: 'Entrega valor real na Release 1.' }],
            problemContext: { theProblem: 'Times trabalhavam meses em listas planas de Jira e descobriam na véspera do lançamento que faltava uma tela essencial da jornada.', theOldWay: 'Backlog vertical 1D sem visão da experiência do usuário.', theSolution: 'Construir User Story Map colaborativo e traçar linhas horizontais de Release 1 (MVP), Release 2 e Release 3.', paradigmShift: 'De "lista plana de tickets" para "mapa vivo da jornada do cliente".' },
            mechanics: [{ phase: '1. Montar Story Map em 4 Passos (90 min)', description: '1) Mapeie grandes atividades do usuário na linha 1 (esquerda → direita); 2) Detalhe passos na linha 2; 3) Pendure histórias abaixo por prioridade; 4) Trace a linha da Release 1 (MVP) cobrindo toda a jornada!', technicalDetails: 'Revise o mapa a cada Sprint Review riscando o entregue e ajustando as próximas fatias.', codeOrConfigExample: 'Backbone: [Descobrir] → [Escolher] → [Pagar] → [Acompanhar]\n--- Linha Release 1 (MVP): Busca simples + PIX + E-mail confirmação ---\n--- Linha Release 2: Filtros IA + Cartão + Push tempo real ---' }],
            practicalApplications: [{ scenario: 'Planejamento de novo app de agendamento de consultas', inputs: [{ name: 'Backlog Plano', value: '68 itens confusos' }, { name: 'Com Story Map', value: 'MVP de 14 histórias cobrindo a jornada inteira' }], stepByStepExecution: [{ step: '1. Mapear Jornada', action: 'Encontraram 2 lacunas críticas (cancelamento e lembrete) que não estavam na lista.', result: 'Falhas graves evitadas cedo' }], finalOutput: 'MVP lançado em 6 semanas com jornada completa e fluida!', businessImpact: 'Alinhamento instantâneo entre PO, UX, Devs e Diretoria.' }],
            pitfalls: [{ misconception: 'Fazer o Story Map uma vez no início e nunca mais abrir.', reality: 'Story Map é um artefato vivo que evolui conforme você aprende com usuários reais.', howToAvoid: 'Use o Story Map como mapa de navegação na Sprint Review!' }],
            expertNuances: [{ nuance: 'Walking Skeleton na Release 0', scenario: 'Arquitetura nova com alto risco de integração.', expertApproach: 'Trace uma fatia ultrafina (1 história por passo do backbone) como **Walking Skeleton** na Sprint 1 para validar toda a arquitetura de ponta a ponta em produção!' }],
            activeRecall: [{ question: 'O que representam os eixos horizontal e vertical em um User Story Map?', hint: 'Tempo da jornada × importância.', answer: 'O **eixo horizontal** mostra a **jornada cronológica do usuário** (backbone); o **eixo vertical** ordena as histórias por **prioridade**, permitindo traçar linhas horizontais de Releases/MVP.' }]
        }),

        mkSub('sub-rice', 'RICE Scoring (Reach · Impact · Confidence ÷ Effort)', '📊', 'Priorização quantitativa de produto combinando alcance real, impacto, nível de evidência e esforço.', {
            feynmanExplanation: { child: 'Para escolher qual melhoria fazer primeiro no parquinho, você vê quantas crianças vão usar (Alcance), o quanto elas vão gostar (Impacto), se você tem certeza disso (Confiança) e divide pelo trabalho que dá (Esforço)!', teen: 'RICE dá uma nota objetiva para ideias de produto: quem alcança muita gente, dá impacto grande, tem dado comprovando e custa pouco esforço vai pro topo!', college: 'Framework de priorização da Intercom (`(Reach × Impact × Confidence) ÷ Effort`) que penaliza ideias baseadas em achismo (via fator Confidence) e valoriza alto retorno por pessoa-mês.', expert: 'O grande diferencial do RICE frente a matrizes simples é o multiplicador **Confidence** (50% / 80% / 100%), que obriga ideias sem validação de Discovery a provar evidência antes de furar a fila.' },
            mentalModels: [{ title: 'O Filtro Anti-Achismo (Fator Confiança)', analogy: 'Uma ideia mirabolante sem dado real toma desconto de 50% até trazer evidência.', mapping: [{ source: 'Reach × Impact', target: 'Tamanho do Prêmio', explanation: 'Quantos usuários × força da mudança.' }, { source: 'Confidence (%)', target: 'Peso da Evidência', explanation: '100% dado real · 80% médio · 50% palpite.' }, { source: '÷ Effort', target: 'Custo em Pessoa-Mês', explanation: 'Favorece alto retorno por esforço.' }] }],
            firstPrinciples: [{ principle: 'Confiança penaliza palpite e premia Discovery', explanation: 'Sem dados, Confidence = 50% corta o score pela metade.', whyItMatters: 'Incentiva pesquisa antes de codar.' }],
            problemContext: { theProblem: 'Ideias barulhentas sem nenhuma evidência furavam a fila de melhorias que beneficiavam milhares de clientes.', theOldWay: 'Priorizar por carisma ou último pedido do cliente VIP.', theSolution: 'Calcular `(Reach × Impact × Confidence) ÷ Effort` com escala padronizada de Impact (0.25 a 3) e Confidence (50/80/100%).', paradigmShift: 'De "achismo de sala de reunião" para "evidência quantitativa comparável".' },
            mechanics: [{ phase: '1. Escala Padrão Intercom para RICE', description: 'Reach = usuários/trimestre; Impact = 3 (massivo), 2 (alto), 1 (médio), 0,5 (baixo), 0,25 (mínimo); Confidence = 100% (alto), 80% (médio), 50% (baixo); Effort = pessoas-mês (ou sprints).', technicalDetails: 'Baixe a planilha `Template_Priorizacao_ICE_RICE.xlsx` na aba Downloads do Product Owner!', codeOrConfigExample: 'Feature A: (2.000 × 2 × 0,80) ÷ 1,5 = 2.133 🏆\nFeature B (palpite): (5.000 × 3 × 0,50) ÷ 6 = 1.250 (Valide no Discovery antes!)' }],
            practicalApplications: [{ scenario: 'Priorização de 15 ideias de melhoria para o Q3 num app de 50 mil usuários', inputs: [{ name: 'Conflito', value: 'Vendas queria feature nichada; Produto queria melhoria de onboarding' }, { name: 'RICE', value: 'Onboarding = 3.200 vs. Nicho = 420' }], stepByStepExecution: [{ step: '1. Preencher Planilha', action: 'Usaram dados reais de Analytics para Reach e Discovery para Confidence.', result: 'Ranking irrefutável' }], finalOutput: 'Prioridade #1 gerou +18% de ativação em 3 semanas!', businessImpact: 'Alinhamento racional entre Vendas e Produto.' }],
            pitfalls: [{ misconception: 'RICE é uma lei absoluta que proíbe julgamento estratégico.', reality: 'RICE é um **balizador de conversa** — itens regulatórios, segurança ou dependências técnicas podem furar a fila com justificativa explícita.', howToAvoid: 'Use RICE para ordenar iniciativas de valor e trate compliance/segurança como faixas obrigatórias.' }],
            expertNuances: [{ nuance: 'RICE vs. WSJF: Qual escolher?', scenario: 'Dúvida recorrente entre PMs e Agile Coaches.', expertApproach: 'Use **RICE** em produtos digitais com muitos usuários mensuráveis (B2C/SaaS PLG); use **WSJF** em portfólios B2B/Enterprise onde **prazo regulatório / janela de mercado (Time Criticality)** pesa muito!' }],
            activeRecall: [{ question: 'Qual é o papel estratégico do fator "Confidence" na fórmula do RICE?', hint: 'Palpite vs. evidência.', answer: 'Penalizar ideias baseadas apenas em **intuição/achismo (50%)** frente a iniciativas validadas com **dados reais de Discovery/Analytics (80%–100%)**.' }]
        })
    ];

    // 6. AIDLC — MOD 2: Context Engineering, ACDD & Mutation Score
    window.ENSINA_TUDO_SUBTOPICS['aidlc-mod-acdd-mutation'] = [
        mkSub('sub-context-eng', 'Context Engineering', '🧠', 'Arquitetar com precisão o que o agente enxerga (regras, invariantes, arquivos e exemplos) para máxima inteligência por token.', {
            feynmanExplanation: { child: 'Antes de pedir ajuda a um amigo inteligente numa tarefa, você coloca na mesa dele só os livros certos e explica as 3 regras importantes — sem jogar uma pilha de revistas velhas!', teen: 'Context Engineering é muito mais que "escrever um prompt bonito": é preparar o mapa certo do projeto, regras curtas e só os arquivos da tarefa para a IA acertar de primeira.', college: 'Engenharia de Contexto projeta sistematicamente a janela de entrada do LLM (System Instructions, arquivos de convenção, escopo de código, exemplos few-shot e ferramentas) otimizando sinal sobre ruído.', expert: 'Como a atenção dos transformers degrada sob ruído e entropia histórica, Context Engineering determinístico é o principal multiplicador de qualidade em agentes autônomos.' },
            mentalModels: [{ title: 'Sinal vs. Ruído na Janela de Atenção', analogy: 'Mesa cirúrgica organizada só com os instrumentos daquela operação.', mapping: [{ source: 'Regras Permanentes', target: 'CLAUDE.md / Instruction File', explanation: 'Invariantes e comandos (< 150 linhas).' }, { source: 'Escopo da Tarefa', target: '3–8 Arquivos Exatos', explanation: 'Evita dump do repositório inteiro.' }, { source: 'Exemplos Reais', target: 'Few-Shot do Padrão da Squad', explanation: 'Garante consistência imediata.' }] }],
            firstPrinciples: [{ principle: 'Mais tokens ≠ mais inteligência', explanation: 'Excesso de ruído degrada atenção e multiplica custo.', whyItMatters: 'Menos contexto irrelevante gera melhor código.' }],
            problemContext: { theProblem: 'Agentes alucinavam padrões antigos e quebravam convenções do time mesmo usando modelos Frontier.', theOldWay: 'Prompts soltos de 2 linhas ou despejo cego de dezenas de arquivos.', theSolution: 'Curar Instruction File enxuto + fornecer apenas o escopo cirúrgico + exemplos reais.', paradigmShift: 'De "prompt engineering improvisado" para "arquitetura disciplinada de contexto".' },
            mechanics: [{ phase: '1. Os 4 Ingredientes do Contexto Perfeito', description: '1) Objetivo + Non-Goals; 2) Convenções vivas (`CLAUDE.md`); 3) Arquivos exatos do escopo; 4) Comando determinístico de verificação (teste/lint).', technicalDetails: 'Mantenha o contexto ativo abaixo de 50% da janela para máxima precisão.', codeOrConfigExample: 'Contexto = Spec (1 pág.) + CLAUDE.md (90 linhas) + 4 arquivos do módulo + comando `npm test`' }],
            practicalApplications: [{ scenario: 'Redução de retrabalho em PRs gerados por agentes', inputs: [{ name: 'Antes', value: '140K tokens · 45% acerto' }, { name: 'Depois', value: '22K tokens curados · 90% acerto' }], stepByStepExecution: [{ step: '1. Podar Contexto', action: 'Isolaram escopo por módulo + 1 exemplo de PR perfeito.', result: 'Acerto dobrou com 84% menos custo!' }], finalOutput: '90% de acerto já na primeira passada gastando 1/6 dos tokens!', businessImpact: 'Qualidade consistente em escala.' }],
            pitfalls: [{ misconception: 'Jogar toda a wiki da empresa no contexto melhora a resposta.', reality: 'Docs contraditórios e antigos confundem o modelo.', howToAvoid: 'Curadoria rigorosa: só inclua o que muda decisões reais da tarefa.' }],
            expertNuances: [{ nuance: 'Context Hygiene entre Tarefas', scenario: 'Sessão longa acumula 3 bugs antigos resolvidos.', expertApproach: 'Sempre limpe o contexto (`/clear`) ao trocar de tarefa para que erros passados não contaminem a próxima entrega!' }],
            activeRecall: [{ question: 'Qual é a diferença entre Prompt Engineering tradicional e Context Engineering?', hint: 'Frase isolada vs. sistema completo de entrada.', answer: 'Prompt Engineering foca na redação de uma pergunta; **Context Engineering** projeta todo o **ecossistema de informação** entregue ao agente (regras persistentes, escopo cirúrgico, exemplos, ferramentas e memória).' }]
        }),

        mkSub('sub-acdd', 'ACDD (Acceptance Criteria Driven Dev)', '✅', 'Usar critérios de aceite executáveis Given/When/Then como contrato antes da geração de código por IA.', {
            feynmanExplanation: { child: 'Antes do robô construir a ponte de Lego, você escreve 3 testes bem claros ("se passar o carrinho pesado, não pode cair") — aí o robô só termina quando passar nos 3!', teen: 'ACDD coloca os critérios de aceite Given/When/Then na frente do código: vira o mapa exato do que a IA tem que entregar e o teste que prova que funcionou.', college: 'Acceptance Criteria Driven Development alinha negócio e engenharia agêntica convertendo critérios comportamentais em provas automatizadas prévias à implementação.', expert: 'Em fluxos com IA, ACDD atua como o oráculo determinístico que ancora o loop agêntico ao comportamento real de negócio, eliminando drift de implementação.' },
            mentalModels: [{ title: 'Oráculo Executável antes do Código', analogy: 'A linha de chegada pintada no chão antes de dar a largada.', mapping: [{ source: 'Critério de Negócio', target: 'Given / When / Then', explanation: 'Claro para PO, QA e Agente.' }, { source: 'Teste Vermelho', target: 'Prova Antes do Código', explanation: 'Impede viés de confirmação.' }, { source: 'Teste Verde', target: 'Conclusão Objetiva', explanation: 'Evita "parece que funciona".' }] }],
            firstPrinciples: [{ principle: 'Critério vago gera código inventado pela IA', explanation: 'O modelo preenche cada brecha com suposições.', whyItMatters: 'ACDD fecha brechas antes do código.' }],
            problemContext: { theProblem: 'Agentes implementavam rápido mas erravam regras sutis e casos de borda.', theOldWay: 'Gerar código primeiro e testar manualmente no fim.', theSolution: 'Escrever cenários ACDD (feliz + bordas + erros), gerar testes falhando e só então liberar a IA para fazer passar.', paradigmShift: 'De "codar e torcer" para "especificar critérios executáveis e validar automaticamente".' },
            mechanics: [{ phase: '1. Loop ACDD com Agente', description: '1) PO/Dev fecha 4–6 cenários Given/When/Then; 2) Agente cria os testes (vermelho) e humano aprova as asserções; 3) Agente implementa até ficar verde.', technicalDetails: 'Nunca pule a revisão humana dos cenários de teste — eles são o contrato!', codeOrConfigExample: 'Given saldo = R$ 50 | When saque = R$ 80 | Then rejeita com erro INSUFFICIENT_FUNDS e saldo permanece R$ 50' }],
            practicalApplications: [{ scenario: 'Motor de regras de desconto progressivo com IA', inputs: [{ name: 'Cenários ACDD', value: '12 casos Given/When/Then' }, { name: 'Resultado', value: '0 bugs em homologação' }], stepByStepExecution: [{ step: '1. Fechar 12 Cenários', action: 'Incluíram arredondamento, cupom nulo e desconto máximo.', result: 'Agente convergiu em 2 iterações' }], finalOutput: 'Entrega em 1 tarde com 12/12 regras provadas automaticamente!', businessImpact: 'Revisão humana 2× mais rápida e segura.' }],
            pitfalls: [{ misconception: 'Deixar a IA inventar os critérios de aceite sem validação de negócio.', reality: 'A IA pode omitir exceções legais/fiscais críticas da sua empresa.', howToAvoid: 'Humanos aprovam os cenários ACDD; a IA acelera a automação deles.' }],
            expertNuances: [{ nuance: 'Bordas Explícitas (Zero, Negativo, Limite, Nulo)', scenario: 'Critérios só cobrem o caminho feliz.', expertApproach: 'Exija sempre pelo menos **2 cenários de borda/erro** em todo ACDD — é onde moram 80% dos bugs de produção!' }],
            activeRecall: [{ question: 'Por que devemos revisar os testes ACDD ANTES de a IA escrever o código de produção?', hint: 'Oráculo vs. viés de confirmação.', answer: 'Para garantir que os testes validam a **regra de negócio real** (e não confirmam os próprios bugs que a IA escreveria se gerasse código e testes juntos).' }]
        }),

        mkSub('sub-mutation-score', 'Mutation Score (Auditoria Real de Testes)', '🧬', 'Injetar bugs artificiais ("mutantes") no código para provar se a suíte de testes gerada por IA realmente pega defeitos.', {
            feynmanExplanation: { child: 'Para saber se o alarme da casa funciona de verdade, você tenta abrir a janela de mentirinha — se o alarme não tocar, ele só estava enfeitando!', teen: 'Code Coverage só mostra se o teste passou pela linha; Mutation Score sabota o código trocando > por < pra ver se o teste percebe e quebra!', college: 'Teste de mutação avalia a sensibilidade real de uma suíte injetando operadores de falha sintática (mutantes) e medindo a razão `Mutantes Mortos ÷ Mutantes Válidos`.', expert: 'Na era de testes gerados por LLM, Mutation Score incremental sobre o diff substitui line coverage como gate de confiabilidade, erradicando testes tautológicos sem asserções significativas.' },
            mentalModels: [{ title: 'Teste de Intrusão da Sua Própria Suíte', analogy: 'Cobertura olha se o guarda andou no corredor; Mutação testa se ele barra um invasor.', mapping: [{ source: 'Trocar `>=` por `>`', target: 'Mutante Injetado', explanation: 'Simula bug real sutil.' }, { source: 'Teste Falha (Vermelho)', target: 'Mutante Morto ✅', explanation: 'Sua suíte realmente protege aquela regra!' }, { source: 'Teste Continua Verde', target: 'Mutante Sobrevivente 🚨', explanation: 'Buraco cego nas asserções!' }] }],
            firstPrinciples: [{ principle: '100% de Line Coverage pode ter 20% de Mutation Score', explanation: 'Executar linha sem validar retorno é teatro de cobertura.', whyItMatters: 'Impede falsa sensação de segurança.' }],
            problemContext: { theProblem: 'IAs geravam testes com 95% de cobertura que passavam mesmo com cálculos financeiros invertidos.', theOldWay: 'Exigir apenas `% de cobertura de linhas` no CI.', theSolution: 'Rodar Mutation Testing incremental (`--since=main`) nos módulos de domínio exigindo ≥ 80% de Mutation Score.', paradigmShift: 'De "quantas linhas rodaram?" para "quantos bugs reais nossos testes conseguem matar?".' },
            mechanics: [{ phase: '1. Gate Incremental de Mutação no PR', description: 'Use Stryker (JS/TS), mutmut (Python) ou PIT (Java) rodando **apenas nos arquivos alterados** do núcleo de negócio no PR, exigindo ≥ 80% de mutantes mortos.', technicalDetails: 'Evite rodar em arquivos de UI/CSS/config; foque em regras de domínio.', codeOrConfigExample: 'npx stryker run --since=origin/main\n# Alvo domínio crítico: Mutation Score >= 80% ✅' }],
            practicalApplications: [{ scenario: 'Serviço de faturamento com 94% coverage mas bugs recorrentes', inputs: [{ name: 'Coverage', value: '94%' }, { name: 'Mutation Score Antes', value: '31% (69% de mutantes sobreviviam!)' }], stepByStepExecution: [{ step: '1. Inspecionar Sobreviventes', action: 'Descobriram 14 testes sem `expect` do valor calculado.', result: 'Reescreveram asserções -> 87% Mutation Score' }], finalOutput: 'Zero regressões no motor de faturamento nos 6 meses seguintes!', businessImpact: 'Qualidade blindada mesmo acelerando geração de código com IA.' }],
            pitfalls: [{ misconception: 'Tenho que atingir 100% de Mutation Score em todo o repositório.', reality: '100% é lento e sofre com mutantes equivalentes; **80%–85% no domínio crítico** é o padrão de classe mundial.', howToAvoid: 'Rode incrementalmente só no diff das regras de negócio.' }],
            expertNuances: [{ nuance: 'Mutação Manual em 10 Segundos', scenario: 'O projeto ainda não tem Stryker/mutmut configurado.', expertApproach: 'Faça manualmente no Code Review: **inverta um `if` ou troque `+` por `-` no código gerado pela IA e rode o teste** — se continuar verde, peça testes mais fortes!' }],
            activeRecall: [{ question: 'O que significa um "mutante sobrevivente" no Mutation Testing?', hint: 'O teste passou quando deveria falhar.', answer: 'Significa que **um bug artificial foi injetado no código e a suíte de testes continuou verde** — revelando uma lacuna real de asserção nos testes!' }]
        })
    ];
})();
