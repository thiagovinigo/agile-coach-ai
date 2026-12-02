// Modern Tool-View for Kiro: Engenharia de Orquestração (Masterclass 10.000h + Simulador TFS)
function initKiroDocView() {
    if (typeof window.createStandardToolView !== 'function') return;

    if (!document.getElementById('kiro-doc-styles')) {
        const style = document.createElement('style');
        style.id = 'kiro-doc-styles';
        style.textContent = `
            .mc-code { background:#0f172a; color:#e2e8f0; padding:15px 18px; border-radius:8px; font-family:'Consolas','Courier New',monospace; font-size:13px; overflow-x:auto; margin:14px 0; white-space:pre; line-height:1.55; }
            .mc-code-comment { color:#94a3b8; }
            .mc-code-highlight { color:#38bdf8; font-weight:bold; }
            .mc-callout { background:#f0f9ff; border-left:4px solid #0284c7; padding:14px 16px; border-radius:0 8px 8px 0; margin:15px 0; color:#1e293b; }
            .tfs-board { display:flex; gap:10px; overflow-x:auto; padding:15px 0; margin:16px 0; }
            .tfs-col { background:#f1f5f9; min-width:140px; border-radius:8px; padding:10px; border-top:4px solid #94a3b8; }
            .tfs-col.active { border-top-color:#3b82f6; background:#eff6ff; }
            .tfs-col-title { font-size:11px; text-transform:uppercase; font-weight:bold; color:#475569; margin-bottom:10px; }
            .tfs-card { background:#fff; border:1px solid #cbd5e1; border-left:4px solid #0ea5e9; padding:10px; border-radius:4px; font-size:12px; box-shadow:0 1px 2px rgba(0,0,0,0.05); }
            .tfs-tag { display:inline-block; background:#e0f2fe; color:#0284c7; padding:2px 6px; border-radius:999px; font-size:9px; font-weight:bold; margin-right:4px; margin-top:5px; }
            .phase-box { background:#fff; border:1px solid #e2e8f0; border-radius:8px; padding:20px; margin-bottom:20px; box-shadow:0 2px 4px rgba(0,0,0,0.02); }
            .phase-title { display:flex; align-items:center; gap:10px; font-size:16px; font-weight:bold; color:#0f172a; border-bottom:1px solid #f1f5f9; padding-bottom:10px; margin-bottom:14px; }
            .phase-badge { background:#1e293b; color:#fff; padding:3px 8px; border-radius:4px; font-size:11px; text-transform:uppercase; letter-spacing:0.05em; }
            .ai-action { display:flex; align-items:flex-start; gap:14px; margin-top:14px; background:#f8fafc; padding:14px; border-radius:6px; border-left:3px solid #8b5cf6; }
            .ai-avatar { font-size:24px; }
            .ai-desc { font-size:13.5px; color:#334155; }
            .file-attachment { display:inline-flex; align-items:center; gap:5px; background:#fff; border:1px solid #cbd5e1; padding:5px 10px; border-radius:4px; font-size:11px; font-weight:bold; color:#b91c1c; margin-top:8px; }
        `;
        document.head.appendChild(style);
    }

    // Simulator functions (preserved globally)
    window.kiroSimStep = 0;

    window.kiroSimOpenModal = function (type) {
        const modal = document.getElementById('kiro-doc-modal');
        const modalTitle = document.getElementById('kiro-doc-modal-title');
        const modalContent = document.getElementById('kiro-doc-modal-content');
        if (!modal || !modalTitle || !modalContent) return;

        modal.style.display = 'block';
        if (type === 'PRD') {
            modalTitle.innerHTML = '📄 Funcional_PRD_8492.md';
            modalContent.innerHTML = "Feature: Processamento de Pagamento\n\n  Scenario: Pagamento com Cartão Válido\n    Given que o usuário está na tela de checkout\n    When ele insere dados de cartão válidos e clica 'Pagar'\n    Then o sistema deve processar via API Cielo\n    And retornar 'Sucesso' na interface";
        } else if (type === 'Spec') {
            modalTitle.innerHTML = '🧩 Tech_Architecture_8492.md';
            modalContent.innerHTML = "## Decisão de Arquitetura (Tech Lead AI)\n\nO frontend enviará payload JSON para `/api/payments`.\nBanco de dados atualizará tabela `Orders` (Status=PAID).\n\n```mermaid\ngraph TD\n  UI[React UI] --> API[Node.js API]\n  API --> DB[(PostgreSQL)]\n```";
        } else if (type === 'Code') {
            modalTitle.innerHTML = '⚙️ Code.js (Commit)';
            modalContent.innerHTML = "// Kiro-Backend SubAgent\napp.post('/api/payments', async (req, res) => {\n  try {\n    const tx = await CieloAPI.process(req.body);\n    await db.query('UPDATE orders SET status=$1', ['PAID']);\n    return res.status(200).json({ success: true, tx });\n  } catch (e) {\n    return res.status(500).json({ error: e.message });\n  }\n});";
        } else if (type === 'Passed') {
            modalTitle.innerHTML = '🧪 E2E_Test_Results.log';
            modalContent.innerHTML = "Running tests in Playwright...\n[✓] test_payment_success (1.2s)\n[✓] test_payment_declined (0.9s)\n\n2 passed (2.1s)\n\n> QA-Agent: Tudo verde! Movendo PBI para Aceite UAT.";
        }
    };

    window.kiroSimReset = function () {
        window.kiroSimStep = 0;
        const card = document.getElementById('kiro-doc-card');
        const tags = document.getElementById('kiro-doc-tags');
        const modal = document.getElementById('kiro-doc-modal');
        const col = document.getElementById('col-1');
        if (!card || !col) return;
        card.style.opacity = '0';
        if (modal) modal.style.display = 'none';
        setTimeout(() => {
            card.style.left = (col.offsetLeft + 10) + 'px';
            card.style.top = (col.offsetTop + 40) + 'px';
            if (tags) tags.innerHTML = '';
            card.style.opacity = '1';
        }, 120);
    };

    window.kiroSimNext = function () {
        const card = document.getElementById('kiro-doc-card');
        const tags = document.getElementById('kiro-doc-tags');
        if (!card || !tags) return;
        window.kiroSimStep++;
        if (window.kiroSimStep > 4) {
            window.kiroSimReset();
            return;
        }
        const cols = [1, 2, 3, 4, 5].map(i => document.getElementById('col-' + i));
        if (!cols[window.kiroSimStep]) return;
        card.style.left = (cols[window.kiroSimStep].offsetLeft + 10) + 'px';

        function addTag(text, bg, color, type) {
            const span = document.createElement('span');
            span.className = 'tfs-tag';
            span.style.background = bg;
            span.style.color = color;
            span.style.cursor = 'pointer';
            span.innerText = text;
            span.onclick = () => window.kiroSimOpenModal(type);
            tags.appendChild(span);
        }

        if (window.kiroSimStep === 1) setTimeout(() => addTag('📄 PRD', '#fef08a', '#854d0e', 'PRD'), 400);
        else if (window.kiroSimStep === 2) setTimeout(() => { addTag('🧩 Spec', '#e0e7ff', '#3730a3', 'Spec'); addTag('🛡️ ADR', '#fee2e2', '#991b1b', 'Spec'); }, 400);
        else if (window.kiroSimStep === 3) setTimeout(() => addTag('⚙️ Code', '#dcfce7', '#166534', 'Code'), 400);
        else if (window.kiroSimStep === 4) setTimeout(() => addTag('🧪 Passed', '#ccfbf1', '#115e59', 'Passed'), 400);
    };

    const bindKiroSim = () => {
        setTimeout(() => {
            window.kiroSimReset();
            const btnNext = document.getElementById('btn-kiro-next');
            const btnReset = document.getElementById('btn-kiro-reset');
            const btnClose = document.getElementById('btn-kiro-close-modal');
            if (btnNext) btnNext.onclick = window.kiroSimNext;
            if (btnReset) btnReset.onclick = window.kiroSimReset;
            if (btnClose) btnClose.onclick = () => { const m = document.getElementById('kiro-doc-modal'); if (m) m.style.display = 'none'; };
        }, 120);
    };

    const caseTfsHtml = `
        <p>Neste cenário avançado, vemos como o Kiro e o ecossistema de Agentes atuam sobre o ciclo de vida completo de um PBI (Product Backlog Item) no <strong>Azure DevOps (TFS)</strong> — da ideia bruta até o Aceite UAT.</p>

        <div class="phase-box">
            <div class="phase-title"><span class="phase-badge">Fase 1</span> New ➔ Refinamento Funcional</div>
            <div class="tfs-board">
                <div class="tfs-col"><div class="tfs-col-title">New</div></div>
                <div class="tfs-col active"><div class="tfs-col-title">Ref. Funcional</div><div class="tfs-card"><strong>PBI 8492:</strong> Portal de Pagamentos<div><span class="tfs-tag">AI-Started</span></div></div></div>
                <div class="tfs-col"><div class="tfs-col-title">Ref. Técnico</div></div>
                <div class="tfs-col"><div class="tfs-col-title">Replenishment</div></div>
            </div>
            <p>O PO cria o card apenas com a ideia. O <strong>Agente de PRD</strong> assume via Webhook, consulta o Confluence (RAG), escreve User Stories + BDD, anexa o PRD e marca <code>PRD-Ready</code>.</p>
            <div class="ai-action"><div class="ai-avatar">🤖</div><div class="ai-desc"><strong>Ação do Agente PRD:</strong> Formata User Stories e Critérios de Aceite (BDD) com base na base interna.<br><span class="file-attachment">📄 Funcional_PRD_8492.pdf</span></div></div>
        </div>

        <div class="phase-box">
            <div class="phase-title"><span class="phase-badge">Fase 2</span> Refinamento Técnico</div>
            <p>Com o funcional aprovado, o <strong>Agente de Spec (Tech Lead AI)</strong> lê o PRD, explora o repositório via GitHub MCP, gera SQL + diagrama C4 e anexa <code>Tech_Architecture_8492.md</code>.</p>
            <div class="ai-action"><div class="ai-avatar">🛠️</div><div class="ai-desc"><strong>Ação do Agente Spec:</strong> Gera contratos de API, SQL e estratégia de branch.<br><span class="file-attachment">🧩 Tech_Architecture_8492.md</span></div></div>
        </div>

        <div class="phase-box">
            <div class="phase-title"><span class="phase-badge">Fase 3 &amp; 4</span> Replenishment ➔ Em Desenvolvimento (Steering &amp; Subagents)</div>
            <p>O time humano aprova no Replenishment e o dev executa <code>kiro start --pbi 8492</code>. O Kiro lê PRD + Tech Spec, dispara subagentes paralelos de Backend (TDD Red→Green) e Frontend, e commita cada etapa com rastreabilidade.</p>
            <div class="mc-code"><span class="mc-code-comment"># Fluxo local do desenvolvedor com Steering</span>
$ git checkout -b feature/pbi-8492-portal
$ kiro start --pbi 8492
<span class="mc-code-highlight">[Kiro Sub-Agent Backend]</span>: test_payment.py (Red → Green)
<span class="mc-code-highlight">[Kiro Sub-Agent Frontend]</span>: Formulário React integrado à API</div>
        </div>

        <div class="phase-box">
            <div class="phase-title"><span class="phase-badge">Fase 5</span> Em Teste ➔ Aceite UAT</div>
            <div class="ai-action"><div class="ai-avatar">🧪</div><div class="ai-desc"><strong>Ação do Agente QA:</strong> O PR dispara o pipeline; o agente roda testes E2E em Playwright contra Staging e, estando verde, move o card no TFS para <strong>Aceite UAT</strong> com tags <code>QA-Passed</code> e <code>Ready-Release</code>.</div></div>
        </div>

        <div class="phase-box" style="margin-top:24px; background:#1e293b; color:#fff; border:1px solid #334155;">
            <div class="phase-title" style="color:#fff; border-bottom-color:#334155;"><span>🎬</span> Simulação Animada do Card Kiro (Clique nos artefatos anexados!)</div>
            <p style="color:#94a3b8; font-size:13px; margin-bottom:16px;">Acompanhe o PBI 8492 cruzando as 5 colunas enquanto o Kiro anexa PRD, Spec/ADR, Code e Playwright E2E.</p>
            <div style="display:flex; gap:10px; margin-bottom:18px;">
                <button id="btn-kiro-next" style="background:#3b82f6; color:#fff; border:none; padding:8px 16px; border-radius:6px; cursor:pointer; font-weight:bold;">▶️ Próximo Passo</button>
                <button id="btn-kiro-reset" style="background:#475569; color:#fff; border:none; padding:8px 16px; border-radius:6px; cursor:pointer; font-weight:bold;">🔄 Reiniciar</button>
            </div>
            <div style="display:flex; gap:10px; position:relative; min-height:180px;" id="kiro-doc-board">
                <div class="tfs-col" style="flex:1; background:#334155; border-color:#64748b;" id="col-1"><div class="tfs-col-title" style="color:#cbd5e1;">New</div></div>
                <div class="tfs-col" style="flex:1; background:#334155; border-color:#64748b;" id="col-2"><div class="tfs-col-title" style="color:#cbd5e1;">Ref. Funcional</div></div>
                <div class="tfs-col" style="flex:1; background:#334155; border-color:#64748b;" id="col-3"><div class="tfs-col-title" style="color:#cbd5e1;">Ref. Técnico</div></div>
                <div class="tfs-col" style="flex:1; background:#334155; border-color:#64748b;" id="col-4"><div class="tfs-col-title" style="color:#cbd5e1;">Em Dev</div></div>
                <div class="tfs-col" style="flex:1; background:#334155; border-color:#64748b;" id="col-5"><div class="tfs-col-title" style="color:#cbd5e1;">Aceite UAT</div></div>
                <div id="kiro-doc-card" style="background:#fff; border:1px solid #0ea5e9; border-left:4px solid #0ea5e9; padding:10px; border-radius:4px; font-size:12px; color:#0f172a; position:absolute; width:calc(20% - 20px); transition:all 0.6s cubic-bezier(0.4, 0, 0.2, 1); box-shadow:0 10px 15px -3px rgba(0,0,0,0.3); opacity:0; z-index:10;">
                    <strong>PBI 8492:</strong> Portal de Pagamentos
                    <div id="kiro-doc-tags" style="margin-top:8px; min-height:20px; display:flex; flex-wrap:wrap; gap:4px;"></div>
                </div>
            </div>
            <div id="kiro-doc-modal" style="display:none; margin-top:16px; background:#0f172a; padding:15px; border-radius:6px; border:1px solid #3b82f6;">
                <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #334155; padding-bottom:10px; margin-bottom:10px;">
                    <strong style="color:#60a5fa;" id="kiro-doc-modal-title">Artefato</strong>
                    <button id="btn-kiro-close-modal" style="background:none; border:none; color:#94a3b8; cursor:pointer; font-size:16px;">✖</button>
                </div>
                <pre id="kiro-doc-modal-content" style="margin:0; color:#e2e8f0; font-family:monospace; font-size:12px; white-space:pre-wrap; word-wrap:break-word;"></pre>
            </div>
        </div>
    `;

    const cheatsheetTfs = `
        <p>Comandos MCP/TFS usados pelo Kiro para criar PBIs, aplicar tags, mover colunas e atualizar horas no Azure DevOps:</p>
        <div class="mc-code"><span class="mc-code-comment"># 1. Criar PBI</span>
<span class="mc-code-highlight">kiro run tfs/create-work-item</span> --type="Product Backlog Item" --title="Nova API de Checkout" --description="Implementar /api/checkout"

<span class="mc-code-comment"># 2. Adicionar Tag &amp; Mover Coluna no Kanban</span>
<span class="mc-code-highlight">kiro run tfs/add-tag</span> --id=8492 --tag="PRD-Ready"
<span class="mc-code-highlight">kiro run tfs/update-state</span> --id=8492 --state="Aguardando Refinamento Técnico"

<span class="mc-code-comment"># 3. Atualizar Descrição, Prioridade &amp; Comentário</span>
<span class="mc-code-highlight">kiro run tfs/update-field</span> --id=8492 --field="System.Description" --value="&lt;p&gt;Refinado pela IA&lt;/p&gt;"
<span class="mc-code-highlight">kiro run tfs/update-field</span> --id=8492 --field="Microsoft.VSTS.Common.Priority" --value="1"
<span class="mc-code-highlight">kiro run tfs/add-comment</span> --id=8492 --text="Critérios BDD prontos para validação técnica."

<span class="mc-code-comment"># 4. Atualizar Horas e Story Points</span>
<span class="mc-code-highlight">kiro run tfs/update-field</span> --id=8493 --field="Microsoft.VSTS.Scheduling.CompletedWork" --value="4"
<span class="mc-code-highlight">kiro run tfs/update-field</span> --id=8493 --field="Microsoft.VSTS.Scheduling.RemainingWork" --value="2"
<span class="mc-code-highlight">kiro run tfs/update-field</span> --id=8492 --field="Microsoft.VSTS.Scheduling.StoryPoints" --value="5"</div>
    `;

    window.createStandardToolView({
        containerId: 'kiro-doc-view',
        kbColorKey: 'kiro-doc-view',
        cleanKbHeader: true,
        enablePerItemInfographic: true,
        title: 'Kiro — Engenharia de Orquestração & Daemon de Governança',
        badge: 'Masterclass 10.000h · Steering · Sandboxes · TFS',
        icon: '📖',
        tagline: 'Daemon de governança enterprise: Lei de Little, Docker Sandboxes, Cost Guards, Multi-Party Approval e Case TFS Animado',
        description: 'Todos os <strong>7 módulos da Masterclass Kiro</strong> no padrão unificado: <strong>Infográfico &amp; Memorex</strong> no topo + <strong>Simulador Animado TFS</strong> + <strong>Infográfico SVG individual em cada módulo</strong>.',
        themeColor: '#6366f1',
        themeGradient: 'linear-gradient(135deg, #1e1b4b 0%, #0f172a 58%, #312e81 100%)',
        itemType: 'Kiro Masterclass',
        pills: [
            { text: '🧠 Infográfico & Memorex' },
            { text: '⚙️ Daemon & Lei de Little' },
            { text: '🛡️ Sandboxes & Audit Trails' },
            { text: '🚦 Cost Guards & 2 Chaves' },
            { text: '🎬 Simulador TFS Animado' }
        ],
        tabs: [
            { id: 'memorex', label: '🧠 Infográfico, Highlights & Memorex' },
            { id: 'all', label: '🌟 Todos os Módulos (7)' },
            { id: '1. Motor', label: '⚙️ Motor & Governança (3)' },
            { id: '2. Arquitetura', label: '🏗️ Skills & Subagents (2)' },
            { id: '3. Prática', label: '🚀 Case TFS & Comandos (2)' },
            { id: 'cheatsheet', label: '⌨️ Cheatsheet MCP/TFS' }
        ],
        data: {
            '1. Motor, Governança & Steering': [
                {
                    id: 'kiro-m1',
                    title: 'Módulo 1: O Motor Kiro (Daemon Internals)',
                    icon: '⚙️',
                    description: 'Teoria de Filas (Little’s Law), limite de concorrência atrelado ao WIP e Exponential Backoff com fallback.',
                    rawHtml: `
                        <p>O Kiro opera como um Daemon persistente monitorando TFS, Jira e Slack com limitador de concorrência atrelado ao WIP do Kanban.</p>
                        <div class="mc-callout"><strong>Little's Law na Prática:</strong> <code>L = λW</code>. O Kiro pausa novos Pulls da coluna 'New' se a taxa de Tokens/Minuto atingir 80% do limite da sua tier.</div>
                        <div class="mc-code"><span class="mc-code-comment"># .kiro/config.yaml - Seção de Resiliência</span>
<span class="mc-code-highlight">engine:</span>
  <span class="mc-code-highlight">max_concurrent_agents:</span> 5
  <span class="mc-code-highlight">retry_policy:</span>
    <span class="mc-code-highlight">max_attempts:</span> 3
    <span class="mc-code-highlight">backoff_multiplier:</span> 2.0
  <span class="mc-code-highlight">fallback_model:</span> "claude-3-haiku-20240307"</div>
                    `
                },
                {
                    id: 'kiro-m2',
                    title: 'Módulo 2: Governança Corporativa e Segurança',
                    icon: '🛡️',
                    description: 'Sandboxes Docker efêmeras (15 min), Egress Firewall contra vazamento e Audit Trails em JSON-Lines.',
                    rawHtml: `
                        <p>Em bancos e seguradoras, agentes nunca executam código direto no host: o Kiro sobe containers Docker efêmeros com <code>egress-firewall</code>.</p>
                        <div class="mc-callout" style="border-color:#ef4444; background:#fef2f2;"><strong>Segurança Ofensiva:</strong> Qualquer tentativa de enviar código para APIs não autorizadas é bloqueada na sandbox.</div>
                        <div class="mc-code"><span class="mc-code-comment"># Audit Trail JSON-Lines para Datadog/Splunk</span>
{"timestamp":"2026-06-15T10:00:00","agent":"Planner","action":"PATCH","workItem":101,"cost_usd":0.045}</div>
                    `
                },
                {
                    id: 'kiro-m3',
                    title: 'Módulo 3: Strong Steering (Cost Guards & 2 Chaves)',
                    icon: '🚦',
                    description: 'Interrupção automática por custo (max_usd_per_run) e Multi-Party Approval (@dev-ops + @product-managers).',
                    rawHtml: `
                        <p><em>Steering</em> protege orçamento e produção exigindo limites financeiros rígidos e aprovação dupla para ações críticas.</p>
                        <div class="mc-code"><span class="mc-code-comment"># .kiro/skills/coder.yaml</span>
<span class="mc-code-highlight">cost_guard:</span>
  <span class="mc-code-highlight">max_usd_per_run:</span> 2.00
  <span class="mc-code-highlight">action_on_breach:</span> "pause_and_notify"
  <span class="mc-code-highlight">notify:</span> "@tech-lead"</div>
                        <div class="mc-callout"><strong>Regra de 2 Chaves:</strong> Deploy em produção só destrava com <code>/kiro approve</code> de <strong>@dev-ops</strong> E <strong>@product-managers</strong>.</div>
                    `
                }
            ],
            '2. Arquitetura de Skills & Subagents': [
                {
                    id: 'kiro-m4',
                    title: 'Módulo 4: Padrões de Arquitetura de Skills (Supervisor/Worker)',
                    icon: '🏗️',
                    description: 'Map-Reduce para IA com Single Responsibility e Private MCPs conectando mainframes/intranet.',
                    rawHtml: `
                        <p>O padrão ouro Enterprise é <strong>Supervisor / Worker</strong>: Arquiteto quebra em DB/API/UI → 3 Coders executam em paralelo → Revisor valida build conjunto.</p>
                        <div class="mc-code"><span class="mc-code-comment"># .kiro/mcp.json (Private MCP Intranet)</span>
{
  "mcpServers": {
    "mainframe-bridge": { "command": "python3", "args": ["/var/scripts/mcp_mainframe.py"] }
  }
}</div>
                    `
                },
                {
                    id: 'kiro-m5',
                    title: 'Módulo 5: Orquestração de Subagents',
                    icon: '🤖',
                    description: 'Spawning paralelo, sincronização via send_message e isolamento de Context Window para cortar custo e alucinação.',
                    rawHtml: `
                        <p>Ao quebrar um Épico, o Kiro dispara Subagents especializados (Backend, Researcher, UI) e sincroniza os resultados por troca de mensagens.</p>
                        <div class="mc-callout"><strong>Isolamento de Contexto:</strong> O agente de Frontend nunca polui a memória com logs SQL do Backend — menos tokens e muito mais precisão.</div>
                    `
                }
            ],
            '3. Prática: Case TFS Animado & Comandos MCP': [
                {
                    id: 'kiro-m6',
                    title: 'Módulo 6: Case Prático TFS End-to-End + Simulador Animado',
                    icon: '🚀',
                    description: 'Do card New ao Aceite UAT com PRD, Tech Spec, Subagents TDD, Playwright QA e simulador interativo.',
                    rawHtml: caseTfsHtml,
                    onRender: bindKiroSim
                },
                {
                    id: 'kiro-m7',
                    title: 'Módulo 7: Cheatsheet de Comandos MCP/TFS',
                    icon: '⌨️',
                    description: 'Referência completa de comandos kiro run tfs/* para Work Items, tags, estados, comentários e horas.',
                    rawHtml: cheatsheetTfs
                }
            ]
        },
        cheatsheetHtml: `
            <div style="padding:16px 24px 40px; background:#fff; border-radius:12px;">
                <h2 style="color:#0f172a; margin:0 0 12px 0;">⌨️ Kiro — Cheatsheet MCP / Azure DevOps (TFS)</h2>
                ${cheatsheetTfs}
            </div>
        `
    });
}

window.initKiroDocView = initKiroDocView;
