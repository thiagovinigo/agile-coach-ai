// Dados Oficiais de Imersão "Ensina-Tudo Studio" — IA & Engenharia (Parte B): Kiro & Claude Code
(function () {
    window.ENSINA_TUDO_CATALOG = window.ENSINA_TUDO_CATALOG || {};

    // =========================================================================
    // 4. KIRO — ENGENHARIA DE ORQUESTRAÇÃO & DAEMON DE GOVERNANÇA
    // =========================================================================
    window.ENSINA_TUDO_CATALOG['kiro-doc-view'] = {
        themeColor: '#6366f1',
        icon: '📖',
        kicker: 'Trilha Estruturada · Orquestração Persistente & Governança Enterprise (Kiro)',
        subject: 'Kiro — Engenharia de Orquestração & Daemon de Governança',
        overview: 'A arquitetura interna de um Daemon de orquestração enterprise: controle de concorrência pela Lei de Little (L = λW), resiliência com Exponential Backoff + Fallback Model, isolamento via Docker Sandboxes efêmeras (15 min) com Egress Firewall e Audit Trails JSON-Lines, além de Cost Guards, aprovação Multi-Party (2 Chaves) e automação de TFS/Skills.',
        corePhilosophy: 'Um agente corporativo confiável não é um script frágil rodando no laptop de alguém — é um Daemon resiliente, observável e governado que respeita limites físicos de fila, rede, custo e segurança.',
        pillarsTitle: 'Pilares da Engenharia Kiro',
        pillarsBadge: 'Daemon · Sandboxes · Governança · Skills TFS',
        pillars: [
            {
                badge: '⚙️ DAEMON & RESILIÊNCIA',
                badgeBg: '#eef2ff', badgeColor: '#4338ca',
                items: [
                    { title: 'Lei de Little (L = λW)', desc: 'Dimensionar concorrência (WIP) exata do Daemon sem sobrecarregar APIs nem filas.' },
                    { title: 'Exponential Backoff + Jitter', desc: 'Retentativas inteligentes evitam tempestades de erro em rate-limits (429/503).' },
                    { title: 'Fallback Model Automático', desc: 'Degradação graciosa para modelo secundário mantém SLA quando o principal oscila.' }
                ]
            },
            {
                badge: '🔒 SANDBOXES & AUDIT TRAILS',
                badgeBg: '#fef2f2', badgeColor: '#b91c1c',
                items: [
                    { title: 'Docker Sandboxes Efêmeras (15m)', desc: 'Cada job nasce limpo e é destruído automaticamente após TTL máximo de 15 min.' },
                    { title: 'Egress Firewall (Allowlist)', desc: 'Bloqueio padrão de saída impede exfiltração de dados ou chamadas não autorizadas.' },
                    { title: 'Audit Trails JSON-Lines', desc: 'Registro imutável linha a linha de cada comando, decisão, custo e usuário.' }
                ]
            },
            {
                badge: '🗝️ COST GUARDS, 2 CHAVES & TFS',
                badgeBg: '#ecfdf5', badgeColor: '#047857',
                items: [
                    { title: 'Model Routing & Cost Guards', desc: 'Roteia tarefas simples para modelos rápidos e impõe tetos rígidos de gasto.' },
                    { title: 'Multi-Party Approval (2 Chaves)', desc: 'Operações críticas exigem aprovação de duas identidades independentes.' },
                    { title: 'Skills, Subagents & TFS', desc: 'Automação contínua de triagem, enriquecimento e governança de Work Items.' }
                ]
            }
        ],
        modules: [
            {
                id: 'kiro-mod-daemon-little',
                title: 'Daemon Persistente, Lei de Little (L = λW) & Retry / Fallback',
                executiveSummary: 'Como dimensionar a concorrência segura do Daemon usando a Lei de Little (WIP = Vazão × Tempo) e garantir alta disponibilidade com Exponential Backoff, Jitter e Fallback Model.',
                didacticExplanation: 'Se o seu Daemon dispara 50 agentes simultâneos sem controle de WIP, ele estoura o limite de requisições (429), trava memória e entra em espiral de retries. A **Lei de Little (`L = λ × W`)** dá o número exato de workers simultâneos necessários — enquanto Exponential Backoff + Fallback Model mantêm o serviço de pé mesmo sob falhas externas.',
                coreUseCases: [
                    'Processar filas contínuas de eventos (webhooks de PR, alertas, work items de TFS/Azure DevOps) 24/7.',
                    'Dimensionar corretamente pools de workers sem desperdiçar infraestrutura nem sofrer throttling.',
                    'Manter operação estável quando um provedor de LLM apresenta latência alta ou erro 429.'
                ],
                implementationBottlenecks: [
                    'Fazer retry imediato em loop (`while err: retry()`) criando efeito "thundering herd" que derruba a API.',
                    'Aumentar concorrência sem medir o tempo real de processamento (W) de cada job.'
                ],
                successMetrics: [
                    'Taxa de sucesso de jobs acima de 99% sem intervenção manual.',
                    'Zero cascatas de erro 429 por estouro de concorrência.'
                ],
                tradeOffs: [
                    { factor: 'Concorrência Limitada (WIP) vs. Disparo Ilimitado', advantage: 'Estabilidade, latência previsível e respeito rigoroso aos rate limits.', disadvantage: 'Em picos extremos forma uma pequena fila controlada em vez de quebrar tudo.' }
                ],
                failureCases: [
                    { scenario: 'Daemon sem limite de WIP recebeu 120 webhooks em 1 minuto e abriu 120 chamadas simultâneas ao LLM.', failureReason: 'Estouro de rate limit (HTTP 429) seguido de retries sincronizados que travaram a fila por 40 minutos.', prevention: 'Aplicar fila com WIP calculado pela Lei de Little + Exponential Backoff com Jitter + Fallback Model.' }
                ],
                readinessChecklist: [
                    { check: 'O pool de workers do Daemon tem limite de concorrência (WIP) calibrado pela Lei de Little?', rationale: 'Garante equilíbrio entre vazão e estabilidade.' },
                    { check: 'Todos os retries usam Exponential Backoff + Jitter e limite máximo de tentativas?', rationale: 'Evita tempestades de requisições sincronizadas.' }
                ],
                antipatterns: [
                    'Executar jobs longos em memória sem persistir checkpoint/estado (se reiniciar, perde tudo).',
                    'Usar o mesmo modelo como primário e fallback no mesmo provedor.'
                ],
                expertInsights: [
                    'Nunca esqueça o **Jitter** (atraso aleatório) no Exponential Backoff: sem Jitter, 20 workers que falharam juntos vão tentar de novo exatamente no mesmo milissegundo e cair juntos outra vez!'
                ],
                metricFormulas: [
                    {
                        name: 'Concorrência Segura do Daemon (Lei de Little: L = λ × W)',
                        formulaExpression: 'TaxaChegadaPorMin × TempoExecucaoMin',
                        unit: 'workers simultâneos (WIP)',
                        explanation: 'Calcula quantos workers simultâneos (WIP = L) o Daemon precisa manter ativos para escoar a taxa de chegada de eventos (λ) sem acumular fila crescente, dado o tempo médio por job (W).',
                        applicationContext: 'Use ao configurar o `maxConcurrency` do Daemon Kiro para equilibrar SLA de resposta, memória de sandboxes e rate limits da API.',
                        presets: [
                            { label: '🟢 Carga Leve (3 workers)', values: { TaxaChegadaPorMin: 2, TempoExecucaoMin: 1.5 } },
                            { label: '🟡 Operação Padrão (8 workers)', values: { TaxaChegadaPorMin: 4, TempoExecucaoMin: 2 } },
                            { label: '🔴 Pico Pesado (36 workers)', values: { TaxaChegadaPorMin: 12, TempoExecucaoMin: 3 } }
                        ],
                        variables: [
                            { id: 'TaxaChegadaPorMin', name: 'Taxa de chegada de jobs por minuto (λ)', defaultValue: 4, min: 1, max: 15, step: 1 },
                            { id: 'TempoExecucaoMin', name: 'Tempo médio de execução por job (W em min)', defaultValue: 2, min: 0.5, max: 6, step: 0.5 }
                        ],
                        chartConfig: { varyingVariableId: 'TaxaChegadaPorMin', min: 1, max: 13, step: 2 },
                        evalFn: (v) => v.TaxaChegadaPorMin * v.TempoExecucaoMin,
                        liveEquationFn: (v, r) => `${v.TaxaChegadaPorMin} jobs/min × ${v.TempoExecucaoMin} min = ${r.toFixed(1)} workers simultâneos (WIP)`,
                        noteFn: (v, r) => r <= 10
                            ? `✅ Concorrência enxuta (${Math.ceil(r)} workers)! Cabe facilmente em 1 host com excelente margem contra rate-limit.`
                            : r <= 24
                                ? `⚠️ Concorrência moderada (${Math.ceil(r)} workers): monitore cotas RPM/TPM da API e habilite Fallback Model.`
                                : `🚨 Alta pressão de WIP (${Math.ceil(r)} workers)! Otimize o tempo W do job ou escale horizontalmente com filas dedicadas!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Daemon Persistente, Lei de Little (L = λW) & Retry / Fallback',
                    feynmanExplanation: {
                        child: 'Se chegam 4 crianças por minuto num escorregador e cada uma leva 2 minutos para subir e descer, você precisa de espaço para 8 crianças circulando sem embolar!',
                        teen: 'A Lei de Little calcula quantos robôs rodando juntos dão conta da fila sem travar. E se a internet ou a IA piscar, o Backoff espera um pouquinho mais a cada tentativa ou troca pro plano B.',
                        college: 'A engenharia do Daemon combina teoria das filas (Lei de Little: L = λW) para dimensionar concorrência com padrões de resiliência distribuída (Exponential Backoff com Jitter, circuit breakers e model fallback).',
                        expert: 'Sistemas agênticos persistentes operam como processadores assíncronos de alta latência: acoplar WIP estrito à Lei de Little e desacoplar falhas transientes via backoff + fallback cross-provider garante SLA determinístico.'
                    },
                    mentalModels: [
                        {
                            title: 'A Equação do Equilíbrio de Filas (L = λ × W)',
                            analogy: 'Sem dimensionar L, ou a fila explode para o infinito ou o servidor cai por excesso de processos.',
                            mapping: [
                                { source: 'λ (Chegada)', target: 'Webhooks / Eventos por Minuto', explanation: 'Demanda real entrando no Daemon.' },
                                { source: 'W (Tempo)', target: 'Duração Média do Agente', explanation: 'Latência do LLM + ferramentas na sandbox.' },
                                { source: 'L (WIP)', target: 'Pool de Workers (`maxConcurrency`)', explanation: 'Capacidade simultânea necessária para estabilidade.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Concorrência ilimitada é garantia de queda', explanation: 'Todo recurso downstream (LLM, CPU, API interna) tem teto físico.', whyItMatters: 'WIP controlado mantém o sistema vivo sob picos.' },
                        { principle: 'Falha externa é certeza, não exceção', explanation: 'APIs de IA sofrem oscilações e 429 periodicamente.', whyItMatters: 'Backoff + Fallback transformam incidentes em ruído invisível.' },
                        { principle: 'Idempotência protege retries', explanation: 'Reexecutar um job que falhou na metade não pode duplicar comentários ou cobranças.', whyItMatters: 'Garante consistência de dados.' }
                    ],
                    problemContext: {
                        theProblem: 'Automações agênticas rodavam em scripts simples que travavam no primeiro erro 429 ou derrubavam servidores em picos de demanda.',
                        theOldWay: 'Cron jobs sem controle de fila, sem backoff e presos a um único provedor de modelo.',
                        theSolution: 'Daemon persistente com WIP pela Lei de Little, Exponential Backoff + Jitter, checkpoints e Fallback Model.',
                        paradigmShift: 'De "script frágil de automação" para "serviço resiliente de engenharia de produção".'
                    },
                    mechanics: [
                        {
                            phase: '1. Política de Resiliência do Daemon Kiro',
                            description: '1) Calcule `maxConcurrency = ceil(λ × W)` com teto de segurança; 2) Configure backoff `delay = base * 2^tentativa + random(0..500ms)`; 3) Após 2 falhas 429/5xx, acione automaticamente o Fallback Model.',
                            technicalDetails: 'Use chave de idempotência (`jobId + stepHash`) em toda ação externa (comentar PR, atualizar TFS).',
                            codeOrConfigExample: 'daemon: { maxConcurrency: 8, retry: { max: 4, backoff: "exp+jitter" }, fallbackModel: "secondary-fast" }'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Daemon Kiro processando 240 atualizações de Work Items/hora em horário de pico',
                            inputs: [
                                { name: 'Chegada (λ)', value: '4 eventos/minuto' },
                                { name: 'Duração (W)', value: '2 minutos/job' },
                                { name: 'Resiliência', value: 'WIP=8 + Exp Backoff + Fallback' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Dimensionar WIP', action: 'Aplicaram L = 4 × 2 = 8 workers simultâneos.', result: 'Fila estável em < 30s de espera' },
                                { step: '2. Simular Queda', action: 'Durante instabilidade de 12 min no modelo primário, Fallback assumiu.', result: 'SLA mantido em 99,6%' },
                                { step: '3. Auditar Idempotência', action: 'Jobs retomados após retry não duplicaram nenhum comentário no TFS.', result: 'Zero retrabalho operacional' }
                            ],
                            finalOutput: '99,6% de taxa de conclusão mesmo sob instabilidade externa, sem nenhum 429 em cascata!',
                            businessImpact: 'Operação autônoma confiável para times de engenharia sem plantão de babá de script.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Se a fila cresceu, basta subir `maxConcurrency` de 8 para 80.', reality: 'Multiplicar workers além da cota da API gera 429 em massa e torna o throughput MENOR.', howToAvoid: 'Reduza o tempo W (escopo mais enxuto / modelo mais rápido) antes de aumentar L.' }
                    ],
                    expertNuances: [
                        { nuance: 'Dead-Letter Queue (DLQ) com Contexto', scenario: 'Um job específico falha todas as retentativas por um dado corrompido.', expertApproach: 'Nunca deixe um "poison pill" travar a fila! Mova para uma DLQ com o payload + stacktrace e dispare alerta limpo para diagnóstico.' }
                    ],
                    activeRecall: [
                        { question: 'Como a Lei de Little (L = λ × W) ajuda a configurar o Daemon Kiro?', hint: 'Relaciona chegada, duração e workers.', answer: 'Ela calcula o número exato de **workers simultâneos (L / WIP)** necessários para absorver a taxa de chegada de eventos (**λ**) dado o tempo médio de execução (**W**) sem acumular fila infinita.' },
                        { question: 'Por que o Exponential Backoff deve sempre incluir Jitter?', hint: 'Pense em 20 workers falhando no mesmo segundo.', answer: 'O **Jitter** (atraso aleatório) espalha as retentativas no tempo, impedindo que dezenas de workers tentem novamente no exato mesmo instante e derrubem a API outra vez.' }
                    ]
                }
            },
            {
                id: 'kiro-mod-sandboxes-audit',
                title: 'Docker Sandboxes Efêmeras (15m), Egress Firewall & Audit Trails',
                executiveSummary: 'A arquitetura de segurança "Zero Trust" para agentes corporativos: contêineres descartáveis com vida máxima de 15 minutos, Egress Firewall por allowlist e Audit Trails imutáveis em JSON-Lines.',
                didacticExplanation: 'Em ambiente enterprise, o CISO faz 3 perguntas antes de aprovar qualquer agente: (1) *Ele pode contaminar outro job ou o servidor?* → Não, roda em **Docker Sandbox efêmera** destruída em até 15 min. (2) *Ele pode vazar dados para a internet?* → Não, **Egress Firewall** só libera destinos autorizados. (3) *Como auditamos o que ele fez?* → **Audit Trail JSON-Lines** imutável!',
                coreUseCases: [
                    'Aprovar agentes autônomos em auditorias de segurança (ISO 27001, SOC 2, LGPD, Bancos).',
                    'Executar código e scripts gerados por IA com risco zero de persistência maliciosa entre execuções.',
                    'Investigar forensicamente qualquer decisão ou falha em minutos via logs JSON-Lines.'
                ],
                implementationBottlenecks: [
                    'Reutilizar o mesmo contêiner para vários jobs seguidos (vazamento de arquivos temporários e segredos).',
                    'Deixar saída de rede (`0.0.0.0/0`) aberta na sandbox permitindo `curl` para qualquer domínio externo.'
                ],
                successMetrics: [
                    '100% dos jobs executados em contêineres limpos e destruídos ao final (TTL ≤ 15 min).',
                    '100% das ações críticas rastreáveis com timestamp, ator, ferramenta, entrada e saída.'
                ],
                tradeOffs: [
                    { factor: 'Sandbox Efêmera + Egress Bloqueado vs. Ambiente Compartilhado', advantage: 'Isolamento criptográfico/processual total e aprovação rápida em InfoSec.', disadvantage: 'Exige pré-aquecer imagens base (warm pool) para evitar lentidão de `docker pull`.' }
                ],
                failureCases: [
                    { scenario: 'Agente rodava em VM compartilhada e deixou token temporário gravado em `/tmp`, lido pelo job seguinte de outro projeto.', failureReason: 'Falta de efemeridade por execução.', prevention: '1 Job = 1 Docker Sandbox efêmera com filesystem temporário destruído ao término ou no TTL de 15 min.' }
                ],
                readinessChecklist: [
                    { check: 'Cada execução nasce em sandbox limpa com TTL rígido (≤ 15 min) e sem privilégio root?', rationale: 'Elimina contaminação cruzada e processos zumbis.' },
                    { check: 'O Egress Firewall bloqueia tudo por padrão (deny-all) liberando só endpoints necessários?', rationale: 'Bloqueia exfiltração mesmo sob prompt injection.' }
                ],
                antipatterns: [
                    'Gravar logs em texto livre misturado (`console.log`) difícil de consultar e auditar.',
                    'Montar a pasta `$HOME` ou `.ssh` inteira do host dentro do contêiner.'
                ],
                expertInsights: [
                    'Dica de ouro de latência: use **imagens pré-construídas** (dependências já instaladas na camada Docker) para subir uma sandbox efêmera limpa em menos de 1,5 segundo!'
                ],
                metricFormulas: [
                    {
                        name: 'Janela Máxima de Exposição por Sandbox Efêmera (TTL)',
                        formulaExpression: 'TTLMinutos × (1 + TaxaRetry ÷ 100)',
                        unit: 'min de janela efetiva',
                        explanation: 'Estima a janela efetiva máxima que um job ocupa recursos de sandbox considerando o TTL configurado e a margem de reexecuções (retries) sob falhas transientes.',
                        applicationContext: 'Use junto à equipe de Segurança/Infra para calibrar o TTL das sandboxes efêmeras (padrão Kiro: 15 min) e limitar a superfície de exposição.',
                        presets: [
                            { label: '🟢 Padrão Kiro Seguro (18 min)', values: { TTLMinutos: 15, TaxaRetry: 20 } },
                            { label: '🟡 Job Longo Controlado (36 min)', values: { TTLMinutos: 30, TaxaRetry: 20 } },
                            { label: '🔴 Exposição Alta (90 min)', values: { TTLMinutos: 50, TaxaRetry: 80 } }
                        ],
                        variables: [
                            { id: 'TTLMinutos', name: 'TTL máximo de vida da sandbox efêmera (min)', defaultValue: 15, min: 5, max: 60, step: 5 },
                            { id: 'TaxaRetry', name: 'Overhead médio de retries por job (%)', defaultValue: 20, min: 0, max: 100, step: 10 }
                        ],
                        chartConfig: { varyingVariableId: 'TTLMinutos', min: 5, max: 60, step: 5 },
                        evalFn: (v) => v.TTLMinutos * (1 + v.TaxaRetry / 100),
                        liveEquationFn: (v, r) => `${v.TTLMinutos} min × (1 + ${v.TaxaRetry}%) = ${r.toFixed(1)} min de janela efetiva`,
                        noteFn: (v, r) => r <= 20
                            ? `✅ Superfície mínima (${r.toFixed(1)} min)! Sandbox curta + destruição automática atendem aos padrões mais rigorosos de InfoSec.`
                            : r <= 40
                                ? `⚠️ Janela moderada (${r.toFixed(1)} min): verifique se o job pode ser fatiado em etapas menores para voltar ao padrão de 15 min.`
                                : `🚨 Exposição excessiva (${r.toFixed(1)} min)! Reduza o TTL e investigue por que a taxa de retry está alta!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Docker Sandboxes Efêmeras (15m), Egress Firewall & Audit Trails',
                    feynmanExplanation: {
                        child: 'É como usar luvas descartáveis em uma sala sem janelas abertas e anotar tudo num caderno carimbado: terminou o trabalho, joga a luva fora e tudo fica limpo e registrado!',
                        teen: 'Cada tarefa ganha um contêiner zerado que se autodestrói em 15 minutos, não consegue acessar sites proibidos (Egress Firewall) e deixa um diário imutável de cada clique.',
                        college: 'A defesa em profundidade para execução agêntica combina contêineres efêmeros non-root com TTL estrito, filtragem de saída de rede por allowlist (Egress Firewall) e trilhas de auditoria append-only em JSON-Lines.',
                        expert: 'Isolamento efêmero + controle determinístico de egresso neutralizam os dois maiores riscos de agentes autônomos (movimento lateral e exfiltração via prompt injection), enquanto JSON-Lines viabiliza governança SIEM/SOAR.'
                    },
                    mentalModels: [
                        {
                            title: 'Os 3 Selos de Segurança Enterprise (Isolar · Cercar · Registrar)',
                            analogy: 'Um cofre bancário nunca depende de apenas uma tranca.',
                            mapping: [
                                { source: 'Isolar (Tempo & Espaço)', target: 'Docker Sandbox Efêmera (15m)', explanation: 'Nasce limpa, sem root, e some ao terminar.' },
                                { source: 'Cercar (Rede)', target: 'Egress Firewall (Allowlist)', explanation: 'Impede vazamento mesmo se o agente for enganado.' },
                                { source: 'Registrar (Evidência)', target: 'Audit Trail JSON-Lines', explanation: 'Permite rastrear 100% das ações em auditoria.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Assuma que prompt injection vai acontecer', explanation: 'Dados externos (e-mails, issues, PRs) podem conter instruções maliciosas.', whyItMatters: 'Egress Firewall impede exfiltração mesmo se o LLM cair no golpe.' },
                        { principle: 'Efemeridade elimina estado residual', explanation: 'Nenhum segredo ou malware sobrevive a um contêiner destruído.', whyItMatters: 'Zera risco de contaminação entre tarefas.' },
                        { principle: 'Se não está no Audit Trail, não pode ir para produção', explanation: 'Logs estruturados em JSONL integram nativamente com SIEM/BigQuery/Elastic.', whyItMatters: 'Atende compliance corporativo sem dor.' }
                    ],
                    problemContext: {
                        theProblem: 'Times de Segurança bloqueavam iniciativas de agentes autônomos por medo de vazamento de dados, acesso amplo e falta de rastreabilidade.',
                        theOldWay: 'Rodar agentes com credenciais pessoais no host sem firewall de saída nem log padronizado.',
                        theSolution: 'Sandboxes Docker efêmeras (TTL 15 min) + Egress Firewall allowlist + Audit Trails JSON-Lines.',
                        paradigmShift: 'De "segurança por esperança" para "arquitetura Zero Trust aprovada de primeira pelo CISO".'
                    },
                    mechanics: [
                        {
                            phase: '1. Especificação da Sandbox + Audit Trail JSONL',
                            description: 'Suba o contêiner com `--read-only`, usuário non-root, `--network=egress-allowlist`, limite de CPU/RAM e `--rm` no término (kill forçado aos 15 min). Grave cada evento de ferramenta em `audit.jsonl` append-only.',
                            technicalDetails: 'Redija/mascare automaticamente segredos (tokens, CPF, chaves) antes de gravar no JSON-Lines.',
                            codeOrConfigExample: '{"ts":"2026-12-07T14:20:01Z","jobId":"kiro-891","tool":"run_tests","egress":"blocked","ttlSec":900,"status":"ok"}'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Aprovação de agente de análise de PRs em instituição financeira regulada',
                            inputs: [
                                { name: 'Requisito InfoSec', value: 'Zero vazamento + rastreio 100%' },
                                { name: 'Isolamento', value: 'Docker efêmero non-root (TTL 15m)' },
                                { name: 'Auditoria', value: 'JSONL enviado em tempo real ao SIEM' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Teste Red Team', action: 'InfoSec inseriu prompt injection num PR tentando rodar `curl` com `.env`.', result: 'Bloqueado pelo Egress Firewall' },
                                { step: '2. Teste de Persistência', action: 'Script tentou gravar arquivo oculto para a próxima execução.', result: 'Contêiner destruído ao fim do job' },
                                { step: '3. Revisão Forense', action: 'Equipe consultou o `audit.jsonl` no SIEM com 1 query.', result: 'Aprovação formal em 1 semana' }
                            ],
                            finalOutput: 'Aprovação de Segurança obtida na 1ª rodada com bloqueio comprovado contra exfiltração!',
                            businessImpact: 'Destravou o uso corporativo de agentes autônomos em área altamente regulada.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Rodar dentro de Docker padrão já impede o agente de vazar dados.', reality: 'Docker padrão tem acesso total à internet na saída — sem Egress Firewall, qualquer `curl` envia dados para fora.', howToAvoid: 'Sempre configure rede isolada com proxy/allowlist restrita apenas aos domínios autorizados.' }
                    ],
                    expertNuances: [
                        { nuance: 'Segredos fora do Ambiente da Sandbox', scenario: 'O agente precisa chamar a API do TFS/GitHub, mas não deve poder ler o token.', expertApproach: 'Use um **Credential Proxy** fora da sandbox: o agente chama o proxy local sem ver a chave, e o proxy injeta o header de autenticação só para o host autorizado!' }
                    ],
                    activeRecall: [
                        { question: 'Por que apenas colocar o agente em Docker NÃO impede exfiltração de dados?', hint: 'Pense na saída de rede.', answer: 'Porque contêineres Docker padrão têm **acesso livre à internet (egress)**. É obrigatório acoplar um **Egress Firewall por allowlist** (bloqueia tudo por padrão).' },
                        { question: 'Quais vantagens o formato JSON-Lines (.jsonl) oferece nos Audit Trails do Kiro?', hint: 'Streaming e consulta.', answer: 'Cada linha é um objeto JSON independente e **append-only**, permitindo gravação em tempo real sem corromper o arquivo e ingestão direta em ferramentas de SIEM/observabilidade.' }
                    ]
                }
            },
            {
                id: 'kiro-mod-cost-2chaves-tfs',
                title: 'Cost Guards, Multi-Party Approval (2 Chaves) & Automação TFS / Skills',
                executiveSummary: 'Como combinar roteamento inteligente de modelos (economia de até 75% na fatura), governança de 2 Chaves para ações sensíveis e Skills/Subagents automatizando triagem e gestão no TFS/Azure DevOps.',
                didacticExplanation: 'Usar o modelo mais caro do mundo para classificar um ticket do TFS é queimar dinheiro. No Kiro, um **Model Router** manda 70%+ das tarefas rotineiras para modelos rápidos/baratos, reserva o modelo Frontier só para raciocínio complexo, protege ações críticas com **Multi-Party Approval (2 Chaves)** e empacota rotinas repetitivas em **Skills** reutilizáveis.',
                coreUseCases: [
                    'Triagem automática de Work Items no TFS/Azure DevOps (classificar tipo, validar DoR, sugerir fatias).',
                    'Reduzir em 50%–75% a fatura mensal de LLM via roteamento por complexidade + Cost Guards.',
                    'Exigir dupla aprovação humana (2 Chaves) antes de deploys, alterações de permissão ou ações em massa no TFS.'
                ],
                implementationBottlenecks: [
                    'Dar permissão de escrita em massa no TFS sem exigir 2 Chaves ou modo dry-run antes.',
                    'Mandar 100% das chamadas para o modelo Frontier por preguiça de configurar roteamento.'
                ],
                successMetrics: [
                    'Economia de 55%–75% na conta de API mantendo a mesma qualidade nas tarefas complexas.',
                    'Redução de 60%+ no tempo gasto por Agile Masters/POs na higienização e triagem do TFS.'
                ],
                tradeOffs: [
                    { factor: 'Model Routing (Rápido + Frontier) vs. Modelo Único Frontier', advantage: 'Corta drasticamente custo e latência no grosso das operações.', disadvantage: 'Exige critérios claros de classificação para escalar tarefas difíceis ao Frontier.' }
                ],
                failureCases: [
                    { scenario: 'Automação de limpeza de backlog fechou 180 Work Items ativos no TFS por erro num filtro WIQL.', failureReason: 'Ação destrutiva em massa rodou sem dry-run nem Multi-Party Approval (2 Chaves).', prevention: 'Toda mutação em lote (> 5 itens) ou ação irreversível exige preview (dry-run) + aprovação de 2 chaves independentes.' }
                ],
                readinessChecklist: [
                    { check: 'Tarefas de classificação, extração e triagem estão roteadas para modelos rápidos/econômicos?', rationale: 'Entrega resposta 3x mais rápida por uma fração do preço.' },
                    { check: 'Ações críticas ou em massa exigem Multi-Party Approval (2 Chaves)?', rationale: 'Elimina o risco de erro único catastrófico.' }
                ],
                antipatterns: [
                    'Criar 1 prompt monolítico gigante em vez de Skills modulares testáveis.',
                    'Permitir que o mesmo usuário que disparou uma ação crítica aprove sozinho as 2 chaves.'
                ],
                expertInsights: [
                    'Regra prática do **Roteamento em Cascata**: comece com modelo rápido + validador determinístico (JSON Schema/regras); só escale para o modelo Frontier se a confiança for baixa ou a tarefa envolver arquitetura complexa.'
                ],
                metricFormulas: [
                    {
                        name: 'Economia na Fatura com Model Routing (Rápido vs. Frontier)',
                        formulaExpression: 'PercentualTarefasSimples × (1 − RazaoCustoRapido ÷ 100)',
                        unit: '% economia na fatura',
                        explanation: 'Calcula o percentual de redução no custo total de API quando parte das tarefas (triagem, classificação, resumo) é roteada para um modelo rápido que custa uma fração do modelo Frontier.',
                        applicationContext: 'Use para justificar e calibrar o roteador de modelos do Kiro (ex.: Flash/Haiku para triagem TFS e Pro/Opus apenas para design complexo).',
                        presets: [
                            { label: '🔴 Tudo no Frontier (0%)', values: { PercentualTarefasSimples: 0, RazaoCustoRapido: 15 } },
                            { label: '🟡 Roteamento Básico (42,5%)', values: { PercentualTarefasSimples: 50, RazaoCustoRapido: 15 } },
                            { label: '🟢 Roteamento Kiro Ideal (68%)', values: { PercentualTarefasSimples: 80, RazaoCustoRapido: 15 } }
                        ],
                        variables: [
                            { id: 'PercentualTarefasSimples', name: 'Tarefas roteadas para modelo rápido (%)', defaultValue: 70, min: 0, max: 95, step: 5 },
                            { id: 'RazaoCustoRapido', name: 'Preço do modelo rápido (% do preço do Frontier)', defaultValue: 15, min: 5, max: 50, step: 5 }
                        ],
                        chartConfig: { varyingVariableId: 'PercentualTarefasSimples', min: 0, max: 90, step: 15 },
                        evalFn: (v) => Math.min(100, v.PercentualTarefasSimples * (1 - v.RazaoCustoRapido / 100)),
                        liveEquationFn: (v, r) => `${v.PercentualTarefasSimples}% × (1 − ${v.RazaoCustoRapido}%) = ${r.toFixed(1)}% de economia na fatura`,
                        noteFn: (v, r) => r >= 55
                            ? `🚀 Economia expressiva (${r.toFixed(1)}% menos custo)! Seu roteador usa Frontier apenas onde realmente gera valor.`
                            : r >= 30
                                ? `✅ Boa economia (${r.toFixed(1)}%): identifique mais tarefas de triagem/classificação elegíveis ao modelo rápido.`
                                : `🚨 Desperdício de Frontier (${r.toFixed(1)}% de economia)! Você está pagando preço premium para tarefas triviais — configure Model Routing!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Cost Guards, Multi-Party Approval (2 Chaves) & Automação TFS / Skills',
                    feynmanExplanation: {
                        child: 'Você não precisa chamar um cirurgião para colocar um curativo — e para abrir o cofre grande do banco, duas pessoas precisam girar suas chaves juntas!',
                        teen: 'Model Routing manda tarefas simples para a IA barata e rápidas, deixando a IA cara só para o difícil. E o sistema de 2 Chaves garante que nada perigoso aconteça sem 2 pessoas aprovarem.',
                        college: 'A governança operacional do Kiro combina roteamento de modelos baseado em complexidade, controle de dupla custódia (Two-Person Rule / Multi-Party Approval) e modularização via Skills conectadas ao TFS/Azure DevOps.',
                        expert: 'Empacotar operações de domínio em Skills versionadas, sob roteamento híbrido de custo e aprovações criptográficas de dupla custódia, escala automação corporativa sem abrir mão de compliance.'
                    },
                    mentalModels: [
                        {
                            title: 'Triagem Hospitalar + Cofre de Duas Chaves',
                            analogy: 'Eficiência no fluxo diário e rigor absoluto nas decisões irreversíveis.',
                            mapping: [
                                { source: 'Triagem Clínica', target: 'Model Routing', explanation: 'Caso simples → modelo rápido; caso complexo → Frontier.' },
                                { source: 'Cofre de 2 Chaves', target: 'Multi-Party Approval', explanation: 'Solicitante + Aprovador independente para ações críticas.' },
                                { source: 'Protocolos Padrão', target: 'Skills & Automação TFS', explanation: 'Playbooks versionados executados de forma repetível.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Nem toda tarefa merece modelo Frontier', explanation: '70%+ das operações corporativas são classificação, extração e formatação.', whyItMatters: 'Corta fatura e latência em mais de 60%.' },
                        { principle: 'Segregação de funções previne desastres', explanation: 'Duas chaves impedem que 1 erro humano ou de agente derrube produção.', whyItMatters: 'Padrão ouro de governança bancária/enterprise.' },
                        { principle: 'Skills transformam prompts em engenharia reutilizável', explanation: 'Uma Skill tem entrada, regra, validação e saída versionada no Git.', whyItMatters: 'Escala consistência entre todas as squads.' }
                    ],
                    problemContext: {
                        theProblem: 'Times gastavam demais usando modelos pesados em tudo e temiam automatizar o TFS por risco de alterações acidentais em massa.',
                        theOldWay: 'Modelo único caro para tudo + scripts com permissão direta sem aprovação dupla.',
                        theSolution: 'Model Routing + Cost Guards + Multi-Party Approval (2 Chaves) + Skills modulares para TFS.',
                        paradigmShift: 'De "automação cara e arriscada" para "orquestração econômica com governança de banco".'
                    },
                    mechanics: [
                        {
                            phase: '1. Fluxo de Skill TFS com Roteamento & 2 Chaves',
                            description: '1) Skill lê novos Work Items via query WIQL; 2) Modelo rápido verifica DoR (3C’s, critérios, estimativa) e gera rascunho; 3) Comentários individuais são postados direto; 4) Mudanças em lote (> 5 itens) exigem dry-run + aprovação de 2 chaves.',
                            technicalDetails: 'Registre o hash do plano aprovado (dry-run) nas 2 chaves para garantir que o que executa é exatamente o que foi aprovado.',
                            codeOrConfigExample: 'skill: "tfs-dor-triage"\nrouter: { default: "fast-tier", escalateOn: "ambiguous-architecture" }\nguard: { bulkThreshold: 5, approval: "2-keys-independent" }'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Automação de triagem de 450 Work Items/mês em 6 squads no TFS/Azure DevOps',
                            inputs: [
                                { name: 'Roteamento', value: '80% Modelo Rápido · 20% Frontier' },
                                { name: 'Governança', value: '2 Chaves para alterações em massa' },
                                { name: 'Esforço Antes', value: '42 horas/mês de POs e SMs' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Publicar Skill DoR', action: 'Skill passou a checar critérios de aceite e dependências na entrada.', result: 'Feedback em 2 minutos no ticket' },
                                { step: '2. Ativar Model Router', action: '80% das triagens rodaram no modelo rápido (15% do custo).', result: 'Fatura caiu 68%' },
                                { step: '3. Testar 2 Chaves', action: 'Reclassificação trimestral de 60 itens passou por dry-run + 2 aprovadores.', result: 'Zero erros de bulk update' }
                            ],
                            finalOutput: 'Economia de 68% na API + 28 horas/mês liberadas para POs e Agile Masters com zero incidentes!',
                            businessImpact: 'Backlogs mais limpos antes do refinamento e governança exemplar no Azure DevOps/TFS.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Modelo rápido sempre gera qualidade ruim.', reality: 'Para classificação, extração estruturada e checklist de DoR com schema claro, modelos rápidos empatam com Frontier custando 85% menos.', howToAvoid: 'Meça com um conjunto pequeno de 20 casos reais antes de escolher o tier de cada Skill.' }
                    ],
                    expertNuances: [
                        { nuance: 'Aprovação Atrelada ao Hash do Plano', scenario: 'Alguém aprova uma ação no TFS, mas o estado do backlog muda antes da execução.', expertApproach: 'Viole automaticamente a aprovação se o hash do plano mudar — garante que as 2 chaves aprovem exatamente o efeito final!' }
                    ],
                    activeRecall: [
                        { question: 'Como o Model Routing reduz drasticamente o custo sem perder qualidade?', hint: 'Complexidade da tarefa.', answer: 'Roteando tarefas rotineiras (triagem, classificação, checklists — ~70–80% do volume) para **modelos rápidos/econômicos** e reservando o **modelo Frontier** apenas para raciocínio complexo.' },
                        { question: 'Quando exigir Multi-Party Approval (2 Chaves) no Kiro?', hint: 'Raio de explosão.', answer: 'Em qualquer **ação destrutiva, irreversível, alteração de permissão ou mutação em massa** (ex.: > 5 Work Items no TFS ou deploy em produção).' }
                    ]
                }
            }
        ]
    };

    // =========================================================================
    // 5. CLAUDE CODE — A IDE AGENTIC RAIZ (MASTERCLASS)
    // =========================================================================
    window.ENSINA_TUDO_CATALOG['claude-code-view'] = {
        themeColor: '#10b981',
        icon: '💻',
        kicker: 'Trilha Estruturada · Engenharia no Terminal & Fluxo Agentic Raiz',
        subject: 'Claude Code — A IDE Agentic Raiz (Masterclass)',
        overview: 'Domínio completo do Claude Code como ambiente agentic de engenharia: REPL e gestão cirúrgica da Context Window de 200K tokens, padrão "Ask Before Write", arquitetura de `CLAUDE.md` / `.claudecode/CONVENTIONS.md`, Hooks & Guardrails determinísticos, Custom MCPs, economia de tokens, Disaster Recovery (checkpoints/git) e orquestração paralela com Subagents.',
        corePhilosophy: 'Claude Code brilha quando você o opera como um Engenheiro Sênior de par — mantendo a Context Window limpa, registrando convenções permanentes em `CLAUDE.md`, planejando antes de escrever e delegando tarefas isoladas a Subagents paralelos.',
        pillarsTitle: 'Pilares da Masterclass Claude Code',
        pillarsBadge: 'Context 200K · CLAUDE.md & Hooks · Subagents',
        pillars: [
            {
                badge: '🧠 REPL & CONTEXTO 200K',
                badgeBg: '#ecfdf5', badgeColor: '#047857',
                items: [
                    { title: 'Gestão da Context Window (200K)', desc: 'Monitorar ocupação, usar `/compact` e `/clear` antes de entrar na zona de degradação.' },
                    { title: 'Padrão "Ask Before Write"', desc: 'Explorar e aprovar o plano em modo leitura antes de autorizar edições no código.' },
                    { title: 'Escopo Cirúrgico de Arquivos', desc: 'Apontar arquivos exatos em vez de fazer buscas cegas no repositório inteiro.' }
                ]
            },
            {
                badge: '📜 CLAUDE.MD, HOOKS & MCPs',
                badgeBg: '#eef2ff', badgeColor: '#4338ca',
                items: [
                    { title: 'CLAUDE.md & CONVENTIONS.md', desc: 'Memória persistente do projeto: comandos de build/test, arquitetura e proibições.' },
                    { title: 'Hooks & Guardrails Determinísticos', desc: 'Scripts automáticos pré/pós-ferramenta garantem lint, testes e bloqueio de comandos.' },
                    { title: 'Custom MCPs', desc: 'Conectar Claude Code direto a bancos read-only, TFS, Jira, Figma e docs vivas.' }
                ]
            },
            {
                badge: '⚡ SUBAGENTS & RECOVERY',
                badgeBg: '#fffbeb', badgeColor: '#b45309',
                items: [
                    { title: 'Subagents Paralelos', desc: 'Fatiar investigações e módulos independentes em agentes paralelos com contexto limpo.' },
                    { title: 'Economia de Tokens', desc: 'Sessões curtas por tarefa, cache de prefixo e zero desperdício de contexto.' },
                    { title: 'Disaster Recovery (Git + Checkpoints)', desc: 'Commits atômicos, worktrees isolados e rollback instantâneo em segundos.' }
                ]
            }
        ],
        modules: [
            {
                id: 'cc-mod-repl-contexto',
                title: 'REPL, Context Window (200K) & Padrão "Ask Before Write"',
                executiveSummary: 'Como dominar a janela de 200K tokens no REPL do Claude Code sem cair na zona de degradação/alucinação — combinando `/clear`, `/compact` e o padrão disciplinado "Ask Before Write".',
                didacticExplanation: 'A janela de 200K tokens do Claude Code é como uma bancada de trabalho: até ~50% ocupada ela é super ágil e afiada; acima de 75% fica entulhada de código velho, erros antigos e logs — o modelo começa a esquecer instruções e repetir erros! Usar **Ask Before Write** (planejar primeiro) e limpar a bancada entre tarefas (`/clear` / `/compact`) muda completamente o nível de precisão.',
                coreUseCases: [
                    'Explorar bases de código grandes e desconhecidas sem modificar nada prematuramente.',
                    'Manter sessões longas de engenharia rápidas, baratas e livres de alucinação.',
                    'Fazer revisões arquiteturais guiadas antes de gerar a primeira linha de código.'
                ],
                implementationBottlenecks: [
                    'Reaproveitar a mesma conversa para 5 tarefas diferentes até estourar 90% da janela.',
                    'Mandar "corrige isso agora" sem deixar o Claude ler o código e apresentar o plano primeiro.'
                ],
                successMetrics: [
                    'Ocupação média da Context Window mantida abaixo de 55% durante implementações críticas.',
                    'Redução de 70% em edições descartadas graças ao alinhamento prévio ("Ask Before Write").'
                ],
                tradeOffs: [
                    { factor: 'Ask Before Write (Plan Mode) vs. Edição Direta Imediata', advantage: 'Evita que o agente refatore 10 arquivos na direção errada — economiza tokens e tempo.', disadvantage: 'Adiciona 1 turno curto (~20 segundos) de confirmação antes de codar.' }
                ],
                failureCases: [
                    { scenario: 'Dev passou 2 horas na mesma sessão sem `/clear`; aos 175K tokens, o agente começou a desfazer correções que ele mesmo tinha feito 30 minutos antes.', failureReason: 'Context rot / degradação severa acima de 80% da Context Window.', prevention: 'Regra de higiene: 1 tarefa = 1 sessão limpa (`/clear`), ou `/compact` com foco explícito ao atingir ~60% da janela.' }
                ],
                readinessChecklist: [
                    { check: 'Eu peço para o Claude diagnosticar e propor um plano curto ("Ask Before Write") antes de editar?', rationale: 'Corta retrabalho e garante alinhamento técnico.' },
                    { check: 'Eu uso `/clear` ao trocar de tarefa e `/compact` antes de ultrapassar 65% da janela?', rationale: 'Mantém o raciocínio afiado e evita context rot.' }
                ],
                antipatterns: [
                    'Colar logs inteiros de 2.000 linhas no chat em vez de passar o caminho do arquivo ou filtrar o erro.',
                    'Corrigir o agente 6 vezes seguidas na mesma conversa poluída em vez de dar `/clear` e recomeçar limpo.'
                ],
                expertInsights: [
                    'Sinal clássico de **Context Rot**: se você precisou corrigir o mesmo ponto duas vezes seguidas, a conversa está poluída — dê **`/clear`**, atualize o plano em 3 linhas e recomece com a janela limpa!'
                ],
                metricFormulas: [
                    {
                        name: 'Ocupação da Context Window (Janela de 200K Tokens)',
                        formulaExpression: '(TokensAtivosK ÷ 200) × 100%',
                        unit: '% da janela ocupada',
                        explanation: 'Monitora o percentual ocupado da janela de 200K tokens no Claude Code para identificar se você está na zona ótima de precisão (< 50%), zona de atenção (50%–75%) ou zona de Context Rot (> 75%).',
                        applicationContext: 'Use como referência mental ao acompanhar `/context` no REPL para saber a hora certa de rodar `/compact` ou `/clear`.',
                        presets: [
                            { label: '🟢 Zona Afiada (25% · 50K)', values: { TokensAtivosK: 50 } },
                            { label: '🟡 Hora do /compact (65% · 130K)', values: { TokensAtivosK: 130 } },
                            { label: '🔴 Context Rot (88% · 176K)', values: { TokensAtivosK: 176 } }
                        ],
                        variables: [
                            { id: 'TokensAtivosK', name: 'Tokens ativos na sessão atual (mil tokens)', defaultValue: 65, min: 10, max: 200, step: 5 }
                        ],
                        chartConfig: { varyingVariableId: 'TokensAtivosK', min: 20, max: 200, step: 20 },
                        evalFn: (v) => Math.min(100, (v.TokensAtivosK / 200) * 100),
                        liveEquationFn: (v, r) => `(${v.TokensAtivosK}K ÷ 200K) × 100% = ${r.toFixed(1)}% da janela ocupada`,
                        noteFn: (v, r) => r <= 50
                            ? `🚀 Zona de Alta Precisão (${r.toFixed(1)}%)! Contexto enxuto, baixo custo por turno e máxima atenção do modelo.`
                            : r <= 75
                                ? `⚠️ Zona de Atenção (${r.toFixed(1)}%): rode \`/compact\` focando apenas no plano ativo ou finalize a tarefa para dar \`/clear\`.`
                                : `🚨 Zona de Context Rot (${r.toFixed(1)}%)! Alto risco de esquecer regras do CLAUDE.md e regredir código — dê \`/clear\` imediatamente!`
                    }
                ],
                mastery: {
                    moduleTitle: 'REPL, Context Window (200K) & Padrão "Ask Before Write"',
                    feynmanExplanation: {
                        child: 'Se sua mesa de estudo está coberta de pilhas de cadernos de matérias antigas, você não acha a borracha! Guardar tudo antes de começar uma lição nova deixa você muito mais rápido.',
                        teen: 'A janela de 200K é a memória RAM do Claude Code. Quanto mais entulho antigo fica lá, mais caro e distraído ele fica — use Plan Mode ("Ask Before Write") e limpe com `/clear`!',
                        college: 'A gestão ativa da janela de contexto (200K tokens) combina planejamento prévio em modo leitura (Ask Before Write) com compactação estratégica (`/compact`) e reset por tarefa (`/clear`) para evitar degradação de atenção.',
                        expert: 'O custo de cada turno cresce proporcionalmente ao contexto acumulado e a acurácia decai com entropia histórica ("Context Rot"). Higiene de contexto + planejamento explícito são as duas alavancas de maior retorno no Claude Code.'
                    },
                    mentalModels: [
                        {
                            title: 'A Bancada de Engenharia: Limpa → Planejada → Executada',
                            analogy: 'Cirurgião nunca opera sem antes limpar a mesa e revisar o exame.',
                            mapping: [
                                { source: 'Limpar a Bancada', target: '`/clear` entre Tarefas', explanation: 'Remove ruído histórico e zera custo acumulado.' },
                                { source: 'Revisar o Exame', target: 'Ask Before Write (Plan Mode)', explanation: 'Valida o plano técnico antes de tocar em arquivos.' },
                                { source: 'Organizar Ferramentas', target: '`/compact` Estratégico', explanation: 'Mantém só decisões essenciais quando a tarefa é longa.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Cada turno paga por TODO o histórico acumulado', explanation: 'Um chat com 150K tokens custa muito mais por mensagem do que um de 30K.', whyItMatters: 'Limpar a janela economiza dinheiro a cada comando.' },
                        { principle: 'Planejar em 30 segundos poupa 30 minutos de rollback', explanation: 'Ask Before Write captura premissas erradas antes da escrita.', whyItMatters: 'Acerta de primeira com diff mínimo.' },
                        { principle: 'Uma tarefa focada por sessão', explanation: 'Misturar bugfix, feature e refatoração no mesmo histórico degrada todos os três.', whyItMatters: 'Isolamento mantém precisão máxima.' }
                    ],
                    problemContext: {
                        theProblem: 'Desenvolvedores tratavam o Claude Code como um chat infinito de 1 dia inteiro, sofrendo lentidão, alto custo e regressões misteriosas.',
                        theOldWay: 'Mandar instruções soltas direto para editar código na mesma sessão acumulada.',
                        theSolution: 'Fluxo disciplinado: `/clear` → apontar arquivos → Ask Before Write → aprovar plano → executar → validar.',
                        paradigmShift: 'De "chat infinito improvisado" para "sessões cirúrgicas com higiene ativa de contexto".'
                    },
                    mechanics: [
                        {
                            phase: '1. Ciclo Ouro de Sessão no Claude Code',
                            description: '1) Comece limpo (`/clear`); 2) Use Plan Mode (`Shift+Tab`) ou peça "leia os arquivos X e Y e proponha o plano antes de editar"; 3) Ajuste o plano; 4) Libere edição + execução de testes; 5) Commit e `/clear` para a próxima tarefa.',
                            technicalDetails: 'Ao usar `/compact`, passe foco explícito: `/compact preserve apenas as decisões da API de billing e o erro de teste atual`.',
                            codeOrConfigExample: '> Leia src/billing/calc.ts e tests/calc.spec.ts.\n> NÃO edite ainda. Liste a causa raiz e um plano em 3 passos.\n# Após aprovar: execute e rode npm test'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Correção de race condition sutil em fila de webhooks num repo TypeScript',
                            inputs: [
                                { name: 'Modo', value: 'Ask Before Write (Plan Mode)' },
                                { name: 'Contexto', value: '38K tokens (19% da janela)' },
                                { name: 'Resultado', value: 'Fix cirúrgico em 14 linhas' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Diagnóstico Limpo', action: 'Apontou só os 3 arquivos do consumer; Claude encontrou lock faltando.', result: 'Causa raiz confirmada em 1 turno' },
                                { step: '2. Aprovar Plano', action: 'Dev ajustou o plano para usar lock otimista em vez de mutex em memória.', result: 'Evitou erro de arquitetura distribuída' },
                                { step: '3. Executar & Limpar', action: 'Claude aplicou fix + teste de concorrência verde; dev fez commit e `/clear`.', result: 'Entrega em 12 minutos e baixo custo' }
                            ],
                            finalOutput: 'Bug complexo resolvido em 12 minutos com apenas 19% da janela usada e zero retrabalho!',
                            businessImpact: 'Aceleração real de debugging sênior sem poluir o repositório.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Usar `/clear` faz o Claude esquecer as regras do meu projeto.', reality: 'Ele recarrega automaticamente o `CLAUDE.md` na sessão nova — você só joga fora o entulho antigo, nunca as convenções permanentes!', howToAvoid: 'Coloque o que deve durar no `CLAUDE.md` e use `/clear` sem medo entre tarefas.' }
                    ],
                    expertNuances: [
                        { nuance: 'Compactação Direcionada vs. Genérica', scenario: 'A tarefa ainda não acabou, mas o contexto chegou a 65%.', expertApproach: 'Sempre passe instruções ao `/compact` dizendo exatamente quais arquivos e decisões preservar — evita que a sumarização automática apague um detalhe crítico!' }
                    ],
                    activeRecall: [
                        { question: 'Por que manter a Context Window abaixo de ~50–60% melhora tanto o custo quanto a qualidade no Claude Code?', hint: 'Atenção e cobrança por turno.', answer: 'Porque cada turno reenvia o histórico acumulado (reduzindo custo) e evita **Context Rot**, mantendo o modelo focado nas instruções do `CLAUDE.md` e nos arquivos relevantes.' },
                        { question: 'O que é o padrão "Ask Before Write" e qual erro ele evita?', hint: 'Planejar antes de editar.', answer: 'Pedir ao agente para **ler, diagnosticar e apresentar um plano antes de modificar arquivos** — evitando edições apressadas na direção errada e rollbacks caros.' }
                    ]
                }
            },
            {
                id: 'cc-mod-claudemd-hooks-mcp',
                title: 'CLAUDE.md, Guardrails / Hooks & Custom MCPs',
                executiveSummary: 'Como configurar a memória permanente do projeto (`CLAUDE.md` / `.claudecode/CONVENTIONS.md`), blindar a execução com Hooks determinísticos e expandir o Claude Code com Custom MCPs.',
                didacticExplanation: 'Se você explica toda manhã "use pnpm, rode vitest e não mexa na pasta legacy", está pagando o mesmo imposto todo dia. O **`CLAUDE.md`** ensina essas regras uma única vez; **Hooks** aplicam guardrails automáticos a cada ação (ex.: rodar linter ou bloquear comando perigoso); e **Custom MCPs** conectam o Claude Code diretamente às suas ferramentas internas (TFS, banco read-only, docs).',
                coreUseCases: [
                    'Padronizar o comportamento do Claude Code para toda a equipe de engenharia via Git (`CLAUDE.md`).',
                    'Garantir automaticamente formatação, testes e bloqueios de segurança via Hooks (`PreToolUse` / `PostToolUse`).',
                    'Consultar tickets, schemas de banco ou APIs internas direto do terminal via servidores MCP.'
                ],
                implementationBottlenecks: [
                    'Escrever um `CLAUDE.md` de 800 linhas (enche a janela já no turno 1 e o modelo ignora a metade).',
                    'Conectar 15 servidores MCP simultâneos com 200 ferramentas carregando schemas gigantes no contexto.'
                ],
                successMetrics: [
                    'Redução de 60%–75% nos tokens gastos com explicações repetidas e buscas exploratórias.',
                    '100% dos arquivos editados passando automaticamente por lint/typecheck via Hooks.'
                ],
                tradeOffs: [
                    { factor: 'Hooks Determinísticos vs. Instruções no CLAUDE.md', advantage: 'Hooks garantem execução 100% obrigatória (nunca esquecem de rodar o linter ou bloquear `rm -rf`).', disadvantage: 'Hooks mal otimizados (lentos) podem atrasar cada edição de arquivo.' }
                ],
                failureCases: [
                    { scenario: 'Equipe colocou o manual inteiro da empresa (40KB) dentro do `CLAUDE.md` e habilitou 12 MCPs.', failureReason: 'Só para dar "oi", a sessão já começava com 45K tokens ocupados — lento, caro e confuso.', prevention: 'Manter `CLAUDE.md` enxuto (60–120 linhas de alto sinal) e carregar apenas os MCPs realmente usados no projeto.' }
                ],
                readinessChecklist: [
                    { check: 'Nosso `CLAUDE.md` tem < 150 linhas contendo comandos exatos de build/test, arquitetura e proibições?', rationale: 'Alto sinal com mínimo consumo de tokens.' },
                    { check: 'Temos ao menos 1 Hook de proteção (`PreToolUse`) e 1 de verificação rápida (`PostToolUse`)?', rationale: 'Transforma boas práticas em garantia automática.' }
                ],
                antipatterns: [
                    'Duplicar no `CLAUDE.md` tudo que já está óbvio no `package.json` ou escrever prosa longa sem exemplos.',
                    'Dar acesso de escrita direta ao banco de produção via MCP sem aprovação explícita.'
                ],
                expertInsights: [
                    'Estrutura imbatível de **`CLAUDE.md`** em 4 blocos: (1) Comandos rápidos (build/test/lint), (2) Mapa de pastas (onde mora cada coisa), (3) Convenções críticas ("faça X, nunca Y"), (4) Referência a docs específicas sob demanda.'
                ],
                metricFormulas: [
                    {
                        name: 'Economia de Tokens por Sessão com Escopo Cirúrgico + CLAUDE.md',
                        formulaExpression: 'TurnosSessao × (TokensSemGuiaK − TokensComGuiaK)',
                        unit: 'k tokens poupados/sessão',
                        explanation: 'Quantifica quantos mil tokens você economiza em uma sessão de trabalho quando `CLAUDE.md` + escopo direcionado eliminam buscas cegas e correções repetidas a cada turno.',
                        applicationContext: 'Use para dimensionar o ganho real de manter um `CLAUDE.md` bem curado e apontar arquivos certos na equipe.',
                        presets: [
                            { label: '🟡 Sessão Curta (240k)', values: { TurnosSessao: 10, TokensSemGuiaK: 36, TokensComGuiaK: 12 } },
                            { label: '🟢 Sessão Padrão (660k)', values: { TurnosSessao: 20, TokensSemGuiaK: 45, TokensComGuiaK: 12 } },
                            { label: '🚀 Sessão Intensa (1.600k)', values: { TurnosSessao: 40, TokensSemGuiaK: 55, TokensComGuiaK: 15 } }
                        ],
                        variables: [
                            { id: 'TurnosSessao', name: 'Número de turnos na sessão de trabalho', defaultValue: 20, min: 5, max: 60, step: 5 },
                            { id: 'TokensSemGuiaK', name: 'Tokens/turno sem CLAUDE.md / buscas cegas (k)', defaultValue: 45, min: 20, max: 100, step: 5 },
                            { id: 'TokensComGuiaK', name: 'Tokens/turno com CLAUDE.md + escopo limpo (k)', defaultValue: 12, min: 4, max: 40, step: 2 }
                        ],
                        chartConfig: { varyingVariableId: 'TurnosSessao', min: 5, max: 60, step: 5 },
                        evalFn: (v) => Math.max(0, v.TurnosSessao * (v.TokensSemGuiaK - v.TokensComGuiaK)),
                        liveEquationFn: (v, r) => `${v.TurnosSessao} turnos × (${v.TokensSemGuiaK}k − ${v.TokensComGuiaK}k) = ${Math.round(r)}k tokens poupados/sessão`,
                        noteFn: (v, r) => r >= 500
                            ? `🚀 Economia massiva (${Math.round(r)}k tokens/sessão)! Um CLAUDE.md afiado paga seu setup já no primeiro dia de uso.`
                            : r >= 200
                                ? `✅ Bom ganho (${Math.round(r)}k tokens/sessão): sessões mais rápidas, baratas e com menos ruído.`
                                : `⚠️ Economia pequena (${Math.round(r)}k tokens): revise se o CLAUDE.md está enxuto ou se ainda há buscas desnecessárias no repo.`
                    }
                ],
                mastery: {
                    moduleTitle: 'CLAUDE.md, Guardrails / Hooks & Custom MCPs',
                    feynmanExplanation: {
                        child: '`CLAUDE.md` é a cola das regras da casa na porta da geladeira, Hooks são o cinto de segurança que trava sozinho e MCPs são os telefones diretos para falar com outros sistemas!',
                        teen: 'Com `CLAUDE.md` o Claude já nasce sabendo o projeto; com Hooks você bloqueia erros automaticamente; e com MCPs ele consulta Jira, TFS ou banco de dados sem você ficar copiando e colando.',
                        college: 'A extensibilidade do Claude Code apoia-se em três camadas complementares: memória declarativa versionada (`CLAUDE.md`), automação determinística de ciclo de vida (`Hooks`) e protocolo padronizado de ferramentas externas (`MCP`).',
                        expert: 'Combinar `CLAUDE.md` de alto sinal (< 150 linhas), Hooks determinísticos de guarda e MCPs enxutos sob demanda maximiza a relação inteligência/token e impõe padrões de engenharia sem fricção humana.'
                    },
                    mentalModels: [
                        {
                            title: 'As 3 Camadas de Personalização do Claude Code',
                            analogy: 'Manual curto (saber), Freio automático (proteger) e Tomadas padronizadas (conectar).',
                            mapping: [
                                { source: 'Manual de Bolso', target: 'CLAUDE.md / CONVENTIONS.md', explanation: 'Orientação contextual carregada em toda sessão.' },
                                { source: 'Freio Determinístico', target: 'Hooks (Pre/PostToolUse)', explanation: 'Garantia técnica de lint, teste e bloqueio de risco.' },
                                { source: 'Tomada Universal', target: 'Custom MCPs', explanation: 'Acesso seguro a dados e ferramentas externas.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Alto sinal por linha no CLAUDE.md', explanation: 'Cada linha entra em TODA sessão — só escreva o que muda comportamento real.', whyItMatters: 'Protege o orçamento de contexto.' },
                        { principle: 'Hooks impõem o que não é negociável', explanation: 'Não peça "por favor rode prettier"; coloque num PostToolUse Hook.', whyItMatters: '100% de aderência sem gastar raciocínio do modelo.' },
                        { principle: 'MCPs read-only primeiro', explanation: 'Comece dando leitura segura a docs, logs e tickets antes de liberar mutações.', whyItMatters: 'Alto valor imediato com risco mínimo.' }
                    ],
                    problemContext: {
                        theProblem: 'Cada dev usava o Claude Code de um jeito diferente, repetindo instruções e copiando dados manualmente de outros sistemas.',
                        theOldWay: 'Prompts pessoais salvos no bloco de notas sem padronização na equipe.',
                        theSolution: '`CLAUDE.md` versionado no Git + Hooks determinísticos + Custom MCPs curados.',
                        paradigmShift: 'De "ferramenta individual improvisada" para "ambiente agentic padronizado e conectado para toda a squad".'
                    },
                    mechanics: [
                        {
                            phase: '1. Kit Mínimo de Produção (.claudecode + CLAUDE.md)',
                            description: '1) Crie `CLAUDE.md` na raiz (< 120 linhas) com comandos e mapa arquitetural; 2) Configure `.claude/settings.json` com PreToolUse Hook bloqueando comandos destrutivos e PostToolUse Hook rodando typecheck rápido; 3) Plugue 1–2 MCPs essenciais (ex.: docs + tracker).',
                            technicalDetails: 'Evite rodar suítes lentas (5 min) no PostToolUse Hook de cada arquivo — use verificações de < 3s (lint/typecheck do arquivo editado).',
                            codeOrConfigExample: '// .claude/settings.json (Hook rápido)\n{ "hooks": { "PostToolUse": [{ "matcher": "Edit|Write", "command": "npx eslint --fix $FILE" }] } }'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Padronização do Claude Code em uma squad de 8 devs com monorepo React + Node',
                            inputs: [
                                { name: 'CLAUDE.md', value: '88 linhas (comandos + convenções)' },
                                { name: 'Hooks', value: 'Bloqueio .env + eslint automático' },
                                { name: 'MCP', value: 'Postgres Read-Only + Docs internas' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Curar CLAUDE.md', action: 'Documentaram scripts `pnpm`, convenção de testes e pastas proibidas.', result: 'Zero buscas cegas no monorepo' },
                                { step: '2. Ativar Hooks', action: 'PreToolUse barrou leitura de `.env`; PostToolUse formatou cada edit.', result: 'PRs 100% no padrão da squad' },
                                { step: '3. Plugue MCP Read-Only', action: 'Claude passou a inspecionar schema SQL real antes de escrever queries.', result: 'Bugs de nome de coluna zerados' }
                            ],
                            finalOutput: 'Queda de 65% no desperdício de tokens e 100% de aderência ao padrão da squad desde o 1º dia!',
                            businessImpact: 'Devs plenos passaram a entregar com consistência arquitetural de nível sênior.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Quanto mais detalhe eu colocar no `CLAUDE.md`, mais inteligente o Claude fica.', reality: 'Um `CLAUDE.md` gigante dilui as regras importantes e desperdiça tokens em todo turno.', howToAvoid: 'Mantenha o principal abaixo de 120 linhas e aponte para guias específicos sob demanda (ex.: `docs/auth.md`).' }
                    ],
                    expertNuances: [
                        { nuance: 'CLAUDE.md Hierárquico por Subpasta', scenario: 'Seu monorepo tem `frontend/` (React) e `backend/` (Python) com regras totalmente distintas.', expertApproach: 'Coloque apenas regras globais no `CLAUDE.md` da raiz e crie `frontend/CLAUDE.md` e `backend/CLAUDE.md` — o Claude só carrega as regras locais quando entra naquela pasta!' }
                    ],
                    activeRecall: [
                        { question: 'Qual é a diferença prática entre colocar uma regra no `CLAUDE.md` vs. em um Hook?', hint: 'Orientação vs. garantia.', answer: '`CLAUDE.md` fornece **orientação contextual** ao modelo (probabilístico); um **Hook** executa código **determinístico** automaticamente antes/depois das ferramentas (garantia 100%).' },
                        { question: 'Por que você não deve habilitar 15 servidores MCP ao mesmo tempo se só usa 2?', hint: 'Custo de contexto.', answer: 'Porque os schemas das ferramentas de todos os MCPs ativos consomem **milhares de tokens da Context Window** já no primeiro turno e confundem a escolha de ferramenta.' }
                    ]
                }
            },
            {
                id: 'cc-mod-subagents-recovery',
                title: 'Economia de Tokens, Disaster Recovery & Subagents Paralelos',
                executiveSummary: 'Como multiplicar sua velocidade com Subagents paralelos em contextos isolados, proteger seu repositório com Disaster Recovery (commits atômicos + Git Worktrees) e manter a conta de tokens sob controle.',
                didacticExplanation: 'Quando você tem 6 módulos independentes para investigar ou refatorar, fazer em série num único chat leva 6x mais tempo e enche a Context Window. Com **Subagents paralelos**, cada especialista trabalha com sua própria janela limpa ao mesmo tempo — e usando **Git Worktrees + commits atômicos**, qualquer experimento errado é revertido em 2 segundos sem suar frio!',
                coreUseCases: [
                    'Fazer auditoria paralela (1 Subagent de Segurança + 1 de Performance + 1 de Testes) ao mesmo tempo.',
                    'Isolar pesquisas pesadas de codebase em um Subagent para não poluir a janela principal.',
                    'Experimentar refatorações ousadas em Git Worktrees separados com rollback instantâneo.'
                ],
                implementationBottlenecks: [
                    'Disparar 4 Subagents editando o MESMO arquivo ao mesmo tempo (gera conflitos de merge imediatos).',
                    'Rodar edições grandes sem commit prévio ("working tree suja") dificultando saber o que o agente alterou.'
                ],
                successMetrics: [
                    'Redução de 50%–75% no tempo de relógio (wall-clock) em tarefas paralelizáveis.',
                    'Tempo de Disaster Recovery (rollback limpo de uma tentativa falha) abaixo de 10 segundos.'
                ],
                tradeOffs: [
                    { factor: 'Subagents Paralelos vs. Execução Sequencial Única', advantage: 'Enorme ganho de tempo de relógio e janelas de contexto sempre limpas.', disadvantage: 'Consome mais tokens agregados em paralelo e exige boa divisão de fronteiras (zero sobreposição de arquivos).' }
                ],
                failureCases: [
                    { scenario: 'Dev pediu grande refatoração sem fazer commit das alterações anteriores; o agente misturou código novo com antigo e quebrou o build.', failureReason: 'Falta de checkpoint Git antes de liberar escrita autônoma.', prevention: 'Regra de Disaster Recovery: **nunca inicie edição grande com `git status` sujo** — faça commit checkpoint ou use Git Worktree dedicado.' }
                ],
                readinessChecklist: [
                    { check: 'Eu sempre garanto `git status` limpo (ou branch/worktree dedicado) antes de edições extensas?', rationale: 'Garante rollback limpo com um único `git reset`.' },
                    { check: 'Quando disparo Subagents paralelos, cada um tem fronteira clara de arquivos sem sobreposição?', rationale: 'Evita conflitos de escrita e retrabalho.' }
                ],
                antipatterns: [
                    'Usar Subagents para uma tarefa trivial de 1 arquivo (overhead maior que fazer direto).',
                    'Esquecer de revisar o `git diff` consolidado antes de commitar o trabalho dos Subagents.'
                ],
                expertInsights: [
                    'O uso mais subestimado de Subagents é **proteção da janela principal**: delegue pesquisas barulhentas ("ache todos os pontos onde X é chamado") para um Subagent — ele consome 40K tokens lá dentro e devolve um resumo limpo de 300 tokens na sua janela principal!'
                ],
                metricFormulas: [
                    {
                        name: 'Tempo Total (Wall-Clock) com Subagents Paralelos',
                        formulaExpression: '(TarefasIndependentes × MinutosPorTarefa) ÷ SubagentsParalelos',
                        unit: 'min totais (wall-clock)',
                        explanation: 'Calcula o tempo real de relógio para concluir um lote de tarefas independentes (auditorias, testes, módulos isolados) dividindo o trabalho entre Subagents rodando em paralelo.',
                        applicationContext: 'Use para decidir quando vale a pena paralelizar frentes independentes com Subagents (ex.: 4 módulos isolados ou 3 lentes de code review).',
                        presets: [
                            { label: '🔴 Sequencial · 1 Agente (48 min)', values: { TarefasIndependentes: 8, MinutosPorTarefa: 6, SubagentsParalelos: 1 } },
                            { label: '🟡 Par · 2 Subagents (24 min)', values: { TarefasIndependentes: 8, MinutosPorTarefa: 6, SubagentsParalelos: 2 } },
                            { label: '🟢 Paralelo · 4 Subagents (12 min)', values: { TarefasIndependentes: 8, MinutosPorTarefa: 6, SubagentsParalelos: 4 } }
                        ],
                        variables: [
                            { id: 'TarefasIndependentes', name: 'Tarefas independentes sem sobreposição de arquivos', defaultValue: 8, min: 2, max: 16, step: 1 },
                            { id: 'MinutosPorTarefa', name: 'Tempo médio de execução por tarefa (min)', defaultValue: 6, min: 2, max: 15, step: 1 },
                            { id: 'SubagentsParalelos', name: 'Subagents rodando em paralelo', defaultValue: 4, min: 1, max: 8, step: 1 }
                        ],
                        chartConfig: { varyingVariableId: 'SubagentsParalelos', min: 1, max: 8, step: 1 },
                        evalFn: (v) => v.SubagentsParalelos > 0 ? (v.TarefasIndependentes * v.MinutosPorTarefa) / v.SubagentsParalelos : 0,
                        liveEquationFn: (v, r) => `(${v.TarefasIndependentes} × ${v.MinutosPorTarefa} min) ÷ ${v.SubagentsParalelos} = ${r.toFixed(1)} min totais`,
                        noteFn: (v, r) => v.SubagentsParalelos >= 3 && r <= 20
                            ? `🚀 Aceleração excelente (${r.toFixed(1)} min vs. ${v.TarefasIndependentes * v.MinutosPorTarefa} min sequencial)! Garanta fronteiras isoladas de arquivos/worktrees.`
                            : v.SubagentsParalelos >= 2
                                ? `✅ Bom ganho paralelo (${r.toFixed(1)} min): lembre de consolidar e rodar a suíte completa após juntar os resultados.`
                                : `⚠️ Execução sequencial (${r.toFixed(1)} min): se as ${v.TarefasIndependentes} tarefas não tocam nos mesmos arquivos, paralelizar com 3–4 Subagents corta o tempo em até 4x!`
                    }
                ],
                mastery: {
                    moduleTitle: 'Economia de Tokens, Disaster Recovery & Subagents Paralelos',
                    feynmanExplanation: {
                        child: 'Se você precisa pintar 8 desenhos diferentes, chamar 4 amigos com seus próprios potes de tinta termina 4 vezes mais rápido — e antes de começar, você tira uma foto de como estava tudo arrumado!',
                        teen: 'Subagents paralelos atacam tarefas separadas ao mesmo tempo sem entupir sua janela principal; e usar Git limpo + Worktrees é seu botão de "Desfazer Infinito" (Disaster Recovery).',
                        college: 'A orquestração paralela via Subagents aplica isolamento de contexto e redução de wall-clock time em tarefas decomponíveis, ancorada por controle de versão atômico (Git checkpoints e worktrees) para recuperação imediata.',
                        expert: 'Combinar subagents efêmeros (leitura/execução sharded) com isolamento de workspace (`git worktree`) entrega throughput de squad mantendo o contexto coordenador limpo e reversibilidade determinística.'
                    },
                    mentalModels: [
                        {
                            title: 'Save Game (Git) + Equipe Especialista (Subagents)',
                            analogy: 'Nunca enfrente um chefe difícil sem salvar o jogo antes — e leve especialistas complementares.',
                            mapping: [
                                { source: 'Save Game Antes da Fase', target: 'Commit Checkpoint / Worktree', explanation: 'Permite `git reset` instantâneo se o experimento falhar.' },
                                { source: 'Batedor Explorador', target: 'Subagent de Pesquisa', explanation: 'Vasculha o código e devolve resumo enxuto sem sujar o contexto.' },
                                { source: 'Equipe em Paralelo', target: 'Subagents Sharded', explanation: 'Ataca módulos independentes ao mesmo tempo.' }
                            ]
                        }
                    ],
                    firstPrinciples: [
                        { principle: 'Git limpo é a melhor rede de segurança do mundo', explanation: 'Qualquer desvio vira `git checkout -- .` em 1 segundo.', whyItMatters: 'Permite iterar rápido com zero medo.' },
                        { principle: 'Paralelize apenas tarefas sem estado compartilhado', explanation: 'Dois agentes no mesmo arquivo criam conflito, não velocidade.', whyItMatters: 'Garante merge limpo e previsível.' },
                        { principle: 'Subagent isola ruído de pesquisa', explanation: 'Exploração pesada morre na janela do Subagent, não na sua.', whyItMatters: 'Mantém o coordenador ágil e barato.' }
                    ],
                    problemContext: {
                        theProblem: 'Tarefas multi-módulo levavam horas em sequência, enchiam a Context Window e, quando algo dava errado sem commit prévio, era difícil desfazer.',
                        theOldWay: 'Tudo numa única sessão sequencial sem checkpoints Git nem paralelismo.',
                        theSolution: 'Commit checkpoint / Git Worktrees para Disaster Recovery + Subagents paralelos com fronteiras claras.',
                        paradigmShift: 'De "um desenvolvedor com um chat" para "um Tech Lead orquestrando especialistas paralelos com segurança total".'
                    },
                    mechanics: [
                        {
                            phase: '1. Protocolo Seguro de Paralelismo + Recovery',
                            description: '1) Faça commit checkpoint (`git status` limpo); 2) Separe tarefas por diretório/arquivo (ou crie worktrees); 3) Dispare Subagents paralelos com contrato claro de entrega; 4) Consolide, revise `git diff` e rode a suíte completa de testes.',
                            technicalDetails: 'No Claude Code, também é possível usar `Esc Esc` / checkpoint rewind para voltar o estado de conversa + arquivos em emergências.',
                            codeOrConfigExample: '# Disaster Recovery + Paralelismo:\ngit commit -am "chore: checkpoint antes dos subagents"\ngit worktree add ../wt-mod-a feat/mod-a\ngit worktree add ../wt-mod-b feat/mod-b'
                        }
                    ],
                    practicalApplications: [
                        {
                            scenario: 'Migração de 8 módulos de API de REST legado para validação Zod + testes unitários',
                            inputs: [
                                { name: 'Escopo', value: '8 módulos independentes (6 min cada)' },
                                { name: 'Orquestração', value: '4 Subagents paralelos (2 módulos cada)' },
                                { name: 'Segurança', value: 'Checkpoint Git + validação final CI' }
                            ],
                            stepByStepExecution: [
                                { step: '1. Checkpoint', action: 'Commit limpo na branch `feat/zod-migration`.', result: 'Rollback garantido em 2s' },
                                { step: '2. Fan-out Paralelo', action: '4 Subagents migraram seus pares de arquivos isolados em paralelo.', result: '48 min reduzidos para 12 min' },
                                { step: '3. Consolidação', action: 'Sessão principal rodou `npm test` + `tsc` e revisou o diff.', result: '8/8 módulos verdes e limpos' }
                            ],
                            finalOutput: 'Migração completa de 8 módulos concluída em 12 minutos (4x mais rápido) com 100% dos testes passando!',
                            businessImpact: 'Transformou uma tarefa de 1 dia inteiro em um bloco focado de menos de 30 minutos.'
                        }
                    ],
                    pitfalls: [
                        { misconception: 'Posso rodar 8 Subagents editando arquivos interligados para ir 8x mais rápido.', reality: 'Sobreposição de arquivos e interfaces compartilhadas gera conflitos que consomem mais tempo para consertar do que fazer em série.', howToAvoid: 'Defina contratos compartilhados primeiro, faça checkpoint e só paraleliza módulos realmente independentes.' }
                    ],
                    expertNuances: [
                        { nuance: 'Revisão Multi-Lente Paralela antes do PR', scenario: 'Você terminou uma feature crítica e quer máxima confiança antes de abrir PR.', expertApproach: 'Dispare 3 Subagents read-only em paralelo sobre o seu `git diff`: **1) Auditor de Segurança, 2) Revisor de Edge Cases/Testes, 3) Verificador de Aderência à Spec** — em 90 segundos você tem um review nível Staff Engineer!' }
                    ],
                    activeRecall: [
                        { question: 'Qual é a regra nº 1 de Disaster Recovery antes de iniciar uma edição grande no Claude Code?', hint: 'Pense no Git.', answer: 'Garantir **`git status` limpo com um commit checkpoint** (ou usar um **Git Worktree** isolado), permitindo rollback completo e seguro em segundos.' },
                        { question: 'Além de velocidade (wall-clock), qual é o segundo grande benefício de usar Subagents?', hint: 'Pense na janela de 200K.', answer: '**Isolamento de contexto**: pesquisas e tarefas barulhentas consomem tokens dentro da janela descartável do Subagent e devolvem apenas um resumo limpo para a janela principal.' }
                    ]
                }
            }
        ]
    };
})();
