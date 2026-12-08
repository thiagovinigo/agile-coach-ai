// Simulador Visual Interativo: Squad (1 PM · 1 PO · 2 Devs · 1 QA) + Git/PR + GitHub Actions + Azure DevOps Boards + Kiro
// 100% autocontido (sem dependências externas), montável em qualquer aba fullWidth via window.renderSquadCicdFlowSimulator(targetEl)
(function () {
    function injectStyles() {
        if (document.getElementById('fsf-sim-styles')) return;
        const st = document.createElement('style');
        st.id = 'fsf-sim-styles';
        st.textContent = `
            .fsf-wrap { padding: 12px 6px 48px; max-width: 1200px; margin: 0 auto; font-family: 'Inter', 'Segoe UI', system-ui, sans-serif; color: #0f172a; }
            .fsf-hero {
                background: linear-gradient(135deg, #0f172a 0%, #1e1b4b 55%, #0c4a6e 100%);
                color: #f8fafc; border-radius: 18px; padding: 22px 24px; margin-bottom: 18px;
                border: 1px solid rgba(99, 102, 241, 0.35); box-shadow: 0 12px 30px rgba(2, 6, 23, 0.16);
                display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap;
            }
            .fsf-kicker { font-size: 0.72rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #7dd3fc; margin-bottom: 4px; }
            .fsf-hero h2 { margin: 0 0 6px; font-size: 1.35rem; font-weight: 900; color: #fff !important; border: none !important; padding: 0 !important; }
            .fsf-hero p { margin: 0; font-size: 0.88rem; color: #cbd5e1; max-width: 720px; line-height: 1.5; }
            .fsf-subtabs { display: flex; gap: 8px; flex-wrap: wrap; }
            .fsf-subtab {
                border: 1px solid rgba(148, 163, 184, 0.35); background: rgba(15, 23, 42, 0.65); color: #e2e8f0;
                padding: 8px 14px; border-radius: 10px; font-size: 0.79rem; font-weight: 800; cursor: pointer; font-family: inherit;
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
                border: 1px solid #cbd5e1; background: #f8fafc; color: #0f172a; padding: 7px 13px; border-radius: 9px;
                font-size: 0.78rem; font-weight: 800; cursor: pointer; font-family: inherit; transition: all 0.14s ease;
            }
            .fsf-btn:hover { background: #eff6ff; border-color: #93c5fd; }
            .fsf-btn-pri { background: #4f46e5; border-color: #4f46e5; color: #fff; }
            .fsf-btn-pri:hover { background: #4338ca; border-color: #4338ca; color: #fff; }
            .fsf-btn-bug { background: #fff1f2; border-color: #fda4af; color: #be123c; }
            .fsf-btn-bug.active, .fsf-btn-bug:hover { background: #e11d48; border-color: #e11d48; color: #fff; }

            .fsf-steps-grid { display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 8px; margin-top: 12px; }
            @media (max-width: 1020px) { .fsf-steps-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); } }
            @media (max-width: 560px) { .fsf-steps-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
            .fsf-step-pill {
                border: 1.5px solid #e2e8f0; background: #f8fafc; color: #334155; border-radius: 11px;
                padding: 8px 10px; text-align: left; cursor: pointer; font-family: inherit; transition: all 0.14s ease;
            }
            .fsf-step-pill:hover { border-color: #818cf8; background: #eef2ff; }
            .fsf-step-pill.active { background: #4f46e5; border-color: #4f46e5; color: #fff; box-shadow: 0 5px 14px rgba(79, 70, 229, 0.28); }

            .fsf-main-grid { display: grid; grid-template-columns: 5fr 7fr; gap: 16px; margin-bottom: 16px; }
            @media (max-width: 960px) { .fsf-main-grid { grid-template-columns: 1fr; } }
            .fsf-2col { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
            @media (max-width: 720px) { .fsf-2col { grid-template-columns: 1fr; } }

            .fsf-chip {
                display: inline-flex; align-items: center; gap: 5px; font-size: 0.76rem; font-weight: 800;
                padding: 4px 10px; border-radius: 8px; background: #f1f5f9; color: #1e293b; border: 1px solid #cbd5e1;
            }
            .fsf-code {
                background: #0f172a; color: #e2e8f0; border-radius: 12px; padding: 12px 14px;
                font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 0.76rem;
                line-height: 1.55; overflow-x: auto; white-space: pre-wrap; margin: 0;
            }
            .fsf-tag {
                display: inline-block; font-family: ui-monospace, monospace; font-size: 0.72rem; font-weight: 800;
                padding: 3px 8px; border-radius: 6px; border: 1px solid #c7d2fe; background: #eef2ff; color: #3730a3;
            }
            .fsf-tag.ok { border-color: #6ee7b7; background: #ecfdf5; color: #065f46; }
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
            .fsf-col-title { font-size: 0.69rem; font-weight: 900; text-transform: uppercase; letter-spacing: 0.04em; color: #475569; }
            .fsf-col.active .fsf-col-title { color: #1e3a8a; }
            .fsf-col.bug .fsf-col-title { color: #9f1239; }
            .fsf-wi-card {
                background: #fff; border: 1px solid #cbd5e1; border-left: 4px solid #4f46e5;
                border-radius: 9px; padding: 9px 10px; box-shadow: 0 4px 10px rgba(15, 23, 42, 0.08);
                display: flex; flex-direction: column; gap: 5px;
            }
            .fsf-wi-card.bug { border-left-color: #e11d48; }
            .fsf-roles-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 14px; }
            .fsf-table { width: 100%; border-collapse: collapse; font-size: 0.78rem; }
            .fsf-table th { text-align: left; padding: 8px 10px; background: #f1f5f9; color: #334155; font-weight: 800; border-bottom: 1.5px solid #cbd5e1; }
            .fsf-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; color: #1e293b; vertical-align: top; }
        `;
        document.head.appendChild(st);
    }

    const BOARD_COLS = [
        { id: 'new', name: '1. New / Discovery' },
        { id: 'ready', name: '2. Ready (DoR)' },
        { id: 'dev', name: '3. In Progress' },
        { id: 'review', name: '4. Code Review' },
        { id: 'qa', name: '5. QA / HML' },
        { id: 'prod_wait', name: '6. Ready p/ Prod' },
        { id: 'done', name: '7. Done (PROD)' }
    ];

    const STEPS = [
        {
            num: '01', short: 'Discovery & Épico', env: 'Estratégia',
            title: 'PM define Problema, OKR & Épico; Kiro faz Pré-Análise',
            desc: 'O PM valida o problema com clientes/negócio, define o Outcome esperado e cria o Épico/Feature no Azure DevOps Boards. O Kiro lê a visão e já aponta dependências e riscos.',
            actors: ['🧭 PM (Dono)', '🧑‍💼 PO (Alinha)', '🤖 Kiro (Triagem)'],
            actions: [
                'PM cria Épico/Feature no Azure DevOps com problema, hipótese e métrica de sucesso.',
                'PM e PO definem prioridade relativa no roadmap (WSJF / RICE).',
                'Kiro lê o Work Item, sugere fatiamento inicial e aplica tag kiro:discovery.'
            ],
            branch: 'main (estável em produção)', gitNode: 0,
            gitCmd: '# Ainda não existe branch aberta — foco 100% em clareza de negócio e Spec.\n# Card nasce no Azure DevOps Boards na coluna 1. New / Discovery.',
            ghaStatus: '⏸️ Aguardando', ghaDesc: 'Nenhum workflow disparado ainda — código só começa após DoR fechado.',
            kiroDesc: 'Kiro detecta novo Épico/Feature no Boards e carimba a tag inicial de descoberta.',
            tags: ['kiro:discovery', 'prio:q2'], boardCol: 'new',
            boardReason: 'PM criou o item na coluna 1. New / Discovery.'
        },
        {
            num: '02', short: 'Refino & 3 Amigos', env: 'Backlog (DoR)',
            title: 'PO fatia User Story + 3 Amigos (PO + Devs + QA) fecham BDD',
            desc: 'O PO transforma a Feature na User Story AB#1234 (INVEST). Nos 3 Amigos (15 min), Dev 1, Dev 2 e QA escrevem critérios Given/When/Then (feliz + bordas + erro) antes do código.',
            actors: ['🧑‍💼 PO (Dono)', '💻 Dev 1 & 2', '🛡️ QA (BDD)', '🤖 Kiro (DoR Check)'],
            actions: [
                'PO detalha User Story AB#1234 pequena (entregável em 1–3 dias).',
                'QA fecha cenários BDD (Shift-Left) junto com PO e Devs antes de codar.',
                'Kiro audita automaticamente o checklist de DoR e aplica tag kiro:dor-ok!'
            ],
            branch: 'main (estável)', gitNode: 0,
            gitCmd: '# Critérios BDD + Spec aprovados no card AB#1234.\n# História liberada na coluna Ready para qualquer Dev puxar!',
            ghaStatus: '⏸️ Aguardando', ghaDesc: 'Qualidade já garantida antes da 1ª linha de código via critérios BDD.',
            kiroDesc: 'Kiro valida DoR no card AB#1234, gera Spec enxuta e move para Ready.',
            tags: ['kiro:dor-ok', 'bdd:ready'], boardCol: 'ready',
            boardReason: 'PO + Kiro validaram o DoR e moveram AB#1234 para 2. Ready (DoR).'
        },
        {
            num: '03', short: 'Abre Branch (Dev)', env: 'Local / DEV',
            title: 'Dev 1 puxa AB#1234 e abre Branch Curta com o ID do card',
            desc: 'Dev 1 puxa AB#1234 do topo de Ready, cria branch padronizada feature/AB#1234-checkout-pix e desenvolve com testes unitários (enquanto Dev 2 atua em outra branch isolada, ex: AB#1235).',
            actors: ['💻 Dev 1 (Codifica)', '🤖 Kiro (Auto-Tag)'],
            actions: [
                'Dev 1 cria branch curta (1–3 dias) a partir de main/homolog com AB#1234 no nome.',
                'Commits sempre referenciam AB#1234 para rastreabilidade automática.',
                'Dev 2 trabalha em paralelo em outra história sem conflito de branch.'
            ],
            branch: 'feature/AB#1234-checkout-pix', gitNode: 1,
            gitCmd: 'git checkout main && git pull\ngit checkout -b feature/AB#1234-checkout-pix\ngit commit -m "feat(pix): valida expiracao do QR Code AB#1234"\ngit push -u origin feature/AB#1234-checkout-pix',
            ghaStatus: '🟡 Push Check', ghaDesc: 'GitHub Actions valida o push na branch e sincroniza o status com o Azure DevOps.',
            kiroDesc: 'Kiro detecta a branch vinculada a AB#1234, move o card para In Progress e aplica kiro:in-dev.',
            tags: ['kiro:dor-ok', 'kiro:in-dev', 'dev:dev1'], boardCol: 'dev',
            boardReason: 'Push na branch feature/AB#1234 moveu automaticamente AB#1234 para 3. In Progress!'
        },
        {
            num: '04', short: 'Pull Request + CI', env: 'CI (GitHub)',
            title: 'Dev 1 abre Pull Request → GitHub Actions valida → Dev 2 revisa',
            desc: 'Dev 1 abre PR pequeno (≤ 250 linhas) apontando para homolog com AB#1234 no título. O GitHub Actions roda Build, Lint e Testes; Kiro faz pré-review e Dev 2 aprova (zero auto-merge!).',
            actors: ['💻 Dev 1 (Abre PR)', '💻 Dev 2 (Revisa)', '⚡ GitHub Actions', '🤖 Kiro (Pré-Review)'],
            actions: [
                'Branch Protection exige CI Verde ✅ + 1 aprovação peer obrigatória (Dev 2).',
                'GitHub Actions roda Lint, Build, Segurança e Testes Unitários automaticamente.',
                'Kiro comenta revisão de Spec/segurança e aplica tags kiro:pr-open + kiro:ci-green.'
            ],
            branch: 'PR: feature/AB#1234 → homolog', gitNode: 2,
            gitCmd: 'gh pr create --base homolog --title "feat(pix): Checkout PIX (AB#1234)" \\\n  --body "Fecha AB#1234 · Testes unitarios 100% verdes"',
            ghaStatus: '✅ CI Verde', ghaDesc: 'CI verde liberou o PR para revisão humana cruzada do Dev 2.',
            kiroDesc: 'Kiro move o card para Code Review no Azure Boards e aplica kiro:pr-open + kiro:ci-green.',
            tags: ['kiro:pr-open', 'kiro:ci-green', 'review:dev2'], boardCol: 'review',
            boardReason: 'PR aberto + CI Verde moveram AB#1234 automaticamente para 4. Code Review!'
        },
        {
            num: '05', short: 'Merge & Deploy HML', env: 'Homologação (HML)',
            title: 'Merge em homolog dispara Deploy Automático HML via GitHub Actions',
            desc: 'Com aprovação do Dev 2 e CI verde, o PR é mergeado (Squash & Merge) em homolog. O GitHub Actions publica automaticamente no ambiente HML, roda testes de integração e aciona o QA.',
            actors: ['💻 Dev 1/2 (Merge)', '⚡ GitHub Actions (Deploy HML)', '🛡️ QA (Acionado)', '🤖 Kiro (Move Card)'],
            actions: [
                'Squash & Merge mantém o histórico limpo com vínculo exato a AB#1234.',
                'GitHub Actions faz deploy automático em HML + Smoke Test.',
                'Workflow + Kiro movem AB#1234 para QA / HML com tag kiro:hml-ready e cenários BDD.'
            ],
            branch: 'homolog (Deploy Automático HML)', gitNode: 3,
            gitCmd: '# Merge aprovado em homolog → GitHub Actions executa:\n# 1) Build + Deploy HML\n# 2) PATCH Azure Boards AB#1234 → State="QA / Homolog", Tag="kiro:hml-ready"',
            ghaStatus: '🚀 Deploy HML OK', ghaDesc: 'Deploy automático em HML concluído com sucesso e QA notificado.',
            kiroDesc: 'Kiro move AB#1234 para QA / HML, carimba kiro:hml-ready e anexa link + checklist BDD.',
            tags: ['kiro:ci-green', 'kiro:hml-ready', 'env:hml'], boardCol: 'qa',
            boardReason: 'Deploy HML verde pelo GitHub Actions moveu AB#1234 para 5. QA / HML!'
        },
        {
            num: '06', short: 'Validação QA + PO', env: 'Homologação (HML)',
            title: 'QA valida BDD + Exploratórios e PO dá Aceite de Negócio',
            desc: 'O QA executa testes E2E + exploratórios em HML validando todas as bordas. Aprovado pelo QA e confirmado pelo PO, o card avança para Ready p/ Prod e abre o PR de Release para main.',
            actors: ['🛡️ QA (Valida)', '🧑‍💼 PO (Aceite)', '🤖 Kiro (Tag QA-OK)'],
            actions: [
                'QA valida os cenários Given/When/Then + regressão em HML.',
                'Se encontrar defeito → clica no fluxo 🐞 Simular Bug no QA (volta p/ Dev com tag kiro:qa-rework).',
                'Tudo OK → QA aprova e libera PR de Release (homolog → main) com gate de produção.'
            ],
            branch: 'PR Release: homolog → main', gitNode: 4,
            gitCmd: '# QA aprova evidências no card AB#1234 e libera promoção para PROD:\ngh pr create --base main --head homolog --title "release: v1.4.0 (AB#1234)"',
            ghaStatus: '🛡️ Gate Aprovação', ghaDesc: 'GitHub Environment "production" aguarda aprovação humana (2 chaves / QA+PO) para deploy.',
            kiroDesc: 'Kiro registra evidências de QA no Audit Trail, move o card para Ready p/ Prod e aplica kiro:qa-approved.',
            tags: ['kiro:hml-ready', 'kiro:qa-approved', 'po:accepted'], boardCol: 'prod_wait',
            boardReason: 'Aprovação do QA + PO moveu AB#1234 para 6. Ready p/ Prod!'
        },
        {
            num: '07', short: 'Deploy PROD & Tag', env: 'Produção (PROD)',
            title: 'Merge na main → GitHub Actions faz Deploy PROD + Tag v1.4.0 + Done',
            desc: 'Aprovado o gate de produção, o merge na main dispara o deploy automatizado em PROD, cria a tag Git v1.4.0, roda Smoke Test pós-deploy e fecha AB#1234 em Done automaticamente!',
            actors: ['⚡ GitHub Actions (Deploy PROD)', '💻 Dev (Monitora)', '🛡️ QA (Smoke)', '🤖 Kiro (Fecha Card)'],
            actions: [
                'GitHub Actions faz deploy em PROD com rollback automático se Smoke Test falhar.',
                'Cria tag de versão (v1.4.0) + Release Notes automáticas ligadas a AB#1234.',
                'Kiro move AB#1234 para Done e aplica tags kiro:prod-deployed + rel:v1.4.0!'
            ],
            branch: 'main · tag v1.4.0 (PROD 🚀)', gitNode: 5,
            gitCmd: '# Merge aprovado em main → GitHub Actions:\n# 1) Deploy PROD + Healthcheck\n# 2) git tag -a v1.4.0 -m "Release v1.4.0 (AB#1234)" && git push --tags\n# 3) Azure Boards AB#1234 → State="Done", Tags="kiro:prod-deployed; rel:v1.4.0"',
            ghaStatus: '🚀 PROD Live!', ghaDesc: 'Produção no ar, Smoke Test 200 OK, tag v1.4.0 criada e Azure Boards fechado em Done.',
            kiroDesc: 'Kiro fecha AB#1234 em Done, aplica rel:v1.4.0 e envia Release Notes para PM/PO.',
            tags: ['kiro:prod-deployed', 'rel:v1.4.0', 'env:prod'], boardCol: 'done',
            boardReason: 'Deploy PROD verde moveu automaticamente AB#1234 para 7. Done (PROD)!'
        },
        {
            num: '08', short: 'Métricas & Outcome', env: 'Pós-Deploy (Valor)',
            title: 'PM & PO medem Outcome real em produção e fecham o ciclo',
            desc: 'Entregar código não é o fim: PM mede se o Checkout PIX moveu o indicador de negócio (OKR), PO mostra na Sprint Review e o Kiro consolida Lead Time e qualidade da release.',
            actors: ['🧭 PM (Mede Outcome)', '🧑‍💼 PO (Sprint Review)', '🤖 Kiro (Relatório)'],
            actions: [
                'PM acompanha conversão, adoção e métricas de negócio em produção.',
                'PO apresenta o valor entregue e coleta feedback na Sprint Review.',
                'Kiro consolida Cycle Time, DORA e taxa de retrabalho da Release v1.4.0.'
            ],
            branch: 'main · tag v1.4.0 (Monitorado)', gitNode: 5,
            gitCmd: '# Rastreabilidade 100% automática ponta a ponta:\n# Épico (PM) → Story AB#1234 (PO) → Branch/PR (Devs) → HML (QA) → v1.4.0 (Actions + Kiro)',
            ghaStatus: '📊 Telemetria OK', ghaDesc: 'Logs e alertas ativos garantindo estabilidade pós-deploy.',
            kiroDesc: 'Kiro publica resumo de fluxo/DORA da release e carimba outcome:measured.',
            tags: ['kiro:prod-deployed', 'rel:v1.4.0', 'outcome:measured'], boardCol: 'done',
            boardReason: 'Card em 7. Done com Release Notes, métricas de fluxo e Outcome validados.'
        },
        {
            num: '🐞', short: 'Fluxo de Bug (QA)', env: 'Retrabalho HML',
            title: 'E se o QA achar um Bug em HML? (Loop Rápido de Correção)',
            desc: 'O QA testa AB#1234 em HML e acha um defeito (ex.: PIX expirado sem mensagem). Ele registra evidência, o Kiro devolve o card para In Progress com tag kiro:qa-rework e o Dev corrige com teste!',
            actors: ['🛡️ QA (Reprova + Evidência)', '💻 Dev 1 (Corrige)', '💻 Dev 2 (Revisa Fix)', '🤖 Kiro (Tag Rework)'],
            actions: [
                'QA anexa print/log + passos de reprodução no card AB#1234.',
                'Kiro move de volta para In Progress e carimba kiro:qa-rework (para medir qualidade na Retro!).',
                'Dev 1 abre fix/AB#1234 → adiciona teste automatizado pro bug → PR + Dev 2 → HML automático → volta pro QA!'
            ],
            branch: 'fix/AB#1234-pix-aviso → homolog', gitNode: 6,
            gitCmd: 'git checkout homolog && git pull\ngit checkout -b fix/AB#1234-pix-aviso\ngit commit -m "fix(pix): exibe aviso de expiracao + teste AB#1234"\ngh pr create --base homolog --title "fix(pix): correcao QA (AB#1234)"',
            ghaStatus: '🔁 Re-Deploy HML', ghaDesc: 'GitHub Actions valida o novo teste de regressão (impedindo o bug de voltar) e reimplanta HML.',
            kiroDesc: 'Kiro devolve AB#1234 para In Progress, aplica kiro:qa-rework e registra a métrica de retrabalho.',
            tags: ['kiro:qa-rework', 'bug:hml', 'dev:dev1'], boardCol: 'dev',
            boardReason: '🐞 Reprovação do QA moveu AB#1234 de volta para 3. In Progress com tag kiro:qa-rework!',
            isBug: true
        }
    ];

    const ROLES = [
        {
            icon: '🧭', name: 'PM (Product Manager)', badge: 'Estratégia · "Por quê & Onde"',
            does: [
                'Define Visão de Produto, OKRs trimestrais e Roadmap macro.',
                'Conduz Discovery com clientes, mercado e métricas de negócio.',
                'Cria Épicos/Features no Azure Boards e mede Outcomes pós-deploy.'
            ],
            gitBoard: 'Não abre branch nem faz merge. Atua no Azure Boards em nível de Épicos/Features e valida impacto em produção.'
        },
        {
            icon: '🧑‍💼', name: 'PO (Product Owner)', badge: 'Execução · "O quê & Ordem"',
            does: [
                'Quebra Features em User Stories pequenas (INVEST) com valor claro.',
                'Prioriza o Product Backlog (WSJF/RICE) e participa dos 3 Amigos.',
                'Dá aceite funcional em HML e facilita a Sprint Review.'
            ],
            gitBoard: 'Mantém a coluna Ready (DoR) saudável, aprova escopo funcional e pode aprovar o gate de negócio para PROD.'
        },
        {
            icon: '💻', name: 'Dev 1 & Dev 2 (Engenharia)', badge: 'Construção · Revisão Cruzada',
            does: [
                'Participam dos 3 Amigos mapeando riscos técnicos e arquitetura.',
                'Cada Dev abre branch curta (feature/AB#ID) com testes unitários.',
                'Revisão cruzada obrigatória: Dev 1 revisa PR do Dev 2 e vice-versa (zero auto-merge!).'
            ],
            gitBoard: 'Nunca fazem push direto em homolog/main. Tudo entra via PR pequeno + CI verde + 1 aprovação peer.'
        },
        {
            icon: '🛡️', name: 'QA (Quality Assurance)', badge: 'Qualidade · Shift-Left & HML',
            does: [
                'Entra ANTES do código (3 Amigos) fechando cenários BDD Given/When/Then.',
                'Executa testes E2E + exploratórios assim que o GitHub Actions sobe em HML.',
                'Aprova promoção para PROD ou devolve com evidência clara (kiro:qa-rework).'
            ],
            gitBoard: 'Guardião da coluna QA / HML e do gate de qualidade antes do merge final na branch main.'
        },
        {
            icon: '⚡', name: 'GitHub Actions (CI/CD)', badge: 'Automação · Build & Deploy',
            does: [
                'Roda automaticamente em todo PR: Lint, Build, Segurança e Testes.',
                'Faz Deploy automático em HML (merge homolog) e PROD (merge main + tag).',
                'Chama a REST API do Azure DevOps para mover o card AB#ID automaticamente.'
            ],
            gitBoard: 'Elimina trabalho manual: ninguém precisa arrastar card ou subir deploy na mão!'
        },
        {
            icon: '🤖', name: 'Kiro (Orquestrador & Governança)', badge: 'Tags · DoR · Audit Trail',
            does: [
                'Audita DoR na entrada da história e faz pré-review técnico nos PRs.',
                'Aplica tags padronizadas no Azure Boards (kiro:dor-ok, kiro:ci-green, kiro:hml-ready, kiro:qa-rework, kiro:prod-deployed).',
                'Gera Release Notes automáticas e consolida métricas de fluxo e DORA.'
            ],
            gitBoard: 'Garante 100% de rastreabilidade ponta a ponta (Épico → Story → Branch → PR → Tag → PROD) sem burocracia.'
        }
    ];

    const YAML_SAMPLE = `name: CI/CD + Azure Boards & Kiro Sync
on:
  pull_request:
    types: [opened, closed]
    branches: [homolog, main]

jobs:
  ci_and_sync:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Extrair Work Item ID (AB#1234)
        id: wi
        run: |
          ID=$(echo "\${{ github.head_ref }} \${{ github.event.pull_request.title }}" \\
            | grep -oE 'AB#[0-9]+' | head -n1 | tr -d 'AB#')
          echo "id=$ID" >> $GITHUB_OUTPUT

      - name: Build, Lint & Testes (CI)
        run: npm ci && npm run lint && npm test

      - name: Deploy HML (merge em homolog)
        if: github.event.action == 'closed' && github.event.pull_request.merged == true && github.base_ref == 'homolog'
        run: ./scripts/deploy.sh hml

      - name: Mover Card + Aplicar Tag Kiro no Azure DevOps Boards
        if: steps.wi.outputs.id != ''
        env:
          AZDO_PAT: \${{ secrets.AZDO_PAT }}
        run: |
          STATE="Code Review"; TAG="kiro:pr-open; kiro:ci-green"
          if [ "\${{ github.event.pull_request.merged }}" = "true" ] && [ "\${{ github.base_ref }}" = "homolog" ]; then
            STATE="QA / Homolog"; TAG="kiro:hml-ready"
          elif [ "\${{ github.event.pull_request.merged }}" = "true" ] && [ "\${{ github.base_ref }}" = "main" ]; then
            STATE="Done"; TAG="kiro:prod-deployed"
          fi
          curl -s -X PATCH -u ":$AZDO_PAT" \\
            -H "Content-Type: application/json-patch+json" \\
            "https://dev.azure.com/ORG/PROJ/_apis/wit/workitems/\${{ steps.wi.outputs.id }}?api-version=7.1" \\
            -d "[{\\"op\\":\\"add\\",\\"path\\":\\"/fields/System.State\\",\\"value\\":\\"$STATE\\"},{\\"op\\":\\"add\\",\\"path\\":\\"/fields/System.Tags\\",\\"value\\":\\"$TAG\\"}]"`;

    function renderGitSvg(activeNode) {
        const nodes = [
            { x: 55,  y: 32, label: 'main', sub: 'base', col: '#10b981' },
            { x: 165, y: 84, label: 'feature/AB#1234', sub: 'Dev 1', col: '#4f46e5' },
            { x: 285, y: 84, label: 'PR + CI ✅', sub: 'Dev 2 revê', col: '#2563eb' },
            { x: 405, y: 58, label: 'homolog (HML)', sub: 'Deploy Auto', col: '#d97706' },
            { x: 525, y: 58, label: 'QA + PO ✅', sub: 'Release PR', col: '#7c3aed' },
            { x: 645, y: 32, label: 'main · v1.4.0', sub: 'PROD 🚀', col: '#10b981' }
        ];
        const isBug = activeNode === 6;
        return `
            <svg viewBox="0 0 710 118" style="width:100%; height:auto; display:block;" xmlns="http://www.w3.org/2000/svg">
                <line x1="55" y1="32" x2="645" y2="32" stroke="#94a3b8" stroke-opacity="0.45" stroke-width="2.5" stroke-dasharray="5 4" />
                <path d="M 55 32 C 100 32, 110 84, 165 84 L 285 84 C 335 84, 355 58, 405 58 L 525 58 C 575 58, 595 32, 645 32"
                      fill="none" stroke="${isBug ? '#e11d48' : '#4f46e5'}" stroke-width="3" stroke-linecap="round" />
                ${isBug ? `
                    <path d="M 405 58 C 365 108, 225 108, 165 84" fill="none" stroke="#e11d48" stroke-width="2.5" stroke-dasharray="4 3" />
                    <text x="285" y="112" text-anchor="middle" font-size="10.5" font-weight="800" fill="#be123c">🐞 fix/AB#1234 volta p/ Dev → novo PR → HML</text>
                ` : ''}
                ${nodes.map((n, i) => {
                    const active = (!isBug && i === activeNode) || (isBug && (i === 1 || i === 3));
                    const done = !isBug && i < activeNode;
                    const c = (isBug && i === 1) ? '#e11d48' : n.col;
                    return `
                        <g>
                            ${active ? `<circle cx="${n.x}" cy="${n.y}" r="14" fill="${c}" fill-opacity="0.2" />` : ''}
                            <circle cx="${n.x}" cy="${n.y}" r="${active ? 8.5 : 6.5}" fill="${active || done ? c : '#ffffff'}" stroke="${c}" stroke-width="2.5" />
                            <text x="${n.x}" y="${n.y - 14}" text-anchor="middle" font-size="10.5" font-weight="${active ? '800' : '600'}" fill="${active ? '#0f172a' : '#475569'}">${n.label}</text>
                            <text x="${n.x}" y="${n.y + 20}" text-anchor="middle" font-size="9.5" fill="#64748b">${n.sub}</text>
                        </g>
                    `;
                }).join('')}
            </svg>
        `;
    }

    function esc(s) {
        return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    window.renderSquadCicdFlowSimulator = function (targetEl) {
        if (!targetEl) return;
        injectStyles();

        let activeSub = 'flow';
        let currentStep = 0;

        targetEl.innerHTML = `
            <div class="fsf-wrap">
                <div class="fsf-hero">
                    <div>
                        <div class="fsf-kicker">⚙️ Fluxo Visual Ponta a Ponta · 1 PM · 1 PO · 2 Devs · 1 QA + 🤖 Kiro</div>
                        <h2>Git Branching, Pull Request, GitHub Actions &amp; Azure Boards com Kiro</h2>
                        <p>Simule passo a passo como uma história (<code style="background:rgba(255,255,255,0.12); padding:1px 6px; border-radius:4px; color:#7dd3fc;">AB#1234</code>) nasce no PM/PO, vira branch nos Devs, passa por PR + CI + Deploy no GitHub Actions, valida no QA e move sozinha no Azure DevOps Boards recebendo <strong>tags do Kiro</strong>.</p>
                    </div>
                    <div class="fsf-subtabs" data-role="fsf-subtabs">
                        <button type="button" class="fsf-subtab active" data-sub="flow">🎬 Simulador Passo a Passo</button>
                        <button type="button" class="fsf-subtab" data-sub="roles">👥 Papéis da Squad (6)</button>
                        <button type="button" class="fsf-subtab" data-sub="yaml">⚡ GitHub Actions + YAML</button>
                    </div>
                </div>
                <div data-role="fsf-body"></div>
            </div>
        `;

        const bodyEl = targetEl.querySelector('[data-role="fsf-body"]');
        const subTabsEl = targetEl.querySelector('[data-role="fsf-subtabs"]');

        function renderFlow() {
            const s = STEPS[currentStep];
            bodyEl.innerHTML = `
                <div class="fsf-card">
                    <div class="fsf-row-between">
                        <div style="font-size:0.76rem; font-weight:900; text-transform:uppercase; letter-spacing:0.06em; color:#475569;">
                            Linha do Tempo da História <span style="font-family:monospace; color:#4f46e5;">AB#1234 — Checkout PIX</span>
                        </div>
                        <div style="display:flex; gap:8px; flex-wrap:wrap;">
                            <button type="button" class="fsf-btn" data-nav="prev">← Anterior</button>
                            <button type="button" class="fsf-btn fsf-btn-pri" data-nav="next">Próxima Etapa →</button>
                            <button type="button" class="fsf-btn fsf-btn-bug ${currentStep === 8 ? 'active' : ''}" data-step="8">🐞 Simular Bug no QA</button>
                        </div>
                    </div>
                    <div class="fsf-steps-grid">
                        ${STEPS.slice(0, 8).map((st, i) => `
                            <button type="button" class="fsf-step-pill ${i === currentStep ? 'active' : ''}" data-step="${i}">
                                <div style="font-size:0.65rem; font-weight:800; opacity:0.8;">Etapa ${st.num}</div>
                                <div style="font-size:0.75rem; font-weight:800; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(st.short)}</div>
                            </button>
                        `).join('')}
                    </div>
                </div>

                <div class="fsf-main-grid">
                    <div class="fsf-card" style="margin-bottom:0; display:flex; flex-direction:column; gap:14px;">
                        <div class="fsf-row-between">
                            <span style="background:${s.isBug ? '#e11d48' : '#4f46e5'}; color:#fff; padding:4px 11px; border-radius:999px; font-size:0.72rem; font-weight:800;">
                                ${s.isBug ? '🐞 Fluxo de Exceção (Bug HML)' : `Etapa ${s.num} de 08`}
                            </span>
                            <span style="background:#f1f5f9; color:#334155; padding:4px 10px; border-radius:999px; font-size:0.72rem; font-weight:700; border:1px solid #cbd5e1;">
                                Ambiente: ${esc(s.env)}
                            </span>
                        </div>
                        <div>
                            <h3 style="margin:0 0 6px; font-size:1.08rem; font-weight:900; color:#0f172a;">${esc(s.title)}</h3>
                            <p style="margin:0; font-size:0.85rem; color:#475569; line-height:1.55;">${esc(s.desc)}</p>
                        </div>
                        <div>
                            <div style="font-size:0.7rem; font-weight:900; text-transform:uppercase; letter-spacing:0.06em; color:#64748b; margin-bottom:7px;">Quem atua agora</div>
                            <div style="display:flex; gap:7px; flex-wrap:wrap;">
                                ${s.actors.map(a => `<span class="fsf-chip">${esc(a)}</span>`).join('')}
                            </div>
                        </div>
                        <div style="border-top:1px solid #e2e8f0; padding-top:12px;">
                            <div style="font-size:0.7rem; font-weight:900; text-transform:uppercase; letter-spacing:0.06em; color:#64748b; margin-bottom:7px;">Ações exatas nesta etapa</div>
                            <ul style="margin:0; padding-left:16px; display:flex; flex-direction:column; gap:6px; font-size:0.82rem; color:#1e293b; line-height:1.45;">
                                ${s.actions.map(a => `<li>${esc(a)}</li>`).join('')}
                            </ul>
                        </div>
                    </div>

                    <div style="display:flex; flex-direction:column; gap:14px;">
                        <div class="fsf-card" style="margin-bottom:0;">
                            <div class="fsf-row-between" style="margin-bottom:8px;">
                                <span style="font-size:0.74rem; font-weight:900; text-transform:uppercase; color:#475569;">🌿 Git · Branches &amp; Pull Request</span>
                                <span style="font-family:monospace; font-size:0.76rem; font-weight:800; padding:3px 9px; border-radius:8px; background:#eef2ff; color:#3730a3; border:1px solid #c7d2fe;">${esc(s.branch)}</span>
                            </div>
                            ${renderGitSvg(s.gitNode)}
                            <pre class="fsf-code" style="margin-top:10px;">${esc(s.gitCmd)}</pre>
                        </div>

                        <div class="fsf-2col">
                            <div class="fsf-card" style="margin-bottom:0;">
                                <div class="fsf-row-between" style="margin-bottom:6px;">
                                    <span style="font-size:0.72rem; font-weight:900; text-transform:uppercase; color:#475569;">⚡ GitHub Actions (CI/CD)</span>
                                    <span style="font-size:0.74rem; font-weight:800; color:#0f172a;">${esc(s.ghaStatus)}</span>
                                </div>
                                <p style="margin:0; font-size:0.81rem; color:#334155; line-height:1.5;">${esc(s.ghaDesc)}</p>
                            </div>
                            <div class="fsf-card" style="margin-bottom:0;">
                                <div class="fsf-row-between" style="margin-bottom:6px;">
                                    <span style="font-size:0.72rem; font-weight:900; text-transform:uppercase; color:#475569;">🤖 Kiro + Tags no Boards</span>
                                    <span style="font-size:0.7rem; font-weight:800; color:#4f46e5;">Auto-Sync</span>
                                </div>
                                <p style="margin:0 0 8px; font-size:0.81rem; color:#334155; line-height:1.5;">${esc(s.kiroDesc)}</p>
                                <div style="display:flex; gap:6px; flex-wrap:wrap;">
                                    ${s.tags.map(t => {
                                        const cls = /rework|bug/.test(t) ? 'err' : /prod|approved|green|measured/.test(t) ? 'ok' : '';
                                        return `<span class="fsf-tag ${cls}">#${esc(t)}</span>`;
                                    }).join('')}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="fsf-card" style="margin-bottom:0;">
                    <div class="fsf-row-between">
                        <span style="font-size:0.76rem; font-weight:900; text-transform:uppercase; color:#475569;">📋 Azure DevOps Boards — Movimento Automático do Card AB#1234</span>
                        <span style="font-size:0.8rem; font-weight:800; color:${s.isBug ? '#be123c' : '#1e3a8a'};">${esc(s.boardReason)}</span>
                    </div>
                    <div class="fsf-board">
                        ${BOARD_COLS.map(col => {
                            const here = col.id === s.boardCol;
                            const colCls = here ? (s.isBug ? 'bug' : 'active') : '';
                            return `
                                <div class="fsf-col ${colCls}">
                                    <div class="fsf-col-title">${esc(col.name)}</div>
                                    ${here ? `
                                        <div class="fsf-wi-card ${s.isBug ? 'bug' : ''}">
                                            <div class="fsf-row-between" style="font-size:0.7rem;">
                                                <span style="font-family:monospace; font-weight:900; color:#4f46e5;">AB#1234</span>
                                                <span style="color:#64748b; font-weight:700;">5 pts</span>
                                            </div>
                                            <div style="font-size:0.78rem; font-weight:800; color:#0f172a; line-height:1.3;">Checkout PIX com Expiração</div>
                                            <div style="display:flex; gap:4px; flex-wrap:wrap; margin-top:2px;">
                                                ${s.tags.map(t => `<span style="font-family:monospace; font-size:0.65rem; font-weight:700; padding:2px 5px; border-radius:4px; background:#f1f5f9; color:#334155;">${esc(t)}</span>`).join('')}
                                            </div>
                                        </div>
                                    ` : `<div style="flex:1; display:flex; align-items:center; justify-content:center; color:#94a3b8; font-size:0.75rem; border:1px dashed #cbd5e1; border-radius:8px;">—</div>`}
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;

            bodyEl.querySelectorAll('[data-step]').forEach(b => {
                b.addEventListener('click', () => { currentStep = Number(b.getAttribute('data-step')); renderFlow(); });
            });
            bodyEl.querySelector('[data-nav="prev"]').addEventListener('click', () => {
                currentStep = currentStep === 8 ? 5 : (currentStep - 1 + 8) % 8;
                renderFlow();
            });
            bodyEl.querySelector('[data-nav="next"]').addEventListener('click', () => {
                currentStep = currentStep === 8 ? 4 : (currentStep + 1) % 8;
                renderFlow();
            });
        }

        function renderRoles() {
            bodyEl.innerHTML = `
                <div class="fsf-roles-grid" style="margin-bottom:16px;">
                    ${ROLES.map(r => `
                        <div class="fsf-card" style="margin-bottom:0; display:flex; flex-direction:column; justify-content:space-between; gap:12px;">
                            <div>
                                <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
                                    <div style="width:40px; height:40px; border-radius:10px; background:#eef2ff; border:1px solid #c7d2fe; display:flex; align-items:center; justify-content:center; font-size:1.25rem;">${r.icon}</div>
                                    <div>
                                        <div style="font-size:0.94rem; font-weight:900; color:#0f172a;">${esc(r.name)}</div>
                                        <div style="font-size:0.74rem; font-weight:800; color:#4f46e5;">${esc(r.badge)}</div>
                                    </div>
                                </div>
                                <ul style="margin:0; padding-left:16px; display:flex; flex-direction:column; gap:5px; font-size:0.82rem; color:#334155; line-height:1.45;">
                                    ${r.does.map(d => `<li>${esc(d)}</li>`).join('')}
                                </ul>
                            </div>
                            <div style="background:#f8fafc; border-left:3px solid #4f46e5; padding:9px 11px; border-radius:0 9px 9px 0; font-size:0.78rem; color:#334155; line-height:1.45;">
                                <strong>No Git &amp; Azure Boards:</strong> ${esc(r.gitBoard)}
                            </div>
                        </div>
                    `).join('')}
                </div>
                <div class="fsf-card" style="margin-bottom:0; background:#f8fafc;">
                    <h3 style="margin:0 0 10px; font-size:0.96rem; font-weight:900; color:#0f172a;">🛡️ 3 Regras de Ouro para 2 Devs + 1 QA + PM + PO</h3>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:12px; font-size:0.82rem; color:#334155;">
                        <div style="background:#fff; border:1px solid #e2e8f0; border-radius:11px; padding:12px;"><strong>1. Revisão Cruzada Obrigatória:</strong> Dev 1 abre PR → Dev 2 aprova (e vice-versa). Zero auto-merge!</div>
                        <div style="background:#fff; border:1px solid #e2e8f0; border-radius:11px; padding:12px;"><strong>2. QA Shift-Left + HML:</strong> QA escreve BDD nos 3 Amigos (antes do código) e valida E2E/exploratórios em HML (antes de PROD).</div>
                        <div style="background:#fff; border:1px solid #e2e8f0; border-radius:11px; padding:12px;"><strong>3. Fronteira PM × PO:</strong> PM cuida de visão, Discovery, OKRs e Épicos; PO cuida de User Stories, DoR, priorização da Sprint e aceite funcional.</div>
                    </div>
                </div>
            `;
        }

        function renderYaml() {
            bodyEl.innerHTML = `
                <div class="fsf-card">
                    <h3 style="margin:0 0 10px; font-size:0.98rem; font-weight:900; color:#0f172a;">⚡ Mapa de Gatilhos Automáticos (Git → GitHub Actions → Azure Boards &amp; Kiro)</h3>
                    <div style="overflow-x:auto;">
                        <table class="fsf-table">
                            <thead>
                                <tr><th>Evento Git / GitHub</th><th>Ação do GitHub Actions</th><th>Coluna no Azure Boards</th><th>Tags do Kiro</th></tr>
                            </thead>
                            <tbody>
                                <tr><td><code>branch feature/AB#1234</code></td><td>Valida padrão + vincula card</td><td><strong>3. In Progress</strong></td><td><code>kiro:in-dev</code></td></tr>
                                <tr><td><code>PR → homolog (aberto)</code></td><td>Lint + Build + Testes Unitários</td><td><strong>4. Code Review</strong></td><td><code>kiro:pr-open; kiro:ci-green</code></td></tr>
                                <tr><td><code>Merge em homolog</code></td><td>Deploy automático HML + E2E</td><td><strong>5. QA / HML</strong></td><td><code>kiro:hml-ready</code></td></tr>
                                <tr><td><code>QA aprova / PR → main</code></td><td>Gate de aprovação Environment PROD</td><td><strong>6. Ready p/ Prod</strong></td><td><code>kiro:qa-approved</code></td></tr>
                                <tr><td><code>Merge main + Tag v1.4.0</code></td><td>Deploy PROD + Smoke Test + Release Notes</td><td><strong>7. Done (PROD)</strong></td><td><code>kiro:prod-deployed; rel:v1.4.0</code></td></tr>
                                <tr><td><code>QA reprova em HML</code></td><td>Kiro devolve com evidência e log</td><td><strong style="color:#be123c;">3. In Progress</strong></td><td><code style="color:#be123c;">kiro:qa-rework</code></td></tr>
                            </tbody>
                        </table>
                    </div>
                </div>
                <div class="fsf-card" style="margin-bottom:0;">
                    <div class="fsf-row-between" style="margin-bottom:10px;">
                        <h3 style="margin:0; font-size:0.98rem; font-weight:900; color:#0f172a;">📄 Workflow Pronto (.github/workflows/ci-azure-kiro.yml)</h3>
                        <button type="button" class="fsf-btn fsf-btn-pri" data-copy-yaml>📋 Copiar YAML</button>
                    </div>
                    <pre class="fsf-code">${esc(YAML_SAMPLE)}</pre>
                </div>
            `;
            const cpBtn = bodyEl.querySelector('[data-copy-yaml]');
            if (cpBtn) {
                cpBtn.addEventListener('click', () => {
                    navigator.clipboard.writeText(YAML_SAMPLE).then(() => {
                        cpBtn.textContent = '✓ YAML Copiado!';
                        setTimeout(() => { cpBtn.textContent = '📋 Copiar YAML'; }, 2000);
                    });
                });
            }
        }

        function renderActive() {
            subTabsEl.querySelectorAll('[data-sub]').forEach(b => b.classList.toggle('active', b.getAttribute('data-sub') === activeSub));
            if (activeSub === 'flow') renderFlow();
            else if (activeSub === 'roles') renderRoles();
            else renderYaml();
        }

        subTabsEl.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-sub]');
            if (!btn) return;
            activeSub = btn.getAttribute('data-sub');
            renderActive();
        });

        renderActive();
    };
})();
