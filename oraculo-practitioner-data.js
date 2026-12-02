// Canvases Visuais Fiéis ao Miro — Oráculo Practitioner (529 Frames)
(function () {
    const S = (color, title, body) => `<div class="mc-sticky ${color || 'yellow'}">${title ? `<strong>${title}</strong>` : ''}${body || ''}</div>`;
    const B = (opts) => (window.miroBoardWrap ? window.miroBoardWrap(opts) : opts.bodyHtml);

    window.getOraculoPractitionerData = function () {
        return {
            '1. Acordos de Time & Fundamentos': [
                {
                    id: 'op-acordos-m1',
                    title: 'Dinâmica: Acordos de Time — Modelo 01 (8 Categorias)',
                    icon: '🤝',
                    description: 'Quadro Miro completo com Identificação, Check-in, Acordos da Sessão, Agenda timeboxed (105 min) e 8 categorias guiadas.',
                    renderHtml: () => B({
                        id: 'op-acordos-m1',
                        icon: '🤝',
                        title: 'DINÂMICA PARA ACORDOS DE TIME — MODELO 01 (CATEGORIAS ESPECÍFICAS)',
                        subtitle: 'Réplica fiel do canvas do board Miro Oraculo Praticioner · Pronto para facilitar e projetar ao vivo',
                        gradient: 'linear-gradient(135deg, #1d4ed8, #1e3a8a)',
                        badges: ['⏱️ 1h45 (105 min)', '🧩 8 Categorias', '📋 Quadro Miro Original'],
                        mdPath: 'oraculo-practitioner/02-acordos-de-time-teambuilding.md',
                        bodyHtml: `
                            <div class="mc-grid-3" style="margin-bottom:16px;">
                                <div class="mc-frame" style="margin:0; border-top:4px solid #3b82f6;">
                                    <div class="mc-frame-title"><span>🏷️ Identificação</span></div>
                                    <div class="mc-sticky-wrap">
                                        ${S('blue', 'TIME', 'Ex.: 050 - Manutenção SAGER')}
                                        ${S('blue', 'DATA & VERSÃO', 'Data: __/__/2026 · Versão: 1.x · Participantes: _____')}
                                    </div>
                                </div>
                                <div class="mc-frame" style="margin:0; border-top:4px solid #10b981;">
                                    <div class="mc-frame-title"><span>🌡️ Aquecimento & Check-in</span></div>
                                    <div class="mc-sticky-wrap">
                                        ${S('green', 'CHECK-IN (1 palavra)', 'Registrar seu sentimento / energia ao entrar na sessão.')}
                                        ${S('teal', 'EXPECTATIVAS', 'O que cada pessoa espera do trabalho em equipe?')}
                                    </div>
                                </div>
                                <div class="mc-frame" style="margin:0; border-top:4px solid #f59e0b;">
                                    <div class="mc-frame-title"><span>📜 Acordos para a Sessão</span></div>
                                    <div class="mc-sticky-wrap">
                                        ${S('yellow', '', 'Respeitar a opinião de todos.')}
                                        ${S('yellow', '', 'Não interromper quando alguém estiver falando.')}
                                        ${S('yellow', '', 'Estar presente integralmente & manter câmera aberta.')}
                                    </div>
                                </div>
                            </div>

                            <div class="mc-frame">
                                <div class="mc-frame-title"><span>⏱️ Agenda Timeboxed da Facilitação</span><span>Total: 105 minutos</span></div>
                                <div class="mc-timeline">
                                    <div class="mc-step"><span class="mc-step-num">05 min</span><strong>1. Introdução</strong>Apresentação e objetivo do acordo de trabalho.</div>
                                    <div class="mc-step"><span class="mc-step-num">15 min</span><strong>2. Aquecimento</strong>Quebra-gelo para segurança psicológica.</div>
                                    <div class="mc-step"><span class="mc-step-num">20 min</span><strong>3. Expectativas</strong>Cada membro registra e alinha expectativas.</div>
                                    <div class="mc-step" style="border-top-color:#f97316;"><span class="mc-step-num" style="background:#ffedd5;color:#c2410c;">40 min</span><strong>4. Acordos do Time</strong>Construção colaborativa nos 8 blocos abaixo.</div>
                                    <div class="mc-step"><span class="mc-step-num">10 min</span><strong>5. Revisão & Ajuste</strong>Refinar clareza e firmar comprometimento.</div>
                                    <div class="mc-step" style="border-top-color:#10b981;"><span class="mc-step-num" style="background:#dcfce7;color:#047857;">15 min</span><strong>6. Encerramento</strong>Resumo, próximos passos e Check-out (1 palavra).</div>
                                </div>
                            </div>

                            <div class="mc-frame">
                                <div class="mc-frame-title"><span>📌 Quadro de Acordos — As 8 Categorias Guiadas</span></div>
                                <div class="mc-grid-4">
                                    ${S('yellow', '1. Horários de Trabalho', 'Quais os horários da equipe? Há flexibilidade? Como lidar com diferenças de fuso?')}
                                    ${S('green', '2. Qualidade do Trabalho', 'Quais padrões de qualidade esperados? Como dar feedback sobre qualidade?')}
                                    ${S('orange', '3. Prazos', 'Como definir e acompanhar prazos? Como agir diante de atrasos ou riscos?')}
                                    ${S('blue', '4. Comunicação', 'Quais canais oficiais? Tempo esperado de resposta? Como evitar ruídos?')}
                                    ${S('purple', '5. Processo / Fluxo', 'Metodologia de desenvolvimento? Frequência, duração e pauta de cada rito?')}
                                    ${S('teal', '6. Ferramentas & Tech', 'Quais ferramentas de colaboração/dev? Como garantir acesso igual a todos?')}
                                    ${S('pink', '7. Conflitos', 'Como lidar com desacordos? Como tomar decisões quando não há consenso?')}
                                    ${S('yellow', '8. Outros & Observações', 'Acordos extras + compromisso coletivo de revisar periodicamente.')}
                                </div>
                            </div>
                        `
                    })
                },
                {
                    id: 'op-acordos-m2-m3',
                    title: 'Dinâmicas: Acordos Modelo 02 (Exemplos Reais TFS) & Modelo 03 (Fluxo)',
                    icon: '⚙️',
                    description: 'Modelo 02 com post-its reais de engenharia (TFS, Code Review 48h, Teams, ELK, DoR/DoD) + Modelo 03 ancorado nos ritos da Sprint.',
                    renderHtml: () => B({
                        id: 'op-acordos-m2-m3',
                        icon: '⚙️',
                        title: 'ACORDOS DE TIME — MODELO 02 (PROCESSO / FERRAMENTAS / PESSOAS) & MODELO 03 (FLUXO)',
                        subtitle: 'Post-its reais extraídos do board Miro prontos para adaptar ao seu time',
                        gradient: 'linear-gradient(135deg, #0369a1, #0f172a)',
                        badges: ['🛠️ Exemplos Reais TFS/ELK', '🔄 Fluxo Ponta a Ponta'],
                        mdPath: 'oraculo-practitioner/02-acordos-de-time-teambuilding.md',
                        bodyHtml: `
                            <div class="mc-frame">
                                <div class="mc-frame-title"><span>🧩 Modelo 02 — Processo/Fluxo, Ferramentas, Pessoas & DoR/DoD</span></div>
                                <div class="mc-quad-grid">
                                    <div class="mc-quad" style="border-top-color:#3b82f6;">
                                        <h4>⚙️ Processo / Fluxo</h4>
                                        <div class="mc-sticky-wrap">
                                            ${S('blue', 'Entrada na Planning', 'Somente cards a partir do state "Em Análise Fornecedor" podem ir para Planning.')}
                                            ${S('blue', 'Tasks no TFS', 'Na Planning, quebrar em tasks com Original, Completed e Remaining Work preenchidos.')}
                                            ${S('blue', 'Code Review ≤ 48h', 'Revisões de código devem ser endereçadas e executadas em até 48h após solicitação.')}
                                        </div>
                                    </div>
                                    <div class="mc-quad" style="border-top-color:#10b981;">
                                        <h4>🛠️ Ferramentas & Ambientes</h4>
                                        <div class="mc-sticky-wrap">
                                            ${S('green', 'Comunicação & Wiki', 'Canal oficial: Microsoft Teams. Reuniões gravadas e linkadas na Wiki do TFS.')}
                                            ${S('green', 'Observabilidade', 'Monitoramento de logs padronizado na stack ELK (Elasticsearch, Logstash, Kibana).')}
                                            ${S('green', 'Sanidade ≠ Produção', 'Rotas de Sanidade/Dev NUNCA apontam para Prod. Base de testes sincronizada periodicamente.')}
                                        </div>
                                    </div>
                                    <div class="mc-quad" style="border-top-color:#f59e0b;">
                                        <h4>👥 Pessoas & Pair/Review</h4>
                                        <div class="mc-sticky-wrap">
                                            ${S('yellow', 'Mentoria de PR', 'Dev Júnior sempre solicita revisão de um Dev Sênior antes do merge na branch principal.')}
                                            ${S('yellow', 'Janela de Disponibilidade', 'Horários acordados de foco profundo vs. janela de resposta síncrona no Teams.')}
                                        </div>
                                    </div>
                                    <div class="mc-quad" style="border-top-color:#8b5cf6;">
                                        <h4>✅ Portões Explícitos</h4>
                                        <div class="mc-sticky-wrap">
                                            ${S('purple', 'DoR (Ready)', 'Critérios mínimos para o item entrar no fluxo sem retrabalho.')}
                                            ${S('purple', 'DoD (Done)', 'Padrão de qualidade, testes e documentação para considerar entregue.')}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="mc-frame">
                                <div class="mc-frame-title"><span>🌊 Modelo 03 — Acordos Ancorados no Fluxo de Trabalho</span></div>
                                <div class="mc-timeline">
                                    <div class="mc-step"><span class="mc-step-num">Etapa 1</span><strong>📥 Entrada de Demandas</strong>Quem solicita, por qual canal e com qual triagem?</div>
                                    <div class="mc-step"><span class="mc-step-num">Etapa 2</span><strong>🔍 Refinamento</strong>Como chegam histórias, protótipos e critérios BDD?</div>
                                    <div class="mc-step"><span class="mc-step-num">Etapa 3</span><strong>📋 Planning</strong>Como estimamos capacidade e comprometimento?</div>
                                    <div class="mc-step"><span class="mc-step-num">Etapa 4</span><strong>☀️ Sprint & Daily</strong>Horário, 15 min, foco em bloqueios e aging.</div>
                                    <div class="mc-step"><span class="mc-step-num">Etapa 5</span><strong>🎬 Review</strong>Demo de incremento real com stakeholders.</div>
                                    <div class="mc-step"><span class="mc-step-num">Etapa 6</span><strong>🔄 Retrospectiva</strong>Melhoria contínua com dono e prazo.</div>
                                </div>
                            </div>
                        `
                    })
                },
                {
                    id: 'op-fundamentos-agil',
                    title: 'Fundamentos: Manifesto Ágil, Lean, Liderança Ágil & Scrum vs. Kanban',
                    icon: '🧭',
                    description: 'Os 4 Valores do Manifesto, comparativo Liderança Comando-Controle vs. Ágil, Agile Clock e matriz Scrum vs. Kanban.',
                    renderHtml: () => B({
                        id: 'op-fundamentos-agil',
                        icon: '🧭',
                        title: 'FUNDAMENTOS ÁGEIS, LEAN, LIDERANÇA & SCRUM VS. KANBAN',
                        subtitle: 'Consolidação visual das Aulas 1, 2, 8, 9 e 10 do Oráculo Practitioner',
                        gradient: 'linear-gradient(135deg, #4f46e5, #1e1b4b)',
                        badges: ['📜 Manifesto Ágil', '⚙️ Lean', '⚖️ Scrum vs. Kanban'],
                        mdPath: 'oraculo-practitioner/01-fundamentos-agil-lean-scrum.md',
                        bodyHtml: `
                            <div class="mc-frame">
                                <div class="mc-frame-title"><span>📜 Os 4 Valores do Manifesto Ágil</span></div>
                                <div class="mc-grid-4">
                                    ${S('blue', 'Indivíduos e Interações', 'mais que processos e ferramentas')}
                                    ${S('green', 'Software em Funcionamento', 'mais que documentação abrangente')}
                                    ${S('yellow', 'Colaboração com o Cliente', 'mais que negociação de contratos')}
                                    ${S('purple', 'Responder a Mudanças', 'mais que seguir um plano')}
                                </div>
                            </div>

                            <div class="mc-frame">
                                <div class="mc-frame-title"><span>⚡ Comando & Controle vs. Liderança Ágil (Quadro Real do Board)</span></div>
                                <table class="mc-table">
                                    <thead><tr><th>❌ Liderança Tradicional (Comando-Controle)</th><th>✅ Liderança Ágil & Facilitadora</th></tr></thead>
                                    <tbody>
                                        <tr><td>Acredita que o poder vem do cargo/autoridade</td><td>Acredita que o poder é maior na inteligência coletiva</td></tr>
                                        <tr><td>Centraliza e retém informações</td><td>Transparência radical e compartilhamento de conhecimento</td></tr>
                                        <tr><td>Entrega a solução pronta para a equipe executar</td><td>Facilita brainstorming e descoberta com o time</td></tr>
                                        <tr><td>Combate incêndios olhando só sintomas</td><td>Investiga a causa raiz sistêmica dos problemas</td></tr>
                                        <tr><td>Avaliação anual burocrática</td><td>Feedback contínuo com coaching e 1:1 frequente</td></tr>
                                        <tr><td>Papéis rígidos em silos</td><td>Papéis evoluem com foco no fluxo de valor</td></tr>
                                    </tbody>
                                </table>
                            </div>

                            <div class="mc-frame">
                                <div class="mc-frame-title"><span>⚖️ Scrum vs. Kanban — Quando Escolher Cada Um</span></div>
                                <div class="mc-grid-2">
                                    <div class="mc-quad" style="border-top-color:#3b82f6;">
                                        <h4>🔵 Framework Scrum</h4>
                                        <div class="mc-sticky-wrap">
                                            ${S('blue', 'Cadência Fixa', 'Sprints de 1 a 4 semanas com Sprint Goal clara.')}
                                            ${S('blue', 'Papéis Definidos', 'PO, Scrum Master e Developers (1 time coeso).')}
                                            ${S('blue', 'Ideal Para', 'Produtos complexos que exigem ritmo de inspeção e adaptação.')}
                                        </div>
                                    </div>
                                    <div class="mc-quad" style="border-top-color:#0ea5e9;">
                                        <h4>🩵 Método Kanban</h4>
                                        <div class="mc-sticky-wrap">
                                            ${S('teal', 'Fluxo Contínuo Puxado', 'Sem ruptura de cargos; começa com o processo atual.')}
                                            ${S('teal', 'Limites de WIP', 'Controla sobrecarga e derruba Lead Time (Lei de Little).')}
                                            ${S('teal', 'Ideal Para', 'Sustentação, demandas imprevisíveis ou evolução sem choque.')}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        `
                    })
                }
            ],
            '2. Histórias, BDD, DoR/DoD & Kanban': [
                {
                    id: 'op-historias-bdd',
                    title: 'Engenharia de Histórias: 3C’s, INVEST, 6 Formatos, BDD & Granularidade',
                    icon: '📝',
                    description: 'Canvas completo de escrita de backlog: 3C’s, INVEST, User/Job/Tech/Improvement Story, Use Case, Bugs, Gherkin e Azure.',
                    renderHtml: () => B({
                        id: 'op-historias-bdd',
                        icon: '📝',
                        title: 'REFINAMENTO & ENGENHARIA DE HISTÓRIAS — 3C’s, INVEST, BDD & GRANULARIDADE',
                        subtitle: 'Todos os quadros do bloco de Histórias & Refinamento do board Miro',
                        gradient: 'linear-gradient(135deg, #7c3aed, #312e81)',
                        badges: ['💎 3C’s & INVEST', '🧪 BDD / Gherkin', '📐 Granularidade Azure'],
                        mdPath: 'oraculo-practitioner/03-refinamento-historias-bdd-dor-dod.md',
                        bodyHtml: `
                            <div class="mc-frame">
                                <div class="mc-frame-title"><span>💎 Os 3C’s da História + Critério INVEST</span></div>
                                <div class="mc-grid-3" style="margin-bottom:14px;">
                                    ${S('blue', '1. CARD (Cartão)', 'Lembrete curto da necessidade — NÃO é especificação gigante.')}
                                    ${S('green', '2. CONVERSATION (Conversa)', 'Diálogo vivo entre negócio, UX e dev para gerar entendimento compartilhado.')}
                                    ${S('purple', '3. CONFIRMATION (Confirmação)', 'Critérios de aceite objetivos (BDD/Gherkin) que provam entrega pronta.')}
                                </div>
                                <div class="mc-grid-3">
                                    ${S('yellow', 'I — Independent', 'Pode ser entregue e priorizada sem depender de outra.')}
                                    ${S('yellow', 'N — Negotiable', 'Escopo negociável; foco no valor, não no contrato engessado.')}
                                    ${S('yellow', 'V — Valuable', 'Gera valor claro ao usuário ou negócio.')}
                                    ${S('orange', 'E — Estimable', 'Clara o suficiente para o time dimensionar.')}
                                    ${S('orange', 'S — Small', 'Pequena para fluir rápido dentro da iteração/SLA.')}
                                    ${S('orange', 'T — Testable', 'Passível de validação objetiva (Pass / Fail).')}
                                </div>
                            </div>

                            <div class="mc-frame">
                                <div class="mc-frame-title"><span>🗂️ Os 6 Formatos de Itens de Backlog (Não Confunda User Story com Work Item!)</span></div>
                                <div class="mc-grid-3">
                                    ${S('blue', 'User Story', 'Como [persona], quero [ação], para que [valor/benefício].')}
                                    ${S('teal', 'Job Story (JTBD)', 'Quando [situação], eu quero [motivação], para que eu possa [resultado esperado].')}
                                    ${S('purple', 'Technical Story', 'Enabler técnico, refatoração ou arquitetura com impacto mensurável.')}
                                    ${S('green', 'Improvement Story', 'Melhoria contínua de performance, UX, observabilidade ou dívida técnica.')}
                                    ${S('yellow', 'Use Case', 'Fluxo principal + fluxos alternativos e exceções em regras complexas.')}
                                    ${S('red', 'Bug / Defeito', 'Comportamento esperado × observado, passos de reprodução, evidência e severidade.')}
                                </div>
                            </div>

                            <div class="mc-grid-2">
                                <div class="mc-frame" style="margin:0;">
                                    <div class="mc-frame-title"><span>🧪 BDD & Sintaxe Gherkin</span></div>
                                    <div class="mc-sticky-wrap">
                                        ${S('dark', 'Cenário Testável (Given / When / Then)', '<strong>DADO (Given):</strong> o contexto inicial do usuário/sistema<br><strong>QUANDO (When):</strong> uma ação ou evento acontece<br><strong>ENTÃO (Then):</strong> o resultado observável e verificável ocorre.')}
                                    </div>
                                </div>
                                <div class="mc-frame" style="margin:0;">
                                    <div class="mc-frame-title"><span>📐 Granularidade & Protótipo</span></div>
                                    <div class="mc-sticky-wrap">
                                        ${S('teal', 'Hierarquia Azure / Jira', 'Épico (Iniciativa) → Feature (Capacidade) → User Story / PBI (Valor fatiado) → Tasks (Passos técnicos).')}
                                        ${S('pink', 'Importância do Protótipo', 'Um wireframe/protótipo simples elimina 80% das ambiguidades antes de codar.')}
                                    </div>
                                </div>
                            </div>
                        `
                    })
                },
                {
                    id: 'op-dor-dod',
                    title: 'Quadro Oficial: Definition of Ready (DoR) & Definition of Done (DoD)',
                    icon: '✅',
                    description: 'Checklists interativos lado a lado para proteger a entrada (Upstream/DoR) e a saída (Qualidade/DoD) do fluxo.',
                    renderHtml: () => B({
                        id: 'op-dor-dod',
                        icon: '✅',
                        title: 'QUADRO INTERATIVO — DEFINITION OF READY (DoR) × DEFINITION OF DONE (DoD)',
                        subtitle: 'Marque os itens durante o Refinamento ou Review para validar a saúde das entregas',
                        gradient: 'linear-gradient(135deg, #059669, #064e3b)',
                        badges: ['🚪 Portão de Entrada (DoR)', '🏁 Portão de Saída (DoD)'],
                        mdPath: 'oraculo-practitioner/03-refinamento-historias-bdd-dor-dod.md',
                        bodyHtml: `
                            <div class="mc-grid-2">
                                <div class="mc-frame" style="margin:0; border-top:5px solid #3b82f6;">
                                    <div class="mc-frame-title"><span>🚪 Definition of Ready (DoR)</span><span>Antes de puxar para Dev</span></div>
                                    <label class="mc-check-item"><input type="checkbox"><span>História clara atendendo ao critério <strong>INVEST</strong> e valor de negócio explícito.</span></label>
                                    <label class="mc-check-item"><input type="checkbox"><span><strong>Critérios de Aceite em BDD/Gherkin</strong> validados entre PO, QA e Devs.</span></label>
                                    <label class="mc-check-item"><input type="checkbox"><span><strong>Protótipo / Wireframe / Contrato de API</strong> anexados quando aplicável.</span></label>
                                    <label class="mc-check-item"><input type="checkbox"><span>Dependências externas e acessos/ambientes mapeados sem bloqueio imediato.</span></label>
                                    <label class="mc-check-item"><input type="checkbox"><span>Item fatiado em granularidade pequena (cabe confortavelmente no ciclo/SLA).</span></label>
                                </div>
                                <div class="mc-frame" style="margin:0; border-top:5px solid #10b981;">
                                    <div class="mc-frame-title"><span>🏁 Definition of Done (DoD)</span><span>Antes de declarar Pronto</span></div>
                                    <label class="mc-check-item"><input type="checkbox"><span>Código revisado via <strong>Pull Request / Code Review</strong> (≤ 48h) e mergeado limpo.</span></label>
                                    <label class="mc-check-item"><input type="checkbox"><span><strong>Testes unitários, integração e cenários BDD</strong> automatizados e verdes.</span></label>
                                    <label class="mc-check-item"><input type="checkbox"><span>Validação funcional em homologação/staging sem bugs críticos/altos abertos.</span></label>
                                    <label class="mc-check-item"><input type="checkbox"><span>Documentação, logs/telemetria e notas de release atualizados.</span></label>
                                    <label class="mc-check-item"><input type="checkbox"><span>Incremento aprovado pelo PO e pronto para deploy em produção.</span></label>
                                </div>
                            </div>
                        `
                    })
                },
                {
                    id: 'op-kanban-statik',
                    title: 'Canvas STATIK (A3), VSM (As-Is / To-Be) & Cadências Kanban',
                    icon: '🩵',
                    description: 'Quadro visual STATIK A3 (8 passos de Alexei Zheglov), mapeamento VSM e quebra de objeções ao Kanban.',
                    renderHtml: () => B({
                        id: 'op-kanban-statik',
                        icon: '🩵',
                        title: 'MÉTODO KANBAN — CANVAS STATIK A3 & VALUE STREAM MAPPING (VSM)',
                        subtitle: 'System Thinking Approach To Introduce Kanban — Aulas 11, 12, 13, 14 e 18',
                        gradient: 'linear-gradient(135deg, #0284c7, #0c4a6e)',
                        badges: ['🧩 STATIK 8 Passos', '🌊 VSM As-Is → To-Be', '🚦 Pull System'],
                        mdPath: 'oraculo-practitioner/04-kanban-statik-vsm-fluxo.md',
                        bodyHtml: `
                            <div class="mc-frame">
                                <div class="mc-frame-title"><span>🧩 Canvas STATIK A3 — Os 8 Passos Para Desenhar Seu Sistema Kanban</span></div>
                                <div class="mc-grid-4">
                                    ${S('blue', '1. Propósito do Serviço', 'Qual produto/serviço entregamos e quem depende dele?')}
                                    ${S('red', '2. Fontes de Insatisfação', 'Dores internas (time) e externas (clientes/negócio).')}
                                    ${S('yellow', '3. Análise de Demanda', 'Quais tipos de itens chegam, quem pede, frequência e volume?')}
                                    ${S('green', '4. Análise de Capacidade', 'Quanto entregamos hoje (vazão real) e qual o Lead Time atual?')}
                                    ${S('purple', '5. Modelar o Fluxo Real', 'Mapeie o fluxo COMO ELE É hoje (As-Is), inclusive filas de espera!')}
                                    ${S('orange', '6. Classes de Serviço', 'O que entra urgente/atravessado (Expedite) vs. Data Fixa vs. Padrão vs. Intangível?')}
                                    ${S('teal', '7. Design do Quadro & WIP', 'Colunas, políticas explícitas, limites de WIP e cadências.')}
                                    ${S('dark', '8. Rollout & Evolução', 'Socializar o design com o time, rodar e ajustar com dados.')}
                                </div>
                            </div>
                            <div class="mc-frame">
                                <div class="mc-frame-title"><span>🌊 Value Stream Mapping (VSM): As-Is → Gargalos → To-Be</span></div>
                                <div class="mc-timeline">
                                    <div class="mc-step"><span class="mc-step-num">As-Is</span><strong>Mapear Fluxo Atual</strong>Listar cada etapa + tempo ativo (Touch Time) + tempo parado (Wait Time).</div>
                                    <div class="mc-step" style="border-top-color:#ef4444;"><span class="mc-step-num" style="background:#fee2e2;color:#b91c1c;">Gargalos</span><strong>Expor Desperdícios</strong>Filas ocultas, retrabalho, handoffs excessivos e dependências.</div>
                                    <div class="mc-step" style="border-top-color:#10b981;"><span class="mc-step-num" style="background:#dcfce7;color:#047857;">To-Be</span><strong>Desenhar Estado Futuro</strong>Reduzir filas, limitar WIP e elevar Eficiência de Fluxo.</div>
                                </div>
                            </div>
                        `
                    })
                },
                {
                    id: 'op-workshops-jogos',
                    title: 'Workshops & Simulações: Kanban Pizza Game, Board Game & Rounds',
                    icon: '🎮',
                    description: 'Roteiro visual de facilitação do Kanban Pizza Game, Kanban Board Game (com Capitão) e dinâmica de 4 Rounds + Retros.',
                    renderHtml: () => B({
                        id: 'op-workshops-jogos',
                        icon: '🎮',
                        title: 'WORKSHOPS PRÁTICOS — KANBAN PIZZA GAME & KANBAN BOARD GAME',
                        subtitle: 'Aulas 14 e 15 · Dinâmicas presenciais e remotas (Miro + kanbanboardgame.com)',
                        gradient: 'linear-gradient(135deg, #ea580c, #7c2d12)',
                        badges: ['🍕 Pizza Game', '🎲 Board Game', '👥 Grupos 1–8'],
                        mdPath: 'oraculo-practitioner/05-workshops-jogos-simulacoes.md',
                        bodyHtml: `
                            <div class="mc-grid-2">
                                <div class="mc-frame" style="margin:0; border-top:4px solid #f97316;">
                                    <div class="mc-frame-title"><span>🍕 Kanban Pizza Game</span></div>
                                    <div class="mc-sticky-wrap">
                                        ${S('orange', 'Objetivo', 'Vivenciar na prática os princípios do Lean e Kanban produzindo pizzas em ciclos curtos.')}
                                        ${S('yellow', 'Dinâmica dos Rounds', 'Round 1 (Caos/Empurrado) → Retro 1 → Round 2 (Visualizar) → Round 3 (WIP Limit) → Round 4 (Fluxo Puxado).')}
                                        ${S('green', 'Aprendizado Central', 'Menos pizza semi-pronta na mesa = mais pizzas entregues e menos desperdício!')}
                                    </div>
                                </div>
                                <div class="mc-frame" style="margin:0; border-top:4px solid #3b82f6;">
                                    <div class="mc-frame-title"><span>🎲 Kanban Board Game (Online)</span></div>
                                    <div class="mc-sticky-wrap">
                                        ${S('blue', 'Setup de Grupos', 'Divisão em Grupos 1..8. Cada grupo escolhe um Capitão que opera e compartilha a tela.')}
                                        ${S('teal', 'Ferramenta Oficial', 'kanbanboardgame.com + Quadro de Métricas e Retrospectivas por Round no Miro.')}
                                        ${S('purple', 'Debriefing', 'Analisar CFD, bloqueios, colaboração entre papéis e impacto de Expedites.')}
                                    </div>
                                </div>
                            </div>
                        `
                    })
                }
            ],
            '3. Métricas, Assessment & Retrospectivas': [
                {
                    id: 'op-metricas-stakeholders',
                    title: 'Métricas de Fluxo, Status Report (3 Níveis) & Mapa de Stakeholders',
                    icon: '📊',
                    description: 'Lead Time, Cycle Time, Throughput, CFD, NoEstimates, Report Operacional/Tático/Estratégico e Value Network Mapping.',
                    renderHtml: () => B({
                        id: 'op-metricas-stakeholders',
                        icon: '📊',
                        title: 'MÉTRICAS ÁGEIS, STATUS REPORT (3 NÍVEIS) & MAPA DE STAKEHOLDERS',
                        subtitle: 'Aulas 5, 8, 9 e 16 · Transforme dados de fluxo em decisões executivas',
                        gradient: 'linear-gradient(135deg, #0d9488, #0f172a)',
                        badges: ['📈 4 Métricas Fluxo', '📑 Report O/T/E', '🧭 Stakeholders'],
                        mdPath: 'oraculo-practitioner/06-metricas-reports-stakeholders.md',
                        bodyHtml: `
                            <div class="mc-frame">
                                <div class="mc-frame-title"><span>📈 As 4 Métricas Essenciais de Fluxo + NoEstimates</span></div>
                                <div class="mc-grid-4">
                                    ${S('blue', 'Lead Time', 'Tempo total do pedido do cliente até a entrega final em produção.')}
                                    ${S('teal', 'Cycle Time', 'Tempo efetivo de trabalho (do Commitment Point até Done).')}
                                    ${S('green', 'Throughput (Vazão)', 'Quantidade de itens concluídos por unidade de tempo (semana/sprint).')}
                                    ${S('purple', 'CFD & NoEstimates', 'Cumulative Flow Diagram expõe gargalos; previsões estatísticas com Monte Carlo.')}
                                </div>
                            </div>
                            <div class="mc-grid-2">
                                <div class="mc-frame" style="margin:0;">
                                    <div class="mc-frame-title"><span>📑 Status Report em 3 Níveis</span></div>
                                    <div class="mc-sticky-wrap">
                                        ${S('yellow', '1. Operacional (Time)', 'Impedimentos diários, Aging de cards, bloqueios e meta da Sprint.')}
                                        ${S('orange', '2. Tático (Gestão)', 'Lead Time, Throughput, Saúde do Fluxo, Dependências e Riscos.')}
                                        ${S('purple', '3. Estratégico (C-Level)', 'Roadmap de Valor, OKRs, Previsibilidade de Releases e ROI.')}
                                    </div>
                                </div>
                                <div class="mc-frame" style="margin:0;">
                                    <div class="mc-frame-title"><span>🧭 Mapa de Stakeholders (Poder × Interesse)</span></div>
                                    <div class="mc-grid-2">
                                        ${S('red', 'Alto Poder · Alto Interesse', 'Gerenciar de perto · Co-criar e alinhar sempre.')}
                                        ${S('orange', 'Alto Poder · Baixo Interesse', 'Manter satisfeito · Report executivo conciso.')}
                                        ${S('blue', 'Baixo Poder · Alto Interesse', 'Manter informado · Demos e canais abertos.')}
                                        ${S('green', 'Baixo Poder · Baixo Interesse', 'Monitorar com esforço mínimo.')}
                                    </div>
                                </div>
                            </div>
                        `
                    })
                },
                {
                    id: 'op-assessment-radar',
                    title: 'Assessment 4 Quadrantes, Mapa de Calor, Radar, Health Check & PDCA',
                    icon: '🩺',
                    description: 'Réplica fiel do bloco de Diagnóstico de Ambiente: Consolidado 4Q, Mapa de Calor, Radar da Satisfação, eNPS e PDCA.',
                    renderHtml: () => B({
                        id: 'op-assessment-radar',
                        icon: '🩺',
                        title: 'ASSESSMENT DE AMBIENTE & TIME — CONSOLIDADO 4Q, MAPA DE CALOR, RADAR & PDCA',
                        subtitle: 'Protocolo completo do Miro para diagnosticar um time e priorizar melhorias',
                        gradient: 'linear-gradient(135deg, #e11d48, #4c0519)',
                        badges: ['🧭 4 Quadrantes', '🔥 Mapa de Calor', '🩺 Health Check', '🔄 PDCA'],
                        mdPath: 'oraculo-practitioner/07-assessment-diagnostico-health-check.md',
                        bodyHtml: `
                            <div class="mc-frame">
                                <div class="mc-frame-title"><span>🧭 Quadro Consolidado — Os 4 Quadrantes do Diagnóstico</span></div>
                                <div class="mc-quad-grid">
                                    <div class="mc-quad" style="border-top-color:#ef4444;">
                                        <h4>🔥 1. O que tem de PIOR por aqui?</h4>
                                        ${S('red', 'Dores & Gargalos Reais', 'Expor sem filtro os maiores bloqueadores de fluxo, clima, processo e ferramentas.')}
                                    </div>
                                    <div class="mc-quad" style="border-top-color:#10b981;">
                                        <h4>🌟 2. O que tornaria o ambiente IDEAL?</h4>
                                        ${S('green', 'Visão de Futuro', 'Como seria trabalhar no melhor time da sua carreira?')}
                                    </div>
                                    <div class="mc-quad" style="border-top-color:#f59e0b;">
                                        <h4>🧩 3. O que mais FAZ FALTA por aqui?</h4>
                                        ${S('yellow', 'Lacunas Críticas', 'Ritos, clareza de negócio, autonomia, testes, acordos ou ferramentas ausentes.')}
                                    </div>
                                    <div class="mc-quad" style="border-top-color:#3b82f6;">
                                        <h4>🚀 4. Por ONDE COMEÇAR?</h4>
                                        ${S('blue', 'Quick Wins & PDCA', 'Votação dos 2 a 3 pontos de maior alavancagem imediata com dono e data.')}
                                    </div>
                                </div>
                            </div>
                            <div class="mc-frame">
                                <div class="mc-frame-title"><span>🩺 Radar da Satisfação, Squad Health Check & eNPS</span></div>
                                <div class="mc-grid-3">
                                    ${S('green', '🟢 Saudável / Promotor (9–10)', 'Prática madura e consistente — manter e compartilhar com outros times.')}
                                    ${S('yellow', '🟡 Atenção / Neutro (7–8)', 'Funciona parcialmente — precisa de ajustes de processo ou acordo.')}
                                    ${S('red', '🔴 Crítico / Detrator (0–6)', 'Dor urgente afetando entrega ou bem-estar — entra direto no PDCA!')}
                                </div>
                            </div>
                        `
                    })
                },
                {
                    id: 'op-retrospectivas',
                    title: 'Retrospectivas: Diretiva Primária, MasterChef, Futurospectiva & Happiness Door',
                    icon: '🔄',
                    description: 'Canvas de abertura com a Diretiva Primária de Norm Kerth + 4 formatos visuais de Retrospectiva e Plano de Ação.',
                    renderHtml: () => B({
                        id: 'op-retrospectivas',
                        icon: '🔄',
                        title: 'RETROSPECTIVAS DE ALTA CONFIANÇA — DIRETIVA PRIMÁRIA & FORMATOS',
                        subtitle: 'Aula 7 · Segurança psicológica + planos de ação acionáveis',
                        gradient: 'linear-gradient(135deg, #6366f1, #1e1b4b)',
                        badges: ['🛡️ Diretiva Primária', '👨‍🍳 MasterChef', '🚪 Happiness Door'],
                        mdPath: 'oraculo-practitioner/08-retrospectivas-facilitacao.md',
                        bodyHtml: `
                            <div class="mc-frame" style="background:#0f172a; color:#f8fafc; border-color:#6366f1;">
                                <div style="font-size:0.78rem; font-weight:800; color:#a5b4fc; text-transform:uppercase; letter-spacing:1px; margin-bottom:6px;">🛡️ DIRETIVA PRIMÁRIA DE NORM KERTH (LEIA SEMPRE NA ABERTURA)</div>
                                <div style="font-size:1.05rem; line-height:1.6; font-style:italic; color:#f8fafc;">
                                    "Independentemente do que descobrirmos, devemos entender e realmente acreditar que todos fizeram o melhor trabalho que podiam, dado o que sabiam na época, suas habilidades e capacidades, os recursos disponíveis e a situação em questão."
                                </div>
                            </div>
                            <div class="mc-grid-2">
                                <div class="mc-quad" style="border-top-color:#f97316;">
                                    <h4>👨‍🍳 Retro MasterChef</h4>
                                    <div class="mc-sticky-wrap">
                                        ${S('green', '🧂 Ingredientes de Sucesso', 'O que funcionou muito bem e repetiremos?')}
                                        ${S('red', '🔥 Passou do Ponto', 'O que queimou/atrapalhou na iteração?')}
                                        ${S('yellow', '✨ Tempero Novo', 'Qual experimento vamos testar na próxima?')}
                                    </div>
                                </div>
                                <div class="mc-quad" style="border-top-color:#8b5cf6;">
                                    <h4>🔮 Futurospectiva & Happiness Door</h4>
                                    <div class="mc-sticky-wrap">
                                        ${S('purple', 'Futurospectiva', 'Imagine o projeto daqui a 6 meses: o que deu certo? Que riscos evitamos hoje?')}
                                        ${S('teal', 'Happiness Door (Check-out)', '😊 Amei · 😐 Neutro · 😟 Precisa melhorar — post-it na porta ao sair!')}
                                    </div>
                                </div>
                            </div>
                        `
                    })
                }
            ],
            '4. Pessoas, CNV, M3.0 & Arquivos': [
                {
                    id: 'op-cnv-m30',
                    title: 'CNV (Casos Reais), Feedback Wrap (M3.0), Q12, Delegation Board & GROW',
                    icon: '💬',
                    description: 'Os 4 passos da CNV aplicados aos casos reais do board (João e Maria), Feedback Wrap vs. Sanduíche, Delegation Poker e GROW/PDI.',
                    renderHtml: () => B({
                        id: 'op-cnv-m30',
                        icon: '💬',
                        title: 'CNV, FEEDBACK WRAP, MANAGEMENT 3.0 (DELEGATION BOARD) & GROW/PDI',
                        subtitle: 'Aulas 7, 21, 22, 23 e 24 · Ferramentas práticas de pessoas e liderança',
                        gradient: 'linear-gradient(135deg, #be185d, #4c0519)',
                        badges: ['💬 CNV 4 Passos', '🎁 Feedback Wrap', '🃏 Delegation 7 Níveis', '🌱 GROW / PDI'],
                        mdPath: 'oraculo-practitioner/09-cnv-feedback-management30-pdi.md',
                        bodyHtml: `
                            <div class="mc-frame">
                                <div class="mc-frame-title"><span>💬 Comunicação Não Violenta (CNV) — 4 Passos + Casos Reais do Board</span></div>
                                <div class="mc-grid-4" style="margin-bottom:14px;">
                                    ${S('blue', '1. Observação (Fato)', 'Descreva o fato concreto sem julgamento ou rótulo.')}
                                    ${S('pink', '2. Sentimento', 'Expresse como você/o time se sentiu diante do fato.')}
                                    ${S('purple', '3. Necessidade', 'Conecte o sentimento à necessidade real (clareza, respeito, previsibilidade).')}
                                    ${S('green', '4. Pedido Claro', 'Proponha uma ação específica, positiva e realizável.')}
                                </div>
                                <div class="mc-grid-2">
                                    ${S('yellow', '📌 Estudo de Caso 1 (Real do Board)', '<strong>João</strong> frequentemente se atrasa para as reuniões da equipe e isto tem gerado indignação nos colegas. Como conduzir via CNV + 1:1 sem julgamento?')}
                                    ${S('orange', '📌 Estudo de Caso 2 (Real do Board)', '<strong>Maria</strong> fez um comentário inadequado sobre um colega em reunião do time. Como intervir protegendo a segurança psicológica com CNV + Feedback Wrap?')}
                                </div>
                            </div>

                            <div class="mc-grid-2">
                                <div class="mc-frame" style="margin:0;">
                                    <div class="mc-frame-title"><span>🎁 Feedback Wrap (M3.0) — Esqueça o Sanduíche!</span></div>
                                    <div class="mc-sticky-wrap">
                                        ${S('teal', '1. Descreva o Contexto', 'Onde e quando aconteceu.')}
                                        ${S('blue', '2. Liste Observações', 'Fatos específicos, sem atacar caráter.')}
                                        ${S('pink', '3. Expresse Emoções', 'Impacto sentido por você/time.')}
                                        ${S('purple', '4. Explique o Valor', 'Por que isso importa para o objetivo.')}
                                        ${S('green', '5. Ofereça Sugestões', 'Caminho construtivo de melhoria.')}
                                    </div>
                                </div>
                                <div class="mc-frame" style="margin:0;">
                                    <div class="mc-frame-title"><span>🃏 Delegation Poker (7 Níveis) & GROW / PDI</span></div>
                                    <div class="mc-sticky-wrap">
                                        ${S('dark', '7 Níveis de Delegação (M3.0)', '1. Dizer · 2. Vender · 3. Consultar · 4. Acordar · 5. Aconselhar · 6. Perguntar · 7. Delegar')}
                                        ${S('yellow', 'Modelo GROW (PDI & 1:1)', '<strong>G</strong>oal (Meta) → <strong>R</strong>eality (Realidade) → <strong>O</strong>ptions (Opções) → <strong>W</strong>ill (Plano/Compromisso)')}
                                    </div>
                                </div>
                            </div>
                        `
                    })
                },
                {
                    id: 'op-aulas-drives',
                    title: 'Central de Arquivos: 22+ Aulas, 9 Pastas Google Drive & 81 Links',
                    icon: '📁',
                    description: 'Índice clicável completo com todas as aulas Kiwify, 9 Google Drives (KSD, KSI, Pizza Game, PM3, PACC) e download do CSV bruto.',
                    path: 'oraculo-practitioner/10-trilha-aulas-links-arquivos.md'
                }
            ]
        };
    };
})();
