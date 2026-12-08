// Atlas Interativo de 56 Métricas Ágeis, Fluxo, Scrum, DORA, Qualidade, Produto, Negócio & Time
// Com gráficos SVG simulados ao vivo em 3 cenários (Saudável · Atenção · Crítico) + fórmula, leitura e anti-padrões
// 100% autocontido e offline, montável via window.renderMetricsAtlas50(targetEl)
(function () {
    const CATEGORIES = [
        { id: 'all', label: '🌟 Todas (56)', color: '#0f172a' },
        { id: 'fluxo', label: '🌊 Fluxo & Kanban (8)', color: '#0284c7' },
        { id: 'scrum', label: '🔵 Scrum & Previsão (8)', color: '#2563eb' },
        { id: 'dora', label: '🚀 Engenharia & DORA (8)', color: '#7c3aed' },
        { id: 'qa', label: '🛡️ Qualidade & QA (8)', color: '#d97706' },
        { id: 'produto', label: '🎯 Produto & Discovery (8)', color: '#db2777' },
        { id: 'negocio', label: '💰 Negócio & C-Level (8)', color: '#059669' },
        { id: 'time', label: '🧭 Pessoas & Governança (8)', color: '#0d9488' }
    ];

    const CAT_MAP = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));

    // Helper compacto para definir cada métrica com dados reais nos 3 cenários (ok, warn, bad)
    function m(id, cat, name, type, formula, summary, howToRead, example, antipattern, action, bench, scenarios) {
        return { id, cat, name, type, formula, summary, howToRead, example, antipattern, action, bench, scenarios };
    }

    const METRICS = [
        // ================= 1. FLUXO & KANBAN (8) =================
        m('m01', 'fluxo', 'Lead Time (Pedido → Produção)', 'scatter',
            'Data de Entrega em Prod − Data de Criação do Pedido',
            'Mede o tempo total que o cliente espera desde o momento em que a demanda nasce no backlog até entrar em produção.',
            'Observe a dispersão dos pontos e a linha tracejada do Percentil 85% (SLE). Pontos muito acima da linha indicam filas ou bloqueios ocultos.',
            'Card AB#1234 pedido dia 02/04 e publicado em 11/04 → Lead Time = 9 dias.',
            'Usar média aritmética simples (outliers distorcem) ou pressionar devs sem atacar filas de aprovação.',
            'Trabalhe com Percentil 85% para dar previsibilidade ao cliente e reduza a fila antes do desenvolvimento.',
            'Meta típica: 85% ≤ 12 dias',
            {
                ok:   { kpi: '8,5d (P85)', pts: [4,5,6,5,7,6,8,7,6,8,9,7,5,8], ref: 10, labels: ['S1','S4','S8','S12'], unit: 'd' },
                warn: { kpi: '16d (P85)',  pts: [6,8,11,9,14,12,16,10,15,13,18,12,14,16], ref: 10, labels: ['S1','S4','S8','S12'], unit: 'd' },
                bad:  { kpi: '31d (P85)',  pts: [9,15,24,18,31,12,28,35,22,19,33,27,30,38], ref: 10, labels: ['S1','S4','S8','S12'], unit: 'd' }
            }
        ),
        m('m02', 'fluxo', 'Cycle Time (Início → Pronto)', 'scatter',
            'Data de Saída (Done) − Data de Início (In Progress)',
            'Mede quanto tempo o time leva para executar um item depois que ele efetivamente começa a ser trabalhado.',
            'Se o Cycle Time é baixo mas o Lead Time é alto, o gargalo está na fila de entrada/priorização (upstream), não na engenharia.',
            'Dev puxou história segunda 09h e foi para produção quinta 15h → Cycle Time = 3,3 dias.',
            'Comparar Cycle Time entre squads com tamanhos de histórias diferentes.',
            'Fatie histórias menores (1–3 dias) e limite o WIP para evitar troca de contexto.',
            'Meta típica: 85% ≤ 5 dias',
            {
                ok:   { kpi: '3,8d (P85)', pts: [2,3,2,4,3,2,3,4,3,3,4,2,3,4], ref: 5, labels: ['Item 1','Item 5','Item 10','Item 14'], unit: 'd' },
                warn: { kpi: '8,2d (P85)', pts: [3,5,7,4,8,6,9,5,7,8,6,9,7,8], ref: 5, labels: ['Item 1','Item 5','Item 10','Item 14'], unit: 'd' },
                bad:  { kpi: '17d (P85)',  pts: [5,12,16,8,19,14,17,9,21,15,18,13,16,20], ref: 5, labels: ['Item 1','Item 5','Item 10','Item 14'], unit: 'd' }
            }
        ),
        m('m03', 'fluxo', 'Throughput (Vazão Semanal)', 'bar',
            'Quantidade de itens entregues em Done por unidade de tempo (semana)',
            'Mostra o ritmo real de entrega de valor do sistema. É o principal insumo para previsões de Monte Carlo.',
            'Busque estabilidade (barras parecidas semana a semana). Quedas bruscas revelam lotes grandes, feriados ou impedimentos.',
            'Squad entregou 7, 8, 6, 9 itens nas últimas 4 semanas → Vazão média = 7,5 itens/semana.',
            'Inflar vazão criando micro-subtarefas sem valor real apenas para aumentar o número.',
            'Fatie itens em tamanhos razoavelmente uniformes (Right-Sizing) e remova bloqueios de QA/deploy.',
            'Estabilidade (CV < 30%)',
            {
                ok:   { kpi: '8,2 /sem', vals: [7,8,9,8,8,9,8,9], labels: ['S1','S2','S3','S4','S5','S6','S7','S8'], ref: 7 },
                warn: { kpi: '5,1 /sem', vals: [7,5,6,4,5,6,4,4], labels: ['S1','S2','S3','S4','S5','S6','S7','S8'], ref: 7 },
                bad:  { kpi: '2,4 /sem', vals: [6,1,2,0,5,1,2,2], labels: ['S1','S2','S3','S4','S5','S6','S7','S8'], ref: 7 }
            }
        ),
        m('m04', 'fluxo', 'WIP (Work in Progress)', 'line',
            'Total de itens iniciados e ainda não concluídos no quadro',
            'Pela Lei de Little (Cycle Time = WIP / Throughput), quanto mais trabalho simultâneo aberto, mais lento tudo fica.',
            'Compare a linha de WIP com a linha tracejada do Limite WIP combinado pelo time. Exceder o limite gera filas e atrasos.',
            'Squad de 5 pessoas com WIP Limit = 6 rodando 5 itens simultâneos (saudável) vs. 14 itens abertos (gargalo).',
            'Iniciar nova tarefa toda vez que alguém fica esperando review/QA, empilhando trabalho inacabado.',
            'Adote "Pare de começar, comece a terminar" e faça swarming para destravar cards parados.',
            'WIP ≤ Limite (ex: 6)',
            {
                ok:   { kpi: '5 itens', vals: [5,6,5,4,5,6,5,5], labels: ['D1','D3','D5','D7','D9','D11','D13','D15'], ref: 6 },
                warn: { kpi: '9 itens', vals: [6,7,8,9,8,10,9,9], labels: ['D1','D3','D5','D7','D9','D11','D13','D15'], ref: 6 },
                bad:  { kpi: '15 itens', vals: [7,9,11,13,14,15,16,15], labels: ['D1','D3','D5','D7','D9','D11','D13','D15'], ref: 6 }
            }
        ),
        m('m05', 'fluxo', 'Aging WIP (Idade dos Itens Abertos)', 'aging',
            'Hoje − Data em que o item entrou em In Progress (para itens ainda abertos)',
            'É o indicador preventivo nº 1 da Daily! Mostra quais itens em andamento estão envelhecendo antes de virarem atraso.',
            'Itens na zona verde seguem normais; na zona amarela exigem atenção; na vermelha (acima do P85) precisam de ação imediata na Daily.',
            'Card AB#1240 está há 8 dias em Code Review quando o SLE do time é 5 dias → alerta vermelho na Daily!',
            'Olhar só para o passado (itens concluídos) enquanto cards atuais apodrecem no quadro.',
            'Conduza a Daily da direita para a esquerda priorizando os pontos mais altos (mais velhos).',
            '0 itens na zona vermelha',
            {
                ok:   { kpi: '0 alertas', items: [{col:0,age:1},{col:1,age:2},{col:2,age:3},{col:3,age:3},{col:2,age:2}], max: 10 },
                warn: { kpi: '2 atenção', items: [{col:0,age:2},{col:1,age:5},{col:2,age:6},{col:3,age:4},{col:1,age:3}], max: 10 },
                bad:  { kpi: '3 críticos', items: [{col:0,age:4},{col:1,age:8},{col:2,age:9},{col:3,age:8},{col:2,age:6}], max: 10 }
            }
        ),
        m('m06', 'fluxo', 'Flow Efficiency (Eficiência de Fluxo)', 'stack',
            '(Tempo de Trabalho Ativo ÷ Lead Time Total) × 100%',
            'Revela quanto do tempo um item ficou realmente sendo trabalhado versus parado em filas esperando alguém.',
            'Na maioria das empresas tradicionais, a eficiência fica entre 5% e 15% (85%+ é espera!). Acima de 40% já é excelente.',
            'Card levou 10 dias no total, mas só 2 dias de trabalho efetivo (Dev+QA) e 8 dias em filas → Eficiência = 20%.',
            'Tentar fazer o Dev digitar mais rápido quando 80% do tempo é perdido esperando aprovação ou ambiente.',
            'Mapeie filas (VSM), automatize CI/CD, reduza handoffs e diminua tempo de resposta de Code Review.',
            'Meta: ≥ 40% ativo',
            {
                ok:   { kpi: '48% ativo', segs: [{l:'Trabalho Ativo',v:48,c:'#10b981'},{l:'Filas / Espera',v:38,c:'#94a3b8'},{l:'Bloqueado',v:14,c:'#f59e0b'}] },
                warn: { kpi: '22% ativo', segs: [{l:'Trabalho Ativo',v:22,c:'#f59e0b'},{l:'Filas / Espera',v:58,c:'#94a3b8'},{l:'Bloqueado',v:20,c:'#ef4444'}] },
                bad:  { kpi: '9% ativo',  segs: [{l:'Trabalho Ativo',v:9,c:'#ef4444'},{l:'Filas / Espera',v:65,c:'#94a3b8'},{l:'Bloqueado',v:26,c:'#be123c'}] }
            }
        ),
        m('m07', 'fluxo', 'CFD (Cumulative Flow Diagram)', 'cfd',
            'Contagem acumulada de itens por coluna do board ao longo do tempo',
            'Raio-X completo do fluxo: mostra em um único gráfico WIP (altura da faixa), Lead Time aproximado (largura horizontal) e Throughput (inclinação de Done).',
            'Faixas paralelas e constantes = fluxo saudável. Se uma faixa (ex: QA) alarga como um "funil aberto", ali está o gargalo!',
            'Faixa de Code Review dobrou de espessura em 2 semanas enquanto Done ficou plano → gargalo de revisão.',
            'Ignorar o alargamento de faixas intermediárias até a entrega atrasar na última semana.',
            'Aplique WIP Limit na etapa anterior à faixa que está inchando e redistribua capacidade para destravar.',
            'Faixas paralelas estáveis',
            {
                ok:   { kpi: 'Fluxo Estável', done:[5,10,16,22,28,35], qa:[8,13,19,25,31,38], dev:[12,17,23,29,35,42] },
                warn: { kpi: 'Gargalo QA',    done:[5,8,11,13,16,19],  qa:[8,14,20,26,33,40], dev:[12,18,25,32,39,46] },
                bad:  { kpi: 'WIP Explodindo',done:[5,6,7,8,9,10],     qa:[8,12,18,25,33,42], dev:[12,20,30,42,55,68] }
            }
        ),
        m('m08', 'fluxo', 'Blocker Clustering (Análise de Bloqueios)', 'bar',
            'Soma de horas/dias perdidos agrupados por causa-raiz de bloqueio',
            'Aplica Pareto (80/20) nos impedimentos para atacar as 2 causas que mais travam a squad em vez de apagar incêndios.',
            'Olhe para as 2 primeiras barras: normalmente 70%+ do tempo parado vem de apenas 1 ou 2 causas sistêmicas (ex: Ambiente ou Dependência Externa).',
            'No mês, 42h paradas por Ambiente Instável e 28h por Espera de Aprovação Externa vs. 5h por Dúvida de Negócio.',
            'Só tirar a bandeira vermelha do card quando destrava sem registrar o motivo e o tempo perdido.',
            'Registre tag de causa em todo bloqueio e leve o top-2 para ação sistêmica com liderança/plataforma.',
            '< 5% do tempo bloqueado',
            {
                ok:   { kpi: '6h/mês',  vals: [3,2,1,0,0], labels: ['Env','Dep','PO','PR','Sec'], ref: 8 },
                warn: { kpi: '28h/mês', vals: [12,8,4,3,1], labels: ['Env','Dep','PO','PR','Sec'], ref: 8 },
                bad:  { kpi: '74h/mês', vals: [34,22,9,6,3], labels: ['Env','Dep','PO','PR','Sec'], ref: 8 }
            }
        ),

        // ================= 2. SCRUM & PREVISIBILIDADE (8) =================
        m('m09', 'scrum', 'Sprint Burndown', 'dual',
            'Trabalho restante (itens ou pontos) dia a dia até o fim da Sprint',
            'Mostra se a squad está queimando o trabalho planejado da Sprint em ritmo sustentável para atingir a Sprint Goal.',
            'Linha real próxima da ideal tracejada = saudável. "Escada" reta até o dia 9 que despenca no dia 10 indica histórias grandes ou teste só no final.',
            'Sprint de 10 dias com 40 pontos; no dia 5 restam 21 pontos (alinhado com ideal = 20).',
            'Usar Burndown para microgerenciar devs individualmente em vez de inspecionar o risco da meta.',
            'Fatie histórias para queimar cards já a partir do Dia 2–3 da Sprint.',
            'Curva rente à ideal',
            {
                ok:   { kpi: 'No ritmo', a:[40,35,30,25,20,15,10,5,0], b:[40,36,31,24,20,14,9,4,0], la:'Ideal', lb:'Real' },
                warn: { kpi: 'Queda tardia', a:[40,35,30,25,20,15,10,5,0], b:[40,40,38,35,34,28,22,12,6], la:'Ideal', lb:'Real' },
                bad:  { kpi: 'Estouro', a:[40,35,30,25,20,15,10,5,0], b:[40,42,42,40,38,39,35,32,26], la:'Ideal', lb:'Real' }
            }
        ),
        m('m10', 'scrum', 'Release Burnup (Escopo vs. Concluído)', 'dual',
            'Curva acumulada de Escopo Total vs. Trabalho Concluído ao longo das Sprints',
            'Superior ao Burndown porque separa visualmente progresso do time de aumento de escopo (Scope Creep)!',
            'Quando a linha superior (Escopo) sobe sem parar, fica óbvio para stakeholders por que a data prevista se afastou.',
            'Escopo era 100 pontos; PO adicionou +30 pontos na Sprint 3 → linha de escopo sobe para 130 e projeta nova data.',
            'Esconder mudanças de escopo e culpar o time por "não entregar no prazo".',
            'Use o Burnup na Sprint Review para negociar trade-offs de escopo × data com transparência.',
            'Convergência clara na meta',
            {
                ok:   { kpi: '100% na data', a:[100,100,100,100,100,100], b:[15,32,50,68,85,100], la:'Escopo', lb:'Concluído' },
                warn: { kpi: '+20% escopo',  a:[100,100,110,115,120,120], b:[15,30,46,62,78,94],  la:'Escopo', lb:'Concluído' },
                bad:  { kpi: 'Scope Creep',  a:[100,115,130,145,160,175], b:[12,24,35,48,58,70],  la:'Escopo', lb:'Concluído' }
            }
        ),
        m('m11', 'scrum', 'Velocity (Velocidade da Sprint)', 'bar',
            'Soma dos Story Points apenas dos itens 100% Done ao final da Sprint',
            'Ajuda a própria squad a calibrar quanto trabalho cabe na próxima Sprint Planning (capacidade histórica).',
            'Procure estabilização após 3–5 Sprints. Variações enormes mostram histórias mal refinadas ou interrupções externas.',
            'Últimas 4 Sprints: 28, 31, 29, 32 pts → faixa saudável de planejamento = 28–32 pts.',
            'ANTI-PADRÃO CLÁSSICO: comparar Velocity do Time A com Time B ou usar como meta de bônus (gera inflação de pontos!).',
            'Use Velocity apenas internamente na squad e combine com Throughput/Monte Carlo para executivos.',
            'Desvio < 15% entre sprints',
            {
                ok:   { kpi: '31 pts/sp', vals: [29,31,30,32,31,33,30,32], labels: ['Sp1','Sp2','Sp3','Sp4','Sp5','Sp6','Sp7','Sp8'], ref: 30 },
                warn: { kpi: '25 pts/sp', vals: [32,20,28,19,27,22,29,23], labels: ['Sp1','Sp2','Sp3','Sp4','Sp5','Sp6','Sp7','Sp8'], ref: 30 },
                bad:  { kpi: 'Instável',  vals: [45,12,38,10,41,14,35,11], labels: ['Sp1','Sp2','Sp3','Sp4','Sp5','Sp6','Sp7','Sp8'], ref: 30 }
            }
        ),
        m('m12', 'scrum', 'Commitment Reliability (Say/Do Ratio)', 'bar',
            '(Itens/Pontos Entregues ÷ Itens/Pontos Comprometidos na Planning) × 100%',
            'Mede o nível de previsibilidade da squad em cumprir a meta que ela mesma assumiu.',
            'Faixa saudável é 80% a 95%. Abaixo de 70% há supercomprometimento; 100% cravado sempre pode indicar sub-desafio (sandbagging).',
            'Time assumiu 10 histórias na Sprint e concluiu 9 → Say/Do = 90%.',
            'Punir o time quando cai abaixo de 100% — faz a squad esconder riscos e estimar com gordura excessiva.',
            'Investigue na Retro o que atrapalhou os itens não concluídos (DoR fraco? interrupções? QA no fim?).',
            'Meta saudável: 80%–95%',
            {
                ok:   { kpi: '91%', vals: [88,92,90,94,89,93], labels: ['Sp1','Sp2','Sp3','Sp4','Sp5','Sp6'], ref: 85 },
                warn: { kpi: '71%', vals: [78,68,74,65,72,69], labels: ['Sp1','Sp2','Sp3','Sp4','Sp5','Sp6'], ref: 85 },
                bad:  { kpi: '46%', vals: [55,40,48,38,52,43], labels: ['Sp1','Sp2','Sp3','Sp4','Sp5','Sp6'], ref: 85 }
            }
        ),
        m('m13', 'scrum', 'Scope Creep (Mudança de Escopo na Sprint)', 'bar',
            '(Itens Adicionados após a Planning ÷ Escopo Inicial) × 100%',
            'Quantifica quantas demandas "furaram fila" depois que a Sprint já tinha começado.',
            'Quanto mais alto, mais o time perde foco da Sprint Goal e acumula itens inacabados.',
            'Sprint iniciou com 10 cards e entraram 4 urgências no meio → Scope Creep = 40%.',
            'Aceitar urgências sem tirar nada equivalente de dentro da Sprint.',
            'Crie uma raia explícita de Expedite/Sustentação (ex: 15% da capacidade) ou negocie troca 1-por-1 com o PO.',
            'Meta: ≤ 10% por Sprint',
            {
                ok:   { kpi: '6%',  vals: [5,8,4,6,7,5], labels: ['Sp1','Sp2','Sp3','Sp4','Sp5','Sp6'], ref: 10 },
                warn: { kpi: '21%', vals: [18,24,19,22,25,18], labels: ['Sp1','Sp2','Sp3','Sp4','Sp5','Sp6'], ref: 10 },
                bad:  { kpi: '44%', vals: [38,45,42,50,41,48], labels: ['Sp1','Sp2','Sp3','Sp4','Sp5','Sp6'], ref: 10 }
            }
        ),
        m('m14', 'scrum', 'Simulação de Monte Carlo (Previsão)', 'bar',
            '10.000 simulações aleatórias usando o Throughput histórico real da squad',
            'Substitui o "chute de data única" por probabilidades estatísticas reais (ex: 85% de chance de entregar até 15/06).',
            'O gráfico mostra a distribuição de cenários: use a marca de 85% de confiança para compromissos com diretoria/clientes.',
            'Para 35 histórias restantes com vazão histórica de 5–9/sem → 50% em 5 sem | 85% em 6,5 sem | 95% em 7,5 sem.',
            'Prometer o cenário otimista (50% = cara ou coroa!) como prazo fechado em contrato.',
            'Rode Monte Carlo semanalmente e comunique sempre intervalo + percentual de confiança.',
            'Compromisso no P85',
            {
                ok:   { kpi: 'P85: 6 sem', vals: [2,8,22,36,20,9,3], labels: ['4s','5s','5.5s','6s','6.5s','7s','8s'], ref: 20 },
                warn: { kpi: 'P85: 9 sem', vals: [1,4,12,24,26,19,14], labels: ['5s','6s','7s','8s','9s','10s','12s'], ref: 20 },
                bad:  { kpi: 'P85: 15 sem', vals: [1,2,6,11,18,25,37], labels: ['6s','8s','10s','12s','14s','15s','18s'], ref: 20 }
            }
        ),
        m('m15', 'scrum', 'Carry-Over Rate (Itens Arrastados)', 'line',
            '(Itens não concluídos que passam p/ próxima Sprint ÷ Total da Sprint) × 100%',
            'Expõe o sintoma clássico de histórias grandes demais ou gargalo de QA nos últimos 2 dias da Sprint.',
            'Tendência de queda indica bom fatiamento; acima de 25% constante mostra que a Sprint virou uma mini-cascata.',
            'De 12 histórias, 4 não terminaram e foram arrastadas para a Sprint seguinte → Carry-Over = 33%.',
            'Renomear histórias arrastadas ou dividi-las artificialmente só para zerar o indicador.',
            'Limite o tamanho máximo das histórias (ex: ≤ 3 dias) e antecipe testes com QA desde o Dia 2.',
            'Meta: ≤ 10%',
            {
                ok:   { kpi: '7%',  vals: [12,10,8,7,6,7], labels: ['Sp1','Sp2','Sp3','Sp4','Sp5','Sp6'], ref: 10 },
                warn: { kpi: '24%', vals: [18,22,25,20,27,24], labels: ['Sp1','Sp2','Sp3','Sp4','Sp5','Sp6'], ref: 10 },
                bad:  { kpi: '48%', vals: [35,42,45,50,48,52], labels: ['Sp1','Sp2','Sp3','Sp4','Sp5','Sp6'], ref: 10 }
            }
        ),
        m('m16', 'scrum', 'Backlog Health (Buffer Ready / DoR)', 'bar',
            'Sprints de trabalho já refinado (DoR OK) prontas no topo do Backlog',
            'Garante que a squad nunca pare por falta de histórias claras e também não desperdice meses refinando coisa velha.',
            'A zona ideal é 1,5 a 2,5 Sprints prontas à frente. Menos de 1 Sprint gera improviso; mais de 4 Sprints gera desperdício.',
            'Squad faz ~10 cards/Sprint e tem 18 cards com DoR aprovado → Buffer = 1,8 Sprints (ideal!).',
            'Refinar 6 meses de backlog adiantado — metade muda antes de ser codificada.',
            'Mantenha sessões curtas semanais de Refinamento (3 Amigos) focando apenas nas próximas 2 Sprints.',
            'Zona ideal: 1,5–2,5 Sprints',
            {
                ok:   { kpi: '2,0 Sprints', vals: [1.8,2.1,2.0,1.9,2.2,2.0], labels: ['Sp1','Sp2','Sp3','Sp4','Sp5','Sp6'], ref: 2 },
                warn: { kpi: '0,7 Sprint',  vals: [1.5,1.2,0.9,0.8,0.6,0.7], labels: ['Sp1','Sp2','Sp3','Sp4','Sp5','Sp6'], ref: 2 },
                bad:  { kpi: '0,2 Sprint',  vals: [0.8,0.5,0.3,0.2,0.1,0.2], labels: ['Sp1','Sp2','Sp3','Sp4','Sp5','Sp6'], ref: 2 }
            }
        ),

        // ================= 3. ENGENHARIA & DORA (8) =================
        m('m17', 'dora', 'Deployment Frequency (DORA #1)', 'bar',
            'Quantidade de deploys em Produção (branch main) por semana/dia',
            'Mede com que frequência a squad coloca código em produção. Deploys pequenos e frequentes têm MENOR risco que megadeploys mensais!',
            'Elite DORA: múltiplos deploys por dia (ou diário). High: semanal. Low: mensal ou trimestral.',
            'Squad publica em produção 6 vezes por semana (pequenos lotes) vs. 1 megadeploy de sexta-feira por mês.',
            'Fazer deploys vazios ou triviais só para inflar o gráfico.',
            'Automatize pipeline CI/CD (GitHub Actions), adote Feature Flags e quebre PRs em lotes menores.',
            'Elite: Diário · High: Semanal',
            {
                ok:   { kpi: '7 /sem (Elite)', vals: [5,6,7,6,8,7,8,7], labels: ['S1','S2','S3','S4','S5','S6','S7','S8'], ref: 5 },
                warn: { kpi: '1,5 /sem',       vals: [2,1,2,1,2,1,2,1], labels: ['S1','S2','S3','S4','S5','S6','S7','S8'], ref: 5 },
                bad:  { kpi: '0,25 /sem',      vals: [0,0,1,0,0,0,1,0], labels: ['S1','S2','S3','S4','S5','S6','S7','S8'], ref: 5 }
            }
        ),
        m('m18', 'dora', 'Lead Time for Changes (DORA #2)', 'line',
            'Tempo do 1º Commit até aquele código rodar em Produção (main)',
            'Mede a agilidade técnica da esteira de engenharia (Code Review + Testes + Homologação + Deploy).',
            'Quanto menor, mais rápido a squad consegue reagir a bugs, clientes e mudanças de mercado.',
            'Commit feito terça 10h, PR revisado 14h, validado e em produção quarta 10h → 24h (High/Elite!).',
            'Pular revisão de código ou testes automatizados apenas para baixar esse número (destrói o CFR!).',
            'Reduza tempo de espera de PR, paralelize testes no CI e automatize promoções teste → homol → main.',
            'Elite: < 1 dia · High: < 1 sem',
            {
                ok:   { kpi: '14 horas', vals: [28,24,20,18,16,15,14], labels: ['M1','M2','M3','M4','M5','M6','M7'], ref: 24 },
                warn: { kpi: '5,5 dias', vals: [4,5,6,5,7,6,5.5],      labels: ['M1','M2','M3','M4','M5','M6','M7'], ref: 3 },
                bad:  { kpi: '26 dias',  vals: [18,22,25,21,28,24,26], labels: ['M1','M2','M3','M4','M5','M6','M7'], ref: 7 }
            }
        ),
        m('m19', 'dora', 'Change Failure Rate — CFR (DORA #3)', 'bar',
            '(Deploys que geraram incidente, rollback ou hotfix ÷ Total de Deploys) × 100%',
            'Equilibra velocidade com estabilidade! Mostra se a squad está entregando rápido com qualidade ou quebrando produção.',
            'Elite DORA: 0% a 5% (ou <15% High). Acima de 20% significa que bugs estão furando o CI/QA.',
            'De 20 deploys no mês, 1 exigiu hotfix → CFR = 5% (nível Elite!).',
            'Esconder hotfixes como "feature normal" para mascarar falhas de deploy.',
            'Reforce testes automatizados, Code Review criterioso (4 olhos + Open Code Review) e Smoke Tests pós-deploy.',
            'Elite: ≤ 5% · High: ≤ 15%',
            {
                ok:   { kpi: '4% (Elite)', vals: [6,5,4,5,3,4], labels: ['M1','M2','M3','M4','M5','M6'], ref: 15 },
                warn: { kpi: '18%',        vals: [14,16,20,17,19,18], labels: ['M1','M2','M3','M4','M5','M6'], ref: 15 },
                bad:  { kpi: '36%',        vals: [28,34,40,32,38,36], labels: ['M1','M2','M3','M4','M5','M6'], ref: 15 }
            }
        ),
        m('m20', 'dora', 'MTTR — Tempo Médio de Recuperação (DORA #4)', 'bar',
            'Média de tempo desde a detecção de um incidente em Prod até a restauração completa',
            'Como falhas eventualmente acontecem, MTTR mede a resiliência da squad em recuperar o serviço rapidamente.',
            'Elite: < 1 hora (rollback automatizado/feature flag). Baixo desempenho: vários dias.',
            'Erro 500 detectado às 14:10 → rollback para tag v2.3.0 concluído às 14:22 → MTTR = 12 minutos!',
            'Depender de 1 único especialista ("herói") para conseguir diagnosticar e restaurar produção.',
            'Tenha observabilidade/alertas, runbooks claros, rollback em 1 clique e Feature Flags desligáveis.',
            'Elite: < 60 min',
            {
                ok:   { kpi: '22 min',  vals: [35,28,25,20,18,22], labels: ['Inc1','Inc2','Inc3','Inc4','Inc5','Inc6'], ref: 60 },
                warn: { kpi: '3,8 h',   vals: [2.5,4,3.5,5,4.2,3.8], labels: ['Inc1','Inc2','Inc3','Inc4','Inc5','Inc6'], ref: 1 },
                bad:  { kpi: '18 h',    vals: [12,24,16,20,14,18], labels: ['Inc1','Inc2','Inc3','Inc4','Inc5','Inc6'], ref: 4 }
            }
        ),
        m('m21', 'dora', 'PR Cycle Time (Pickup · Review · Merge)', 'stack',
            'Tempo de Espera até 1ª Revisão + Tempo de Review + Tempo até Merge',
            'Mostra onde os Pull Requests ficam parados! Em 80% das squads, o maior vilão é o Pickup Time (PR esperando alguém abrir).',
            'Se a fatia "Espera (Pickup)" domina a barra, o problema não é código difícil — é falta de acordo de SLA de revisão entre Devs!',
            'PR aberto às 10h, Dev 2 só abriu no dia seguinte às 14h (28h Pickup), revisou em 20min e mergeou → gargalo 100% em Pickup.',
            'Deixar PRs abertos por dias acumulando conflitos com a branch teste.',
            'Combine SLA de Pickup (ex: revisar PRs até 4h úteis) + use AI Code Review (Open Code Review) como 1º filtro.',
            'Meta: Total < 12h úteis',
            {
                ok:   { kpi: '5h total',  segs: [{l:'Pickup 2h',v:40,c:'#0284c7'},{l:'Review 2h',v:40,c:'#10b981'},{l:'Merge 1h',v:20,c:'#6366f1'}] },
                warn: { kpi: '22h total', segs: [{l:'Pickup 15h',v:68,c:'#f59e0b'},{l:'Review 5h',v:23,c:'#0284c7'},{l:'Merge 2h',v:9,c:'#6366f1'}] },
                bad:  { kpi: '58h total', segs: [{l:'Pickup 44h',v:76,c:'#ef4444'},{l:'Review 10h',v:17,c:'#f59e0b'},{l:'Merge 4h',v:7,c:'#6366f1'}] }
            }
        ),
        m('m22', 'dora', 'PR Size (Tamanho do Pull Request)', 'bar',
            'Linhas adicionadas + alteradas por Pull Request (excluindo arquivos gerados)',
            'PRs gigantes (> 800 linhas) recebem "LGTM" sem leitura real! PRs pequenos (< 250 linhas) são revisados 5x mais rápido e acham 3x mais bugs.',
            'Concentre a maior parte das barras em P (<100) e M (100–250). Se GG (>600) domina, o fatiamento técnico precisa melhorar.',
            'Média de 180 linhas por PR → Dev 2 revisa em 15 minutos com atenção real.',
            'Juntar 4 features não relacionadas num único PR de 2.500 linhas.',
            'Quebre em PRs incrementais (use Feature Flags ou Draft PR quando houver dependência).',
            'Meta: ≥ 75% PRs ≤ 250 linhas',
            {
                ok:   { kpi: '165 linhas', vals: [42,38,15,5],  labels: ['P <100','M <250','G <600','GG 600+'], ref: 30 },
                warn: { kpi: '380 linhas', vals: [18,28,34,20], labels: ['P <100','M <250','G <600','GG 600+'], ref: 30 },
                bad:  { kpi: '790 linhas', vals: [8,12,28,52],  labels: ['P <100','M <250','G <600','GG 600+'], ref: 30 }
            }
        ),
        m('m23', 'dora', 'Code Churn / Rework Rate', 'line',
            '% de linhas de código reescritas ou apagadas menos de 21 dias após o commit',
            'Detecta requisitos mal esclarecidos, especificação fraca ou código feito às pressas que precisa ser refeito logo em seguida.',
            'Até 15% é normal (refatoração saudável). Acima de 30% aponta retrabalho crônico ou mudança de escopo tardia.',
            'Código de checkout reescrito 3 vezes em 2 semanas por falta de alinhamento nos 3 Amigos → Churn = 38%.',
            'Confundir refatoração planejada de legado com retrabalho em feature recém-criada.',
            'Invista em Spec-Driven Dev (Kiro) e 3 Amigos antes de codar.',
            'Meta: ≤ 15%',
            {
                ok:   { kpi: '11%', vals: [14,13,12,11,10,11], labels: ['S1','S2','S3','S4','S5','S6'], ref: 15 },
                warn: { kpi: '24%', vals: [18,21,26,22,25,24], labels: ['S1','S2','S3','S4','S5','S6'], ref: 15 },
                bad:  { kpi: '41%', vals: [32,38,44,39,43,41], labels: ['S1','S2','S3','S4','S5','S6'], ref: 15 }
            }
        ),
        m('m24', 'dora', 'CI Build Success & Pipeline Duration', 'dual',
            '% de execuções verdes do CI e tempo médio (minutos) do GitHub Actions',
            'Pipeline lento (> 20 min) ou quebrando toda hora destrói o fluxo dos Devs e incentiva lotes gigantes.',
            'Mantenha Taxa de Sucesso alta (≥ 90%) e Duração baixa (≤ 10 min) para feedback rápido a cada push.',
            'GitHub Actions roda Lint + Unit + Build em 4,5 minutos com 94% de sucesso.',
            'Desabilitar testes para o build "ficar mais rápido".',
            'Use cache de dependências, rode testes em paralelo e isole suíte E2E lenta para pós-merge em TESTE.',
            'Sucesso ≥ 90% · ≤ 10 min',
            {
                ok:   { kpi: '95% · 5m',  a:[94,95,96,94,96,95], b:[6,5.5,5,5.2,4.8,5],   la:'Sucesso %', lb:'Minutos' },
                warn: { kpi: '78% · 16m', a:[82,76,80,75,79,78], b:[12,14,15,17,16,16],   la:'Sucesso %', lb:'Minutos' },
                bad:  { kpi: '54% · 32m', a:[65,58,52,48,56,54], b:[24,28,30,35,31,32],   la:'Sucesso %', lb:'Minutos' }
            }
        ),

        // ================= 4. QUALIDADE & QA (8) =================
        m('m25', 'qa', 'Defect Escape Rate (Bugs que vazaram p/ Prod)', 'stack',
            '(Bugs encontrados em Produção ÷ Total de Bugs encontrados em QA + Prod) × 100%',
            'Avalia a eficácia da rede de proteção (BDD + Testes Unitários + QA em TESTE + Homol) antes do cliente.',
            'Quanto menor a fatia vermelha (Produção), melhor! Se > 20% dos bugs são descobertos pelo cliente, reforce Shift-Left e regressão.',
            'No mês: 22 bugs pegos em TESTE/QA e apenas 2 vazaram para Produção → Escape Rate = 8,3%.',
            'Culpar a QA sozinha — qualidade é responsabilidade da squad inteira (Dev + QA + PO).',
            'Para todo bug que escapar para produção, escreva um teste automatizado de regressão obrigatório.',
            'Meta: ≤ 10% vazamento',
            {
                ok:   { kpi: '8% em Prod',  segs: [{l:'Pegos em Dev/QA 92%',v:92,c:'#10b981'},{l:'Vazou p/ Prod 8%',v:8,c:'#ef4444'}] },
                warn: { kpi: '23% em Prod', segs: [{l:'Pegos em Dev/QA 77%',v:77,c:'#f59e0b'},{l:'Vazou p/ Prod 23%',v:23,c:'#ef4444'}] },
                bad:  { kpi: '46% em Prod', segs: [{l:'Pegos em Dev/QA 54%',v:54,c:'#94a3b8'},{l:'Vazou p/ Prod 46%',v:46,c:'#be123c'}] }
            }
        ),
        m('m26', 'qa', 'Defect Density (Defeitos por Entrega)', 'line',
            'Número de defeitos encontrados ÷ Quantidade de histórias ou KLOC entregues',
            'Mostra se módulos específicos do sistema estão gerando bugs recorrentes (hotspots de dívida técnica).',
            'Queda progressiva comprova maturidade de testes; picos indicam área frágil precisando de refatoração.',
            'Módulo de Pagamentos gerou 0,25 bugs/história após cobertura de testes vs. 1,8 bugs/história antes.',
            'Usar contagem de bugs para avaliar performance individual de desenvolvedor.',
            'Mapeie quais módulos concentram defeitos e priorize refatoração + testes de contrato ali.',
            'Tendência decrescente (< 0,3)',
            {
                ok:   { kpi: '0,22 /item', vals: [0.5,0.4,0.32,0.28,0.24,0.22], labels: ['R1','R2','R3','R4','R5','R6'], ref: 0.3 },
                warn: { kpi: '0,75 /item', vals: [0.5,0.6,0.7,0.8,0.72,0.75],   labels: ['R1','R2','R3','R4','R5','R6'], ref: 0.3 },
                bad:  { kpi: '1,65 /item', vals: [0.9,1.2,1.4,1.7,1.5,1.65],    labels: ['R1','R2','R3','R4','R5','R6'], ref: 0.3 }
            }
        ),
        m('m27', 'qa', 'Pirâmide de Testes & Cobertura Automatizada', 'bar',
            'Proporção e cobertura entre Unitários (base), Integração (meio) e E2E (topo)',
            'Uma pirâmide saudável tem muitos testes unitários rápidos, boa camada de integração/API e E2E enxutos para jornadas críticas.',
            'Se a barra de E2E/Manual é maior que Unitários ("casquinha de sorvete"), o CI fica lento e frágil.',
            '78% cobertura unitária + 65% integração API + 18 fluxos críticos E2E no Playwright.',
            'Perseguir 100% de cobertura com testes sem asserções reais só para passar no gate.',
            'Foque cobertura alta nas regras de negócio críticas (pagamentos, auth, cálculos) e automatize E2E essenciais.',
            'Unit ≥ 75% · Pirâmide equilibrada',
            {
                ok:   { kpi: '82% Unit', vals: [82,68,25,10], labels: ['Unit','API/Int','E2E','Manual'], ref: 75 },
                warn: { kpi: '45% Unit', vals: [45,35,55,45], labels: ['Unit','API/Int','E2E','Manual'], ref: 75 },
                bad:  { kpi: '15% Unit', vals: [15,12,40,85], labels: ['Unit','API/Int','E2E','Manual'], ref: 75 }
            }
        ),
        m('m28', 'qa', 'Flaky Test Rate (Testes Instáveis)', 'line',
            '(Execuções que falham e passam ao re-rodar sem mudar código ÷ Total de runs) × 100%',
            'Testes que "piscam" aleatoriamente destroem a confiança do time no CI — o Dev começa a ignorar alerta vermelho!',
            'Mantenha abaixo de 2%. Acima de 5%, o time desperdiça horas clicando em "Re-run jobs".',
            'De 200 runs no CI, 18 falharam por timeout aleatório de selector e passaram no retry → Flaky Rate = 9%.',
            'Colocar retry automático de 5x e fingir que o teste está saudável.',
            'Coloque testes flaky em quarentena imediatamente, corrija waits/mocks determinísticos e trate como bug P1.',
            'Meta: < 2%',
            {
                ok:   { kpi: '1,1%', vals: [2.4,1.8,1.5,1.3,1.0,1.1], labels: ['S1','S2','S3','S4','S5','S6'], ref: 2 },
                warn: { kpi: '6,8%', vals: [3.2,4.5,5.8,6.2,7.1,6.8], labels: ['S1','S2','S3','S4','S5','S6'], ref: 2 },
                bad:  { kpi: '18%',  vals: [9,12,15,17,20,18],        labels: ['S1','S2','S3','S4','S5','S6'], ref: 2 }
            }
        ),
        m('m29', 'qa', 'MTBF (Tempo Médio Entre Falhas)', 'line',
            'Tempo Total em Operação ÷ Número de Incidentes em Produção',
            'Complementa o MTTR: enquanto MTTR mede quão rápido você se recupera, MTBF mede quanto tempo o sistema roda sem cair.',
            'Curva ascendente mostra arquitetura e qualidade cada vez mais confiáveis.',
            '720 horas no mês com apenas 1 incidente leve → MTBF = 720h (30 dias).',
            'Ignorar degradações lentas (latência alta) e só contar queda total (500).',
            'Combine com post-mortems sem culpa (blameless) e testes de carga/caos.',
            'Tendência sempre crescente',
            {
                ok:   { kpi: '640h', vals: [220,310,400,480,560,640], labels: ['M1','M2','M3','M4','M5','M6'], ref: 400 },
                warn: { kpi: '180h', vals: [240,210,195,170,185,180], labels: ['M1','M2','M3','M4','M5','M6'], ref: 400 },
                bad:  { kpi: '42h',  vals: [110,85,68,55,48,42],      labels: ['M1','M2','M3','M4','M5','M6'], ref: 400 }
            }
        ),
        m('m30', 'qa', 'Bug Aging & SLA por Severidade (P0/P1/P2)', 'bar',
            'Tempo médio aberto por severidade comparado ao SLA combinado',
            'Mostra se bugs críticos estão sendo resolvidos na velocidade certa ou acumulando em um "cemitério de bugs".',
            'P0 precisa de resolução em horas; P1 em poucos dias; P2 priorizado ou descartado conscientemente.',
            'P0 = 2h (SLA 4h ✅) · P1 = 2,5d (SLA 3d ✅) · P2 = 12d (SLA 15d ✅).',
            'Marcar todo bug como P0 (quando tudo é urgente, nada é urgente) ou deixar 300 bugs velhos no backlog.',
            'Adote política Zero Bug Policy para P0/P1 e limpe trimestralmente P3 que nunca serão corrigidos.',
            '100% P0/P1 dentro do SLA',
            {
                ok:   { kpi: '100% SLA', vals: [2,18,60,120],  labels: ['P0(h)','P1(h)','P2(h)','P3(h)'], ref: 48 },
                warn: { kpi: '72% SLA',  vals: [6,54,140,260], labels: ['P0(h)','P1(h)','P2(h)','P3(h)'], ref: 48 },
                bad:  { kpi: '35% SLA',  vals: [18,120,310,500], labels: ['P0(h)','P1(h)','P2(h)','P3(h)'], ref: 48 }
            }
        ),
        m('m31', 'qa', 'Technical Debt Ratio (Dívida Técnica)', 'line',
            '(Custo para Remediar Dívida ÷ Custo para Desenvolver o Sistema) × 100%',
            'Índice Sonar/SQALE que traduz código complexo, duplicado e sem manutenção em risco financeiro visível para C-Level.',
            'Rating A ≤ 5% (excelente); B 6–10%; C 11–20%; acima de 20% cada nova feature fica exponencialmente mais cara.',
            'Projeto caiu de 14% para 4,2% (Nota A) reservando 15% da sprint para pagamento contínuo de dívida.',
            'Tratar dívida técnica como projeto separado que "faremos ano que vem" (nunca acontece).',
            'Aloque continuamente 15–20% da Flow Distribution em dívida técnica e aplique Quality Gate no PR.',
            'Rating A: ≤ 5%',
            {
                ok:   { kpi: '4,2% (A)',  vals: [7.5,6.8,5.9,5.1,4.6,4.2], labels: ['Q1','Q2','Q3','Q4','Q5','Q6'], ref: 5 },
                warn: { kpi: '12,4% (C)', vals: [8.0,9.2,10.5,11.1,12.0,12.4], labels: ['Q1','Q2','Q3','Q4','Q5','Q6'], ref: 5 },
                bad:  { kpi: '26,5% (D)', vals: [14,17,19.5,22,24.5,26.5], labels: ['Q1','Q2','Q3','Q4','Q5','Q6'], ref: 5 }
            }
        ),
        m('m32', 'qa', 'SLO & Error Budget Restante (SRE)', 'line',
            'Orçamento de erro permitido no mês (ex: 99,9% = 43,2 min/mês de indisponibilidade)',
            'Cria equilíbrio objetivo entre Inovação (PM) e Estabilidade (Engenharia): enquanto há Error Budget, acelera-se deploy; se zerar, foco 100% em confiabilidade!',
            'Linha verde acima de 30% restante = pode lançar features normalmente. Zerou (0%) = congela features e corrige estabilidade.',
            'SLO 99,9% → dia 20 do mês ainda restam 68% do Error Budget → sinal verde para releases diárias!',
            'Exigir 100% de disponibilidade (custa infinito e paralisa qualquer entrega de produto).',
            'Defina SLOs por jornada crítica (Checkout, Login) com acordo prévio de política de Error Budget.',
            'Restante > 25% no mês',
            {
                ok:   { kpi: '72% livre', vals: [100,96,90,85,80,72], labels: ['D1','D6','D12','D18','D24','D30'], ref: 25 },
                warn: { kpi: '18% livre', vals: [100,82,64,45,28,18], labels: ['D1','D6','D12','D18','D24','D30'], ref: 25 },
                bad:  { kpi: '0% (Freeze)', vals: [100,68,35,10,0,0], labels: ['D1','D6','D12','D18','D24','D30'], ref: 25 }
            }
        ),

        // ================= 5. PRODUTO & DISCOVERY (8) =================
        m('m33', 'produto', 'North Star Metric (NSM)', 'line',
            'Métrica única que captura o valor real entregue ao cliente e prediz receita de longo prazo',
            'Alinha toda a empresa em torno de um único norte (ex: Noites Reservadas no Airbnb, Pedidos Concluídos c/ Sucesso no iFood).',
            'Curva consistente de crescimento junto com Input Metrics (ativação, frequência, retenção) comprova saúde real do produto.',
            'Plataforma SaaS B2B: "Equipes com ≥ 5 fluxos concluídos/semana" subiu de 1.200 para 3.400 no semestre.',
            'Escolher métrica de vaidade (ex: número de downloads ou contas criadas sem uso).',
            'Conecte cada OKR e Feature da squad a uma Input Metric que alimenta diretamente a North Star.',
            'Crescimento composto consistente',
            {
                ok:   { kpi: '3.420 (+28%)', vals: [1400,1750,2100,2520,2950,3420], labels: ['M1','M2','M3','M4','M5','M6'], ref: 2800 },
                warn: { kpi: '1.850 (+4%)',  vals: [1650,1720,1780,1760,1810,1850], labels: ['M1','M2','M3','M4','M5','M6'], ref: 2800 },
                bad:  { kpi: '1.120 (-19%)', vals: [1800,1680,1520,1390,1240,1120], labels: ['M1','M2','M3','M4','M5','M6'], ref: 2800 }
            }
        ),
        m('m34', 'produto', 'Feature Adoption Rate (Adoção de Funcionalidade)', 'line',
            '(Usuários Ativos que usaram a Feature ÷ Total de Usuários Elegíveis) × 100%',
            'Prova se o que a squad entregou em produção realmente resolveu um problema — ou virou "Feature Factory" que ninguém usa!',
            'Observe a curva nos primeiros 30 dias após lançamento. Se estagnar abaixo de 10%, investigue UX, descoberta ou valor real.',
            'Checkout Pix atingiu 46% de adoção em 30 dias após o lançamento na v2.4.0!',
            'Comemorar só o deploy em produção e nunca medir se clientes realmente adotaram.',
            'Instrumente eventos de telemetria ANTES do deploy (Definition of Done!) e revise 15 e 30 dias depois.',
            'Meta: ≥ 30% em 30 dias',
            {
                ok:   { kpi: '46% adoção', vals: [8,19,29,37,42,46], labels: ['D1','D5','D10','D15','D22','D30'], ref: 30 },
                warn: { kpi: '16% adoção', vals: [5,9,12,14,15,16],  labels: ['D1','D5','D10','D15','D22','D30'], ref: 30 },
                bad:  { kpi: '4% adoção',  vals: [4,5,4,3,4,4],      labels: ['D1','D5','D10','D15','D22','D30'], ref: 30 }
            }
        ),
        m('m35', 'produto', 'Time to Value — TTV (Tempo até o Aha Moment)', 'line',
            'Tempo entre o 1º acesso/cadastro e o momento em que o usuário obtém o 1º resultado real',
            'Quanto mais rápido o cliente sente o valor do produto, maior a conversão e menor o churn precoce.',
            'Busque uma curva em queda contínua eliminando fricções de onboarding, formulários longos e configurações manuais.',
            'Onboarding B2B caiu de 14 dias para 2 dias com templates prontos e importação em 1 clique.',
            'Achar que "criar conta" já é valor entregue.',
            'Mapeie o Aha Moment real, remova etapas desnecessárias e adicione templates prontos no 1º uso.',
            'Tendência decrescente',
            {
                ok:   { kpi: '12 min', vals: [45,34,25,19,15,12], labels: ['Q1','Q2','Q3','Q4','Q5','Q6'], ref: 15 },
                warn: { kpi: '48 min', vals: [55,52,50,49,47,48], labels: ['Q1','Q2','Q3','Q4','Q5','Q6'], ref: 15 },
                bad:  { kpi: '3,5 dias', vals: [48,60,72,78,82,84], labels: ['Q1','Q2','Q3','Q4','Q5','Q6'], ref: 24 }
            }
        ),
        m('m36', 'produto', 'Activation Rate (Funil de Ativação)', 'bar',
            '(Novos Usuários que atingem o Aha Moment ÷ Total de Cadastros) × 100%',
            'Mostra exatamente em qual degrau do funil os novos usuários desistem antes de virar clientes recorrentes.',
            'Cada barra mostra % restante na etapa. Uma queda abrupta entre duas barras aponta exatamente onde melhorar UX.',
            '100% Cadastro → 78% Criou Projeto → 54% Convidou Time → 44% 1ª Entrega (Ativação = 44%!).',
            'Investir pesado em mídia paga trazendo topo de funil enquanto 85% abandonam no 1º minuto.',
            'Conserte o maior vazamento do funil antes de acelerar aquisição.',
            'SaaS PLG bom: ≥ 35%–45%',
            {
                ok:   { kpi: '44% ativ.', vals: [100,82,62,44], labels: ['Cadastro','Setup','1º Uso','Aha!'], ref: 40 },
                warn: { kpi: '21% ativ.', vals: [100,64,38,21], labels: ['Cadastro','Setup','1º Uso','Aha!'], ref: 40 },
                bad:  { kpi: '7% ativ.',  vals: [100,40,16,7],  labels: ['Cadastro','Setup','1º Uso','Aha!'], ref: 40 }
            }
        ),
        m('m37', 'produto', 'Stickiness (DAU / MAU)', 'line',
            '(Usuários Ativos Diários ÷ Usuários Ativos Mensais) × 100%',
            'Mede o grau de hábito e engajamento: quantos dias por mês, em média, um usuário volta ao produto.',
            '20% = ~6 dias/mês (bom p/ SaaS B2B). 50%+ = uso quase diário (classe mundial, ex: Slack/WhatsApp).',
            '4.200 DAU ÷ 12.000 MAU = 35% de Stickiness (~10,5 dias/mês por usuário).',
            'Forçar notificações spam só para gerar clique artificial sem entregar utilidade.',
            'Construa loops naturais de retorno (alertas úteis, colaboração em equipe, relatórios acionáveis).',
            'SaaS B2B: ≥ 20%–30%',
            {
                ok:   { kpi: '35% DAU/MAU', vals: [24,27,29,31,33,35], labels: ['M1','M2','M3','M4','M5','M6'], ref: 25 },
                warn: { kpi: '17% DAU/MAU', vals: [20,19,18,17,18,17], labels: ['M1','M2','M3','M4','M5','M6'], ref: 25 },
                bad:  { kpi: '8% DAU/MAU',  vals: [15,13,11,10,9,8],   labels: ['M1','M2','M3','M4','M5','M6'], ref: 25 }
            }
        ),
        m('m38', 'produto', 'Cohort Retention Curve (Curva de Retenção)', 'line',
            '% dos usuários de uma safra (cohort) que continuam ativos em D1, D7, D30, D60, D90',
            'O indicador definitivo de Product-Market Fit (PMF)! Se a curva achata (platô > 0%), existe PMF; se cai a zero, o balde está furado.',
            'Olhe para o final da curva (D60–D90): ela estabilizou num patamar horizontal ou continua despencando?',
            'Cohort de Janeiro: D1 68% → D7 48% → D30 39% → D60 37% → D90 36% (achata em ~36% = forte PMF!).',
            'Olhar apenas retenção média global misturando clientes antigos com novos.',
            'Compare safras mês a mês para provar se novas features realmente elevaram o platô de retenção.',
            'Platô estável em D60–D90',
            {
                ok:   { kpi: '36% platô', vals: [100,68,48,39,37,36], labels: ['D0','D1','D7','D30','D60','D90'], ref: 30 },
                warn: { kpi: '18% cai',   vals: [100,54,34,24,20,18], labels: ['D0','D1','D7','D30','D60','D90'], ref: 30 },
                bad:  { kpi: '4% s/ PMF', vals: [100,38,19,10,6,4],   labels: ['D0','D1','D7','D30','D60','D90'], ref: 30 }
            }
        ),
        m('m39', 'produto', 'Sean Ellis PMF Score ("% Muito Decepcionado")', 'stack',
            '% de usuários ativos que responderiam "Muito decepcionado" se o produto deixasse de existir',
            'Regra de ouro validada em centenas de startups (Superhuman PMF Engine): ≥ 40% indica Product-Market Fit sólido.',
            'Abaixo de 40%, foque em melhorar o produto para o segmento mais apaixonado antes de escalar marketing.',
            'Pesquisa com 120 usuários ativos: 48% Muito Decepcionado · 34% Um pouco · 18% Não decepcionado → PMF atingido!',
            'Entrevistar quem nunca usou o produto de verdade (filtre quem usou ≥ 2x nos últimos 14 dias).',
            'Use o Superhuman Engine: dobre o que o grupo "Muito Decepcionado" ama e resolva objeções do grupo "Um pouco".',
            'Corte mágico PMF: ≥ 40%',
            {
                ok:   { kpi: '48% (PMF ✅)', segs: [{l:'Muito Decep. 48%',v:48,c:'#10b981'},{l:'Um pouco 34%',v:34,c:'#f59e0b'},{l:'Nada 18%',v:18,c:'#94a3b8'}] },
                warn: { kpi: '28% (Quase)',  segs: [{l:'Muito Decep. 28%',v:28,c:'#f59e0b'},{l:'Um pouco 44%',v:44,c:'#38bdf8'},{l:'Nada 28%',v:28,c:'#94a3b8'}] },
                bad:  { kpi: '13% (Sem PMF)',segs: [{l:'Muito Decep. 13%',v:13,c:'#ef4444'},{l:'Um pouco 35%',v:35,c:'#f59e0b'},{l:'Nada 52%',v:52,c:'#94a3b8'}] }
            }
        ),
        m('m40', 'produto', 'Discovery Velocity & Experiment Win Rate', 'bar',
            'Experimentos de Discovery rodados/mês e % de hipóteses validadas antes de codar',
            'Mede a capacidade do time de testar barato (protótipo/entrevista/fake door) antes de gastar meses de engenharia.',
            'Win Rate entre 30% e 50% é excelente (100% significa que o time só testa o óbvio e não inova!).',
            'Squad rodou 8 experimentos no mês, validou 3 hipóteses fortes e descartou 5 ideias ruins sem gastar código!',
            'Achar que experimento invalidado é "fracasso" — descobrir em 2 dias que a ideia não vende economiza R$ 200 mil!',
            'Mantenha cadência semanal de entrevistas com clientes (Continuous Discovery — Teresa Torres).',
            '≥ 4 experimentos/mês · 30–50% win',
            {
                ok:   { kpi: '8 exp · 42%', vals: [6,7,8,9,8,10], labels: ['M1','M2','M3','M4','M5','M6'], ref: 5 },
                warn: { kpi: '3 exp · 25%', vals: [4,3,2,3,4,3],  labels: ['M1','M2','M3','M4','M5','M6'], ref: 5 },
                bad:  { kpi: '0,5 exp',     vals: [1,0,1,0,1,0],  labels: ['M1','M2','M3','M4','M5','M6'], ref: 5 }
            }
        ),

        // ================= 6. NEGÓCIO & C-LEVEL (8) =================
        m('m41', 'negocio', 'Cost of Delay (CoD) & WSJF', 'bar',
            'WSJF = Cost of Delay (Valor + Urgência + Risco) ÷ Duração (Tamanho)',
            'A métrica mais poderosa de priorização executiva (Don Reinertsen): quanto dinheiro perdemos por SEMANA que esta iniciativa atrasa.',
            'Priorize sempre as barras com maior WSJF (alto custo de atraso ÷ entrega rápida) — maximiza retorno econômico total!',
            'Checkout Pix: CoD = R$ 80k/mês ÷ 2 sprints = WSJF 40 (Prioridade #1!) vs. Relatório Legado: WSJF 6.',
            'Priorizar pelo "quem grita mais alto" (HiPPO) ou só pelo tamanho pequeno ignorando valor econômico.',
            'Estime o Cost of Delay relativo na quarterly planning com PM, PO e Finanças.',
            'Sempre executar maior WSJF 1º',
            {
                ok:   { kpi: 'WSJF #1: 42', vals: [42,28,19,11,6], labels: ['Pix','App','CRM','BI','Leg'], ref: 20 },
                warn: { kpi: 'Prior. mista',vals: [18,22,16,15,12], labels: ['Pix','App','CRM','BI','Leg'], ref: 20 },
                bad:  { kpi: 'Sem critério',vals: [8,12,9,11,7],  labels: ['Pix','App','CRM','BI','Leg'], ref: 20 }
            }
        ),
        m('m42', 'negocio', 'ROI & Payback da Iniciativa', 'line',
            'ROI = ((Ganho − Investimento) ÷ Investimento) × 100% | Payback = mês em que zera',
            'Traduz o trabalho da squad na língua do CFO e do Board: em quantos meses o investimento se paga e quanto gera de retorno líquido.',
            'Observe onde a curva cruza a linha zero (Payback). Quanto mais cedo cruza e mais inclina acima, melhor o investimento.',
            'Squad custou R$ 180k em 2 meses; receita incremental de R$ 60k/mês → Payback no Mês 5 e ROI +133% em 12 meses!',
            'Calcular ROI só com projeção inicial e nunca confrontar com receita/economia real pós-lançamento.',
            'Revise o ROI realizado 90 dias após o lançamento e retroalimente o processo de Discovery.',
            'Payback ≤ 6–9 meses',
            {
                ok:   { kpi: 'ROI +135%', vals: [-180,-120,-60,0,75,160,245], labels: ['M1','M2','M3','M4','M5','M6','M7'], ref: 0 },
                warn: { kpi: 'ROI +22%',  vals: [-180,-155,-125,-95,-60,-20,40], labels: ['M1','M2','M3','M4','M5','M6','M7'], ref: 0 },
                bad:  { kpi: 'ROI -55%',  vals: [-180,-175,-165,-150,-135,-120,-100], labels: ['M1','M2','M3','M4','M5','M6','M7'], ref: 0 }
            }
        ),
        m('m43', 'negocio', 'LTV / CAC Ratio & CAC Payback', 'bar',
            'LTV (Valor do Ciclo de Vida do Cliente) ÷ CAC (Custo de Aquisição de Cliente)',
            'Avalia a sustentabilidade econômica do crescimento! Se custa mais atrair o cliente do que ele gera, crescer só acelera o prejuízo.',
            'LTV/CAC ≥ 3x é o benchmark saudável de SaaS (Payback < 12 meses). Abaixo de 1,5x o modelo está quebrado.',
            'CAC = R$ 1.200 · LTV = R$ 4.800 → LTV/CAC = 4,0x (saudável e escalável!).',
            'Esquecer custos de vendas/onboarding no cálculo do CAC ou usar margem bruta ignorando churn.',
            'Aumente LTV (retenção + expansão) e reduza CAC com Product-Led Growth (PLG).',
            'Meta SaaS: LTV/CAC ≥ 3,0x',
            {
                ok:   { kpi: '4,1x (Ótimo)', vals: [3.2,3.5,3.7,3.9,4.0,4.1], labels: ['Q1','Q2','Q3','Q4','Q5','Q6'], ref: 3 },
                warn: { kpi: '2,1x (Alerta)',vals: [2.6,2.4,2.3,2.2,2.1,2.1], labels: ['Q1','Q2','Q3','Q4','Q5','Q6'], ref: 3 },
                bad:  { kpi: '1,1x (Risco)', vals: [1.9,1.6,1.4,1.3,1.2,1.1], labels: ['Q1','Q2','Q3','Q4','Q5','Q6'], ref: 3 }
            }
        ),
        m('m44', 'negocio', 'MRR / ARR & Net Revenue Retention (NRR)', 'bar',
            'NRR = ((MRR Inicial + Expansão − Contração − Churn) ÷ MRR Inicial) × 100%',
            'A métrica favorita de investidores SaaS: NRR > 100% significa que a empresa cresce MESMO se não fechar nenhum cliente novo!',
            'Acima de 110%–120% = elite B2B (upsell supera churn). Abaixo de 90% = sangria de base instalada.',
            'MRR Inicial 100k + Expansão 22k − Churn 6k = 116k → NRR = 116%!',
            'Comemorar novas vendas enquanto o churn silenciosamente corrói a receita recorrente.',
            'Crie recursos de expansão natural (planos por uso/assentos) e combata churn com Customer Success + Produto.',
            'Meta B2B: NRR ≥ 110%',
            {
                ok:   { kpi: 'NRR 116%', vals: [108,110,112,114,115,116], labels: ['Q1','Q2','Q3','Q4','Q5','Q6'], ref: 100 },
                warn: { kpi: 'NRR 96%',  vals: [102,100,99,98,97,96],     labels: ['Q1','Q2','Q3','Q4','Q5','Q6'], ref: 100 },
                bad:  { kpi: 'NRR 81%',  vals: [94,91,88,85,83,81],       labels: ['Q1','Q2','Q3','Q4','Q5','Q6'], ref: 100 }
            }
        ),
        m('m45', 'negocio', 'Churn Rate (Cancelamento Mensal)', 'line',
            '(Clientes ou Receita Cancelada no Mês ÷ Base no Início do Mês) × 100%',
            'Mede a perda de clientes ou receita. Um churn de 5%/mês significa perder quase metade da carteira em 1 ano!',
            'Mantenha abaixo de 2% ao mês em B2B SMB e < 1% em Enterprise. Sempre separe Logo Churn de Revenue Churn.',
            'De 500 clientes, 6 cancelaram no mês → Logo Churn = 1,2% (saudável!).',
            'Olhar churn só depois que o cliente já pediu cancelamento (tarde demais!).',
            'Crie alertas de risco de churn (queda de uso/tickets abertos) e entreviste 100% dos clientes que saem.',
            'Meta B2B: < 2% ao mês',
            {
                ok:   { kpi: '1,2% /mês', vals: [2.1,1.8,1.6,1.4,1.3,1.2], labels: ['M1','M2','M3','M4','M5','M6'], ref: 2 },
                warn: { kpi: '3,6% /mês', vals: [2.5,2.8,3.1,3.3,3.5,3.6], labels: ['M1','M2','M3','M4','M5','M6'], ref: 2 },
                bad:  { kpi: '7,4% /mês', vals: [4.2,5.1,5.8,6.5,7.0,7.4], labels: ['M1','M2','M3','M4','M5','M6'], ref: 2 }
            }
        ),
        m('m46', 'negocio', 'Flow Distribution (Feature · Defect · Risk · Debt)', 'stack',
            '% da capacidade da squad gasta nos 4 tipos de trabalho (Flow Framework)',
            'Permite ao C-Level negociar trade-offs reais: se a squad gasta 60% apagando incêndio (Defeitos), não sobra capacidade para Inovação (Features)!',
            'Distribuição saudável típica: ~60% Features, ~15% Dívida Técnica, ~15% Risco/Segurança, ~10% Defeitos.',
            'Ao reservar 18% para Dívida Técnica por 2 trimestres, Defeitos caíram de 42% para 11% e Features voltaram a 62%!',
            'Alocar 100% em Features e 0% em Dívida Técnica — em 6 meses os defeitos engolem a squad.',
            'Defina cotas explícitas trimestrais com liderança técnica e produto e acompanhe toda Review.',
            'Equilíbrio: ~60% Feat / 15% Debt',
            {
                ok:   { kpi: '62% Features', segs: [{l:'Features 62%',v:62,c:'#10b981'},{l:'Debt 16%',v:16,c:'#6366f1'},{l:'Risco 12%',v:12,c:'#0284c7'},{l:'Bugs 10%',v:10,c:'#f59e0b'}] },
                warn: { kpi: '36% Features', segs: [{l:'Features 36%',v:36,c:'#10b981'},{l:'Debt 12%',v:12,c:'#6366f1'},{l:'Risco 14%',v:14,c:'#0284c7'},{l:'Bugs 38%',v:38,c:'#ef4444'}] },
                bad:  { kpi: '15% Features', segs: [{l:'Features 15%',v:15,c:'#10b981'},{l:'Debt 5%',v:5,c:'#6366f1'},{l:'Risco 12%',v:12,c:'#0284c7'},{l:'Bugs 68%',v:68,c:'#be123c'}] }
            }
        ),
        m('m47', 'negocio', 'CapEx vs. OpEx (Inovação vs. Sustentação)', 'stack',
            '% do orçamento de tecnologia em Novos Ativos/Inovação (CapEx) vs. Manutenção (OpEx)',
            'Visão estratégica para CFO/CTO sobre quanto do investimento em TI cria novos ativos de receita versus apenas manter luzes acesas.',
            'Empresas ágeis saudáveis buscam ≥ 60%–70% em evolução/inovação; quando OpEx passa de 60%, o legado está drenando o negócio.',
            'Modernização de arquitetura mudou a relação de 35% CapEx / 65% OpEx para 68% CapEx / 32% OpEx.',
            'Classificar bugs como "nova feature" apenas para maquiagem contábil.',
            'Classifique automaticamente por tipo de Work Item no Azure Boards (Épico de Inovação vs. Sustentação).',
            'Alvo saudável: ≥ 65% CapEx',
            {
                ok:   { kpi: '68% Inovação', segs: [{l:'Inovação (CapEx) 68%',v:68,c:'#059669'},{l:'Sustentação (OpEx) 32%',v:32,c:'#94a3b8'}] },
                warn: { kpi: '46% Inovação', segs: [{l:'Inovação (CapEx) 46%',v:46,c:'#f59e0b'},{l:'Sustentação (OpEx) 54%',v:54,c:'#94a3b8'}] },
                bad:  { kpi: '24% Inovação', segs: [{l:'Inovação (CapEx) 24%',v:24,c:'#ef4444'},{l:'Sustentação (OpEx) 76%',v:76,c:'#64748b'}] }
            }
        ),
        m('m48', 'negocio', 'NPS & CSAT (Lealdade & Satisfação)', 'stack',
            'NPS = % Promotores (9–10) − % Detratores (0–6)  [escala −100 a +100]',
            'NPS mede lealdade de longo prazo à marca/produto; CSAT mede satisfação imediata logo após uma interação ou entrega.',
            'NPS > 50 é zona de excelência (75+ classe mundial). Mais importante que o número é categorizar os comentários dos Detratores!',
            '68% Promotores − 12% Detratores = NPS +56 (Zona de Excelência!).',
            'Pedir nota 10 ao cliente ou atrelar bônus de atendimento ao NPS (gera manipulação).',
            'Feche o loop: ligue para detratores em até 48h e transforme padrões de reclamação em itens de Discovery.',
            'Zona Excelência: NPS ≥ +50',
            {
                ok:   { kpi: 'NPS +56', segs: [{l:'Promotores 68%',v:68,c:'#10b981'},{l:'Neutros 20%',v:20,c:'#cbd5e1'},{l:'Detratores 12%',v:12,c:'#ef4444'}] },
                warn: { kpi: 'NPS +18', segs: [{l:'Promotores 44%',v:44,c:'#10b981'},{l:'Neutros 30%',v:30,c:'#cbd5e1'},{l:'Detratores 26%',v:26,c:'#ef4444'}] },
                bad:  { kpi: 'NPS -14', segs: [{l:'Promotores 28%',v:28,c:'#10b981'},{l:'Neutros 30%',v:30,c:'#cbd5e1'},{l:'Detratores 42%',v:42,c:'#be123c'}] }
            }
        ),

        // ================= 7. PESSOAS & GOVERNANÇA (8) =================
        m('m49', 'time', 'Team Health Check (Modelo Spotify) & eNPS', 'bar',
            'Avaliação periódica do time (1–5) em dimensões: Clareza, Valor, Velocidade, Código, Suporte, Diversão',
            'Dá voz segura à squad para enxergar dores invisíveis antes que virem burnout ou pedidos de demissão.',
            'Barras abaixo de 3,0 exigem plano de ação imediato da liderança e do Agile Coach na Retrospectiva.',
            'Time pontuou 4,6 em Trabalho em Equipe e 2,4 em Facilidade de Release → prioridade total automatizar deploy!',
            'Fazer a pesquisa de clima/saúde e engavetar sem nenhuma ação visível (mata a confiança!).',
            'Rode a cada trimestre, escolha no máximo 2 dimensões vermelhas e dê retorno transparente das ações.',
            'Todas dimensões ≥ 3,8 / 5',
            {
                ok:   { kpi: '4,4 / 5,0', vals: [4.6,4.5,4.2,4.3,4.5,4.4], labels: ['Valor','Time','Deploy','Código','Apoio','Ritmo'], ref: 3.8 },
                warn: { kpi: '3,3 / 5,0', vals: [3.8,4.0,2.5,3.0,3.5,3.1], labels: ['Valor','Time','Deploy','Código','Apoio','Ritmo'], ref: 3.8 },
                bad:  { kpi: '2,2 / 5,0', vals: [2.6,3.0,1.5,1.8,2.2,2.0], labels: ['Valor','Time','Deploy','Código','Apoio','Ritmo'], ref: 3.8 }
            }
        ),
        m('m50', 'time', 'Psychological Safety Index (Segurança Psicológica)', 'line',
            'Pesquisa anônima (escala 1–5 — Amy Edmondson / Projeto Aristóteles Google)',
            'Principal preditor de times de alta performance: mede se as pessoas se sentem seguras para errar, pedir ajuda e discordar sem punição.',
            'Abaixo de 3,5 as pessoas escondem bugs, silenciam em Retros e param de propor melhorias.',
            'Após liderança adotar Post-Mortems sem culpa, o índice subiu de 3,1 para 4,5 em 2 trimestres.',
            'Cobrar transparência enquanto expõe ou culpa pessoas publicamente quando algo dá errado.',
            'Liderança deve modelar vulnerabilidade, celebrar aprendizado rápido e praticar blameless post-mortems.',
            'Meta: ≥ 4,2 / 5,0',
            {
                ok:   { kpi: '4,5 / 5,0', vals: [3.6,3.9,4.1,4.3,4.4,4.5], labels: ['Q1','Q2','Q3','Q4','Q5','Q6'], ref: 4.2 },
                warn: { kpi: '3,4 / 5,0', vals: [3.7,3.6,3.5,3.4,3.5,3.4], labels: ['Q1','Q2','Q3','Q4','Q5','Q6'], ref: 4.2 },
                bad:  { kpi: '2,3 / 5,0', vals: [3.2,2.9,2.7,2.5,2.4,2.3], labels: ['Q1','Q2','Q3','Q4','Q5','Q6'], ref: 4.2 }
            }
        ),
        m('m51', 'time', 'Bus Factor (Concentração de Conhecimento)', 'bar',
            'Número mínimo de pessoas que, se saírem de férias/empresa, paralisam o módulo',
            'Mede risco operacional de "heróis únicos"! Bus Factor = 1 é risco crítico de negócio.',
            'Qualquer barra em 1 (vermelho) significa ponto único de falha; o alvo seguro é ≥ 2–3 pessoas por domínio.',
            'Checkout tinha Bus Factor = 1; após Pair Programming e Code Review cruzado (Dev 1 + Dev 2), subiu para 3!',
            'Deixar sempre o mesmo Dev mexer no mesmo módulo porque "ele faz mais rápido".',
            'Pratique Code Review cruzado, Pair/Mob Programming e rotação de cards entre Dev 1 e Dev 2.',
            'Meta: ≥ 2–3 em todos módulos',
            {
                ok:   { kpi: 'Mín: 3 pessoas', vals: [3,3,4,3,3], labels: ['Pix','Auth','API','Front','CI/CD'], ref: 2 },
                warn: { kpi: '2 módulos = 1',  vals: [1,3,2,3,1], labels: ['Pix','Auth','API','Front','CI/CD'], ref: 2 },
                bad:  { kpi: '4 módulos = 1',  vals: [1,1,1,2,1], labels: ['Pix','Auth','API','Front','CI/CD'], ref: 2 }
            }
        ),
        m('m52', 'time', 'Cognitive Load (Carga Cognitiva — Team Topologies)', 'stack',
            'Proporção de Carga Intrínseca (domínio) · Extrínseca (burocracia/ferramentas) · Pertinente (inovação)',
            'Quando uma squad cuida de 8 sistemas legados + deploy manual, a Carga Extrínseca estoura o limite humano e trava a entrega.',
            'Minimize a fatia vermelha/cinza (Extrínseca = fricção de infra/processo) para maximizar a verde (Pertinente = resolver problemas do cliente!).',
            'Time de Plataforma criou pipeline self-service → Carga Extrínseca caiu de 52% para 18%!',
            'Empilhar mais sistemas na mesma squad sem reduzir complexidade operacional.',
            'Aplique Team Topologies: dê autonomia de plataforma self-service e escopo claro de domínio para cada Stream-Aligned Team.',
            'Extrínseca ≤ 20%',
            {
                ok:   { kpi: '18% fricção', segs: [{l:'Pertinente 54%',v:54,c:'#10b981'},{l:'Intrínseca 28%',v:28,c:'#0284c7'},{l:'Extrínseca 18%',v:18,c:'#94a3b8'}] },
                warn: { kpi: '42% fricção', segs: [{l:'Pertinente 28%',v:28,c:'#10b981'},{l:'Intrínseca 30%',v:30,c:'#0284c7'},{l:'Extrínseca 42%',v:42,c:'#f59e0b'}] },
                bad:  { kpi: '64% fricção', segs: [{l:'Pertinente 12%',v:12,c:'#10b981'},{l:'Intrínseca 24%',v:24,c:'#0284c7'},{l:'Extrínseca 64%',v:64,c:'#ef4444'}] }
            }
        ),
        m('m53', 'time', 'Cross-Squad Dependency Index (Dependências Externas)', 'bar',
            '% das histórias da squad que dependem de outra equipe para irem para produção',
            'Quanto mais dependências externas, menor a autonomia e maior o Lead Time (fila entre times multiplica espera!).',
            'Acima de 25% indica desenho organizacional errado (times por camada: time de Banco, time de Front, time de Infra).',
            'Após tornar a squad multidisciplinar (2 Devs Fullstack + QA + PO), dependências caíram de 55% para 12%.',
            'Tentar resolver excesso de dependências criando ainda mais reuniões de coordenação em vez de reorganizar o time.',
            'Estruture times orientados a fluxo de valor (Stream-Aligned) com APIs/contratos claros e autonomia de deploy.',
            'Meta: ≤ 15% dependentes',
            {
                ok:   { kpi: '11% dep.', vals: [22,18,15,13,12,11], labels: ['Q1','Q2','Q3','Q4','Q5','Q6'], ref: 15 },
                warn: { kpi: '34% dep.', vals: [28,30,32,35,33,34], labels: ['Q1','Q2','Q3','Q4','Q5','Q6'], ref: 15 },
                bad:  { kpi: '62% dep.', vals: [48,52,55,58,60,62], labels: ['Q1','Q2','Q3','Q4','Q5','Q6'], ref: 15 }
            }
        ),
        m('m54', 'time', 'OKR Progress & Confidence Score', 'bar',
            '% de avanço real dos Key Results (resultados mensuráveis) + nível de confiança (0–10)',
            'Conecta o trabalho diário da squad à estratégia da empresa — medindo OUTCOME (impacto), nunca lista de tarefas!',
            'Em OKRs ambiciosos (moonshots), 70%–85% é sucesso! Combine sempre progresso com confiança semanal nos check-ins.',
            'KR1 Conversão Pix: 84% · KR2 Reduzir TTV: 76% · KR3 CFR < 5%: 92% → Média OKR = 84%!',
            'Transformar OKR em checklist de entregas ("Lançar tela X = 100%") ou usar OKR como punição salarial.',
            'Faça check-ins quinzenais de 15 min revisando confiança e ajustando iniciativas quando um KR ficar amarelo/vermelho.',
            'Sucesso OKR: 70%–100%',
            {
                ok:   { kpi: '84% OKR', vals: [84,76,92,82], labels: ['KR1 Pix','KR2 TTV','KR3 CFR','KR4 NPS'], ref: 70 },
                warn: { kpi: '54% OKR', vals: [62,48,58,48], labels: ['KR1 Pix','KR2 TTV','KR3 CFR','KR4 NPS'], ref: 70 },
                bad:  { kpi: '26% OKR', vals: [30,18,35,20], labels: ['KR1 Pix','KR2 TTV','KR3 CFR','KR4 NPS'], ref: 70 }
            }
        ),
        m('m55', 'time', 'Focus Time vs. Meeting Load (% Tempo de Foco)', 'stack',
            '% da semana em blocos contínuos de foco (≥ 2h sem reunião) vs. Reuniões e Interrupções',
            'Engenharia e Produto precisam de fluxo profundo (Maker Schedule). Calendário picotado em reuniões de 30min destrói produtividade!',
            'Busque ≥ 65%–70% de tempo de foco para Devs/QA. Se reuniões passarem de 35%, faça faxina de agendas imediatamente.',
            'Squad consolidou cerimônias e criou "Quarta Sem Reunião" → Tempo de Foco subiu de 44% para 72%!',
            'Adicionar mais status meetings para "cobrar velocidade" (piora ainda mais a velocidade!).',
            'Substitua reuniões de status por board atualizado automaticamente (GitHub Actions + Azure Boards) e comunicação assíncrona.',
            'Meta Makers: ≥ 65% foco',
            {
                ok:   { kpi: '72% foco', segs: [{l:'Foco Profundo 72%',v:72,c:'#10b981'},{l:'Cerimônias 18%',v:18,c:'#0284c7'},{l:'Ad-hoc 10%',v:10,c:'#cbd5e1'}] },
                warn: { kpi: '48% foco', segs: [{l:'Foco Profundo 48%',v:48,c:'#f59e0b'},{l:'Reuniões 34%',v:34,c:'#ef4444'},{l:'Interrupções 18%',v:18,c:'#94a3b8'}] },
                bad:  { kpi: '26% foco', segs: [{l:'Foco Profundo 26%',v:26,c:'#ef4444'},{l:'Reuniões 48%',v:48,c:'#be123c'},{l:'Interrupções 26%',v:26,c:'#64748b'}] }
            }
        ),
        m('m56', 'time', 'Onboarding Ramp-Up (Dias até 1º PR em Prod)', 'line',
            'Dias desde a entrada de um novo Dev até o 1º Pull Request mergeado e publicado em Produção',
            'Termômetro perfeito de documentação, clareza do ambiente local, CI/CD e cultura de acolhimento da squad.',
            'Times maduros colocam o novo Dev fazendo 1º PR simples na primeira semana (≤ 5 dias). Mais de 30 dias sinaliza caos técnico.',
            'Com README automatizado, Docker local e buddy dedicado, o ramp-up caiu de 28 dias para 4 dias!',
            'Deixar o novo integrante semanas só "lendo wikis desatualizadas" sem tocar em código.',
            'Prepare um card de boas-vindas pequeno, pairing nos 3 primeiros dias e setup local em 1 comando.',
            'Meta: ≤ 5 dias úteis',
            {
                ok:   { kpi: '4 dias',  vals: [18,14,10,7,5,4],  labels: ['H1','H2','H3','H4','H5','H6'], ref: 5 },
                warn: { kpi: '16 dias', vals: [18,17,15,18,16,16], labels: ['H1','H2','H3','H4','H5','H6'], ref: 5 },
                bad:  { kpi: '36 dias', vals: [22,26,30,32,35,36], labels: ['H1','H2','H3','H4','H5','H6'], ref: 5 }
            }
        )
    ];

    function injectStyles() {
        if (document.getElementById('ma50-styles')) return;
        const st = document.createElement('style');
        st.id = 'ma50-styles';
        st.textContent = `
            .ma50-wrap { padding: 10px 4px 48px; max-width: 1280px; margin: 0 auto; font-family: 'Inter', 'Segoe UI', system-ui, sans-serif; color: #0f172a; }
            .ma50-hero {
                background: linear-gradient(135deg, #064e3b 0%, #0f172a 55%, #1e1b4b 100%);
                color: #f8fafc; border-radius: 18px; padding: 20px 24px; margin-bottom: 16px;
                border: 1px solid rgba(16, 185, 129, 0.35); box-shadow: 0 12px 28px rgba(2, 6, 23, 0.16);
                display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap;
            }
            .ma50-kicker { font-size: 0.72rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #6ee7b7; margin-bottom: 4px; }
            .ma50-hero h2 { margin: 0 0 6px; font-size: 1.32rem; font-weight: 900; color: #fff !important; border: none !important; padding: 0 !important; }
            .ma50-hero p { margin: 0; font-size: 0.86rem; color: #cbd5e1; max-width: 720px; line-height: 1.5; }
            .ma50-scen-group { display: flex; gap: 7px; flex-wrap: wrap; background: rgba(15,23,42,0.55); padding: 6px; border-radius: 12px; border: 1px solid rgba(148,163,184,0.3); }
            .ma50-scen-btn {
                border: 1px solid transparent; background: transparent; color: #e2e8f0; padding: 7px 12px; border-radius: 8px;
                font-size: 0.77rem; font-weight: 800; cursor: pointer; font-family: inherit; transition: all 0.15s ease;
            }
            .ma50-scen-btn:hover { background: rgba(255,255,255,0.1); }
            .ma50-scen-btn.active[data-sc="ok"]   { background: #059669; color: #fff; box-shadow: 0 4px 12px rgba(5,150,105,0.4); }
            .ma50-scen-btn.active[data-sc="warn"] { background: #d97706; color: #fff; box-shadow: 0 4px 12px rgba(217,119,6,0.4); }
            .ma50-scen-btn.active[data-sc="bad"]  { background: #e11d48; color: #fff; box-shadow: 0 4px 12px rgba(225,29,72,0.4); }

            .ma50-controls {
                background: #fff; border: 1.5px solid #e2e8f0; border-radius: 14px; padding: 14px 16px;
                margin-bottom: 16px; display: flex; flex-direction: column; gap: 11px;
            }
            .ma50-search-row { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; justify-content: space-between; }
            .ma50-input {
                flex: 1; min-width: 240px; padding: 9px 14px; border: 1.5px solid #cbd5e1; border-radius: 10px;
                font-size: 0.85rem; font-family: inherit; outline: none; transition: border-color 0.15s;
            }
            .ma50-input:focus { border-color: #10b981; box-shadow: 0 0 0 3px rgba(16,185,129,0.15); }
            .ma50-cats { display: flex; gap: 7px; flex-wrap: wrap; }
            .ma50-cat-pill {
                border: 1.5px solid #e2e8f0; background: #f8fafc; color: #334155; padding: 6px 11px; border-radius: 999px;
                font-size: 0.75rem; font-weight: 800; cursor: pointer; font-family: inherit; transition: all 0.14s ease;
            }
            .ma50-cat-pill:hover { border-color: #94a3b8; background: #f1f5f9; }
            .ma50-cat-pill.active { background: #0f172a; border-color: #0f172a; color: #fff; }

            /* Spotlight Detalhado da Métrica Selecionada */
            .ma50-detail {
                background: #fff; border: 2px solid #10b981; border-radius: 18px; padding: 20px 22px;
                margin-bottom: 18px; box-shadow: 0 10px 28px rgba(15, 23, 42, 0.08);
            }
            .ma50-detail-grid { display: grid; grid-template-columns: 6fr 6fr; gap: 20px; align-items: start; margin-top: 14px; }
            @media (max-width: 960px) { .ma50-detail-grid { grid-template-columns: 1fr; } }
            .ma50-chart-stage {
                background: #f8fafc; border: 1.5px solid #e2e8f0; border-radius: 14px; padding: 14px;
            }
            .ma50-info-box {
                background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 11px; padding: 10px 13px;
                font-size: 0.81rem; line-height: 1.5; color: #1e293b;
            }
            .ma50-info-box.anti { background: #fff1f2; border-color: #fecdd3; color: #9f1239; }
            .ma50-info-box.act  { background: #ecfdf5; border-color: #a7f3d0; color: #065f46; }
            .ma50-formula {
                font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 0.77rem; font-weight: 800;
                background: #0f172a; color: #a5f3fc; padding: 8px 12px; border-radius: 9px; margin-bottom: 10px;
            }

            /* Grade de 56 Cards com Mini-Gráficos */
            .ma50-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 13px; }
            .ma50-card {
                background: #fff; border: 1.5px solid #e2e8f0; border-radius: 14px; padding: 13px 14px;
                cursor: pointer; display: flex; flex-direction: column; gap: 8px; transition: all 0.16s ease;
                box-shadow: 0 2px 8px rgba(15, 23, 42, 0.03);
            }
            .ma50-card:hover { transform: translateY(-2px); border-color: #10b981; box-shadow: 0 8px 20px rgba(16, 185, 129, 0.12); }
            .ma50-card.selected { border-color: #059669; box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.22); background: #f0fdf4; }
            .ma50-card-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
            .ma50-card-title { font-size: 0.86rem; font-weight: 900; color: #0f172a; line-height: 1.28; }
            .ma50-kpi-pill {
                font-size: 0.69rem; font-weight: 900; padding: 3px 8px; border-radius: 999px; white-space: nowrap;
                font-family: ui-monospace, monospace;
            }
            .ma50-kpi-pill.ok   { background: #d1fae5; color: #065f46; }
            .ma50-kpi-pill.warn { background: #fef3c7; color: #92400e; }
            .ma50-kpi-pill.bad  { background: #ffe4e6; color: #be123c; }
            .ma50-mini-chart { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 6px; }
            .ma50-card-desc { font-size: 0.76rem; color: #475569; line-height: 1.45; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
            .ma50-card-foot { display: flex; align-items: center; justify-content: space-between; font-size: 0.69rem; font-weight: 800; color: #64748b; margin-top: auto; padding-top: 4px; border-top: 1px dashed #e2e8f0; }
        `;
        document.head.appendChild(st);
    }

    function scenColor(scen) {
        return scen === 'ok' ? '#10b981' : (scen === 'warn' ? '#f59e0b' : '#e11d48');
    }

    // Motor gráfico SVG vetorial puro (7 tipos reais de gráficos!)
    function renderChartSvg(metric, scen, large) {
        const d = metric.scenarios[scen];
        const col = scenColor(scen);
        const W = large ? 480 : 250;
        const H = large ? 210 : 96;
        const padL = large ? 34 : 14;
        const padR = large ? 16 : 8;
        const padT = large ? 20 : 10;
        const padB = large ? 28 : 16;
        const iw = W - padL - padR;
        const ih = H - padT - padB;

        if (metric.type === 'bar') {
            const vals = d.vals;
            const max = Math.max(...vals, d.ref || 0, 1) * 1.15;
            const bw = (iw / vals.length) * 0.66;
            const step = iw / vals.length;
            const refY = d.ref !== undefined ? padT + ih - (d.ref / max) * ih : null;
            return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;">
                <line x1="${padL}" y1="${padT+ih}" x2="${W-padR}" y2="${padT+ih}" stroke="#cbd5e1" stroke-width="1"/>
                ${refY !== null ? `<line x1="${padL}" y1="${refY}" x2="${W-padR}" y2="${refY}" stroke="#475569" stroke-width="1.2" stroke-dasharray="4 3"/>` : ''}
                ${vals.map((v, i) => {
                    const h = Math.max(2, (v / max) * ih);
                    const x = padL + i * step + (step - bw) / 2;
                    const y = padT + ih - h;
                    return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="4" fill="${col}" opacity="0.88"/>
                        ${large ? `<text x="${(x+bw/2).toFixed(1)}" y="${(y-4).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#334155">${v}</text>` : ''}
                        ${large && d.labels && d.labels[i] ? `<text x="${(x+bw/2).toFixed(1)}" y="${H-8}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748b">${d.labels[i]}</text>` : ''}`;
                }).join('')}
                ${large && refY !== null ? `<text x="${W-padR-2}" y="${refY-4}" text-anchor="end" font-size="9" font-weight="800" fill="#475569">Meta/Ref: ${d.ref}</text>` : ''}
            </svg>`;
        }

        if (metric.type === 'line') {
            const vals = d.vals;
            const minV = Math.min(...vals, d.ref || 0, 0);
            const maxV = Math.max(...vals, d.ref || 0, 1);
            const span = (maxV - minV) || 1;
            const pts = vals.map((v, i) => {
                const x = padL + (i / Math.max(1, vals.length - 1)) * iw;
                const y = padT + ih - ((v - minV) / span) * ih;
                return { x, y, v };
            });
            const poly = pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
            const area = `${padL},${padT+ih} ${poly} ${W-padR},${padT+ih}`;
            const refY = d.ref !== undefined ? padT + ih - ((d.ref - minV) / span) * ih : null;
            return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;">
                <line x1="${padL}" y1="${padT+ih}" x2="${W-padR}" y2="${padT+ih}" stroke="#cbd5e1" stroke-width="1"/>
                <polygon points="${area}" fill="${col}" opacity="0.14"/>
                ${refY !== null ? `<line x1="${padL}" y1="${refY.toFixed(1)}" x2="${W-padR}" y2="${refY.toFixed(1)}" stroke="#475569" stroke-width="1.2" stroke-dasharray="4 3"/>` : ''}
                <polyline points="${poly}" fill="none" stroke="${col}" stroke-width="${large ? 3 : 2.2}" stroke-linecap="round" stroke-linejoin="round"/>
                ${pts.map((p, i) => `
                    <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${large ? 4.2 : 2.6}" fill="${col}" stroke="#fff" stroke-width="1.2"/>
                    ${large ? `<text x="${p.x.toFixed(1)}" y="${(p.y-8).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="800" fill="#1e293b">${p.v}</text>` : ''}
                    ${large && d.labels && d.labels[i] ? `<text x="${p.x.toFixed(1)}" y="${H-8}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748b">${d.labels[i]}</text>` : ''}
                `).join('')}
                ${large && refY !== null ? `<text x="${W-padR-2}" y="${(refY-4).toFixed(1)}" text-anchor="end" font-size="9" font-weight="800" fill="#475569">Meta/Ref: ${d.ref}</text>` : ''}
            </svg>`;
        }

        if (metric.type === 'dual') {
            const all = [...d.a, ...d.b];
            const max = Math.max(...all, 1) * 1.1;
            const mapPts = (arr) => arr.map((v, i) => ({
                x: padL + (i / Math.max(1, arr.length - 1)) * iw,
                y: padT + ih - (v / max) * ih,
                v
            }));
            const pa = mapPts(d.a);
            const pb = mapPts(d.b);
            return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;">
                <line x1="${padL}" y1="${padT+ih}" x2="${W-padR}" y2="${padT+ih}" stroke="#cbd5e1" stroke-width="1"/>
                <polyline points="${pa.map(p=>`${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}" fill="none" stroke="#64748b" stroke-width="${large ? 2.2 : 1.7}" stroke-dasharray="5 3"/>
                <polyline points="${pb.map(p=>`${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}" fill="none" stroke="${col}" stroke-width="${large ? 3 : 2.2}" stroke-linecap="round"/>
                ${pb.map((p, i) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${large ? 3.8 : 2.3}" fill="${col}"/>
                    ${large && (i === 0 || i === pb.length - 1 || i === Math.floor(pb.length / 2)) ? `<text x="${p.x.toFixed(1)}" y="${H-8}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748b">P${i+1}</text>` : ''}`).join('')}
                ${large ? `
                    <rect x="${padL}" y="4" width="10" height="3" fill="#64748b"/><text x="${padL+14}" y="9" font-size="9.5" font-weight="800" fill="#475569">${d.la}</text>
                    <rect x="${padL+95}" y="4" width="10" height="3" fill="${col}"/><text x="${padL+109}" y="9" font-size="9.5" font-weight="800" fill="${col}">${d.lb}</text>
                ` : ''}
            </svg>`;
        }

        if (metric.type === 'scatter') {
            const pts = d.pts;
            const sorted = [...pts].sort((a, b) => a - b);
            const p85 = sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.85))];
            const max = Math.max(...pts, d.ref || 0, 1) * 1.15;
            const p85Y = padT + ih - (p85 / max) * ih;
            const refY = padT + ih - ((d.ref || p85) / max) * ih;
            return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;">
                <line x1="${padL}" y1="${padT+ih}" x2="${W-padR}" y2="${padT+ih}" stroke="#cbd5e1" stroke-width="1"/>
                <line x1="${padL}" y1="${p85Y.toFixed(1)}" x2="${W-padR}" y2="${p85Y.toFixed(1)}" stroke="${col}" stroke-width="1.6" stroke-dasharray="5 3"/>
                ${large ? `<line x1="${padL}" y1="${refY.toFixed(1)}" x2="${W-padR}" y2="${refY.toFixed(1)}" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2 3"/>` : ''}
                ${pts.map((v, i) => {
                    const x = padL + ((i + 0.5) / pts.length) * iw;
                    const y = padT + ih - (v / max) * ih;
                    const over = v > (d.ref || p85);
                    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${large ? 4.8 : 3.2}" fill="${over ? '#e11d48' : col}" opacity="0.88" stroke="#fff" stroke-width="1"/>`;
                }).join('')}
                ${large ? `
                    <text x="${W-padR-2}" y="${(p85Y-4).toFixed(1)}" text-anchor="end" font-size="9.5" font-weight="900" fill="${col}">Percentil 85% = ${p85}${d.unit||''}</text>
                    <text x="${padL}" y="${H-8}" font-size="9.5" font-weight="700" fill="#64748b">Itens entregues ao longo do tempo →</text>
                ` : ''}
            </svg>`;
        }

        if (metric.type === 'aging') {
            const cols = ['Análise', 'Dev', 'Review', 'QA'];
            const max = d.max || 10;
            const colW = iw / 4;
            return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;">
                <rect x="${padL}" y="${padT}" width="${iw}" height="${(ih*0.33).toFixed(1)}" fill="#fee2e2" opacity="0.7"/>
                <rect x="${padL}" y="${(padT+ih*0.33).toFixed(1)}" width="${iw}" height="${(ih*0.33).toFixed(1)}" fill="#fef3c7" opacity="0.7"/>
                <rect x="${padL}" y="${(padT+ih*0.66).toFixed(1)}" width="${iw}" height="${(ih*0.34).toFixed(1)}" fill="#d1fae5" opacity="0.7"/>
                ${[1,2,3].map(c => `<line x1="${(padL+c*colW).toFixed(1)}" y1="${padT}" x2="${(padL+c*colW).toFixed(1)}" y2="${padT+ih}" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>`).join('')}
                ${d.items.map((it, idx) => {
                    const x = padL + (it.col + 0.35 + (idx % 2) * 0.3) * colW;
                    const y = padT + ih - Math.min(1, it.age / max) * ih;
                    const c = it.age >= max * 0.67 ? '#be123c' : (it.age >= max * 0.34 ? '#d97706' : '#059669');
                    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${large ? 6.5 : 4}" fill="${c}" stroke="#fff" stroke-width="1.5"/>
                        ${large ? `<text x="${x.toFixed(1)}" y="${(y-9).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="900" fill="${c}">${it.age}d</text>` : ''}`;
                }).join('')}
                ${large ? cols.map((nm, i) => `<text x="${(padL+(i+0.5)*colW).toFixed(1)}" y="${H-8}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#334155">${nm}</text>`).join('') : ''}
            </svg>`;
        }

        if (metric.type === 'cfd') {
            const max = Math.max(...d.dev, 1) * 1.08;
            const mkArea = (arr) => {
                const top = arr.map((v, i) => `${(padL + (i / (arr.length - 1)) * iw).toFixed(1)},${(padT + ih - (v / max) * ih).toFixed(1)}`).join(' ');
                return `${padL},${padT+ih} ${top} ${W-padR},${padT+ih}`;
            };
            return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;">
                <polygon points="${mkArea(d.dev)}" fill="#818cf8" opacity="0.45"/>
                <polygon points="${mkArea(d.qa)}" fill="#38bdf8" opacity="0.6"/>
                <polygon points="${mkArea(d.done)}" fill="#10b981" opacity="0.8"/>
                ${large ? `
                    <text x="${padL+6}" y="12" font-size="9.5" font-weight="800" fill="#4f46e5">■ Dev</text>
                    <text x="${padL+56}" y="12" font-size="9.5" font-weight="800" fill="#0284c7">■ QA</text>
                    <text x="${padL+102}" y="12" font-size="9.5" font-weight="800" fill="#059669">■ Done (Concluído)</text>
                    <text x="${W-padR}" y="${H-8}" text-anchor="end" font-size="9.5" font-weight="700" fill="#64748b">Tempo (Semanas) →</text>
                ` : ''}
            </svg>`;
        }

        // stack (100% horizontal stacked bar)
        const total = d.segs.reduce((a, s) => a + s.v, 0) || 1;
        let acc = 0;
        const barH = large ? 46 : 26;
        const barY = large ? 62 : 24;
        return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;">
            ${d.segs.map((s) => {
                const w = (s.v / total) * iw;
                const x = padL + acc;
                acc += w;
                return `<rect x="${x.toFixed(1)}" y="${barY}" width="${Math.max(1, w - 1).toFixed(1)}" height="${barH}" rx="4" fill="${s.c}"/>
                    ${large && w > 52 ? `<text x="${(x + w/2).toFixed(1)}" y="${barY + barH/2 + 4}" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff">${s.v}%</text>` : ''}`;
            }).join('')}
            ${large ? d.segs.map((s, i) => `
                <rect x="${padL + (i % 2) * 215}" y="${barY + barH + 22 + Math.floor(i / 2) * 20}" width="11" height="11" rx="3" fill="${s.c}"/>
                <text x="${padL + 16 + (i % 2) * 215}" y="${barY + barH + 31 + Math.floor(i / 2) * 20}" font-size="10.5" font-weight="800" fill="#334155">${s.l}</text>
            `).join('') : `
                <text x="${padL}" y="${barY + barH + 18}" font-size="9" font-weight="800" fill="#475569">${d.segs[0].l}</text>
            `}
        </svg>`;
    }

    window.renderMetricsAtlas50 = function (targetEl) {
        if (!targetEl) return;
        injectStyles();

        let state = { cat: 'all', q: '', scen: 'ok', selectedId: 'm01' };

        targetEl.innerHTML = `
            <div class="ma50-wrap">
                <div class="ma50-hero">
                    <div>
                        <div class="ma50-kicker">Atlas Interativo · 56 Métricas Reais com Gráficos Simulados ao Vivo</div>
                        <h2>📊 56 Métricas Ágeis, Fluxo, DORA, QA, Produto &amp; C-Level</h2>
                        <p>Clique em qualquer métrica para explorar o <strong>gráfico simulado</strong>, fórmula, como interpretar e anti-padrões. Alterne o cenário à direita para ver <strong>na prática</strong> como cada gráfico muda entre um time Saudável, em Atenção ou Crítico!</p>
                    </div>
                    <div class="ma50-scen-group" id="ma50-scen">
                        <button class="ma50-scen-btn active" data-sc="ok">✅ Time Saudável</button>
                        <button class="ma50-scen-btn" data-sc="warn">⚠️ Atenção / Gargalo</button>
                        <button class="ma50-scen-btn" data-sc="bad">🚨 Crítico / Anti-padrão</button>
                    </div>
                </div>

                <div class="ma50-controls">
                    <div class="ma50-search-row">
                        <input class="ma50-input" id="ma50-q" type="text" placeholder="🔎 Buscar entre as 56 métricas (ex: CFD, DORA, Monte Carlo, Churn, NPS, PR Size, Bus Factor, WSJF...)" />
                        <span id="ma50-count" style="font-size:0.8rem;font-weight:800;color:#475569;">56 métricas exibidas</span>
                    </div>
                    <div class="ma50-cats" id="ma50-cats">
                        ${CATEGORIES.map(c => `<button class="ma50-cat-pill ${c.id === 'all' ? 'active' : ''}" data-cat="${c.id}">${c.label}</button>`).join('')}
                    </div>
                </div>

                <div id="ma50-detail"></div>
                <div class="ma50-grid" id="ma50-grid"></div>
            </div>
        `;

        const scenEl = targetEl.querySelector('#ma50-scen');
        const qEl = targetEl.querySelector('#ma50-q');
        const catsEl = targetEl.querySelector('#ma50-cats');
        const countEl = targetEl.querySelector('#ma50-count');
        const detailEl = targetEl.querySelector('#ma50-detail');
        const gridEl = targetEl.querySelector('#ma50-grid');

        function getFiltered() {
            const term = state.q.trim().toLowerCase();
            return METRICS.filter(item => {
                if (state.cat !== 'all' && item.cat !== state.cat) return false;
                if (!term) return true;
                return (item.name + ' ' + item.summary + ' ' + item.formula + ' ' + item.example + ' ' + item.cat).toLowerCase().includes(term);
            });
        }

        function renderDetail() {
            const item = METRICS.find(x => x.id === state.selectedId) || METRICS[0];
            const cat = CAT_MAP[item.cat];
            const scenLabel = state.scen === 'ok' ? '✅ Cenário Saudável' : (state.scen === 'warn' ? '⚠️ Cenário de Atenção' : '🚨 Cenário Crítico');
            const kpi = item.scenarios[state.scen].kpi;

            detailEl.innerHTML = `
                <div class="ma50-detail" style="border-color:${scenColor(state.scen)};">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
                        <div>
                            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
                                <span style="font-size:0.72rem;font-weight:900;padding:3px 9px;border-radius:999px;background:#f1f5f9;color:${cat.color};">${cat.label}</span>
                                <span class="ma50-kpi-pill ${state.scen}">${scenLabel}: ${kpi}</span>
                                <span style="font-size:0.74rem;font-weight:800;color:#64748b;">🎯 Benchmark: ${item.bench}</span>
                            </div>
                            <h3 style="margin:0;font-size:1.18rem;font-weight:900;color:#0f172a;">${item.name}</h3>
                        </div>
                        <div style="display:flex;gap:6px;flex-wrap:wrap;">
                            <button class="ma50-cat-pill" id="ma50-prev-m">← Anterior</button>
                            <button class="ma50-cat-pill" id="ma50-next-m">Próxima →</button>
                        </div>
                    </div>

                    <div class="ma50-detail-grid">
                        <div class="ma50-chart-stage">
                            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
                                <strong style="font-size:0.82rem;color:#334155;">📈 Gráfico Simulado (${scenLabel})</strong>
                                <span style="font-size:0.72rem;font-weight:800;color:${scenColor(state.scen)};">Valor atual: ${kpi}</span>
                            </div>
                            ${renderChartSvg(item, state.scen, true)}
                            <div class="ma50-info-box" style="margin-top:10px;">
                                <strong>👀 Como ler este gráfico:</strong> ${item.howToRead}
                            </div>
                        </div>

                        <div style="display:flex;flex-direction:column;gap:9px;">
                            <div class="ma50-formula">📐 Fórmula: ${item.formula}</div>
                            <div class="ma50-info-box">
                                <strong>📘 O que mede:</strong> ${item.summary}
                            </div>
                            <div class="ma50-info-box" style="background:#eff6ff;border-color:#bfdbfe;color:#1e3a8a;">
                                <strong>💡 Exemplo real de Squad:</strong> ${item.example}
                            </div>
                            <div class="ma50-info-box anti">
                                <strong>⚠️ Anti-padrão (o que NUNCA fazer):</strong> ${item.antipattern}
                            </div>
                            <div class="ma50-info-box act">
                                <strong>🎯 Ação do Agile Coach / Líder:</strong> ${item.action}
                            </div>
                        </div>
                    </div>
                </div>
            `;

            const list = getFiltered();
            const curPos = list.findIndex(x => x.id === item.id);
            detailEl.querySelector('#ma50-prev-m').addEventListener('click', () => {
                if (!list.length) return;
                const next = list[(curPos - 1 + list.length) % list.length];
                state.selectedId = next.id;
                renderAll();
            });
            detailEl.querySelector('#ma50-next-m').addEventListener('click', () => {
                if (!list.length) return;
                const next = list[(curPos + 1) % list.length];
                state.selectedId = next.id;
                renderAll();
            });
        }

        function renderGrid() {
            const list = getFiltered();
            countEl.textContent = `${list.length} de ${METRICS.length} métricas exibidas`;

            if (!list.length) {
                gridEl.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:32px;color:#64748b;font-weight:700;">Nenhuma métrica encontrada para "${state.q}". Tente outro termo (ex: DORA, CFD, Churn, NPS).</div>`;
                return;
            }

            gridEl.innerHTML = list.map(item => {
                const cat = CAT_MAP[item.cat];
                const kpi = item.scenarios[state.scen].kpi;
                const sel = item.id === state.selectedId;
                return `
                    <div class="ma50-card ${sel ? 'selected' : ''}" data-mid="${item.id}">
                        <div class="ma50-card-top">
                            <div class="ma50-card-title">${item.name}</div>
                            <span class="ma50-kpi-pill ${state.scen}">${kpi}</span>
                        </div>
                        <div class="ma50-mini-chart">
                            ${renderChartSvg(item, state.scen, false)}
                        </div>
                        <div class="ma50-card-desc">${item.summary}</div>
                        <div class="ma50-card-foot">
                            <span style="color:${cat.color};">${cat.label.split(' ')[0]} ${cat.label.split(' ')[1]}</span>
                            <span>Ver detalhe &amp; fórmula →</span>
                        </div>
                    </div>
                `;
            }).join('');

            gridEl.querySelectorAll('[data-mid]').forEach(card => {
                card.addEventListener('click', () => {
                    state.selectedId = card.getAttribute('data-mid');
                    renderAll();
                    if (detailEl.scrollIntoView) detailEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                });
            });
        }

        function renderAll() {
            renderDetail();
            renderGrid();
        }

        scenEl.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-sc]');
            if (!btn) return;
            state.scen = btn.getAttribute('data-sc');
            scenEl.querySelectorAll('.ma50-scen-btn').forEach(b => b.classList.toggle('active', b === btn));
            renderAll();
        });

        catsEl.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-cat]');
            if (!btn) return;
            state.cat = btn.getAttribute('data-cat');
            catsEl.querySelectorAll('.ma50-cat-pill').forEach(b => b.classList.toggle('active', b === btn));
            const list = getFiltered();
            if (list.length && !list.some(x => x.id === state.selectedId)) {
                state.selectedId = list[0].id;
            }
            renderAll();
        });

        qEl.addEventListener('input', () => {
            state.q = qEl.value;
            renderGrid();
        });

        renderAll();
    };

    window.METRICS_ATLAS_50_COUNT = METRICS.length;
})();
