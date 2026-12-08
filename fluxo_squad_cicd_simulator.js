// Simulador Visual Interativo: Squad (1 PM · 1 PO · 2 Devs · 1 QA · Kiro)
// Fluxo Completo Passo a Passo: Máquina Local (Dev 1, Dev 2, QA) → Branch/Ambiente TESTE → HOMOL → MAIN (Produção) + Bug QA + Hotfix
// 100% autocontido (sem dependências externas), montável em qualquer aba ou view via window.renderSquadCicdFlowSimulator(targetEl)
(function () {
    function injectStyles() {
        if (document.getElementById('fsf-sim-styles')) return;
        const st = document.createElement('style');
        st.id = 'fsf-sim-styles';
        st.textContent = `
            .fsf-wrap { padding: 12px 6px 48px; max-width: 1260px; margin: 0 auto; font-family: 'Inter', 'Segoe UI', system-ui, sans-serif; color: #0f172a; }
            .fsf-hero {
                background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 52%, #0c4a6e 100%);
                color: #f8fafc; border-radius: 18px; padding: 22px 24px; margin-bottom: 16px;
                border: 1px solid rgba(99, 102, 241, 0.35); box-shadow: 0 12px 30px rgba(2, 6, 23, 0.16);
                display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap;
            }
            .fsf-kicker { font-size: 0.72rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #7dd3fc; margin-bottom: 4px; }
            .fsf-hero h2 { margin: 0 0 6px; font-size: 1.32rem; font-weight: 900; color: #fff !important; border: none !important; padding: 0 !important; }
            .fsf-hero p { margin: 0; font-size: 0.87rem; color: #cbd5e1; max-width: 760px; line-height: 1.5; }
            .fsf-subtabs { display: flex; gap: 8px; flex-wrap: wrap; }
            .fsf-subtab {
                border: 1px solid rgba(148, 163, 184, 0.35); background: rgba(15, 23, 42, 0.65); color: #e2e8f0;
                padding: 8px 13px; border-radius: 10px; font-size: 0.78rem; font-weight: 800; cursor: pointer; font-family: inherit;
                transition: all 0.15s ease;
            }
            .fsf-subtab:hover { border-color: #818cf8; color: #fff; }
            .fsf-subtab.active { background: #4f46e5; border-color: #818cf8; color: #fff; box-shadow: 0 4px 14px rgba(79, 70, 229, 0.4); }

            .fsf-card {
                background: #fff; border: 1.5px solid #e2e8f0; border-radius: 16px; padding: 18px 20px;
                box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04); margin-bottom: 16px;
            }
            .fsf-row-between { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
            .fsf-btn {
                border: 1px solid #cbd5e1; background: #f8fafc; color: #0f172a; padding: 7px 12px; border-radius: 9px;
                font-size: 0.77rem; font-weight: 800; cursor: pointer; font-family: inherit; transition: all 0.14s ease;
            }
            .fsf-btn:hover { background: #eff6ff; border-color: #93c5fd; }
            .fsf-btn-pri { background: #4f46e5; border-color: #4f46e5; color: #fff; }
            .fsf-btn-pri:hover { background: #4338ca; border-color: #4338ca; color: #fff; }
            .fsf-btn-bug { background: #fff1f2; border-color: #fda4af; color: #be123c; }
            .fsf-btn-bug.active, .fsf-btn-bug:hover { background: #e11d48; border-color: #e11d48; color: #fff; }
            .fsf-btn-hotfix { background: #fff7ed; border-color: #fdba74; color: #c2410c; }
            .fsf-btn-hotfix.active, .fsf-btn-hotfix:hover { background: #ea580c; border-color: #ea580c; color: #fff; }

            .fsf-steps-grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 7px; margin-top: 12px; }
            @media (max-width: 1080px) { .fsf-steps-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
            @media (max-width: 640px) { .fsf-steps-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
            .fsf-step-pill {
                border: 1.5px solid #e2e8f0; background: #f8fafc; color: #334155; border-radius: 10px;
                padding: 7px 9px; text-align: left; cursor: pointer; font-family: inherit; transition: all 0.14s ease;
            }
            .fsf-step-pill:hover { border-color: #818cf8; background: #eef2ff; }
            .fsf-step-pill.active { background: #4f46e5; border-color: #4f46e5; color: #fff; box-shadow: 0 5px 14px rgba(79, 70, 229, 0.28); }
            .fsf-step-pill.env-teste { border-bottom: 3px solid #0284c7; }
            .fsf-step-pill.env-homol { border-bottom: 3px solid #d97706; }
            .fsf-step-pill.env-main { border-bottom: 3px solid #059669; }
            .fsf-step-pill.env-local { border-bottom: 3px solid #7c3aed; }

            /* Topologia de Máquinas & Ambientes ao Vivo */
            .fsf-topo-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; margin-top: 12px; }
            @media (max-width: 1180px) { .fsf-topo-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
            @media (max-width: 680px) { .fsf-topo-grid { grid-template-columns: 1fr; } }
            .fsf-env-box {
                border: 1.5px solid #e2e8f0; background: #f8fafc; border-radius: 13px; padding: 11px 10px;
                display: flex; flex-direction: column; gap: 6px; position: relative; transition: all 0.2s ease;
                opacity: 0.78; min-width: 0; overflow: hidden; box-sizing: border-box;
            }
            .fsf-env-box.active {
                opacity: 1; background: #ffffff; transform: translateY(-2px);
                box-shadow: 0 8px 22px rgba(15, 23, 42, 0.1);
            }
            .fsf-env-box.active.c-local { border-color: #7c3aed; box-shadow: 0 8px 20px rgba(124, 58, 237, 0.16); }
            .fsf-env-box.active.c-dev2 { border-color: #6366f1; box-shadow: 0 8px 20px rgba(99, 102, 241, 0.16); }
            .fsf-env-box.active.c-teste { border-color: #0284c7; box-shadow: 0 8px 20px rgba(2, 132, 199, 0.18); }
            .fsf-env-box.active.c-homol { border-color: #d97706; box-shadow: 0 8px 20px rgba(217, 119, 6, 0.18); }
            .fsf-env-box.active.c-main { border-color: #059669; box-shadow: 0 8px 20px rgba(5, 150, 105, 0.18); }
            .fsf-env-box.active.c-alert { border-color: #e11d48; background: #fff1f2; box-shadow: 0 8px 20px rgba(225, 29, 72, 0.18); }
            .fsf-env-head { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; min-width: 0; }
            .fsf-env-title { font-size: 0.78rem; font-weight: 900; color: #0f172a; line-height: 1.25; }
            .fsf-env-pill {
                font-size: 0.65rem; font-weight: 800; padding: 2px 7px; border-radius: 999px;
                font-family: ui-monospace, monospace; white-space: nowrap; max-width: 100%;
                overflow: hidden; text-overflow: ellipsis; box-sizing: border-box;
            }
            .fsf-env-url {
                font-size: 0.66rem; font-family: ui-monospace, monospace; color: #334155;
                background: #f1f5f9; padding: 4px 7px; border-radius: 6px;
                white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; box-sizing: border-box;
            }
            .fsf-env-status { font-size: 0.74rem; color: #1e293b; line-height: 1.42; font-weight: 600; overflow-wrap: break-word; }
            .fsf-env-who { font-size: 0.68rem; color: #64748b; margin-top: auto; padding-top: 5px; border-top: 1px dashed #e2e8f0; line-height: 1.35; }

            .fsf-main-grid { display: grid; grid-template-columns: 5fr 7fr; gap: 16px; margin-bottom: 16px; }
            @media (max-width: 960px) { .fsf-main-grid { grid-template-columns: 1fr; } }
            .fsf-2col { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
            @media (max-width: 720px) { .fsf-2col { grid-template-columns: 1fr; } }

            .fsf-chip {
                display: inline-flex; align-items: center; gap: 5px; font-size: 0.75rem; font-weight: 800;
                padding: 4px 10px; border-radius: 8px; background: #f1f5f9; color: #1e293b; border: 1px solid #cbd5e1;
            }
            .fsf-code {
                background: #0f172a; color: #e2e8f0; border-radius: 12px; padding: 12px 14px;
                font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 0.75rem;
                line-height: 1.55; overflow-x: auto; white-space: pre-wrap; margin: 0;
            }
            .fsf-tag {
                display: inline-block; font-family: ui-monospace, monospace; font-size: 0.71rem; font-weight: 800;
                padding: 3px 8px; border-radius: 6px; border: 1px solid #c7d2fe; background: #eef2ff; color: #3730a3;
            }
            .fsf-tag.ok { border-color: #6ee7b7; background: #ecfdf5; color: #065f46; }
            .fsf-tag.warn { border-color: #fcd34d; background: #fffbeb; color: #92400e; }
            .fsf-tag.err { border-color: #fda4af; background: #fff1f2; color: #be123c; }

            .fsf-board { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 9px; margin-top: 12px; }
            @media (max-width: 1080px) { .fsf-board { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
            @media (max-width: 600px) { .fsf-board { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
            .fsf-col {
                background: #f8fafc; border: 1.5px solid #e2e8f0; border-radius: 12px; padding: 10px;
                min-height: 132px; display: flex; flex-direction: column; gap: 8px; transition: all 0.2s ease;
            }
            .fsf-col.active { background: #eff6ff; border-color: #4f46e5; box-shadow: 0 4px 16px rgba(79, 70, 229, 0.14); }
            .fsf-col.bug { background: #fff1f2; border-color: #e11d48; }
            .fsf-col-title { font-size: 0.68rem; font-weight: 900; text-transform: uppercase; letter-spacing: 0.04em; color: #475569; }
            .fsf-col.active .fsf-col-title { color: #1e3a8a; }
            .fsf-col.bug .fsf-col-title { color: #9f1239; }
            .fsf-wi-card {
                background: #fff; border: 1px solid #cbd5e1; border-left: 4px solid #4f46e5;
                border-radius: 9px; padding: 9px 10px; box-shadow: 0 4px 10px rgba(15, 23, 42, 0.08);
                display: flex; flex-direction: column; gap: 5px;
            }
            .fsf-wi-card.bug { border-left-color: #e11d48; }
            .fsf-roles-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(310px, 1fr)); gap: 14px; }
            .fsf-table { width: 100%; border-collapse: collapse; font-size: 0.78rem; }
            .fsf-table th { text-align: left; padding: 8px 10px; background: #f1f5f9; color: #334155; font-weight: 800; border-bottom: 1.5px solid #cbd5e1; }
            .fsf-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; color: #1e293b; vertical-align: top; }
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
            num: '01', short: 'Discovery (PM)', env: 'Estratégia', envClass: '',
            title: 'PM define Problema, OKR & Épico no Azure Boards',
            desc: 'Antes de qualquer Dev abrir o editor de código, o PM valida o problema de negócio e cria o Épico/Feature no Azure DevOps Boards. Nenhum ambiente (local, teste, homol ou main) muda ainda — todos continuam estáveis na v2.3.0.',
            actors: ['🧭 PM (Dono)', '🧑‍💼 PO (Alinha)', '🤖 Kiro (Triagem)'],
            actions: [
                'PM cria Épico/Feature no Azure Boards com problema, hipótese e métrica de sucesso.',
                'PM + PO priorizam o item no topo do Backlog (WSJF / RICE).',
                'Kiro lê o card, identifica áreas impactadas do sistema e aplica tag kiro:discovery.'
            ],
            whyMatters: 'Regra de ouro: NINGUÉM abre branch ou escreve código antes do problema e dos critérios estarem claros.',
            branch: 'main / homol / teste (todos em v2.3.0)', gitStage: 0,
            gitCmd: '# Nenhum código alterado ainda.\n# Todos os ambientes estão sincronizados e estáveis na release v2.3.0.',
            ghaStatus: '⏸️ Aguardando', ghaDesc: 'GitHub Actions não roda nesta etapa — estamos na camada de Produto.',
            kiroDesc: 'Kiro faz pré-análise de impacto no Azure Boards e aplica tag kiro:discovery.',
            tags: ['kiro:discovery', 'prio:q2'], boardCol: 'new',
            boardReason: 'PM criou o Épico/Feature na coluna 1. Discovery.',
            topo: {
                active: [],
                dev1: { branch: 'teste (v2.3.0)', status: 'Sem branch aberta — participando do alinhamento.' },
                dev2: { branch: 'feat/AB#1235', status: 'Finalizando outra história em paralelo na própria máquina.' },
                teste: { ver: 'v2.3.0', status: 'Estável. QA rodando regressão da entrega anterior.' },
                homol: { ver: 'v2.3.0', status: 'Espelho fiel de Produção (v2.3.0).' },
                main: { ver: 'v2.3.0', status: 'Produção no ar atendendo clientes reais.' }
            }
        },
        {
            num: '02', short: 'Refino & Spec', env: 'Backlog (DoR)', envClass: '',
            title: 'PO fatia User Story AB#1234 + 3 Amigos + Kiro gera Spec',
            desc: 'PO transforma a Feature na User Story pequena AB#1234 (Checkout Pix). Nos 3 Amigos (PO + Dev 1 + Dev 2 + QA), definem-se os cenários de teste (Given/When/Then). O Kiro valida o DoR e prepara a Spec técnica.',
            actors: ['🧑‍💼 PO (Dono)', '💻 Dev 1 & 2', '🛡️ QA (BDD)', '🤖 Kiro (Spec)'],
            actions: [
                'PO quebra o trabalho em User Story AB#1234 entregável em 1–3 dias.',
                'QA escreve cenários de aceite (caminho feliz, timeout Pix, valor inválido) antes de codar.',
                'Kiro gera .kiro/specs/AB-1234/ (requirements.md, design.md, tasks.md) e carimba kiro:dor-ok.'
            ],
            whyMatters: 'Quando a QA ajuda a definir os testes ANTES do código (Shift-Left), caem drasticamente os bugs que voltam na etapa de teste.',
            branch: 'main / homol / teste (v2.3.0)', gitStage: 0,
            gitCmd: '# Spec criada via Kiro e anexada ao card AB#1234.\n# Card liberado na coluna 2. Ready (DoR) para o Dev puxar.',
            ghaStatus: '⏸️ Aguardando', ghaDesc: 'Qualidade garantida no papel (BDD + Spec) antes da 1ª linha de código.',
            kiroDesc: 'Kiro verifica checklist DoR, gera Spec e aplica kiro:dor-ok + bdd:ready.',
            tags: ['kiro:dor-ok', 'bdd:ready'], boardCol: 'ready',
            boardReason: 'PO + QA + Kiro fecharam DoR e moveram AB#1234 para 2. Ready (DoR).',
            topo: {
                active: [],
                dev1: { branch: 'teste (v2.3.0)', status: 'Lendo Spec do Kiro e cenários BDD da QA.' },
                dev2: { branch: 'feat/AB#1235', status: 'Trabalhando isolado na máquina local dele.' },
                teste: { ver: 'v2.3.0', status: 'Ambiente de testes intacto (v2.3.0).' },
                homol: { ver: 'v2.3.0', status: 'Ambiente de homologação intacto (v2.3.0).' },
                main: { ver: 'v2.3.0', status: 'Produção rodando v2.3.0 sem interrupção.' }
            }
        },
        {
            num: '03', short: 'Local Dev 1: Branch', env: 'Máquina Local', envClass: 'env-local',
            title: '💻 Máquina Local do Dev 1: sincroniza e cria branch isolada',
            desc: 'Dev 1 puxa AB#1234 para si. Na PRÓPRIA MÁQUINA (VS Code / Kiro IDE), ele atualiza a branch base "teste" e cria a branch exclusiva feat/AB#1234-checkout-pix. Tudo o que ele altera existe SOMENTE no notebook dele — não afeta Dev 2, QA, Homol nem Produção!',
            actors: ['💻 Dev 1 (Máquina Local)', '💻 Dev 2 (Em paralelo)', '🤖 Kiro'],
            actions: [
                'Dev 1 executa git checkout teste && git pull para partir do código mais recente de testes.',
                'Dev 1 cria branch curta com ID do Azure Boards: git checkout -b feat/AB#1234-checkout-pix.',
                'Enquanto isso, Dev 2 segue codando feat/AB#1235 na máquina dele — zero conflito entre os dois!'
            ],
            whyMatters: 'Por que criar branch local? Porque o notebook do Dev é uma "bancada de trabalho" isolada: ele pode errar, refatorar e experimentar sem derrubar nenhum ambiente compartilhado.',
            branch: '💻 Local Dev 1: feat/AB#1234-checkout-pix', gitStage: 1,
            gitCmd: '# Executado no terminal da MÁQUINA LOCAL do Dev 1:\ngit checkout teste\ngit pull origin teste\ngit checkout -b feat/AB#1234-checkout-pix',
            ghaStatus: '⏸️ Ainda só no notebook do Dev 1', ghaDesc: 'O GitHub ainda nem sabe que essa branch existe — está 100% local.',
            kiroDesc: 'Kiro IDE acompanha as tasks da Spec localmente e move AB#1234 para 3. In Progress.',
            tags: ['kiro:in-dev', 'dev:1', 'branch:local'], boardCol: 'dev',
            boardReason: 'Dev 1 iniciou o card AB#1234 → coluna 3. In Progress.',
            topo: {
                active: ['dev1', 'dev2'],
                dev1: { branch: 'feat/AB#1234-checkout-pix', status: '⚡ CRIANDO CÓDIGO LOCAL em localhost:3000 com banco local/mock.' },
                dev2: { branch: 'feat/AB#1235-webhook', status: '⚡ Codando outra tarefa em paralelo na própria máquina (sem conflito!).' },
                teste: { ver: 'v2.3.0', status: 'Ainda não recebeu o código novo (v2.3.0).' },
                homol: { ver: 'v2.3.0', status: 'Intacto em v2.3.0.' },
                main: { ver: 'v2.3.0', status: 'Produção 100% protegida em v2.3.0.' }
            }
        },
        {
            num: '04', short: 'Local: Test & Push', env: 'Máquina Local', envClass: 'env-local',
            title: '💻 Máquina Local do Dev 1: testa no localhost, commita e faz Push',
            desc: 'Antes de mostrar para o time, Dev 1 roda a aplicação no próprio computador (http://localhost:3000), executa os testes unitários locais, commita citando AB#1234 e envia a branch para o GitHub (git push).',
            actors: ['💻 Dev 1 (Local → GitHub)', '🤖 Kiro (Auto-Link)'],
            actions: [
                'Dev 1 testa o fluxo no próprio navegador em localhost:3000 e roda npm test localmente.',
                'Faz commit semântico citando AB#1234 (isso cria vínculo automático no Azure DevOps!).',
                'Executa git push -u origin feat/AB#1234-checkout-pix: agora a branch existe no GitHub (ainda SEM mexer em teste, homol ou main!).'
            ],
            whyMatters: 'Testar na máquina local primeiro evita gastar tempo do Dev 2 e da QA com erros básicos de compilação ou lógica quebrada.',
            branch: 'GitHub origin/feat/AB#1234-checkout-pix', gitStage: 2,
            gitCmd: '# Na máquina local do Dev 1:\nnpm test                           # ✅ Testes unitários OK no localhost\ngit add .\ngit commit -m "feat(pix): gerar QR Code Pix AB#1234"\ngit push -u origin feat/AB#1234-checkout-pix',
            ghaStatus: '📤 Branch enviada ao GitHub', ghaDesc: 'Branch publicada no remoto, pronta para abrir Pull Request mirando "teste".',
            kiroDesc: 'Commit com AB#1234 vincula automaticamente o código ao card no Azure DevOps.',
            tags: ['kiro:in-dev', 'unit-tests:ok', 'pushed'], boardCol: 'dev',
            boardReason: 'Commit vinculado ao card AB#1234; continua em 3. In Progress até abrir o PR.',
            topo: {
                active: ['dev1'],
                dev1: { branch: 'feat/AB#1234-checkout-pix', status: '✅ Testou em localhost:3000 e enviou branch para o GitHub (git push).' },
                dev2: { branch: 'feat/AB#1235-webhook', status: 'Segue na tarefa dele sem ser impactado.' },
                teste: { ver: 'v2.3.0', status: 'Ainda em v2.3.0 (nenhum merge feito ainda).' },
                homol: { ver: 'v2.3.0', status: 'Intacto em v2.3.0.' },
                main: { ver: 'v2.3.0', status: 'Intacto em v2.3.0.' }
            }
        },
        {
            num: '05', short: 'PR → teste + CI', env: 'GitHub PR', envClass: 'env-teste',
            title: '🔀 Pull Request (feat/AB#1234 → teste) dispara CI automático',
            desc: 'Dev 1 abre um Pull Request no GitHub pedindo para juntar feat/AB#1234-checkout-pix na branch "teste". Imediatamente o GitHub Actions roda a esteira de CI (Lint + Build + Testes + Segurança) e o card anda sozinho para 4. Code Review.',
            actors: ['💻 Dev 1 (Abre PR)', '⚡ GitHub Actions (CI)', '🤖 Kiro (AI Review)'],
            actions: [
                'Dev 1 abre PR: base = teste ← compare = feat/AB#1234-checkout-pix (NUNCA direto na main!).',
                'GitHub Actions (evento pull_request) roda Lint, Testes Unitários, Build e SAST automaticamente.',
                'Se o CI falhar (vermelho ❌), o botão de Merge fica BLOQUEADO até Dev 1 corrigir localmente e dar novo push.'
            ],
            whyMatters: 'Por que abrir PR mirando "teste" e não "main"? Porque o código novo precisa primeiro passar pela revisão de outro Dev e pela validação da QA antes de chegar perto de Homologação e Produção.',
            branch: 'PR #42: feat/AB#1234 → teste', gitStage: 3,
            gitCmd: '# Via GitHub UI ou CLI:\ngh pr create --base teste --head feat/AB#1234-checkout-pix \\\n  --title "feat(pix): checkout Pix AB#1234"\n# ⚡ GitHub Actions dispara workflow ci-pr.yml → ✅ Checks Verdes!',
            ghaStatus: '⚡ Rodando CI (Lint + Unit + Build + SAST)', ghaDesc: 'Checks obrigatórios no PR #42. Só libera aprovação se tudo ficar verde.',
            kiroDesc: 'Kiro revisa o diff do PR contra a Spec, move AB#1234 → Code Review e aplica kiro:pr-open.',
            tags: ['kiro:pr-open', 'ci:passing', 'target:teste'], boardCol: 'review',
            boardReason: 'PR #42 aberto + CI verde → GitHub Actions moveu AB#1234 para 4. Code Review.',
            topo: {
                active: ['dev1', 'dev2'],
                dev1: { branch: 'feat/AB#1234-checkout-pix', status: 'Abriu PR #42 mirando "teste" e aguarda revisão do Dev 2.' },
                dev2: { branch: 'feat/AB#1235 + Review', status: '🔔 Notificado no GitHub para revisar o PR #42 do Dev 1.' },
                teste: { ver: 'v2.3.0', status: 'Aguardando aprovação do PR #42 para receber o código.' },
                homol: { ver: 'v2.3.0', status: 'Intacto em v2.3.0.' },
                main: { ver: 'v2.3.0', status: 'Intacto em v2.3.0.' }
            }
        },
        {
            num: '06', short: 'Dev 2: Review & Merge', env: 'Code Review', envClass: 'env-local',
            title: '💻 Máquina do Dev 2: revisa o PR, testa se quiser e aprova Merge em teste',
            desc: 'Nenhum Dev aprova o próprio código (regra de 4 olhos). Dev 2 lê o diff no GitHub — e se for complexo, pode baixar a branch do Dev 1 na máquina dele (git checkout feat/AB#1234-checkout-pix) para testar localmente — aprova e faz Squash & Merge na branch "teste".',
            actors: ['💻 Dev 2 (Revisor)', '💻 Dev 1 (Ajustes)', '🤖 Kiro'],
            actions: [
                'Dev 2 analisa legibilidade, segurança, tratamento de erro e cobertura de testes no PR #42.',
                'Se necessário, Dev 2 testa localmente na própria máquina (git fetch && git checkout feat/AB#1234-checkout-pix).',
                'Dev 2 clica em Approve ✅ + Squash & Merge para a branch "teste" (branch da feature é apagada após o merge).'
            ],
            whyMatters: 'Dois pares de olhos evitam débito técnico e garantem que os 2 Devs conheçam o código (sem "dono único" de módulo).',
            branch: 'Merged em teste ✅', gitStage: 4,
            gitCmd: '# Opcional na máquina local do Dev 2 (se quiser testar rodando):\ngit fetch origin\ngit checkout feat/AB#1234-checkout-pix && npm run dev\n\n# No GitHub: Dev 2 aprova PR #42 → Squash & Merge em "teste" ✅',
            ghaStatus: '🚀 Merge detectado na branch teste!', ghaDesc: 'O evento push na branch "teste" vai acionar o deploy automático agora.',
            kiroDesc: 'Kiro registra aprovação de pares (review:approved) e limpa branch temporária.',
            tags: ['review:approved', 'merged:teste'], boardCol: 'review',
            boardReason: 'Dev 2 aprovou e mergeou PR #42 na branch "teste". Pipeline de deploy iniciando...',
            topo: {
                active: ['dev2', 'teste'],
                dev1: { branch: 'teste (atualizada)', status: 'PR aprovado! Pode puxar próximo card ou acompanhar QA.' },
                dev2: { branch: 'PR #42 Aprovado ✅', status: 'Revisou o código do Dev 1 e fez Merge na branch "teste".' },
                teste: { ver: 'Buildando v2.4.0-rc1...', status: '⚡ Recebeu o código novo via Merge! Preparando deploy.' },
                homol: { ver: 'v2.3.0', status: 'Ainda em v2.3.0 (não recebeu código não-testado!).' },
                main: { ver: 'v2.3.0', status: 'Produção intacta em v2.3.0.' }
            }
        },
        {
            num: '07', short: 'Deploy em TESTE', env: 'Ambiente TESTE', envClass: 'env-teste',
            title: '⚡ GitHub Actions faz Deploy Automático no ambiente TESTE',
            desc: 'Assim que o merge entra na branch "teste", o GitHub Actions compila o pacote (artefato imutável), publica automaticamente no servidor de Testes (teste.app.empresa.com) e move AB#1234 no Azure Boards para 5. Teste (QA) avisando a QA!',
            actors: ['⚡ GitHub Actions (CD)', '📋 Azure DevOps Boards', '🤖 Kiro'],
            actions: [
                'Workflow deploy-teste.yml dispara automaticamente no push da branch "teste".',
                'Publica a nova versão em https://teste.app.empresa.com (banco de dados de testes/sintético).',
                'Chama API do Azure DevOps: move AB#1234 para "5. Teste (QA)" e adiciona tag env:teste + aviso no Teams/Slack da QA.'
            ],
            whyMatters: 'Deploy 100% automático elimina "na minha máquina funcionava" e o Dev nunca precisa copiar arquivos manualmente para servidor.',
            branch: 'teste (deployado em teste.app.empresa.com)', gitStage: 5,
            gitCmd: '# Automático pelo GitHub Actions (on: push: branches: [teste]):\n1. npm ci && npm run build\n2. Deploy → https://teste.app.empresa.com ✅\n3. Azure Boards API → AB#1234 state="Teste (QA)" + tag="env:teste"',
            ghaStatus: '✅ Deploy TESTE concluído (v2.4.0-test.1)', ghaDesc: 'Servidor de testes atualizado automaticamente em ~2 minutos.',
            kiroDesc: 'Kiro atualiza o card com link do ambiente teste + tag kiro:ready-qa + env:teste.',
            tags: ['env:teste', 'kiro:ready-qa', 'v2.4.0-test.1'], boardCol: 'teste',
            boardReason: 'GitHub Actions publicou em teste.app.empresa.com e moveu AB#1234 para 5. Teste (QA).',
            topo: {
                active: ['teste'],
                dev1: { branch: 'teste', status: 'Acompanhando deploy em teste (0 ação manual de servidor).' },
                dev2: { branch: 'feat/AB#1235', status: 'Voltou para a história dele.' },
                teste: { ver: 'v2.4.0-test.1 ⚡', status: '✅ NO AR em teste.app.empresa.com! Pronto para a QA validar.' },
                homol: { ver: 'v2.3.0', status: 'Continua estável em v2.3.0.' },
                main: { ver: 'v2.3.0', status: 'Produção continua estável em v2.3.0.' }
            }
        },
        {
            num: '08', short: 'QA testa em TESTE', env: 'Ambiente TESTE', envClass: 'env-teste',
            title: '🧪 Máquina da QA: valida no ambiente TESTE (sem precisar compilar código!)',
            desc: 'A QA abre o navegador na máquina dela e acessa https://teste.app.empresa.com — além de rodar suítes E2E (Playwright/Cypress/Postman) apontando para a URL de TESTE. Ela valida os cenários BDD, bordas e regressão. Se achar bug, clique no botão vermelho acima "Simular Bug em QA"!',
            actors: ['🛡️ QA (Dona do Gate)', '💻 Dev 1 (Suporte)', '🤖 Kiro (Evidências)'],
            actions: [
                'QA NÃO compila código local do Dev: testa no servidor compartilhado teste.app.empresa.com.',
                'Valida todos os cenários Given/When/Then (caminho feliz, erro, timeout, responsivo, API).',
                'Tudo OK? QA anexa evidências no card AB#1234 e aplica tag qa:approved para liberar ida para HOMOL!'
            ],
            whyMatters: 'A separação é vital: no notebook do Dev existe código "cru"; no ambiente TESTE existe o código já integrado com o resto do time e rodando em infraestrutura real para a QA quebrar antes de chegar ao PO.',
            branch: 'teste ✅ Aprovado pela QA', gitStage: 5,
            gitCmd: '# Executado na MÁQUINA DA QA apontando para o servidor de TESTE:\nBASE_URL=https://teste.app.empresa.com npx playwright test pix.spec.ts\n# ✅ 14/14 cenários BDD aprovados!\n# QA adiciona evidências + tag "qa:approved" no card AB#1234.',
            ghaStatus: '✅ E2E & Qualidade Aprovados em TESTE', ghaDesc: 'Gate de QA vencido! Código está qualificado para subir para Homologação.',
            kiroDesc: 'Kiro registra evidências da QA no card e libera checklist de promoção para HOMOL.',
            tags: ['env:teste', 'qa:approved', 'e2e:pass'], boardCol: 'teste',
            boardReason: 'QA validou AB#1234 em teste.app.empresa.com e carimbou qa:approved.',
            topo: {
                active: ['teste'],
                dev1: { branch: 'teste', status: 'Disponível caso a QA encontre algum bug.' },
                dev2: { branch: 'feat/AB#1235', status: 'Segue na entrega paralela.' },
                teste: { ver: 'v2.4.0-test.1 ✅', status: '🛡️ QA na máquina dela validou em teste.app.empresa.com → APROVADO!' },
                homol: { ver: 'v2.3.0', status: 'Pronto para receber a versão aprovada pela QA.' },
                main: { ver: 'v2.3.0', status: 'Produção segue intacta em v2.3.0.' }
            }
        },
        {
            num: '09', short: 'PR teste → homol', env: 'Ambiente HOMOL', envClass: 'env-homol',
            title: '🟠 Promoção: PR (teste → homol) + Deploy Automático em Homologação',
            desc: 'Com o carimbo da QA, abre-se o Pull Request da branch "teste" para a branch "homol". Ao aprovar e mergear, o GitHub Actions publica automaticamente em https://homol.app.empresa.com (ambiente espelho de produção com dados anonimizados) e move AB#1234 para 6. Homol (PO/PM)!',
            actors: ['💻 Dev / Tech Lead (PR Release)', '⚡ GitHub Actions (CD)', '📋 Azure Boards'],
            actions: [
                'Abre PR de promoção: base = homol ← compare = teste (levando somente entregas aprovadas pela QA).',
                'Após merge em "homol", GitHub Actions dispara deploy-homol.yml automaticamente.',
                'Publica em homol.app.empresa.com (infra e banco espelho de produção) e move AB#1234 → 6. Homol (PO/PM).'
            ],
            whyMatters: 'Por que existe HOMOL separado de TESTE? Porque em TESTE os Devs fazem merges o dia todo (ambiente vivo/instável). Já HOMOL é estável e idêntico à produção para o PO, PM e stakeholders validarem com tranquilidade!',
            branch: 'PR #48: teste → homol (Deployed)', gitStage: 6,
            gitCmd: '# Promoção da branch teste para homol:\ngh pr create --base homol --head teste --title "release: v2.4.0-rc1 para HOMOL"\n# Merge aprovado → ⚡ GitHub Actions:\n#   Deploy → https://homol.app.empresa.com ✅\n#   Azure Boards → AB#1234 state="Homol (PO/PM)" + tag="env:homol"',
            ghaStatus: '🟠 Deploy HOMOL concluído (v2.4.0-rc1)', ghaDesc: 'Homologação atualizada automaticamente e notificação enviada ao PO e PM.',
            kiroDesc: 'Kiro gera Release Notes de negócio automaticamente e marca tag env:homol.',
            tags: ['env:homol', 'qa:approved', 'v2.4.0-rc1'], boardCol: 'homol',
            boardReason: 'GitHub Actions publicou em homol.app.empresa.com e moveu AB#1234 para 6. Homol (PO/PM).',
            topo: {
                active: ['teste', 'homol'],
                dev1: { branch: 'teste', status: 'Abriu PR teste → homol levando a feature aprovada.' },
                dev2: { branch: 'feat/AB#1235', status: 'Pode continuar mergeando em teste sem atrapalhar quem homologa em homol!' },
                teste: { ver: 'v2.4.0-test.1', status: 'Código promovido para homol.' },
                homol: { ver: 'v2.4.0-rc1 🟠', status: '✅ NO AR em homol.app.empresa.com! Aguardando aceite de PO e PM.' },
                main: { ver: 'v2.3.0', status: 'Produção ainda em v2.3.0 aguardando Go-Live.' }
            }
        },
        {
            num: '10', short: 'PO & PM em HOMOL', env: 'Ambiente HOMOL', envClass: 'env-homol',
            title: '🧑‍💼 PO & 🧭 PM fazem Homologação (UAT) e dão Aceite de Negócio',
            desc: 'PO e PM acessam https://homol.app.empresa.com nos computadores deles (também sem instalar nada!). Validam jornada completa do cliente, regras fiscais/Pix, textos, UX e métricas de negócio. Tudo validado → PO dá o Aceite Formal (po:accepted) e PM autoriza o Go-Live!',
            actors: ['🧑‍💼 PO (Aceite UAT)', '🧭 PM (Go-Live)', '🛡️ QA (Apoio)'],
            actions: [
                'PO confere cada Critério de Aceite da história AB#1234 em homol.app.empresa.com.',
                'PM valida aderência ao objetivo de negócio, comunicação com suporte/clientes e janela de publicação.',
                'PO marca tag po:accepted no Azure Boards → única autorização que destrava o PR para a branch MAIN.'
            ],
            whyMatters: 'Se o PO ou cliente pedir um ajuste de texto/regra na homologação, ainda dá tempo de corrigir antes de nenhum cliente real ver!',
            branch: 'homol ✅ Aceito por PO & PM', gitStage: 6,
            gitCmd: '# Validação de negócio em https://homol.app.empresa.com\n# PO verifica critérios de aceite → ✅ APROVADO!\n# Azure Boards AB#1234 recebe tag "po:accepted" + "go-live:ok".',
            ghaStatus: '✅ Gate de Negócio (UAT) Aprovado', ghaDesc: 'Autorização humana de PO/PM registrada para promoção à Produção (main).',
            kiroDesc: 'Kiro confirma que 100% dos critérios + aprovações (CI + Dev2 + QA + PO) estão cumpridos.',
            tags: ['env:homol', 'qa:approved', 'po:accepted'], boardCol: 'homol',
            boardReason: 'PO e PM homologaram em homol.app.empresa.com e autorizaram Go-Live (po:accepted).',
            topo: {
                active: ['homol'],
                dev1: { branch: 'teste', status: 'Aguardando sinal verde do PO/PM para subir à main.' },
                dev2: { branch: 'feat/AB#1235', status: 'Trabalhando na próxima entrega.' },
                teste: { ver: 'v2.4.0-test.1', status: 'Ambiente livre para próximas histórias.' },
                homol: { ver: 'v2.4.0-rc1 ✅', status: '🧑‍💼 PO & PM validaram em homol.app.empresa.com → GO-LIVE APROVADO!' },
                main: { ver: 'v2.3.0', status: 'Pronta para receber a release v2.4.0 via PR.' }
            }
        },
        {
            num: '11', short: 'PR homol → MAIN', env: 'PRODUÇÃO (MAIN)', envClass: 'env-main',
            title: '🚀 Promoção: PR (homol → main) + GitHub Actions publica em Produção',
            desc: 'A branch "main" é SAGRADA e protegida (ninguém faz push direto nela!). Abre-se PR homol → main. Com aprovação de Release, o merge acontece e o GitHub Actions cria a tag Git v2.4.0, publica em https://app.empresa.com (Produção) e executa Smoke Tests automáticos!',
            actors: ['⚡ GitHub Actions (Deploy PROD)', '💻 Dev / Release', '🧭 PM (Acompanha)'],
            actions: [
                'PR final: base = main ← compare = homol (somente o que já passou por Local → PR → TESTE → HOMOL!).',
                'Merge na main dispara deploy-prod.yml: cria Release Tag v2.4.0 e publica em app.empresa.com.',
                'Executa Smoke Test pós-deploy em produção; se falhar, faz Rollback automático para v2.3.0!'
            ],
            whyMatters: 'A branch "main" representa SEMPRE o que está rodando agora em Produção para clientes reais. Se der problema, sabe-se exatamente qual commit e tag v2.4.0 subiu.',
            branch: 'main 🏷️ v2.4.0 (PRODUÇÃO)', gitStage: 7,
            gitCmd: '# PR final para Produção (main protegida por Branch Protection):\ngh pr create --base main --head homol --title "release: v2.4.0 (Checkout Pix AB#1234)"\n# Merge aprovado → ⚡ GitHub Actions (on: push: branches: [main]):\n#   1. git tag v2.4.0 && Deploy → https://app.empresa.com 🚀\n#   2. Smoke Tests pós-deploy → ✅ 200 OK',
            ghaStatus: '🚀 Deploy PRODUÇÃO OK (v2.4.0 + Smoke Pass)', ghaDesc: 'Produção atualizada com zero downtime e tag imutável v2.4.0 criada.',
            kiroDesc: 'Kiro publica Changelog v2.4.0, vincula Release Tag ao card AB#1234 e checa saúde.',
            tags: ['env:prod', 'v2.4.0', 'kiro:released'], boardCol: 'done',
            boardReason: 'Deploy em Produção (main) + Smoke Test OK → GitHub Actions moveu AB#1234 para 7. Done (MAIN)!',
            topo: {
                active: ['homol', 'main'],
                dev1: { branch: 'teste', status: 'Monitorando logs iniciais pós-deploy (15 min).' },
                dev2: { branch: 'feat/AB#1235', status: 'Sincroniza branch local com novidades se necessário.' },
                teste: { ver: 'v2.4.0-test.1', status: 'Já contém v2.4.0 + próximas features.' },
                homol: { ver: 'v2.4.0-rc1', status: 'Promovido com sucesso para main.' },
                main: { ver: 'v2.4.0 🚀', status: '✅ PRODUÇÃO NO AR em app.empresa.com! Clientes usando Checkout Pix!' }
            }
        },
        {
            num: '12', short: 'Done & Telemetria', env: 'PRODUÇÃO (MAIN)', envClass: 'env-main',
            title: '✅ Valor Entregue, Métricas de Produção & Fluxo de Hotfix',
            desc: 'AB#1234 está em 7. Done (MAIN) com rastreabilidade total (Épico → Story → Spec Kiro → Commits → PRs → Tags → v2.4.0). PM mede adoção do Pix em produção, QA acompanha alertas e a squad está pronta pro próximo ciclo. (Quer ver o que acontece se der erro urgente em Produção? Clique em "🚒 Simular Hotfix" acima!)',
            actors: ['🧭 PM (Métricas)', '🧑‍💼 PO (Feedback)', '🛡️ QA (Alertas)', '🤖 Kiro (Audit)'],
            actions: [
                'Azure Boards fecha o card AB#1234 automaticamente com histórico completo de todas as tags.',
                'PM acompanha conversão real do Checkout Pix (Outcome vs. Output) no dashboard de produto.',
                'Se um bug crítico surgir em produção, usa-se uma branch hotfix/* saindo direto da MAIN (nunca da teste!).'
            ],
            whyMatters: 'Fluxo previsível = deploys frequentes, sem sexta-feira de terror, com rastreabilidade completa de quem pediu, quem codou, quem revisou, quem testou e quem homologou.',
            branch: 'main 🏷️ v2.4.0 (estável)', gitStage: 7,
            gitCmd: '# Ciclo completo com rastreabilidade 100%:\n# Local Dev 1 → PR (Dev 2) → teste (QA) → homol (PO/PM) → main (Clientes)\n# Se surgir erro crítico em Produção → botão "🚒 Simular Hotfix em Prod"!',
            ghaStatus: '✅ Produção Saudável · DORA Metrics Atualizadas', ghaDesc: 'Lead Time, Deployment Frequency e Change Failure Rate registrados.',
            kiroDesc: 'Kiro gera resumo executivo da release v2.4.0 e fecha o ciclo de governança.',
            tags: ['kiro:released', 'v2.4.0', 'done:verified'], boardCol: 'done',
            boardReason: 'Entrega concluída em 7. Done (MAIN) com telemetria ativa e zero trabalho manual no board.',
            topo: {
                active: ['main'],
                dev1: { branch: 'teste (v2.4.0)', status: 'Pronto para puxar próxima história de 2. Ready.' },
                dev2: { branch: 'feat/AB#1235', status: 'Abrirá o próximo PR para teste!' },
                teste: { ver: 'v2.4.0+', status: 'Recebendo próximas features da sprint.' },
                homol: { ver: 'v2.4.0', status: 'Sincronizado com produção.' },
                main: { ver: 'v2.4.0 ✅', status: '🎯 Clientes usando + PM medindo conversão Pix em tempo real.' }
            }
        }
    ];

    const BUG_QA_STEP = {
        num: '🐛', short: 'Bug em TESTE', env: 'LOOP DE BUG (QA)', envClass: '',
        title: '🔴 Desvio Real: QA achou Bug no ambiente TESTE — como volta pro Dev?',
        desc: 'Na etapa 08 (ambiente TESTE), a QA encontrou um erro (ex: timeout ao gerar QR Code Pix > R$ 5.000). A feature NÃO sobe para HOMOL nem MAIN! Veja o caminho exato: QA abre Bug AB#1299 → Dev 1 corrige na MÁQUINA LOCAL criando nova branch fix/ → Dev 2 revisa PR → Actions faz re-deploy em TESTE → QA retesta!',
        actors: ['🛡️ QA (Abre Bug)', '💻 Dev 1 (Corrige Local)', '💻 Dev 2 (Revisa Fix)', '⚡ Actions (Re-deploy)'],
        actions: [
            '1. QA registra Bug AB#1299 linkado ao AB#1234 com print/vídeo + tag bug:qa (card volta para 3. In Progress).',
            '2. Na MÁQUINA LOCAL, Dev 1 puxa "teste" (git pull) e cria branch fix/AB#1299-pix-timeout.',
            '3. Dev 1 cria teste unitário que reproduz o bug, corrige, testa em localhost e abre novo PR → "teste".',
            '4. Dev 2 aprova o PR → GitHub Actions faz re-deploy automático em teste.app.empresa.com → QA retesta e aprova!'
        ],
        whyMatters: 'Perceba como HOMOL e MAIN ficaram 100% blindados! O bug morreu no ambiente TESTE antes de o PO ou qualquer cliente real vê-lo.',
        branch: 'fix/AB#1299-pix-timeout → PR → teste', gitStage: 5, isBug: true,
        gitCmd: '# Na MÁQUINA LOCAL do Dev 1 após QA abrir Bug AB#1299:\ngit checkout teste && git pull origin teste\ngit checkout -b fix/AB#1299-pix-timeout\n# Corrige + adiciona teste unitário para o bug não voltar nunca mais!\ngit commit -m "fix(pix): tratar timeout acima de 5k AB#1299"\ngit push -u origin fix/AB#1299-pix-timeout\n# Novo PR → Dev 2 aprova → Actions re-deploya em TESTE → QA retesta ✅',
        ghaStatus: '🔄 Re-build + Re-deploy automático em TESTE', ghaDesc: 'Apenas o ambiente TESTE é atualizado; HOMOL e MAIN permanecem intocados!',
        kiroDesc: 'Kiro vincula Bug AB#1299 ao AB#1234, marca bug:qa e exige teste de regressão no PR.',
        tags: ['bug:qa', 'rework:teste', 'fix:AB#1299'], boardCol: 'dev',
        boardReason: 'QA abriu Bug AB#1299 → AB#1234 voltou de 5. Teste (QA) para 3. In Progress (Dev 1).',
        topo: {
            active: ['dev1', 'teste'],
            dev1: { branch: 'fix/AB#1299-pix-timeout', status: '🔴 Corrigindo bug localmente + escrevendo teste unitário de regressão.' },
            dev2: { branch: 'feat/AB#1235', status: 'Aguarda PR do fix do Dev 1 para revisar com prioridade.' },
            teste: { ver: 'v2.4.0-test.1 🔴', status: '🐛 QA encontrou bug em teste.app.empresa.com — bloqueado p/ HOMOL!' },
            homol: { ver: 'v2.3.0 🛡️', status: '100% PROTEGIDO! Não recebeu o bug.' },
            main: { ver: 'v2.3.0 🛡️', status: '100% PROTEGIDO! Clientes não foram afetados.' }
        }
    };

    const HOTFIX_STEP = {
        num: '🚒', short: 'Hotfix em PROD', env: 'EMERGÊNCIA (MAIN)', envClass: '',
        title: '🚒 Emergência: Bug crítico em Produção (MAIN) — como funciona o Hotfix?',
        desc: 'E se um bug grave estourar em Produção (main) enquanto a branch "teste" já tem várias features inacabadas? NUNCA suba a branch "teste" inteira! O Dev cria uma branch hotfix/* saindo DIRETO da MAIN, corrige, testa com QA, mergeia direto na MAIN (v2.4.1) e depois faz back-merge em HOMOL e TESTE!',
        actors: ['🧭 PM/PO (Prioridade P0)', '💻 Dev 1 (Hotfix Local)', '💻 Dev 2 (Fast Review)', '🛡️ QA (Valida)', '⚡ Actions'],
        actions: [
            '1. Na MÁQUINA LOCAL, Dev 1 sai DIRETO da MAIN: git checkout main && git pull && git checkout -b hotfix/AB#1305-pix-500.',
            '2. Corrige APENAS o erro cirúrgico (sem misturar features novas que estão em "teste"!).',
            '3. Abre PR hotfix/AB#1305 → main (CI + Review rápido do Dev 2 + Validação da QA).',
            '4. GitHub Actions publica v2.4.1 em Produção IMEDIATAMENTE e dispara back-merge automático para homol e teste (para o bug não voltar na próxima release!).'
        ],
        whyMatters: 'Se você esquecer o back-merge (main → homol → teste), na próxima semana quando subirem homol → main o bug antigo volta para produção!',
        branch: 'main → hotfix/AB#1305 → main (v2.4.1) + back-merge', gitStage: 7, isHotfix: true,
        gitCmd: '# 1. Sair DIRETO da main (nunca da teste!):\ngit checkout main && git pull origin main\ngit checkout -b hotfix/AB#1305-pix-500\n# 2. Corrigir + Commit + Push + PR mirando MAIN:\ngit commit -m "fix(hotfix): corrigir erro 500 Pix AB#1305"\ngit push -u origin hotfix/AB#1305-pix-500\n# 3. Após deploy v2.4.1 em MAIN → Back-merge obrigatório em homol e teste!',
        ghaStatus: '🚒 Fast-Track Deploy PROD v2.4.1 + Back-merge', ghaDesc: 'Publica correção cirúrgica em Produção e sincroniza homol e teste.',
        kiroDesc: 'Kiro aplica tag hotfix:p0, registra incidente e verifica back-merge em homol/teste.',
        tags: ['hotfix:p0', 'v2.4.1', 'back-merge:ok'], boardCol: 'done',
        boardReason: 'Hotfix AB#1305 publicado direto na MAIN (v2.4.1) e sincronizado de volta para homol e teste.',
        topo: {
            active: ['dev1', 'main'],
            dev1: { branch: 'hotfix/AB#1305-pix-500', status: '🚒 Saiu direto da MAIN, fez fix cirúrgico local e abriu PR → main.' },
            dev2: { branch: 'Fast Review ⚡', status: 'Revisou o hotfix em prioridade máxima.' },
            teste: { ver: 'Recebe back-merge 🔄', status: 'Sincronizado com v2.4.1 para o bug não voltar!' },
            homol: { ver: 'Recebe back-merge 🔄', status: 'Sincronizado com v2.4.1.' },
            main: { ver: 'v2.4.1 🚒✅', status: 'Correção no ar em app.empresa.com sem subir features inacabadas!' }
        }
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
          does: ['Desenvolve outra história em paralelo na própria máquina sem conflito.', 'Revisa o PR do Dev 1 no GitHub (ou puxa a branch localmente p/ testar).', 'Aprova o PR e faz Squash & Merge em "teste", disparando o deploy p/ QA.'],
          not: 'Não carimba "LGTM" sem ler testes, segurança e critérios da história.' },
        { icon: '🛡️', name: 'QA — Quality Assurance', color: '#d97706', owns: 'BDD (Shift-Left) + Gate do Ambiente TESTE', envs: '3 Amigos → Ambiente TESTE (URL/E2E)',
          does: ['Define cenários BDD antes do Dev codar.', 'Na máquina dela, testa em teste.app.empresa.com (navegador + Playwright/Postman) sem compilar código.', 'Aprova ida para HOMOL (qa:approved) ou abre Bug AB#xxxx devolvendo ao Dev.'],
          not: 'Não precisa rodar ambiente local do Dev e não deixa bug conhecido subir para HOMOL.' },
        { icon: '🤖', name: 'Kiro AI + GitHub Actions', color: '#4f46e5', owns: 'Specs, Automação CI/CD, Tags e Azure Boards', envs: 'Transversal: Local · TESTE · HOMOL · MAIN',
          does: ['Gera Spec (.kiro/specs), valida DoR e faz revisão assistida do PR.', 'Deploy automático em teste, homol e main conforme o merge da branch.', 'Move cards no Azure Boards e aplica tags (env:teste, env:homol, v2.4.0) automaticamente.'],
          not: 'Não substitui o julgamento humano do Code Review (Dev 2), QA ou Aceite (PO).' }
    ];

    const YAML_TEXT = `name: Squad CI/CD (Local → Teste → Homol → Main + Azure Boards + Kiro)

on:
  pull_request:
    branches: [teste, homol, main]
    types: [opened, synchronize, reopened]
  push:
    branches: [teste, homol, main]

jobs:
  # 1) CI obrigatório em TODO Pull Request (bloqueia merge se falhar)
  ci_quality_gate:
    if: github.event_name == 'pull_request'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20' }
      - run: npm ci && npm run lint && npm test && npm run build
      - name: Mover Azure Boards → 4. Code Review + Tag Kiro
        run: |
          echo "Extrai AB#1234 do PR → State='Code Review' + Tag='kiro:pr-open'"

  # 2) Merge na branch TESTE → Deploy automático p/ QA (teste.app.empresa.com)
  deploy_teste_qa:
    if: github.event_name == 'push' && github.ref == 'refs/heads/teste'
    runs-on: ubuntu-latest
    environment: teste
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run build
      - name: Publicar em teste.app.empresa.com & Mover Boards → 5. Teste (QA)
        run: |
          echo "Deploy TESTE OK → State='Teste (QA)' + Tags='env:teste; kiro:ready-qa'"

  # 3) Merge na branch HOMOL → Deploy automático p/ PO & PM (homol.app.empresa.com)
  deploy_homol_uat:
    if: github.event_name == 'push' && github.ref == 'refs/heads/homol'
    runs-on: ubuntu-latest
    environment: homol
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run build
      - name: Publicar em homol.app.empresa.com & Mover Boards → 6. Homol (PO/PM)
        run: |
          echo "Deploy HOMOL OK → State='Homol (PO/PM)' + Tags='env:homol; qa:approved'"

  # 4) Merge na branch MAIN (Protegida) → Deploy em PRODUÇÃO (app.empresa.com)
  deploy_producao_main:
    if: github.event_name == 'push' && github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    environment: producao   # Exige aprovação humana (PO/PM) no GitHub Environments
    steps:
      - uses: actions/checkout@v4
      - run: npm ci && npm run build
      - name: Deploy Produção + Tag v2.4.0 + Smoke Test + Mover Boards → 7. Done (MAIN)
        run: |
          echo "Deploy PROD OK → Smoke 200 OK → State='Done' + Tags='env:prod; kiro:released; v2.4.0'"`;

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

            <!-- Base lines -->
            <line x1="122" y1="${yMain}" x2="758" y2="${yMain}" stroke="#a7f3d0" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="122" y1="${yHomol}" x2="758" y2="${yHomol}" stroke="#fde68a" stroke-width="3.5" stroke-linecap="round"/>
            <line x1="122" y1="${yTeste}" x2="758" y2="${yTeste}" stroke="#bae6fd" stroke-width="3.5" stroke-linecap="round"/>

            <!-- Baseline v2.3.0 -->
            <circle cx="142" cy="${yMain}" r="6.5" fill="#059669"/>
            <circle cx="142" cy="${yHomol}" r="6.5" fill="#d97706"/>
            <circle cx="142" cy="${yTeste}" r="6.5" fill="#0284c7"/>
            <text x="142" y="15" text-anchor="middle" font-size="9.5" font-weight="800" fill="#475569">v2.3.0</text>

            <!-- Branch out: teste -> feat (Local Dev 1) -->
            <path d="M 142 ${yTeste} C 172 ${yTeste}, 178 ${yFeat}, 212 ${yFeat}" fill="none" stroke="${stroke(on(1),'#7c3aed')}" stroke-width="3" opacity="${op(on(1))}"/>
            <line x1="212" y1="${yFeat}" x2="368" y2="${yFeat}" stroke="${stroke(on(2),'#7c3aed')}" stroke-width="3" opacity="${op(on(2))}"/>
            <circle cx="212" cy="${yFeat}" r="6.5" fill="${stroke(on(1),'#7c3aed')}"/>
            <text x="212" y="177" text-anchor="middle" font-size="9.5" font-weight="800" fill="${on(1)?'#6d28d9':'#94a3b8'}">Local Dev 1</text>

            <circle cx="292" cy="${yFeat}" r="6.5" fill="${stroke(on(2),'#7c3aed')}"/>
            <text x="292" y="177" text-anchor="middle" font-size="9.5" font-weight="800" fill="${on(2)?'#6d28d9':'#94a3b8'}">Test &amp; Push</text>

            <circle cx="368" cy="${yFeat}" r="6.5" fill="${stroke(on(3),'#6366f1')}"/>
            <text x="368" y="177" text-anchor="middle" font-size="9.5" font-weight="800" fill="${on(3)?'#4f46e5':'#94a3b8'}">PR + CI</text>

            <!-- Merge feat -> teste (Dev 2 Review) -->
            <path d="M 368 ${yFeat} C 402 ${yFeat}, 408 ${yTeste}, 442 ${yTeste}" fill="none" stroke="${stroke(on(4),'#0284c7')}" stroke-width="3.2" stroke-dasharray="${on(4)?'0':'4 4'}" opacity="${op(on(3))}"/>
            <circle cx="442" cy="${yTeste}" r="7.5" fill="${stroke(on(4),'#0284c7')}"/>
            <text x="442" y="136" text-anchor="middle" font-size="9.5" font-weight="800" fill="${on(4)?'#0369a1':'#94a3b8'}">Merge + QA</text>

            <!-- Bug loop if active -->
            ${isBug ? `
                <path d="M 442 ${yTeste} C 470 150, 496 160, 522 ${yTeste}" fill="none" stroke="#e11d48" stroke-width="3" stroke-dasharray="4 3"/>
                <circle cx="482" cy="154" r="6.5" fill="#e11d48"/>
                <text x="495" y="177" text-anchor="middle" font-size="9.5" font-weight="900" fill="#be123c">🐛 fix/AB#1299 → re-deploy</text>
            ` : ''}

            <!-- PR teste -> homol -->
            <path d="M 442 ${yTeste} C 488 ${yTeste}, 498 ${yHomol}, 548 ${yHomol}" fill="none" stroke="${stroke(on(6) && !isBug,'#d97706')}" stroke-width="3.2" stroke-dasharray="${on(6) && !isBug?'0':'4 4'}" opacity="${op(on(5))}"/>
            <circle cx="548" cy="${yHomol}" r="7.5" fill="${stroke(on(6) && !isBug,'#d97706')}"/>
            <text x="548" y="94" text-anchor="middle" font-size="9.5" font-weight="800" fill="${on(6) && !isBug?'#b45309':'#94a3b8'}">HOMOL (PO/PM)</text>

            <!-- PR homol -> main -->
            <path d="M 548 ${yHomol} C 592 ${yHomol}, 602 ${yMain}, 652 ${yMain}" fill="none" stroke="${stroke(on(7) && !isBug,'#059669')}" stroke-width="3.5" stroke-dasharray="${on(7) && !isBug?'0':'4 4'}" opacity="${op(on(6))}"/>
            <circle cx="652" cy="${yMain}" r="8.5" fill="${stroke(on(7) && !isBug,'#059669')}"/>
            <text x="652" y="15" text-anchor="middle" font-size="9.5" font-weight="900" fill="${on(7) && !isBug?'#047857':'#94a3b8'}">🚀 v2.4.0 PROD</text>

            <!-- Hotfix path if active -->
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

    function renderTopology(step) {
        const t = step.topo;
        const isOn = (k) => t.active.includes(k);
        const alertClass = (k) => (step.isBug && (k === 'dev1' || k === 'teste')) || (step.isHotfix && (k === 'dev1' || k === 'main')) ? 'c-alert' : '';
        return `
            <div class="fsf-card" style="padding:14px 16px;">
                <div class="fsf-row-between">
                    <div>
                        <strong style="font-size:0.88rem;">🖥️ Onde o código está AGORA? (Máquinas Locais → TESTE → HOMOL → MAIN)</strong>
                        <div style="font-size:0.74rem;color:#64748b;">Os cartões iluminados mostram quais máquinas e servidores estão ativos neste passo</div>
                    </div>
                    <span class="fsf-chip" style="background:#eef2ff;border-color:#c7d2fe;color:#3730a3;">Fluxo: Local → PR → TESTE → PR → HOMOL → PR → MAIN</span>
                </div>
                <div class="fsf-topo-grid">
                    <div class="fsf-env-box ${isOn('dev1') ? 'active c-local ' + alertClass('dev1') : ''}">
                        <div class="fsf-env-head">
                            <span class="fsf-env-title">💻 Máquina Dev 1</span>
                            <span class="fsf-env-pill" style="background:#f3e8ff;color:#6b21a8;">LOCAL</span>
                        </div>
                        <div class="fsf-env-url" title="${t.dev1.branch}">${t.dev1.branch}</div>
                        <div class="fsf-env-status">${t.dev1.status}</div>
                        <div class="fsf-env-who">📍 VS Code / Kiro · localhost:3000</div>
                    </div>

                    <div class="fsf-env-box ${isOn('dev2') ? 'active c-dev2' : ''}">
                        <div class="fsf-env-head">
                            <span class="fsf-env-title">💻 Máquina Dev 2</span>
                            <span class="fsf-env-pill" style="background:#e0e7ff;color:#3730a3;">LOCAL</span>
                        </div>
                        <div class="fsf-env-url" title="${t.dev2.branch}">${t.dev2.branch}</div>
                        <div class="fsf-env-status">${t.dev2.status}</div>
                        <div class="fsf-env-who">📍 Paralelo + Code Review (PR)</div>
                    </div>

                    <div class="fsf-env-box ${isOn('teste') ? 'active c-teste ' + alertClass('teste') : ''}">
                        <div class="fsf-env-head">
                            <span class="fsf-env-title">🧪 Ambiente TESTE</span>
                            <span class="fsf-env-pill" style="background:#e0f2fe;color:#0369a1;" title="${t.teste.ver}">${t.teste.ver}</span>
                        </div>
                        <div class="fsf-env-url" title="https://teste.app.empresa.com">teste.app.empresa.com</div>
                        <div class="fsf-env-status">${t.teste.status}</div>
                        <div class="fsf-env-who">🛡️ Máquina da QA testa AQUI (sem compilar!)</div>
                    </div>

                    <div class="fsf-env-box ${isOn('homol') ? 'active c-homol' : ''}">
                        <div class="fsf-env-head">
                            <span class="fsf-env-title">🟠 Ambiente HOMOL</span>
                            <span class="fsf-env-pill" style="background:#fef3c7;color:#b45309;" title="${t.homol.ver}">${t.homol.ver}</span>
                        </div>
                        <div class="fsf-env-url" title="https://homol.app.empresa.com">homol.app.empresa.com</div>
                        <div class="fsf-env-status">${t.homol.status}</div>
                        <div class="fsf-env-who">🧑‍💼 PO &amp; 🧭 PM fazem Aceite (UAT) aqui</div>
                    </div>

                    <div class="fsf-env-box ${isOn('main') ? 'active c-main ' + alertClass('main') : ''}">
                        <div class="fsf-env-head">
                            <span class="fsf-env-title">🚀 Ambiente MAIN</span>
                            <span class="fsf-env-pill" style="background:#d1fae5;color:#065f46;" title="${t.main.ver}">${t.main.ver}</span>
                        </div>
                        <div class="fsf-env-url" title="https://app.empresa.com">app.empresa.com 🔒</div>
                        <div class="fsf-env-status">${t.main.status}</div>
                        <div class="fsf-env-who">👥 Produção real · Branch protegida</div>
                    </div>
                </div>
            </div>
        `;
    }

    window.renderSquadCicdFlowSimulator = function (targetEl) {
        if (!targetEl) return;
        injectStyles();

        let state = { subTab: 'sim', idx: 0, mode: 'normal', timer: null }; // mode: 'normal' | 'bug' | 'hotfix'

        targetEl.innerHTML = `
            <div class="fsf-wrap">
                <div class="fsf-hero">
                    <div>
                        <div class="fsf-kicker">Fluxo Visual Passo a Passo · Máquinas Locais · TESTE · HOMOL · MAIN</div>
                        <h2>🎬 Fluxo Completo da Squad: Local → Branches → PR → GitHub Actions → Azure Boards &amp; Kiro</h2>
                        <p>Entenda visualmente o que acontece na máquina do Dev 1, do Dev 2, da QA e nos servidores <strong>TESTE</strong>, <strong>HOMOL</strong> e <strong>MAIN (Produção)</strong> — do Épico ao Deploy em 12 passos guiados.</p>
                    </div>
                    <div class="fsf-subtabs" id="fsf-subtabs">
                        <button class="fsf-subtab active" data-st="sim">🎬 Simulador (12 Passos)</button>
                        <button class="fsf-subtab" data-st="envs">🗺️ Local · Teste · Homol · Main</button>
                        <button class="fsf-subtab" data-st="roles">👥 Papéis da Squad (6)</button>
                        <button class="fsf-subtab" data-st="gha">⚡ Actions &amp; YAML</button>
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

        function renderSim() {
            const step = state.mode === 'bug' ? BUG_QA_STEP : (state.mode === 'hotfix' ? HOTFIX_STEP : STEPS[state.idx]);
            const isSpecial = state.mode !== 'normal';

            bodyEl.innerHTML = `
                <div class="fsf-card">
                    <div class="fsf-row-between">
                        <div>
                            <strong style="font-size:0.9rem;">Linha do Tempo Passo a Passo (01 a 12)</strong>
                            <span style="font-size:0.76rem;color:#64748b;margin-left:8px;">Clique em qualquer passo ou use ▶ Auto-Play</span>
                        </div>
                        <div style="display:flex;gap:7px;flex-wrap:wrap;">
                            <button class="fsf-btn" id="fsf-prev">← Anterior</button>
                            <button class="fsf-btn fsf-btn-pri" id="fsf-play">${state.timer ? '⏸ Pausar' : '▶ Auto-Play'}</button>
                            <button class="fsf-btn" id="fsf-next">Próximo →</button>
                            <button class="fsf-btn fsf-btn-bug ${state.mode === 'bug' ? 'active' : ''}" id="fsf-bug">${state.mode === 'bug' ? '✓ Voltar ao Fluxo Normal' : '🐛 Simular Bug em QA'}</button>
                            <button class="fsf-btn fsf-btn-hotfix ${state.mode === 'hotfix' ? 'active' : ''}" id="fsf-hotfix">${state.mode === 'hotfix' ? '✓ Voltar ao Fluxo Normal' : '🚒 Simular Hotfix em Prod'}</button>
                        </div>
                    </div>
                    <div class="fsf-steps-grid">
                        ${STEPS.map((s, i) => `
                            <button class="fsf-step-pill ${s.envClass} ${!isSpecial && state.idx === i ? 'active' : ''}" data-step="${i}">
                                <div style="font-size:0.66rem;font-weight:800;opacity:0.75;">PASSO ${s.num} · ${s.env}</div>
                                <div style="font-size:0.75rem;font-weight:800;margin-top:2px;">${s.short}</div>
                            </button>
                        `).join('')}
                    </div>
                </div>

                ${renderTopology(step)}

                <div class="fsf-main-grid">
                    <div class="fsf-card" style="margin-bottom:0;display:flex;flex-direction:column;gap:12px;">
                        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                            <span class="fsf-chip" style="background:${step.isBug ? '#ffe4e6' : (step.isHotfix ? '#ffedd5' : '#eef2ff')};border-color:${step.isBug ? '#fda4af' : (step.isHotfix ? '#fdba74' : '#c7d2fe')};color:${step.isBug ? '#be123c' : (step.isHotfix ? '#c2410c' : '#3730a3')};">
                                ${isSpecial ? step.env : `Passo ${step.num} de 12 · ${step.env}`}
                            </span>
                        </div>
                        <h3 style="margin:0;font-size:1.06rem;font-weight:900;color:#0f172a;line-height:1.35;">${step.title}</h3>
                        <p style="margin:0;font-size:0.84rem;color:#334155;line-height:1.58;">${step.desc}</p>
                        <div>
                            <div style="font-size:0.7rem;font-weight:900;text-transform:uppercase;color:#64748b;margin-bottom:6px;">Quem atua neste passo</div>
                            <div style="display:flex;gap:6px;flex-wrap:wrap;">
                                ${step.actors.map(a => `<span class="fsf-chip">${a}</span>`).join('')}
                            </div>
                        </div>
                        <div>
                            <div style="font-size:0.7rem;font-weight:900;text-transform:uppercase;color:#64748b;margin-bottom:6px;">O que acontece na prática</div>
                            <ul style="margin:0;padding-left:18px;font-size:0.81rem;color:#1e293b;line-height:1.6;">
                                ${step.actions.map(a => `<li>${a}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="fsf-callout">
                            <strong>💡 Por que isso importa?</strong> ${step.whyMatters}
                        </div>
                    </div>

                    <div style="display:flex;flex-direction:column;gap:14px;">
                        <div class="fsf-card" style="margin-bottom:0;">
                            <div class="fsf-row-between" style="margin-bottom:10px;">
                                <strong style="font-size:0.87rem;">🌿 Mapa de Branches (Local → TESTE → HOMOL → MAIN)</strong>
                                <span class="fsf-tag">${step.branch}</span>
                            </div>
                            ${buildGitSvg(step.gitStage, step.isBug, step.isHotfix)}
                            <pre class="fsf-code" style="margin-top:10px;">${step.gitCmd}</pre>
                        </div>

                        <div class="fsf-2col">
                            <div class="fsf-card" style="margin-bottom:0;">
                                <div style="font-size:0.7rem;font-weight:900;text-transform:uppercase;color:#64748b;margin-bottom:6px;">⚡ GitHub Actions (CI/CD)</div>
                                <div style="font-size:0.81rem;font-weight:800;color:#0f172a;margin-bottom:5px;">${step.ghaStatus}</div>
                                <p style="margin:0;font-size:0.78rem;color:#475569;line-height:1.5;">${step.ghaDesc}</p>
                            </div>
                            <div class="fsf-card" style="margin-bottom:0;">
                                <div style="font-size:0.7rem;font-weight:900;text-transform:uppercase;color:#64748b;margin-bottom:6px;">🤖 Kiro + Tags no Azure Boards</div>
                                <p style="margin:0 0 8px;font-size:0.78rem;color:#475569;line-height:1.5;">${step.kiroDesc}</p>
                                <div style="display:flex;gap:5px;flex-wrap:wrap;">
                                    ${step.tags.map(tg => `<span class="fsf-tag ${step.isBug ? 'err' : (step.isHotfix ? 'warn' : (step.boardCol === 'done' ? 'ok' : ''))}">#${tg}</span>`).join('')}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="fsf-card">
                    <div class="fsf-row-between">
                        <div>
                            <strong style="font-size:0.9rem;">📋 Azure DevOps Boards — Movimento Automático do Card AB#1234</strong>
                            <div style="font-size:0.76rem;color:#475569;margin-top:2px;"><strong>Motivo do estado atual:</strong> ${step.boardReason}</div>
                        </div>
                        <span class="fsf-chip" style="background:#ecfdf5;border-color:#a7f3d0;color:#065f46;">✓ Colunas sincronizadas com PRs &amp; Deploys</span>
                    </div>
                    <div class="fsf-board">
                        ${BOARD_COLS.map(col => {
                            const here = step.boardCol === col.id;
                            return `
                                <div class="fsf-col ${here ? (step.isBug ? 'bug' : 'active') : ''}">
                                    <div class="fsf-col-title">${col.name}</div>
                                    ${here ? `
                                        <div class="fsf-wi-card ${step.isBug ? 'bug' : ''}">
                                            <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;flex-wrap:wrap;">
                                                <span style="font-size:0.68rem;font-weight:900;font-family:ui-monospace,monospace;color:${step.isBug ? '#be123c' : '#4f46e5'};">${step.isHotfix ? 'AB#1305' : 'AB#1234'}</span>
                                                <span style="font-size:0.62rem;font-weight:800;color:#64748b;white-space:nowrap;">${step.isHotfix ? 'Hotfix P0' : 'User Story'}</span>
                                            </div>
                                            <div style="font-size:0.76rem;font-weight:800;color:#0f172a;line-height:1.3;">${step.isHotfix ? 'Fix Erro 500 Pix (Prod)' : 'Checkout Pix Instantâneo'}</div>
                                            <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:2px;">
                                                ${step.tags.map(tg => `<span class="fsf-tag ${step.isBug ? 'err' : (step.isHotfix ? 'warn' : (col.id === 'done' ? 'ok' : ''))}" style="font-size:0.63rem;padding:2px 5px;">${tg}</span>`).join('')}
                                            </div>
                                        </div>
                                    ` : '<div style="font-size:0.7rem;color:#94a3b8;font-style:italic;margin-top:auto;">—</div>'}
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
            bodyEl.querySelector('#fsf-play').addEventListener('click', () => {
                if (state.timer) {
                    stopPlay();
                    renderSim();
                } else {
                    state.mode = 'normal';
                    state.timer = setInterval(() => {
                        state.idx = (state.idx + 1) % STEPS.length;
                        renderSim();
                    }, 4800);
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
                    <strong style="font-size:0.92rem;">⚡ Tabela de Gatilhos: Quando o GitHub Actions publica e move o Azure Boards?</strong>
                    <div style="overflow-x:auto;margin-top:10px;">
                        <table class="fsf-table">
                            <thead>
                                <tr>
                                    <th>Evento no GitHub</th>
                                    <th>Branch Alvo</th>
                                    <th>Ambiente Publicado</th>
                                    <th>Coluna no Azure Boards</th>
                                    <th>Tags (Kiro + Pipeline)</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><code>pull_request (opened/sync)</code></td>
                                    <td><code>feat/* → teste</code></td>
                                    <td>Apenas CI (Lint + Unit + Build + SAST)</td>
                                    <td><strong>4. Code Review</strong></td>
                                    <td><span class="fsf-tag">#kiro:pr-open</span> <span class="fsf-tag">#ci:passing</span></td>
                                </tr>
                                <tr>
                                    <td><code>push (merge PR)</code></td>
                                    <td><code>teste</code></td>
                                    <td>🧪 <code>teste.app.empresa.com</code> (QA)</td>
                                    <td><strong>5. Teste (QA)</strong></td>
                                    <td><span class="fsf-tag">#env:teste</span> <span class="fsf-tag">#kiro:ready-qa</span></td>
                                </tr>
                                <tr>
                                    <td><code>push (merge PR)</code></td>
                                    <td><code>homol</code></td>
                                    <td>🟠 <code>homol.app.empresa.com</code> (PO/PM)</td>
                                    <td><strong>6. Homol (PO/PM)</strong></td>
                                    <td><span class="fsf-tag warn">#env:homol</span> <span class="fsf-tag">#qa:approved</span></td>
                                </tr>
                                <tr>
                                    <td><code>push (merge PR aprovado)</code></td>
                                    <td><code>main 🔒</code></td>
                                    <td>🚀 <code>app.empresa.com</code> (Produção + Smoke)</td>
                                    <td><strong>7. Done (MAIN)</strong></td>
                                    <td><span class="fsf-tag ok">#env:prod</span> <span class="fsf-tag ok">#v2.4.0</span> <span class="fsf-tag ok">#kiro:released</span></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div class="fsf-card">
                    <div class="fsf-row-between" style="margin-bottom:10px;">
                        <strong style="font-size:0.9rem;">📄 Workflow Completo (.github/workflows/squad-cicd.yml)</strong>
                        <button class="fsf-btn fsf-btn-pri" id="fsf-copy-yaml">📋 Copiar YAML</button>
                    </div>
                    <pre class="fsf-code">${YAML_TEXT.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</pre>
                </div>
            `;
            const copyBtn = bodyEl.querySelector('#fsf-copy-yaml');
            if (copyBtn) {
                copyBtn.addEventListener('click', () => {
                    if (navigator.clipboard) navigator.clipboard.writeText(YAML_TEXT).catch(() => {});
                    copyBtn.textContent = '✅ YAML Copiado!';
                    setTimeout(() => { copyBtn.textContent = '📋 Copiar YAML'; }, 2000);
                });
            }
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
