// Novas Views Oficiais (Onda 2 — P0): 🎯 OKRs & Estratégia de Resultados + ⚙️ Lean, PDCA, A3 & Pensamento Sistêmico
document.addEventListener('DOMContentLoaded', () => {
    if (typeof window.createStandardToolView !== 'function') return;

    // =========================================================================
    // 1. OKRs & ESTRATÉGIA DE RESULTADOS (okrs-view)
    // =========================================================================
    window.createStandardToolView({
        containerId: 'okrs-view',
        kbColorKey: 'okrs-view',
        enablePerItemInfographic: true,
        title: 'OKRs & Estratégia de Resultados',
        badge: 'Novo Módulo P0 · Estratégia & Outcomes',
        icon: '🎯',
        tagline: 'Conecte visão executiva, metas trimestrais mensuráveis e execução autônoma das squads sem cair em listas de tarefas',
        description: 'Guia prático completo de <strong>OKRs (Objectives and Key Results)</strong> baseado na disciplina de Intel/Google e na prática moderna de Produto: diferença cirúrgica entre Output e Outcome, cascateamento bidirecional (Empresa → Tribo → Squad), OKR Canvas, cadência de Check-ins semanais, pontuação 0.0–1.0 e conexão viva com o Product Backlog.',
        themeColor: '#0f766e',
        themeGradient: 'linear-gradient(135deg, #064e3b 0%, #0f172a 58%, #134e4a 100%)',
        itemType: 'OKRs & Estratégia',
        pills: [
            { text: '🎯 Outcomes > Outputs' },
            { text: '🧭 Cascateamento Empresa → Squad' },
            { text: '📊 Scoring 0.0 – 1.0 & Confiança' },
            { text: '🚀 Imersão 9 Lentes + 3 Calculadoras' },
            { text: '📥 Planilhas de OKR Prontas' }
        ],
        tabs: [
            { id: 'all', label: '🌟 Guia Completo (4)' },
            { id: '1. Fundamentos', label: '🎯 Fundamentos & Design' },
            { id: '2. Execução', label: '🔄 Cadências & Backlog' },
            { id: 'cheatsheet', label: '🧭 Checklist de Ouro OKR' }
        ],
        data: {
            '1. Fundamentos & Arquitetura de OKRs': [
                {
                    id: 'okr-fundamentos-outcome',
                    title: 'O que é OKR: Output vs. Outcome & Anatomia Perfeita',
                    icon: '🎯',
                    description: 'Como escrever Objetivos inspiradores e Key Results rigorosamente mensuráveis que mudam comportamento de cliente ou negócio — jamais tarefas disfarçadas.',
                    content: `# 🎯 O que é OKR: Output vs. Outcome & Anatomia Perfeita

**OKR (Objectives and Key Results)** é o protocolo de alinhamento estratégico criado por Andy Grove na Intel e popularizado por John Doerr no Google. Sua fórmula central é simples:

> *"Eu vou alcançar **[Objetivo qualitativo e inspirador]** medido por **[conjunto de 2 a 4 Key Results quantitativos]**."*

## 1. A Diferença Cirúrgica: Output × Outcome × Iniciativa
O erro nº 1 das empresas ao implantar OKR é pegar o plano de projeto antigo e renomear entregas para "Key Results".

| Dimensão | O que é? | Exemplo Ruim (Armadilha) | Exemplo Excelente (Outcome Real) |
| :--- | :--- | :--- | :--- |
| **Objetivo (O)** | Direção qualitativa, memorável e inspiradora ("para onde vamos?") | "Entregar 12 features no Q2" | "Tornar o onboarding tão fluido que o cliente veja valor no 1º dia" |
| **Key Result (KR)** | Mudança mensurável de comportamento ou resultado (De X → Para Y) | "Lançar novo fluxo de cadastro até 30/06" *(isso é tarefa!)* | "Reduzir o tempo médio de ativação de 48h para 6h" |
| **Iniciativa (I)** | Hipóteses/projetos/features que vamos testar para mover o KR | Confundir iniciativa com KR | "Redesenhar tela de boas-vindas + login social" |

## 2. Roofshots vs. Moonshots (Calibrando Ambição)
- **Committed OKRs (Roofshots — meta 1.0):** compromissos operacionais críticos (compliance, SLA, segurança, receita mínima) que precisam atingir **100%**.
- **Aspirational OKRs (Moonshots — zona saudável 0.7):** metas esticadas que forçam o time a repensar como trabalha; atingir **0.7 (70%)** é sucesso — se o time bate 1.0 em tudo, os KRs estavam fáceis demais!

## 3. Regra de Ouro dos 3 Filtros
1. **Limite de foco:** no máximo **3 Objetivos** por nível e **3–4 KRs** por Objetivo.
2. **Baseline explícita:** todo KR deve dizer *De X para Y* (nunca "melhorar satisfação" sem ponto de partida).
3. **Métrica de guarda (Guardrail):** para cada KR de crescimento/velocidade, tenha um contrapeso de qualidade (ex.: acelerar vendas sem subir churn ou reclamações).`
                },
                {
                    id: 'okr-cascateamento-canvas',
                    title: 'Cascateamento Bidirecional (Empresa → Tribo → Squad) & OKR Canvas',
                    icon: '🧭',
                    description: 'Como alinhar estratégia top-down com autonomia bottom-up usando o OKR Canvas sem criar burocracia em cascata.',
                    content: `# 🧭 Cascateamento Bidirecional & OKR Canvas

Cascatear OKRs **não** significa que a diretoria dita os KRs das squads de cima para baixo (isso mata autonomia e engajamento). O modelo de alta performance usa **Alinhamento Bidirecional (60% Bottom-Up / 40% Top-Down)**:

## 1. Fluxo em 3 Níveis
1. **Nível Empresa (Anual / Trimestral):** Define 2–3 apostas estratégicas claras (onde ganhar e o que **não** vamos fazer este trimestre).
2. **Nível Tribo / Área:** Traduz como aquela unidade de negócio ou jornada contribui para os OKRs da empresa e mapeia dependências horizontais.
3. **Nível Squad (Trimestral):** A própria squad propõe seus OKRs conectados aos da empresa/tribo, definindo quais alavancas (Input Metrics) consegue mover diretamente.

## 2. Anatomia do OKR Canvas (1 Página)
Antes de fechar o trimestre, preencha o **OKR Canvas** com o time em 60 minutos:
- **Objetivo & Por quê Agora:** qual dor estratégica este trimestre resolve?
- **Key Results (De → Para):** 3 indicadores objetivos com fonte de dado confirmada.
- **Métricas de Saúde (Guardrails):** o que NÃO podemos quebrar (ex.: uptime, NPS, margem)?
- **Principais Iniciativas / Hipóteses:** top 3–5 experimentos iniciais no backlog.
- **Dependências & Riscos:** quem precisamos envolver cedo (ROAM)?

## 3. Alinhamento Horizontal (Fim dos Silos)
Realize um **Alinhamento de OKRs Cross-Squad** (60 min) antes do Dia 1 do trimestre: cada squad expõe seus 2–3 Objetivos num mural único para descobrir conflitos ("o KR de Marketing traz leads baratos mas piora o KR de Retenção de Produto") antes de começar a executar!`
                }
            ],
            '2. Execução, Cadências & Conexão com o Backlog': [
                {
                    id: 'okr-checkins-scoring',
                    title: 'Cadência Semanal (Check-in PPP), Índice de Confiança & Scoring 0.0–1.0',
                    icon: '🔄',
                    description: 'Como evitar o efeito "OKR de gaveta": rito semanal de 15 minutos, termômetro de confiança (0–10) e fechamento trimestral sem punição.',
                    content: `# 🔄 Check-in Semanal, Confiança & Scoring Trimestral

OKRs escritos em janeiro e lidos só em março são apenas "resoluções de Ano Novo corporativas". O segredo da execução está no **Check-in Semanal de 15 minutos**.

## 1. O Rito Semanal em 4 Quadrantes (Check-in OKR)
Toda segunda ou sexta, o time olha o painel de OKRs por 15 minutos respondendo:
1. **Progresso Atual do KR:** qual o número real hoje vs. linha esperada da semana?
2. **Nível de Confiança (0 a 10 ou Verde/Amarelo/Vermelho):** *"Com o que sabemos hoje, qual nossa confiança de atingir o KR até o fim do trimestre?"*
3. **Impedimentos & Aprendizados:** o que descobrimos que travou ou surpreendeu?
4. **Prioridades da Semana (P1):** quais 2–3 iniciativas do backlog têm maior chance de mover o ponteiro nos próximos 5 dias?

> **Dica de Ouro:** Se a confiança cai de 7 para 4 na Semana 5, **não é fracasso — é sinal precoce** para pivotar as iniciativas enquanto ainda há 7 semanas no trimestre!

## 2. Pontuação Trimestral (Scoring 0.0 – 1.0)
- **0.0 – 0.3 (Vermelho):** Não fizemos progresso real (investigar causa raiz, falta de foco ou erro de diagnóstico).
- **0.4 – 0.6 (Amarelo):** Progresso relevante, mas abaixo do alvo — capturar aprendizados.
- **0.7 – 1.0 (Verde):** Sucesso excelente em OKRs aspiracionais!

## 3. Regra Sagrada: OKR NÃO é Fórmula Direta de Bônus/PLR
Atrelar remuneração variável diretamente à nota do OKR gera **sandbagging** (times propõem metas ridiculamente fáceis para garantir 1.0 e escondem riscos nos check-ins). Use OKR para **foco, aprendizagem e alinhamento**, nunca como chicote.`
                },
                {
                    id: 'okr-backlog-antipadroes',
                    title: 'Conectando OKRs ao Product Backlog & Os 7 Anti-Padrões Fatais',
                    icon: '🛡️',
                    description: 'Como impedir que o dia a dia engula os OKRs, medir % do backlog alinhado a KRs e blindar o programa contra os erros clássicos.',
                    content: `# 🛡️ Conectando OKRs ao Backlog & Os 7 Anti-Padrões Fatais

## 1. O Elo Perdido: OKR ↔ Sprint / Kanban
Se o seu quadro Kanban ou Sprint Planning não referencia os OKRs, eles vivem em mundos paralelos:
- **Tag obrigatória no Board:** cada Épico/Feature no Jira ou TFS deve carregar a etiqueta do KR que pretende mover (ou \`BAU / Sustentação\`).
- **Regra 70/30 de Capacidade:** reserve explicitamente **60%–75%** da capacidade da squad para iniciativas ligadas aos KRs e **25%–40%** para sustentação/BAU — evitando o choque de realidade.
- **Sprint Review orientada a KR:** abra a Review mostrando o gráfico do KR **antes** de mostrar telas; pergunte *"o incremento da semana passada moveu o indicador?"*.

## 2. Os 7 Anti-Padrões Fatais de OKR
1. **OKR Lista de Tarefas:** "Lançar app v2", "Migrar banco", "Fazer treinamento" (zero outcome).
2. **Inflação de OKRs:** 8 Objetivos e 30 KRs por squad — quando tudo é prioridade, nada é prioridade.
3. **Set and Forget:** escrever no início do trimestre e só lembrar na apresentação de fechamento.
4. **Top-Down Autoritário:** diretoria impõe KRs sem escutar a realidade da operação.
5. **Atrelar OKR a Punição / Bônus Individual:** destrói transparência e ambição.
6. **KRs sem Dono ou sem Dado Confiável:** passar 6 semanas descobrindo como extrair a métrica.
7. **Esquecer Métricas de Guarda:** bater a meta de aquisição queimando margem ou suporte.`
                }
            ]
        },
        cheatsheetHtml: `
            <div style="padding:18px 24px 36px; background:#fff; border-radius:12px;">
                <h2 style="color:#0f172a; margin:0 0 12px;">🧭 Checklist de Ouro antes de Aprovar um OKR</h2>
                <pre class="tool-code-block"><code>1. Foco          : Máximo 3 Objetivos e 2–4 Key Results por Objetivo?
2. Outcome       : Cada KR mede mudança real (De X → Para Y) e NÃO uma tarefa?
3. Dado Vivo     : Já sabemos de onde sai o número toda semana sem depender de milagre?
4. Guardrail     : Existe métrica de saúde/qualidade impedindo "atalhos tóxicos"?
5. Cadência      : Check-in semanal de 15 min já está na agenda do time?
6. Backlog       : Pelo menos 60% das iniciativas do trimestre apontam para esses KRs?</code></pre>
            </div>
        `
    });

    // =========================================================================
    // 2. LEAN, PDCA, A3 & PENSAMENTO SISTÊMICO (lean-pdca-view)
    // =========================================================================
    window.createStandardToolView({
        containerId: 'lean-pdca-view',
        kbColorKey: 'lean-pdca-view',
        enablePerItemInfographic: true,
        title: 'Lean, PDCA, A3 & Pensamento Sistêmico',
        badge: 'Novo Módulo P0 · Melhoria Contínua Científica',
        icon: '⚙️',
        tagline: 'A base científica de resolução de problemas complexos, eliminação de desperdícios e melhoria contínua sustentável',
        description: 'Domine as ferramentas científicas que separam agilidade cosmética de transformação real: os <strong>5 Princípios Lean & 7+1 Desperdícios</strong> no desenvolvimento de software, <strong>Pensamento Sistêmico</strong> (Software Zen), <strong>Análise Sistemática de Causas (TASC / 5 Porquês / Ishikawa)</strong>, <strong>Relatório A3</strong> em 1 página e <strong>Ciclo PDCA / PDSA</strong>.',
        themeColor: '#d97706',
        themeGradient: 'linear-gradient(135deg, #78350f 0%, #0f172a 58%, #451a03 100%)',
        itemType: 'Lean & Melhoria Contínua',
        pills: [
            { text: '⚙️ 5 Princípios Lean & 7 Desperdícios' },
            { text: '🧠 Pensamento Sistêmico' },
            { text: '📄 Relatório A3 + TASC / 5 Porquês' },
            { text: '🔄 Ciclo PDCA / PDSA' },
            { text: '🚀 Imersão 9 Lentes + 3 Calculadoras' }
        ],
        tabs: [
            { id: 'all', label: '🌟 Guia Completo (4)' },
            { id: '1. Lean & Sistêmico', label: '⚙️ Lean & Sistêmico' },
            { id: '2. A3, TASC & PDCA', label: '📄 A3, TASC & PDCA' },
            { id: 'cheatsheet', label: '🧭 Roteiro de Resolução de Problemas' }
        ],
        data: {
            '1. Lean & Pensamento Sistêmico': [
                {
                    id: 'lean-principios-desperdicios',
                    title: 'Os 5 Princípios Lean & Os 7 Desperdícios no Software (Mary Poppendieck)',
                    icon: '⚙️',
                    description: 'Como enxergar e eliminar desperdícios invisíveis (trabalho parcialmente feito, handoffs, troca de contexto e defeitos) otimizando o fluxo de valor ponta a ponta.',
                    content: `# ⚙️ Os 5 Princípios Lean & Os 7 Desperdícios no Software

O pensamento **Lean** (nascido no Sistema Toyota de Produção e adaptado para software por Mary e Tom Poppendieck) tem um princípio motor: **maximizar o valor entregue ao cliente eliminando sistematicamente tudo o que não agrega valor (Muda / Desperdício)**.

## 1. Os 5 Princípios Lean
1. **Especificar Valor:** sob a ótica de quem usa/paga, não do departamento interno.
2. **Mapear o Fluxo de Valor (Value Stream):** enxergar do conceito ao caixa onde o item fica esperando em fila.
3. **Criar Fluxo Contínuo:** reduzir lotes, remover gargalos e eliminar interrupções.
4. **Estabelecer Sistema Puxado (Pull):** produzir sob demanda real, nunca empurrando estoque.
5. **Buscar a Perfeição (Kaizen):** melhorar continuamente com ciclos curtos de aprendizado.

## 2. Os 7 Desperdícios Clássicos no Desenvolvimento de Software
| Desperdício Lean | Como aparece na Engenharia / Produto | Antídoto Prático |
| :--- | :--- | :--- |
| **1. Trabalho Parcialmente Feito** | Branches abertas há 3 semanas, specs não implementadas, código não deployado | Limitar WIP + CI/CD + fatias pequenas |
| **2. Features Extras (Overprocessing)** | Construir telas/opções que < 10% dos usuários usam | Product Discovery + MVP + validação de uso |
| **3. Reaprendizado / Perda de Conhecimento** | Falta de documentação viva, turnover sem registro | ADRs, Specs no Git, pair programming |
| **4. Handoffs (Passagens de Bastão)** | Passar ticket entre 5 silos (Analista → Dev → QA → DBA → Ops) | Squads multidisciplinares ponta a ponta |
| **5. Atrasos / Filas (Waiting)** | Esperar aprovação de comitê, ambiente ou PR parado 4 dias | Automação, SLA de review, autonomia |
| **6. Troca de Contexto (Task Switching)** | 1 dev alocado em 3 projetos paralelos perde ~40% em setup mental | Foco em 1 item por vez (Stop Starting, Start Finishing) |
| **7. Defeitos (Bugs / Retrabalho)** | Bugs encontrados semanas depois em produção | TDD/BDD, qualidade embutida (Built-in Quality) |`
                },
                {
                    id: 'pensamento-sistemico-causas',
                    title: 'Pensamento Sistêmico: Otimização Global vs. Local & Loops de Feedback',
                    icon: '🧠',
                    description: 'Por que "melhorar" uma parte isolada frequentemente piora o sistema inteiro — e como usar loops causais e pontos de alavancagem.',
                    content: `# 🧠 Pensamento Sistêmico na Agilidade

Como ensina Russell Ackoff e o material de **Pensamento Sistêmico (Software Zen)**:

> *"Um sistema não é a soma de suas partes; é o produto das suas interações. Se você otimiza cada parte separadamente, quase sempre piora o desempenho do todo."*

## 1. Otimização Local × Otimização Global
- **Exemplo clássico:** Cobrar o time de Desenvolvimento para fechar mais pontos/hora (otimização local) gera uma avalanche de PRs que trava o QA e dobra os bugs em produção (piora global!).
- **Regra sistêmica:** Antes de acelerar qualquer etapa, identifique **onde está a restrição global** do fluxo de ponta a ponta.

## 2. Os 4 Passos para Resolver Problemas Complexos
1. **Enxergar o Sistema Inteiro:** mapear atores, incentivos, filas e efeitos colaterais (não só o sintoma imediato).
2. **Separar Sintoma de Causa Raiz:** apagar incêndio resolve o sintoma de hoje e garante o mesmo incêndio semana que vem.
3. **Buscar Pontos de Alavancagem (Donella Meadows):** pequenas mudanças em regras, incentivos, métricas ou políticas explícitas geram mudanças enormes de comportamento.
4. **Testar em Ciclo Seguro (PDSA):** implementar a mudança como experimento observável e medir efeitos de 2ª ordem.`
                }
            ],
            '2. Relatório A3, TASC & Ciclo PDCA': [
                {
                    id: 'relatorio-a3-tasc',
                    title: 'Relatório A3 em 1 Página & Análise Sistemática de Causas (TASC)',
                    icon: '📄',
                    description: 'Como estruturar diagnósticos executivos profundos em uma única folha A3 combinando TASC, 5 Porquês e Diagrama de Ishikawa.',
                    content: `# 📄 Relatório A3 & Técnica de Análise Sistemática de Causas (TASC)

O **Relatório A3** (nomeado pelo tamanho da folha 297×420 mm usada na Toyota) não é um formulário burocrático: é um **método de pensamento científico e alinhamento visual em 1 página** que força clareza antes de sair implementando soluções precipitadas.

## 1. Os 7 Blocos Clássicos do Relatório A3
**Lado Esquerdo — Entender o Problema (50% do rigor):**
1. **Contexto / Título:** Por que este problema importa agora para o negócio?
2. **Situação Atual (com Dados):** Fatos, gráficos de tendência, impacto medido — zero achismo.
3. **Objetivo / Meta (Target):** De qual patamar para qual patamar queremos ir e em quanto tempo?
4. **Análise de Causa Raiz (TASC / 5 Porquês / Ishikawa):** Por que o gap existe de verdade?

**Lado Direito — Resolver & Sustentar:**
5. **Contramedidas (Hipóteses de Solução):** Ações diretamente ligadas às causas raízes (nunca lista genérica).
6. **Plano de Ação (5W2H):** Quem faz o quê, até quando, com qual critério de verificação?
7. **Acompanhamento & Padronização (Follow-up):** Como mediremos se a causa raiz realmente sumiu e como evitar regressão?

## 2. TASC (Análise Sistemática de Causas) + 5 Porquês
- Evite parar no 1º "Por quê?" (que geralmente culpa uma pessoa: *"Fulano esqueceu de rodar o teste"*).
- Desça até a **causa sistêmica/processual** (*"Por que o pipeline permite fazer merge sem a suíte de testes verde?"*).
- Combine com **Ishikawa (6M)** adaptado a software: *Pessoas, Processo, Ferramentas/Infra, Requisitos/Dados, Métricas/Incentivos e Ambiente* para não ter visão em túnel.`
                },
                {
                    id: 'ciclo-pdca-melhoria',
                    title: 'Ciclo PDCA / PDSA & Planos de Ação que Realmente Saem do Papel',
                    icon: '🔄',
                    description: 'Como rodar ciclos curtos Plan → Do → Check/Study → Act (Deming) conectados às Retrospectivas e ao Plano de Ação de Melhoria.',
                    content: `# 🔄 Ciclo PDCA / PDSA & Gestão do Plano de Ação

O **Ciclo PDCA** (Plan–Do–Check–Act, refinado por Deming para **PDSA** — *Study* em vez de apenas *Check*) é o motor científico da melhoria contínua:

## 1. As 4 Etapas com Rigor Real
- **P — Plan (Planejar):** Definir hipótese clara baseada na causa raiz (*"Se limitarmos o WIP de Code Review a 3 e criarmos horário fixo às 9h30, esperamos reduzir o tempo em Review de 36h para 12h em 2 Sprints"*).
- **D — Do (Executar em Escala Controlada):** Rodar o experimento com escopo pequeno e registrar observações reais.
- **C/S — Check / Study (Estudar Evidências):** Comparar o resultado real com a previsão da hipótese — o que funcionou e o que surpreendeu?
- **A — Act (Agir / Padronizar ou Ajustar):**
  - Funcionou? **Padronize** (vire política explícita no board / DoD / Acordo de Time).
  - Não funcionou? **Ajuste a hipótese** e inicie o próximo giro sem culpa!

## 2. Por que 80% dos Planos de Ação de Retrospectiva Morrem?
- Ações vagas ("melhorar comunicação") sem dono nem prazo.
- Lista de 12 ações simultâneas (WIP infinito de melhoria!).
- **Regra de ouro:** Escolha **1 a 2 experimentos PDCA por ciclo**, torne-os visíveis no topo do board Kanban e revise o indicador de eficácia na próxima Retrospectiva!`
                }
            ]
        },
        cheatsheetHtml: `
            <div style="padding:18px 24px 36px; background:#fff; border-radius:12px;">
                <h2 style="color:#0f172a; margin:0 0 12px;">🧭 Roteiro Rápido: Problema Complexo → Melhoria Padronizada</h2>
                <pre class="tool-code-block"><code>1. Evidência (A3 Esq.) : Meça o tamanho real do problema (Lead Time, bugs, fila, custo).
2. Causa Raiz (TASC)   : Pergunte "Por quê?" até chegar no sistema/processo (nunca culpe pessoas).
3. Hipótese (Plan)     : "Se mudarmos X, esperamos mover métrica Y de A para B em 2 semanas."
4. Experimento (Do)    : Teste pequeno em 1 squad ou 1 etapa do fluxo.
5. Estudo (Check/Study): Compare dados reais vs. hipótese com honestidade.
6. Padrão (Act)        : Funcionou? Registre no DoD/Acordo/Automação. Não? Gire novo PDCA!</code></pre>
            </div>
        `
    });
});
