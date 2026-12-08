// Simulador Visual Didático e Automático: 4 Máquinas da Squad (Dev 1, Dev 2, QA, PO & PM)
// + 3 Servidores na Nuvem (TESTE, HOMOL, MAIN) + Git/PR + GitHub Actions + Azure DevOps Boards + Kiro
// 100% autocontido (sem dependências externas), montável em qualquer aba ou view via window.renderSquadCicdFlowSimulator(targetEl)
(function () {
    function injectStyles() {
        if (document.getElementById('fsf-sim-styles')) return;
        const st = document.createElement('style');
        st.id = 'fsf-sim-styles';
        st.textContent = `
            .fsf-wrap { padding: 12px 6px 48px; max-width: 1280px; margin: 0 auto; font-family: 'Inter', 'Segoe UI', system-ui, sans-serif; color: #0f172a; }
            .fsf-hero {
                background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 52%, #0c4a6e 100%);
                color: #f8fafc; border-radius: 18px; padding: 20px 24px; margin-bottom: 16px;
                border: 1px solid rgba(99, 102, 241, 0.35); box-shadow: 0 12px 30px rgba(2, 6, 23, 0.16);
                display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap;
            }
            .fsf-kicker { font-size: 0.72rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #7dd3fc; margin-bottom: 4px; }
            .fsf-hero h2 { margin: 0 0 6px; font-size: 1.3rem; font-weight: 900; color: #fff !important; border: none !important; padding: 0 !important; }
            .fsf-hero p { margin: 0; font-size: 0.86rem; color: #cbd5e1; max-width: 760px; line-height: 1.5; }
            .fsf-subtabs { display: flex; gap: 8px; flex-wrap: wrap; }
            .fsf-subtab {
                border: 1px solid rgba(148, 163, 184, 0.35); background: rgba(15, 23, 42, 0.65); color: #e2e8f0;
                padding: 8px 13px; border-radius: 10px; font-size: 0.78rem; font-weight: 800; cursor: pointer; font-family: inherit;
                transition: all 0.15s ease;
            }
            .fsf-subtab:hover { border-color: #818cf8; color: #fff; }
            .fsf-subtab.active { background: #4f46e5; border-color: #818cf8; color: #fff; box-shadow: 0 4px 14px rgba(79, 70, 229, 0.4); }

            .fsf-card {
                background: #fff; border: 1.5px solid #e2e8f0; border-radius: 16px; padding: 16px 18px;
                box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04); margin-bottom: 14px;
            }
            .fsf-row-between { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
            .fsf-btn {
                border: 1px solid #cbd5e1; background: #f8fafc; color: #0f172a; padding: 7px 12px; border-radius: 9px;
                font-size: 0.77rem; font-weight: 800; cursor: pointer; font-family: inherit; transition: all 0.14s ease;
            }
            .fsf-btn:hover { background: #eff6ff; border-color: #93c5fd; }
            .fsf-btn-pri { background: #4f46e5; border-color: #4f46e5; color: #fff; }
            .fsf-btn-pri:hover { background: #4338ca; border-color: #4338ca; color: #fff; }
            .fsf-btn-play-on { background: #059669; border-color: #059669; color: #fff; }
            .fsf-btn-play-on:hover { background: #047857; border-color: #047857; color: #fff; }
            .fsf-btn-bug { background: #fff1f2; border-color: #fda4af; color: #be123c; }
            .fsf-btn-bug.active, .fsf-btn-bug:hover { background: #e11d48; border-color: #e11d48; color: #fff; }
            .fsf-btn-hotfix { background: #fff7ed; border-color: #fdba74; color: #c2410c; }
            .fsf-btn-hotfix.active, .fsf-btn-hotfix:hover { background: #ea580c; border-color: #ea580c; color: #fff; }
            .fsf-btn-coop { background: #f5f3ff; border-color: #c4b5fd; color: #6d28d9; }
            .fsf-btn-coop.active, .fsf-btn-coop:hover { background: #7c3aed; border-color: #7c3aed; color: #fff; }
            .fsf-speed-select {
                border: 1px solid #cbd5e1; background: #f8fafc; color: #0f172a; padding: 6px 9px; border-radius: 9px;
                font-size: 0.74rem; font-weight: 800; font-family: inherit; cursor: pointer;
            }

            /* Barra de progresso do Auto-Play */
            .fsf-progress-track { width: 100%; height: 5px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin-top: 10px; }
            .fsf-progress-bar { height: 100%; background: linear-gradient(90deg, #4f46e5, #0ea5e9, #10b981); border-radius: 999px; transition: width 0.3s ease; }

            .fsf-steps-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 7px; margin-top: 10px; }
            @media (max-width: 1080px) { .fsf-steps-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
            @media (max-width: 640px) { .fsf-steps-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
            .fsf-step-pill {
                border: 1.5px solid #e2e8f0; background: #f8fafc; color: #334155; border-radius: 10px;
                padding: 6px 9px; text-align: left; cursor: pointer; font-family: inherit; transition: all 0.14s ease;
            }
            .fsf-step-pill:hover { border-color: #818cf8; background: #eef2ff; }
            .fsf-step-pill.active { background: #4f46e5; border-color: #4f46e5; color: #fff; box-shadow: 0 5px 14px rgba(79, 70, 229, 0.28); }
            .fsf-step-pill.env-teste { border-bottom: 3px solid #0284c7; }
            .fsf-step-pill.env-homol { border-bottom: 3px solid #d97706; }
            .fsf-step-pill.env-main { border-bottom: 3px solid #059669; }
            .fsf-step-pill.env-local { border-bottom: 3px solid #7c3aed; }

            /* PALCO DE ENSINO: 4 Máquinas da Squad (Monitores realistas) */
            .fsf-stage {
                background: linear-gradient(180deg, #f8fafc 0%, #eef2ff 100%);
                border: 1.5px solid #cbd5e1; border-radius: 16px; padding: 16px; margin-bottom: 14px;
            }
            .fsf-stage-label {
                font-size: 0.72rem; font-weight: 900; text-transform: uppercase; letter-spacing: 0.08em;
                color: #475569; margin-bottom: 8px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px;
            }
            .fsf-machines-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 11px; }
            @media (max-width: 1120px) { .fsf-machines-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
            @media (max-width: 620px) { .fsf-machines-grid { grid-template-columns: 1fr; } }

            .fsf-monitor {
                background: #ffffff; border: 2px solid #cbd5e1; border-radius: 13px; overflow: hidden;
                display: flex; flex-direction: column; transition: all 0.25s ease; opacity: 0.72;
                min-width: 0; box-sizing: border-box;
            }
            .fsf-monitor.active {
                opacity: 1; transform: translateY(-3px);
                box-shadow: 0 10px 26px rgba(15, 23, 42, 0.14);
            }
            .fsf-monitor.active.m-dev1 { border-color: #7c3aed; box-shadow: 0 10px 24px rgba(124, 58, 237, 0.22); }
            .fsf-monitor.active.m-dev2 { border-color: #4f46e5; box-shadow: 0 10px 24px rgba(79, 70, 229, 0.22); }
            .fsf-monitor.active.m-qa   { border-color: #0284c7; box-shadow: 0 10px 24px rgba(2, 132, 199, 0.22); }
            .fsf-monitor.active.m-popm { border-color: #d97706; box-shadow: 0 10px 24px rgba(217, 119, 6, 0.22); }
            .fsf-monitor.active.m-alert { border-color: #e11d48; box-shadow: 0 10px 24px rgba(225, 29, 72, 0.25); }

            .fsf-mon-bar {
                background: #1e293b; color: #f8fafc; padding: 7px 9px;
                display: flex; align-items: center; justify-content: space-between; gap: 5px;
            }
            .fsf-monitor.active.m-dev1 .fsf-mon-bar { background: linear-gradient(90deg, #5b21b6, #7c3aed); }
            .fsf-monitor.active.m-dev2 .fsf-mon-bar { background: linear-gradient(90deg, #3730a3, #4f46e5); }
            .fsf-monitor.active.m-qa .fsf-mon-bar   { background: linear-gradient(90deg, #075985, #0284c7); }
            .fsf-monitor.active.m-popm .fsf-mon-bar { background: linear-gradient(90deg, #92400e, #d97706); }
            .fsf-monitor.active.m-alert .fsf-mon-bar { background: linear-gradient(90deg, #9f1239, #e11d48); }

            .fsf-dots { display: flex; gap: 4px; align-items: center; }
            .fsf-dot { width: 7px; height: 7px; border-radius: 50%; display: inline-block; }
            .fsf-mon-name { font-size: 0.74rem; font-weight: 900; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            .fsf-live-pill {
                font-size: 0.6rem; font-weight: 900; text-transform: uppercase; letter-spacing: 0.04em;
                padding: 2px 6px; border-radius: 999px; background: rgba(255,255,255,0.2); color: #fff; white-space: nowrap;
            }
            .fsf-monitor.active .fsf-live-pill { background: #fef08a; color: #0f172a; animation: fsfPulse 1.4s infinite; }
            @keyframes fsfPulse {
                0%, 100% { transform: scale(1); opacity: 1; }
                50% { transform: scale(1.06); opacity: 0.85; }
            }

            .fsf-mon-screen {
                padding: 10px; display: flex; flex-direction: column; gap: 6px; flex: 1; min-width: 0;
            }
            .fsf-mon-app {
                font-size: 0.66rem; font-weight: 800; color: #64748b; display: flex; align-items: center; justify-content: space-between; gap: 4px;
            }
            .fsf-mon-terminal {
                background: #0f172a; color: #a5f3fc; font-family: ui-monospace, Menlo, Consolas, monospace;
                font-size: 0.67rem; line-height: 1.4; padding: 7px 8px; border-radius: 8px;
                white-space: pre-wrap; overflow-wrap: anywhere;
            }
            .fsf-mon-screen.browser-mode .fsf-mon-terminal {
                background: #f1f5f9; color: #0f172a; border: 1px solid #cbd5e1; font-family: 'Inter', 'Segoe UI', sans-serif;
            }
            .fsf-mon-action { font-size: 0.74rem; color: #1e293b; font-weight: 700; line-height: 1.4; }
            .fsf-mon-card-chip {
                margin-top: auto; font-size: 0.66rem; font-weight: 800; font-family: ui-monospace, monospace;
                padding: 3px 7px; border-radius: 6px; background: #eef2ff; color: #3730a3; border: 1px solid #c7d2fe;
                white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; box-sizing: border-box;
            }

            /* Faixa animada: PARA ONDE O CÓDIGO ESTÁ INDO AGORA? */
            .fsf-transfer-banner {
                margin: 12px 0; padding: 10px 14px; border-radius: 12px;
                background: linear-gradient(90deg, #0f172a 0%, #1e1b4b 50%, #0c4a6e 100%);
                color: #f8fafc; display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
                border: 1px solid rgba(129, 140, 248, 0.45);
            }
            .fsf-transfer-banner.bug { background: linear-gradient(90deg, #881337 0%, #be123c 100%); border-color: #fda4af; }
            .fsf-transfer-banner.hotfix { background: linear-gradient(90deg, #7c2d12 0%, #ea580c 100%); border-color: #fdba74; }
            .fsf-transfer-banner.coop { background: linear-gradient(90deg, #4c1d95 0%, #7c3aed 100%); border-color: #c4b5fd; }
            .fsf-transfer-flow {
                display: flex; align-items: center; gap: 8px; flex-wrap: wrap; font-size: 0.82rem; font-weight: 900;
            }
            .fsf-transfer-node {
                background: rgba(255,255,255,0.14); border: 1px solid rgba(255,255,255,0.28);
                padding: 4px 10px; border-radius: 8px; color: #ffffff;
            }
            .fsf-transfer-arrow {
                display: inline-flex; align-items: center; gap: 4px; color: #fde047; font-size: 0.82rem; font-weight: 900;
                animation: fsfSlide 1.3s ease-in-out infinite;
            }
            @keyframes fsfSlide {
                0%, 100% { transform: translateX(0); }
                50% { transform: translateX(4px); }
            }

            /* FILEIRA 2: 3 Servidores na Nuvem (TESTE · HOMOL · MAIN) */
            .fsf-servers-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 11px; }
            @media (max-width: 820px) { .fsf-servers-grid { grid-template-columns: 1fr; } }
            .fsf-server-box {
                background: #ffffff; border: 2px solid #cbd5e1; border-radius: 13px; padding: 11px 13px;
                display: flex; flex-direction: column; gap: 6px; transition: all 0.22s ease; opacity: 0.78;
                min-width: 0; overflow: hidden; box-sizing: border-box;
            }
            .fsf-server-box.active { opacity: 1; transform: translateY(-2px); box-shadow: 0 8px 22px rgba(15, 23, 42, 0.12); }
            .fsf-server-box.active.s-teste { border-color: #0284c7; background: #f0f9ff; }
            .fsf-server-box.active.s-homol { border-color: #d97706; background: #fffbeb; }
            .fsf-server-box.active.s-main  { border-color: #059669; background: #ecfdf5; }
            .fsf-server-box.active.s-alert { border-color: #e11d48; background: #fff1f2; }
            .fsf-server-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
            .fsf-server-title { font-size: 0.82rem; font-weight: 900; color: #0f172a; }
            .fsf-env-pill {
                font-size: 0.67rem; font-weight: 800; padding: 2px 8px; border-radius: 999px;
                font-family: ui-monospace, monospace; white-space: nowrap; max-width: 100%; overflow: hidden; text-overflow: ellipsis;
            }
            .fsf-env-url {
                font-size: 0.69rem; font-family: ui-monospace, monospace; color: #334155;
                background: rgba(15,23,42,0.06); padding: 4px 8px; border-radius: 6px;
                white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
            }

            .fsf-main-grid { display: grid; grid-template-columns: 5fr 7fr; gap: 14px; margin-bottom: 14px; }
            @media (max-width: 960px) { .fsf-main-grid { grid-template-columns: 1fr; } }
            .fsf-2col { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
            @media (max-width: 720px) { .fsf-2col { grid-template-columns: 1fr; } }

            .fsf-chip {
                display: inline-flex; align-items: center; gap: 5px; font-size: 0.74rem; font-weight: 800;
                padding: 4px 10px; border-radius: 8px; background: #f1f5f9; color: #1e293b; border: 1px solid #cbd5e1;
            }
            .fsf-code {
                background: #0f172a; color: #e2e8f0; border-radius: 12px; padding: 11px 13px;
                font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 0.74rem;
                line-height: 1.55; overflow-x: auto; white-space: pre-wrap; margin: 0;
            }
            .fsf-tag {
                display: inline-block; font-family: ui-monospace, monospace; font-size: 0.71rem; font-weight: 800;
                padding: 3px 8px; border-radius: 6px; border: 1px solid #c7d2fe; background: #eef2ff; color: #3730a3;
            }
            .fsf-tag.ok { border-color: #6ee7b7; background: #ecfdf5; color: #065f46; }
            .fsf-tag.warn { border-color: #fcd34d; background: #fffbeb; color: #92400e; }
            .fsf-tag.err { border-color: #fda4af; background: #fff1f2; color: #be123c; }

            .fsf-board { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 8px; margin-top: 12px; }
            @media (max-width: 1080px) { .fsf-board { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
            @media (max-width: 600px) { .fsf-board { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
            .fsf-col {
                background: #f8fafc; border: 1.5px solid #e2e8f0; border-radius: 12px; padding: 9px;
                min-height: 138px; display: flex; flex-direction: column; gap: 7px; transition: all 0.2s ease;
            }
            .fsf-col.active { background: #eff6ff; border-color: #4f46e5; box-shadow: 0 4px 16px rgba(79, 70, 229, 0.14); }
            .fsf-col.bug { background: #fff1f2; border-color: #e11d48; }
            .fsf-col-title { font-size: 0.67rem; font-weight: 900; text-transform: uppercase; letter-spacing: 0.04em; color: #475569; }
            .fsf-col.active .fsf-col-title { color: #1e3a8a; }
            .fsf-col.bug .fsf-col-title { color: #9f1239; }
            .fsf-wi-card {
                background: #fff; border: 1px solid #cbd5e1; border-left: 4px solid #4f46e5;
                border-radius: 9px; padding: 8px 9px; box-shadow: 0 4px 10px rgba(15, 23, 42, 0.08);
                display: flex; flex-direction: column; gap: 4px;
            }
            .fsf-wi-card.bug { border-left-color: #e11d48; }
            .fsf-wi-card.dev2 { border-left-color: #0d9488; background: #f0fdfa; opacity: 0.92; }
            .fsf-roles-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(310px, 1fr)); gap: 14px; }
            .fsf-table { width: 100%; border-collapse: collapse; font-size: 0.78rem; }
            .fsf-table th { text-align: left; padding: 9px 10px; background: #f1f5f9; color: #334155; font-weight: 800; border-bottom: 1.5px solid #cbd5e1; }
            .fsf-table td { padding: 9px 10px; border-bottom: 1px solid #e2e8f0; color: #1e293b; vertical-align: top; }
            .fsf-callout {
                border-radius: 11px; padding: 10px 13px; font-size: 0.79rem; line-height: 1.5;
                background: #f0f9ff; border: 1px solid #bae6fd; color: #0c4a6e;
            }
        `;
        document.head.appendChild(st);
    }

    const BOARD_COLS = [
        { id: 'new', name: '1. Discovery' },
        { id: 'ready', name: '2. Ready (DoR)' },
        { id: 'dev', name: '3. In Progress' },
        { id: 'review', name: '4. Code Review' },
        { id: 'teste', name: '5. Teste (QA)' },
        { id: 'homol', name: '6. Homol (PO/PM)' },
        { id: 'done', name: '7. Done (MAIN)' }
    ];

    const STEPS = [
        {
            num: '01', short: 'PO/PM: Cria Card', env: 'Estratégia', envClass: '',
            title: 'PO & PM criam o Épico e a User Story AB#1234 no Azure Boards',
            desc: 'Na máquina do PO & PM, nasce a demanda de negócio (Checkout Pix). Nenhuma branch é aberta ainda e os 3 servidores (TESTE, HOMOL e MAIN) continuam intactos na versão v2.3.0.',
            transfer: { from: '🧑‍💼🧭 Máquina PO & PM', arrow: 'cria card no', to: '📋 Azure Boards (1. Discovery)', note: 'Ainda sem código nem branch' },
            activeMachines: ['popm'], activeServers: [],
            machines: {
                dev1: { app: 'VS Code / Kiro', screen: 'branch: teste (v2.3.0)\nAguardando card em Ready...', action: 'Sem código novo ainda.', card: 'Aguardando próximo card' },
                dev2: { app: 'VS Code / Kiro', screen: 'branch: feat/AB#1235-webhook\nnpm test → ✅ 8/8 OK', action: 'Trabalhando no card AB#1235 em paralelo.', card: 'Card AB#1235 (em paralelo)' },
                qa:   { app: 'Navegador · Azure Boards', screen: 'Lendo Épico de Checkout Pix\nMapeando riscos iniciais...', action: 'Aguardando 3 Amigos para escrever cenários.', card: 'Sem teste pendente em TESTE' },
                popm: { app: 'Azure DevOps Boards', screen: '✨ Novo Card criado: AB#1234\n"Checkout Pix Instantâneo"\nPrioridade #1 do trimestre!', action: 'PM define objetivo + PO cria card AB#1234.', card: 'Card AB#1234 criado!' }
            },
            servers: {
                teste: { ver: 'v2.3.0', status: 'Estável. Nenhuma alteração ainda.' },
                homol: { ver: 'v2.3.0', status: 'Espelho fiel de Produção (v2.3.0).' },
                main:  { ver: 'v2.3.0', status: 'Produção no ar atendendo clientes.' }
            },
            whyMatters: 'Regra de ouro para ensinar à squad: NINGUÉM abre branch antes do card existir e estar claro no Azure Boards.',
            branch: 'Nenhuma branch aberta ainda', gitStage: 0,
            gitCmd: '# Sem comandos Git neste passo.\n# Foco 100% em clareza de negócio no card AB#1234 (Azure DevOps Boards).',
            kiroDesc: 'Kiro faz pré-análise de impacto no Azure Boards e aplica tag kiro:discovery.',
            tags: ['kiro:discovery', 'prio:q2'], boardCol: 'new', dev2Col: 'dev',
            boardReason: 'PO & PM criaram AB#1234 em 1. Discovery (enquanto Dev 2 segue em paralelo com AB#1235).'
        },
        {
            num: '02', short: '3 Amigos & Spec', env: 'Backlog (DoR)', envClass: '',
            title: 'PO + QA + Devs alinham critérios (BDD) e Kiro libera o card em Ready',
            desc: 'Em 15 minutos (3 Amigos), PO explica a regra, QA define os cenários de teste (feliz + erro + timeout) e o Kiro gera a Spec técnica. O card AB#1234 vai para 2. Ready (DoR) pronto para o Dev 1 puxar!',
            transfer: { from: '🧑‍💼 PO + 🛡️ QA + 💻 Devs', arrow: 'aprovam DoR →', to: '📋 Card AB#1234 em 2. Ready', note: 'Liberado para abrir branch!' },
            activeMachines: ['popm', 'qa'], activeServers: [],
            machines: {
                dev1: { app: 'Kiro IDE · Spec', screen: 'Lendo .kiro/specs/AB-1234/\nrequirements.md + design.md ✅', action: 'Tirando dúvidas técnicas nos 3 Amigos.', card: 'Pronto para puxar AB#1234' },
                dev2: { app: 'VS Code / Kiro', screen: 'branch: feat/AB#1235-webhook\nCodificando endpoint webhook...', action: 'Participou dos 3 Amigos e segue no AB#1235.', card: 'Card AB#1235 (In Progress)' },
                qa:   { app: 'Azure Boards · BDD', screen: 'Cenário 1: QR Code válido ✅\nCenário 2: Timeout Pix > 30s ✅\nCenário 3: Valor negativo ❌', action: 'Escreve cenários de teste ANTES do código!', card: 'BDD pronto para AB#1234' },
                popm: { app: 'Azure DevOps Boards', screen: '✅ Critérios de Aceite OK\n🏷️ Tag Kiro: #kiro:dor-ok\nMovido para 2. Ready (DoR)!', action: 'PO valida critérios e libera AB#1234 em Ready.', card: 'AB#1234 → 2. Ready (DoR)' }
            },
            servers: {
                teste: { ver: 'v2.3.0', status: 'Intacto na v2.3.0.' },
                homol: { ver: 'v2.3.0', status: 'Intacto na v2.3.0.' },
                main:  { ver: 'v2.3.0', status: 'Produção rodando v2.3.0.' }
            },
            whyMatters: 'Quando a QA ajuda a escrever os critérios antes do código, o Dev já programa prevendo os cenários de erro — menos retrabalho!',
            branch: 'main / homol / teste (v2.3.0)', gitStage: 0,
            gitCmd: '# Critérios BDD + Spec do Kiro anexados ao card AB#1234.\n# Agora o Dev 1 tem luz verde para criar a branch na máquina local.',
            kiroDesc: 'Kiro valida DoR automaticamente, gera Spec e aplica #kiro:dor-ok + #bdd:ready.',
            tags: ['kiro:dor-ok', 'bdd:ready'], boardCol: 'ready', dev2Col: 'dev',
            boardReason: 'PO + QA + Kiro validaram DoR e moveram AB#1234 para 2. Ready (DoR).'
        },
        {
            num: '03', short: 'Dev 1: Abre Branch', env: 'Máquina Local', envClass: 'env-local',
            title: '💻 Máquina do Dev 1: puxa o card AB#1234 e ABRE A BRANCH LOCAL',
            desc: 'Veja o momento exato de abrir branch! Na própria máquina, Dev 1 sincroniza a branch "teste" (base mais recente) e cria feat/AB#1234-checkout-pix. Tudo acontece SÓ no computador do Dev 1 — Dev 2 segue em paralelo em feat/AB#1235 sem nenhum conflito!',
            transfer: { from: '💻 Máquina Dev 1', arrow: 'abre branch saindo de teste →', to: '🌿 feat/AB#1234 (só no PC do Dev 1)', note: '100% isolado dos outros!' },
            activeMachines: ['dev1', 'dev2'], activeServers: [],
            machines: {
                dev1: { app: 'VS Code / Kiro · Terminal', screen: '$ git checkout teste\n$ git pull origin teste\n$ git checkout -b feat/AB#1234-checkout-pix\n🚀 Rodando em localhost:3000', action: 'Abriu branch do card AB#1234 e está codando!', card: '🌿 feat/AB#1234-checkout-pix' },
                dev2: { app: 'VS Code / Kiro · Terminal', screen: 'branch: feat/AB#1235-webhook\n🚀 Rodando em localhost:3000\n(isolado do Dev 1 — zero conflito!)', action: 'Codando outro card em paralelo na máquina dele!', card: '🌿 feat/AB#1235-webhook' },
                qa:   { app: 'Navegador · Planejamento', screen: 'Preparando massa de dados\npara testar Pix quando cair\nem teste.app.empresa.com', action: 'Aguardando deploy no servidor TESTE.', card: 'Aguardando AB#1234 em TESTE' },
                popm: { app: 'Azure DevOps Boards', screen: 'Acompanhando quadro ao vivo:\nAB#1234 → In Progress (Dev 1)\nAB#1235 → In Progress (Dev 2)', action: 'Vê no board que os 2 Devs estão atuando.', card: '2 cards em andamento' }
            },
            servers: {
                teste: { ver: 'v2.3.0', status: 'Não mudou — código do Dev 1 está só no notebook dele.' },
                homol: { ver: 'v2.3.0', status: 'Intacto na v2.3.0.' },
                main:  { ver: 'v2.3.0', status: 'Produção 100% protegida na v2.3.0.' }
            },
            whyMatters: 'Por que o nome da branch leva o número do card (AB#1234)? Porque assim o GitHub e o Azure Boards sabem exatamente qual código pertence a qual card!',
            branch: '💻 Local Dev 1: feat/AB#1234-checkout-pix', gitStage: 1,
            gitCmd: '# Executado na MÁQUINA LOCAL do Dev 1:\ngit checkout teste\ngit pull origin teste\ngit checkout -b feat/AB#1234-checkout-pix',
            kiroDesc: 'Kiro IDE identifica início da branch e move AB#1234 para 3. In Progress com tag #kiro:in-dev.',
            tags: ['kiro:in-dev', 'dev:1', 'branch:local'], boardCol: 'dev', dev2Col: 'dev',
            boardReason: 'Dev 1 abriu branch feat/AB#1234 → card movido para 3. In Progress.'
        },
        {
            num: '04', short: 'Dev 1: Commit & Push', env: 'Máquina Local', envClass: 'env-local',
            title: '💻 Máquina do Dev 1: testa local, COMMITA e envia (PUSH) pro GitHub',
            desc: 'Para onde vai o commit? Primeiro o commit salva a foto do código NA MÁQUINA DO DEV 1 (git commit). Depois, o "git push" envia essa branch feat/AB#1234 para o GitHub na nuvem — ainda SEM alterar teste, homol nem main!',
            transfer: { from: '💻 Máquina Dev 1 (git commit + push)', arrow: 'envia branch para →', to: '☁️ GitHub origin/feat/AB#1234', note: 'Servidores ainda intactos!' },
            activeMachines: ['dev1'], activeServers: [],
            machines: {
                dev1: { app: 'VS Code / Kiro · Terminal', screen: '$ npm test  → ✅ 12/12 unit OK\n$ git commit -m "feat(pix): QR Code AB#1234"\n$ git push -u origin feat/AB#1234-checkout-pix\n📤 Enviado para o GitHub!', action: 'Testou no localhost, commitou e deu push!', card: '📤 Push feito → GitHub' },
                dev2: { app: 'VS Code / Kiro', screen: 'branch: feat/AB#1235-webhook\nContinua codando sem impacto.', action: 'Nada muda na máquina do Dev 2.', card: '🌿 feat/AB#1235-webhook' },
                qa:   { app: 'Navegador · Playwright', screen: 'Script E2E de Checkout Pix\npronto para apontar para\nteste.app.empresa.com', action: 'Ainda aguardando merge em TESTE.', card: 'Aguardando deploy em TESTE' },
                popm: { app: 'Azure DevOps Boards', screen: '🔗 Commit linkado no card AB#1234\nautomaticamente pelo texto AB#1234!', action: 'Rastreabilidade automática no card.', card: 'Commit vinculado ao AB#1234' }
            },
            servers: {
                teste: { ver: 'v2.3.0', status: 'Ainda v2.3.0 (push foi para branch feat/*, não para teste!).' },
                homol: { ver: 'v2.3.0', status: 'Intacto na v2.3.0.' },
                main:  { ver: 'v2.3.0', status: 'Intacto na v2.3.0.' }
            },
            whyMatters: 'Diferença essencial para ensinar: COMMIT grava no seu computador; PUSH envia sua branch para o GitHub; mas NENHUM dos dois altera o servidor até passar pelo Pull Request!',
            branch: '☁️ GitHub: origin/feat/AB#1234-checkout-pix', gitStage: 2,
            gitCmd: '# 1) Testa na máquina local:\nnpm test\n# 2) Salva localmente (commit) citando AB#1234:\ngit add .\ngit commit -m "feat(pix): gerar QR Code Pix AB#1234"\n# 3) Sobe a branch isolada para o GitHub (push):\ngit push -u origin feat/AB#1234-checkout-pix',
            kiroDesc: 'O código "AB#1234" na mensagem do commit vincula o código ao card automaticamente.',
            tags: ['kiro:in-dev', 'unit:ok', 'pushed'], boardCol: 'dev', dev2Col: 'dev',
            boardReason: 'Commit vinculado ao card AB#1234; segue em 3. In Progress até abrir o Pull Request.'
        },
        {
            num: '05', short: 'Abre PR → TESTE', env: 'GitHub PR', envClass: 'env-teste',
            title: '🔀 Dev 1 abre PULL REQUEST (feat/AB#1234 → teste) + Robô valida CI',
            desc: 'Quando faz Pull Request? Assim que termina o card e dá push! Dev 1 abre PR no GitHub pedindo: "quero juntar feat/AB#1234 dentro da branch TESTE". Na hora, o GitHub Actions testa tudo sozinho (Lint, Build, Testes) e chama o Dev 2 para revisar!',
            transfer: { from: '☁️ PR #42 (feat/AB#1234 → teste)', arrow: '⚡ GitHub Actions valida + chama →', to: '💻 Máquina Dev 2 (Code Review)', note: 'Card anda para 4. Code Review' },
            activeMachines: ['dev1', 'dev2'], activeServers: [],
            machines: {
                dev1: { app: 'GitHub · Pull Request #42', screen: 'Abriu PR #42:\nbase: teste ← feat/AB#1234\n⚡ CI Actions: ✅ Lint ✅ Build ✅ Unit', action: 'Abriu PR mirando TESTE (nunca na MAIN!).', card: '🔀 PR #42 aberto → teste' },
                dev2: { app: 'GitHub · Notificação', screen: '🔔 Dev 1 pediu seu Review no PR #42\n"feat(pix): Checkout Pix AB#1234"\nChecks automáticos: ✅ Todos verdes', action: 'Recebeu alerta para revisar o código do Dev 1!', card: '👀 Revisar PR #42 do Dev 1' },
                qa:   { app: 'Azure Boards', screen: 'Vê AB#1234 entrar em\n4. Code Review — em breve\nvai cair em TESTE!', action: 'Sabe que o teste está quase chegando.', card: 'Próximo da fila de QA' },
                popm: { app: 'Azure DevOps Boards', screen: '⚡ Card AB#1234 andou sozinho\npara 4. Code Review (#kiro:pr-open)', action: 'Board atualizado sem ninguém arrastar card!', card: 'AB#1234 → 4. Code Review' }
            },
            servers: {
                teste: { ver: 'v2.3.0', status: 'Aguardando Dev 2 aprovar e mergear o PR #42.' },
                homol: { ver: 'v2.3.0', status: 'Intacto na v2.3.0.' },
                main:  { ver: 'v2.3.0', status: 'Intacto na v2.3.0.' }
            },
            whyMatters: 'O Pull Request é o "pedido formal de entrada". Se os testes automáticos do GitHub Actions falharem (vermelho ❌), o botão de Merge fica travado!',
            branch: 'PR #42: feat/AB#1234 → teste (CI ✅)', gitStage: 3,
            gitCmd: '# Dev 1 abre o Pull Request mirando a branch "teste":\ngh pr create --base teste --head feat/AB#1234-checkout-pix \\\n  --title "feat(pix): checkout Pix AB#1234"\n# ⚡ GitHub Actions roda Lint + Unit + Build → ✅ Verde!',
            kiroDesc: 'Kiro faz pré-revisão do PR contra a Spec, move AB#1234 → 4. Code Review e marca #kiro:pr-open.',
            tags: ['kiro:pr-open', 'ci:passing', 'target:teste'], boardCol: 'review', dev2Col: 'dev',
            boardReason: 'PR #42 aberto mirando "teste" → GitHub Actions moveu AB#1234 para 4. Code Review.'
        },
        {
            num: '06', short: 'Dev 2: Aprova & Merge', env: 'Code Review', envClass: 'env-local',
            title: '💻 Máquina do Dev 2: revisa o código do Dev 1, aprova e faz MERGE em TESTE',
            desc: 'Regra de 4 olhos: Dev 1 NUNCA aprova o próprio PR. Dev 2 lê as alterações no GitHub (e se quiser, baixa a branch na máquina dele para testar rodando), aprova e clica em Merge → o código entra oficialmente na branch TESTE!',
            transfer: { from: '💻 Máquina Dev 2 (Aprova PR #42)', arrow: 'Squash & Merge na branch →', to: '🧪 Branch TESTE no GitHub', note: 'Dispara deploy automático agora!' },
            activeMachines: ['dev2'], activeServers: ['teste'],
            machines: {
                dev1: { app: 'GitHub · PR #42', screen: '🎉 Dev 2 aprovou seu PR #42!\nBranch feat/AB#1234 mergeada\ne apagada automaticamente.', action: 'PR aprovado! Pode ajudar QA ou puxar outro card.', card: '✅ PR #42 mergeado em teste' },
                dev2: { app: 'GitHub · Code Review', screen: '👀 Leu diff + testes + segurança\n✅ Clicou em Approve\n🔀 Clicou em Squash & Merge → teste!', action: 'Revisou, aprovou e mergeou na branch TESTE!', card: '✅ Aprovou PR #42 do Dev 1' },
                qa:   { app: 'Slack / Teams', screen: '🔔 Aviso do GitHub Actions:\n"Deploy de AB#1234 iniciando\nno servidor TESTE..."', action: 'Preparando navegador para testar!', card: 'Deploy em andamento...' },
                popm: { app: 'Azure DevOps Boards', screen: 'Review aprovado (#review:approved)\nAguardando deploy em TESTE...', action: 'Transparência total do fluxo.', card: 'Review concluído ✅' }
            },
            servers: {
                teste: { ver: 'Deployando...', status: '⚡ Recebeu o Merge! GitHub Actions compilando e publicando agora.' },
                homol: { ver: 'v2.3.0', status: 'Protegido na v2.3.0 (código novo ainda não foi testado pela QA!).' },
                main:  { ver: 'v2.3.0', status: 'Produção intacta na v2.3.0.' }
            },
            whyMatters: 'Por que ter 2 Devs revisando um ao outro? Evita código "só na cabeça de uma pessoa" e pega erros sutis antes de chegar na QA.',
            branch: 'Merged em teste ✅', gitStage: 4,
            gitCmd: '# Se o Dev 2 quiser rodar o código do Dev 1 na máquina dele antes de aprovar:\ngit fetch origin && git checkout feat/AB#1234-checkout-pix\n# Tudo certo → No GitHub: Dev 2 clica em Approve ✅ + Squash & Merge → teste!',
            kiroDesc: 'Kiro registra aprovação de pares (#review:approved) e deleta a branch temporária feat/*.',
            tags: ['review:approved', 'merged:teste'], boardCol: 'review', dev2Col: 'dev',
            boardReason: 'Dev 2 aprovou e mergeou PR #42 em "teste". Pipeline de deploy iniciando...'
        },
        {
            num: '07', short: 'Actions → Servidor TESTE', env: 'Ambiente TESTE', envClass: 'env-teste',
            title: '⚡ GitHub Actions publica automaticamente no Servidor TESTE e avisa a QA',
            desc: 'Ninguém sobe arquivo manualmente por FTP ou copia pasta! O merge na branch "teste" aciona o GitHub Actions automaticamente, que publica a versão v2.4.0-test.1 em https://teste.app.empresa.com e move AB#1234 para 5. Teste (QA).',
            transfer: { from: '⚡ GitHub Actions (Automático)', arrow: 'publica versão v2.4.0-test.1 em →', to: '🧪 Servidor TESTE + 📋 Boards (5. Teste)', note: 'Pronto para a QA entrar!' },
            activeMachines: ['qa'], activeServers: ['teste'],
            machines: {
                dev1: { app: 'VS Code / Kiro', screen: '$ git checkout teste && git pull\nCódigo já publicado em TESTE!\n0 ação manual de deploy.', action: 'Disponível caso a QA encontre algum detalhe.', card: 'Acompanhando QA' },
                dev2: { app: 'VS Code / Kiro', screen: 'branch: feat/AB#1235-webhook\nAbrindo PR #43 do card dele!', action: 'Voltou para a entrega dele sem atrasos.', card: '🌿 feat/AB#1235 → abrindo PR' },
                qa:   { app: 'Navegador · teste.app.empresa.com', screen: '🔔 Card AB#1234 chegou em 5. Teste!\n🌐 Abrindo teste.app.empresa.com\nVersão no ar: v2.4.0-test.1 ✅', action: 'Recebeu o link pronto no servidor TESTE!', card: '🧪 Iniciando testes AB#1234' },
                popm: { app: 'Azure DevOps Boards', screen: '⚡ Card AB#1234 movido sozinho\npara 5. Teste (QA) + tag #env:teste', action: 'Sabe que já está nas mãos da QA.', card: 'AB#1234 → 5. Teste (QA)' }
            },
            servers: {
                teste: { ver: 'v2.4.0-test.1 ⚡', status: '✅ NO AR em teste.app.empresa.com! Aguardando testes da QA.' },
                homol: { ver: 'v2.3.0', status: 'Intacto na v2.3.0.' },
                main:  { ver: 'v2.3.0', status: 'Produção intacta na v2.3.0.' }
            },
            whyMatters: 'A mágica do CI/CD: o Dev só mergeia o PR aprovado — o robô do GitHub Actions compila, publica no servidor TESTE e avisa a QA em 2 minutos.',
            branch: 'teste (deployado em teste.app.empresa.com)', gitStage: 5,
            gitCmd: '# 100% automático pelo GitHub Actions após merge em "teste":\n1. Compila pacote v2.4.0-test.1\n2. Publica em https://teste.app.empresa.com ✅\n3. Move card AB#1234 no Azure Boards → "5. Teste (QA)" + tag #env:teste',
            kiroDesc: 'Kiro anexa link de teste no card AB#1234 e carimba #env:teste + #kiro:ready-qa.',
            tags: ['env:teste', 'kiro:ready-qa', 'v2.4.0-test.1'], boardCol: 'teste', dev2Col: 'review',
            boardReason: 'GitHub Actions publicou em teste.app.empresa.com e moveu AB#1234 para 5. Teste (QA).'
        },
        {
            num: '08', short: 'QA testa no TESTE', env: 'Ambiente TESTE', envClass: 'env-teste',
            title: '🛡️ Máquina da QA: valida no Servidor TESTE (sem precisar rodar código local!)',
            desc: 'Na máquina dela, a QA abre https://teste.app.empresa.com no navegador e roda testes automatizados (Playwright/Postman) apontando para TESTE. Ela NÃO compila nada! Se achar bug, clique no botão vermelho "🐛 Simular Bug em QA" acima!',
            transfer: { from: '🛡️ Máquina da QA (Navegador + E2E)', arrow: 'testa e aprova no →', to: '🧪 Servidor TESTE (#qa:approved ✅)', note: 'Gate de Qualidade vencido!' },
            activeMachines: ['qa'], activeServers: ['teste'],
            machines: {
                dev1: { app: 'Slack / Teams', screen: 'Acompanhando testes da QA...\nSe achar bug → cria fix/ local.\nSe passar → sobe para HOMOL!', action: 'De prontidão para apoiar a QA.', card: 'Aguardando veredito QA' },
                dev2: { app: 'GitHub · PR #43', screen: 'Card AB#1235 em Code Review\n(fluxo contínuo da squad!)', action: 'Seu card paralelo AB#1235 avança no board.', card: 'AB#1235 em Code Review' },
                qa:   { app: 'Navegador + Playwright', screen: '🌐 https://teste.app.empresa.com\n✅ Cenário feliz Pix OK\n✅ Timeout 30s tratado OK\n✅ 14/14 E2E verdes → #qa:approved!', action: 'Testou TUDO no servidor TESTE e aprovou!', card: '✅ AB#1234 Aprovado pela QA' },
                popm: { app: 'Azure DevOps Boards', screen: 'Evidências da QA anexadas!\n🏷️ Tag #qa:approved aplicada\nPronto para subir p/ HOMOL!', action: 'Vê que QA aprovou e HOMOL será atualizado.', card: 'QA aprovou AB#1234 ✅' }
            },
            servers: {
                teste: { ver: 'v2.4.0-test.1 ✅', status: '🛡️ Validado pela QA! 14/14 cenários BDD aprovados.' },
                homol: { ver: 'v2.3.0', status: 'Pronto para receber a promoção teste → homol.' },
                main:  { ver: 'v2.3.0', status: 'Produção segue intacta na v2.3.0.' }
            },
            whyMatters: 'Fica claro para toda a turma: Dev coda na Máquina Local; QA testa no Servidor TESTE já integrado; e nada sobe para HOMOL sem o selo #qa:approved!',
            branch: 'teste ✅ Aprovado pela QA', gitStage: 5,
            gitCmd: '# Executado na MÁQUINA DA QA apontando para o servidor de TESTE:\nBASE_URL=https://teste.app.empresa.com npx playwright test\n# ✅ 14/14 cenários aprovados → QA carimba #qa:approved no card AB#1234!',
            kiroDesc: 'Kiro registra evidências da QA no card e libera checklist de promoção para HOMOL.',
            tags: ['env:teste', 'qa:approved', 'e2e:pass'], boardCol: 'teste', dev2Col: 'review',
            boardReason: 'QA validou em teste.app.empresa.com e carimbou #qa:approved no card AB#1234.'
        },
        {
            num: '09', short: 'PR teste → HOMOL', env: 'Ambiente HOMOL', envClass: 'env-homol',
            title: '🟠 Promoção: PR (teste → homol) + Deploy automático em Homologação',
            desc: 'Agora que a QA aprovou, abre-se um Pull Request da branch "teste" para a branch "homol". Ao mergear, o GitHub Actions publica automaticamente em https://homol.app.empresa.com (espelho de produção) e move AB#1234 para 6. Homol (PO/PM)!',
            transfer: { from: '🧪 Branch TESTE (PR → homol)', arrow: '⚡ GitHub Actions promove para →', to: '🟠 Servidor HOMOL (homol.app.empresa.com)', note: 'Card vai para 6. Homol (PO/PM)' },
            activeMachines: ['dev1', 'popm'], activeServers: ['teste', 'homol'],
            machines: {
                dev1: { app: 'GitHub · PR de Release', screen: 'Abriu PR #48: teste → homol\nMerge aprovado → ⚡ Actions\npublicando em HOMOL!', action: 'Promoveu o código aprovado da QA para HOMOL.', card: '🔀 PR #48: teste → homol' },
                dev2: { app: 'VS Code / Kiro', screen: 'Pode seguir mergeando em TESTE\nsem atrapalhar o PO que vai\nhomologar em HOMOL!', action: 'Continua entregando sem bloquear HOMOL.', card: 'AB#1235 segue em TESTE' },
                qa:   { app: 'Azure Boards', screen: 'AB#1234 promovido para HOMOL!\nJá puxando AB#1235 do Dev 2\npara testar em TESTE!', action: 'Já começou a testar o card do Dev 2 em TESTE!', card: 'Testando AB#1235 em TESTE' },
                popm: { app: 'Slack / Teams · Boards', screen: '🔔 Aviso: v2.4.0-rc1 no ar em\n🌐 https://homol.app.empresa.com\nCard AB#1234 → 6. Homol (PO/PM)!', action: 'Receberam aviso para homologar em HOMOL!', card: '🟠 Pronto p/ Homologação' }
            },
            servers: {
                teste: { ver: 'v2.4.0-test.1', status: 'Código já promovido para HOMOL; livre para AB#1235.' },
                homol: { ver: 'v2.4.0-rc1 🟠', status: '✅ NO AR em homol.app.empresa.com (espelho de produção)!' },
                main:  { ver: 'v2.3.0', status: 'Produção aguarda aceite final de PO e PM.' }
            },
            whyMatters: 'Por que existe HOMOL separado de TESTE? Porque TESTE muda o tempo todo com novos merges dos Devs. HOMOL fica estável e idêntico à produção para PO e PM validarem com calma!',
            branch: 'PR #48: teste → homol (Deployed)', gitStage: 6,
            gitCmd: '# Promoção do código aprovado pela QA para Homologação:\ngh pr create --base homol --head teste --title "release: v2.4.0-rc1 → HOMOL"\n# Merge → ⚡ GitHub Actions publica em homol.app.empresa.com\n# e move AB#1234 para "6. Homol (PO/PM)"!',
            kiroDesc: 'Kiro gera Release Notes em linguagem de negócio e aplica tag #env:homol.',
            tags: ['env:homol', 'qa:approved', 'v2.4.0-rc1'], boardCol: 'homol', dev2Col: 'teste',
            boardReason: 'GitHub Actions publicou em homol.app.empresa.com e moveu AB#1234 para 6. Homol (PO/PM).'
        },
        {
            num: '10', short: 'PO & PM homologam', env: 'Ambiente HOMOL', envClass: 'env-homol',
            title: '🧑‍💼🧭 Máquina do PO & PM: Homologação (UAT) e Aceite para Produção',
            desc: 'Na máquina do PO & PM, eles abrem https://homol.app.empresa.com no navegador (sem instalar nada!). Testam o fluxo real como se fossem clientes, conferem textos, regras de negócio e dão o Aceite Formal (#po:accepted) que autoriza subir para a MAIN!',
            transfer: { from: '🧑‍💼🧭 Máquina PO & PM (Navegador)', arrow: 'validam e aprovam em →', to: '🟠 Servidor HOMOL (#po:accepted ✅)', note: 'Sinal verde para Produção!' },
            activeMachines: ['popm'], activeServers: ['homol'],
            machines: {
                dev1: { app: 'Slack / Teams', screen: 'Acompanhando homologação...\nTudo aprovado pelo PO/PM!\nPronto para abrir PR → MAIN.', action: 'Pronto para o PR final de Produção.', card: 'Aguardando Go-Live' },
                dev2: { app: 'VS Code / Kiro', screen: 'Apoiando QA nos testes\ndo card AB#1235 em TESTE.', action: 'Avançando a próxima entrega da squad.', card: 'AB#1235 em TESTE' },
                qa:   { app: 'Navegador · TESTE', screen: 'Validando AB#1235 em TESTE\ne apoiando dúvidas do PO.', action: 'Apoia PO se surgir dúvida de cenário.', card: 'Testando AB#1235' },
                popm: { app: 'Navegador · homol.app.empresa.com', screen: '🌐 https://homol.app.empresa.com\n✅ Jornada do cliente validada\n✅ Regras de Pix e recibo OK\n✅ PO carimba #po:accepted + Go-Live!', action: 'Validaram em HOMOL e aprovaram ida p/ Produção!', card: '✅ Aceite PO & PM aprovado!' }
            },
            servers: {
                teste: { ver: 'v2.4.0-test.2', status: 'Já recebendo testes do card AB#1235.' },
                homol: { ver: 'v2.4.0-rc1 ✅', status: '🧑‍💼 PO & PM validaram em homol.app.empresa.com → GO-LIVE!' },
                main:  { ver: 'v2.3.0', status: 'Autorizada a receber v2.4.0 via PR homol → main.' }
            },
            whyMatters: 'Se o PO ou cliente perceber que precisa mudar um texto ou regra, descobre aqui em HOMOL — antes de nenhum cliente real ver!',
            branch: 'homol ✅ Aceito por PO & PM', gitStage: 6,
            gitCmd: '# Na máquina do PO & PM (apenas navegador, sem Git):\n# 1) Acessam https://homol.app.empresa.com\n# 2) Validam todos os critérios da história AB#1234\n# 3) Registram #po:accepted no Azure Boards → libera PR para MAIN!',
            kiroDesc: 'Kiro confirma 4 aprovações obrigatórias cumpridas: CI + Dev 2 + QA + PO/PM.',
            tags: ['env:homol', 'qa:approved', 'po:accepted'], boardCol: 'homol', dev2Col: 'teste',
            boardReason: 'PO & PM aprovaram a homologação em homol.app.empresa.com (#po:accepted).'
        },
        {
            num: '11', short: 'PR homol → MAIN', env: 'PRODUÇÃO (MAIN)', envClass: 'env-main',
            title: '🚀 Promoção Final: PR (homol → main) + Deploy em Produção (v2.4.0)',
            desc: 'A branch MAIN é protegida com cadeado 🔒 — ninguém faz push direto nela! Abre-se PR homol → main. Ao aprovar, o GitHub Actions cria a versão v2.4.0, publica em https://app.empresa.com (Produção) e roda Smoke Tests automáticos!',
            transfer: { from: '🟠 Branch HOMOL (PR → main 🔒)', arrow: '⚡ GitHub Actions publica v2.4.0 em →', to: '🚀 Servidor MAIN (app.empresa.com)', note: 'Clientes reais já recebem!' },
            activeMachines: ['dev1', 'popm'], activeServers: ['homol', 'main'],
            machines: {
                dev1: { app: 'GitHub · PR #50 → MAIN', screen: 'PR #50: homol → main 🔒\n✅ Aprovação Release OK\n⚡ Deploy PROD + Smoke 200 OK!', action: 'Acompanha deploy automático em Produção.', card: '🚀 Release v2.4.0 publicada!' },
                dev2: { app: 'VS Code / Kiro', screen: 'Acompanhando logs de produção\njunto com o Dev 1 (15 min).', action: 'Monitora estabilidade inicial pós-deploy.', card: 'Monitorando v2.4.0' },
                qa:   { app: 'Monitoramento · Smoke', screen: '✅ Smoke Test automático OK\nCheckout Pix respondendo\nem 180ms em Produção!', action: 'Confirma saúde em Produção.', card: '✅ Smoke Test PROD OK' },
                popm: { app: 'Azure Boards · Comunicação', screen: '🚀 v2.4.0 no ar em app.empresa.com!\n⚡ Card AB#1234 movido sozinho\npara 7. Done (MAIN)!', action: 'Anunciam novidade para clientes e suporte!', card: '🎉 AB#1234 → 7. Done!' }
            },
            servers: {
                teste: { ver: 'v2.4.0-test.2', status: 'Seguindo com próximas entregas da squad.' },
                homol: { ver: 'v2.4.0-rc1', status: 'Promovido com sucesso para Produção.' },
                main:  { ver: 'v2.4.0 🚀', status: '✅ PRODUÇÃO NO AR em app.empresa.com! Clientes usando Pix!' }
            },
            whyMatters: 'Branch MAIN = espelho exato de Produção! Com tag imutável v2.4.0 e Smoke Test automático, se algo falhar o rollback volta para v2.3.0 em segundos.',
            branch: 'main 🔒 🏷️ v2.4.0 (PRODUÇÃO)', gitStage: 7,
            gitCmd: '# PR final para a branch protegida MAIN:\ngh pr create --base main --head homol --title "release: v2.4.0 (Checkout Pix AB#1234)"\n# Merge aprovado → ⚡ GitHub Actions:\n#   1) Cria tag v2.4.0 + Publica em https://app.empresa.com 🚀\n#   2) Smoke Test OK → Move AB#1234 para "7. Done (MAIN)"!',
            kiroDesc: 'Kiro gera Changelog v2.4.0, vincula tag de release ao card e aplica #kiro:released.',
            tags: ['env:prod', 'v2.4.0', 'kiro:released'], boardCol: 'done', dev2Col: 'teste',
            boardReason: 'Deploy em Produção (MAIN) + Smoke Test OK → GitHub Actions fechou AB#1234 em 7. Done!'
        },
        {
            num: '12', short: 'Done & Métricas', env: 'PRODUÇÃO (MAIN)', envClass: 'env-main',
            title: '✅ Ciclo Fechado: Rastreabilidade 100%, Métricas Reais & Próximo Card',
            desc: 'AB#1234 está em 7. Done (MAIN) com histórico completo: quem pediu (PM/PO), quem codou (Dev 1), quem revisou (Dev 2), quem testou (QA) e qual versão subiu (v2.4.0). E o card AB#1235 do Dev 2 já está quase chegando em HOMOL — fluxo contínuo!',
            transfer: { from: '🚀 Produção (app.empresa.com v2.4.0)', arrow: 'gera métricas reais para →', to: '🧑‍💼🧭 Máquina PO & PM (Outcome!)', note: 'Ciclo pronto para repetir!' },
            activeMachines: ['popm', 'dev1', 'dev2', 'qa'], activeServers: ['main'],
            machines: {
                dev1: { app: 'VS Code / Kiro', screen: '$ git checkout teste && git pull\nPronto para puxar o próximo\ncard de 2. Ready!', action: 'Inicia próximo ciclo de entrega.', card: 'Pronto p/ próximo card' },
                dev2: { app: 'GitHub · PR teste → homol', screen: 'Card AB#1235 aprovado pela QA!\nSubindo para HOMOL agora!', action: 'Sua entrega paralela já está indo p/ HOMOL!', card: 'AB#1235 → 6. Homol' },
                qa:   { app: 'Dashboard Qualidade', screen: '0 incidentes em Produção!\nAB#1235 aprovado → próximo\ncard na fila.', action: 'Monitora alertas e puxa próximo teste.', card: 'Qualidade 100% verde' },
                popm: { app: 'Dashboard Produto (PROD)', screen: '📈 Conversão Pix +18%!\n⏱️ Tempo de pagamento -42%\n📋 Card AB#1234 fechado em Done!', action: 'PM mede resultado real de negócio em Produção!', card: '🎯 Valor entregue medido!' }
            },
            servers: {
                teste: { ver: 'v2.4.1-test', status: 'Recebendo próximas features da sprint.' },
                homol: { ver: 'v2.4.0', status: 'Pronto para receber AB#1235.' },
                main:  { ver: 'v2.4.0 ✅', status: '🎯 Clientes reais usando Checkout Pix + métricas subindo!' }
            },
            whyMatters: 'Esse é o ritmo de uma squad de alta performance: entregas pequenas, seguras, automatizadas e sem caos entre máquinas locais e servidores.',
            branch: 'main 🔒 🏷️ v2.4.0 (estável)', gitStage: 7,
            gitCmd: '# Resumo da jornada completa:\n# 💻 Local Dev 1 (feat/*) → 🔀 PR (Dev 2) → 🧪 TESTE (QA) → 🟠 HOMOL (PO/PM) → 🚀 MAIN (Clientes)',
            kiroDesc: 'Kiro fecha governança da release v2.4.0 com 100% de rastreabilidade no Azure Boards.',
            tags: ['kiro:released', 'v2.4.0', 'done:verified'], boardCol: 'done', dev2Col: 'homol',
            boardReason: 'AB#1234 concluído em 7. Done (MAIN); AB#1235 do Dev 2 já avançando em 6. Homol!'
        }
    ];

    const BUG_QA_STEP = {
        num: '🐛', short: 'Bug em QA', env: 'LOOP DE BUG (TESTE)', envClass: '', isBug: true,
        title: '🔴 Desvio Real: QA achou um Bug no Servidor TESTE — o que cada máquina faz?',
        desc: 'No passo 08, a QA encontrou um bug em teste.app.empresa.com (timeout em Pix > R$ 5.000). A feature NÃO sobe para HOMOL nem MAIN! QA abre Bug AB#1299 → Dev 1 corrige na máquina local em nova branch fix/AB#1299 → Dev 2 revisa PR → Actions republica em TESTE → QA retesta!',
        transfer: { from: '🛡️ Máquina QA abre Bug AB#1299', arrow: 'devolve para →', to: '💻 Máquina Dev 1 (branch fix/AB#1299 → PR → TESTE)', note: 'HOMOL e MAIN 100% blindados!' },
        activeMachines: ['qa', 'dev1', 'dev2'], activeServers: ['teste'],
        machines: {
            dev1: { app: 'VS Code / Kiro · Terminal', screen: '$ git checkout teste && git pull\n$ git checkout -b fix/AB#1299-pix-timeout\n✅ Criou teste p/ bug + corrigiu\n📤 Push + PR → teste!', action: 'Cria branch fix/ local, corrige e abre novo PR!', card: '🐛 fix/AB#1299-pix-timeout' },
            dev2: { app: 'GitHub · Review Prioritário', screen: '⚡ Prioridade: revisando PR\nfix/AB#1299 do Dev 1\n✅ Aprovado → Merge em teste!', action: 'Revisa a correção com prioridade máxima!', card: '⚡ Revisando fix/AB#1299' },
            qa:   { app: 'Navegador · teste.app.empresa.com', screen: '🐛 Bug achado: Pix > R$ 5k\nAbriu Bug AB#1299 com print\nTag #bug:qa → bloqueou HOMOL!', action: 'Bloqueou ida p/ HOMOL e devolveu ao Dev 1!', card: '🐛 Bug AB#1299 aberto' },
            popm: { app: 'Azure DevOps Boards', screen: 'Card AB#1234 voltou de\n5. Teste → 3. In Progress\n(HOMOL e MAIN nem sentiram!)', action: 'Vê transparência do retrabalho no board.', card: '⚠️ Aguardando correção' }
        },
        servers: {
            teste: { ver: 'v2.4.0-test.1 🔴', status: '🐛 Bug detectado pela QA! Receberá re-deploy após fix/AB#1299.' },
            homol: { ver: 'v2.3.0 🛡️', status: '100% BLINDADO — não recebeu o bug!' },
            main:  { ver: 'v2.3.0 🛡️', status: '100% BLINDADO — clientes nem ficaram sabendo!' }
        },
        whyMatters: 'É para ISSO que existe o Servidor TESTE: deixar a QA pegar o bug antes de chegar no PO (HOMOL) ou nos clientes (MAIN)!',
        branch: 'fix/AB#1299-pix-timeout → PR → teste', gitStage: 5,
        gitCmd: '# Na MÁQUINA LOCAL do Dev 1:\ngit checkout teste && git pull origin teste\ngit checkout -b fix/AB#1299-pix-timeout\ngit commit -m "fix(pix): tratar timeout acima de 5k AB#1299"\ngit push -u origin fix/AB#1299-pix-timeout\n# Novo PR → Dev 2 aprova → Actions re-deploya em TESTE → QA retesta ✅',
        kiroDesc: 'Kiro vincula Bug AB#1299 ao AB#1234, marca #bug:qa e exige teste unitário de regressão.',
        tags: ['bug:qa', 'rework:teste', 'fix:AB#1299'], boardCol: 'dev', dev2Col: 'review',
        boardReason: 'QA abriu Bug AB#1299 → AB#1234 voltou de 5. Teste (QA) para 3. In Progress (Dev 1).'
    };

    const HOTFIX_STEP = {
        num: '🚒', short: 'Hotfix PROD', env: 'EMERGÊNCIA (MAIN)', envClass: '', isHotfix: true,
        title: '🚒 Emergência em Produção (MAIN): como corrigir SEM subir código inacabado?',
        desc: 'Deu erro grave na MAIN hoje, mas a branch TESTE já tem várias features inacabadas! NUNCA suba a branch TESTE inteira! Dev 1 cria branch hotfix/AB#1305 saindo DIRETO da MAIN → Dev 2 faz fast review → QA valida → sobe direto pra MAIN (v2.4.1) → e faz back-merge em HOMOL e TESTE!',
        transfer: { from: '🚀 MAIN → 💻 Dev 1 (hotfix/AB#1305)', arrow: 'correção cirúrgica →', to: '🚀 MAIN (v2.4.1) + 🔄 Back-merge em HOMOL & TESTE', note: 'Sem subir features inacabadas!' },
        activeMachines: ['dev1', 'dev2', 'qa', 'popm'], activeServers: ['main', 'homol', 'teste'],
        machines: {
            dev1: { app: 'VS Code / Kiro · Emergência', screen: '$ git checkout main && git pull\n$ git checkout -b hotfix/AB#1305\n(saiu DIRETO da main!)\n📤 Push + PR direto → main!', action: 'Saiu direto da MAIN e fez fix cirúrgico!', card: '🚒 hotfix/AB#1305 (da MAIN)' },
            dev2: { app: 'GitHub · Fast Review', screen: '⚡ Revisão emergencial P0\nConfere que só mexeu no erro\n✅ Aprovado → Merge em MAIN!', action: 'Garantiu revisão rápida sem quebrar nada.', card: '⚡ Fast Review Hotfix OK' },
            qa:   { app: 'Navegador · Validação P0', screen: '✅ Reproduziu erro 500\n✅ Validou correção v2.4.1\n✅ Smoke Test em PROD verde!', action: 'Validou a correção de emergência!', card: '✅ Hotfix validado' },
            popm: { app: 'Comunicação · Boards', screen: '🚨 Incidente P0 priorizado\n✅ v2.4.1 no ar em minutos!\n🔄 Back-merge sincronizado.', action: 'Autorizou prioridade P0 e comunicou clientes.', card: '🚒 Hotfix P0 resolvido!' }
        },
        servers: {
            teste: { ver: 'Back-merge 🔄', status: 'Recebe v2.4.1 de volta para o bug nunca mais voltar!' },
            homol: { ver: 'Back-merge 🔄', status: 'Sincronizado com v2.4.1.' },
            main:  { ver: 'v2.4.1 🚒✅', status: 'Correção cirúrgica no ar em app.empresa.com!' }
        },
        whyMatters: 'Por que o Back-merge (MAIN → HOMOL → TESTE) é obrigatório? Porque se esquecer, semana que vem quando subirem HOMOL → MAIN o bug antigo volta para produção!',
        branch: 'main → hotfix/AB#1305 → main (v2.4.1)', gitStage: 7,
        gitCmd: '# 1) Sair DIRETO da main (nunca da teste!):\ngit checkout main && git pull origin main\ngit checkout -b hotfix/AB#1305-pix-500\n# 2) Corrigir + Commit + Push + PR mirando MAIN:\ngit commit -m "fix(hotfix): corrigir erro 500 Pix AB#1305"\ngit push -u origin hotfix/AB#1305-pix-500\n# 3) Deploy v2.4.1 em MAIN + Back-merge automático para homol e teste!',
        kiroDesc: 'Kiro carimba #hotfix:p0, registra incidente e garante back-merge em homol e teste.',
        tags: ['hotfix:p0', 'v2.4.1', 'back-merge:ok'], boardCol: 'done', dev2Col: 'teste',
        boardReason: 'Hotfix AB#1305 publicado direto em MAIN (v2.4.1) e sincronizado de volta em homol e teste.'
    };

    const COOP_PR_STEP = {
        num: '🤝', short: '4 Cards no PR', env: 'PR CONJUNTO (DRAFT)', envClass: '', isCoop: true,
        title: '🤝 Cenário Real: Dev 1 abre Draft PR → Dev 2 PUXA o código do Dev 1 (git pull), continua e só aí vão p/ Merge',
        desc: 'SIM! Antes de continuar ou subir o código dele, o Dev 2 PRECISA atualizar a máquina dele com o que o Dev 1 fez (git pull)! Assim o Dev 2 recebe o Banco + API (AB#1234+35) do Dev 1 na máquina local, consegue construir e testar a Tela + Webhook (AB#1236+37) em cima do código já atualizado, resolve qualquer conflito local e dá git push → o PR #45 se atualiza com os 4 cards integrados e só então sai de Draft para o Merge em TESTE!',
        transfer: { from: '💻 Dev 1 (push Draft PR #45) ➜ 💻 Dev 2 (git pull + continua AB#1236+37)', arrow: 'atualiza PR #45 com 4 cards →', to: '🧪 Merge Único na Branch TESTE', note: 'Dev 2 SEMPRE dá git pull do Dev 1 antes de push e merge!' },
        activeMachines: ['dev1', 'dev2'], activeServers: ['teste'],
        machines: {
            dev1: { app: 'VS Code · Draft PR #45', screen: 'branch: feat/pix-completo\n✅ Commitou AB#1234 (Banco) + AB#1235 (API)\n📤 git push + abriu PR #45 (DRAFT)\n⏳ Avisou Dev 2: "pode puxar e continuar!"', action: 'Subiu a base (Banco+API) em Draft PR e avisou Dev 2.', card: '📝 Draft PR #45 (AB#1234+1235)' },
            dev2: { app: 'VS Code · Atualiza & Continua', screen: '1) $ git pull origin feat/pix-completo\n   ⬇️ Trouxe Banco+API do Dev 1 p/ o PC!\n2) Testa tudo junto em localhost:3000\n3) Commit AB#1236+37 + git push → PR #45!', action: 'PUXOU o do Dev 1 (git pull), testou junto e deu push!', card: '🔄 Pull do Dev 1 + Push AB#1236+37' },
            qa:   { app: 'Azure Boards · Fila QA', screen: 'Vê PR #45 em modo DRAFT.\nAguarda Dev 2 atualizar, testar\ne tirarem de Draft → Merge em TESTE!', action: 'Recebe os 4 cards funcionando juntos em TESTE.', card: 'Aguardando pacote dos 4 cards' },
            popm: { app: 'Azure DevOps Boards', screen: '🔗 4 cards no mesmo PR #45:\nAB#1234 · AB#1235 · AB#1236 · AB#1237\n🏷️ Tag: #draft-pr #entrega-conjunta', action: 'Vê que os 4 cards sobem integrados sem quebrar nada.', card: '4 cards vinculados ao PR #45' }
        },
        servers: {
            teste: { ver: 'Aguardando Merge', status: '🔒 Protegido enquanto PR #45 está em DRAFT. Só recebe o merge depois que Dev 2 der pull, somar os cards dele e o CI passar!' },
            homol: { ver: 'v2.3.0 🛡️', status: 'Intacto na v2.3.0.' },
            main:  { ver: 'v2.3.0 🛡️', status: 'Produção intacta na v2.3.0.' }
        },
        whyMatters: 'Regra vital do Git: o Dev 2 SEMPRE precisa dar "git pull" para trazer o que o Dev 1 fez antes de continuar/dar push — tanto para a tela dele já rodar em cima da API do Dev 1 quanto porque o próprio Git bloqueia o push se o Dev 2 estiver desatualizado! (E quando o time amadurecer, pode usar Feature Flag para subir 1 card por PR pequeno.)',
        branch: 'Draft PR #45: Dev 1 → Dev 2 (git pull + push) → teste', gitStage: 3,
        gitCmd: '# PASSO A (Máquina Dev 1): sobe Banco+API e abre PR como DRAFT (merge bloqueado):\ngit checkout -b feat/pix-completo && git push -u origin feat/pix-completo\ngh pr create --draft --base teste --title "feat(pix): AB#1234 AB#1235 AB#1236 AB#1237"\n\n# PASSO B (Máquina Dev 2): PRIMEIRO atualiza com o código do Dev 1 (obrigatório!):\ngit fetch origin && git checkout feat/pix-completo && git pull origin feat/pix-completo\n# Agora Dev 2 já tem o código do Dev 1 no PC! Finaliza Tela+Webhook, testa tudo junto e sobe:\ngit commit -m "feat(pix): tela e webhook AB#1236 AB#1237" && git push\n\n# PASSO C: PR #45 atualiza sozinho com os 4 cards → Tira de Draft → CI ✅ → Merge em TESTE!',
        kiroDesc: 'Kiro vincula os 4 cards (AB#1234, AB#1235, AB#1236, AB#1237) ao PR #45 e valida que Dev 2 sincronizou antes do Merge.',
        tags: ['draft-pr', 'git-pull-sync', '4-cards-juntos'], boardCol: 'review', dev2Col: 'review',
        boardReason: 'Dev 1 abriu Draft PR #45 → Dev 2 puxou (git pull), adicionou AB#1236+37 e os 4 cards vão juntos ao Merge!'
    };

    const ENV_MATRIX = [
        {
            icon: '💻', name: 'Máquina Local (Dev 1 e Dev 2)', branch: 'feat/AB#xxxx ou fix/AB#xxxx', color: '#7c3aed',
            url: 'http://localhost:3000', db: 'Banco Local / Docker / Mock',
            who: 'Apenas o próprio Dev (Dev 1 na máquina dele, Dev 2 na máquina dele)',
            purpose: 'Bancada individual de trabalho. Cada Dev cria uma branch curta a partir de "teste", codifica, roda testes unitários e experimenta sem impactar ninguém.',
            never: 'NUNCA commitar direto em teste, homol ou main; nunca subir senhas reais (.env) no Git.'
        },
        {
            icon: '🧪', name: 'Ambiente TESTE (Dev/QA)', branch: 'teste (ou develop)', color: '#0284c7',
            url: 'https://teste.app.empresa.com', db: 'Banco de Testes (dados sintéticos)',
            who: 'QA (principal usuária na máquina dela via navegador/Playwright) + Devs integrando código',
            purpose: 'Primeiro ambiente compartilhado na nuvem! Recebe deploy automático do GitHub Actions a cada PR aprovado pelos Devs. É aqui que a QA quebra o sistema e valida BDD.',
            never: 'NUNCA pedir para a QA compilar o projeto na máquina dela para testar — ela testa sempre na URL oficial de TESTE!'
        },
        {
            icon: '🟠', name: 'Ambiente HOMOL (Homologação / UAT)', branch: 'homol (ou release/staging)', color: '#d97706',
            url: 'https://homol.app.empresa.com', db: 'Espelho anonimizado de Produção',
            who: 'PO (Aceite de Negócio), PM (Validação de Jornada) e Stakeholders convidados',
            purpose: 'Ambiente estável e idêntico à Produção! Só recebe código que JÁ passou por Code Review + QA em TESTE (via PR teste → homol). Serve para homologação segura antes do Go-Live.',
            never: 'NUNCA fazer deploy direto de código sem QA em HOMOL — isso destrói a confiança do PO e da área de negócio.'
        },
        {
            icon: '🚀', name: 'Ambiente MAIN (Produção)', branch: 'main (Protegida 🔒)', color: '#059669',
            url: 'https://app.empresa.com', db: 'Banco Real de Produção (Clientes)',
            who: 'Clientes Finais! (Deploy 100% via GitHub Actions após PR homol → main + tag vX.Y.Z)',
            purpose: 'Versão oficial no ar. Cada merge na main gera uma Release Tag (ex: v2.4.0), dispara deploy automatizado + Smoke Tests e move o card para Done no Azure Boards.',
            never: 'NUNCA liberar git push direto na main e NUNCA subir código para main sem passar por homol (exceto Hotfix P0 com revisão!).'
        }
    ];

    const ROLES = [
        { icon: '🧭', name: 'PM — Product Manager', color: '#7c3aed', owns: 'O QUÊ construir, POR QUÊ e se gerou valor', envs: 'Discovery → HOMOL (Go-Live) → MAIN (Métricas)',
          does: ['Define estratégia, OKRs e Épicos no Azure DevOps.', 'Valida aderência de negócio em HOMOL antes do Go-Live.', 'Autoriza janela de publicação em MAIN e mede métricas reais pós-deploy.'],
          not: 'Não escreve código, não aprova PR técnico nem testa na máquina do Dev.' },
        { icon: '🧑‍💼', name: 'PO — Product Owner', color: '#2563eb', owns: 'Backlog priorizado, User Stories e Aceite (UAT)', envs: 'Backlog (DoR) → HOMOL (Aceite PO)',
          does: ['Quebra Épicos em User Stories pequenas com Critérios de Aceite.', 'Acessa homol.app.empresa.com para fazer a Homologação (UAT).', 'Dá o aceite formal (po:accepted) que destrava o PR homol → main.'],
          not: 'Não muda escopo com PR já aberto nem testa em ambiente instável de TESTE.' },
        { icon: '💻', name: 'Dev 1 — Desenvolvedor(a)', color: '#059669', owns: 'Feature Branch Local, Testes Unitários e PR', envs: 'Máquina Local → PR → TESTE',
          does: ['Cria branch feat/AB#1234 na máquina local saindo de "teste".', 'Testa em localhost:3000, faz push e abre PR mirando "teste".', 'Corrige bugs que a QA encontrar criando branch fix/ local + novo PR.'],
          not: 'Nunca dá merge no próprio PR e nunca faz push direto em teste, homol ou main.' },
        { icon: '💻', name: 'Dev 2 — Desenvolvedor(a)', color: '#0d9488', owns: 'Entrega Paralela + Code Review (4 olhos)', envs: 'Máquina Local (feat paralela) → Review PR',
          does: ['Desenvolve outra história (AB#1235) em paralelo na própria máquina sem conflito.', 'Revisa o PR do Dev 1 no GitHub (ou puxa a branch localmente p/ testar).', 'Aprova o PR e faz Squash & Merge em "teste", disparando o deploy p/ QA.'],
          not: 'Não carimba "LGTM" sem ler testes, segurança e critérios da história.' },
        { icon: '🛡️', name: 'QA — Quality Assurance', color: '#d97706', owns: 'BDD (Shift-Left) + Gate do Ambiente TESTE', envs: '3 Amigos → Ambiente TESTE (URL/E2E)',
          does: ['Define cenários BDD antes do Dev codar.', 'Na máquina dela, testa em teste.app.empresa.com (navegador + Playwright/Postman) sem compilar código.', 'Aprova ida para HOMOL (qa:approved) ou abre Bug AB#xxxx devolvendo ao Dev.'],
          not: 'Não precisa rodar ambiente local do Dev e não deixa bug conhecido subir para HOMOL.' },
        { icon: '🤖', name: 'Kiro AI + GitHub Actions', color: '#4f46e5', owns: 'Specs, Automação CI/CD, Tags e Azure Boards', envs: 'Transversal: Local · TESTE · HOMOL · MAIN',
          does: ['Gera Spec (.kiro/specs), valida DoR e faz revisão assistida do PR.', 'Deploy automático em teste, homol e main conforme o merge da branch.', 'Move cards no Azure Boards e aplica tags (env:teste, env:homol, v2.4.0) automaticamente.'],
          not: 'Não substitui o julgamento humano do Code Review (Dev 2), QA ou Aceite (PO).' }
    ];

    function buildGitSvg(stage, isBug, isHotfix) {
        const yMain = 30, yHomol = 72, yTeste = 114, yFeat = 156;
        const on = (n) => stage >= n;
        const stroke = (cond, col) => cond ? col : '#cbd5e1';
        const op = (cond) => cond ? '1' : '0.35';
        return `
        <svg viewBox="0 0 780 188" style="width:100%;height:auto;display:block;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;">
            <text x="12" y="${yMain+4}" font-size="11" font-weight="900" fill="#059669" font-family="ui-monospace,monospace">main (PROD)</text>
            <text x="12" y="${yHomol+4}" font-size="11" font-weight="900" fill="#d97706" font-family="ui-monospace,monospace">homol (PO/PM)</text>
            <text x="12" y="${yTeste+4}" font-size="11" font-weight="900" fill="#0284c7" font-family="ui-monospace,monospace">teste (QA)</text>
            <text x="12" y="${yFeat+4}" font-size="11" font-weight="900" fill="#7c3aed" font-family="ui-monospace,monospace">feat (Local)</text>

            <line x1="122" y1="${yMain}" x2="758" y2="${yMain}" stroke="#a7f3d0" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="122" y1="${yHomol}" x2="758" y2="${yHomol}" stroke="#fde68a" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="122" y1="${yTeste}" x2="758" y2="${yTeste}" stroke="#bae6fd" stroke-width="3.5" stroke-linecap="round"/>

            <circle cx="142" cy="${yMain}" r="6.5" fill="#059669"/>
            <circle cx="142" cy="${yHomol}" r="6.5" fill="#d97706"/>
            <circle cx="142" cy="${yTeste}" r="6.5" fill="#0284c7"/>
            <text x="142" y="15" text-anchor="middle" font-size="9.5" font-weight="800" fill="#475569">v2.3.0</text>

            <path d="M 142 ${yTeste} C 172 ${yTeste}, 178 ${yFeat}, 212 ${yFeat}" fill="none" stroke="${stroke(on(1),'#7c3aed')}" stroke-width="3" opacity="${op(on(1))}"/>
            <line x1="212" y1="${yFeat}" x2="368" y2="${yFeat}" stroke="${stroke(on(2),'#7c3aed')}" stroke-width="3" opacity="${op(on(2))}"/>
            <circle cx="212" cy="${yFeat}" r="6.5" fill="${stroke(on(1),'#7c3aed')}"/>
            <text x="212" y="177" text-anchor="middle" font-size="9.5" font-weight="800" fill="${on(1)?'#6d28d9':'#94a3b8'}">Abre Branch</text>

            <circle cx="292" cy="${yFeat}" r="6.5" fill="${stroke(on(2),'#7c3aed')}"/>
            <text x="292" y="177" text-anchor="middle" font-size="9.5" font-weight="800" fill="${on(2)?'#6d28d9':'#94a3b8'}">Commit &amp; Push</text>

            <circle cx="368" cy="${yFeat}" r="6.5" fill="${stroke(on(3),'#6366f1')}"/>
            <text x="368" y="177" text-anchor="middle" font-size="9.5" font-weight="800" fill="${on(3)?'#4f46e5':'#94a3b8'}">PR + CI</text>

            <path d="M 368 ${yFeat} C 402 ${yFeat}, 408 ${yTeste}, 442 ${yTeste}" fill="none" stroke="${stroke(on(4),'#0284c7')}" stroke-width="3.2" stroke-dasharray="${on(4)?'0':'4 4'}" opacity="${op(on(3))}"/>
            <circle cx="442" cy="${yTeste}" r="7.5" fill="${stroke(on(4),'#0284c7')}"/>
            <text x="442" y="136" text-anchor="middle" font-size="9.5" font-weight="800" fill="${on(4)?'#0369a1':'#94a3b8'}">Merge + QA</text>

            ${isBug ? `
                <path d="M 442 ${yTeste} C 470 150, 496 160, 522 ${yTeste}" fill="none" stroke="#e11d48" stroke-width="3" stroke-dasharray="4 3"/>
                <circle cx="482" cy="154" r="6.5" fill="#e11d48"/>
                <text x="495" y="177" text-anchor="middle" font-size="9.5" font-weight="900" fill="#be123c">🐛 fix/AB#1299 → re-deploy</text>
            ` : ''}

            <path d="M 442 ${yTeste} C 488 ${yTeste}, 498 ${yHomol}, 548 ${yHomol}" fill="none" stroke="${stroke(on(6) && !isBug,'#d97706')}" stroke-width="3.2" stroke-dasharray="${on(6) && !isBug?'0':'4 4'}" opacity="${op(on(5))}"/>
            <circle cx="548" cy="${yHomol}" r="7.5" fill="${stroke(on(6) && !isBug,'#d97706')}"/>
            <text x="548" y="94" text-anchor="middle" font-size="9.5" font-weight="800" fill="${on(6) && !isBug?'#b45309':'#94a3b8'}">HOMOL (PO/PM)</text>

            <path d="M 548 ${yHomol} C 592 ${yHomol}, 602 ${yMain}, 652 ${yMain}" fill="none" stroke="${stroke(on(7) && !isBug,'#059669')}" stroke-width="3.5" stroke-dasharray="${on(7) && !isBug?'0':'4 4'}" opacity="${op(on(6))}"/>
            <circle cx="652" cy="${yMain}" r="8.5" fill="${stroke(on(7) && !isBug,'#059669')}"/>
            <text x="652" y="15" text-anchor="middle" font-size="9.5" font-weight="900" fill="${on(7) && !isBug?'#047857':'#94a3b8'}">🚀 v2.4.0 PROD</text>

            ${isHotfix ? `
                <path d="M 652 ${yMain} Q 688 10, 720 ${yMain}" fill="none" stroke="#ea580c" stroke-width="3"/>
                <circle cx="720" cy="${yMain}" r="7.5" fill="#ea580c"/>
                <path d="M 720 ${yMain} L 720 ${yTeste}" fill="none" stroke="#ea580c" stroke-width="2.2" stroke-dasharray="3 3"/>
                <circle cx="720" cy="${yHomol}" r="4.5" fill="#ea580c"/>
                <circle cx="720" cy="${yTeste}" r="4.5" fill="#ea580c"/>
                <text x="768" y="136" text-anchor="end" font-size="9.5" font-weight="900" fill="#c2410c">🚒 v2.4.1 + back-merge</text>
            ` : ''}
        </svg>`;
    }

    function renderWorkstationStage(step) {
        const m = step.machines;
        const sv = step.servers;
        const isM = (k) => step.activeMachines.includes(k);
        const isS = (k) => step.activeServers.includes(k);
        const alertM = (k) => (step.isBug && (k === 'dev1' || k === 'qa')) || (step.isHotfix && k === 'dev1') ? 'm-alert' : '';
        const alertS = (k) => (step.isBug && k === 'teste') || (step.isHotfix && k === 'main') ? 's-alert' : '';

        const renderMonitor = (key, title, themeClass, isBrowser) => {
            const data = m[key];
            const active = isM(key);
            return `
                <div class="fsf-monitor ${active ? 'active ' + themeClass + ' ' + alertM(key) : ''}">
                    <div class="fsf-mon-bar">
                        <div style="display:flex;align-items:center;gap:6px;min-width:0;">
                            <div class="fsf-dots">
                                <span class="fsf-dot" style="background:#f87171;"></span>
                                <span class="fsf-dot" style="background:#fbbf24;"></span>
                                <span class="fsf-dot" style="background:#34d399;"></span>
                            </div>
                            <span class="fsf-mon-name">${title}</span>
                        </div>
                        <span class="fsf-live-pill">${active ? '● ATIVO' : 'em espera'}</span>
                    </div>
                    <div class="fsf-mon-screen ${isBrowser ? 'browser-mode' : ''}">
                        <div class="fsf-mon-app">
                            <span>${data.app}</span>
                        </div>
                        <div class="fsf-mon-terminal">${data.screen}</div>
                        <div class="fsf-mon-action">${data.action}</div>
                        <div class="fsf-mon-card-chip" title="${data.card}">${data.card}</div>
                    </div>
                </div>
            `;
        };

        return `
            <div class="fsf-stage">
                <div class="fsf-stage-label">
                    <span>🖥️ 1. AS 4 MÁQUINAS DA SQUAD (O que aparece na tela de cada pessoa agora)</span>
                    <span style="font-size:0.7rem;color:#4f46e5;">2 Máquinas de Dev · 1 Máquina de QA · 1 Máquina de PO &amp; PM</span>
                </div>
                <div class="fsf-machines-grid">
                    ${renderMonitor('dev1', '💻 Dev 1', 'm-dev1', false)}
                    ${renderMonitor('dev2', '💻 Dev 2', 'm-dev2', false)}
                    ${renderMonitor('qa',   '🛡️ QA', 'm-qa', true)}
                    ${renderMonitor('popm', '🧑‍💼 PO & PM', 'm-popm', true)}
                </div>

                <div class="fsf-transfer-banner ${step.isBug ? 'bug' : (step.isHotfix ? 'hotfix' : (step.isCoop ? 'coop' : ''))}">
                    <div class="fsf-transfer-flow">
                        <span style="font-size:0.7rem;text-transform:uppercase;letter-spacing:0.06em;color:#cbd5e1;">MOVIMENTO AGORA:</span>
                        <span class="fsf-transfer-node">${step.transfer.from}</span>
                        <span class="fsf-transfer-arrow">➜ ${step.transfer.arrow.replace(/\s*→\s*$/g, '')} ➜</span>
                        <span class="fsf-transfer-node">${step.transfer.to}</span>
                    </div>
                    <span style="font-size:0.75rem;font-weight:800;color:#fde68a;">💡 ${step.transfer.note}</span>
                </div>

                <div class="fsf-stage-label" style="margin-top:4px;">
                    <span>☁️ 2. OS 3 SERVIDORES / BRANCHES NA NUVEM (Onde o GitHub Actions publica)</span>
                    <span style="font-size:0.7rem;color:#0369a1;">TESTE (QA) → HOMOL (PO/PM) → MAIN (Clientes)</span>
                </div>
                <div class="fsf-servers-grid">
                    <div class="fsf-server-box ${isS('teste') ? 'active s-teste ' + alertS('teste') : ''}">
                        <div class="fsf-server-head">
                            <span class="fsf-server-title">🧪 Servidor TESTE (branch: teste)</span>
                            <span class="fsf-env-pill" style="background:#e0f2fe;color:#0369a1;">${sv.teste.ver}</span>
                        </div>
                        <div class="fsf-env-url" title="https://teste.app.empresa.com">https://teste.app.empresa.com</div>
                        <div style="font-size:0.75rem;color:#1e293b;font-weight:600;line-height:1.4;">${sv.teste.status}</div>
                    </div>

                    <div class="fsf-server-box ${isS('homol') ? 'active s-homol' : ''}">
                        <div class="fsf-server-head">
                            <span class="fsf-server-title">🟠 Servidor HOMOL (branch: homol)</span>
                            <span class="fsf-env-pill" style="background:#fef3c7;color:#b45309;">${sv.homol.ver}</span>
                        </div>
                        <div class="fsf-env-url" title="https://homol.app.empresa.com">https://homol.app.empresa.com</div>
                        <div style="font-size:0.75rem;color:#1e293b;font-weight:600;line-height:1.4;">${sv.homol.status}</div>
                    </div>

                    <div class="fsf-server-box ${isS('main') ? 'active s-main ' + alertS('main') : ''}">
                        <div class="fsf-server-head">
                            <span class="fsf-server-title">🚀 Servidor MAIN (branch: main 🔒)</span>
                            <span class="fsf-env-pill" style="background:#d1fae5;color:#065f46;">${sv.main.ver}</span>
                        </div>
                        <div class="fsf-env-url" title="https://app.empresa.com">https://app.empresa.com 🔒</div>
                        <div style="font-size:0.75rem;color:#1e293b;font-weight:600;line-height:1.4;">${sv.main.status}</div>
                    </div>
                </div>
            </div>
        `;
    }

    window.renderSquadCicdFlowSimulator = function (targetEl) {
        if (!targetEl) return;
        injectStyles();

        let state = { subTab: 'sim', idx: 0, mode: 'normal', timer: null, speedMs: 5000 };

        targetEl.innerHTML = `
            <div class="fsf-wrap">
                <div class="fsf-hero">
                    <div>
                        <div class="fsf-kicker">Simulação Didática Automática · 2 Devs · 1 QA · PO &amp; PM · Git · Actions · Azure Boards</div>
                        <h2>🎬 Simulação ao Vivo das Máquinas: Do Card no Board até a Produção (MAIN)</h2>
                        <p>Veja na prática o que aparece nas <strong>4 máquinas da squad</strong> (Dev 1, Dev 2, QA e PO/PM) quando abre uma branch, commita, abre Pull Request e sobe pelos ambientes <strong>TESTE → HOMOL → MAIN</strong>.</p>
                    </div>
                    <div class="fsf-subtabs" id="fsf-subtabs">
                        <button class="fsf-subtab active" data-st="sim">🎬 Simulação (4 Máquinas)</button>
                        <button class="fsf-subtab" data-st="envs">🗺️ Local · Teste · Homol · Main</button>
                        <button class="fsf-subtab" data-st="roles">👥 Papéis da Squad (6)</button>
                        <button class="fsf-subtab" data-st="gha">⚡ Automação (Actions &amp; Boards)</button>
                    </div>
                </div>
                <div id="fsf-body"></div>
            </div>
        `;

        const bodyEl = targetEl.querySelector('#fsf-body');
        const subTabsEl = targetEl.querySelector('#fsf-subtabs');

        function stopPlay() {
            if (state.timer) { clearInterval(state.timer); state.timer = null; }
        }

        function startPlay() {
            stopPlay();
            state.mode = 'normal';
            state.timer = setInterval(() => {
                state.idx = (state.idx + 1) % STEPS.length;
                renderSim();
            }, state.speedMs);
        }

        function renderSim() {
            const step = state.mode === 'bug'
                ? BUG_QA_STEP
                : (state.mode === 'hotfix'
                    ? HOTFIX_STEP
                    : (state.mode === 'coop' ? COOP_PR_STEP : STEPS[state.idx]));
            const isSpecial = state.mode !== 'normal';
            const pct = isSpecial ? 100 : Math.round(((state.idx + 1) / STEPS.length) * 100);

            bodyEl.innerHTML = `
                <div class="fsf-card" style="padding:14px 16px;">
                    <div class="fsf-row-between">
                        <div>
                            <strong style="font-size:0.9rem;">🎛️ Controle da Simulação Automática (Passo ${isSpecial ? step.num : `${step.num}/12`})</strong>
                            <span style="font-size:0.75rem;color:#64748b;margin-left:8px;">Aperte ▶ Simulação Automática para apresentar à turma</span>
                        </div>
                        <div style="display:flex;gap:7px;flex-wrap:wrap;align-items:center;">
                            <button class="fsf-btn ${state.timer ? 'fsf-btn-play-on' : 'fsf-btn-pri'}" id="fsf-play">${state.timer ? '⏸ Pausar Simulação' : '▶ Simulação Automática'}</button>
                            <select class="fsf-speed-select" id="fsf-speed" title="Velocidade do Auto-Play">
                                <option value="8000" ${state.speedMs === 8000 ? 'selected' : ''}>🐢 Aula (8s)</option>
                                <option value="5000" ${state.speedMs === 5000 ? 'selected' : ''}>▶️ Normal (5s)</option>
                                <option value="3000" ${state.speedMs === 3000 ? 'selected' : ''}>⚡ Rápido (3s)</option>
                            </select>
                            <button class="fsf-btn" id="fsf-prev">← Anterior</button>
                            <button class="fsf-btn" id="fsf-next">Próximo →</button>
                            <button class="fsf-btn" id="fsf-reset" title="Voltar ao Passo 01">↺</button>
                            <button class="fsf-btn fsf-btn-coop ${state.mode === 'coop' ? 'active' : ''}" id="fsf-coop">${state.mode === 'coop' ? '✓ Fluxo Normal' : '🤝 4 Cards no PR (Dev 1+2)'}</button>
                            <button class="fsf-btn fsf-btn-bug ${state.mode === 'bug' ? 'active' : ''}" id="fsf-bug">${state.mode === 'bug' ? '✓ Fluxo Normal' : '🐛 Bug em QA'}</button>
                            <button class="fsf-btn fsf-btn-hotfix ${state.mode === 'hotfix' ? 'active' : ''}" id="fsf-hotfix">${state.mode === 'hotfix' ? '✓ Fluxo Normal' : '🚒 Hotfix Prod'}</button>
                        </div>
                    </div>
                    <div class="fsf-progress-track">
                        <div class="fsf-progress-bar" style="width:${pct}%;"></div>
                    </div>
                    <div class="fsf-steps-grid">
                        ${STEPS.map((s, i) => `
                            <button class="fsf-step-pill ${s.envClass} ${!isSpecial && state.idx === i ? 'active' : ''}" data-step="${i}">
                                <div style="font-size:0.65rem;font-weight:800;opacity:0.75;">PASSO ${s.num}</div>
                                <div style="font-size:0.74rem;font-weight:800;margin-top:1px;">${s.short}</div>
                            </button>
                        `).join('')}
                    </div>
                </div>

                ${renderWorkstationStage(step)}

                <div class="fsf-main-grid">
                    <div class="fsf-card" style="margin-bottom:0;display:flex;flex-direction:column;gap:11px;">
                        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                            <span class="fsf-chip" style="background:${step.isBug ? '#ffe4e6' : (step.isHotfix ? '#ffedd5' : '#eef2ff')};border-color:${step.isBug ? '#fda4af' : (step.isHotfix ? '#fdba74' : '#c7d2fe')};color:${step.isBug ? '#be123c' : (step.isHotfix ? '#c2410c' : '#3730a3')};">
                                ${isSpecial ? step.env : `Passo ${step.num} de 12 · ${step.env}`}
                            </span>
                        </div>
                        <h3 style="margin:0;font-size:1.04rem;font-weight:900;color:#0f172a;line-height:1.35;">${step.title}</h3>
                        <p style="margin:0;font-size:0.84rem;color:#334155;line-height:1.58;">${step.desc}</p>
                        <div class="fsf-callout">
                            <strong>🎓 Ponto-chave para ensinar:</strong> ${step.whyMatters}
                        </div>
                        <div>
                            <div style="font-size:0.7rem;font-weight:900;text-transform:uppercase;color:#64748b;margin-bottom:6px;">🤖 Kiro + Tags aplicadas no Azure Boards</div>
                            <p style="margin:0 0 7px;font-size:0.78rem;color:#475569;line-height:1.45;">${step.kiroDesc}</p>
                            <div style="display:flex;gap:5px;flex-wrap:wrap;">
                                ${step.tags.map(tg => `<span class="fsf-tag ${step.isBug ? 'err' : (step.isHotfix ? 'warn' : (step.boardCol === 'done' ? 'ok' : ''))}">#${tg}</span>`).join('')}
                            </div>
                        </div>
                    </div>

                    <div class="fsf-card" style="margin-bottom:0;display:flex;flex-direction:column;gap:10px;">
                        <div class="fsf-row-between">
                            <strong style="font-size:0.87rem;">🌿 Caminho da Branch (Local → TESTE → HOMOL → MAIN)</strong>
                            <span class="fsf-tag">${step.branch}</span>
                        </div>
                        ${buildGitSvg(step.gitStage, step.isBug, step.isHotfix)}
                        <div>
                            <div style="font-size:0.69rem;font-weight:900;text-transform:uppercase;color:#64748b;margin-bottom:5px;">⌨️ Comando / Ação exata deste passo</div>
                            <pre class="fsf-code">${step.gitCmd}</pre>
                        </div>
                    </div>
                </div>

                <div class="fsf-card">
                    <div class="fsf-row-between">
                        <div>
                            <strong style="font-size:0.9rem;">📋 Azure DevOps Boards — 2 Cards em Paralelo (AB#1234 do Dev 1 + AB#1235 do Dev 2)</strong>
                            <div style="font-size:0.76rem;color:#475569;margin-top:2px;"><strong>Por que o card está aqui:</strong> ${step.boardReason}</div>
                        </div>
                        <span class="fsf-chip" style="background:#ecfdf5;border-color:#a7f3d0;color:#065f46;">✓ Movimento 100% sincronizado com PRs &amp; Deploys</span>
                    </div>
                    <div class="fsf-board">
                        ${BOARD_COLS.map(col => {
                            const here1 = step.boardCol === col.id;
                            const here2 = step.dev2Col === col.id;
                            return `
                                <div class="fsf-col ${here1 ? (step.isBug ? 'bug' : 'active') : ''}">
                                    <div class="fsf-col-title">${col.name}</div>
                                    ${here1 ? `
                                        <div class="fsf-wi-card ${step.isBug ? 'bug' : ''}">
                                            <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;flex-wrap:wrap;">
                                                <span style="font-size:0.68rem;font-weight:900;font-family:ui-monospace,monospace;color:${step.isBug ? '#be123c' : '#4f46e5'};">${step.isHotfix ? 'AB#1305' : (step.isCoop ? 'AB#1234 + #1235' : 'AB#1234')}</span>
                                                <span style="font-size:0.62rem;font-weight:800;color:#64748b;white-space:nowrap;">Dev 1</span>
                                            </div>
                                            <div style="font-size:0.74rem;font-weight:800;color:#0f172a;line-height:1.3;">${step.isHotfix ? 'Hotfix Erro 500 Pix' : (step.isCoop ? 'Banco + API Pix (PR #45)' : 'Checkout Pix')}</div>
                                            <div style="display:flex;gap:3px;flex-wrap:wrap;margin-top:2px;">
                                                ${step.tags.map(tg => `<span class="fsf-tag ${step.isBug ? 'err' : (step.isHotfix ? 'warn' : (col.id === 'done' ? 'ok' : ''))}" style="font-size:0.61rem;padding:1px 5px;">${tg}</span>`).join('')}
                                            </div>
                                        </div>
                                    ` : ''}
                                    ${here2 ? `
                                        <div class="fsf-wi-card dev2">
                                            <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                                                <span style="font-size:0.66rem;font-weight:900;font-family:ui-monospace,monospace;color:#0f766e;">${step.isCoop ? 'AB#1236 + #1237' : 'AB#1235'}</span>
                                                <span style="font-size:0.6rem;font-weight:800;color:#0f766e;">Dev 2</span>
                                            </div>
                                            <div style="font-size:0.71rem;font-weight:800;color:#134e4a;line-height:1.25;">${step.isCoop ? 'Tela + Webhook (mesmo PR #45)' : 'Webhook Pagto'}</div>
                                        </div>
                                    ` : ''}
                                    ${!here1 && !here2 ? '<div style="font-size:0.7rem;color:#94a3b8;font-style:italic;margin-top:auto;">—</div>' : ''}
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;

            bodyEl.querySelectorAll('[data-step]').forEach(btn => {
                btn.addEventListener('click', () => {
                    stopPlay();
                    state.mode = 'normal';
                    state.idx = Number(btn.getAttribute('data-step'));
                    renderSim();
                });
            });
            bodyEl.querySelector('#fsf-prev').addEventListener('click', () => {
                stopPlay();
                state.mode = 'normal';
                state.idx = (state.idx - 1 + STEPS.length) % STEPS.length;
                renderSim();
            });
            bodyEl.querySelector('#fsf-next').addEventListener('click', () => {
                stopPlay();
                state.mode = 'normal';
                state.idx = (state.idx + 1) % STEPS.length;
                renderSim();
            });
            bodyEl.querySelector('#fsf-reset').addEventListener('click', () => {
                stopPlay();
                state.mode = 'normal';
                state.idx = 0;
                renderSim();
            });
            bodyEl.querySelector('#fsf-coop').addEventListener('click', () => {
                stopPlay();
                state.mode = state.mode === 'coop' ? 'normal' : 'coop';
                renderSim();
            });
            bodyEl.querySelector('#fsf-bug').addEventListener('click', () => {
                stopPlay();
                state.mode = state.mode === 'bug' ? 'normal' : 'bug';
                renderSim();
            });
            bodyEl.querySelector('#fsf-hotfix').addEventListener('click', () => {
                stopPlay();
                state.mode = state.mode === 'hotfix' ? 'normal' : 'hotfix';
                renderSim();
            });
            bodyEl.querySelector('#fsf-speed').addEventListener('change', (e) => {
                state.speedMs = Number(e.target.value);
                if (state.timer) {
                    startPlay();
                    renderSim();
                }
            });
            bodyEl.querySelector('#fsf-play').addEventListener('click', () => {
                if (state.timer) {
                    stopPlay();
                    renderSim();
                } else {
                    startPlay();
                    renderSim();
                }
            });
        }

        function renderEnvs() {
            bodyEl.innerHTML = `
                <div class="fsf-card">
                    <strong style="font-size:0.96rem;">🗺️ Como funciona a escada de ambientes: Local → TESTE → HOMOL → MAIN</strong>
                    <p style="font-size:0.82rem;color:#475569;margin:6px 0 14px;line-height:1.55;">
                        Pense nos ambientes como <strong>4 filtros de qualidade progressivos</strong>. Quanto mais à direita, menos pessoas têm permissão de mexer e maior a confiança de que o código não vai quebrar clientes reais.
                    </p>
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:12px 14px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:12px;font-size:0.8rem;font-weight:800;">
                        <span style="background:#f3e8ff;color:#6b21a8;padding:5px 10px;border-radius:8px;">💻 1. Local (Dev 1/2)</span>
                        <span>→ PR + Dev 2 Review →</span>
                        <span style="background:#e0f2fe;color:#0369a1;padding:5px 10px;border-radius:8px;">🧪 2. TESTE (QA testa)</span>
                        <span>→ PR + QA OK →</span>
                        <span style="background:#fef3c7;color:#b45309;padding:5px 10px;border-radius:8px;">🟠 3. HOMOL (PO/PM UAT)</span>
                        <span>→ PR + PO Aceite →</span>
                        <span style="background:#d1fae5;color:#065f46;padding:5px 10px;border-radius:8px;">🚀 4. MAIN (Produção)</span>
                    </div>
                </div>

                <div class="fsf-roles-grid" style="margin-bottom:16px;">
                    ${ENV_MATRIX.map(e => `
                        <div class="fsf-card" style="margin-bottom:0;border-top:4px solid ${e.color};">
                            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
                                <div style="display:flex;align-items:center;gap:8px;">
                                    <span style="font-size:1.35rem;">${e.icon}</span>
                                    <strong style="font-size:0.9rem;">${e.name}</strong>
                                </div>
                            </div>
                            <div style="display:flex;flex-direction:column;gap:5px;margin-bottom:10px;font-size:0.76rem;">
                                <div><strong>Branch:</strong> <code style="background:#f1f5f9;padding:2px 6px;border-radius:5px;">${e.branch}</code></div>
                                <div><strong>URL:</strong> <code style="background:#f1f5f9;padding:2px 6px;border-radius:5px;">${e.url}</code></div>
                                <div><strong>Banco de Dados:</strong> ${e.db}</div>
                                <div><strong>Quem usa:</strong> ${e.who}</div>
                            </div>
                            <p style="font-size:0.79rem;color:#334155;line-height:1.5;margin:0 0 10px;">${e.purpose}</p>
                            <div style="font-size:0.75rem;color:#9f1239;background:#fff1f2;border:1px solid #fecdd3;border-radius:8px;padding:8px 10px;">
                                <strong>🚫 Regra de Ouro:</strong> ${e.never}
                            </div>
                        </div>
                    `).join('')}
                </div>

                <div class="fsf-card">
                    <strong style="font-size:0.92rem;">❓ Dúvidas Clássicas de Squad (Respondidas de Forma Direta)</strong>
                    <div class="fsf-2col" style="margin-top:12px;">
                        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:12px 14px;font-size:0.8rem;line-height:1.55;">
                            <strong>1. A QA precisa baixar o Git e rodar o projeto na máquina dela?</strong><br/>
                            <strong>Não!</strong> Na máquina da QA ela usa apenas o navegador (e ferramentas como Playwright/Cypress/Postman) apontando para <code>https://teste.app.empresa.com</code>. Quem precisa rodar localmente são Dev 1 e Dev 2.
                        </div>
                        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:12px 14px;font-size:0.8rem;line-height:1.55;">
                            <strong>2. Se Dev 1 e Dev 2 trabalham ao mesmo tempo, um não apaga o código do outro?</strong><br/>
                            <strong>Não!</strong> Cada um cria uma branch isolada na própria máquina (<code>feat/AB#1234</code> e <code>feat/AB#1235</code>). O Git só integra no momento do Pull Request para <code>teste</code>, avisando imediatamente se ambos editaram a mesma linha.
                        </div>
                        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:12px 14px;font-size:0.8rem;line-height:1.55;">
                            <strong>3. Por que não pular HOMOL e ir direto de TESTE para MAIN?</strong><br/>
                            Porque <code>teste</code> muda várias vezes por dia com novas entregas dos Devs. <code>homol</code> congela uma versão limpa e idêntica à produção para o PO, PM e área de negócio homologarem sem surpresas.
                        </div>
                        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:12px 14px;font-size:0.8rem;line-height:1.55;">
                            <strong>4. E se der erro urgente em Produção (main) hoje?</strong><br/>
                            Fazemos um <strong>Hotfix</strong>: branch <code>hotfix/AB#xxxx</code> saindo direto de <code>main</code> → correção cirúrgica → PR para <code>main</code> → deploy emergencial + <strong>back-merge</strong> obrigatório em <code>homol</code> e <code>teste</code>.
                        </div>
                        <div style="background:#f5f3ff;border:1px solid #ddd6fe;border-radius:12px;padding:12px 14px;font-size:0.8rem;line-height:1.55;">
                            <strong>5. Dev 1 abriu PR e espera o Dev 2 (4 cards juntos) — o Dev 2 precisa puxar o do Dev 1 antes?</strong><br/>
                            <strong>Sim, sempre!</strong> Dev 1 sobe a parte dele (ex: Banco + API) e abre um <strong>Draft PR</strong> travando o merge. O Dev 2 dá <code>git pull</code> na mesma branch para <strong>trazer o código do Dev 1 para a máquina dele</strong>, termina a parte dele (Tela + Webhook) testando tudo junto em <code>localhost</code>, resolve qualquer conflito local e só aí dá <code>git push</code> → o PR atualiza com os 4 cards e vai para o Merge!
                        </div>
                        <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:12px 14px;font-size:0.8rem;line-height:1.55;">
                            <strong>6. Como evitar PR gigante de 4 cards quando a squad amadurecer?</strong><br/>
                            Usando <strong>Feature Flag</strong> (uma "chavinha" desligada em código, ex: <code>pix_enabled = false</code>)! Assim cada Dev sobe <strong>1 card por PR pequeno e rápido</strong> sem quebrar nada, e o time só liga a chavinha quando todos os 4 cards estiverem prontos.
                        </div>
                    </div>
                </div>
            `;
        }

        function renderRoles() {
            bodyEl.innerHTML = `
                <div class="fsf-roles-grid">
                    ${ROLES.map(r => `
                        <div class="fsf-card" style="margin-bottom:0;border-top:4px solid ${r.color};">
                            <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
                                <span style="font-size:1.5rem;">${r.icon}</span>
                                <div>
                                    <div style="font-weight:900;font-size:0.93rem;">${r.name}</div>
                                    <div style="font-size:0.73rem;color:#64748b;font-weight:700;">${r.owns}</div>
                                </div>
                            </div>
                            <div style="font-size:0.72rem;font-weight:800;color:${r.color};background:#f8fafc;border:1px solid #e2e8f0;border-radius:7px;padding:4px 8px;margin-bottom:10px;">
                                📍 Onde atua: ${r.envs}
                            </div>
                            <ul style="margin:0 0 10px;padding-left:18px;font-size:0.8rem;color:#1e293b;line-height:1.55;">
                                ${r.does.map(d => `<li>${d}</li>`).join('')}
                            </ul>
                            <div style="font-size:0.75rem;color:#9f1239;background:#fff1f2;border:1px solid #fecdd3;border-radius:8px;padding:7px 10px;">
                                <strong>🚫 Não faz:</strong> ${r.not}
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        }

        function renderGha() {
            bodyEl.innerHTML = `
                <div class="fsf-card">
                    <strong style="font-size:0.94rem;">⚡ Como a Automação funciona (Sem ninguém arrastar card nem subir servidor na mão)</strong>
                    <p style="font-size:0.81rem;color:#475569;margin:6px 0 12px;line-height:1.5;">
                        Sempre que um Pull Request é aberto ou mergeado, o <strong>GitHub Actions</strong> + <strong>Kiro</strong> executam a publicação no servidor certo e movem o card automaticamente no <strong>Azure DevOps Boards</strong>.
                    </p>
                    <div style="overflow-x:auto;">
                        <table class="fsf-table">
                            <thead>
                                <tr>
                                    <th>Ação da Squad no GitHub</th>
                                    <th>De → Para</th>
                                    <th>O que o GitHub Actions faz sozinho</th>
                                    <th>Coluna no Azure Boards</th>
                                    <th>Tags (Kiro + Pipeline)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Dev 1 abre Pull Request</strong></td>
                                    <td><code>feat/AB#1234 → teste</code></td>
                                    <td>Roda Lint, Testes Unitários, Build e Segurança (trava merge se falhar ❌)</td>
                                    <td><strong>4. Code Review</strong></td>
                                    <td><span class="fsf-tag">#kiro:pr-open</span> <span class="fsf-tag">#ci:passing</span></td>
                                </tr>
                                <tr>
                                    <td><strong>Dev 2 aprova e faz Merge</strong></td>
                                    <td><code>Merge em teste</code></td>
                                    <td>Publica automaticamente em 🧪 <code>teste.app.empresa.com</code> e avisa a QA</td>
                                    <td><strong>5. Teste (QA)</strong></td>
                                    <td><span class="fsf-tag">#env:teste</span> <span class="fsf-tag">#kiro:ready-qa</span></td>
                                </tr>
                                <tr>
                                    <td><strong>QA aprova → Merge em HOMOL</strong></td>
                                    <td><code>teste → homol</code></td>
                                    <td>Publica automaticamente em 🟠 <code>homol.app.empresa.com</code> e avisa PO/PM</td>
                                    <td><strong>6. Homol (PO/PM)</strong></td>
                                    <td><span class="fsf-tag warn">#env:homol</span> <span class="fsf-tag">#qa:approved</span></td>
                                </tr>
                                <tr>
                                    <td><strong>PO/PM aprovam → Merge em MAIN</strong></td>
                                    <td><code>homol → main 🔒</code></td>
                                    <td>Gera tag <code>v2.4.0</code>, publica em 🚀 <code>app.empresa.com</code> e roda Smoke Test</td>
                                    <td><strong>7. Done (MAIN)</strong></td>
                                    <td><span class="fsf-tag ok">#env:prod</span> <span class="fsf-tag ok">#v2.4.0</span> <span class="fsf-tag ok">#kiro:released</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div class="fsf-card">
                    <strong style="font-size:0.92rem;">🔒 Regras de Proteção de Branch (Governança na Prática)</strong>
                    <div class="fsf-2col" style="margin-top:12px;">
                        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:12px 14px;font-size:0.8rem;line-height:1.55;">
                            <strong>1. Branch <code>main</code> e <code>homol</code> com cadeado 🔒</strong><br/>
                            <code>git push</code> direto é bloqueado pelo GitHub. Código só entra via Pull Request aprovado + checks verdes.
                        </div>
                        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:12px 14px;font-size:0.8rem;line-height:1.55;">
                            <strong>2. Regra de 4 Olhos no PR (Dev 1 ≠ Dev 2)</strong><br/>
                            Quem abriu o PR não pode aprovar o próprio código — exige pelo menos 1 revisão humana do outro Dev.
                        </div>
                        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:12px 14px;font-size:0.8rem;line-height:1.55;">
                            <strong>3. Vínculo obrigatório com o Card (<code>AB#1234</code>)</strong><br/>
                            Branch e commit carregam o ID do card do Azure Boards, criando rastreabilidade automática do Épico até Produção.
                        </div>
                        <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:12px 14px;font-size:0.8rem;line-height:1.55;">
                            <strong>4. Rollback rápido por Release Tag</strong><br/>
                            Cada deploy na <code>main</code> recebe uma tag (<code>v2.4.0</code>). Se o Smoke Test falhar, volta para <code>v2.3.0</code> em segundos.
                        </div>
                    </div>
                </div>
            `;
        }

        function renderActive() {
            stopPlay();
            if (state.subTab === 'sim') renderSim();
            else if (state.subTab === 'envs') renderEnvs();
            else if (state.subTab === 'roles') renderRoles();
            else renderGha();
        }

        subTabsEl.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-st]');
            if (!btn) return;
            state.subTab = btn.getAttribute('data-st');
            subTabsEl.querySelectorAll('.fsf-subtab').forEach(b => b.classList.toggle('active', b === btn));
            renderActive();
        });

        renderActive();
    };

    // Auto-hidrata a view dedicada #fluxo-squad-git no menu lateral do Portal
    function initStandaloneView() {
        const viewEl = document.getElementById('fluxo-squad-git-view');
        if (!viewEl) return;
        window.renderSquadCicdFlowSimulator(viewEl);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initStandaloneView);
    } else {
        initStandaloneView();
    }
})();
