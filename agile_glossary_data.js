// Base Curada do Glossário Vivo de Agilidade — Estrutura "Entenda → Fixe → Execute Passo a Passo"
// Escopo inicial focado em Scrum Guide 2020 + Agilidade & Fluxo (expansível para todo o portal)
(function () {
    window.AGILE_GLOSSARY = [
        // 1. SCRUM & EMPIRISMO
        {
            id: 'empirismo',
            term: 'Empirismo',
            aliases: ['Empírico', 'Empírica', 'Controle de Processo Empírico'],
            category: 'Scrum & Empirismo',
            simple: 'Tomar decisões com base no que realmente foi observado na prática, em vez de adivinhar o futuro num plano rígido.',
            fixation: 'Analogia do GPS: você não dirige 500 km de olhos fechados seguindo um papel; você olha a estrada a cada curva (Inspeção) e ajusta o volante (Adaptação).',
            steps: [
                'Torne o progresso atual 100% visível no quadro (sem esconder atrasos).',
                'Inspecione o trabalho pronto (não slides) a cada fim de ciclo curto.',
                'Decida 1 ajuste concreto no produto ou no processo para a próxima Sprint.'
            ],
            pitfall: 'Fazer todas as cerimônias do Scrum mas nunca mudar o plano ou o backlog com base no que foi descoberto.',
            labId: 'scrum-health'
        },
        {
            id: 'transparencia',
            term: 'Transparência',
            aliases: ['Transparente'],
            category: 'Scrum & Empirismo',
            simple: 'Deixar o trabalho, os critérios de pronto e os problemas visíveis e entendidos da mesma forma por quem faz e por quem recebe.',
            fixation: 'Sem transparência, a inspeção é cega. É como dirigir com o para-brisa embaçado: você até olha, mas decide errado.',
            steps: [
                'Combine com o time uma linguagem comum e uma Definition of Done visível.',
                'Mantenha o quadro atualizado diariamente refletindo a realidade (inclusive bloqueios).',
                'Evite status "90% pronto" — um item só conta como pronto quando atende a DoD.'
            ],
            pitfall: 'Criar dois relatórios diferentes: um "bonito" para a diretoria e outro real para o time.'
        },
        {
            id: 'inspecao',
            term: 'Inspeção',
            aliases: ['Inspecionar', 'Inspeções'],
            category: 'Scrum & Empirismo',
            simple: 'Checar com frequência os artefatos e o progresso rumo à meta para detectar desvios antes que virem problemas caros.',
            fixation: 'Pense no piloto checando o painel do avião a cada minuto: detectar 2 graus de desvio cedo custa quase nada corrigir.',
            steps: [
                'Use os 5 eventos do Scrum como pontos naturais de inspeção (evitando reuniões extras).',
                'Na Daily, inspecione o quadro da direita para a esquerda rumo ao Sprint Goal.',
                'Na Review, inspecione software/entrega real funcionando, nunca apenas apresentação.'
            ],
            pitfall: 'Inspecionar para caçar culpados — isso faz o time esconder problemas e destrói a transparência.'
        },
        {
            id: 'adaptacao',
            term: 'Adaptação',
            aliases: ['Adaptar', 'Adaptativo', 'Adaptativas'],
            category: 'Scrum & Empirismo',
            simple: 'Ajustar imediatamente o produto ou a forma de trabalhar assim que a inspeção mostra um desvio fora do aceitável.',
            fixation: 'Inspeção sem adaptação é só teatro: descobrir que o barco tem um furo e não tapar o buraco não salva ninguém.',
            steps: [
                'Ao notar risco ao Sprint Goal na Daily, replaneje o dia em conjunto imediatamente.',
                'Na Review, reordene o Product Backlog com base no feedback real dos stakeholders.',
                'Na Retrospectiva, escolha 1 melhoria pequena com dono e leve para a próxima Sprint.'
            ],
            pitfall: 'Esperar o fim do projeto ou uma aprovação burocrática de semanas para corrigir algo óbvio.'
        },
        {
            id: 'framework',
            term: 'Framework',
            aliases: ['Framework leve'],
            category: 'Scrum & Empirismo',
            simple: 'Uma moldura mínima de regras que dá estrutura sem engessar, deixando espaço para o time encaixar suas próprias técnicas.',
            fixation: 'Analogia da casa: o framework é a fundação e as paredes estruturais; os móveis e a decoração (BDD, Kanban, XP, métricas) você escolhe conforme sua realidade.',
            steps: [
                'Respeite o núcleo mínimo do Scrum (3 papéis, 5 eventos, 3 artefatos e 3 compromissos).',
                'Acople práticas técnicas complementares (ex.: CI/CD, BDD, Limite de WIP) onde o time tiver dor.',
                'Evite inventar burocracia extra achando que "mais regras = mais agilidade".'
            ],
            pitfall: 'Tratar Scrum como uma metodologia rígida que diz exatamente qual ferramenta usar ou como codar.'
        },
        {
            id: 'scrum-team',
            term: 'Scrum Team',
            aliases: ['Time Scrum'],
            category: 'Scrum & Empirismo',
            simple: 'Uma única equipe coesa, multifuncional e sem hierarquia interna (até 10 pessoas) formada por PO, Scrum Master e Developers.',
            fixation: 'Virada 2020: acabou o "nós (devs) vs. eles (PO)". Agora é 1 único time jogando no mesmo ataque para atingir o Product Goal.',
            steps: [
                'Garanta que o time tenha todas as habilidades necessárias para entregar valor sem depender de 5 outras áreas.',
                'Mantenha o tamanho enxuto (idealmente até 10 pessoas); se crescer demais, divida em dois times focados.',
                'Compartilhe a responsabilidade pelo resultado de ponta a ponta entre PO, SM e Developers.'
            ],
            pitfall: 'Separar PO e QA como áreas externas ao time, criando muros de "joguei por cima do muro".'
        },
        {
            id: 'auto-gerenciavel',
            term: 'Auto-gerenciável',
            aliases: ['Auto-gerenciáveis', 'Autogestão', 'Auto-organizável'],
            category: 'Scrum & Empirismo',
            simple: 'O próprio time decide internamente quem faz o quê, quando e como entregar o objetivo da Sprint, sem microgerenciamento.',
            fixation: 'Em 2017 era "auto-organizável" (como fazer); em 2020 subiu para "auto-gerenciável" (quem, o quê e como dentro da Sprint).',
            steps: [
                'Dê clareza total sobre o "Por quê" (Sprint Goal) e os limites de qualidade (DoD).',
                'Deixe os Developers puxarem e dividirem as tarefas do Sprint Backlog em vez de o gestor distribuir.',
                'Use acordos explícitos do time para resolver conflitos e decisões técnicas.'
            ],
            pitfall: 'Confundir autogestão com "cada um faz o que quiser sem meta, sem prazo e sem alinhamento".'
        },
        {
            id: 'product-owner',
            term: 'Product Owner',
            aliases: ['PO'],
            category: 'Scrum & Empirismo',
            simple: 'A pessoa única responsável por maximizar o valor do produto resultante do trabalho do Scrum Team e ordenar o Product Backlog.',
            fixation: 'PO é UMA pessoa física (não comitê!). Ele representa a voz do negócio e do cliente e decide o que vale mais fazer agora.',
            steps: [
                'Defina e comunique claramente o Product Goal para o time e stakeholders.',
                'Mantenha o topo do Product Backlog ordenado por valor, risco e aprendizado.',
                'Participe da Planning e da Review ajustando prioridades com base em evidência real.'
            ],
            pitfall: 'Transformar o PO em um "tirador de pedidos" sem autonomia para dizer "não" ou reordenar demandas.'
        },
        {
            id: 'scrum-master',
            term: 'Scrum Master',
            aliases: ['SM'],
            category: 'Scrum & Empirismo',
            simple: 'Líder servidor responsável pela eficácia do Scrum Team, removendo impedimentos e ajudando o time e a empresa a praticarem agilidade real.',
            fixation: 'Não é chefe nem secretário de ata: pense num técnico de esportes que melhora o jogo do time e tira pedras do caminho.',
            steps: [
                'Observe onde o fluxo trava (impedimentos organizacionais, falta de clareza, WIP alto) e atue na causa raiz.',
                'Facilite eventos quando necessário, ensinando o time a conduzi-los com autonomia.',
                'Eduque gestores e stakeholders para respeitarem o Product Owner e o foco da Sprint.'
            ],
            pitfall: 'Virar "babá de Jira" que só cobra status na Daily e move post-its pelos outros.'
        },
        {
            id: 'developers',
            term: 'Developers',
            aliases: ['Desenvolvedores'],
            category: 'Scrum & Empirismo',
            simple: 'Todas as pessoas do Scrum Team que criam qualquer aspecto do Incremento utilizável (programação, QA, UX, dados, negócios).',
            fixation: '"Developer" no Scrum não significa só quem escreve código — é qualquer especialista que constrói o produto.',
            steps: [
                'Crie o plano técnico do Sprint Backlog na Planning.',
                'Incorpore a qualidade (DoD) em cada entrega sem terceirizar testes para o último dia.',
                'Conduza a Daily Scrum todos os dias adaptando o plano para alcançar o Sprint Goal.'
            ],
            pitfall: 'Achar que QA, UX ou Analista não são Developers e deixá-los fora da Daily ou da Planning.'
        },
        {
            id: 'product-backlog',
            term: 'Product Backlog',
            aliases: ['Backlog do Produto'],
            category: 'Scrum & Empirismo',
            simple: 'A fonte única, viva e ordenada de tudo o que pode ser necessário para evoluir o produto.',
            fixation: 'Não é uma lista congelada de desejos nem cemitério de ideias: os itens do topo são pequenos e claros; os do fundo são grandes e abertos.',
            steps: [
                'Ordene do topo para baixo combinando valor de negócio, urgência e risco técnico.',
                'Garanta que os próximos 1–2 ciclos estejam refinados e compreendidos pelo time.',
                'Faça limpeza periódica removendo itens obsoletos que nunca serão priorizados.'
            ],
            pitfall: 'Deixar o backlog crescer para 400 itens desatualizados sem nenhuma ordem clara de valor.'
        },
        {
            id: 'product-goal',
            term: 'Product Goal',
            aliases: ['Meta do Produto'],
            category: 'Scrum & Empirismo',
            simple: 'O objetivo de médio/longo prazo que descreve o estado futuro desejado do produto — o compromisso oficial do Product Backlog.',
            fixation: 'É a estrela-guia do produto: cada Sprint é um degrau concreto rumo a esse objetivo (um de cada vez!).',
            steps: [
                'Escreva o Product Goal em 1–2 frases orientadas a resultado para o cliente/negócio.',
                'Deixe-o visível no topo do Product Backlog para orientar o que entra e o que fica fora.',
                'Ao atingir ou abandonar esse objetivo, defina claramente o próximo.'
            ],
            pitfall: 'Não ter Product Goal e transformar o backlog em uma lista aleatória de pedidos de áreas diferentes.'
        },
        {
            id: 'sprint-backlog',
            term: 'Sprint Backlog',
            aliases: ['Backlog da Sprint'],
            category: 'Scrum & Empirismo',
            simple: 'O plano vivo dos Developers para a Sprint: junta o Por quê (Sprint Goal), o O quê (itens selecionados) e o Como (plano de entrega).',
            fixation: 'Pense no mapa tático do jogo da semana: pertence aos Developers e muda todos os dias conforme aprendem mais.',
            steps: [
                'Coloque o Sprint Goal em destaque no topo do quadro da Sprint.',
                'Quebre os itens selecionados em passos práticos apenas o suficiente para começar com clareza.',
                'Atualize o plano diariamente na Daily conforme novos detalhes surgem.'
            ],
            pitfall: 'Tratar o Sprint Backlog como contrato imutável de tarefas onde ninguém pode adaptar o "como".'
        },
        {
            id: 'sprint-goal',
            term: 'Sprint Goal',
            aliases: ['Meta da Sprint'],
            category: 'Scrum & Empirismo',
            simple: 'O único objetivo coerente da Sprint que dá propósito ao time e guia decisões quando surge um imprevisto — compromisso do Sprint Backlog.',
            fixation: 'Se a Sprint fosse um episódio de série, o Sprint Goal seria o título do episódio (nunca "fazer 14 tickets aleatórios").',
            steps: [
                'Defina o Sprint Goal na 1ª parte da Planning (Tópico 1: Por quê esta Sprint vale a pena?).',
                'Valide se qualquer pessoa do time consegue explicá-lo em 1 frase simples.',
                'Se surgir imprevisto técnico, negocie escopo preservando o Sprint Goal.'
            ],
            pitfall: 'Usar metas genéricas como "entregar todos os itens selecionados" — isso não ajuda o time a priorizar nada.',
            labId: 'scrum-health'
        },
        {
            id: 'increment',
            term: 'Increment',
            aliases: ['Incremento', 'Incrementos'],
            category: 'Scrum & Empirismo',
            simple: 'Um degrau concreto, utilizável e verificado rumo ao Product Goal, que atende 100% da Definition of Done.',
            fixation: 'Não é "código quase pronto na máquina do dev": é uma fatia real de valor que já poderia ir para a mão do cliente.',
            steps: [
                'Integre e valide cada item contra a Definition of Done ao longo da Sprint (não só no último dia).',
                'Lembre que múltiplos Incrementos podem nascer dentro da mesma Sprint.',
                'Mostre apenas Incrementos verdadeiramente prontos na Sprint Review.'
            ],
            pitfall: 'Apresentar mockups ou código sem teste na Review chamando de Incremento concluído.'
        },
        {
            id: 'dod',
            term: 'Definition of Done',
            aliases: ['DoD', 'Definição de Pronto'],
            category: 'Scrum & Empirismo',
            simple: 'O acordo formal de qualidade que define tudo o que um item precisa cumprir para ser considerado um Incremento utilizável.',
            fixation: 'É o "selo de qualidade" do time: sem passar por ele, o carro não sai da fábrica. É o compromisso oficial do Incremento.',
            steps: [
                'Liste 5–8 critérios objetivos (ex.: code review, testes automatizados, critério de aceite validado, sem bugs críticos, documentação/deploy).',
                'Deixe a DoD colada ao lado da coluna "Concluído" do quadro.',
                'Evolua a DoD nas Retrospectivas sempre que um defeito escapar para produção.'
            ],
            pitfall: 'Ter uma DoD bonita no papel mas abrir exceção toda sexta-feira para "bater a meta" da Sprint.',
            labId: 'scrum-health'
        },
        {
            id: 'dor',
            term: 'Definition of Ready',
            aliases: ['DoR', 'Definição de Preparado'],
            category: 'Scrum & Empirismo',
            simple: 'Acordo prático (complementar ao Scrum) dos requisitos mínimos que um item precisa ter antes de entrar na Sprint para evitar surpresas.',
            fixation: 'Analogia da cozinha (mise en place): antes de acender o fogão (Sprint), os ingredientes já estão lavados e picados.',
            steps: [
                'Combine 4–5 sinais de prontidão (ex.: objetivo claro, critérios de aceite escritos, dependências mapeadas, cabe dentro da Sprint).',
                'Use o Refinamento para preparar os itens do topo antes da Planning.',
                'Trate a DoR como guia de conversa — nunca como burocracia para recusar trabalho.'
            ],
            pitfall: 'Usar a DoR como "muro burocrático" travando o time em vez de colaborar com o PO para esclarecer o item.',
            labId: 'story-checker'
        },
        {
            id: 'the-sprint',
            term: 'The Sprint',
            aliases: ['Sprint', 'Sprints'],
            category: 'Scrum & Empirismo',
            simple: 'O coração do Scrum: um ciclo fixo de até 1 mês que contém todos os outros eventos e transforma ideias em valor.',
            fixation: 'Bate como um metrônomo: assim que uma Sprint termina, a próxima começa imediatamente, criando ritmo previsível.',
            steps: [
                'Escolha uma duração fixa curta (mais comum: 2 semanas) e mantenha estável para gerar previsibilidade.',
                'Proteja o Sprint Goal contra mudanças que o ameacem durante o ciclo.',
                'Se o Sprint Goal ficar obsoleto, apenas o Product Owner tem autoridade para cancelar a Sprint.'
            ],
            pitfall: 'Criar "Sprint 0" de meses só de documentação ou "Sprint de estabilização/testes" separada.'
        },
        {
            id: 'timebox',
            term: 'Timebox',
            aliases: ['Timeboxes', 'Time-box'],
            category: 'Scrum & Empirismo',
            simple: 'Duração máxima fixa para um evento ou atividade, criada para gerar foco, evitar reuniões infinitas e forçar decisões objetivas.',
            fixation: 'Timebox é TETO máximo, não obrigação de gastar tudo: se a Planning resolveu tudo bem em 2h, acabou!',
            steps: [
                'Deixe um cronômetro visível no início de cada evento (Planning ≤8h, Daily 15m, Review ≤4h, Retro ≤3h para 1 mês).',
                'Em Sprints de 2 semanas, reduza proporcionalmente Planning/Review/Retro — mantendo a Daily sempre em 15 min.',
                'Se um assunto estourar o timebox da Daily, estacione-o para uma conversa logo depois só com os envolvidos.'
            ],
            pitfall: 'Deixar a Daily virar reunião técnica de 45 minutos prendendo todo o time.'
        },
        {
            id: 'sprint-planning',
            term: 'Sprint Planning',
            aliases: ['Planning', 'Planejamento da Sprint'],
            category: 'Scrum & Empirismo',
            simple: 'Evento que abre a Sprint respondendo 3 perguntas: Por quê ela é valiosa (Sprint Goal), O quê pode ser feito e Como será feito.',
            fixation: 'Regra 3 perguntas (Por quê → O quê → Como): começar pelo "Por quê" evita puxar tarefas desconexas.',
            steps: [
                'Tópico 1 (Por quê): PO apresenta objetivo de negócio e o time co-cria o Sprint Goal.',
                'Tópico 2 (O quê): Developers selecionam itens do Product Backlog que cabem na capacidade real.',
                'Tópico 3 (Como): Developers decompõem os primeiros itens em plano prático no Sprint Backlog.'
            ],
            pitfall: 'Chegar na Planning com itens crus e gastar 4 horas escrevendo requisitos do zero.'
        },
        {
            id: 'daily-scrum',
            term: 'Daily Scrum',
            aliases: ['Daily'],
            category: 'Scrum & Empirismo',
            simple: 'Reunião rápida de 15 minutos fixos dos Developers para inspecionar o avanço rumo ao Sprint Goal e ajustar o plano das próximas 24 horas.',
            fixation: 'Daily NÃO é prestação de contas para chefe — é o "alinhamento de vestiário" dos jogadores para fechar cards hoje!',
            steps: [
                'Faça sempre no mesmo horário e local (15 min cravados).',
                'Olhe o quadro da direita para a esquerda (Walk the Board), focando nos itens mais perto de concluir.',
                'Saia com bloqueios visíveis e combinações de pareamento/ajuda para o dia.'
            ],
            pitfall: 'Transformar a Daily em fila robótica de "ontem fiz X, hoje vou fazer Y" falando para o gestor/SM.',
            labId: 'scrum-health'
        },
        {
            id: 'walk-the-board',
            term: 'Walk the Board',
            aliases: ['Direita para a Esquerda', 'Direita para Esquerda'],
            category: 'Facilitação & Pessoas',
            simple: 'Técnica de conduzir a Daily olhando os cartões do quadro da coluna mais próxima de "Concluído" até "A Fazer", em vez de falar por pessoa.',
            fixation: 'Lema: "Pare de começar e comece a terminar!" Focar no que está quase pronto entrega valor muito mais cedo.',
            steps: [
                'Comece pela coluna de Revisão/Testes e pergunte: "O que falta para fecharmos este item hoje?"',
                'Passe para "Em Progresso" identificando itens parados há mais de 2 dias ou bloqueados.',
                'Só olhe "A Fazer" se houver capacidade livre ou risco ao Sprint Goal.'
            ],
            pitfall: 'Pular direto para "quem pega tarefa nova?" enquanto 5 cards estão esperando code review.'
        },
        {
            id: 'sprint-review',
            term: 'Sprint Review',
            aliases: ['Review'],
            category: 'Scrum & Empirismo',
            simple: 'Sessão de trabalho colaborativa no fim da Sprint para inspecionar o Incremento real com stakeholders e adaptar o Product Backlog.',
            fixation: 'Não é "show de slides" nem auditoria de cobrança: é uma sessão de feedback vivo sobre produto funcionando.',
            steps: [
                'Comece relembrando o Sprint Goal e o que mudou no mercado/negócio.',
                'Demonstre o Incremento real funcionando (preferencialmente deixando stakeholders testarem/opinar).',
                'Capture feedbacks e reordene juntos os próximos passos do Product Backlog.'
            ],
            pitfall: 'Fazer monólogo em PowerPoint sem mostrar software funcionando e sem ouvir os usuários/stakeholders.'
        },
        {
            id: 'sprint-retrospective',
            term: 'Sprint Retrospective',
            aliases: ['Retrospective', 'Retrospectiva', 'Retro'],
            category: 'Scrum & Empirismo',
            simple: 'Evento que fecha a Sprint para o time inspecionar como trabalhou (pessoas, processo, ferramentas, DoD) e planejar melhorias concretas.',
            fixation: 'Sem Retrospectiva de verdade, o time repete os mesmos erros por 20 Sprints seguidas.',
            steps: [
                'Crie ambiente seguro (Diretiva Primária: todos fizeram o melhor que podiam com o que sabiam).',
                'Varie a dinâmica (Starfish, Sailboat, DAKI, TRIZ, 15% Solutions) para fugir do piloto automático.',
                'Escolha apenas 1 ou 2 experimentos concretos com dono e inclua visivelmente na próxima Sprint.'
            ],
            pitfall: 'Sair com uma lista de 15 reclamações genéricas que ninguém nunca executa.'
        },
        {
            id: 'zombie-scrum',
            term: 'Zombie Scrum',
            aliases: ['Scrum Zumbi', 'Mini-Cascata'],
            category: 'Scrum & Empirismo',
            simple: 'Quando o time faz todas as reuniões e usa os nomes do Scrum, mas sem entrega de valor real, sem autonomia e sem adaptação empírica.',
            fixation: 'Parece vivo por fora (tem Daily, Planning e Jira), mas por dentro está morto (tudo fica 90% pronto e ninguém melhora).',
            steps: [
                'Meça quantas vezes software pronto chegou de fato à mão de usuários reais no último trimestre.',
                'Reduza o WIP (itens em progresso) pela metade para acabar com a mini-cascata na sexta-feira.',
                'Traga stakeholders reais para a Review e proteja 1 ação real de melhoria por Retrospectiva.'
            ],
            pitfall: 'Achar que o time é ágil só porque tem post-its na parede e faz Daily todo dia.',
            labId: 'scrum-health'
        },
        {
            id: 'burndown',
            term: 'Burndown',
            aliases: ['Burndown Chart', 'Gráfico de Burndown'],
            category: 'Métricas & Previsibilidade',
            simple: 'Gráfico que mostra quanto trabalho ainda resta na Sprint dia após dia até zerar no último dia.',
            fixation: 'Pense no marcador de combustível descendo durante a viagem: serve para o time perceber cedo se vai faltar gasolina antes do destino.',
            steps: [
                'Atualize os itens concluídos diariamente antes da Daily Scrum.',
                'Se a linha ficar reta por 3 dias seguidos, investigue itens grandes demais ou bloqueios ocultos.',
                'Use o gráfico para ajudar o time a adaptar o plano — nunca para cobrar horas individuais.'
            ],
            pitfall: 'Usar Burndown como chicote gerencial, o que leva o time a inflar estimativas ou queimar horas falsas.'
        },
        {
            id: 'burnup',
            term: 'Burnup',
            aliases: ['Burnup Chart', 'Gráfico de Burnup'],
            category: 'Métricas & Previsibilidade',
            simple: 'Gráfico com duas linhas: uma mostra o trabalho concluído subindo e outra mostra o escopo total (evidenciando quando entra escopo novo!).',
            fixation: 'Vantagem sobre o Burndown: se alguém enfiou 5 tarefas extras no meio da Sprint, a linha do teto sobe na hora e todo mundo vê.',
            steps: [
                'Plote a linha de escopo total no topo e a linha de entregas concluídas subindo.',
                'Use em releases e acompanhamentos com stakeholders para tornar visível o impacto de novos pedidos.',
                'Combine com previsões de data baseadas na taxa real de entregas.'
            ],
            pitfall: 'Esconder mudanças de escopo misturando tudo em um único número.'
        },
        {
            id: 'impedimentos',
            term: 'Impedimentos',
            aliases: ['Impedimento', 'Bloqueio', 'Bloqueios'],
            category: 'Scrum & Empirismo',
            simple: 'Qualquer obstáculo que desacelera ou trava o progresso do Scrum Team e que o time não consegue resolver sozinho rapidamente.',
            fixation: 'Impedimento escondido no chat privado é veneno; impedimento vermelho colado no quadro vira prioridade de resolução.',
            steps: [
                'Sinalize o card bloqueado visualmente no quadro assim que travar (não espere a Daily de amanhã).',
                'Registre a causa raiz (ex.: espera de aprovação, ambiente fora, dependência externa).',
                'Scrum Master atua junto à organização para eliminar bloqueios recorrentes na raiz.'
            ],
            pitfall: 'Tratar qualquer dúvida simples que dois devs resolveriam em 5 minutos como "impedimento do SM".'
        },
        {
            id: 'stakeholders',
            term: 'Stakeholders',
            aliases: ['Stakeholder', 'Partes Interessadas'],
            category: 'Discovery & Produto',
            simple: 'Todas as pessoas ou áreas afetadas pelo produto ou que têm interesse direto no seu resultado (clientes, negócio, vendas, suporte, diretoria).',
            fixation: 'São os "passageiros e patrocinadores" da viagem: não dirigem o carro durante a Sprint, mas dão feedback vital na Review.',
            steps: [
                'Mapeie quem tem alto poder e alto interesse no produto (Matriz Poder × Interesse).',
                'Convide os stakeholders-chave para a Sprint Review para inspecionar entregas reais.',
                'Direcione todos os novos pedidos pelo Product Owner para manter fila única ordenada.'
            ],
            pitfall: 'Deixar stakeholders passarem por cima do PO pedindo "favorzinhos" direto no privado dos devs.'
        },
        {
            id: 'refinamento',
            term: 'Refinamento',
            aliases: ['Backlog Refinement', 'Refinar', 'Refinados', 'Grooming'],
            category: 'Scrum & Empirismo',
            simple: 'Atividade contínua de quebrar, esclarecer e adicionar detalhes aos itens do topo do Product Backlog antes que cheguem na Planning.',
            fixation: 'É afiar o machado antes de cortar a árvore: 1 hora bem refinada economiza 10 horas de retrabalho na Sprint.',
            steps: [
                'Reserve um espaço recorrente na semana (ex.: 1h) para o time discutir os itens das próximas 1–2 Sprints.',
                'Fatie histórias grandes em entregas verticais pequenas que caibam em poucos dias.',
                'Escreva critérios de aceite claros e levante dúvidas técnicas antes da Planning.'
            ],
            pitfall: 'Pular o refinamento e tentar descobrir o que o negócio quer só no meio da Sprint.',
            labId: 'story-checker'
        },
        {
            id: 'user-story',
            term: 'User Story',
            aliases: ['História de Usuário', 'Histórias de Usuário', 'User Stories'],
            category: 'Discovery & Produto',
            simple: 'Descrição curta e centrada no usuário sobre um valor desejado ("Como [quem], quero [o quê], para [por quê]") que serve como convite para conversa.',
            fixation: 'Não é uma especificação de 15 páginas: lembre dos 3C’s — Card (resumo), Conversation (conversa) e Confirmation (critérios de aceite).',
            steps: [
                'Escreva sempre o "Para quê" (valor real), nunca apenas o botão técnico.',
                'Valide com os 6 critérios INVEST para garantir que seja pequena e testável.',
                'Adicione 2–4 cenários de aceite (Dado / Quando / Então) antes de iniciar o desenvolvimento.'
            ],
            pitfall: 'Escrever "Como sistema, quero criar tabela X no banco" — isso é tarefa técnica, não valor de usuário.',
            labId: 'story-checker'
        },
        {
            id: 'invest',
            term: 'INVEST',
            aliases: ['Critérios INVEST'],
            category: 'Discovery & Produto',
            simple: 'Checklist de 6 qualidades de uma boa User Story: Independente, Negociável, Valiosa, Estimável, Pequena (Small) e Testável.',
            fixation: 'Se uma história falhar no "S" (Small) ou no "T" (Testável), fatie antes de puxar para a Sprint!',
            steps: [
                'Verifique se a história entrega valor isolado (I e V) sem precisar esperar 3 outras.',
                'Confira se cabe em 1–3 dias de trabalho (Small); se não couber, fatie por cenário/fluxo.',
                'Escreva como o QA/cliente vai testar objetivamente se está pronta (Testable).'
            ],
            pitfall: 'Fatiar horizontalmente ("Story 1: Front-end", "Story 2: Back-end") — isso quebra o "Valiosa" e cria dependências.',
            labId: 'story-checker'
        },
        {
            id: '3cs',
            term: "3C's",
            aliases: ['3Cs', 'Card Conversation Confirmation'],
            category: 'Discovery & Produto',
            simple: 'Fórmula de Ron Jeffries para User Stories: Card (o cartão curto), Conversation (alinhamento vivo do time) e Confirmation (critérios de aceite).',
            fixation: 'O cartão é só o lembrete da conversa; o ouro está no alinhamento falado e confirmado por testes objetivos.',
            steps: [
                'Card: resuma a necessidade em 2 linhas no formato Como / Quero / Para.',
                'Conversation: converse com PO, Dev e QA sobre regras de negócio e exceções.',
                'Confirmation: registre critérios de aceite testáveis (ex.: BDD/Gherkin) no card.'
            ],
            pitfall: 'Escrever só o Card vago no Jira e nunca fazer a Conversation nem a Confirmation.',
            labId: 'story-checker'
        },
        {
            id: 'bdd',
            term: 'BDD',
            aliases: ['Gherkin', 'Behavior-Driven Development', 'Dado Quando Então'],
            category: 'Engenharia Ágil & Qualidade',
            simple: 'Prática de descrever o comportamento esperado do sistema em exemplos concretos (Dado / Quando / Então) que negócio, dev e QA entendem igual.',
            fixation: 'Exemplo: DADO que tenho saldo R$ 100, QUANDO saco R$ 40, ENTÃO recebo R$ 40 e saldo vira R$ 60. Zero ambiguidade!',
            steps: [
                'Escreva 1 cenário de caminho feliz usando Dado (contexto) / Quando (ação) / Então (resultado).',
                'Adicione 1–2 cenários de exceção/erro (ex.: saldo insuficiente).',
                'Use esses cenários como base direta para testes manuais ou automatizados.'
            ],
            pitfall: 'Escrever BDD detalhando cliques de botão e cores de tela em vez de regra de negócio.',
            labId: 'story-checker'
        },
        // 2. KANBAN, SCRUMBAN & FLUXO
        {
            id: 'kanban',
            term: 'Kanban',
            aliases: ['Método Kanban', 'Board Kanban'],
            category: 'Kanban & Fluxo',
            simple: 'Método evolutivo de gestão de fluxo contínuo puxado que limita o trabalho em andamento (WIP) para entregar mais rápido e com previsibilidade.',
            fixation: 'Cola 9-6-6-3 (David Anderson): comece com o que faz hoje, visualize o fluxo, limite o WIP e gerencie o trabalho (não as pessoas).',
            steps: [
                'Mapeie as etapas reais do seu fluxo hoje no quadro (inclusive filas de espera).',
                'Defina um Limite de WIP explícito nas colunas de execução e revisão.',
                'Meça Lead Time e Throughput para gerar previsibilidade real sem mudar cargos.'
            ],
            pitfall: 'Achar que colocar post-its em "A Fazer / Fazendo / Feito" sem limite de WIP já é Kanban.',
            labId: 'cynefin-stacey'
        },
        {
            id: 'scrumban',
            term: 'Scrumban',
            aliases: ['Híbrido Scrumban'],
            category: 'Kanban & Fluxo',
            simple: 'Abordagem híbrida que combina o fluxo puxado e Limites de WIP do Kanban com cadências leves de melhoria e revisão do Scrum.',
            fixation: 'Ideal quando seu time de produto vive sofrendo com incidentes/demandas urgentes que quebram Sprints toda hora.',
            steps: [
                'Mantenha o quadro contínuo com Limite de WIP e um gatilho claro de reabastecimento (Replenishment).',
                'Preserve cadências regulares de Review (feedback do cliente) e Retrospectiva (melhoria).',
                'Defina Classes de Serviço para equilibrar demandas planejadas e urgências.'
            ],
            pitfall: 'Pegar só a parte "fácil" (sem Sprint Goal e sem Limite de WIP), virando caos sem disciplina.',
            labId: 'cynefin-stacey'
        },
        {
            id: 'wip',
            term: 'Limite de WIP',
            aliases: ['WIP', 'Work in Progress', 'Limites de WIP'],
            category: 'Kanban & Fluxo',
            simple: 'Número máximo de itens permitidos em andamento ao mesmo tempo numa etapa — força o time a terminar antes de começar algo novo.',
            fixation: 'Estrada com 100% de carros fica parada no engarrafamento; com 70% de ocupação todo mundo anda rápido. Menos WIP = mais velocidade!',
            steps: [
                'Conte quantos itens estão em progresso hoje e comece reduzindo em 20–30% (ex.: ≤ número de pessoas).',
                'Escreva o limite no topo de cada coluna do quadro.',
                'Quando a coluna bater no limite, ninguém puxa card novo — o time se ajuda para destravar e fechar.'
            ],
            pitfall: 'Colocar Limite de WIP no quadro mas ignorar toda vez que alguém diz "é rapidinho".',
            labId: 'scrum-health'
        },
        {
            id: 'lead-time',
            term: 'Lead Time',
            aliases: ['Tempo de Entrega'],
            category: 'Métricas & Previsibilidade',
            simple: 'Tempo total corrido desde o momento em que o cliente/negócio pede (ou se compromete com) um item até ele ser entregue em produção.',
            fixation: 'É o relógio que o CLIENTE sente: inclui tanto o tempo trabalhando quanto o tempo parado esperando na fila!',
            steps: [
                'Marque a data exata de entrada no compromisso (Commitment Point) e a data de entrega concluída.',
                'Calcule o percentil 85% (ex.: "85% dos nossos itens saem em até 9 dias") em vez de confiar só na média.',
                'Ataque os tempos de espera (filas) — geralmente 70% do Lead Time é espera, não trabalho ativo.'
            ],
            pitfall: 'Medir só o tempo que o dev ficou codando e ignorar os 12 dias esperando aprovação ou deploy.'
        },
        {
            id: 'cycle-time',
            term: 'Cycle Time',
            aliases: ['Tempo de Ciclo'],
            category: 'Métricas & Previsibilidade',
            simple: 'Tempo que um item leva desde o instante em que o time começa efetivamente a trabalhar nele até ficar pronto.',
            fixation: 'Lead Time é do pedido à mesa no restaurante; Cycle Time é da cozinha acender o fogo até o prato ficar pronto.',
            steps: [
                'Registre a entrada na primeira coluna ativa ("Em Progresso") até "Concluído".',
                'Monitore cards cujo tempo ativo já passou do 85º percentil (Aging WIP) todos os dias na Daily.',
                'Fatie histórias grandes e reduza o WIP para baixar o Cycle Time consistentemente.'
            ],
            pitfall: 'Confundir Cycle Time com Lead Time ao prometer datas para clientes.'
        },
        {
            id: 'throughput',
            term: 'Throughput',
            aliases: ['Vazão'],
            category: 'Métricas & Previsibilidade',
            simple: 'Quantidade real de itens entregues (concluídos atendendo a DoD) por unidade de tempo (ex.: por semana ou por Sprint).',
            fixation: 'Diferente de Story Points (subjetivos), Throughput conta entregas reais que cruzaram a linha de chegada!',
            steps: [
                'Conte quantos itens foram concluídos por semana nas últimas 8–12 semanas.',
                'Use essa série histórica para projeções realistas de entregas futuras (previsibilidade).',
                'Analise quedas bruscas de Throughput buscando bloqueios ou aumento de WIP.'
            ],
            pitfall: 'Tentar "inflar" o Throughput quebrando uma história em 10 micro-tarefas sem valor só para o número subir.'
        },
        {
            id: 'lei-de-little',
            term: 'Lei de Little',
            aliases: ["Little's Law"],
            category: 'Métricas & Previsibilidade',
            simple: 'Fórmula matemática do fluxo: Lead Time médio = WIP ÷ Throughput. Reduzir o trabalho paralelo encurta o tempo de entrega.',
            fixation: 'Se você tem 10 tarefas abertas e entrega 2 por semana, cada tarefa leva em média 5 semanas. Corte o WIP para 4 → cai para 2 semanas!',
            steps: [
                'Anote seu WIP médio atual e seu Throughput semanal.',
                'Divida WIP ÷ Throughput e mostre o número real para o time e liderança.',
                'Reduza o WIP de forma controlada e observe o Lead Time cair nas próximas semanas.'
            ],
            pitfall: 'Achar que "colocar mais tarefas no quadro" vai fazer o time entregar mais rápido.',
            labId: 'little-law'
        },
        {
            id: 'replenishment',
            term: 'Replenishment',
            aliases: ['Reabastecimento'],
            category: 'Kanban & Fluxo',
            simple: 'Reunião enxuta para selecionar quais próximos itens da fila de opções vão cruzar o Ponto de Compromisso e entrar no fluxo do time.',
            fixation: 'É a "reposição da prateleira" sob demanda: você só coloca produto novo quando abriu espaço (WIP disponível).',
            steps: [
                'Defina uma cadência (ex.: semanal) ou gatilho visual ("quando houver menos de 3 cards em Pronto para Iniciar").',
                'Escolha os itens com maior Custo do Atraso / valor de negócio.',
                'Confirme critérios mínimos de clareza antes de puxar para o compromisso.'
            ],
            pitfall: 'Empurrar 30 itens novos de uma vez ignorando a capacidade real de entrega do time.'
        },
        {
            id: 'classes-de-servico',
            term: 'Classes de Serviço',
            aliases: ['Class of Service', 'Expedite'],
            category: 'Kanban & Fluxo',
            simple: 'Regras explícitas de prioridade no fluxo baseadas no Custo do Atraso: Expedite (emergência), Data Fixa, Standard (padrão) e Intangível.',
            fixation: 'Analogia do pronto-socorro (triagem): infarto passa na frente (Expedite), mas se TUDO virar emergência, ninguém é atendido!',
            steps: [
                'Combine políticas claras para cada classe (ex.: no máximo 1 card Expedite por vez no quadro inteiro).',
                'Distinga o que realmente tem Data Fixa legal/evento daquilo que é só "urgência inventada".',
                'Reserve capacidade (ex.: 15–20%) para itens Intangíveis (débito técnico, segurança, refatoração).'
            ],
            pitfall: 'Classificar metade do backlog como Expedite — isso destrói a previsibilidade de todo o resto.',
            labId: 'cost-of-delay'
        },
        {
            id: 'cost-of-delay',
            term: 'Cost of Delay',
            aliases: ['Custo do Atraso'],
            category: 'Métricas & Previsibilidade',
            simple: 'Quanto dinheiro, oportunidade ou redução de risco a empresa perde a cada semana que uma entrega atrasa.',
            fixation: 'Sem Custo do Atraso, quem grita mais alto fura a fila; com ele, você prioriza pelo impacto econômico real no tempo.',
            steps: [
                'Para cada demanda importante, pergunte: "O que acontece se entregarmos isso 1 mês mais tarde?"',
                'Compare o Custo do Atraso dividido pelo tempo de execução (WSJF) para ordenar a fila.',
                'Reavalie demandas cuja janela de oportunidade já passou.'
            ],
            pitfall: 'Priorizar apenas por "tamanho pequeno" ou por hierarquia de quem pediu.'
        },
        // 3. ESTIMATIVAS, ESTRATÉGIA & ENGENHARIA
        {
            id: 'story-points',
            term: 'Story Points',
            aliases: ['Pontos de História', 'Fibonacci'],
            category: 'Métricas & Previsibilidade',
            simple: 'Medida relativa de esforço que combina complexidade, incerteza e volume de trabalho (geralmente na escala Fibonacci: 1, 2, 3, 5, 8, 13).',
            fixation: 'É como dizer "esse prédio é 2x maior que aquela casa" — humanos são ótimos comparando tamanhos relativos e péssimos chutando horas exatas.',
            steps: [
                'Escolha 1 história simples já entregue como referência âncora (ex.: "isso vale 2 pontos").',
                'Use Planning Poker para revelar divergências de entendimento (quando um dá 2 e outro dá 8, conversem!).',
                'Se um item passar de 8 ou 13 pontos, fatie antes de puxar para a Sprint.'
            ],
            pitfall: 'Converter Story Points em horas (ex.: "1 ponto = 4 horas") ou comparar pontos entre times diferentes.'
        },
        {
            id: 'velocity',
            term: 'Velocity',
            aliases: ['Velocidade'],
            category: 'Métricas & Previsibilidade',
            simple: 'Média de Story Points (ou itens) concluídos atendendo a DoD por Sprint — útil apenas para o próprio time calibrar quanto cabe na próxima Planning.',
            fixation: 'Velocity é bússola interna do time, NUNCA meta de RH ou ranking entre squads.',
            steps: [
                'Some apenas itens 100% concluídos (nunca dê "meio ponto" para trabalho inacabado).',
                'Use a média móvel das últimas 3–5 Sprints como referência de capacidade na Planning.',
                'Se a gestão começar a cobrar aumento de Velocity, mude o foco para valor entregue e Lead Time.'
            ],
            pitfall: 'Cobrar "dobrar a Velocity" — o time simplesmente passa a chamar toda tarefa de 3 como 8 (inflação de pontos).'
        },
        {
            id: 'spike',
            term: 'Spike',
            aliases: ['Technical Spike', 'Spike Técnico'],
            category: 'Engenharia Ágil & Qualidade',
            simple: 'Investigação curta com timebox definido para reduzir uma incerteza técnica ou de negócio antes de estimar e construir a solução.',
            fixation: 'É mandar um batedor olhar a trilha por 1 dia antes de levar o acampamento inteiro para um penhasco.',
            steps: [
                'Escreva exatamente qual pergunta precisa ser respondida ao final do Spike.',
                'Defina um timebox curto e rígido (ex.: 4h a 2 dias no máximo).',
                'O entregável do Spike é decisão/aprendizado documentado para destravar as próximas histórias.'
            ],
            pitfall: 'Transformar o Spike em pesquisa infinita sem pergunta clara nem limite de tempo.'
        },
        {
            id: 'debito-tecnico',
            term: 'Débito Técnico',
            aliases: ['Dívida Técnica', 'Technical Debt'],
            category: 'Engenharia Ágil & Qualidade',
            simple: 'O custo futuro de retrabalho e lentidão causado quando escolhemos um atalho rápido hoje em vez de uma solução limpa e sustentável.',
            fixation: 'Igual empréstimo no banco: pegar um pouco conscientemente pode ajudar a lançar rápido, mas não pagar os juros quebra o time depois.',
            steps: [
                'Torne os principais débitos técnicos visíveis no Product Backlog explicando o impacto no negócio (ex.: "cada ajuste leva 3x mais tempo").',
                'Reserve fatia fixa de capacidade (ex.: 15–20% ou regra do escoteiro) para pagar juros todo ciclo.',
                'Fortaleça a Definition of Done com testes automatizados para evitar novos débitos acidentais.'
            ],
            pitfall: 'Empurrar toda melhoria técnica para "quando sobrar tempo" — nunca sobra, e o time trava.'
        },
        {
            id: 'seguranca-psicologica',
            term: 'Segurança Psicológica',
            aliases: ['Ambiente Seguro'],
            category: 'Facilitação & Pessoas',
            simple: 'Crença compartilhada no time de que qualquer pessoa pode levantar dúvidas, erros, riscos ou ideias diferentes sem medo de punição ou humilhação.',
            fixation: 'É o oxigênio dos 5 Valores do Scrum: sem segurança psicológica, ninguém avisa que o barco está furado no Dia 2.',
            steps: [
                'Agradeça explicitamente quando alguém trouxer um problema ou erro cedo.',
                'Pergunte "o que no nosso processo permitiu isso?" em vez de "quem errou?".',
                'Lidere pelo exemplo admitindo incertezas e abrindo espaço para vozes mais quietas.'
            ],
            pitfall: 'Confundir segurança psicológica com "não dar feedback difícil" — ela existe justamente para permitir conversas francas e respeitosas.'
        },
        {
            id: 'wsjf',
            term: 'WSJF',
            aliases: ['Weighted Shortest Job First'],
            category: 'Discovery & Produto',
            simple: 'Fórmula objetiva de priorização: divide o Custo do Atraso (Valor + Urgência + Redução de Risco) pelo Tamanho/Duração do trabalho.',
            fixation: 'Entregue primeiro o que gera MAIS impacto/urgência no MENOR tempo — maximiza o retorno econômico do backlog!',
            steps: [
                'Pontue relativamente (escala Fibonacci) Valor de Negócio, Criticidade Temporal e Redução de Risco.',
                'Some os 3 para obter o Custo do Atraso e divida pelo Tamanho/Duração estimada.',
                'Ordene o backlog do maior WSJF para o menor e valide o bom senso com o time.'
            ],
            pitfall: 'Usar a fórmula com números inventados por uma única pessoa sem debate entre negócio e tecnologia.'
        },
        {
            id: 'cynefin',
            term: 'Cynefin',
            aliases: ['Framework Cynefin', 'Matriz Stacey', 'Stacey'],
            category: 'Escala & Estratégia',
            simple: 'Mapa de tomada de decisão que classifica problemas em Claro, Complicado, Complexo ou Caótico para escolher a abordagem certa.',
            fixation: 'Problema conhecido = receita pronta (Claro/Cascata); problema incerto/inovador = experimentar e aprender em ciclos curtos (Complexo/Scrum)!',
            steps: [
                'Avalie o grau de clareza do "O quê" (requisitos) e do "Como" (tecnologia).',
                'No domínio Complexo, use ciclos curtos empíricos (Scrum/Discovery) em vez de grandes planos anuais.',
                'No domínio Caótico (incidente crítico), aja primeiro para estancar a crise e só depois analise.'
            ],
            pitfall: 'Usar plano rígido de 1 ano para resolver problema complexo onde o cliente descobre o que quer usando.',
            labId: 'cynefin-stacey'
        },
        {
            id: 'mvp',
            term: 'MVP',
            aliases: ['Minimum Viable Product', 'Produto Mínimo Viável'],
            category: 'Discovery & Produto',
            simple: 'A menor versão utilizável de um produto capaz de validar uma hipótese de negócio com usuários reais e gerar aprendizado real.',
            fixation: 'MVP não é "uma roda solta de carro" (não leva ninguém a lugar nenhum); é um skate que já resolve o transporte e testa se o cliente quer ir mais rápido.',
            steps: [
                'Defina qual hipótese de valor ou risco você quer validar primeiro.',
                'Corte tudo o que não é essencial para testar essa hipótese com usuários reais.',
                'Defina a métrica de sucesso antes de lançar para decidir se evolui, pivota ou descarta.'
            ],
            pitfall: 'Chamar de "MVP" um projeto gigante de 9 meses ou entregar algo quebrado que ninguém consegue usar.'
        },
        {
            id: 'starfish-sailboat-triz',
            term: 'Starfish / Sailboat / TRIZ',
            aliases: ['Starfish', 'Sailboat', 'TRIZ', '15% Solutions'],
            category: 'Facilitação & Pessoas',
            simple: 'Formatos práticos de Retrospectiva que quebram a monotonia e provocam conversas profundas sobre o que manter, parar, destravar e melhorar.',
            fixation: 'Alternar a dinâmica muda as perguntas — e perguntas diferentes revelam problemas que o time já tinha acostumado a ignorar.',
            steps: [
                'Sailboat (âncoras/ventos): ideal para mapear riscos e impedimentos visuais.',
                'TRIZ ("como garantir o pior resultado possível?"): ótimo para times cansados ou travados destravarem verdades.',
                '15% Solutions: foca no que o time já tem autonomia para melhorar amanhã sem pedir permissão.'
            ],
            pitfall: 'Escolher uma dinâmica divertida mas esquecer os últimos 15 minutos para definir dono e prazo das ações.'
        },
        // 4. KANBAN PROFUNDO, FLUXO, STATIK & PREVISIBILIDADE
        {
            id: 'statik',
            term: 'STATIK',
            aliases: ['Systems Thinking Approach to Introducing Kanban'],
            category: 'Kanban & Fluxo',
            simple: 'Abordagem sistêmica em passos estruturados (David Anderson) para desenhar um sistema Kanban sob medida a partir das dores e demandas reais do time.',
            fixation: 'Em vez de copiar um quadro pronto da internet, o STATIK faz o raio-X do seu serviço antes de desenhar colunas e limites de WIP.',
            steps: [
                'Mapeie qual serviço o time entrega, quem é o cliente e quais são as principais insatisfações (internas e externas).',
                'Analise as fontes de demanda, a capacidade atual e o fluxo real (incluindo filas de espera).',
                'Defina Classes de Serviço, desenhe o quadro + Limites de WIP + Políticas Explícitas e faça o rollout evolutivo.'
            ],
            pitfall: 'Pular o STATIK e apenas copiar colunas "To Do / Doing / Done" sem entender onde o trabalho realmente trava.'
        },
        {
            id: 'upstream',
            term: 'Upstream',
            aliases: ['Discovery Upstream', 'Kanban Upstream'],
            category: 'Kanban & Fluxo',
            simple: 'A metade inicial do fluxo (antes do Compromisso) onde ideias são descobertas, refinadas, validadas e muitas vezes descartadas sem desperdiçar código.',
            fixation: 'No Upstream existem OPÇÕES (baratas de descartar); só o que passa pelo filtro vira compromisso de entrega no Downstream!',
            steps: [
                'Crie 2–3 colunas antes do Commitment Point (ex.: Opções → Refinamento/Discovery → Pronto para Puxar).',
                'Defina limites de WIP também no Upstream para não entupir o backlog com 200 ideias mortas.',
                'Acompanhe a taxa de descarte: descartar ideias ruins cedo economiza meses do time.'
            ],
            pitfall: 'Achar que toda ideia que entra no Upstream precisa obrigatoriamente ser construída.'
        },
        {
            id: 'downstream',
            term: 'Downstream',
            aliases: ['Delivery Downstream', 'Kanban Downstream'],
            category: 'Kanban & Fluxo',
            simple: 'A metade de execução e entrega do fluxo (depois do Ponto de Compromisso) focada em transformar itens comprometidos em valor entregue rapidamente.',
            fixation: 'Se o Upstream escolhe a fruta certa, o Downstream garante que ela chegue fresca à mesa do cliente sem apodrecer na fila.',
            steps: [
                'Proteja o Downstream com Limites de WIP claros em cada etapa ativa.',
                'Elimine filas ocultas criando subcolunas "Fazendo / Pronto" onde houver passagem de bastão.',
                'Meça Lead Time e Throughput a partir do Commitment Point até a entrega real.'
            ],
            pitfall: 'Empurrar trabalho mal refinado para o Downstream travando o time com dúvidas no meio da execução.'
        },
        {
            id: 'commitment-point',
            term: 'Commitment Point',
            aliases: ['Ponto de Compromisso'],
            category: 'Kanban & Fluxo',
            simple: 'A fronteira exata no quadro onde uma "opção" vira compromisso real de entrega — é aqui que o relógio do Lead Time do cliente começa a contar.',
            fixation: 'É o momento em que o garçom confirma seu pedido na cozinha: antes disso você só estava olhando o cardápio (Upstream).',
            steps: [
                'Desenhe uma linha vertical bem visível no quadro separando Opções de Compromisso.',
                'Defina uma política explícita do que precisa estar claro para um item cruzar essa linha.',
                'Comece a medir o Lead Time de Compromisso exatamente a partir desse ponto.'
            ],
            pitfall: 'Deixar itens cruzarem o Ponto de Compromisso e depois ficarem abandonados 3 meses sem ninguém trabalhar.'
        },
        {
            id: 'delivery-point',
            term: 'Delivery Point',
            aliases: ['Ponto de Entrega'],
            category: 'Kanban & Fluxo',
            simple: 'O ponto no quadro onde o item foi efetivamente entregue e está disponível gerando valor para o cliente — onde o relógio do Lead Time para.',
            fixation: 'Código parado em homologação esperando janela de deploy ainda NÃO cruzou o Delivery Point!',
            steps: [
                'Alinhe com o cliente qual é a evidência real de "Entregue" (em produção / validado em uso).',
                'Meça o tempo entre "Desenvolvimento Concluído" e "Delivery Point" para expor gargalos de deploy/aprovação.',
                'Automatize liberações para aproximar o fim do desenvolvimento do Delivery Point.'
            ],
            pitfall: 'Parar o relógio do Lead Time quando o dev termina o código, escondendo 15 dias de fila de homologação.'
        },
        {
            id: 'sistema-puxado',
            term: 'Sistema Puxado',
            aliases: ['Pull System', 'Fluxo Puxado', 'Pull Flow'],
            category: 'Kanban & Fluxo',
            simple: 'Modelo onde o time só puxa um novo item quando termina outro e abre espaço no Limite de WIP — o oposto de empurrar tarefas goela abaixo.',
            fixation: 'Supermercado: a reposição só acontece quando a prateleira esvazia (sinal visual), nunca jogando 500 caixas no corredor!',
            steps: [
                'Substitua "atribuir 5 tarefas por semana" por uma fila priorizada de onde o time puxa 1 item por vez.',
                'Respeite o sinal visual do Limite de WIP: coluna cheia = ajudar a terminar o que está à direita.',
                'Sinalize visualmente quando houver capacidade livre para puxar o próximo item.'
            ],
            pitfall: 'Chamar de "puxado" um quadro onde o gestor continua empurrando cards novos para colunas já cheias.',
            labId: 'little-law'
        },
        {
            id: 'politicas-explicitas',
            term: 'Políticas Explícitas',
            aliases: ['Política Explícita', 'Definition of Workflow'],
            category: 'Kanban & Fluxo',
            simple: 'Regras claras, curtas e visíveis no quadro que explicam como o trabalho entra, avança entre colunas, trata bloqueios e é considerado concluído.',
            fixation: 'Se a regra só existe na cabeça do tech lead, ela não é explícita — política visível acaba com discussões pessoais e foca no processo.',
            steps: [
                'Escreva de 2 a 3 critérios objetivos de saída no topo ou rodapé de cada coluna do quadro.',
                'Deixe explícitas as regras de Expedite, Bloqueio e Limite de WIP.',
                'Revise e evolua as políticas coletivamente sempre que um problema se repetir.'
            ],
            pitfall: 'Escrever um manual burocrático de 10 páginas que ninguém lê em vez de 3 bullets visíveis no board.'
        },
        {
            id: 'srm',
            term: 'SRM (Service Request Manager)',
            aliases: ['Service Request Manager', 'SRM'],
            category: 'Kanban & Fluxo',
            simple: 'Papel no Método Kanban responsável por entender as necessidades do cliente, gerenciar o Upstream e facilitar a seleção dos itens certos no Replenishment.',
            fixation: 'Pense no "curador da entrada": garante que o time esteja construindo a coisa certa (semelhante ao foco de valor do PO, adaptado ao Kanban).',
            steps: [
                'Conduza conversas regulares com clientes/negócio para qualificar opções no Upstream.',
                'Facilite a reunião de Replenishment priorizando por Custo do Atraso e risco.',
                'Acompanhe se os critérios de adequação ao propósito (Fitness for Purpose) estão sendo atendidos.'
            ],
            pitfall: 'Achar que o SRM precisa ser um cargo novo — no Kanban ele pode ser exercido por alguém que já atua no produto.'
        },
        {
            id: 'sdm',
            term: 'SDM (Service Delivery Manager)',
            aliases: ['Service Delivery Manager', 'SDM', 'Flow Manager'],
            category: 'Kanban & Fluxo',
            simple: 'Papel no Método Kanban focado na fluidez da entrega (Downstream), removendo bloqueios, cuidando das métricas de fluxo e facilitando melhorias.',
            fixation: 'Se o SRM cuida da "entrada certa", o SDM cuida da "vazão rápida e limpa" até o cliente!',
            steps: [
                'Facilite a Kanban Meeting (Daily de fluxo) focando em bloqueios e cards envelhecidos (Aging WIP).',
                'Monitore Lead Time, CFD e Efficiency de Fluxo para expor gargalos sistêmicos.',
                'Conduza a Service Delivery Review para melhorar previsibilidade e acordos de entrega.'
            ],
            pitfall: 'Virar microgerenciador cobrando pessoas em vez de destravar o fluxo de trabalho.'
        },
        {
            id: 'eficiencia-de-fluxo',
            term: 'Eficiência de Fluxo',
            aliases: ['Flow Efficiency'],
            category: 'Métricas & Previsibilidade',
            simple: 'Percentual do Lead Time em que o item esteve realmente sendo trabalhado, versus o tempo em que ficou parado esperando em filas ou bloqueado.',
            fixation: 'Fórmula: Tempo Ativo ÷ Lead Time Total. Na maioria das empresas tradicionais fica em 10–15% — ou seja, 85% do tempo é pura espera!',
            steps: [
                'Separe no quadro colunas de trabalho ativo vs. colunas de espera ("Aguardando Revisão", "Aguardando Deploy").',
                'Calcule quanto tempo os últimos 10 itens ficaram ativos vs. parados.',
                'Ataque primeiro a maior fila de espera — reduzir espera gera ganhos 5x maiores que "trabalhar mais rápido".'
            ],
            pitfall: 'Tentar aumentar produtividade pressionando devs a digitar mais rápido enquanto o card fica 8 dias esperando aprovação.',
            labId: 'little-law'
        },
        {
            id: 'cfd',
            term: 'CFD (Cumulative Flow Diagram)',
            aliases: ['Cumulative Flow Diagram', 'Diagrama de Fluxo Cumulativo', 'CFD'],
            category: 'Métricas & Previsibilidade',
            simple: 'Gráfico de áreas empilhadas que mostra ao longo do tempo quantos itens estão em cada etapa do fluxo, revelando WIP, Lead Time e gargalos num só olhar.',
            fixation: 'Faixa alargando = gargalo acumulando fila! Faixas paralelas e constantes = fluxo saudável e previsível.',
            steps: [
                'Observe a distância vertical entre a curva de entrada e a de entrega: esse é o seu WIP.',
                'Observe a distância horizontal: esse é o seu Lead Time aproximado.',
                'Se uma camada intermediária (ex.: QA/Revisão) estiver inchando, pare de puxar itens novos e ajude a escoar aquele gargalo.'
            ],
            pitfall: 'Olhar o CFD só no fim do trimestre em vez de usar semanalmente para enxergar filas crescendo.'
        },
        {
            id: 'monte-carlo',
            term: 'Simulação Monte Carlo',
            aliases: ['Monte Carlo', 'Previsão Probabilística'],
            category: 'Métricas & Previsibilidade',
            simple: 'Técnica estatística que roda milhares de simulações usando seu Throughput histórico real para responder com probabilidade ("85% de chance até dia X") quando um escopo ficará pronto.',
            fixation: 'Em vez de chutar uma data mágica com 50% de erro, funciona igual previsão do tempo: "85% de chance de entregar os 20 itens até 18/05".',
            steps: [
                'Colete seu histórico real de Throughput semanal das últimas 8–12 semanas (sem manipular dados).',
                'Rode a simulação para o número de itens restantes do escopo (ex.: 10.000 iterações).',
                'Negocie datas com a liderança usando o percentil de 85% de confiança (nunca a média de 50%).'
            ],
            pitfall: 'Usar Monte Carlo com dados de um fluxo completamente instável (sem WIP controlado) ou prometer o cenário de 50%.'
        },
        {
            id: 'sle',
            term: 'SLE (Service Level Expectation)',
            aliases: ['Service Level Expectation', 'SLE', 'SLA'],
            category: 'Métricas & Previsibilidade',
            simple: 'Expectativa probabilística de quanto tempo um único item deve levar para atravessar o sistema (ex.: "85% dos nossos itens saem em até 10 dias").',
            fixation: 'Não é promessa rígida punitiva — é o "prazo esperado real" baseado nos dados históricos do próprio time.',
            steps: [
                'Pegue os últimos 30–50 itens concluídos e encontre o percentil 85% do Cycle/Lead Time.',
                'Publique o SLE no quadro (ex.: "85% em ≤ 8 dias") para alinhar expectativas com clientes.',
                'Na Daily, destaque qualquer card ativo que já passou de 50–70% do SLE antes que ele estoure.'
            ],
            pitfall: 'Inventar um SLE arbitrário ("tudo tem que sair em 2 dias") sem olhar os dados reais do sistema.'
        },
        {
            id: 'aging-wip',
            term: 'Aging WIP',
            aliases: ['Envelhecimento de WIP', 'Work Item Age'],
            category: 'Métricas & Previsibilidade',
            simple: 'Idade atual (em dias) de cada item que ainda está em andamento no quadro — é o indicador mais poderoso para agir ANTES de o item atrasar.',
            fixation: 'Lead Time é autópsia (só mede depois que acabou); Aging WIP é febre medida em tempo real para salvar o paciente hoje!',
            steps: [
                'Mostre a idade em dias (ou bolinhas de envelhecimento) em cada card em andamento no quadro.',
                'Compare a idade atual contra o seu SLE de 85%.',
                'Na Daily, priorize destravar os cards mais "velhos" antes de puxar qualquer trabalho novo.'
            ],
            pitfall: 'Deixar um card envelhecer 25 dias quieto no canto do board enquanto todo mundo puxa tarefas fáceis.'
        },
        {
            id: 'cadencias-kanban',
            term: 'Cadências Kanban',
            aliases: ['Cadências', 'Loops de Feedback', 'Service Delivery Review', 'Operations Review', 'Risk Review', 'Strategy Review'],
            category: 'Kanban & Fluxo',
            simple: 'Os 7 ciclos de feedback do Método Kanban (da Daily e Replenishment até Service Delivery, Operations, Risk e Strategy Review) que alinham operação e estratégia.',
            fixation: 'Diferente do Scrum onde tudo gira na mesma Sprint, no Kanban cada cadência tem o ritmo ideal para o seu propósito!',
            steps: [
                'Comece pelas 3 cadências essenciais do time: Kanban Meeting (diária), Replenishment (semanal/sob demanda) e Service Delivery Review (quinzenal/mensal).',
                'Adicione Operations Review mensal quando precisar sincronizar múltiplos times/serviços.',
                'Use dados reais (Lead Time, bloqueios, CFD) em toda revisão — nunca achismo.'
            ],
            pitfall: 'Tentar implantar todas as 7 cadências no Dia 1 e afogar o time em reuniões desnecessárias.'
        },
        {
            id: 'flight-levels',
            term: 'Flight Levels',
            aliases: ['Níveis de Voo', 'Kanban em Escala'],
            category: 'Escala & Estratégia',
            simple: 'Modelo de Klaus Leopold que conecta 3 altitudes da organização: Nível 1 (Operacional/Times), Nível 2 (Coordenação ponta a ponta) e Nível 3 (Estratégia/Portfólio).',
            fixation: 'Otimizar só 1 squad (Nível 1) não acelera a empresa se a ideia fica 4 meses parada esperando prioridade no portfólio (Nível 3)!',
            steps: [
                'Nível 1: estabilize o fluxo local dos times com Limite de WIP.',
                'Nível 2: crie um quadro de coordenação ponta a ponta visualizando dependências entre times.',
                'Nível 3: limite o WIP de iniciativas estratégicas da diretoria (pare de abrir 30 projetos simultâneos!).'
            ],
            pitfall: 'Cobrar agilidade das squads na base enquanto a diretoria empurra 25 prioridades "número 1" ao mesmo tempo.'
        },
        {
            id: 'gargalo',
            term: 'Gargalo (Bottleneck)',
            aliases: ['Gargalo', 'Bottleneck', 'Teoria das Restrições'],
            category: 'Kanban & Fluxo',
            simple: 'A etapa mais lenta ou congestionada do fluxo que determina a velocidade máxima de entrega de todo o sistema.',
            fixation: 'Uma estrada de 4 pistas que afunila para 1 pista na ponte só passa o volume da ponte — acelerar antes do gargalo só aumenta o engarrafamento!',
            steps: [
                'Identifique visualmente qual coluna acumula fila antes dela (ou alarga no CFD).',
                'Proteja o gargalo: não deixe trabalho com defeito chegar nele e tire distrações de quem atua lá.',
                'Subordine o ritmo das etapas anteriores ao gargalo limitando o WIP antes dele.'
            ],
            pitfall: 'Contratar mais devs para a etapa inicial quando o gargalo real está em QA, Segurança ou Deploy.'
        },
        {
            id: 'blocker-clustering',
            term: 'Blocker Clustering',
            aliases: ['Agrupamento de Bloqueios', 'Análise de Bloqueios'],
            category: 'Kanban & Fluxo',
            simple: 'Prática de registrar cada bloqueio ocorrido nos cards (motivo + dias parado) e agrupá-los por causa raiz para eliminar os maiores vilões do fluxo.',
            fixation: 'Em vez de discutir sensações na Retro, você mostra: "Perdemos 42 dias este mês só esperando acesso de infra — vamos resolver isso primeiro!"',
            steps: [
                'Sempre que um card travar, anote o motivo curto e conte os dias bloqueado.',
                'A cada 2–4 semanas, agrupe os bloqueios por tema (ex.: dependências, ambiente, especificação vaga).',
                'Ataque os 1–2 clusters com maior impacto em dias perdidos com ações estruturais.'
            ],
            pitfall: 'Apenas apagar incêndio de cada bloqueio individual sem nunca somar quanto tempo a causa raiz custa.'
        },
        {
            id: 'kaizen',
            term: 'Kaizen',
            aliases: ['Melhoria Contínua', 'Mudança Evolutiva'],
            category: 'Kanban & Fluxo',
            simple: 'Filosofia japonesa de melhoria contínua baseada em pequenos experimentos frequentes, seguros e orientados por evidência (sem revoluções traumáticas).',
            fixation: 'Melhorar 1% toda semana parece pouco no dia 1, mas transforma completamente o time em 6 meses sem resistência cultural!',
            steps: [
                'Comece com o processo que o time já tem hoje (respeite papéis e acordos atuais).',
                'Formule 1 hipótese pequena de melhoria (ex.: "baixar WIP de revisão de 5 para 3 vai reduzir espera").',
                'Teste por 2 semanas, compare as métricas antes/depois e padronize o que funcionou.'
            ],
            pitfall: 'Tentar impor uma reorganização gigante de cima para baixo gerando rejeição imediata.'
        },
        {
            id: 'fitness-for-purpose',
            term: 'Adequação ao Propósito',
            aliases: ['Fitness for Purpose', 'F4P'],
            category: 'Discovery & Produto',
            simple: 'Critério do Método Kanban (David Anderson & Alexei Zheglov) que avalia se o serviço realmente satisfaz o propósito do cliente em qualidade, prazo e previsibilidade.',
            fixation: 'Não adianta entregar rápido algo que o cliente não consegue usar — nem entregar perfeito 6 meses depois que o cliente já foi para o concorrente.',
            steps: [
                'Descubra qual é o critério decisivo do cliente (tempo de resposta, zero defeito, previsibilidade ou inovação).',
                'Meça KPIs reais ligados a esse critério (ex.: SLE atendido, taxa de defeitos).',
                'Alinhe as políticas do quadro Kanban diretamente para proteger esse critério.'
            ],
            pitfall: 'Otimizar métricas internas de vaidade enquanto a satisfação real do cliente cai.'
        },
        // 5. DISCOVERY, PRODUTO, MÉTRICAS C-LEVEL, ESTIMATIVAS, ESCALA & FACILITAÇÃO
        {
            id: 'lean-inception',
            term: 'Lean Inception',
            aliases: ['Inception Enxuta', 'Paulo Caroli'],
            category: 'Discovery & Produto',
            simple: 'Workshop colaborativo de 5 dias (Paulo Caroli) que alinha negócio, UX e engenharia para definir a Visão do Produto e sequenciar o MVP certo.',
            fixation: 'Em 1 semana o time sai do "achismo difuso" para um MVP Canvas validado por todo mundo, sem gastar 4 meses escrevendo especificações!',
            steps: [
                'Dia 1–2: Visão do Produto, É/Não É/Faz/Não Faz, Objetivos, Personas e Jornadas do Usuário.',
                'Dia 3–4: Brainstorming de Funcionalidades, Revisão Técnica/Negócio/UX e Sequenciador de ondas.',
                'Dia 5: Preencher o MVP Canvas com métricas de validação e fazer o Showcase para stakeholders.'
            ],
            pitfall: 'Tentar colocar 100% das funcionalidades desejadas no MVP #1 — o Sequenciador existe justamente para fatiar!'
        },
        {
            id: 'mvp-canvas',
            term: 'MVP Canvas',
            aliases: ['Canvas MVP'],
            category: 'Discovery & Produto',
            simple: 'Quadro visual de 7 blocos que resume o plano do Produto Mínimo Viável: Personas, Proposta, Funcionalidades, Jornada, Métricas, Custo/Cronograma e Resultado Esperado.',
            fixation: 'É o "contrato visual de 1 página" do seu experimento: se um bloco estiver vago (especialmente Métricas), o MVP ainda não está pronto.',
            steps: [
                'Preencha quem é a persona principal e qual dor específica a jornada resolve.',
                'Liste apenas as funcionalidades mínimas da 1ª onda do Sequenciador.',
                'Defina métricas objetivas que provarão se a hipótese deu certo ou precisa pivotar.'
            ],
            pitfall: 'Preencher Funcionalidades e Cronograma mas deixar o bloco de Métricas de Validação em branco.'
        },
        {
            id: 'continuous-discovery',
            term: 'Continuous Discovery',
            aliases: ['Descoberta Contínua', 'Teresa Torres', 'Opportunity Solution Tree', 'OST'],
            category: 'Discovery & Produto',
            simple: 'Hábito semanal do trio de produto (PM, Designer e Tech Lead) de conversar com usuários reais e mapear oportunidades numa Árvore de Soluções (OST) antes de codar.',
            fixation: 'Regra Teresa Torres: pelo menos 1 entrevista por semana com clientes reais — Discovery não é fase única antes do projeto, é hábito contínuo!',
            steps: [
                'Defina 1 Outcome claro (resultado de negócio/cliente) no topo da Opportunity Solution Tree (OST).',
                'Entreviste clientes semanalmente capturando dores e desejos reais (Oportunidades).',
                'Teste hipóteses pequenas de solução (protótipos/experimentos) antes de comprometer a engenharia.'
            ],
            pitfall: 'Fazer "Discovery" trancado numa sala com stakeholders internos sem ouvir nenhum usuário real.'
        },
        {
            id: 'jtbd',
            term: 'JTBD (Jobs to Be Done)',
            aliases: ['Jobs to Be Done', 'JTBD'],
            category: 'Discovery & Produto',
            simple: 'Framework focado no "trabalho" (progresso) que o cliente tenta realizar na vida dele quando "contrata" um produto — além de meros dados demográficos.',
            fixation: 'Clássico do milkshake: o cliente não compra uma furadeira de 6mm — ele quer um furo de 6mm na parede para pendurar o quadro!',
            steps: [
                'Escreva a frase JTBD: "Quando [situação], eu quero [motivação], para que eu possa [resultado esperado]."',
                'Identifique dimensões funcionais, emocionais e sociais do trabalho.',
                'Use o Job real para cortar features irrelevantes e focar no que elimina atrito.'
            ],
            pitfall: 'Criar personas cheias de dados inúteis ("João, 34 anos, gosta de café") sem mapear qual trabalho ele precisa resolver.'
        },
        {
            id: 'mom-test',
            term: 'The Mom Test',
            aliases: ['Mom Test', 'Teste da Mãe'],
            category: 'Discovery & Produto',
            simple: 'Técnica de entrevistas de descoberta (Rob Fitzpatrick) que evita perguntas enviesadas onde até sua mãe mentiria dizendo que sua ideia é ótima.',
            fixation: 'NUNCA pergunte "você usaria meu app?" — pergunte "me conte a última vez que esse problema aconteceu e o que você fez pra resolver!"',
            steps: [
                'Fale sobre a vida e os problemas passados do entrevistado, não sobre a sua ideia.',
                'Peça exemplos concretos recentes ("quando foi a última vez?", "quanto tempo/dinheiro você gastou?").',
                'Ouça mais do que fala e busque compromissos reais (tempo, reputação ou pagamento) em vez de elogios.'
            ],
            pitfall: 'Apresentar seu pitch de vendas durante a entrevista e comemorar falsos "que legal, eu compraria!".'
        },
        {
            id: 'design-thinking',
            term: 'Design Thinking',
            aliases: ['Duplo Diamante', 'Double Diamond'],
            category: 'Discovery & Produto',
            simple: 'Abordagem centrada no ser humano em 5 etapas (Empatizar, Definir, Idear, Prototipar, Testar) que diverge para explorar e converge para decidir.',
            fixation: 'Duplo Diamante: primeiro garanta que está resolvendo o PROBLEMA CERTO (diamante 1), só depois construa a SOLUÇÃO CERTA (diamante 2)!',
            steps: [
                'Empatize observando e entrevistando usuários reais no contexto deles.',
                'Defina claramente o problema ("Como poderíamos...?") antes de pular para soluções.',
                'Prototipe barato (papel/Figma) e teste com 5 usuários reais antes de desenvolver.'
            ],
            pitfall: 'Pular direto para a etapa de Ideação/Prototipação apaixonado pela primeira solução sem validar a dor.'
        },
        {
            id: 'design-sprint',
            term: 'Design Sprint',
            aliases: ['Sprint de Design', 'Jake Knapp'],
            category: 'Discovery & Produto',
            simple: 'Processo estruturado de 5 dias (Google Ventures / Jake Knapp) para ir de um desafio crítico até um protótipo realista testado com 5 usuários reais na sexta-feira.',
            fixation: 'Segunda (Mapear) → Terça (Esboçar) → Quarta (Decidir) → Quinta (Prototipar) → Sexta (Testar com 5 clientes reais)!',
            steps: [
                'Bloqueie 5 dias focados com um Decisor, Facilitador e especialistas de negócio/UX/tech.',
                'Crie um protótipo "fachada de cinema" na quinta-feira (parece real, mas sem código pesado).',
                'Valide na sexta com 5 usuários reais e decida com evidência se constrói, ajusta ou descarta.'
            ],
            pitfall: 'Rodar um Design Sprint sem o Decisor presente — na sexta-feira ninguém tem autonomia para aprovar o rumo.'
        },
        {
            id: 'pbb',
            term: 'PBB (Product Backlog Building)',
            aliases: ['Product Backlog Building', 'PBB', 'Fábio Aguiar'],
            category: 'Discovery & Produto',
            simple: 'Método visual colaborativo (Fábio Aguiar) que conecta Propósito do Produto, Problemas, Personas, Features e PBI (User Stories) em um único canvas estruturado.',
            fixation: 'Transforma reuniões confusas de requisitos num quadro único onde toda história nasce conectada a um problema real de uma persona!',
            steps: [
                'Preencha no topo do Canvas PBB o Contexto do Produto (Problemas, Expectativas, Personas).',
                'Mapeie as Features principais (O quê + Benefício) ligadas a cada persona.',
                'Desdobre cada Feature em PBIs pequenos (User Stories com critérios de aceite) prontos para o backlog.'
            ],
            pitfall: 'Escrever PBIs soltos no backlog sem conseguir rastrear qual problema ou expectativa de negócio eles resolvem.'
        },
        {
            id: 'story-mapping',
            term: 'User Story Mapping',
            aliases: ['Story Mapping', 'Story Map', 'Jeff Patton'],
            category: 'Discovery & Produto',
            simple: 'Mapa bidimensional (Jeff Patton): no eixo horizontal fica a jornada cronológica do usuário (espinha dorsal) e no vertical as fatias de entrega (MVP, Release 2, Futuro).',
            fixation: 'Diferente de uma lista plana de 100 tickets onde você perde a visão do todo, o Story Map mostra a história completa do usuário de ponta a ponta!',
            steps: [
                'Monte a linha superior com as grandes Atividades do usuário em ordem cronológica.',
                'Abaixo de cada atividade, liste os passos/tarefas do usuário.',
                'Trace linhas horizontais fatiando o MVP (fatia fina ponta a ponta) e as próximas releases.'
            ],
            pitfall: 'Construir uma coluna inteira perfeita enquanto as outras etapas da jornada nem funcionam — fatie sempre na horizontal!'
        },
        {
            id: 'north-star-metric',
            term: 'North Star Metric',
            aliases: ['Métrica Estrela-Guia', 'NSM', 'Árvore de Métricas'],
            category: 'Métricas & Previsibilidade',
            simple: 'A métrica principal única que melhor captura o valor real entregue ao cliente e que se correlaciona diretamente com o crescimento sustentável do negócio.',
            fixation: 'Exemplos famosos: no Spotify é "Tempo ouvindo música"; no Airbnb é "Noites reservadas". Receita é consequência; North Star mede valor entregue!',
            steps: [
                'Escolha 1 métrica que cresça somente quando o cliente realmente obtém valor (nunca métrica de vaidade como "downloads").',
                'Decomponha em 3–4 métricas de entrada (Input Metrics) que os times conseguem influenciar toda semana.',
                'Conecte os experimentos e OKRs das squads diretamente a essas Input Metrics.'
            ],
            pitfall: 'Escolher "número de cadastros" ou "quantidade de features entregues" como North Star.'
        },
        {
            id: 'metricas-dora',
            term: 'Métricas DORA',
            aliases: ['DORA', 'Accelerate', 'Deployment Frequency', 'MTTR', 'Change Failure Rate'],
            category: 'Engenharia Ágil & Qualidade',
            simple: 'Os 4 indicadores padrão-ouro de engenharia de alta performance (pesquisa Google/Accelerate): Frequência de Deploy, Lead Time para Mudanças, Taxa de Falha e Tempo de Recuperação (MTTR).',
            fixation: '2 métricas de Velocidade (Deploy Frequency + Lead Time) equilibradas por 2 de Estabilidade (Change Failure Rate + MTTR) — velocidade SEM quebrar produção!',
            steps: [
                'Meça o baseline atual das 4 métricas DORA (sem usar para punir times).',
                'Se Deploy Frequency e Lead Time forem lentos, invista em CI/CD, lotes pequenos e automação de testes.',
                'Se Change Failure Rate ou MTTR forem altos, adicione feature flags, observabilidade e rollback rápido.'
            ],
            pitfall: 'Cobrar apenas "mais deploys" ignorando a Taxa de Falha de Mudança.'
        },
        {
            id: 'okr',
            term: 'OKR (Objectives and Key Results)',
            aliases: ['OKR', 'OKRs', 'Key Results'],
            category: 'Escala & Estratégia',
            simple: 'Framework de definição de metas que conecta um Objetivo qualitativo inspirador (Onde queremos chegar?) a 2–4 Resultados-Chave mensuráveis (Como sabemos que chegamos?).',
            fixation: 'Regra de ouro: Key Result NÃO é lista de tarefas ("lançar app X") — é mudança mensurável de comportamento/impacto ("elevar retenção D30 de 22% para 35%")!',
            steps: [
                'Defina no máximo 1–3 Objetivos por ciclo trimestral para manter foco real.',
                'Escreva 2–4 Key Results com número inicial → meta final (De X para Y).',
                'Faça check-ins curtos semanais (confiança + obstáculos + iniciativas) e adapte cedo.'
            ],
            pitfall: 'Transformar OKR em lista de projetos/entregas (Output) ou atrelar diretamente a bônus punitivo (o que mata metas ambiciosas).'
        },
        {
            id: 'planning-poker',
            term: 'Planning Poker',
            aliases: ['Scrum Poker'],
            category: 'Métricas & Previsibilidade',
            simple: 'Técnica colaborativa de estimativa relativa usando cartas (Fibonacci) reveladas simultaneamente para evitar ancoragem e revelar divergências de entendimento.',
            fixation: 'O valor do Planning Poker NÃO é o número final — é a conversa de 2 minutos quando alguém levanta carta 2 e outro levanta carta 13!',
            steps: [
                'O PO explica a User Story e esclarece dúvidas rapidamente.',
                'Todos escolhem em segredo sua carta e revelam juntos ao mesmo tempo (evita viés do mais sênior).',
                'Quem deu a menor e a maior carta explicam seus motivos; façam mais 1 rodada rápida para convergir.'
            ],
            pitfall: 'Tirar a "média matemática" entre 2 e 13 sem conversar por que duas pessoas viram escopos totalmente diferentes.'
        },
        {
            id: 't-shirt-sizing',
            term: 'T-Shirt Sizing',
            aliases: ['Tamanhos de Camiseta', 'PP P M G GG'],
            category: 'Métricas & Previsibilidade',
            simple: 'Técnica ultrarrápida de estimativa relativa de alto nível classificando épicos ou iniciativas em tamanhos de camiseta (P, M, G, GG) para planejamento de roadmap.',
            fixation: 'Quando o item ainda é grande e incerto, perder horas chutando dias exatos é ilusão — dizer se é "P" ou "GG" já resolve a priorização!',
            steps: [
                'Escolha 1 iniciativa conhecida como referência "M".',
                'Classifique rapidamente cada épico do backlog comparando se é menor (P) ou maior (G/GG) que a referência.',
                'Se um item for "GG" ou "XG", fatie em entregas menores antes de levar para a execução.'
            ],
            pitfall: 'Converter "M = exatamente 14,5 dias úteis" e cobrar como prazo contratual fixo.'
        },
        {
            id: 'no-estimates',
            term: '#NoEstimates',
            aliases: ['NoEstimates', 'Sem Estimativas'],
            category: 'Métricas & Previsibilidade',
            simple: 'Abordagem que substitui horas gastas estimando Story Points por fatiamento de itens em tamanhos similares + previsões baseadas na contagem real de entregas (Throughput + Monte Carlo).',
            fixation: 'Em vez de discutir 40 minutos se uma história vale 5 ou 8 pontos, pergunte: "Cabe em 1–3 dias? Se sim, puxa! Se não, fatia!"',
            steps: [
                'Combine o hábito de fatiar histórias até ficarem pequenas (ex.: cabem em ≤3 dias).',
                'Passe a contar simplesmente o número de itens entregues por semana (Throughput).',
                'Use o histórico de contagem real com Monte Carlo para responder "quando fica pronto?" com muito mais precisão.'
            ],
            pitfall: 'Achar que #NoEstimates significa "nunca dar previsões de prazo" — pelo contrário, prevê melhor usando dados reais!'
        },
        {
            id: 'safe',
            term: 'SAFe (Scaled Agile Framework)',
            aliases: ['SAFe', 'Agile em Escala'],
            category: 'Escala & Estratégia',
            simple: 'Framework estruturado para escalar práticas ágeis e Lean em grandes organizações (50 a milhares de pessoas), sincronizando múltiplas squads em torno de fluxos de valor.',
            fixation: 'Quando 10 squads precisam lançar o mesmo produto sem se atropelarem, o SAFe cria uma cadência sincronizada (ART + PI Planning).',
            steps: [
                'Identifique o fluxo de valor e organize 5–12 times em um Agile Release Train (ART).',
                'Sincronize todos os times em ciclos trimestrais (PI — Program Increment) de 8–12 semanas.',
                'Priorize o portfólio de features usando WSJF e gerencie dependências visivelmente no quadro.'
            ],
            pitfall: 'Implantar todos os papéis e burocracias do SAFe sem manter a base ágil viva nas squads.'
        },
        {
            id: 'pi-planning',
            term: 'PI Planning',
            aliases: ['Program Increment Planning', 'ART', 'Agile Release Train'],
            category: 'Escala & Estratégia',
            simple: 'Evento presencial ou remoto de 2 dias onde todos os times de um Agile Release Train (ART) alinham objetivos do trimestre, mapeiam dependências num Program Board e assumem compromissos.',
            fixation: 'É o "grande alinhamento trimestral": em 2 dias, 100 pessoas descobrem dependências que levariam 3 meses de e-mails para aparecer!',
            steps: [
                'Dia 1: Liderança apresenta Visão de Negócio e Top 10 Features (WSJF); times rascunham seus planos e dependências.',
                'Dia 2: Ajustes de risco (ROAM: Resolved, Owned, Accepted, Mitigated) e votação de confiança (Fist of Five).',
                'Acompanhe o Program Board semanalmente no ART Sync para destravar fios vermelhos de dependência.'
            ],
            pitfall: 'Tratar a PI Planning como plano engessado onde os times não podem adaptar nada ao longo do trimestre.'
        },
        {
            id: 'management-3-0',
            term: 'Management 3.0',
            aliases: ['M3.0', 'Jurgen Appelo'],
            category: 'Facilitação & Pessoas',
            simple: 'Conjunto de práticas modernas de liderança ágil (Jurgen Appelo) baseado na ideia de que gestão é importante demais para ficar só nas mãos de gerentes — foca em energizar pessoas e empoderar times.',
            fixation: 'M1.0 = comando e controle (chefe manda); M2.0 = boas intenções mas hierarquia velha; M3.0 = gerencie o SISTEMA, não as pessoas!',
            steps: [
                'Use Moving Motivators em 1:1s para descobrir o que realmente motiva cada pessoa do time.',
                'Aplique Delegation Poker para combinar com clareza até onde vai a autonomia do time.',
                'Institua Kudo Cards para cultivar reconhecimento genuíno entre pares.'
            ],
            pitfall: 'Aplicar joguinhos de Management 3.0 de forma superficial enquanto a liderança continua microgerenciando no dia seguinte.'
        },
        {
            id: 'delegation-poker',
            term: 'Delegation Poker',
            aliases: ['Delegation Board', '7 Níveis de Delegação'],
            category: 'Facilitação & Pessoas',
            simple: 'Ferramenta prática do Management 3.0 com 7 níveis de autonomia (1. Dizer → 4. Acordar → 7. Delegar) para alinhar quem decide o quê sem ambiguidade.',
            fixation: 'Autonomia não é "tudo ou nada" (0% ou 100%) — é um espectro de 7 degraus que você negocia decisão por decisão!',
            steps: [
                'Liste 5–8 decisões reais do dia a dia (ex.: férias, arquitetura técnica, escolha de ferramenta, contratação).',
                'Para cada decisão, líder e time jogam cartas de 1 a 7 revelando qual nível faz sentido hoje.',
                'Registre o combinado num Delegation Board visível e evolua os níveis conforme a maturidade cresce.'
            ],
            pitfall: 'Dizer "vocês têm total autonomia" no discurso mas vetar toda decisão depois (nível 1 disfarçado de nível 7).'
        },
        {
            id: 'moving-motivators',
            term: 'Moving Motivators',
            aliases: ['CHAMPFROGS'],
            category: 'Facilitação & Pessoas',
            simple: 'Dinâmica de 10 cartas de motivação intrínseca (Curiosidade, Honra, Aceitação, Maestria, Poder, Liberdade, Relacionamento, Ordem, Meta e Status) para conversas 1:1 e alinhamento de mudanças.',
            fixation: 'O que motiva o dev A (Maestria e Liberdade) pode ser o oposto do que motiva o dev B (Ordem e Relacionamento) — descubra antes de liderar!',
            steps: [
                'Peça para a pessoa ordenar as 10 cartas da esquerda (menos importante) para a direita (mais importante).',
                'Teste o impacto de uma mudança real (ex.: novo projeto ou processo): suba as cartas afetadas positivamente e desça as afetadas negativamente.',
                'Crie ações concretas no 1:1 para fortalecer os 3 motivadores mais altos da pessoa.'
            ],
            pitfall: 'Achar que salário ou promoção (Status) é automaticamente o motivador número 1 de todo mundo.'
        },
        {
            id: 'feedback-wrap',
            term: 'Feedback Wrap',
            aliases: ['Feedback Empacotado'],
            category: 'Facilitação & Pessoas',
            simple: 'Estrutura em 5 passos do Management 3.0 para dar feedbacks difíceis com empatia e clareza: 1) Contexto, 2) Observações, 3) Emoções, 4) Valor/Necessidade, 5) Sugestão.',
            fixation: 'Substitui o velho "feedback sanduíche" falso (elogio-porrada-elogio) por uma conversa honesta, sem ataque pessoal e focada em fatos!',
            steps: [
                'Descreva o contexto exato (quando/onde) e liste apenas fatos observáveis (sem julgamentos).',
                'Compartilhe como aquilo impactou você/o time e qual valor ou necessidade está em jogo.',
                'Feche com 1 sugestão prática de melhoria e abra espaço para ouvir a outra pessoa.'
            ],
            pitfall: 'Usar palavras absolutas como "você SEMPRE atrasa" ou "você NUNCA ajuda" em vez de fatos específicos.'
        },
        {
            id: 'cnv',
            term: 'CNV (Comunicação Não Violenta)',
            aliases: ['Comunicação Não Violenta', 'CNV', 'Marshall Rosenberg'],
            category: 'Facilitação & Pessoas',
            simple: 'Método de comunicação empática em 4 componentes (Observação sem julgamento · Sentimento · Necessidade · Pedido claro) para resolver conflitos sem agressividade nem passividade.',
            fixation: 'Fórmula OFNP: "Quando observo [fato], me sinto [sentimento], porque preciso de [necessidade]. Você poderia [pedido concreto]?"',
            steps: [
                'Separe fato de julgamento ("chegou 15 min depois do início" em vez de "você é descompromissado").',
                'Nomeie o sentimento real e a necessidade por trás dele (ex.: clareza, respeito, previsibilidade).',
                'Faça um pedido concreto, positivo e realizável no presente.'
            ],
            pitfall: 'Confundir CNV com "falar mansinho engolindo sapo" — CNV é firme, direta e radicalmente honesta com respeito.'
        },
        {
            id: 'modelo-grow',
            term: 'Modelo GROW / PDI',
            aliases: ['GROW', 'PDI', 'Plano de Desenvolvimento Individual'],
            category: 'Facilitação & Pessoas',
            simple: 'Estrutura clássica de coaching e mentoria em 4 passos: Goal (Meta), Reality (Realidade atual), Options (Opções de caminho) e Will/Way Forward (Compromisso de ação).',
            fixation: 'Em vez de o líder dar a resposta pronta no 1:1, o GROW faz 4 perguntas poderosas para o próprio profissional construir seu PDI!',
            steps: [
                'Goal: "Onde você quer chegar nos próximos 3–6 meses?"',
                'Reality: "O que já funciona hoje e o que está te travando?"',
                'Options & Will: "Quais 3 caminhos existem? Qual 1º passo concreto você se compromete a fazer esta semana?"'
            ],
            pitfall: 'O líder transformar a sessão de GROW num monólogo dizendo exatamente o que o liderado deve fazer.'
        },
        {
            id: 'diretiva-primaria',
            term: 'Diretiva Primária',
            aliases: ['Prime Directive', 'Norm Kerth'],
            category: 'Facilitação & Pessoas',
            simple: 'Acordo lido no início de Retrospectivas (Norm Kerth): "Independentemente do que descobrirmos, entendemos e acreditamos que todos fizeram o melhor que podiam dadas as circunstâncias."',
            fixation: 'É o "escudo anti-caça-às-bruxas": tira o time do modo defensivo e abre espaço para aprender com erros sem procurar culpados!',
            steps: [
                'Leia a Diretiva Primária em voz alta no começo de retrospectivas tensas ou pós-incidente.',
                'Pergunte se todos concordam em operar sob essa lente durante a próxima 1 hora.',
                'Se a conversa virar acusação pessoal, gentilmente traga o foco de volta para o sistema.'
            ],
            pitfall: 'Ler a frase mecanicamente no início e depois permitir que um gestor culpe alguém pelos erros.'
        },
        {
            id: 'liberating-structures',
            term: 'Liberating Structures',
            aliases: ['Estruturas Libertadoras', '1-2-4-All', 'Troika Consulting', 'Wicked Questions'],
            category: 'Facilitação & Pessoas',
            simple: 'Repertório de 33 microestruturas rápidas de facilitação (como 1-2-4-All, TRIZ, 15% Solutions, Troika) criadas para dar voz a 100% do grupo — eliminando reuniões dominadas por 2 pessoas.',
            fixation: 'No 1-2-4-All (1 min sozinho → 2 min em dupla → 4 min em quarteto → todos), até a pessoa mais tímida do time contribui com grandes ideias!',
            steps: [
                'Substitua "alguém tem alguma opinião?" (onde só o mais falante responde) por 1-2-4-All.',
                'Use 15% Solutions quando o time estiver reclamando de coisas fora do controle.',
                'Use Troika Consulting (1 cliente + 2 consultores em 10 min) para destravar problemas reais rapidamente.'
            ],
            pitfall: 'Explicar a teoria da estrutura por 15 minutos em vez de simplesmente dar o primeiro passo cronometrado.',
            labId: 'dynamic-picker'
        },
        {
            id: 'health-check',
            term: 'Health Check / Radar',
            aliases: ['Health Check', 'Squad Health Check', 'Radar da Satisfação', 'Assessment'],
            category: 'Facilitação & Pessoas',
            simple: 'Dinâmica visual de diagnóstico (inspirada no Spotify) onde o time avalia dimensões-chave (Entrega de Valor, Saúde do Código, Diversão, Aprendizado, Velocidade, Apoio) com semáforo Verde/Amarelo/Vermelho + tendência.',
            fixation: 'É o "exame de sangue trimestral" da squad: mostra rapidamente o que está saudável e qual área vermelha merece plano de ação PDCA!',
            steps: [
                'Escolha 6–10 dimensões relevantes e faça votação silenciosa (Verde / Amarelo / Vermelho + seta subindo/descendo).',
                'Converse sobre divergências (quando um votou Verde e outro Vermelho na mesma dimensão!).',
                'Escolha no máximo 1–2 dimensões críticas e monte um plano PDCA com dono para o próximo ciclo.'
            ],
            pitfall: 'Usar a nota do Health Check para comparar ou punir squads — na hora seguinte todo time começa a votar 100% Verde.'
        },
        {
            id: 'pdca',
            term: 'PDCA',
            aliases: ['Ciclo PDCA', 'Plan Do Check Act', 'Plano de Ação PDCA'],
            category: 'Facilitação & Pessoas',
            simple: 'Ciclo clássico de melhoria contínua em 4 etapas: Plan (Planejar hipótese), Do (Executar experimento pequeno), Check (Medir resultado) e Act (Padronizar ou ajustar).',
            fixation: 'Sem o "C" (Check) e o "A" (Act), toda ação de retrospectiva vira promessa esquecida no papel!',
            steps: [
                'Plan: escreva qual problema quer atacar, qual experimento fará e qual métrica provará melhora.',
                'Do: execute o experimento em escala pequena por 1–2 semanas.',
                'Check & Act: revise os dados no fim do período — se funcionou, vire padrão; se não, ajuste a hipótese.'
            ],
            pitfall: 'Planejar 10 ações gigantes ao mesmo tempo e nunca voltar 2 semanas depois para checar o resultado.'
        },
        {
            id: 'vsm',
            term: 'VSM (Value Stream Mapping)',
            aliases: ['Value Stream Mapping', 'Mapeamento de Fluxo de Valor', 'VSM'],
            category: 'Kanban & Fluxo',
            simple: 'Mapa ponta a ponta de todas as etapas (da ideia até o dinheiro/valor na mão do cliente), registrando o tempo de processo ativo vs. o tempo de espera em cada transição.',
            fixation: 'É o "raio-X financeiro do desperdício": revela exatamente onde a ideia fica 30 dias parada esperando assinatura antes mesmo de chegar na squad!',
            steps: [
                'Desenhe o estado atual (As-Is) entrevistando quem realmente opera cada etapa ponta a ponta.',
                'Anote em cada caixinha o Tempo Ativo, o Tempo de Espera e a % de retrabalho (%C&A).',
                'Desenhe o estado futuro (To-Be) atacando os 2 maiores tempos de espera e defina o roadmap de execução.'
            ],
            pitfall: 'Mapear só o pedaço de TI ignorando os 45 dias de fila anterior no comercial, jurídico ou comitê de orçamento.'
        },
        {
            id: 'hierarquia-work-items',
            term: 'Épico · Feature · User Story',
            aliases: ['Épico', 'Épicos', 'Feature', 'Work Items', 'Granularidade'],
            category: 'Discovery & Produto',
            simple: 'Hierarquia de quebra do trabalho (usada no Azure DevOps/TFS e Jira): Épico (grande iniciativa/trimestre) → Feature (capacidade entregável/semanas) → User Story (fatia de valor/dias) → Task (passo técnico/horas).',
            fixation: 'Zoom de satélite: Épico = cidade; Feature = bairro; User Story = casa pronta para morar; Task = assentar tijolos!',
            steps: [
                'Conecte todo Épico a um objetivo estratégico ou OKR.',
                'Fatie cada Épico em Features entregáveis de forma independente em 2–6 semanas.',
                'Quebre as Features prioritárias em User Stories pequenas (INVEST, 1–3 dias) antes de puxar para o time.'
            ],
            pitfall: 'Colocar um Épico gigante direto na Sprint ou criar 500 Tasks soltas sem nenhuma User Story de valor ligada a elas.'
        }
    ];

    // Guias práticos de Execução Passo a Passo acoplados aos tópicos de Scrum e Kanban
    window.AGILE_ACTION_GUIDES = {
        // --- SCRUM ---
        'scrum-teoria-empirismo': {
            title: '🛠️ Como Aplicar o Empirismo Amanhã no Seu Time (Passo a Passo)',
            steps: [
                'Deixe o quadro do time aberto para todos com critérios de pronto claros (Transparência).',
                'Combine que na próxima Daily o foco será olhar os bloqueios reais, não dar desculpas (Segurança Psicológica).',
                'Escolha 1 hábito concreto para ajustar nesta Sprint baseado no que o time observou na última (Adaptação).'
            ]
        },
        'scrum-papeis-2020': {
            title: '🛠️ Como Alinhar as 3 Responsabilidades Sem Ruído (Passo a Passo)',
            steps: [
                'Confirme quem é a ÚNICA pessoa física com autoridade para ordenar o Product Backlog (PO).',
                'Faça um acordo de 15 min listando o que é decisão do PO (o quê/por quê), Developers (como) e SM (eficácia/impedimentos).',
                'Elimine termos como "time de negócio vs. time de TI" — reforce a identidade de 1 único Scrum Team.'
            ]
        },
        'scrum-artefatos-compromissos': {
            title: '🛠️ Como Ativar os 3 Compromissos Oficiais Hoje (Passo a Passo)',
            steps: [
                'Escreva o Product Goal em 1 frase no topo do Product Backlog.',
                'Exija que toda Sprint Planning comece cravando o Sprint Goal antes de escolher tarefas.',
                'Revise com o time os 5–7 itens da Definition of Done e cole ao lado da coluna "Concluído".'
            ]
        },
        'scrum-cinco-eventos': {
            title: '🛠️ Como Rodar a Cadência dos 5 Eventos Sem Burocracia (Passo a Passo)',
            steps: [
                'Bloqueie os 4 eventos na agenda de forma fixa (Planning, Daily 15m, Review, Retro) com timebox claro.',
                'Na Planning, use um timer por tópico: 20% Por quê (Meta) · 40% O quê · 40% Como.',
                'Na Daily, use cronômetro de 15 min olhando o board da direita para a esquerda.'
            ]
        },
        'scrum-board-saudavel-zombie': {
            title: '🛠️ Antídoto Prático Contra Zombie Scrum (Passo a Passo)',
            steps: [
                'Coloque o Sprint Goal fixado no topo do quadro (Jira / Azure / Miro).',
                'Limite quantos itens ficam em "Em Progresso" ao mesmo tempo (máx. 1 por pessoa ou menos).',
                'No meio da Sprint (Dia 5 de 10), cheque se pelo menos 40–50% dos itens já cruzaram para "Concluído" (DoD).'
            ]
        },
        'scrum-quando-escolher': {
            title: '🛠️ Como Escolher o Método Certo em 5 Minutos (Passo a Passo)',
            steps: [
                'Analise as últimas 4 semanas: quantos % das demandas surgiram de surpresa no meio da semana?',
                'Se < 25% são imprevistos e há foco de produto → mantenha Scrum com Sprint Goal forte.',
                'Se > 40% são demandas urgentes/fila volátil → migre para Kanban ou Scrumban com Limite de WIP (teste no Lab Bússola!).'
            ]
        },
        'scrum-dinamicas-cerimonias': {
            title: '🛠️ Roteiro Imediato Para a Próxima Semana (Passo a Passo)',
            steps: [
                'Segunda-feira (Daily): anuncie o teste de 1 semana fazendo Walk the Board (direita → esquerda).',
                'Quinta/Sexta (Review): proíba PowerPoint de status; abra o produto rodando e peça feedback aos stakeholders.',
                'Fechamento (Retro): aplique 15% Solutions ou TRIZ e leve 1 melhoria com dono para o topo do próximo Sprint Backlog.'
            ]
        },
        'scrum-checklist-auditoria': {
            title: '🛠️ Como Usar Esta Auditoria Com Seu Time (Passo a Passo)',
            steps: [
                'Marque sinceramente os 8 checkboxes acima (cada item conta na nota empírica ao vivo!).',
                'Leve os 2 itens desmarcados mais críticos como pauta principal da próxima Sprint Retrospective.',
                'Repita este diagnóstico daqui a 3 Sprints para provar evolução concreta com dados.'
            ]
        },
        // --- KANBAN ---
        's-kanban': {
            title: '🛠️ Como Começar Kanban Sem Trauma Amanhã (Passo a Passo)',
            steps: [
                'Não mude cargos nem renomeie reuniões: mapeie no quadro exatamente como o trabalho flui hoje.',
                'Deixe visíveis as filas de espera (onde os cards ficam parados aguardando alguém).',
                'Combine o primeiro Limite de WIP experimental na etapa mais congestionada e observe por 2 semanas.'
            ]
        },
        's-kanban-valores': {
            title: '🛠️ Como Colocar os 9 Valores do Kanban em Prática (Passo a Passo)',
            steps: [
                'Escolha os 2 valores mais fracos hoje (geralmente Transparência e Equilíbrio entre demanda e capacidade).',
                'Mostre visualmente quando a demanda excede a capacidade em vez de aceitar tudo em silêncio.',
                'Use o valor Respeito como regra nas revisões: critique o sistema e as filas, nunca as pessoas.'
            ]
        },
        's-kanban-principios': {
            title: '🛠️ Aplicando os 6 Princípios (Mudança + Serviço) Passo a Passo',
            steps: [
                'Anote quem é o cliente real do seu serviço e qual problema ele quer resolver.',
                'Na Daily de fluxo, pergunte sobre o estado dos CARDS ("o que trava este item?"), nunca cobrando horas individuais.',
                'Escreva 2 políticas explícitas simples no quadro e combine revisá-las em 15 dias.'
            ]
        },
        's-kanban-praticas': {
            title: '🛠️ Ativando as 6 Práticas Essenciais & Papéis no Board (Passo a Passo)',
            steps: [
                'Visualize todo o trabalho real (inclusive demandas "por fora" e bloqueios em vermelho).',
                'Defina Limites de WIP por coluna + quem atua como foco de entrada (SRM) e fluidez (SDM).',
                'Estabeleça a cadência mínima: Daily de fluxo (15m) + Replenishment semanal + Service Delivery Review quinzenal.'
            ]
        },
        's-kanban-agendas': {
            title: '🛠️ Alinhando Seu Kanban às 3 Agendas Estratégicas (Passo a Passo)',
            steps: [
                'Sustentabilidade (Time): reduza sobrecarga cortando WIP aberto até o ritmo ficar saudável.',
                'Orientação a Serviços (Cliente): publique seu SLE de 85% baseado em entregas reais.',
                'Sobrevivência (Mercado): conecte seu quadro a experimentos de produto e métricas de impacto.'
            ]
        },
        's-kanban-upstream': {
            title: '🛠️ Desenhando Upstream, Commitment Point e Downstream (Passo a Passo)',
            steps: [
                'Desenhe uma linha vermelha explícita no quadro marcando o Commitment Point.',
                'Antes da linha (Upstream), crie "Opções → Refinamento → Pronto" e permita descartar ideias fracas.',
                'Depois da linha (Downstream), meça Lead Time e proteja o foco até o Delivery Point real.'
            ]
        },
        's-kanban-statik': {
            title: '🛠️ Roteiro de Workshop STATIK em 2 Horas com Seu Time (Passo a Passo)',
            steps: [
                'Min 0–40: Liste o propósito do serviço e as 3 maiores insatisfações internas e externas.',
                'Min 40–80: Mapeie tipos de demanda, frequência de chegada e desenhe as etapas reais do fluxo atual.',
                'Min 80–120: Defina Classes de Serviço, primeiros Limites de WIP, Políticas Explícitas e data de revisão.'
            ]
        },
        's-kanban-classes': {
            title: '🛠️ Implantando Classes de Serviço Sem Virar Caos (Passo a Passo)',
            steps: [
                'Crie 4 cores/raias claras: Expedite, Data Fixa, Standard e Intangível.',
                'Crave a regra de ouro: no máximo 1 item Expedite aberto no quadro inteiro por vez!',
                'Reserve 15–20% da capacidade para Intangíveis (débito técnico/automação) — teste no Lab Classes de Serviço!'
            ]
        },
        's-kanban-previsao': {
            title: '🛠️ Substituindo Chute por Previsibilidade Real (Passo a Passo)',
            steps: [
                'Anote seu WIP médio e Throughput semanal e simule na hora no Lab Lei de Little.',
                'Calcule o percentil 85% do seu Lead Time histórico para definir o SLE do time.',
                'Use Throughput das últimas 8–12 semanas para projeções probabilísticas (Monte Carlo) em vez de prometer datas por chute.'
            ]
        },
        's-kanban-escala': {
            title: '🛠️ Escalando Kanban com Flight Levels (Passo a Passo)',
            steps: [
                'Nível 1: estabilize o fluxo de cada squad com WIP limitado antes de escalar.',
                'Nível 2: monte um quadro único de coordenação mostrando dependências entre times.',
                'Nível 3: crie um quadro de Portfólio com a liderança limitando quantas grandes iniciativas rodam ao mesmo tempo.'
            ]
        },
        's-kanban-casos': {
            title: '🛠️ Montando Seu Próprio Case de Antes × Depois (Passo a Passo)',
            steps: [
                'Tire uma "foto base" hoje: WIP atual, Lead Time p85, Throughput semanal e Eficiência de Fluxo.',
                'Aplique STATIK + Limite de WIP + Políticas Explícitas por 60 dias consecutivos.',
                'Compare os gráficos antes vs. depois (como no case Encoparts: 34% → 67%) e apresente à liderança!'
            ]
        }
    };
    window.SCRUM_ACTION_GUIDES = window.AGILE_ACTION_GUIDES;
})();
