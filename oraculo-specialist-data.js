// Canvases Visuais Fiéis ao Miro — Oráculo Specialist (677 Frames)
(function () {
    const S = (color, title, body) => `<div class="mc-sticky ${color || 'yellow'}">${title ? `<strong>${title}</strong>` : ''}${body || ''}</div>`;
    const B = (opts) => (window.miroBoardWrap ? window.miroBoardWrap(opts) : opts.bodyHtml);

    window.getOraculoSpecialistData = function () {
        return {
            '1. Projetos, Discovery & Design Sprint': [
                {
                    id: 'os-lean-inception',
                    title: 'Lean Inception Completa: Visão, É/Não É, Personas, Sequencer & MVP Canvas',
                    icon: '⚡',
                    description: 'Réplica fiel de todos os quadros da Lean Inception (Paulo Caroli): Visão do Produto, 4 Quadrantes É/Não É/Faz/Não Faz, Tech/Business/UX e MVP Canvas.',
                    renderHtml: () => B({
                        id: 'os-lean-inception',
                        icon: '⚡',
                        title: 'WORKSHOP LEAN INCEPTION — OS 9 QUADROS + MVP CANVAS (PAULO CAROLI)',
                        subtitle: 'Réplica fiel dos frames da Lean Inception do board Miro Oraculo Specialist',
                        gradient: 'linear-gradient(135deg, #0d9488, #0f172a)',
                        badges: ['🎯 Visão & É/Não É', '🧭 Personas & Jornadas', '🚀 Sequencer & MVP Canvas'],
                        mdPath: 'oraculo-specialist/04-lean-inception-mvp-canvas.md',
                        bodyHtml: `
                            <div class="mc-frame" style="border-top:4px solid #0d9488;">
                                <div class="mc-frame-title"><span>🔭 Atividade 1 — Template de Visão do Produto</span></div>
                                <div class="mc-grid-4">
                                    ${S('teal', 'PARA (Cliente-alvo)', 'Quem é o público principal que terá a dor resolvida?')}
                                    ${S('blue', 'CUJO (Necessidade)', 'Qual problema ou oportunidade crítica existe hoje?')}
                                    ${S('purple', 'O (Nome do Produto)', 'É um(a) [categoria de solução] que [benefício-chave]...')}
                                    ${S('green', 'DIFERENTEMENTE DE', 'Concorrente/alternativa atual → nosso diferencial único.')}
                                </div>
                            </div>

                            <div class="mc-frame">
                                <div class="mc-frame-title"><span>🎯 Atividade 2 — Quadro É / NÃO É / FAZ / NÃO FAZ</span></div>
                                <div class="mc-quad-grid">
                                    <div class="mc-quad" style="border-top-color:#10b981;"><h4>✅ O PRODUTO É</h4>${S('green', 'Identidade Positiva', 'Ex.: Plataforma colaborativa, serviço digital simples, focado no usuário final.')}</div>
                                    <div class="mc-quad" style="border-top-color:#ef4444;"><h4>❌ O PRODUTO NÃO É</h4>${S('red', 'Fronteira de Escopo', 'Ex.: NÃO é ERP completo, NÃO substitui consultoria jurídica manual.')}</div>
                                    <div class="mc-quad" style="border-top-color:#3b82f6;"><h4>⚙️ O PRODUTO FAZ</h4>${S('blue', 'Capacidades Core', 'Ex.: Permite criar, acompanhar, notificar e medir resultados em tempo real.')}</div>
                                    <div class="mc-quad" style="border-top-color:#f59e0b;"><h4>🚫 O PRODUTO NÃO FAZ</h4>${S('orange', 'Anti-Escopo Explícito', 'Ex.: NÃO faz cobrança bancária própria no MVP, NÃO opera offline na v1.')}</div>
                                </div>
                            </div>

                            <div class="mc-frame">
                                <div class="mc-frame-title"><span>🗺️ Atividades 3 a 8 — Objetivos → Personas → Jornadas → Brainstorming → Revisão & Sequenciador</span></div>
                                <div class="mc-timeline">
                                    <div class="mc-step"><span class="mc-step-num">Ativ. 3</span><strong>🎯 Product Goals</strong>3 a 4 objetivos de negócio inegociáveis.</div>
                                    <div class="mc-step"><span class="mc-step-num">Ativ. 4</span><strong>👤 Personas</strong>Perfil, comportamento e dores reais.</div>
                                    <div class="mc-step"><span class="mc-step-num">Ativ. 5</span><strong>🚶 User Journeys</strong>Passo a passo atual destacando atritos.</div>
                                    <div class="mc-step"><span class="mc-step-num">Ativ. 6</span><strong>💡 Brainstorming</strong>Features ligadas a Personas + Objetivos.</div>
                                    <div class="mc-step" style="border-top-color:#f97316;"><span class="mc-step-num" style="background:#ffedd5;color:#c2410c;">Ativ. 7</span><strong>⚖️ Tech · Biz · UX</strong>Semáforo de confiança + E (Esforço), $ (Valor), ❤️ (UX).</div>
                                    <div class="mc-step" style="border-top-color:#10b981;"><span class="mc-step-num" style="background:#dcfce7;color:#047857;">Ativ. 8</span><strong>🌊 Sequencer</strong>Ondas de entrega (máx. 3 cartões/onda, regras de risco).</div>
                                </div>
                            </div>

                            <div class="mc-frame" style="border-top:4px solid #7c3aed;">
                                <div class="mc-frame-title"><span>🚀 Atividade 9 — MVP CANVAS (Os 7 Blocos Oficiais)</span></div>
                                <div class="mc-grid-4">
                                    ${S('purple', '1. Personas Segmentadas', 'Quem valida este primeiro MVP?')}
                                    ${S('blue', '2. Proposta do MVP', 'Qual hipótese central queremos provar?')}
                                    ${S('green', '3. Resultado Esperado', 'Qual aprendizado/mudança de comportamento esperamos?')}
                                    ${S('yellow', '4. Funcionalidades', 'Apenas o mínimo da Onda 1 para testar a hipótese.')}
                                    ${S('teal', '5. Jornadas Atendidas', 'Qual fatia ponta a ponta o usuário consegue completar?')}
                                    ${S('orange', '6. Métricas de Validação', 'Como provamos com dados se o MVP teve sucesso?')}
                                    ${S('pink', '7. Custo & Cronograma', 'Investimento estimado e janela real de lançamento.')}
                                    ${S('dark', '🎤 Showcase', 'Apresentação executiva do MVP Canvas para alinhamento final.')}
                                </div>
                            </div>
                        `
                    })
                },
                {
                    id: 'os-discovery-jtbd',
                    title: 'Product Discovery, 3 Etapas, Jobs to be Done (JTBD) & Teste da Mãe',
                    icon: '🔍',
                    description: 'O que É vs. O que NÃO É Discovery, as 3 Etapas, Canvas JTBD, Entrevistas com Usuários e regras do Teste da Mãe.',
                    renderHtml: () => B({
                        id: 'os-discovery-jtbd',
                        icon: '🔍',
                        title: 'PRODUCT DISCOVERY, JOBS TO BE DONE (JTBD) & TESTE DA MÃE',
                        subtitle: 'Aulas 12 e 13 · Reduza o risco de construir o produto errado antes de codar',
                        gradient: 'linear-gradient(135deg, #0284c7, #1e3a8a)',
                        badges: ['🧭 3 Etapas Discovery', '🎯 Framework JTBD', '🗣️ Teste da Mãe'],
                        mdPath: 'oraculo-specialist/02-discovery-jtbd-teste-da-mae.md',
                        bodyHtml: `
                            <div class="mc-grid-2" style="margin-bottom:16px;">
                                <div class="mc-quad" style="border-top-color:#ef4444;">
                                    <h4>❌ O que NÃO é Discovery</h4>
                                    <div class="mc-sticky-wrap">
                                        ${S('red', 'Sem Buzzwords', 'NÃO é um festival de frameworks desconectados nem "framework X = Discovery".')}
                                        ${S('red', 'Sem Viés de Confirmação', 'NÃO é perguntar ao cliente "você gostou da minha ideia?".')}
                                    </div>
                                </div>
                                <div class="mc-quad" style="border-top-color:#10b981;">
                                    <h4>✅ O que É Discovery (3 Etapas)</h4>
                                    <div class="mc-sticky-wrap">
                                        ${S('green', '1. Entender o Problema', 'Imersão em dores reais, entrevistas e dados.')}
                                        ${S('teal', '2. Explorar Hipóteses', 'Gerar e priorizar soluções de menor risco.')}
                                        ${S('blue', '3. Validar Antes de Escalar', 'Protótipos rápidos e experimentos mensuráveis.')}
                                    </div>
                                </div>
                            </div>
                            <div class="mc-grid-2">
                                <div class="mc-frame" style="margin:0;">
                                    <div class="mc-frame-title"><span>🎯 Canvas Jobs to be Done (JTBD)</span></div>
                                    ${S('purple', 'Fórmula JTBD', '<strong>QUANDO</strong> [situação/gatilho real],<br><strong>EU QUERO</strong> [progresso/motivação],<br><strong>PARA QUE EU POSSA</strong> [resultado desejado].')}
                                </div>
                                <div class="mc-frame" style="margin:0;">
                                    <div class="mc-frame-title"><span>🗣️ Regras do Teste da Mãe (The Mom Test)</span></div>
                                    <div class="mc-sticky-wrap">
                                        ${S('yellow', '1. Fale da vida do cliente', 'Nunca faça pitch da sua ideia na entrevista.')}
                                        ${S('yellow', '2. Pergunte sobre o passado', 'O que fez na última vez? Quanto custou? (fatos > opiniões).')}
                                        ${S('yellow', '3. Fale menos, ouça mais', 'Busque comportamentos reais e gambiarra atual.')}
                                    </div>
                                </div>
                            </div>
                        `
                    })
                },
                {
                    id: 'os-dt-sprint',
                    title: 'Design Thinking (5 Fases) & Design Sprint (Google Ventures 5 Dias)',
                    icon: '🎨',
                    description: 'O que DT NÃO é, as 5 fases do Design Thinking + Cronograma completo Segunda a Sexta do Design Sprint de Jake Knapp.',
                    renderHtml: () => B({
                        id: 'os-dt-sprint',
                        icon: '🎨',
                        title: 'DESIGN THINKING (5 FASES) & DESIGN SPRINT (5 DIAS — JAKE KNAPP)',
                        subtitle: 'Aulas 14 e 16 · Da empatia profunda ao protótipo testado com usuários em 1 semana',
                        gradient: 'linear-gradient(135deg, #c026d3, #4a044e)',
                        badges: ['🎨 5 Fases DT', '⚡ Design Sprint 5d', '📁 Drive DT'],
                        mdPath: 'oraculo-specialist/03-design-thinking-design-sprint.md',
                        bodyHtml: `
                            <div class="mc-frame">
                                <div class="mc-frame-title"><span>🎨 Design Thinking — O Que NÃO É + As 5 Etapas</span></div>
                                <div class="mc-sticky-wrap" style="margin-bottom:12px;">
                                    ${S('red', 'DT NÃO É:', '❌ Um framework rígido · ❌ Uma ferramenta isolada · ❌ Uma metodologia burocrática · ❌ Um método ágil de entrega. É uma abordagem centrada no ser humano!')}
                                </div>
                                <div class="mc-timeline">
                                    <div class="mc-step"><span class="mc-step-num">Fase 1</span><strong>❤️ Imersão / Empatia</strong>Observar, entrevistar e sentir a dor real.</div>
                                    <div class="mc-step"><span class="mc-step-num">Fase 2</span><strong>🔎 Análise & Definição</strong>Sintetizar achados, CSD e definir o problema certo.</div>
                                    <div class="mc-step" style="border-top-color:#f59e0b;"><span class="mc-step-num" style="background:#fef3c7;color:#b45309;">Fase 3</span><strong>💡 Ideação</strong>Divergir amplamente (Crazy 8s, Brainstorming).</div>
                                    <div class="mc-step" style="border-top-color:#8b5cf6;"><span class="mc-step-num" style="background:#ede9fe;color:#6d28d9;">Fase 4</span><strong>🧩 Prototipação</strong>Tornar tangível barato e rápido.</div>
                                    <div class="mc-step" style="border-top-color:#10b981;"><span class="mc-step-num" style="background:#dcfce7;color:#047857;">Fase 5</span><strong>🧪 Validação</strong>Testar com usuários reais e iterar!</div>
                                </div>
                            </div>

                            <div class="mc-frame">
                                <div class="mc-frame-title"><span>⚡ Design Sprint (Google Ventures) — Agenda Segunda a Sexta</span></div>
                                <div class="mc-timeline">
                                    <div class="mc-step"><span class="mc-step-num">Segunda</span><strong>Mapear & Entender</strong>Definir objetivo de longo prazo, mapa e alvo da semana.</div>
                                    <div class="mc-step"><span class="mc-step-num">Terça</span><strong>Esboçar (Sketch)</strong>Demos relâmpago (3 min) + esboço individual de soluções.</div>
                                    <div class="mc-step"><span class="mc-step-num">Quarta</span><strong>Decidir & Storyboard</strong>Votação silenciosa + storyboard tela a tela.</div>
                                    <div class="mc-step" style="border-top-color:#f97316;"><span class="mc-step-num" style="background:#ffedd5;color:#c2410c;">Quinta</span><strong>Prototipar</strong>Fachada realista pronta em 1 dia (sem backend!).</div>
                                    <div class="mc-step" style="border-top-color:#10b981;"><span class="mc-step-num" style="background:#dcfce7;color:#047857;">Sexta</span><strong>Testar c/ 5 Usuários</strong>Entrevistas 1:1 observando padrões de sucesso/falha.</div>
                                </div>
                            </div>
                        `
                    })
                },
                {
                    id: 'os-projetos-riscos',
                    title: 'Projetos do Zero, Por Que Falham, Gestão de Riscos & Assessment de Liderança',
                    icon: '🚀',
                    description: 'Aulas 1, 2, 3, 4, 8 e 9: estruturar projeto do zero, riscos, timelines que funcionam, papéis de produto e diagnóstico organizacional.',
                    renderHtml: () => B({
                        id: 'os-projetos-riscos',
                        icon: '🚀',
                        title: 'PROJETOS DO ZERO, RISCOS, TIMELINES & ASSESSMENT DE LIDERANÇA',
                        subtitle: 'Aulas 1, 2, 3, 4, 8, 9 e 11 · Alinhamento executivo antes de acelerar entregas',
                        gradient: 'linear-gradient(135deg, #1e40af, #0f172a)',
                        badges: ['🚀 Projeto do Zero', '🛡️ Riscos & Timelines', '🏛️ Diagnóstico Org.'],
                        mdPath: 'oraculo-specialist/01-projetos-zero-riscos-transformacao.md',
                        bodyHtml: `
                            <div class="mc-quad-grid">
                                <div class="mc-quad" style="border-top-color:#ef4444;">
                                    <h4>⚠️ Por Que Projetos Falham?</h4>
                                    <div class="mc-sticky-wrap">
                                        ${S('red', '1. Sem Problema Claro', 'Começar pela solução/código antes de alinhar o valor esperado.')}
                                        ${S('red', '2. Riscos Invisíveis', 'Ignorar dependências técnicas, jurídicas e de negócio até tarde demais.')}
                                    </div>
                                </div>
                                <div class="mc-quad" style="border-top-color:#10b981;">
                                    <h4>✅ Estruturando do Zero (Tríade)</h4>
                                    <div class="mc-sticky-wrap">
                                        ${S('green', '1. Design Thinking', 'Entender a dor real do cliente.')}
                                        ${S('teal', '2. Lean Inception', 'Alinhar o MVP e as ondas de entrega.')}
                                        ${S('blue', '3. PBB + Story Map', 'Construir e fatiar o backlog executável.')}
                                    </div>
                                </div>
                                <div class="mc-quad" style="border-top-color:#f59e0b;">
                                    <h4>🛡️ Matriz de Riscos & Timelines</h4>
                                    <div class="mc-sticky-wrap">
                                        ${S('yellow', 'Probabilidade × Impacto', 'Riscos críticos ganham dono, plano de mitigação e gatilho de contingência.')}
                                        ${S('orange', 'Timeline Baseada em Valor', 'Marcos por entrega de valor/MVP (não Gantt fictício de tarefas).')}
                                    </div>
                                </div>
                                <div class="mc-quad" style="border-top-color:#8b5cf6;">
                                    <h4>🏛️ Assessment de Liderança & Transformação</h4>
                                    <div class="mc-sticky-wrap">
                                        ${S('purple', 'Diagnóstico Organizacional', 'Capturar visão dos executivos, maturidade atual, cultura e impedimentos sistêmicos.')}
                                    </div>
                                </div>
                            </div>
                        `
                    })
                }
            ],
            '2. PBB, Story Map & Gestão de Backlog': [
                {
                    id: 'os-pbb-usm',
                    title: 'PBB (Product Backlog Building) & User Story Mapping 2D (Exemplos Reais)',
                    icon: '🗺️',
                    description: 'Quadro 2D de User Story Mapping com os exemplos reais do board (App de Viagens & Site de Adestramento de Cães) + PBB.',
                    renderHtml: () => B({
                        id: 'os-pbb-usm',
                        icon: '🗺️',
                        title: 'USER STORY MAPPING 2D & PRODUCT BACKLOG BUILDING (PBB)',
                        subtitle: 'Aulas 19 e 20 · Visualize o produto inteiro na horizontal e fatie releases na vertical',
                        gradient: 'linear-gradient(135deg, #2563eb, #1e1b4b)',
                        badges: ['🗺️ Story Map 2D', '🧱 PBB Canvas', '✈️ Exemplos Reais'],
                        mdPath: 'oraculo-specialist/05-pbb-user-story-mapping.md',
                        bodyHtml: `
                            <div class="mc-frame">
                                <div class="mc-frame-title"><span>🗺️ Quadro 2D User Story Mapping — Exemplo Real do Board (Site de Adestramento / App de Viagens)</span></div>
                                <table class="mc-table">
                                    <thead>
                                        <tr><th>Camada</th><th>1. Cadastro & Perfil</th><th>2. Descoberta / Busca</th><th>3. Agendamento / Sessão</th><th>4. Acompanhamento</th></tr>
                                    </thead>
                                    <tbody>
                                        <tr><td><strong>🔵 Atividades (Backbone)</strong></td><td>Gerenciar Usuários & Cães</td><td>Buscar Serviços / Destinos</td><td>Reservar & Pagar Sessão</td><td>Avaliar & Histórico</td></tr>
                                        <tr><td><strong>🟢 Release 1 (MVP — Fazer Agora)</strong></td><td>Cadastro simples + perfil básico</td><td>Lista com filtro por cidade</td><td>Agendar horário disponível</td><td>Confirmação por e-mail</td></tr>
                                        <tr><td><strong>🟡 Release 2 (Fazer em Seguida)</strong></td><td>Login social + múltiplos pets</td><td>Busca por avaliação & mapa</td><td>Pagamento online integrado</td><td>Chat + lembrete automático</td></tr>
                                        <tr><td><strong>⚪ Futuro (Não Fazer Agora)</strong></td><td>Gamificação e selos VIP</td><td>Recomendação por IA</td><td>Assinatura recorrente</td><td>Dashboard avançado</td></tr>
                                    </tbody>
                                </table>
                            </div>
                            <div class="mc-frame">
                                <div class="mc-frame-title"><span>🧱 Quadro de Decisão PBB — Três Caixas de Foco</span></div>
                                <div class="mc-grid-3">
                                    ${S('green', '🟢 O QUE FAZER AGORA?', 'Itens críticos do MVP que validam a proposta de valor imediatamente.')}
                                    ${S('yellow', '🟡 O QUE FAZER EM SEGUIDA?', 'Incrementos importantes após validação inicial — entram no próximo ciclo.')}
                                    ${S('red', '🔴 O QUE NÃO FAZER AGORA?', 'Boas ideias que inflam escopo cedo demais — ficam estacionadas conscientemente.')}
                                </div>
                            </div>
                        `
                    })
                },
                {
                    id: 'os-backlog-bdd',
                    title: 'Gestão de Backlog, 3C’s, INVEST, BDD/Gherkin, DoR/DoD, Jira & Azure',
                    icon: '📝',
                    description: 'Aulas 6, 21 e 22: gestão prática de backlog no Jira Software e Azure DevOps com 3C’s, INVEST, BDD, DoR e DoD.',
                    renderHtml: () => B({
                        id: 'os-backlog-bdd',
                        icon: '📝',
                        title: 'GESTÃO DE BACKLOG NA PRÁTICA — INVEST, BDD/GHERKIN, JIRA & AZURE DEVOPS',
                        subtitle: 'Aulas 6, 21 e 22 · Conectando Discovery ao fluxo diário de engenharia',
                        gradient: 'linear-gradient(135deg, #4338ca, #0f172a)',
                        badges: ['🧪 BDD & Gherkin', '🔷 Azure DevOps', '🔵 Jira Software'],
                        mdPath: 'oraculo-specialist/06-historias-invest-bdd-dor-dod-jira-azure.md',
                        bodyHtml: `
                            <div class="mc-grid-3" style="margin-bottom:16px;">
                                ${S('blue', '📐 Hierarquia de Itens', 'Épico → Feature → User Story / PBI → Tasks / Subtasks (e Bugs rastreados separados).')}
                                ${S('purple', '🧪 Critérios em Gherkin', 'Cenários Dado/Quando/Então garantem teste automatizado e zero ruído entre PO, QA e Dev.')}
                                ${S('green', '🚦 Saúde do Backlog (DEEP)', 'Detailed appropriately · Estimated · Emergent · Prioritized continuamente.')}
                            </div>
                            <div class="mc-grid-2">
                                ${S('teal', '🔷 Azure DevOps', 'Boards customizados por classe de serviço, políticas explícitas por coluna, tags de bloqueio e links Pai-Filho.')}
                                ${S('yellow', '🔵 Jira Software', 'Workflows limpos com limites de WIP, filtros JQL de Aging, épicos conectados a objetivos e dashboards de vazão.')}
                            </div>
                        `
                    })
                }
            ],
            '3. WSJF, OKRs, Escala SAFe & Métricas': [
                {
                    id: 'os-wsjf-okrs',
                    title: 'Priorização Econômica: Matriz WSJF, OKRs de Produto & Diagrama de Stacey',
                    icon: '⚖️',
                    description: 'Fórmula e tabela visual de WSJF para épicos/projetos, desenho do 1º OKR (Tim Herbig) e Matriz de Stacey.',
                    renderHtml: () => B({
                        id: 'os-wsjf-okrs',
                        icon: '⚖️',
                        title: 'PRIORIZAÇÃO DE BACKLOG — MATRIZ WSJF, OKRs & DIAGRAMA DE STACEY',
                        subtitle: 'Aula 18 · Decisões econômicas transparentes em vez de "quem grita mais alto" (HiPPO)',
                        gradient: 'linear-gradient(135deg, #d97706, #451a03)',
                        badges: ['⚖️ Fórmula WSJF', '🎯 OKRs Produto', '🧭 Stacey'],
                        mdPath: 'oraculo-specialist/07-priorizacao-wsjf-okrs-stacey.md',
                        bodyHtml: `
                            <div class="mc-frame">
                                <div class="mc-frame-title"><span>⚖️ Fórmula & Matriz WSJF (Weighted Shortest Job First)</span><span>Escala Fibonacci: 1, 2, 3, 5, 8, 13, 20</span></div>
                                <div class="mc-sticky-wrap" style="margin-bottom:14px;">
                                    ${S('dark', 'Fórmula WSJF (Quanto MAIOR o score, ANTES você entrega!)', '<strong>WSJF</strong> = ( <strong>Valor de Negócio</strong> + <strong>Criticidade de Tempo</strong> + <strong>Redução de Risco / Oportunidade</strong> ) ÷ <strong>Tamanho / Duração do Trabalho</strong>')}
                                </div>
                                <table class="mc-table">
                                    <thead><tr><th>Épico / Iniciativa</th><th>Valor Negócio</th><th>Criticidade Tempo</th><th>Risco / Oport.</th><th>Cost of Delay</th><th>Duração</th><th>WSJF</th></tr></thead>
                                    <tbody>
                                        <tr><td><strong>Checkout PIX Instantâneo</strong></td><td>13</td><td>8</td><td>5</td><td><strong>26</strong></td><td>3</td><td><strong>8.67 🥇</strong></td></tr>
                                        <tr><td><strong>Painel Self-Service Cliente</strong></td><td>8</td><td>3</td><td>5</td><td><strong>16</strong></td><td>5</td><td><strong>3.20 🥈</strong></td></tr>
                                        <tr><td><strong>Migração Legado Monolito</strong></td><td>8</td><td>5</td><td>13</td><td><strong>26</strong></td><td>13</td><td><strong>2.00 🥉</strong></td></tr>
                                    </tbody>
                                </table>
                            </div>

                            <div class="mc-grid-2">
                                <div class="mc-frame" style="margin:0;">
                                    <div class="mc-frame-title"><span>🎯 Desenho de OKRs de Produto</span></div>
                                    ${S('green', 'Objetivo (Qualitativo & Inspirador)', 'Tornar o onboarding tão fluido que o cliente veja valor no 1º dia.')}
                                    <div style="height:8px;"></div>
                                    ${S('blue', 'Key Results (Outcomes Mensuráveis, NÃO lista de tarefas!)', '• KR1: Aumentar ativação D1 de 32% → 55%<br>• KR2: Reduzir tempo até 1ª entrega de 7d → 1d<br>• KR3: Elevar NPS de onboarding de 41 → 65')}
                                </div>
                                <div class="mc-frame" style="margin:0;">
                                    <div class="mc-frame-title"><span>🧭 Diagrama de Stacey (Incerteza × Complexidade)</span></div>
                                    <div class="mc-grid-2">
                                        ${S('green', 'Simples', 'Requisito & Tech claros → Checklist / Processo padrão.')}
                                        ${S('blue', 'Complicado', 'Análise especialista → Boas práticas e planejamento.')}
                                        ${S('yellow', 'Complexo (Ágil!)', 'Alta incerteza → Empirismo, Scrum, Kanban e Discovery.')}
                                        ${S('red', 'Caótico', 'Crise imediata → Agir rápido para estabilizar primeiro.')}
                                    </div>
                                </div>
                            </div>
                        `
                    })
                },
                {
                    id: 'os-safe-cadencias',
                    title: 'Escala (SAFe + Kanban), Case ACME (110 Pessoas), Cadências & Planning Executivos',
                    icon: '🏛️',
                    description: 'Estudo de caso real ACME (110 pessoas), Cadências de Estratégia vs. Entrega, SAFe PI Planning e Planning Poker para Executivos.',
                    renderHtml: () => B({
                        id: 'os-safe-cadencias',
                        icon: '🏛️',
                        title: 'AGILIDADE EM ESCALA — SAFe + KANBAN, CADÊNCIAS & PLANNING EXECUTIVOS',
                        subtitle: 'Aula 5 · "Não há mágica em SAFe® exceto talvez para o PI Planning"',
                        gradient: 'linear-gradient(135deg, #4f46e5, #0f172a)',
                        badges: ['🏛️ SAFe + Kanban', '🗓️ Estratégia × Entrega', '🃏 Planning Executivos'],
                        mdPath: 'oraculo-specialist/08-safe-escala-cadencias-planning-executivos.md',
                        bodyHtml: `
                            <div class="mc-frame" style="border-top:4px solid #6366f1;">
                                <div class="mc-frame-title"><span>🏢 Case Real do Board — Empresa ACME (110 Pessoas · Legado → Microserviços)</span></div>
                                <div class="mc-grid-3">
                                    ${S('blue', 'Cenário Real', 'Renovar solução legada para microserviços + frontend com 110 pessoas multidisciplinares.')}
                                    ${S('purple', 'Estratégia Escolhida', '<strong>SAFe + Kanban</strong>: PI Planning alinha dependências entre 10+ squads; Kanban dá fluidez contínua.')}
                                    ${S('green', 'Início do Produto', 'Lean Inception + Design Sprint + PBB antes de abrir os quadros de execução.')}
                                </div>
                            </div>

                            <div class="mc-grid-2">
                                <div class="mc-frame" style="margin:0;">
                                    <div class="mc-frame-title"><span>🎯 Cadências de Estratégia</span></div>
                                    <div class="mc-sticky-wrap">
                                        ${S('purple', 'Strategy / Portfolio Review', 'Alinhamento trimestral de OKRs, épicos WSJF e capacidade macro.')}
                                        ${S('blue', 'PI Planning (SAFe)', 'Sincronização de objetivos, riscos (ROAM) e dependências entre times.')}
                                        ${S('teal', 'Risk & Operations Review', 'Gestão sistêmica de bloqueios transversais e saúde entre squads.')}
                                    </div>
                                </div>
                                <div class="mc-frame" style="margin:0;">
                                    <div class="mc-frame-title"><span>⚙️ Cadências de Entrega & Planning Executivos</span></div>
                                    <div class="mc-sticky-wrap">
                                        ${S('green', 'Replenishment & Daily', 'Abastecimento puxado da fila Ready + sincronização diária focada em Aging.')}
                                        ${S('yellow', 'Service Delivery Review', 'Revisão quinzenal/mensal de métricas de fluxo + plano de melhoria contínua.')}
                                        ${S('orange', 'Planning Poker p/ Executivos', 'Guia prático de facilitação traduzindo esforço relativo e incerteza em janelas confiáveis.')}
                                    </div>
                                </div>
                            </div>
                        `
                    })
                },
                {
                    id: 'os-metricas-dora',
                    title: 'Valor para o Cliente, Árvore de Métricas, North Star Metric & Métricas DORA',
                    icon: '📊',
                    description: 'Árvore de Métricas orientada a valor, North Star Metric (Amplitude/MRR) e os 4 indicadores oficiais DORA.',
                    renderHtml: () => B({
                        id: 'os-metricas-dora',
                        icon: '📊',
                        title: 'ÁRVORE DE MÉTRICAS, NORTH STAR METRIC & OS 4 PILARES DORA',
                        subtitle: 'Conecte o valor percebido pelo cliente à excelência de engenharia e cultura',
                        gradient: 'linear-gradient(135deg, #059669, #0f172a)',
                        badges: ['⭐ North Star Metric', '🌳 Árvore de Métricas', '⚡ 4 Métricas DORA'],
                        mdPath: 'oraculo-specialist/09-metricas-produto-arvore-north-star-dora.md',
                        bodyHtml: `
                            <div class="mc-frame">
                                <div class="mc-frame-title"><span>⭐ Árvore de Métricas (Valor para o Cliente → Input Metrics)</span></div>
                                <div class="mc-grid-3">
                                    ${S('dark', '⭐ NORTH STAR METRIC (Topo)', 'Mede o valor real entregue ao cliente que impulsiona crescimento sustentável (ex.: transações concluídas, times ativos semanais).')}
                                    ${S('teal', '🌿 Input Metrics (Alavancas)', 'Amplitude (Ativação, Retenção, Engajamento) · Frequência de uso · Baremetrics (MRR, Churn, LTV/CAC).')}
                                    ${S('blue', '🌱 Ações & Experimentos do Time', 'Hipóteses de Discovery e entregas do backlog ligadas diretamente a uma Input Metric!')}
                                </div>
                            </div>
                            <div class="mc-frame">
                                <div class="mc-frame-title"><span>⚡ Os 4 Indicadores Oficiais DORA (Velocidade + Estabilidade)</span></div>
                                <div class="mc-grid-4">
                                    ${S('green', '1. Deployment Frequency', 'Com que frequência colocamos código em produção com segurança?')}
                                    ${S('blue', '2. Lead Time for Changes', 'Quanto tempo leva do commit até rodar em produção?')}
                                    ${S('orange', '3. Change Failure Rate', 'Qual % de deploys gera incidente ou rollback em produção?')}
                                    ${S('purple', '4. MTTR (Tempo de Recuperação)', 'Em quanto tempo restauramos o serviço quando algo falha?')}
                                </div>
                            </div>
                        `
                    })
                }
            ],
            '4. Aulas, Livros, Drives & Links': [
                {
                    id: 'os-aulas-livros',
                    title: 'Central de Arquivos: 14+ Aulas Specialist, 10 Livros, Drive & 63 Links',
                    icon: '📚',
                    description: 'Índice clicável completo das aulas Kiwify, Drive de Design Thinking, 10 livros oficiais, demos Amplitude/Baremetrics e download CSV.',
                    path: 'oraculo-specialist/10-aulas-livros-drives-referencias.md'
                }
            ]
        };
    };
})();
