// Enriquecimento Caminho 2 (Fusão Enxuta do Ensina-Tudo v12 dentro do motor nativo do Portal)
// Contém: 1) Técnica de Feynman em 4 Níveis para o Drawer de Termos  2) Raio-X (O Porquê 2x2, Trade-offs, Casos de Falha e Lab Guiado)
(function () {
    window.AGILE_FEYNMAN_LEVELS = {
        'lei-de-little': {
            child: 'Imagine um escorregador: se 10 crianças tentarem descer juntas, ficam presas. Se descerem 2 de cada vez, todo mundo chega lá embaixo rapidinho!',
            teen: 'É igual abrir 20 abas de jogo e vídeo ao mesmo tempo no PC: tudo trava. Fechar as abas extras (WIP) faz você terminar cada coisa na metade do tempo.',
            college: 'Pela Lei de Little (Lead Time = WIP ÷ Throughput), reduzir o número de itens em andamento diminui linearmente o tempo médio de espera e entrega.',
            expert: 'Relação estacionária de teoria das filas (L = λ·W): sob fluxo estável, controlar WIP é a única alavanca direta imediata para comprimir a cauda longa do Cycle Time (p85/p95).'
        },
        'wip': {
            child: 'É decidir quantos brinquedos você pode espalhar na sala ao mesmo tempo antes de guardar um deles.',
            teen: 'É colocar um teto de missões ativas ao mesmo tempo: enquanto não terminar uma, você não começa outra nova.',
            college: 'Limite explícito de Work in Progress por etapa do fluxo que impede o sistema empurrado, reduz troca de contexto e força colaboração no gargalo.',
            expert: 'Sinal de acoplamento Pull (Kanban signal) que transforma filas implícitas em capacidade visível e aciona swarming imediato para estabilizar variância de vazão.'
        },
        'statik': {
            child: 'Antes de arrumar o quarto, você olha o que está mais bagunçado e o que mais te atrapalha para montar as caixas do jeito certo.',
            teen: 'É fazer um raio-X de como o time realmente trabalha e onde as tarefas travam, em vez de copiar o quadro pronto de outra equipe.',
            college: 'Systems Thinking Approach to Introducing Kanban: sequência estruturada de diagnóstico (propósito, insatisfações, demanda, capacidade, fluxo e políticas) para desenhar um sistema Kanban sob medida.',
            expert: 'Protocolo sistêmico de descoberta de serviço que alinha critérios de Fitness for Purpose, modelagem de demanda/capacidade e buffer columns antes do rollout evolutivo.'
        },
        'commitment-point': {
            child: 'No restaurante, é a hora em que o garçom confirma seu pedido para a cozinha — antes disso você só estava olhando o cardápio.',
            teen: 'É a linha no quadro onde uma ideia deixa de ser "talvez" e vira promessa real de entrega com relógio contando.',
            college: 'Fronteira explícita entre Upstream (opções descartáveis) e Downstream (execução comprometida), marcando o início oficial do Lead Time de compromisso.',
            expert: 'Ponto de decisão irreversível de alocação de capacidade (replenishment boundary) que separa gestão de opções de baixo custo da governança probabilística de SLE.'
        },
        'eficiencia-de-fluxo': {
            child: 'Se um bolo levou 10 minutos no forno mas ficou 50 minutos parado esperando alguém tirar da forma, ele só assou de verdade numa pequena parte do tempo!',
            teen: 'Mostra quanto tempo o time passou realmente fazendo a tarefa versus quanto tempo ela ficou mofando na fila esperando aprovação ou teste.',
            college: 'Razão Tempo Ativo ÷ Lead Time Total (%). Na maioria das empresas fica entre 10% e 25%, revelando que eliminar esperas gera muito mais ganho que acelerar execução.',
            expert: 'Indicador de desperdício de fila (Muda): correlacionado inversamente à utilização local excessiva (curva de Kingman); otimizar Flow Efficiency supera otimização local de recursos.'
        },
        'classes-de-servico': {
            child: 'Igual triagem no hospital: machucado grave passa na frente, consulta marcada entra no horário e o resto segue a fila certinha.',
            teen: 'Regras de cores no quadro que definem o que é emergência de verdade (máx. 1), o que tem data fixa, o que é normal e o que é manutenção preventiva.',
            college: 'Políticas explícitas de atendimento guiadas pelo perfil de Cost of Delay (Expedite, Data Fixa, Standard, Intangível) para equilibrar risco econômico e previsibilidade.',
            expert: 'Mecanismo de diferenciação de SLA/SLE por curva de Custo do Atraso (degrau, imediato, linear, cauda longa) com alocação explícita de capacidade contra colapso por Expedite.'
        },
        'monte-carlo': {
            child: 'É jogar um dado milhares de vezes no computador usando o que você já conseguiu fazer antes para saber qual a chance de terminar até sexta.',
            teen: 'Em vez de chutar uma data no escuro, o computador simula 10.000 futuros possíveis com base nas suas entregas reais e diz: "85% de chance até dia 20".',
            college: 'Simulação probabilística que reamostra o Throughput histórico real milhares de vezes para prever datas ou escopos com níveis de confiança objetivos (ex.: p85).',
            expert: 'Bootstrap não-paramétrico sobre a distribuição empírica de vazão semanal, eliminando viés de estimativa determinística e premissas falsas de normalidade estatística.'
        },
        'sle': {
            child: 'É avisar: "na maioria das vezes seu lanche fica pronto em até 15 minutos", olhando quanto tempo os outros lanches demoraram.',
            teen: 'Um prazo esperado realista baseado no histórico do time (ex.: 85% dos cards saem em até 9 dias), não uma promessa chutada.',
            college: 'Service Level Expectation: métrica probabilística (percentil + prazo, ex.: 85% em ≤ 9 dias) usada para alinhar expectativas e acionar alertas de Aging WIP.',
            expert: 'Fronteira empírica de previsibilidade derivada do percentil 85 do Cycle/Lead Time histórico, operando como gatilho de controle estatístico na Service Delivery Review.'
        },
        'aging-wip': {
            child: 'É olhar qual pão já está há mais tempo no forno para tirar antes que queime.',
            teen: 'Mostra quantos dias cada tarefa aberta já está envelhecendo no quadro para o time salvar ela antes de estourar o prazo.',
            college: 'Idade corrente dos itens ainda em andamento comparada ao SLE histórico — o principal indicador proativo para priorizar ações na Daily de fluxo.',
            expert: 'Métrica leading de controle de variância em tempo real: interceptar outliers na curva de envelhecimento antes da conclusão comprime diretamente a cauda longa do p85.'
        },
        'empirismo': {
            child: 'É provar a sopa enquanto cozinha para ver se falta sal, em vez de só descobrir quando todo mundo sentar na mesa.',
            teen: 'Decidir o próximo passo olhando o que realmente funcionou na prática, em vez de seguir cegamente um plano feito meses atrás.',
            college: 'Controle de processo baseado em evidência observada através de três pilares contínuos: Transparência, Inspeção e Adaptação.',
            expert: 'Epistemologia adaptativa para domínios complexos (Cynefin) onde relações causa-efeito só são verificáveis retrospectivamente via ciclos curtos de feedback.'
        },
        'dod': {
            child: 'É a listinha na porta do quarto conferindo se você guardou tudo, escovou os dentes e apagou a luz antes de dizer "terminei!".',
            teen: 'O selo oficial de qualidade do time: sem passar por todos os itens da lista (código revisado, testado e pronto), a tarefa NÃO conta como concluída.',
            college: 'Compromisso oficial do artefato Increment no Scrum Guide 2020: acordo formal de qualidade que garante transparência sobre o que é realmente utilizável.',
            expert: 'Contrato de qualidade não negociável que impede acúmulo silencioso de débito técnico e trabalho oculto (undone work) entre desenvolvimento e produção.'
        },
        'zombie-scrum': {
            child: 'É um boneco de robô que anda e faz barulho, mas por dentro está sem pilha — parece vivo, mas não faz nada de verdade.',
            teen: 'Fazer todas as reuniões do Scrum (Daily, Planning, Retro) no piloto automático, mas sem entregar valor real nem melhorar nada no time.',
            college: 'Anti-padrão onde a forma mecânica dos eventos é mantida sem empirismo, autonomia, feedback de stakeholders ou entregas prontas atendendo a DoD.',
            expert: 'Disfunção sistêmica caracterizada por desconexão com clientes reais, mini-cascata intra-Sprint, WIP não controlado e ausência de ciclos reais de inspeção-adaptação.'
        }
    };

    // Fallback inteligente de Feynman em 4 níveis para qualquer outro termo do glossário
    window.getFeynmanForTerm = function (item) {
        if (!item) return null;
        if (window.AGILE_FEYNMAN_LEVELS[item.id]) return window.AGILE_FEYNMAN_LEVELS[item.id];
        return {
            child: item.fixation || item.simple,
            teen: item.simple,
            college: `${item.simple} Na prática: ${(item.steps && item.steps[0]) || ''}`,
            expert: `${item.simple} Ponto de atenção sênior: evite o anti-padrão clássico — ${item.pitfall}`
        };
    };

    // Raio-X Enxuto (4 abas do Ensina-Tudo v12 dentro do layout nativo do Kanban!)
    const CORE_BLOCKS = {
        fluxo: {
            title: 'Fluxo Puxado, Limite de WIP & Lei de Little',
            why: {
                problem: 'Times trabalhavam 100% ocupados, mas entregas simples levavam semanas por causa de filas ocultas e troca de contexto.',
                oldWay: 'Empurrar mais tarefas para "ninguém ficar parado" e cobrar horas individuais.',
                solution: 'Limitar o WIP em cada coluna e operar em Sistema Puxado (Walk the Board da direita para a esquerda).',
                shift: 'Sair de "Eficiência de Recursos (ocupação)" para "Eficiência de Fluxo (entrega rápida e previsível)".'
            },
            tradeoffs: [
                { factor: 'WIP Apertado (≤1/pessoa)', pro: 'Fluxo rápido, swarming natural e bloqueios visíveis no mesmo dia.', con: 'Exige maturidade da gestão para não confundir folga pontual com ociosidade.' },
                { factor: 'WIP Sem Limite', pro: 'Sensação ilusória de todo mundo estar sempre "ocupado".', con: 'Lead Time explode, retrabalho cresce e previsibilidade desaparece.' }
            ],
            failures: [
                { scenario: 'WIP configurado no Jira, mas furado toda semana por pedidos "rapidinhos".', cause: 'Falta de Políticas Explícitas combinadas com stakeholders.', fix: 'Regra visível: entrou 1 item com a coluna cheia? Outro precisa sair ou pausar.' },
                { scenario: 'WIP limitado só em Dev enquanto QA/Revisão acumula 14 cards.', cause: 'Otimização local empurrando fila para a etapa seguinte.', fix: 'Limitar WIP também nas colunas de Revisão/QA e ativar swarming.' }
            ],
            lab: {
                scenario: 'Squad de Pagamentos (6 pessoas) cortando Lead Time de 4 semanas para 8,5 dias',
                inputs: ['WIP Inicial: 16 cards', 'Throughput: 4/sem', 'Lead Time Inicial: 4,0 sem'],
                steps: [
                    { step: '1. Congelar Entrada', action: 'Pausaram novas puxadas até finalizar 8 cards quase prontos.', result: 'WIP 16 → 8' },
                    { step: '2. Limite WIP = 6', action: 'Definiram teto WIP=6 no Downstream (máx. 2 em Review/QA).', result: 'Swarming ativo' },
                    { step: '3. Medir na Semana 4', action: 'Recalcularam vazão real após eliminar multitarefa.', result: 'Throughput → 5/sem' }
                ],
                output: 'Novo Lead Time = 6 ÷ 5 = 1,2 sem (~8,5 dias) · Redução de 69% no prazo!',
                impact: 'Mesmo time, zero hora extra e previsibilidade validada com o negócio.'
            }
        },
        statik: {
            title: 'STATIK, Upstream/Downstream & Eficiência de Fluxo',
            why: {
                problem: 'Quadros Kanban copiados de outros times eram abandonados em 60 dias por não refletirem a realidade nem revelarem filas.',
                oldWay: 'Criar 3 colunas genéricas ("To Do / Doing / Done") sem mapear filas de espera.',
                solution: 'Rodar o workshop STATIK com o time, separar Upstream (Opções) do Downstream (Compromisso) e expor filas.',
                shift: 'De "instalar um quadro de post-its" para "desenhar um sistema de fluxo sob medida".'
            },
            tradeoffs: [
                { factor: 'Colunas Fazendo / Pronto', pro: 'Expõe exatamente onde os cards ficam parados (Eficiência de Fluxo).', con: 'Exige 15 min de alinhamento inicial para não parecer complexo.' },
                { factor: 'Upstream Separado', pro: 'Permite descartar ideias fracas cedo sem desperdiçar código.', con: 'Exige disciplina do SRM/PO no Replenishment.' }
            ],
            failures: [
                { scenario: 'Quadro copiado de outro departamento abandonado em 2 meses.', cause: 'Pulou o STATIK — não resolvia as insatisfações reais do time.', fix: 'Facilitar STATIK em 2h com quem pede e quem executa.' },
                { scenario: 'Backlog com 300 itens todos "comprometidos" há meses.', cause: 'Sem linha explícita de Commitment Point separando Opções de Compromisso.', fix: 'Cravar linha do Commitment Point e limitar fila de opções no Upstream.' }
            ],
            lab: {
                scenario: 'Case Real Encoparts — Eficiência de Fluxo de 34% para 67% em 2 meses',
                inputs: ['Tempo Ativo: 5 dias', 'Espera/Bloqueios: 9,7 dias', 'Eficiência Inicial: 34%'],
                steps: [
                    { step: '1. Workshop STATIK', action: 'Mapearam filas ocultas de espera e dependências externas.', result: 'Gargalo real exposto' },
                    { step: '2. WIP + Blocker Clustering', action: 'Limitaram filas e atacaram os 2 maiores motivos de bloqueio.', result: 'Espera caiu p/ 2,5d' },
                    { step: '3. Service Delivery Review', action: 'Ajustaram critérios de entrada no Commitment Point.', result: 'Zero retrabalho entrada' }
                ],
                output: 'Eficiência de Fluxo saltou para 66,7% (5 ÷ 7,5 dias) em 60 dias!',
                impact: 'Prazo cortado quase pela metade com a mesma equipe.'
            }
        },
        classes: {
            title: 'Classes de Serviço, Cost of Delay & Previsibilidade (SLE/Monte Carlo)',
            why: {
                problem: 'Toda área gritava "urgente" furando a fila, enquanto previsões baseadas em chute ou média atrasavam metade das vezes.',
                oldWay: 'Chutar datas otimistas em horas e aceitar 4 urgências simultâneas.',
                solution: 'Implantar 4 Classes de Serviço (máx. 1 Expedite) + comunicar prazos via SLE (p85) e Simulação Monte Carlo.',
                shift: 'De "promessas determinísticas no grito" para "gestão probabilística de risco com regras claras".'
            },
            tradeoffs: [
                { factor: 'Máx. 1 Expedite no Quadro', pro: 'Incidente real sai em horas sem destruir o Lead Time do restante.', con: 'Exige coragem para perguntar: "qual Expedite vamos pausar?"' },
                { factor: 'Previsão p85 (Monte Carlo)', pro: 'Alta credibilidade (acerta 85% das vezes).', con: 'Parece menos otimista que um chute de 50% na 1ª conversa.' }
            ],
            failures: [
                { scenario: 'Metade do backlog virou Expedite no mesmo mês.', cause: 'Ausência de critério econômico de Cost of Delay e de teto WIP=1 na raia.', fix: 'Exigir impacto mensurável e limite rígido de 1 Expedite ativo.' },
                { scenario: 'Release de 24 itens prometida pela melhor semana histórica atrasou 3 semanas.', cause: 'Ignorou a variância real do Throughput.', fix: 'Rodar Monte Carlo sobre as últimas 8–12 semanas e negociar no p85.' }
            ],
            lab: {
                scenario: 'Prevendo 24 itens do Novo Onboarding sem chute de horas',
                inputs: ['Escopo: 24 itens', 'Throughput 8 sem: [2,4,3,5,3,4,2,5]', 'SLE Individual: 9 dias'],
                steps: [
                    { step: '1. Validar Granularidade', action: 'Conferiram se os 24 itens têm porte similar ao histórico.', result: 'Amostra confiável' },
                    { step: '2. Simular Monte Carlo', action: 'Rodaram 10.000 sorteios de semanas reais do histórico.', result: 'p50: 7s · p85: 8s' },
                    { step: '3. Proteger Expedite', action: 'Mostraram que 2 Expedites empurrariam p85 para 10 semanas.', result: 'Foco blindado!' }
                ],
                output: 'Previsão comunicada: 85% de confiança de entrega em até 8 semanas.',
                impact: 'Liderança confiou nos dados e parou de interromper a equipe.'
            }
        }
    };

    window.getKanbanRaioXForTopic = function (skillId) {
        if (!skillId) return CORE_BLOCKS.fluxo;
        if (['s-kanban-statik', 's-kanban-upstream', 's-kanban-casos', 's-kanban-agendas'].includes(skillId)) return CORE_BLOCKS.statik;
        if (['s-kanban-classes', 's-kanban-previsao', 's-kanban-escala'].includes(skillId)) return CORE_BLOCKS.classes;
        return CORE_BLOCKS.fluxo;
    };
})();
