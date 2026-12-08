// Motor Reutilizável "Ensina-Tudo Studio" (8 Abas + Gráficos SVG ao Vivo + Estúdio de Imersão 9 Lentes + Glossário Vivo)
(function () {
    function esc(str) {
        return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function injectStudioStyles() {
        if (document.getElementById('ensina-tudo-studio-styles')) return;
        const st = document.createElement('style');
        st.id = 'ensina-tudo-studio-styles';
        st.textContent = `
            .ets-root {
                padding: 12px 20px 60px;
                background: #f1f5f9;
                border-radius: 14px;
                font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
                color: #0f172a;
                line-height: 1.6;
            }
            .ets-hero {
                background: #fff; border-radius: 26px; padding: 30px 32px;
                border: 1px solid #e2e8f0; box-shadow: 0 8px 26px rgba(15, 23, 42, 0.05);
                margin-bottom: 28px;
            }
            .ets-hero-top { display: flex; align-items: center; gap: 14px; margin-bottom: 18px; flex-wrap: wrap; }
            .ets-hero-icon {
                width: 52px; height: 52px; border-radius: 16px; background: #0f172a; color: #38bdf8;
                display: flex; align-items: center; justify-content: center; font-size: 26px;
                box-shadow: 0 8px 20px rgba(15, 23, 42, 0.22);
            }
            .ets-kicker { font-size: 0.7rem; font-weight: 900; letter-spacing: 0.16em; text-transform: uppercase; color: #64748b; }
            .ets-hero h2 { margin: 2px 0 0; font-size: 1.65rem; font-weight: 900; text-transform: uppercase; color: #0f172a; letter-spacing: -0.02em; }
            .ets-quote {
                border-left: 5px solid #4f46e5; background: #f8fafc; padding: 15px 20px;
                border-radius: 0 18px 18px 0; font-size: 1rem; font-style: italic; color: #334155; margin-bottom: 18px;
            }
            .ets-philosophy {
                background: #0f172a; color: #cbd5e1; padding: 20px 24px; border-radius: 20px; border: 1px solid #1e293b;
            }
            .ets-sec-head {
                display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
                margin: 30px 0 14px;
            }
            .ets-sec-head h3 {
                margin: 0; font-size: 1.35rem; font-weight: 900; text-transform: uppercase; color: #1e293b;
            }
            .ets-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
            .ets-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
            @media (max-width: 900px) { .ets-grid-3 { grid-template-columns: 1fr; } }
            @media (max-width: 760px) { .ets-grid-2 { grid-template-columns: 1fr; } }

            .ets-pillar-card {
                background: #fff; border-radius: 22px; padding: 20px; border: 1px solid #e2e8f0;
                box-shadow: 0 4px 14px rgba(15, 23, 42, 0.04);
            }
            .ets-pillar-item {
                background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 10px 12px; margin-top: 9px;
            }
            .ets-pillar-item strong { display: block; font-size: 0.81rem; text-transform: uppercase; color: #0f172a; margin-bottom: 2px; }
            .ets-pillar-item span { font-size: 0.81rem; color: #475569; }

            .ets-mod-card {
                background: #fff; border-radius: 26px; border: 1px solid #e2e8f0;
                box-shadow: 0 8px 24px rgba(15, 23, 42, 0.05); overflow: hidden; margin-bottom: 28px;
                transition: box-shadow 0.2s ease, border-color 0.2s ease;
            }
            .ets-mod-card:hover { box-shadow: 0 16px 38px rgba(79, 70, 229, 0.11); border-color: #c7d2fe; }
            .ets-mod-head {
                background: linear-gradient(135deg, #0b1e49 0%, #0f172a 60%, #1e1b4b 100%);
                color: #fff; padding: 20px 24px;
                display: flex; align-items: center; justify-content: space-between; gap: 14px; flex-wrap: wrap;
            }
            .ets-mod-num {
                width: 42px; height: 42px; border-radius: 13px; background: #2563eb; color: #fff;
                display: flex; align-items: center; justify-content: center; font-size: 1.15rem; font-weight: 900;
                flex-shrink: 0; box-shadow: 0 6px 14px rgba(37, 99, 235, 0.45);
            }
            .ets-immersion-btn {
                background: #fff; color: #2563eb; border: none; padding: 10px 18px; border-radius: 12px;
                font-size: 0.76rem; font-weight: 900; letter-spacing: 0.07em; text-transform: uppercase;
                cursor: pointer; display: inline-flex; align-items: center; gap: 7px;
                box-shadow: 0 6px 16px rgba(0, 0, 0, 0.25); transition: all 0.16s ease; font-family: inherit;
            }
            .ets-immersion-btn:hover { background: #2563eb; color: #fff; transform: translateY(-1px); }

            .ets-mod-body { padding: 22px 24px 26px; }
            .ets-tabs {
                display: flex; flex-wrap: wrap; gap: 5px; background: #f1f5f9;
                padding: 5px; border-radius: 14px; margin-bottom: 20px;
            }
            .ets-tab {
                border: none; background: transparent; color: #64748b; padding: 7px 11px;
                border-radius: 10px; font-size: 0.73rem; font-weight: 800; text-transform: uppercase;
                cursor: pointer; transition: all 0.14s ease; font-family: inherit;
            }
            .ets-tab:hover { color: #0f172a; }
            .ets-tab.active { background: #fff; color: #2563eb; box-shadow: 0 2px 6px rgba(15, 23, 42, 0.08); }

            .ets-subbox { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 18px; padding: 18px; }
            .ets-subbox h4 { margin: 0 0 9px; font-size: 0.74rem; font-weight: 900; text-transform: uppercase; letter-spacing: 0.1em; }
            .ets-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 8px; }
            .ets-list li { display: flex; gap: 8px; font-size: 0.87rem; color: #334155; }

            .ets-readiness-row {
                display: flex; align-items: flex-start; gap: 11px; padding: 12px 14px; border-radius: 12px;
                border: 1.5px solid #e2e8f0; background: #fff; margin-bottom: 9px; cursor: pointer;
            }
            .ets-readiness-row.done { background: #ecfdf5; border-color: #34d399; }
            .ets-readiness-row input { margin-top: 4px; accent-color: #10b981; cursor: pointer; }

            /* Camada 2: Estúdio de Imersão 9 Lentes (Visual Fiel ao Ensina-Tudo v12 Dark Studio) */
            .ets-back-btn {
                background: #eef2ff; color: #4338ca; border: 1px solid #c7d2fe;
                padding: 10px 16px; border-radius: 12px; font-size: 0.76rem; font-weight: 900;
                text-transform: uppercase; letter-spacing: 0.08em; cursor: pointer; margin-bottom: 18px;
                display: inline-flex; align-items: center; gap: 7px; font-family: inherit;
                transition: all 0.16s ease;
            }
            .ets-back-btn:hover { background: #e0e7ff; transform: translateX(-2px); }
            .ets-dark-hero {
                background: #0f172a;
                border: 1px solid #1e293b; border-radius: 20px; padding: 30px 32px; color: #fff;
                margin-bottom: 22px; box-shadow: 0 22px 50px rgba(2, 6, 23, 0.35);
                position: relative; overflow: hidden;
            }
            .ets-dark-hero::before {
                content: ''; position: absolute; top: -70px; right: -70px; width: 260px; height: 260px;
                background: radial-gradient(circle, rgba(99, 102, 241, 0.28) 0%, rgba(15, 23, 42, 0) 70%);
                pointer-events: none;
            }
            .ets-dark-hero h2 { color: #ffffff !important; border: none !important; padding: 0 !important; font-size: 1.75rem; letter-spacing: -0.02em; }
            .ets-subtopic-bar {
                margin-top: 18px; padding-top: 16px; border-top: 1px solid rgba(148, 163, 184, 0.2);
                position: relative; z-index: 2;
            }
            .ets-subtopic-label {
                font-size: 0.7rem; font-weight: 900; letter-spacing: 0.14em; text-transform: uppercase;
                color: #a5b4fc; margin-bottom: 9px; display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
            }
            .ets-subtopic-pills { display: flex; flex-wrap: wrap; gap: 8px; }
            .ets-subtopic-pill {
                border: 1px solid rgba(129, 140, 248, 0.35); background: rgba(30, 41, 59, 0.78); color: #cbd5e1;
                padding: 8px 13px; border-radius: 10px; font-size: 0.8rem; font-weight: 800; cursor: pointer;
                font-family: inherit; transition: all 0.16s ease; display: inline-flex; align-items: center; gap: 7px;
            }
            .ets-subtopic-pill:hover { border-color: #818cf8; color: #fff; background: rgba(79, 70, 229, 0.32); }
            .ets-subtopic-pill.active {
                background: linear-gradient(135deg, #4f46e5, #2563eb); border-color: #818cf8; color: #fff;
                box-shadow: 0 6px 18px rgba(79, 70, 229, 0.42);
            }
            .ets-subtopic-badge-auto {
                font-size: 0.62rem; font-weight: 800; padding: 2px 6px; border-radius: 999px;
                background: rgba(16, 185, 129, 0.16); color: #6ee7b7; border: 1px solid rgba(52, 211, 153, 0.3);
            }
            .ets-subtopic-map {
                display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px;
                margin-bottom: 22px;
            }
            .ets-subtopic-map-card {
                background: linear-gradient(145deg, rgba(30, 41, 59, 0.88), rgba(15, 23, 42, 0.92));
                border: 1px solid rgba(99, 102, 241, 0.34); border-radius: 14px; padding: 14px 16px;
                display: flex; flex-direction: column; justify-content: space-between; gap: 10px;
                cursor: pointer; transition: all 0.16s ease; text-align: left; font-family: inherit; color: #e2e8f0;
            }
            .ets-subtopic-map-card:hover {
                border-color: #818cf8; transform: translateY(-2px); box-shadow: 0 10px 24px rgba(79, 70, 229, 0.25);
            }
            .ets-mod-subbar {
                display: flex; align-items: center; gap: 7px; flex-wrap: wrap;
                padding: 10px 22px; background: #f8fafc; border-bottom: 1px solid #e2e8f0;
            }
            .ets-mod-subchip {
                border: 1px solid #c7d2fe; background: #eef2ff; color: #3730a3;
                padding: 4px 10px; border-radius: 999px; font-size: 0.74rem; font-weight: 800;
                cursor: pointer; font-family: inherit; transition: all 0.14s ease;
            }
            .ets-mod-subchip:hover { background: #4f46e5; border-color: #4f46e5; color: #fff; }
            .ets-dark-studio {
                background: #0f172a; border: 1px solid #1e293b; border-radius: 20px;
                overflow: hidden; color: #e2e8f0; box-shadow: 0 22px 54px rgba(2, 6, 23, 0.38);
            }
            .ets-dark-studio h3 { color: #ffffff !important; font-size: 1.4rem; font-weight: 800; letter-spacing: -0.01em; }
            /* Barra das 9 lentes em grade 3x3 simétrica (zero botão órfão e zero scrollbar) */
            .ets-lens-tabs {
                display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; padding: 14px 18px;
                border-bottom: 1px solid #1e293b; background: rgba(2, 6, 23, 0.72);
            }
            @media (max-width: 860px) { .ets-lens-tabs { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
            @media (max-width: 560px) { .ets-lens-tabs { grid-template-columns: 1fr; } }
            .ets-lens-btn {
                border: 1px solid rgba(51, 65, 85, 0.72); background: rgba(15, 23, 42, 0.88); color: #94a3b8;
                padding: 9px 12px; border-radius: 10px; font-size: 0.79rem; font-weight: 700;
                cursor: pointer; transition: all 0.16s ease; font-family: inherit;
                display: flex; align-items: center; gap: 8px; text-align: left;
            }
            .ets-lens-btn:hover { color: #f8fafc; border-color: #475569; background: rgba(30, 41, 59, 0.92); }
            .ets-lens-btn.active {
                color: #e0e7ff; border-color: #6366f1;
                background: linear-gradient(135deg, rgba(79, 70, 229, 0.34), rgba(59, 130, 246, 0.22));
                box-shadow: 0 4px 16px rgba(79, 70, 229, 0.28);
            }
            .ets-lens-num {
                font-size: 0.66rem; font-weight: 900; font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
                padding: 2px 6px; border-radius: 6px; background: rgba(51, 65, 85, 0.6); color: #94a3b8; flex-shrink: 0;
            }
            .ets-lens-btn.active .ets-lens-num { background: #6366f1; color: #ffffff; }
            .ets-lens-stage { padding: 28px 30px 30px; }
            .ets-lens-footer {
                display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
                padding: 14px 24px; border-top: 1px solid #1e293b; background: rgba(2, 6, 23, 0.65);
            }
            .ets-nav-step-btn {
                border: 1px solid #334155; background: rgba(30, 41, 59, 0.75); color: #e2e8f0;
                padding: 8px 14px; border-radius: 10px; font-size: 0.78rem; font-weight: 700; cursor: pointer;
                font-family: inherit; transition: all 0.15s ease; display: inline-flex; align-items: center; gap: 6px;
            }
            .ets-nav-step-btn:hover:not(:disabled) { border-color: #6366f1; color: #fff; background: rgba(79, 70, 229, 0.28); }
            .ets-nav-step-btn:disabled { opacity: 0.35; cursor: not-allowed; }
            .ets-didactic-bar {
                display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px;
                background: linear-gradient(90deg, rgba(99, 102, 241, 0.12), rgba(15, 23, 42, 0.65));
                border: 1px solid rgba(99, 102, 241, 0.25); border-radius: 12px;
                padding: 11px 16px; margin-bottom: 22px; font-size: 0.83rem; color: #cbd5e1;
            }
            .ets-dark-card {
                background: rgba(30, 41, 59, 0.55); border: 1px solid #334155; border-radius: 16px;
                padding: 22px 24px; position: relative; overflow: hidden;
                transition: border-color 0.18s ease, transform 0.18s ease;
            }
            .ets-dark-card:hover { border-color: #475569; }
            .ets-dark-card h4 { margin: 0 0 11px; font-size: 1.02rem; font-weight: 800; color: #f8fafc; display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
            .ets-dark-card p { margin: 0; color: #cbd5e1; font-size: 0.94rem; line-height: 1.68; }
            .ets-lvl-pill {
                display: inline-block; font-size: 0.72rem; font-weight: 800; padding: 3px 9px;
                border-radius: 7px; letter-spacing: 0.03em;
            }
            /* Lente 02: Modelos Mentais — Ponte Visual Didática */
            .ets-analogy-hero {
                background: linear-gradient(135deg, rgba(79, 70, 229, 0.16), rgba(15, 23, 42, 0.75));
                border: 1px solid rgba(129, 140, 248, 0.3); border-left: 4px solid #818cf8;
                border-radius: 14px; padding: 16px 20px; margin-bottom: 20px;
            }
            .ets-map-header {
                display: grid; grid-template-columns: 1.05fr 34px 1.05fr 1.85fr; gap: 12px; align-items: center;
                padding: 0 14px 8px; font-size: 0.69rem; font-weight: 800; text-transform: uppercase;
                letter-spacing: 0.08em; color: #94a3b8;
            }
            .ets-map-bridge {
                display: grid; grid-template-columns: 1.05fr 34px 1.05fr 1.85fr; gap: 12px; align-items: center;
                background: rgba(2, 6, 23, 0.62); border: 1px solid #1e293b; border-radius: 13px;
                padding: 14px 16px; margin-bottom: 10px; transition: border-color 0.16s ease;
            }
            .ets-map-bridge:hover { border-color: #334155; }
            .ets-bridge-src {
                background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(52, 211, 153, 0.28);
                border-radius: 10px; padding: 9px 12px; color: #34d399; font-weight: 700; font-size: 0.87rem; line-height: 1.4;
            }
            .ets-bridge-arrow {
                width: 30px; height: 30px; border-radius: 999px; background: rgba(99, 102, 241, 0.18);
                border: 1px solid rgba(129, 140, 248, 0.35); color: #a5b4fc;
                display: flex; align-items: center; justify-content: center; font-weight: 900; font-size: 0.9rem; margin: 0 auto;
            }
            .ets-bridge-tgt {
                background: rgba(59, 130, 246, 0.1); border: 1px solid rgba(96, 165, 250, 0.3);
                border-radius: 10px; padding: 9px 12px; color: #93c5fd; font-weight: 700; font-size: 0.87rem; line-height: 1.45;
            }
            .ets-bridge-exp {
                border-left: 2px solid #334155; padding-left: 14px; color: #cbd5e1; font-size: 0.88rem; line-height: 1.58;
            }
            @media (max-width: 860px) {
                .ets-map-header { display: none; }
                .ets-map-bridge { grid-template-columns: 1fr; gap: 10px; }
                .ets-bridge-arrow { transform: rotate(90deg); }
                .ets-bridge-exp { border-left: none; border-top: 1px solid #1e293b; padding-left: 0; padding-top: 10px; }
            }
            /* Lente 04: O Porquê — Divisor Antes -> Depois */
            .ets-why-divider {
                display: flex; align-items: center; gap: 12px; margin: 18px 0;
                color: #818cf8; font-size: 0.72rem; font-weight: 900; text-transform: uppercase; letter-spacing: 0.12em;
            }
            .ets-why-divider::before, .ets-why-divider::after {
                content: ''; flex: 1; height: 1px; background: linear-gradient(90deg, rgba(99,102,241,0.08), rgba(99,102,241,0.45), rgba(99,102,241,0.08));
            }
            /* Lente 05: Mecânica — Timeline Vertical + Split Didático + Terminal */
            .ets-mech-timeline { position: relative; padding-left: 22px; }
            .ets-mech-timeline::before {
                content: ''; position: absolute; left: 7px; top: 24px; bottom: 24px; width: 2px;
                background: linear-gradient(180deg, #6366f1, #38bdf8, #34d399); opacity: 0.45;
            }
            .ets-mech-card {
                background: rgba(30, 41, 59, 0.55); border: 1px solid #334155; border-radius: 16px;
                overflow: hidden; margin-bottom: 20px; position: relative;
            }
            .ets-mech-head {
                background: #1e293b; padding: 15px 22px; border-bottom: 1px solid #334155;
                display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
            }
            .ets-mech-num {
                width: 34px; height: 34px; border-radius: 999px;
                background: rgba(99, 102, 241, 0.24); color: #a5b4fc; border: 1px solid rgba(129, 140, 248, 0.4);
                display: inline-flex; align-items: center; justify-content: center; font-weight: 900; font-size: 0.95rem; flex-shrink: 0;
            }
            .ets-mech-body { padding: 20px 22px; display: flex; flex-direction: column; gap: 16px; }
            .ets-mech-split { display: grid; grid-template-columns: 1.15fr 1fr; gap: 16px; align-items: stretch; }
            @media (max-width: 780px) { .ets-mech-split { grid-template-columns: 1fr; } }
            .ets-terminal {
                background: #0d1117; border: 1px solid #1e293b; border-radius: 12px; overflow: hidden;
            }
            .ets-terminal-bar {
                display: flex; align-items: center; justify-content: space-between; padding: 8px 14px;
                background: rgba(30, 41, 59, 0.7); border-bottom: 1px solid #1e293b;
                font-size: 0.68rem; font-weight: 800; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.08em;
            }
            .ets-term-dots { display: inline-flex; gap: 6px; }
            .ets-term-dots span { width: 9px; height: 9px; border-radius: 999px; display: inline-block; }
            /* Lente 06: Lab — KPIs + Passos com cabeçalho */
            .ets-lab-header {
                display: grid; grid-template-columns: 1.15fr 2fr 1.25fr; gap: 14px;
                padding: 0 16px 8px; font-size: 0.69rem; font-weight: 800; text-transform: uppercase;
                letter-spacing: 0.08em; color: #94a3b8;
            }
            .ets-lab-row {
                display: grid; grid-template-columns: 1.15fr 2fr 1.25fr; gap: 14px; align-items: center;
                background: rgba(2, 6, 23, 0.62); border: 1px solid #1e293b; border-radius: 12px; padding: 14px 16px; margin-bottom: 10px;
            }
            @media (max-width: 780px) {
                .ets-lab-header { display: none; }
                .ets-lab-row { grid-template-columns: 1fr; }
            }
            /* Lente 08: Nuances 1% — Split Cenário vs Abordagem */
            .ets-expert-split { display: grid; grid-template-columns: 1fr 1.25fr; gap: 16px; align-items: stretch; }
            @media (max-width: 780px) { .ets-expert-split { grid-template-columns: 1fr; } }
            /* Lente 09: Active Recall — HUD + Revelação Progressiva */
            .ets-recall-hud {
                display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;
                background: rgba(2, 6, 23, 0.62); border: 1px solid #1e293b; border-radius: 13px;
                padding: 13px 16px; margin-bottom: 18px;
            }
            .ets-recall-item {
                background: rgba(30, 41, 59, 0.62); border: 1px solid #334155; border-radius: 14px; overflow: hidden; margin-bottom: 14px;
                transition: border-color 0.16s ease;
            }
            .ets-recall-item.reviewed { border-color: rgba(52, 211, 153, 0.45); }
            .ets-recall-head { padding: 17px 20px; }
            .ets-recall-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
            .ets-recall-btn {
                border: 1px solid #334155; background: rgba(15, 23, 42, 0.85); color: #cbd5e1;
                padding: 7px 12px; border-radius: 9px; font-size: 0.78rem; font-weight: 700; cursor: pointer;
                font-family: inherit; transition: all 0.15s ease;
            }
            .ets-recall-btn:hover { border-color: #6366f1; color: #fff; }
            .ets-recall-btn.primary { background: rgba(79, 70, 229, 0.25); border-color: rgba(129, 140, 248, 0.45); color: #e0e7ff; }
            .ets-recall-hint-box { display: none; padding: 0 20px 14px; }
            .ets-recall-item.show-hint .ets-recall-hint-box { display: block; }
            .ets-recall-a { padding: 0 20px 18px; display: none; }
            .ets-recall-item.open .ets-recall-a { display: block; }
            .ets-lens-title {
                margin: 0 0 14px; color: #ffffff !important; font-size: 1.42rem; font-weight: 700;
                display: flex; align-items: center; gap: 11px; letter-spacing: -0.01em;
                border: none !important; padding: 0 !important;
            }
            .ets-flow-strip {
                display: flex; flex-wrap: wrap; align-items: center; gap: 8px;
                background: rgba(2, 6, 23, 0.52); border: 1px solid #1e293b; border-radius: 12px;
                padding: 10px 14px; margin-bottom: 20px; font-size: 0.76rem; font-weight: 700; color: #94a3b8;
            }
            .ets-flow-chip {
                display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px;
                border-radius: 999px; font-size: 0.73rem; font-weight: 800;
            }
            .ets-step-badge {
                width: 26px; height: 26px; border-radius: 999px;
                background: rgba(52, 211, 153, 0.14); color: #34d399; border: 1px solid rgba(52, 211, 153, 0.3);
                display: inline-flex; align-items: center; justify-content: center;
                font-size: 0.74rem; font-weight: 900; flex-shrink: 0;
            }
            .ets-dark-studio .ag-term {
                background: rgba(56, 189, 248, 0.16); color: #7dd3fc; border-bottom-color: #38bdf8;
            }
            .ets-dark-studio .ag-term:hover { background: #38bdf8; color: #020617; }
        `;
        document.head.appendChild(st);
    }

    function computeNiceMax(rawMax, isPercent) {
        if (isPercent && rawMax <= 100) return 100;
        if (rawMax <= 0) return 10;
        const exp = Math.floor(Math.log10(rawMax));
        const mag = Math.pow(10, exp);
        const norm = rawMax / mag;
        const niceNorm = norm <= 1 ? 1 : norm <= 1.2 ? 1.2 : norm <= 1.5 ? 1.5 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 3 ? 3 : norm <= 4 ? 4 : norm <= 5 ? 5 : norm <= 6 ? 6 : norm <= 8 ? 8 : 10;
        return niceNorm * mag;
    }

    function fmtPtNum(val, decimals) {
        return Number(val).toLocaleString('pt-BR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
    }

    function fmtAxisTick(val, isPercent, isCurrency) {
        if (isPercent) return `${Math.round(val)}%`;
        if (Math.abs(val) >= 1000000) return `${(val / 1000000).toFixed(1).replace('.0', '')}M`;
        if (Math.abs(val) >= 1000) return `${(val / 1000).toFixed(val % 1000 === 0 ? 0 : 1).replace('.0', '')}k`;
        if (isCurrency) return `R$${Math.round(val)}`;
        return Number.isInteger(val) ? String(val) : val.toFixed(1).replace('.', ',');
    }

    function fmtCalcResult(val, unit) {
        const u = String(unit || '');
        const isCurrency = /R\$/.test(u);
        const isPercent = /%/.test(u);
        if (isCurrency) {
            const suffix = u.replace(/R\$\s*/i, '').trim();
            return `R$ ${Math.round(val).toLocaleString('pt-BR')}${suffix ? ' ' + suffix : ''}`;
        }
        if (isPercent) {
            const suffix = u.replace(/%/g, '').trim();
            const dec = Math.abs(val - Math.round(val)) < 0.05 ? 0 : 1;
            return `${fmtPtNum(val, dec)}%${suffix ? ' ' + suffix : ''}`;
        }
        const dec = Math.abs(val) >= 100 ? 0 : (Math.abs(val - Math.round(val)) < 0.01 ? 0 : 1);
        return `${fmtPtNum(val, dec)}${u ? ' ' + u : ''}`;
    }

    function buildAreaSvg(points, unit, accent, gradId, activeX, activeY, xTitle, activeColor) {
        const u = String(unit || '');
        const isPercent = /%/.test(u);
        const isCurrency = /R\$/.test(u);
        const W = 460, H = 228, padL = 56, padR = 24, padT = 34, padB = 42;
        const rawMax = Math.max(1, ...points.map(p => p.y), activeY || 0);
        const maxY = computeNiceMax(rawMax, isPercent);
        const iW = W - padL - padR, iH = H - padT - padB;
        const minX = points[0].xNum;
        const maxX = points[points.length - 1].xNum;
        const spanX = Math.max(0.0001, maxX - minX);

        const toSvgX = (xVal) => padL + ((xVal - minX) / spanX) * iW;
        const toSvgY = (yVal) => padT + iH - (Math.max(0, Math.min(maxY, yVal)) / maxY) * iH;

        const coords = points.map(p => ({
            x: toSvgX(p.xNum),
            y: toSvgY(p.y),
            xNum: p.xNum,
            label: p.label,
            val: p.y
        }));

        const line = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`).join(' ');
        const area = `${line} L ${coords[coords.length - 1].x.toFixed(1)} ${(padT + iH).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padT + iH).toFixed(1)} Z`;

        const grid = [0, 0.25, 0.5, 0.75, 1].map(f => {
            const y = padT + iH * (1 - f);
            const tickVal = maxY * f;
            return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="${f === 0 ? '#cbd5e1' : '#e2e8f0'}" stroke-dasharray="${f === 0 ? 'none' : '3 3'}" />
                    <text x="${padL - 8}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" fill="#64748b" font-size="10.5" font-weight="600">${fmtAxisTick(tickVal, isPercent, isCurrency)}</text>`;
        }).join('');

        const stepIdx = Math.max(1, Math.ceil(coords.length / 7));
        const xLbl = coords.filter((_, i) => i % stepIdx === 0 || i === coords.length - 1).map(c =>
            `<text x="${c.x.toFixed(1)}" y="${H - 22}" text-anchor="middle" fill="#64748b" font-size="10.5" font-weight="600">${c.label}</text>`
        ).join('');

        const dots = coords.map(c =>
            `<circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="3.5" fill="${accent}" stroke="#fff" stroke-width="1.5"><title>${c.label} → ${fmtCalcResult(c.val, unit)}</title></circle>`
        ).join('');

        // Marcador ativo "VOCÊ ESTÁ AQUI"
        let activeSvg = '';
        if (typeof activeX === 'number' && typeof activeY === 'number' && !isNaN(activeX) && !isNaN(activeY)) {
            const clampedX = Math.max(minX, Math.min(maxX, activeX));
            const ax = toSvgX(clampedX);
            const ay = toSvgY(activeY);
            const col = activeColor || accent;
            const shortVal = fmtAxisTick(activeY, isPercent, isCurrency);
            const pillText = `${String(activeX).replace('.', ',')} → ${isCurrency ? 'R$ ' + Math.round(activeY).toLocaleString('pt-BR') : shortVal}`;
            const pillW = Math.max(76, pillText.length * 6.8 + 16);
            const pillX = Math.max(padL, Math.min(W - padR - pillW, ax - pillW / 2));
            const pillY = ay < padT + 30 ? ay + 12 : ay - 30;
            activeSvg = `
                <line x1="${ax.toFixed(1)}" y1="${padT}" x2="${ax.toFixed(1)}" y2="${(padT + iH).toFixed(1)}" stroke="${col}" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.7" />
                <circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="10" fill="${col}" opacity="0.18" />
                <circle cx="${ax.toFixed(1)}" cy="${ay.toFixed(1)}" r="5.5" fill="${col}" stroke="#fff" stroke-width="2.2" />
                <rect x="${pillX.toFixed(1)}" y="${pillY.toFixed(1)}" width="${pillW.toFixed(1)}" height="21" rx="6" fill="#0f172a" />
                <text x="${(pillX + pillW / 2).toFixed(1)}" y="${(pillY + 14).toFixed(1)}" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="800">${pillText}</text>
            `;
        }

        return `
            <svg viewBox="0 0 ${W} ${H}" style="width:100%; height:auto; display:block;" role="img" aria-label="Gráfico de projeção interativo">
                <defs>
                    <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stop-color="${accent}" stop-opacity="0.30" />
                        <stop offset="95%" stop-color="${accent}" stop-opacity="0.02" />
                    </linearGradient>
                </defs>
                <text x="${padL}" y="14" fill="#475569" font-size="10" font-weight="800" text-anchor="start">↑ ${esc(unit || 'Resultado')}</text>
                ${grid}
                <path d="${area}" fill="url(#${gradId})" />
                <path d="${line}" fill="none" stroke="${accent}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
                ${dots}
                ${activeSvg}
                ${xLbl}
                <text x="${(padL + iW / 2).toFixed(1)}" y="${H - 5}" text-anchor="middle" fill="#64748b" font-size="10" font-weight="700">← ${esc(xTitle || 'Variável')} →</text>
            </svg>
        `;
    }

    function mountCalculator(container, formula, accent) {
        const values = {};
        formula.variables.forEach(v => { values[v.id] = v.defaultValue; });
        const varying = formula.variables.find(v => v.id === formula.chartConfig.varyingVariableId) || formula.variables[0];
        const gradId = 'etsGrad' + Math.random().toString(36).slice(2, 8);

        // Gera cenários prontos em 1 clique (customizados ou automáticos baseados nos extremos da variável principal)
        const presets = Array.isArray(formula.presets) && formula.presets.length ? formula.presets : (() => {
            const mn = varying.min;
            const mx = varying.max;
            const midRaw = mn + (mx - mn) / 2;
            const step = varying.step || 1;
            const mid = Math.round(midRaw / step) * step;
            return [
                { label: `🟢 Mínimo (${String(mn).replace('.', ',')})`, values: { [varying.id]: mn } },
                { label: `🟡 Padrão (${String(varying.defaultValue).replace('.', ',')})`, values: { [varying.id]: varying.defaultValue } },
                { label: `🔵 Médio (${String(mid).replace('.', ',')})`, values: { [varying.id]: mid } },
                { label: `🔴 Máximo (${String(mx).replace('.', ',')})`, values: { [varying.id]: mx } }
            ].filter((p, idx, arr) => arr.findIndex(x => x.values[varying.id] === p.values[varying.id]) === idx);
        })();

        const humanFormula = formula.formulaHuman || formula.formulaExpression;

        container.innerHTML = `
            <div style="background:#fff; border:1.5px solid #cbd5e1; border-radius:20px; padding:22px 24px; box-shadow:0 4px 16px rgba(15,23,42,0.04);">
                <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; margin-bottom:10px;">
                    <div style="display:flex; align-items:center; gap:10px;">
                        <div style="width:36px; height:36px; border-radius:11px; background:${accent}18; border:1px solid ${accent}40; color:${accent}; display:flex; align-items:center; justify-content:center; font-family:serif; font-style:italic; font-weight:900; font-size:1.25rem;">ƒ</div>
                        <div>
                            <div style="font-size:0.66rem; font-weight:900; color:#64748b; text-transform:uppercase; letter-spacing:0.12em;">Simulador Interativo ao Vivo</div>
                            <strong style="font-size:1.02rem; color:#0f172a;">${esc(formula.name)}</strong>
                        </div>
                    </div>
                    <code style="background:#0f172a; color:#34d399; padding:6px 14px; border-radius:10px; font-weight:800; font-size:0.82rem; border:1px solid #334155;">${esc(humanFormula)}</code>
                </div>
                <p style="margin:0 0 12px; color:#334155; font-size:0.92rem; line-height:1.58;">${esc(formula.explanation)}</p>
                <div style="background:#eff6ff; border:1px solid #bfdbfe; border-left:4px solid ${accent}; border-radius:10px; padding:11px 14px; font-size:0.84rem; color:#1e3a8a; margin-bottom:16px;">
                    <strong>🎯 Quando usar na prática:</strong> ${esc(formula.applicationContext)}
                </div>

                <div style="display:flex; align-items:center; flex-wrap:wrap; gap:7px; margin-bottom:16px; padding:10px 12px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px;">
                    <span style="font-size:0.71rem; font-weight:900; color:#475569; text-transform:uppercase; letter-spacing:0.06em; margin-right:4px;">🧪 Testar cenário pronto:</span>
                    ${presets.map((pr, pi) => `<button type="button" data-preset="${pi}" style="border:1px solid #cbd5e1; background:#fff; color:#1e293b; padding:5px 11px; border-radius:999px; font-size:0.75rem; font-weight:700; cursor:pointer; font-family:inherit; transition:all 0.14s ease;">${esc(pr.label)}</button>`).join('')}
                </div>

                <div class="ets-grid-2" style="align-items:start;">
                    <div style="display:flex; flex-direction:column; gap:13px;">
                        <div style="font-size:0.72rem; font-weight:900; color:#64748b; text-transform:uppercase; letter-spacing:0.1em;">1. Ajuste as Variáveis (arraste ou digite)</div>
                        ${formula.variables.map(v => `
                            <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:11px 13px;">
                                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
                                    <label style="font-size:0.8rem; font-weight:800; color:#1e293b;">${esc(v.name)}</label>
                                    <input type="number" min="${v.min}" max="${v.max}" step="${v.step}" value="${v.defaultValue}" data-num="${v.id}" style="width:76px; padding:4px 7px; border:1.5px solid #cbd5e1; border-radius:8px; font-family:monospace; font-weight:800; font-size:0.85rem; color:${accent}; text-align:right; background:#fff;" />
                                </div>
                                <input type="range" min="${v.min}" max="${v.max}" step="${v.step}" value="${v.defaultValue}" data-var="${v.id}" style="width:100%; accent-color:${accent}; cursor:pointer;" />
                                <div style="display:flex; justify-content:space-between; font-size:0.7rem; color:#64748b; font-family:monospace; margin-top:2px;">
                                    <span>mín: ${String(v.min).replace('.', ',')}</span>
                                    <span>máx: ${String(v.max).replace('.', ',')}</span>
                                </div>
                            </div>
                        `).join('')}

                        <div style="background:#0f172a; color:#cbd5e1; border-radius:12px; padding:11px 14px; font-size:0.8rem;">
                            <div style="font-size:0.66rem; font-weight:900; color:#94a3b8; text-transform:uppercase; letter-spacing:0.08em; margin-bottom:4px;">🧮 Conta ao Vivo (Passo a Passo)</div>
                            <div data-role="ets-calc-eq" style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace; color:#7dd3fc; font-weight:700; line-height:1.5;"></div>
                        </div>

                        <div data-role="ets-calc-box" style="border-radius:14px; padding:14px 16px; border:1.5px solid #cbd5e1; background:#f8fafc;">
                            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:4px;">
                                <span style="font-size:0.7rem; font-weight:900; color:#475569; text-transform:uppercase; letter-spacing:0.08em;">2. Resultado &amp; Diagnóstico</span>
                                <span data-role="ets-calc-badge" style="font-size:0.68rem; font-weight:900; padding:2px 8px; border-radius:999px; text-transform:uppercase;"></span>
                            </div>
                            <div data-role="ets-calc-res" style="font-size:1.8rem; font-weight:900; line-height:1.2;">—</div>
                            <div data-role="ets-calc-note" style="font-size:0.83rem; color:#334155; margin-top:6px; line-height:1.5;"></div>
                        </div>
                    </div>

                    <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:16px; padding:16px;">
                        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:6px; margin-bottom:6px;">
                            <div style="font-size:0.74rem; font-weight:900; color:#334155; text-transform:uppercase; letter-spacing:0.06em;">📈 Curva de Impacto: ${esc(varying.name)}</div>
                            <span style="font-size:0.68rem; font-weight:800; color:#0f172a; background:#e2e8f0; padding:2px 8px; border-radius:999px;">● Ponto destacado = sua escolha</span>
                        </div>
                        <div data-role="ets-calc-svg"></div>
                        <div style="margin-top:8px; padding:9px 11px; background:#fff; border:1px solid #e2e8f0; border-radius:10px; font-size:0.77rem; color:#475569; line-height:1.5;">
                            <strong>🧭 Como ler:</strong> o ponto destacado mostra onde seu time está agora. Arraste <strong>${esc(varying.name)}</strong> (ou clique nos cenários prontos acima) para simular o impacto antes de decidir.
                        </div>
                    </div>
                </div>
            </div>
        `;

        const detectTone = (noteText, res) => {
            if (typeof formula.statusFn === 'function') return formula.statusFn(values, res);
            const t = String(noteText || '');
            if (/🚨|🛑|🔴/.test(t)) return 'danger';
            if (/⚠️|🟡/.test(t)) return 'warn';
            if (/✅|🚀|🟢/.test(t)) return 'good';
            return 'info';
        };

        const toneStyles = {
            good: { bg: '#ecfdf5', border: '#6ee7b7', num: '#047857', badgeBg: '#d1fae5', badgeCol: '#065f46', badgeTxt: '🟢 Saudável' },
            warn: { bg: '#fffbeb', border: '#fcd34d', num: '#b45309', badgeBg: '#fef3c7', badgeCol: '#92400e', badgeTxt: '🟡 Atenção / Risco' },
            danger: { bg: '#fef2f2', border: '#fca5a5', num: '#b91c1c', badgeBg: '#fee2e2', badgeCol: '#991b1b', badgeTxt: '🔴 Crítico' },
            info: { bg: '#eff6ff', border: '#93c5fd', num: accent, badgeBg: '#dbeafe', badgeCol: '#1e40af', badgeTxt: '📊 Simulação' }
        };

        const buildLiveEquation = (res) => {
            if (typeof formula.liveEquationFn === 'function') return formula.liveEquationFn(values, res);
            let expr = String(formula.formulaExpression || '')
                .replace(/\*/g, '×')
                .replace(/\//g, '÷');
            formula.variables.forEach(v => {
                const re = new RegExp('\\b' + v.id + '\\b', 'g');
                expr = expr.replace(re, String(values[v.id]).replace('.', ','));
            });
            return `${expr}  =  ${fmtCalcResult(res, formula.unit)}`;
        };

        const update = () => {
            const res = formula.evalFn(values);
            const formatted = fmtCalcResult(res, formula.unit);
            const noteText = typeof formula.noteFn === 'function' ? formula.noteFn(values, res) : '';
            const tone = toneStyles[detectTone(noteText, res)] || toneStyles.info;

            const box = container.querySelector('[data-role="ets-calc-box"]');
            const resEl = container.querySelector('[data-role="ets-calc-res"]');
            const noteEl = container.querySelector('[data-role="ets-calc-note"]');
            const badgeEl = container.querySelector('[data-role="ets-calc-badge"]');
            const eqEl = container.querySelector('[data-role="ets-calc-eq"]');

            if (box) { box.style.backgroundColor = tone.bg; box.style.borderColor = tone.border; }
            if (resEl) { resEl.textContent = formatted; resEl.style.color = tone.num; }
            if (noteEl) noteEl.textContent = noteText;
            if (badgeEl) { badgeEl.textContent = tone.badgeTxt; badgeEl.style.backgroundColor = tone.badgeBg; badgeEl.style.color = tone.badgeCol; }
            if (eqEl) eqEl.textContent = buildLiveEquation(res);

            const pts = [];
            const minX = formula.chartConfig.min;
            const maxX = formula.chartConfig.max;
            const step = formula.chartConfig.step;
            const totalSteps = Math.round((maxX - minX) / step);
            for (let si = 0; si <= totalSteps; si++) {
                const xVal = Number((minX + si * step).toFixed(4));
                if (xVal > maxX + 1e-6) break;
                pts.push({
                    xNum: xVal,
                    label: String(xVal).replace('.', ','),
                    y: formula.evalFn({ ...values, [varying.id]: xVal })
                });
            }
            const activeX = Number(values[varying.id]);
            container.querySelector('[data-role="ets-calc-svg"]').innerHTML = buildAreaSvg(pts, formula.unit, accent, gradId, activeX, res, varying.name, tone.num);
        };

        const syncVar = (id, rawVal) => {
            const vDef = formula.variables.find(v => v.id === id);
            if (!vDef) return;
            const num = Math.max(vDef.min, Math.min(vDef.max, Number(rawVal)));
            if (isNaN(num)) return;
            values[id] = num;
            const rEl = container.querySelector(`input[data-var="${id}"]`);
            const nEl = container.querySelector(`input[data-num="${id}"]`);
            if (rEl && Number(rEl.value) !== num) rEl.value = String(num);
            if (nEl && Number(nEl.value) !== num) nEl.value = String(num);
            update();
        };

        container.querySelectorAll('input[data-var]').forEach(inp => {
            inp.addEventListener('input', () => syncVar(inp.getAttribute('data-var'), inp.value));
        });
        container.querySelectorAll('input[data-num]').forEach(inp => {
            inp.addEventListener('input', () => syncVar(inp.getAttribute('data-num'), inp.value));
            inp.addEventListener('change', () => syncVar(inp.getAttribute('data-num'), inp.value));
        });
        container.querySelectorAll('button[data-preset]').forEach(btn => {
            btn.addEventListener('click', () => {
                const pr = presets[Number(btn.getAttribute('data-preset'))];
                if (!pr || !pr.values) return;
                Object.keys(pr.values).forEach(k => syncVar(k, pr.values[k]));
            });
        });
        update();
    }

    // ---- Multi-Subtopic Immersion Engine (garante imersão individual em TODOS os assuntos de um módulo composto) ----
    function normTxt(s) {
        return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    }

    function parseSubtopicNamesFromTitle(title) {
        const raw = String(title || '').trim();
        if (!raw) return [];
        // Se houver lista explícita entre parênteses com separadores (ex.: "(Planning Poker, T-Shirt, Affinity & Magic)"), prioriza ela!
        const parenMatch = raw.match(/\(([^()]{6,})\)/);
        let candidate = raw;
        if (parenMatch && /[,&·+\/]|\bvs\.?\b/i.test(parenMatch[1])) {
            const outside = raw.replace(parenMatch[0], '').trim();
            // Se fora dos parênteses já há múltiplos tópicos (ex: "A & B (C)"), usa o título limpo; senão usa o conteúdo dos parênteses
            candidate = /[,&·+]|\bvs\.?\b/i.test(outside) ? raw.replace(/[()]/g, ', ') : parenMatch[1];
        }
        const parts = candidate
            .replace(/Derby\s*&\s*Larsen/gi, 'Derby e Larsen')
            .replace(/\bvs\.?\b/gi, '|')
            .replace(/\s+[&+·→×]\s+/g, '|')
            .replace(/,\s*/g, '|')
            .replace(/\s+\/\s+/g, '|')
            .split('|')
            .map(p => p.replace(/^\s*\d+[\.\)]\s+/, '').replace(/[:–—]+$/, '').trim())
            .filter(p => p.length >= 3 && p.length <= 65)
            .filter(p => !/^(na pratica|no dia a dia|como usar|visao geral|guia|pratica|outros|etc|e mais|fases|sinergia)$/i.test(normTxt(p)));

        const seen = new Set();
        const uniq = [];
        for (const p of parts) {
            const k = normTxt(p);
            if (!seen.has(k)) { seen.add(k); uniq.push(p); }
        }
        return uniq.length >= 2 ? uniq.slice(0, 5) : [];
    }

    function findGlossaryMatch(topicName) {
        const list = Array.isArray(window.AGILE_GLOSSARY) ? window.AGILE_GLOSSARY : [];
        const q = normTxt(topicName);
        if (!q || !list.length) return null;
        // 1) Exact term or alias
        for (const g of list) {
            if (normTxt(g.term) === q) return g;
            if ((g.aliases || []).some(a => normTxt(a) === q)) return g;
        }
        // 2) Substring match on meaningful tokens (>= 4 chars)
        const tokens = q.split(/\s+/).filter(t => t.length >= 4);
        for (const g of list) {
            const gt = normTxt(g.term);
            if (gt.length >= 4 && (q.includes(gt) || gt.includes(q))) return g;
            for (const a of (g.aliases || [])) {
                const ga = normTxt(a);
                if (ga.length >= 4 && (q.includes(ga) || ga.includes(q))) return g;
            }
        }
        if (tokens.length) {
            for (const g of list) {
                const gt = normTxt(g.term);
                if (tokens.some(tk => gt.includes(tk))) return g;
            }
        }
        return null;
    }

    function findPillarMatch(topicName, data) {
        const pillars = (data && (data.foundations || data.pillars)) || [];
        const q = normTxt(topicName);
        const tokens = q.split(/\s+/).filter(t => t.length >= 3);
        for (const p of pillars) {
            for (const it of (p.items || [])) {
                const title = normTxt(it.name || it.title || '');
                const desc = normTxt(it.description || it.desc || '');
                if (title && (title.includes(q) || q.includes(title) || tokens.some(tk => title.includes(tk)))) {
                    return { title: it.name || it.title, desc: it.description || it.desc || '', category: p.category || p.badge || '' };
                }
                if (desc && tokens.length && tokens.every(tk => desc.includes(tk))) {
                    return { title: it.name || it.title, desc: it.description || it.desc || '', category: p.category || p.badge || '' };
                }
            }
        }
        return null;
    }

    function buildAutoSubtopicMastery(topicLabel, mod, data, gHit, pHit) {
        const base = mod.mastery || {};
        const descCore = (gHit && gHit.simple) || (pHit && pHit.desc) || mod.executiveSummary || mod.didacticExplanation || '';
        const analogyCore = (gHit && gHit.fixation) || (base.mentalModels && base.mentalModels[0] && base.mentalModels[0].analogy) || `Entender ${topicLabel} na prática fica muito mais fácil quando você observa seu efeito direto no fluxo de valor do time.`;
        const stepsList = (gHit && Array.isArray(gHit.steps) && gHit.steps.length)
            ? gHit.steps
            : (mod.coreUseCases || []).slice(0, 3);
        const pitfallText = (gHit && gHit.pitfall) || (mod.antipatterns && mod.antipatterns[0]) || `Aplicar ${topicLabel} apenas como ritual burocrático sem medir o impacto real no fluxo e no resultado.`;

        return {
            moduleTitle: `${topicLabel} (Foco Individual)`,
            feynmanExplanation: {
                child: `Pense em ${topicLabel} de um jeito bem simples: ${descCore}`,
                teen: `Na prática do dia a dia, ${topicLabel} serve para isso: ${descCore} ${pHit && pHit.desc && pHit.desc !== descCore ? 'Em resumo: ' + pHit.desc : ''}`.trim(),
                college: `${topicLabel} é um componente essencial dentro de "${mod.title}" (${data.subject}). ${descCore} Quando conectado ao restante do módulo, reduz ambiguidade e eleva a previsibilidade da entrega.`,
                expert: `No nível de maestria em ${data.subject}, ${topicLabel} atua como alavanca específica dentro de ${mod.title}: ${descCore} ${base.feynmanExplanation ? base.feynmanExplanation.expert : ''}`
            },
            mentalModels: [
                {
                    title: `Modelo Mental Focado: ${topicLabel}`,
                    analogy: analogyCore,
                    mapping: [
                        { source: 'Conceito Central', target: topicLabel, explanation: descCore },
                        { source: 'Onde se Encaixa', target: mod.title, explanation: `Atua integrado às demais técnicas de ${data.subject}.` },
                        { source: 'Resultado Esperado', target: (mod.successMetrics && mod.successMetrics[0]) || 'Fluxo mais claro e previsível', explanation: 'Evidência concreta de que a prática está funcionando.' }
                    ]
                }
            ],
            firstPrinciples: [
                { principle: `Essência de ${topicLabel}`, explanation: descCore, whyItMatters: `Evita aplicação mecânica e garante impacto real em ${data.subject}.` },
                ...((base.firstPrinciples || []).slice(0, 2))
            ],
            problemContext: {
                theProblem: `Sem aplicar ${topicLabel} com clareza, times enfrentam: ${(base.problemContext && base.problemContext.theProblem) || (mod.implementationBottlenecks && mod.implementationBottlenecks[0]) || 'desalinhamento, retrabalho e baixa previsibilidade.'}`,
                theOldWay: (base.problemContext && base.problemContext.theOldWay) || 'Decisões improvisadas sem critério explícito ou visibilidade compartilhada.',
                theSolution: `Aplicar ${topicLabel} de forma estruturada: ${descCore}`,
                paradigmShift: `De "abordagem genérica" para "domínio específico de ${topicLabel} integrado ao fluxo".`
            },
            mechanics: [
                {
                    phase: `1. Como Executar ${topicLabel} Passo a Passo`,
                    description: stepsList.length ? stepsList.map((s, i) => `${i + 1}) ${s}`).join(' ') : descCore,
                    technicalDetails: (pHit && pHit.desc) || (base.mechanics && base.mechanics[0] && base.mechanics[0].technicalDetails) || `Combine ${topicLabel} com métricas empíricas do módulo.`,
                    codeOrConfigExample: stepsList.length ? stepsList.map((s, i) => `Passo ${i + 1}: ${s}`).join('\n') : (base.mechanics && base.mechanics[0] && base.mechanics[0].codeOrConfigExample) || `${topicLabel} → Checklist de Aplicação Prática`
                }
            ],
            practicalApplications: [
                {
                    scenario: `Aplicação prática focada em ${topicLabel} dentro de ${data.subject}`,
                    inputs: [
                        { name: 'Técnica em Foco', value: topicLabel },
                        { name: 'Contexto', value: (mod.coreUseCases && mod.coreUseCases[0]) || mod.title },
                        { name: 'Indicador Alvo', value: (mod.successMetrics && mod.successMetrics[0]) || 'Redução de retrabalho e maior clareza' }
                    ],
                    stepByStepExecution: (stepsList.length ? stepsList : ['Definir objetivo e contexto', 'Executar prática com o time', 'Medir resultado e ajustar']).map((st, idx) => ({
                        step: `${idx + 1}. Etapa ${idx + 1}`,
                        action: st,
                        result: idx === (stepsList.length || 3) - 1 ? `Adoção efetiva de ${topicLabel}` : 'Alinhamento claro no time'
                    })),
                    finalOutput: `${topicLabel} aplicado com clareza prática e integrado ao fluxo de ${data.subject}!`,
                    businessImpact: (mod.successMetrics && mod.successMetrics[0]) || 'Mais previsibilidade, alinhamento e entrega de valor.'
                }
            ],
            pitfalls: [
                {
                    misconception: `Armadilha clássica ao aplicar ${topicLabel}`,
                    reality: pitfallText,
                    howToAvoid: `Mantenha o foco no propósito real de ${topicLabel} e revise os resultados empíricos com o time a cada ciclo.`
                },
                ...((base.pitfalls || []).slice(0, 1))
            ],
            expertNuances: [
                {
                    nuance: `Quando escolher ${topicLabel} vs. os outros temas de "${mod.title}"`,
                    scenario: `O time conhece a teoria geral do módulo, mas fica em dúvida sobre quando aplicar especificamente ${topicLabel}.`,
                    expertApproach: `Use ${topicLabel} sempre que o contexto pedir exatamente: ${descCore} Combine com os demais assuntos do módulo na aba "Visão Integrada" para máxima eficácia!`
                },
                ...((base.expertNuances || []).slice(0, 1))
            ],
            activeRecall: [
                {
                    question: `Qual é o objetivo central de ${topicLabel} e que problema específico ele resolve?`,
                    hint: `Lembre do conceito-chave em ${data.subject}.`,
                    answer: `**${topicLabel}:** ${descCore}`
                },
                {
                    question: `Qual é a principal armadilha a evitar ao usar ${topicLabel} na prática?`,
                    hint: 'Pense no erro mais comum dos times.',
                    answer: pitfallText
                }
            ]
        };
    }

    function resolveModuleSubtopics(mod, data) {
        if (!mod) return [];
        const manual = (Array.isArray(mod.subtopics) && mod.subtopics.length)
            ? mod.subtopics
            : (window.ENSINA_TUDO_SUBTOPICS && Array.isArray(window.ENSINA_TUDO_SUBTOPICS[mod.id]) ? window.ENSINA_TUDO_SUBTOPICS[mod.id] : null);
        if (manual && manual.length >= 2) {
            return manual.map(s => Object.assign({ curated: true }, s));
        }
        const names = parseSubtopicNamesFromTitle(mod.title);
        if (names.length < 2) return [];
        return names.map((label, idx) => {
            const gHit = findGlossaryMatch(label);
            const pHit = findPillarMatch(label, data);
            const summary = (gHit && gHit.simple) || (pHit && pHit.desc) || `Imersão focada exclusivamente em ${label} dentro de ${data.subject}.`;
            return {
                id: `${mod.id}-auto-${idx}`,
                label,
                icon: '🔹',
                curated: false,
                summary,
                mastery: buildAutoSubtopicMastery(label, mod, data, gHit, pHit)
            };
        });
    }

    window.renderEnsinaTudoStudio = function (hostEl, data) {
        if (!hostEl || !data) return;
        injectStudioStyles();
        const accent = data.themeColor || data.accent || '#2563eb';

        hostEl.innerHTML = `<div class="ets-root"><div class="ets-path-layer"></div><div class="ets-immersion-layer" style="display:none;"></div></div>`;
        const pathLayer = hostEl.querySelector('.ets-path-layer');
        const immLayer = hostEl.querySelector('.ets-immersion-layer');

        function renderPath() {
            pathLayer.style.display = 'block';
            immLayer.style.display = 'none';
            const philosophyText = data.philosophy || data.corePhilosophy || '';
            const pillarTitle = data.foundationsTitle || data.pillarsTitle || 'Pilares Fundamentais';
            const pillarList = data.foundations || data.pillars || [];
            const derivedTools = (data.essentialTools && data.essentialTools.length)
                ? data.essentialTools
                : pillarList.flatMap(f => (f.items || []).map(it => it.name || it.title)).filter(Boolean).slice(0, 10);
            const derivedTips = (data.expertTips && data.expertTips.length)
                ? data.expertTips
                : (data.modules || []).flatMap(m => m.expertInsights || []).filter(Boolean).slice(0, 6);

            pathLayer.innerHTML = `
                <section class="ets-hero">
                    <div class="ets-hero-top">
                        <div class="ets-hero-icon">${data.icon || '🚀'}</div>
                        <div>
                            <div class="ets-kicker">${esc(data.kicker || 'Estúdio de Maestria Ensina-Tudo · 8 Abas + 9 Lentes + Glossário Vivo')}</div>
                            <h2>Estrutura: ${esc(data.subject)}</h2>
                        </div>
                    </div>
                    <div class="ets-quote">${esc(data.overview)}</div>
                    ${philosophyText ? `
                    <div class="ets-philosophy">
                        <div style="font-size:0.7rem; font-weight:900; letter-spacing:0.18em; text-transform:uppercase; color:#60a5fa; margin-bottom:6px;">🛡️ Mentalidade do Especialista</div>
                        <p style="margin:0; font-size:0.95rem; line-height:1.65;">${esc(philosophyText)}</p>
                    </div>` : ''}
                    <div style="margin-top:14px; font-size:0.81rem; color:#475569;">
                        💡 <strong>Integrado ao portal:</strong> termos sublinhados com <span style="color:#1d4ed8; font-weight:700; border-bottom:2px dotted #3b82f6;">💡</span> abrem o Drawer <em>Feynman 4 Níveis + Passo a Passo</em> sem sair da tela!
                    </div>
                </section>

                <div class="ets-sec-head">
                    <h3>🏛️ ${esc(pillarTitle)}</h3>
                    ${data.pillarsBadge ? `<span style="background:#f1f5f9; color:#475569; border:1px solid #cbd5e1; padding:4px 12px; border-radius:999px; font-size:0.72rem; font-weight:800;">${esc(data.pillarsBadge)}</span>` : ''}
                </div>
                <div class="ets-grid-3">
                    ${pillarList.map(f => `
                        <div class="ets-pillar-card">
                            <div style="display:inline-block; background:${f.bg || f.badgeBg || '#eff6ff'}; color:${f.color || f.badgeColor || '#1d4ed8'}; font-weight:900; font-size:0.82rem; padding:6px 13px; border-radius:10px; text-transform:uppercase; margin-bottom:6px;">${esc(f.category || f.badge || '')}</div>
                            ${(f.items || []).map(it => `<div class="ets-pillar-item"><strong>${esc(it.name || it.title || '')}</strong><span>${esc(it.description || it.desc || '')}</span></div>`).join('')}
                        </div>
                    `).join('')}
                </div>

                <div class="ets-sec-head">
                    <h3>📚 Módulos de Maestria (8 Abas + Imersão 9 Lentes)</h3>
                    <span style="background:#ecfdf5; color:#047857; border:1px solid #a7f3d0; padding:4px 12px; border-radius:999px; font-size:0.72rem; font-weight:900; text-transform:uppercase;">⚡ Instantâneo · Zero API Key</span>
                </div>
                <div class="ets-mods-host"></div>

                ${(derivedTools.length || derivedTips.length) ? `
                <div class="ets-grid-2" style="margin-top:28px;">
                    <div style="background:#0f172a; color:#fff; border-radius:24px; padding:24px;">
                        <h3 style="margin:0 0 14px; font-size:1.05rem; font-weight:900; text-transform:uppercase; color:#fff !important; border:none !important; padding:0 !important;">🔧 Arsenal Prático &amp; Técnicas</h3>
                        <div style="display:flex; flex-wrap:wrap; gap:8px;">
                            ${derivedTools.map(t => `<span style="background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.14); padding:7px 12px; border-radius:10px; font-size:0.79rem; font-weight:700;">${esc(t)}</span>`).join('')}
                        </div>
                    </div>
                    <div style="background:#fff; border:1px solid #e2e8f0; border-radius:24px; padding:24px;">
                        <h3 style="margin:0 0 12px; font-size:1.05rem; font-weight:900; text-transform:uppercase; color:#0f172a;">⚡ Heurísticas Críticas</h3>
                        ${derivedTips.map(tip => `<div style="display:flex; gap:9px; background:#f8fafc; border:1px solid #e2e8f0; padding:10px 12px; border-radius:12px; margin-bottom:8px; font-size:0.83rem; font-weight:600; color:#334155;"><span style="color:#f59e0b;">★</span><div>${esc(tip)}</div></div>`).join('')}
                    </div>
                </div>` : ''}
            `;

            const modsHost = pathLayer.querySelector('.ets-mods-host');
            (data.modules || []).forEach((mod, idx) => {
                const card = document.createElement('article');
                card.className = 'ets-mod-card';
                const tabs = [
                    { id: 'overview', label: '📋 Visão Geral' },
                    { id: 'knowledge', label: '📖 Conhecimento Base' },
                    { id: 'tradeoffs', label: '⚖️ Trade-offs' },
                    { id: 'failures', label: '💥 Casos de Falha' },
                    { id: 'readiness', label: '✅ Readiness' },
                    { id: 'calculator', label: '🧮 Calculadora + Gráfico' },
                    { id: 'risks', label: '🛡️ Riscos e Erros' },
                    { id: 'expert', label: '✨ Visão de Mestre' }
                ];

                const subtopics = resolveModuleSubtopics(mod, data);
                const subBarHtml = subtopics.length >= 2 ? `
                    <div class="ets-mod-subbar">
                        <span style="font-size:0.72rem; font-weight:900; color:#475569; text-transform:uppercase; letter-spacing:0.06em;">🎯 Imersão individual (${subtopics.length} assuntos):</span>
                        ${subtopics.map((st, si) => `<button type="button" class="ets-mod-subchip" data-imm-sub="${si}">${st.icon || '🔹'} ${esc(st.label)} →</button>`).join('')}
                    </div>
                ` : '';

                card.innerHTML = `
                    <div class="ets-mod-head">
                        <div style="display:flex; align-items:center; gap:14px;">
                            <div class="ets-mod-num" style="background:${accent};">${idx + 1}</div>
                            <div>
                                <div style="font-size:0.67rem; font-weight:900; letter-spacing:0.22em; text-transform:uppercase; color:#93c5fd;">Unidade de Especialização${subtopics.length >= 2 ? ` · ${subtopics.length} Assuntos com Imersão Própria` : ''}</div>
                                <h3 style="margin:2px 0 0; font-size:1.15rem; font-weight:900; text-transform:uppercase; color:#fff;">${esc(mod.title)}</h3>
                            </div>
                        </div>
                        <button type="button" class="ets-immersion-btn" data-imm="${mod.id}">🚀 Iniciar Imersão (9 Lentes) →</button>
                    </div>
                    ${subBarHtml}
                    <div class="ets-mod-body">
                        <div class="ets-tabs">
                            ${tabs.map((t, ti) => `<button type="button" class="ets-tab ${ti === 0 ? 'active' : ''}" data-tab="${t.id}">${t.label}</button>`).join('')}
                        </div>
                        <div class="ets-tab-panel"></div>
                    </div>
                `;

                const panel = card.querySelector('.ets-tab-panel');
                const renderTab = (tabId) => {
                    if (tabId === 'overview') {
                        panel.innerHTML = `
                            <div style="background:#eff6ff; border:1px solid #bfdbfe; border-radius:18px; padding:18px 20px; margin-bottom:16px;">
                                <div style="font-size:0.7rem; font-weight:900; color:#1e40af; text-transform:uppercase; letter-spacing:0.1em; margin-bottom:5px;">📖 Resumo Executivo</div>
                                <p style="margin:0; font-size:0.96rem; color:#1e293b; font-weight:500;">${esc(mod.executiveSummary)}</p>
                            </div>
                            <div class="ets-grid-3">
                                <div class="ets-subbox"><h4 style="color:#059669;">🎯 Casos de Uso Core</h4><ul class="ets-list">${mod.coreUseCases.map(u => `<li><span style="color:#10b981;font-weight:900;">→</span><span>${esc(u)}</span></li>`).join('')}</ul></div>
                                <div class="ets-subbox"><h4 style="color:#d97706;">🚧 Gargalos de Implementação</h4><ul class="ets-list">${mod.implementationBottlenecks.map(b => `<li><span style="color:#f59e0b;font-weight:900;">→</span><span>${esc(b)}</span></li>`).join('')}</ul></div>
                                <div class="ets-subbox"><h4 style="color:#2563eb;">📊 Métricas de Sucesso</h4><ul class="ets-list">${mod.successMetrics.map(m => `<li><span style="color:#3b82f6;font-weight:900;">→</span><span>${esc(m)}</span></li>`).join('')}</ul></div>
                            </div>
                        `;
                    } else if (tabId === 'knowledge') {
                        panel.innerHTML = `<div class="ets-subbox" style="font-size:0.96rem; color:#1e293b; line-height:1.75;"><h4 style="color:${accent};">📖 Conhecimento Base Essencial</h4><p style="margin:0;">${esc(mod.didacticExplanation)}</p></div>`;
                    } else if (tabId === 'tradeoffs') {
                        panel.innerHTML = `<div class="ets-grid-3">${mod.tradeOffs.map(t => `
                            <div style="background:#fff; border:1px solid #e2e8f0; border-radius:18px; padding:16px; display:flex; flex-direction:column; gap:9px;">
                                <div style="font-weight:900; font-size:0.88rem; color:#0f172a; border-bottom:1px solid #e2e8f0; padding-bottom:7px;">⚖️ ${esc(t.factor)}</div>
                                <div style="background:#ecfdf5; border:1px solid #a7f3d0; border-radius:11px; padding:10px; font-size:0.83rem; color:#064e3b;"><strong style="display:block; font-size:0.68rem; color:#059669;">🟢 VANTAGEM</strong>${esc(t.advantage)}</div>
                                <div style="background:#fff1f2; border:1px solid #fecdd3; border-radius:11px; padding:10px; font-size:0.83rem; color:#881337;"><strong style="display:block; font-size:0.68rem; color:#e11d48;">🔴 DESVANTAGEM</strong>${esc(t.disadvantage)}</div>
                            </div>
                        `).join('')}</div>`;
                    } else if (tabId === 'failures') {
                        panel.innerHTML = mod.failureCases.map(f => `
                            <div style="background:#fff; border:1px solid #e2e8f0; border-radius:18px; padding:16px 18px; display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:14px; margin-bottom:11px;">
                                <div><div style="font-size:0.68rem; font-weight:900; color:#e11d48; text-transform:uppercase; margin-bottom:3px;">💥 Cenário de Falha</div><div style="font-weight:700; font-size:0.88rem; color:#0f172a;">${esc(f.scenario)}</div></div>
                                <div><div style="font-size:0.68rem; font-weight:900; color:#d97706; text-transform:uppercase; margin-bottom:3px;">🔍 Causa Raiz</div><div style="font-size:0.86rem; color:#475569;">${esc(f.failureReason)}</div></div>
                                <div><div style="font-size:0.68rem; font-weight:900; color:#059669; text-transform:uppercase; margin-bottom:3px;">🛡️ Prevenção</div><div style="font-size:0.86rem; color:#065f46; font-weight:500;">${esc(f.prevention)}</div></div>
                            </div>
                        `).join('');
                    } else if (tabId === 'readiness') {
                        panel.innerHTML = `<div style="margin-bottom:9px; font-size:0.84rem; color:#475569;">Marque cada requisito já ativo no seu time:</div>` +
                            mod.readinessChecklist.map(r => `
                                <label class="ets-readiness-row">
                                    <input type="checkbox" />
                                    <div><div style="font-weight:800; font-size:0.9rem; color:#0f172a;">${esc(r.check)}</div><div style="font-size:0.81rem; color:#64748b; margin-top:2px;">Por quê: ${esc(r.rationale)}</div></div>
                                </label>
                            `).join('');
                        panel.querySelectorAll('.ets-readiness-row input').forEach(cb => {
                            cb.addEventListener('change', () => cb.parentElement.classList.toggle('done', cb.checked));
                        });
                    } else if (tabId === 'calculator') {
                        panel.innerHTML = '';
                        mountCalculator(panel, mod.metricFormulas[0], accent);
                    } else if (tabId === 'risks') {
                        panel.innerHTML = `<div style="background:#fff1f2; border:1px solid #fecdd3; border-radius:18px; padding:18px;">${mod.antipatterns.map(ap => `<div style="display:flex; gap:10px; background:#fff; border:1px solid #ffe4e6; padding:11px 14px; border-radius:11px; margin-bottom:8px; font-size:0.88rem; font-weight:700; color:#9f1239;"><span style="color:#e11d48; font-weight:900;">!</span><div>${esc(ap)}</div></div>`).join('')}</div>`;
                    } else if (tabId === 'expert') {
                        panel.innerHTML = `<div style="background:#0f172a; border-radius:20px; padding:20px;" class="ets-grid-2">${mod.expertInsights.map(ins => `<div style="background:rgba(30,41,59,0.85); border:1px solid #334155; border-radius:14px; padding:16px; display:flex; gap:11px; color:#e2e8f0; font-style:italic; font-size:0.89rem;"><span style="color:#60a5fa; font-size:1.15rem;">✦</span><div>${esc(ins)}</div></div>`).join('')}</div>`;
                    }
                    if (window.decorateAgileTerms) window.decorateAgileTerms(panel);
                };

                card.querySelectorAll('.ets-tab').forEach(btn => {
                    btn.addEventListener('click', () => {
                        card.querySelectorAll('.ets-tab').forEach(b => b.classList.remove('active'));
                        btn.classList.add('active');
                        renderTab(btn.getAttribute('data-tab'));
                    });
                });
                card.querySelector('[data-imm]').addEventListener('click', () => openImmersion(mod, -1));
                card.querySelectorAll('[data-imm-sub]').forEach(sb => {
                    sb.addEventListener('click', () => openImmersion(mod, Number(sb.getAttribute('data-imm-sub'))));
                });
                renderTab('overview');
                modsHost.appendChild(card);
            });

            if (window.decorateAgileTerms) {
                window.decorateAgileTerms(pathLayer.querySelector('.ets-hero'));
                pathLayer.querySelectorAll('.ets-pillar-card').forEach(pc => window.decorateAgileTerms(pc));
            }
        }

        function openImmersion(mod, initialSubIdx) {
            const subtopics = resolveModuleSubtopics(mod, data);
            let activeSubIdx = (typeof initialSubIdx === 'number' && initialSubIdx >= 0 && initialSubIdx < subtopics.length) ? initialSubIdx : -1;
            let m = activeSubIdx >= 0 ? subtopics[activeSubIdx].mastery : mod.mastery;
            pathLayer.style.display = 'none';
            immLayer.style.display = 'block';

            const stripNum = (s) => String(s || '').replace(/^\s*\d+[\.\)\-]\s*/, '');
            const svgIcon = (name, size, color) => {
                const sz = size || 16;
                const col = color || 'currentColor';
                const paths = {
                    book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
                    brain: '<path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-1.54"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-1.54"/>',
                    bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
                    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
                    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
                    play: '<circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>',
                    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
                    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
                    help: '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
                    chevron: '<path d="m6 9 6 6 6-6"/>'
                };
                return `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="${col}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;">${paths[name] || ''}</svg>`;
            };

            const lenses = [
                { id: 'feynman', num: '01', icon: 'book', label: 'Técnica de Feynman' },
                { id: 'models', num: '02', icon: 'brain', label: 'Modelos Mentais' },
                { id: 'principles', num: '03', icon: 'bulb', label: 'Primeiros Princípios' },
                { id: 'context', num: '04', icon: 'target', label: 'O Porquê' },
                { id: 'mechanics', num: '05', icon: 'wrench', label: 'Mecânica (Under the Hood)' },
                { id: 'application', num: '06', icon: 'play', label: 'Aplicação Prática' },
                { id: 'pitfalls', num: '07', icon: 'alert', label: 'Armadilhas' },
                { id: 'expert', num: '08', icon: 'star', label: 'Nuances de Especialista' },
                { id: 'recall', num: '09', icon: 'help', label: 'Active Recall' }
            ];

            const subtopicSelectorHtml = subtopics.length >= 2 ? `
                <div class="ets-subtopic-bar">
                    <div class="ets-subtopic-label">
                        <span>🎯 Assunto em Foco na Imersão (todas as 9 Lentes se adaptam ao assunto escolhido)</span>
                        <span class="ets-subtopic-badge-auto">${subtopics.length} assuntos individuais + Visão Integrada</span>
                    </div>
                    <div class="ets-subtopic-pills" id="ets-subtopic-pills">
                        <button type="button" class="ets-subtopic-pill ${activeSubIdx === -1 ? 'active' : ''}" data-sub-idx="-1">🌐 Visão Integrada (Todos)</button>
                        ${subtopics.map((st, si) => `<button type="button" class="ets-subtopic-pill ${activeSubIdx === si ? 'active' : ''}" data-sub-idx="${si}">${st.icon || '🔹'} ${si + 1} · ${esc(st.label)}</button>`).join('')}
                    </div>
                </div>
            ` : '';

            immLayer.innerHTML = `
                <button type="button" class="ets-back-btn" id="ets-back-btn">← Retornar à Visão dos Módulos</button>
                <div class="ets-dark-hero">
                    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px; position:relative; z-index:2;">
                        <span style="background:rgba(99,102,241,0.18); color:#c7d2fe; border:1px solid rgba(129,140,248,0.35); padding:4px 12px; border-radius:999px; font-size:0.7rem; font-weight:800; text-transform:uppercase; letter-spacing:0.08em;">Protocolo de Imersão Profunda · 9 Lentes</span>
                        <span style="font-size:0.78rem; color:#7dd3fc; background:rgba(15,23,42,0.7); border:1px solid #1e293b; padding:4px 11px; border-radius:999px;">💡 Termos destacados são clicáveis aqui dentro</span>
                    </div>
                    <h2 id="ets-imm-title" style="margin:2px 0 8px; font-size:1.75rem; font-weight:800; position:relative; z-index:2;">${esc(m.moduleTitle)}</h2>
                    <p id="ets-imm-sub" style="margin:0; color:#94a3b8; font-size:1rem; position:relative; z-index:2;">Deep Dive Didático &amp; Aprendizado Profundo em ${esc(data.subject)}</p>
                    ${subtopicSelectorHtml}
                </div>
                <div class="ets-dark-studio">
                    <div class="ets-lens-tabs">
                        ${lenses.map((l, i) => `<button type="button" class="ets-lens-btn ${i === 0 ? 'active' : ''}" data-lens="${l.id}"><span class="ets-lens-num">${l.num}</span>${svgIcon(l.icon, 15)}<span>${l.label}</span></button>`).join('')}
                    </div>
                    <div class="ets-lens-stage" id="ets-lens-stage"></div>
                    <div class="ets-lens-footer" id="ets-lens-footer"></div>
                </div>
            `;

            immLayer.querySelector('#ets-back-btn').addEventListener('click', () => {
                renderPath();
                if (window.scrollPortalToTop) window.scrollPortalToTop(true);
            });

            const stage = immLayer.querySelector('#ets-lens-stage');
            const footer = immLayer.querySelector('#ets-lens-footer');
            const immTitleEl = immLayer.querySelector('#ets-imm-title');
            const immSubEl = immLayer.querySelector('#ets-imm-sub');
            let currentLensIdx = 0;

            const switchSubtopic = (newIdx, resetToFirstLens) => {
                activeSubIdx = (newIdx >= 0 && newIdx < subtopics.length) ? newIdx : -1;
                m = activeSubIdx >= 0 ? subtopics[activeSubIdx].mastery : mod.mastery;
                if (immTitleEl) immTitleEl.textContent = m.moduleTitle || mod.title;
                if (immSubEl) {
                    immSubEl.textContent = activeSubIdx >= 0
                        ? `Imersão Individual (${activeSubIdx + 1}/${subtopics.length}) · ${subtopics[activeSubIdx].summary}`
                        : `Visão Integrada em ${data.subject} · Selecione um assunto acima para aprofundamento individual nas 9 lentes`;
                }
                immLayer.querySelectorAll('[data-sub-idx]').forEach(btn => {
                    btn.classList.toggle('active', Number(btn.getAttribute('data-sub-idx')) === activeSubIdx);
                });
                selectLens(resetToFirstLens ? 'feynman' : lenses[currentLensIdx].id, false);
            };

            immLayer.querySelectorAll('[data-sub-idx]').forEach(btn => {
                btn.addEventListener('click', () => switchSubtopic(Number(btn.getAttribute('data-sub-idx')), false));
            });

            const selectLens = (lensId, shouldScroll) => {
                const idx = Math.max(0, lenses.findIndex(x => x.id === lensId));
                currentLensIdx = idx;
                immLayer.querySelectorAll('.ets-lens-btn').forEach(x => {
                    x.classList.toggle('active', x.getAttribute('data-lens') === lenses[idx].id);
                });
                renderLens(lenses[idx].id);
                const prev = lenses[idx - 1];
                const next = lenses[idx + 1];
                const nextSubIdx = subtopics.length >= 2 ? (activeSubIdx + 1 < subtopics.length ? activeSubIdx + 1 : -1) : null;
                const nextSubBtnHtml = (subtopics.length >= 2 && nextSubIdx !== null)
                    ? `<button type="button" class="ets-nav-step-btn" id="ets-next-sub" style="border-color:#6366f1; background:rgba(79,70,229,0.25); color:#e0e7ff;">🎯 ${nextSubIdx === -1 ? 'Voltar à Visão Integrada' : 'Próximo Assunto: ' + esc(subtopics[nextSubIdx].label)} →</button>`
                    : '';
                footer.innerHTML = `
                    <button type="button" class="ets-nav-step-btn" id="ets-prev-lens" ${!prev ? 'disabled' : ''}>← ${prev ? prev.num + ' · ' + prev.label : 'Início da Trilha'}</button>
                    <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap; justify-content:center;">
                        <span style="font-size:0.78rem; color:#94a3b8; font-weight:700;">Lente <strong style="color:#e0e7ff;">${idx + 1} de ${lenses.length}</strong> · ${esc(lenses[idx].label)}</span>
                        ${nextSubBtnHtml}
                    </div>
                    <button type="button" class="ets-nav-step-btn" id="ets-next-lens" ${!next ? 'disabled' : ''}>${next ? next.num + ' · ' + next.label + ' →' : 'Trilha Concluída ✓'}</button>
                `;
                if (prev) footer.querySelector('#ets-prev-lens').addEventListener('click', () => selectLens(prev.id, true));
                if (next) footer.querySelector('#ets-next-lens').addEventListener('click', () => selectLens(next.id, true));
                const nextSubBtn = footer.querySelector('#ets-next-sub');
                if (nextSubBtn) nextSubBtn.addEventListener('click', () => { switchSubtopic(nextSubIdx, true); if (window.scrollPortalToTop) window.scrollPortalToTop(true); });
                if (shouldScroll) {
                    const studioEl = immLayer.querySelector('.ets-dark-studio');
                    if (studioEl) studioEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            };

            const renderLens = (lensId) => {
                if (lensId === 'feynman') {
                    const depthDots = (n, col) => [1, 2, 3, 4].map(d => `<span style="width:7px; height:7px; border-radius:999px; display:inline-block; background:${d <= n ? col : '#334155'};"></span>`).join('');
                    const integratedMapHtml = (activeSubIdx === -1 && subtopics.length >= 2) ? `
                        <div style="margin-bottom:22px;">
                            <div style="font-size:0.74rem; font-weight:900; color:#a5b4fc; text-transform:uppercase; letter-spacing:0.1em; margin-bottom:10px;">
                                🎯 Este módulo cobre ${subtopics.length} assuntos — clique em qualquer um para imersão exclusiva nas 9 Lentes:
                            </div>
                            <div class="ets-subtopic-map">
                                ${subtopics.map((st, si) => `
                                    <button type="button" class="ets-subtopic-map-card" data-jump-sub="${si}">
                                        <div>
                                            <div style="font-size:0.68rem; font-weight:900; color:#818cf8; text-transform:uppercase; letter-spacing:0.08em; margin-bottom:4px;">Assunto ${si + 1} de ${subtopics.length}</div>
                                            <div style="font-size:0.98rem; font-weight:800; color:#ffffff; margin-bottom:6px;">${st.icon || '🔹'} ${esc(st.label)}</div>
                                            <div style="font-size:0.81rem; color:#94a3b8; line-height:1.45;">${esc(st.summary)}</div>
                                        </div>
                                        <div style="font-size:0.76rem; font-weight:800; color:#38bdf8;">🚀 Abrir 9 Lentes só de ${esc(st.label)} →</div>
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    ` : '';
                    stage.innerHTML = `
                        <h3 class="ets-lens-title">${svgIcon('book', 24, '#818cf8')}<span>A Essência (Técnica de Feynman)</span></h3>
                        ${integratedMapHtml}
                        <div class="ets-didactic-bar">
                            <span>🧭 <strong style="color:#e0e7ff;">Como usar:</strong> leia do Nível 1 ao 4 — se você consegue explicar como no Nível 1 sem jargões, você realmente dominou o conceito.</span>
                            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                <span class="ets-flow-chip" style="background:rgba(52,211,153,0.12); color:#34d399;">N1 · Intuição</span>
                                <span style="color:#475569;">→</span>
                                <span class="ets-flow-chip" style="background:rgba(96,165,250,0.12); color:#60a5fa;">N2 · Cotidiano</span>
                                <span style="color:#475569;">→</span>
                                <span class="ets-flow-chip" style="background:rgba(129,140,248,0.12); color:#818cf8;">N3 · Fundamento</span>
                                <span style="color:#475569;">→</span>
                                <span class="ets-flow-chip" style="background:rgba(192,132,252,0.12); color:#c084fc;">N4 · Maestria</span>
                            </div>
                        </div>
                        <div class="ets-grid-2">
                            <div class="ets-dark-card" style="border-top:3px solid rgba(52,211,153,0.7);">
                                <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;">
                                    <h4 style="color:#34d399; margin:0;"><span class="ets-lvl-pill" style="background:rgba(52,211,153,0.12); color:#34d399; border:1px solid rgba(52,211,153,0.28);">Nível 1</span> Para uma Criança (5 anos)</h4>
                                    <span style="display:inline-flex; gap:4px;" title="Profundidade 1/4">${depthDots(1, '#34d399')}</span>
                                </div>
                                <p>${esc(m.feynmanExplanation.child)}</p>
                            </div>
                            <div class="ets-dark-card" style="border-top:3px solid rgba(96,165,250,0.7);">
                                <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;">
                                    <h4 style="color:#60a5fa; margin:0;"><span class="ets-lvl-pill" style="background:rgba(96,165,250,0.12); color:#60a5fa; border:1px solid rgba(96,165,250,0.28);">Nível 2</span> Para um Adolescente</h4>
                                    <span style="display:inline-flex; gap:4px;" title="Profundidade 2/4">${depthDots(2, '#60a5fa')}</span>
                                </div>
                                <p>${esc(m.feynmanExplanation.teen)}</p>
                            </div>
                            <div class="ets-dark-card" style="border-top:3px solid rgba(129,140,248,0.7);">
                                <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;">
                                    <h4 style="color:#818cf8; margin:0;"><span class="ets-lvl-pill" style="background:rgba(129,140,248,0.12); color:#818cf8; border:1px solid rgba(129,140,248,0.28);">Nível 3</span> Para um Universitário</h4>
                                    <span style="display:inline-flex; gap:4px;" title="Profundidade 3/4">${depthDots(3, '#818cf8')}</span>
                                </div>
                                <p>${esc(m.feynmanExplanation.college)}</p>
                            </div>
                            <div class="ets-dark-card" style="border-top:3px solid rgba(192,132,252,0.7);">
                                <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;">
                                    <h4 style="color:#c084fc; margin:0;"><span class="ets-lvl-pill" style="background:rgba(192,132,252,0.12); color:#c084fc; border:1px solid rgba(192,132,252,0.28);">Nível 4</span> Para um Especialista</h4>
                                    <span style="display:inline-flex; gap:4px;" title="Profundidade 4/4">${depthDots(4, '#c084fc')}</span>
                                </div>
                                <p>${esc(m.feynmanExplanation.expert)}</p>
                            </div>
                        </div>
                    `;
                    stage.querySelectorAll('[data-jump-sub]').forEach(btn => {
                        btn.addEventListener('click', () => switchSubtopic(Number(btn.getAttribute('data-jump-sub')), true));
                    });
                } else if (lensId === 'models') {
                    stage.innerHTML = `
                        <h3 class="ets-lens-title">${svgIcon('brain', 24, '#818cf8')}<span>Modelos Mentais &amp; Analogias</span></h3>
                        <div class="ets-didactic-bar">
                            <span>🧭 <strong style="color:#e0e7ff;">Como usar:</strong> seu cérebro fixa conceitos novos 3× mais rápido quando os ancora em algo que você já vive no mundo real. Leia cada ponte da esquerda para a direita.</span>
                            <span style="font-size:0.74rem; color:#a5b4fc; font-weight:700;">🌍 Mundo Real → 🎯 Conceito → 💡 Lição Prática</span>
                        </div>
                        ${m.mentalModels.map((mm, mIdx) => `
                            <div class="ets-dark-card" style="margin-bottom:20px;">
                                <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:12px;">
                                    <span class="ets-lvl-pill" style="background:rgba(99,102,241,0.16); color:#c7d2fe; border:1px solid rgba(129,140,248,0.35);">MODELO MENTAL #${mIdx + 1}</span>
                                    <span style="font-size:0.74rem; color:#94a3b8; font-weight:700;">${mm.mapping.length} conexões mapeadas</span>
                                </div>
                                <h4 style="font-size:1.2rem; margin-bottom:14px; color:#ffffff;">${esc(mm.title)}</h4>
                                <div class="ets-analogy-hero">
                                    <div style="font-size:0.68rem; font-weight:900; color:#818cf8; text-transform:uppercase; letter-spacing:0.1em; margin-bottom:5px;">💡 Analogia Central</div>
                                    <div style="color:#e0e7ff; font-size:1rem; font-style:italic; line-height:1.6;">"${esc(mm.analogy)}"</div>
                                </div>
                                <div class="ets-map-header">
                                    <div>🌍 Na Analogia (Mundo Real)</div>
                                    <div style="text-align:center;"></div>
                                    <div>🎯 No Conceito (${esc(data.subject.split(' ')[0])})</div>
                                    <div>💡 O Que Isso Ensina na Prática</div>
                                </div>
                                ${mm.mapping.map(mp => `
                                    <div class="ets-map-bridge">
                                        <div class="ets-bridge-src">${esc(mp.source)}</div>
                                        <div class="ets-bridge-arrow">→</div>
                                        <div class="ets-bridge-tgt">${esc(mp.target)}</div>
                                        <div class="ets-bridge-exp">${esc(mp.explanation)}</div>
                                    </div>
                                `).join('')}
                            </div>
                        `).join('')}
                    `;
                } else if (lensId === 'principles') {
                    const pAccents = ['#818cf8', '#38bdf8', '#34d399', '#f59e0b'];
                    stage.innerHTML = `
                        <h3 class="ets-lens-title">${svgIcon('bulb', 24, '#818cf8')}<span>Primeiros Princípios (Desconstrução)</span></h3>
                        <div class="ets-didactic-bar">
                            <span>🧭 <strong style="color:#e0e7ff;">Como usar:</strong> esqueça receitas prontas por um instante — estas são as verdades irredutíveis que explicam <em>por que</em> as práticas funcionam em qualquer empresa.</span>
                            <span style="font-size:0.74rem; color:#34d399; font-weight:700;">${m.firstPrinciples.length} Verdades Fundamentais</span>
                        </div>
                        <div class="ets-grid-3">
                            ${m.firstPrinciples.map((fp, i) => {
                                const col = pAccents[i % pAccents.length];
                                return `
                                <div class="ets-dark-card" style="display:flex; flex-direction:column; gap:12px; height:100%; border-top:3px solid ${col};">
                                    <div style="display:flex; align-items:center; justify-content:space-between;">
                                        <span class="ets-lvl-pill" style="background:rgba(99,102,241,0.14); color:${col}; border:1px solid rgba(148,163,184,0.22);">PRINCÍPIO 0${i + 1}</span>
                                        <span style="font-size:1.8rem; font-weight:900; color:rgba(148,163,184,0.14); line-height:1;">0${i + 1}</span>
                                    </div>
                                    <h4 style="font-size:1.06rem; margin:0; color:#ffffff; line-height:1.4;">${esc(fp.principle)}</h4>
                                    <p style="flex:1; font-size:0.9rem; color:#cbd5e1;">${esc(fp.explanation)}</p>
                                    <div style="background:rgba(16,185,129,0.08); border:1px solid rgba(52,211,153,0.26); border-left:3px solid #34d399; border-radius:10px; padding:12px 14px; margin-top:4px;">
                                        <div style="font-size:0.68rem; font-weight:900; color:#34d399; text-transform:uppercase; letter-spacing:0.08em; margin-bottom:4px;">💎 Por que isso importa na prática</div>
                                        <div style="font-size:0.84rem; color:#e2e8f0; line-height:1.55;">${esc(fp.whyItMatters)}</div>
                                    </div>
                                </div>`;
                            }).join('')}
                        </div>
                    `;
                } else if (lensId === 'context') {
                    const pc = m.problemContext;
                    stage.innerHTML = `
                        <h3 class="ets-lens-title">${svgIcon('target', 24, '#818cf8')}<span>O Porquê (Contexto &amp; Virada de Chave)</span></h3>
                        <div class="ets-didactic-bar">
                            <span>🧭 <strong style="color:#e0e7ff;">Como usar:</strong> compare o <strong>Velho Mundo</strong> (linha de cima) com a <strong>Virada de Chave</strong> (linha de baixo) para saber argumentar com liderança e stakeholders.</span>
                            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                                <span class="ets-flow-chip" style="background:rgba(239,68,68,0.14); color:#f87171;">01 · Problema</span>
                                <span>→</span>
                                <span class="ets-flow-chip" style="background:rgba(249,115,22,0.14); color:#fb923c;">02 · Paliativo</span>
                                <span>→</span>
                                <span class="ets-flow-chip" style="background:rgba(16,185,129,0.14); color:#34d399;">03 · Solução</span>
                                <span>→</span>
                                <span class="ets-flow-chip" style="background:rgba(99,102,241,0.18); color:#a5b4fc;">04 · Virada</span>
                            </div>
                        </div>
                        <div class="ets-grid-2">
                            <div class="ets-dark-card" style="border-color:rgba(239,68,68,0.32); background:rgba(239,68,68,0.06);">
                                <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                                    <span class="ets-lvl-pill" style="background:rgba(239,68,68,0.15); color:#f87171; border:1px solid rgba(239,68,68,0.3);">ANTES · ETAPA 01</span>
                                    <span style="font-size:0.72rem; color:#fca5a5; font-weight:700;">O Gargalo Real</span>
                                </div>
                                <h4 style="color:#f87171;">${svgIcon('alert', 18, '#f87171')} O Problema Original</h4>
                                <p>${esc(pc.theProblem)}</p>
                            </div>
                            <div class="ets-dark-card" style="border-color:rgba(249,115,22,0.32); background:rgba(249,115,22,0.06);">
                                <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                                    <span class="ets-lvl-pill" style="background:rgba(249,115,22,0.15); color:#fb923c; border:1px solid rgba(249,115,22,0.3);">ANTES · ETAPA 02</span>
                                    <span style="font-size:0.72rem; color:#fdba74; font-weight:700;">Por que falhava</span>
                                </div>
                                <h4 style="color:#fb923c;"><span>🕰️</span> Como era feito antes (The Old Way)</h4>
                                <p>${esc(pc.theOldWay)}</p>
                            </div>
                        </div>
                        <div class="ets-why-divider">▼ Virada de Chave · Do Velho Modelo ao Novo Paradigma ▼</div>
                        <div class="ets-grid-2">
                            <div class="ets-dark-card" style="border-color:rgba(16,185,129,0.32); background:rgba(16,185,129,0.07);">
                                <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                                    <span class="ets-lvl-pill" style="background:rgba(16,185,129,0.15); color:#34d399; border:1px solid rgba(16,185,129,0.3);">DEPOIS · ETAPA 03</span>
                                    <span style="font-size:0.72rem; color:#6ee7b7; font-weight:700;">O Mecanismo</span>
                                </div>
                                <h4 style="color:#34d399;"><span>💡</span> A Solução</h4>
                                <p>${esc(pc.theSolution)}</p>
                            </div>
                            <div class="ets-dark-card" style="border-color:rgba(99,102,241,0.38); background:rgba(99,102,241,0.1);">
                                <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
                                    <span class="ets-lvl-pill" style="background:rgba(99,102,241,0.2); color:#a5b4fc; border:1px solid rgba(129,140,248,0.35);">DEPOIS · ETAPA 04</span>
                                    <span style="font-size:0.72rem; color:#c7d2fe; font-weight:700;">Nova Mentalidade</span>
                                </div>
                                <h4 style="color:#a5b4fc;"><span>🚀</span> Paradigm Shift (A Mudança)</h4>
                                <p>${esc(pc.paradigmShift)}</p>
                            </div>
                        </div>
                    `;
                } else if (lensId === 'mechanics') {
                    const totalM = m.mechanics.length;
                    stage.innerHTML = `
                        <h3 class="ets-lens-title">${svgIcon('wrench', 24, '#818cf8')}<span>Mecânica (Under the Hood)</span></h3>
                        <div class="ets-didactic-bar">
                            <span>🧭 <strong style="color:#e0e7ff;">Como usar:</strong> siga a linha do tempo operacional de cima para baixo — à esquerda o <strong>que executar</strong>, à direita os <strong>bastidores técnicos</strong>.</span>
                            <span style="font-size:0.74rem; color:#7dd3fc; font-weight:700;">Sequência em ${totalM} etapas</span>
                        </div>
                        <div class="ets-mech-timeline">
                            ${m.mechanics.map((mc, i) => `
                                <div class="ets-mech-card">
                                    <div class="ets-mech-head">
                                        <div style="display:flex; align-items:center; gap:13px;">
                                            <span class="ets-mech-num">${i + 1}</span>
                                            <h4 style="margin:0; font-size:1.08rem; font-weight:700; color:#ffffff;">${esc(stripNum(mc.phase))}</h4>
                                        </div>
                                        <span class="ets-lvl-pill" style="background:rgba(15,23,42,0.75); color:#94a3b8; border:1px solid #334155;">PASSO 0${i + 1} DE 0${totalM}</span>
                                    </div>
                                    <div class="ets-mech-body">
                                        <div class="ets-mech-split">
                                            <div style="background:rgba(15,23,42,0.5); border:1px solid #1e293b; border-radius:12px; padding:15px 16px;">
                                                <div style="font-size:0.7rem; font-weight:800; color:#38bdf8; text-transform:uppercase; letter-spacing:0.08em; margin-bottom:7px;">📋 O Que Fazer na Prática</div>
                                                <p style="margin:0; color:#e2e8f0; font-size:0.93rem; line-height:1.65;">${esc(mc.description)}</p>
                                            </div>
                                            <div style="background:rgba(99,102,241,0.08); border:1px solid rgba(99,102,241,0.25); border-radius:12px; padding:15px 16px;">
                                                <div style="font-size:0.7rem; font-weight:800; color:#a5b4fc; text-transform:uppercase; letter-spacing:0.08em; margin-bottom:7px;">⚙️ Bastidores Técnicos</div>
                                                <div style="font-size:0.89rem; color:#cbd5e1; line-height:1.62;">${esc(mc.technicalDetails)}</div>
                                            </div>
                                        </div>
                                        ${mc.codeOrConfigExample ? `
                                            <div class="ets-terminal">
                                                <div class="ets-terminal-bar">
                                                    <span class="ets-term-dots"><span style="background:#ef4444;"></span><span style="background:#f59e0b;"></span><span style="background:#10b981;"></span></span>
                                                    <span>Exemplo Real / Configuração</span>
                                                </div>
                                                <pre style="color:#7dd3fc; padding:14px 16px; font-size:0.84rem; overflow-x:auto; margin:0; font-family:ui-monospace,SFMono-Regular,Menlo,monospace; line-height:1.65;"><code>${esc(mc.codeOrConfigExample)}</code></pre>
                                            </div>
                                        ` : ''}
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    `;
                } else if (lensId === 'application') {
                    stage.innerHTML = `
                        <h3 class="ets-lens-title">${svgIcon('play', 24, '#818cf8')}<span>Aplicações Práticas (Laboratórios Guiados)</span></h3>
                        <div class="ets-didactic-bar">
                            <span>🧭 <strong style="color:#e0e7ff;">Como usar:</strong> analise os <strong>KPIs iniciais</strong>, acompanhe cada decisão da execução e veja o <strong>antes × depois</strong> no impacto de negócio.</span>
                            <span style="font-size:0.74rem; color:#34d399; font-weight:700;">🧪 ${m.practicalApplications.length} Estudo(s) de Caso Real</span>
                        </div>
                        ${m.practicalApplications.map((app, ai) => `
                            <div class="ets-dark-card" style="margin-bottom:20px;">
                                <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:16px;">
                                    <span class="ets-lvl-pill" style="background:rgba(99,102,241,0.18); color:#c7d2fe; border:1px solid rgba(129,140,248,0.35);">🧪 LABORATÓRIO #${ai + 1}</span>
                                    <h4 style="font-size:1.15rem; margin:0; color:#ffffff;">${esc(app.scenario)}</h4>
                                </div>
                                <div style="font-size:0.71rem; font-weight:800; color:#94a3b8; text-transform:uppercase; letter-spacing:0.08em; margin-bottom:10px;">📊 1. Diagnóstico Inicial (Inputs)</div>
                                <div class="ets-grid-3" style="margin-bottom:22px;">
                                    ${app.inputs.map((inp, ii) => `
                                        <div style="background:rgba(15,23,42,0.75); border:1px solid #1e293b; border-top:2px solid #6366f1; border-radius:12px; padding:13px 15px;">
                                            <div style="font-size:0.71rem; font-weight:700; color:#94a3b8; text-transform:uppercase; letter-spacing:0.05em; margin-bottom:5px;">KPI 0${ii + 1} · ${esc(inp.name)}</div>
                                            <div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:0.95rem; font-weight:800; color:#a5b4fc;">${esc(inp.value)}</div>
                                        </div>
                                    `).join('')}
                                </div>
                                <div style="font-size:0.71rem; font-weight:800; color:#94a3b8; text-transform:uppercase; letter-spacing:0.08em; margin-bottom:10px;">⚡ 2. Execução Passo a Passo</div>
                                <div class="ets-lab-header">
                                    <div>Etapa</div>
                                    <div>Ação Executada pelo Time</div>
                                    <div>Resultado Mensurável</div>
                                </div>
                                <div style="margin-bottom:22px;">
                                    ${app.stepByStepExecution.map((st, si) => `
                                        <div class="ets-lab-row">
                                            <div style="color:#34d399; font-weight:700; font-size:0.87rem; display:flex; align-items:center; gap:9px;"><span class="ets-step-badge">${si + 1}</span><span>${esc(stripNum(st.step))}</span></div>
                                            <div style="color:#cbd5e1; font-size:0.89rem; line-height:1.58;">${esc(st.action)}</div>
                                            <div style="background:rgba(16,185,129,0.08); color:#6ee7b7; border:1px solid rgba(52,211,153,0.28); border-radius:9px; padding:8px 11px; font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:0.81rem; font-weight:700;">↳ ${esc(st.result)}</div>
                                        </div>
                                    `).join('')}
                                </div>
                                <div style="font-size:0.71rem; font-weight:800; color:#94a3b8; text-transform:uppercase; letter-spacing:0.08em; margin-bottom:10px;">🏁 3. Resultado &amp; Valor Gerado</div>
                                <div class="ets-grid-2">
                                    <div style="background:rgba(16,185,129,0.09); border:1px solid rgba(52,211,153,0.34); border-left:4px solid #10b981; border-radius:12px; padding:16px 18px;">
                                        <div style="font-size:0.72rem; font-weight:900; color:#34d399; text-transform:uppercase; letter-spacing:0.07em; margin-bottom:6px;">✅ Output Final</div>
                                        <div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace; font-size:0.9rem; color:#ecfdf5; font-weight:700; line-height:1.55;">${esc(app.finalOutput)}</div>
                                    </div>
                                    <div style="background:rgba(59,130,246,0.09); border:1px solid rgba(96,165,250,0.34); border-left:4px solid #3b82f6; border-radius:12px; padding:16px 18px;">
                                        <div style="font-size:0.72rem; font-weight:900; color:#60a5fa; text-transform:uppercase; letter-spacing:0.07em; margin-bottom:6px;">📈 Impacto no Negócio</div>
                                        <div style="font-size:0.9rem; color:#e0f2fe; line-height:1.58;">${esc(app.businessImpact)}</div>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    `;
                } else if (lensId === 'pitfalls') {
                    stage.innerHTML = `
                        <h3 class="ets-lens-title">${svgIcon('alert', 24, '#f87171')}<span>Armadilhas &amp; Concepções Erradas</span></h3>
                        <div class="ets-didactic-bar">
                            <span>🧭 <strong style="color:#e0e7ff;">Como usar:</strong> cada cartão confronta um <strong>Mito Comum</strong> com a <strong>Realidade</strong> e entrega um <strong>Antídoto pronto</strong> para aplicar no seu time.</span>
                            <span style="font-size:0.74rem; color:#f87171; font-weight:700;">❌ Mito → ✅ Realidade → 🛡️ Antídoto</span>
                        </div>
                        <div class="ets-grid-2">
                            ${m.pitfalls.map((pf, pi) => `
                                <div class="ets-dark-card" style="padding-left:26px; display:flex; flex-direction:column; gap:12px;">
                                    <div style="position:absolute; top:0; left:0; width:4px; height:100%; background:#ef4444;"></div>
                                    <div style="background:rgba(239,68,68,0.09); border:1px solid rgba(239,68,68,0.28); border-radius:11px; padding:13px 15px;">
                                        <div style="font-size:0.69rem; font-weight:900; color:#f87171; text-transform:uppercase; letter-spacing:0.08em; margin-bottom:5px;">❌ Armadilha #${pi + 1} · Mito Comum</div>
                                        <div style="color:#ffffff; font-weight:700; font-size:0.97rem; font-style:italic; line-height:1.5;">"${esc(pf.misconception)}"</div>
                                    </div>
                                    <div style="text-align:center; font-size:0.7rem; font-weight:800; color:#64748b; letter-spacing:0.08em;">▼ O QUE REALMENTE ACONTECE ▼</div>
                                    <div style="background:rgba(16,185,129,0.08); border:1px solid rgba(52,211,153,0.26); border-radius:11px; padding:13px 15px;">
                                        <div style="font-size:0.69rem; font-weight:900; color:#34d399; text-transform:uppercase; letter-spacing:0.08em; margin-bottom:5px;">✅ A Realidade</div>
                                        <p style="font-size:0.89rem; color:#e2e8f0; margin:0;">${esc(pf.reality)}</p>
                                    </div>
                                    <div style="background:rgba(59,130,246,0.08); border:1px solid rgba(96,165,250,0.28); border-radius:11px; padding:14px 15px; flex:1;">
                                        <div style="font-size:0.69rem; font-weight:900; color:#60a5fa; text-transform:uppercase; letter-spacing:0.08em; margin-bottom:5px;">🛡️ Antídoto (Como Evitar)</div>
                                        <div style="font-size:0.87rem; color:#cbd5e1; line-height:1.58;">${esc(pf.howToAvoid)}</div>
                                        ${pf.example ? `<div style="background:#020617; border:1px solid #1e293b; border-radius:9px; padding:10px 12px; margin-top:11px;"><div style="font-size:0.65rem; font-weight:800; color:#64748b; text-transform:uppercase; letter-spacing:0.07em; margin-bottom:5px;">📋 Exemplo Prático</div><code style="color:#a5b4fc; font-size:0.79rem; font-family:ui-monospace,SFMono-Regular,Menlo,monospace; white-space:pre-wrap; display:block; line-height:1.55;">${esc(pf.example)}</code></div>` : ''}
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    `;
                } else if (lensId === 'expert') {
                    stage.innerHTML = `
                        <h3 class="ets-lens-title">${svgIcon('star', 24, '#facc15')}<span>Nuances de Especialista (O 1%)</span></h3>
                        <div class="ets-didactic-bar" style="border-color:rgba(250,204,21,0.28); background:linear-gradient(90deg, rgba(250,204,21,0.1), rgba(15,23,42,0.65));">
                            <span>🧭 <strong style="color:#fde047;">Como usar:</strong> estude os <strong>cenários-limite (edge cases)</strong> onde times intermediários travam e compare com a resposta de um Agile Coach sênior.</span>
                            <span style="font-size:0.74rem; color:#fde047; font-weight:700;">⭐ Nível Maestria · ${m.expertNuances.length} Edge Cases</span>
                        </div>
                        ${m.expertNuances.map((nu, ni) => `
                            <div class="ets-dark-card" style="margin-bottom:18px; background:linear-gradient(135deg, rgba(30,41,59,0.88), rgba(15,23,42,0.94)); border-color:rgba(250,204,21,0.28);">
                                <div style="position:absolute; top:-40px; right:-40px; width:160px; height:160px; background:radial-gradient(circle, rgba(250,204,21,0.14) 0%, rgba(250,204,21,0) 70%); pointer-events:none;"></div>
                                <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:14px;">
                                    <span class="ets-lvl-pill" style="background:rgba(250,204,21,0.14); color:#fde047; border:1px solid rgba(250,204,21,0.32);">⭐ EDGE CASE #0${ni + 1}</span>
                                    <h4 style="color:#facc15; font-size:1.12rem; margin:0;">${esc(nu.nuance)}</h4>
                                </div>
                                <div class="ets-expert-split">
                                    <div style="background:rgba(15,23,42,0.65); border:1px solid #1e293b; border-radius:12px; padding:15px 16px;">
                                        <div style="font-size:0.7rem; font-weight:800; color:#fb923c; text-transform:uppercase; letter-spacing:0.08em; margin-bottom:6px;">⚠️ Cenário Limite (Onde a maioria trava)</div>
                                        <p style="font-size:0.9rem; color:#cbd5e1; margin:0;">${esc(nu.scenario)}</p>
                                    </div>
                                    <div style="background:rgba(16,185,129,0.08); border:1px solid rgba(52,211,153,0.3); border-left:3px solid #34d399; border-radius:12px; padding:15px 17px;">
                                        <div style="font-size:0.7rem; font-weight:900; color:#34d399; text-transform:uppercase; letter-spacing:0.08em; margin-bottom:6px; display:flex; align-items:center; gap:5px;">${svgIcon('star', 13, '#34d399')} 🏆 Abordagem Sênior (O 1%)</div>
                                        <div style="color:#f1f5f9; font-size:0.91rem; line-height:1.65;">${esc(nu.expertApproach)}</div>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    `;
                } else if (lensId === 'recall') {
                    const totalQ = m.activeRecall.length;
                    stage.innerHTML = `
                        <h3 class="ets-lens-title">${svgIcon('help', 24, '#818cf8')}<span>Active Recall (Auto-Teste de Fixação)</span></h3>
                        <div class="ets-didactic-bar">
                            <span>🧭 <strong style="color:#e0e7ff;">Como usar:</strong> tente formular sua resposta mentalmente primeiro → se travar, clique em <strong>Ver Dica</strong> → só depois abra a <strong>Resposta Completa</strong>.</span>
                        </div>
                        <div class="ets-recall-hud">
                            <div style="display:flex; align-items:center; gap:12px; flex:1; min-width:220px;">
                                <span id="ets-recall-count" style="font-size:0.82rem; font-weight:800; color:#e0e7ff; white-space:nowrap;">0 de ${totalQ} testadas</span>
                                <div style="flex:1; height:8px; background:#1e293b; border-radius:999px; overflow:hidden;">
                                    <div id="ets-recall-bar" style="width:0%; height:100%; background:linear-gradient(90deg, #6366f1, #34d399); transition:width 0.25s ease;"></div>
                                </div>
                            </div>
                            <div style="display:flex; gap:8px;">
                                <button type="button" class="ets-recall-btn" id="ets-recall-show-all">👁️ Revelar todas</button>
                                <button type="button" class="ets-recall-btn" id="ets-recall-hide-all">🙈 Ocultar todas</button>
                            </div>
                        </div>
                        ${m.activeRecall.map((rc, ri) => `
                            <div class="ets-recall-item" data-qidx="${ri}">
                                <div class="ets-recall-head">
                                    <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:12px;">
                                        <div style="font-size:0.98rem; font-weight:700; color:#ffffff; line-height:1.5;">
                                            <span class="ets-lvl-pill" style="background:rgba(99,102,241,0.18); color:#a5b4fc; border:1px solid rgba(129,140,248,0.3); margin-right:8px;">Q${ri + 1}</span>${esc(rc.question)}
                                        </div>
                                        <span class="ets-recall-status" style="font-size:0.72rem; font-weight:800; color:#64748b; white-space:nowrap;">Pendente</span>
                                    </div>
                                    <div class="ets-recall-actions">
                                        <button type="button" class="ets-recall-btn" data-act="hint">💡 Ver Dica Primeiro</button>
                                        <button type="button" class="ets-recall-btn primary" data-act="answer">✅ Revelar Resposta</button>
                                    </div>
                                </div>
                                <div class="ets-recall-hint-box">
                                    <div style="background:rgba(250,204,21,0.08); border:1px solid rgba(250,204,21,0.26); border-radius:10px; padding:11px 14px;">
                                        <div style="font-size:0.68rem; font-weight:900; color:#facc15; text-transform:uppercase; letter-spacing:0.08em; margin-bottom:3px;">💡 Dica de Memória</div>
                                        <div style="font-size:0.87rem; color:#fef08a; font-style:italic;">${esc(rc.hint)}</div>
                                    </div>
                                </div>
                                <div class="ets-recall-a">
                                    <div style="background:rgba(99,102,241,0.12); border:1px solid rgba(129,140,248,0.3); border-left:3px solid #818cf8; border-radius:10px; padding:14px 16px;">
                                        <div style="font-size:0.68rem; font-weight:900; color:#a5b4fc; text-transform:uppercase; letter-spacing:0.08em; margin-bottom:5px;">✅ Resposta Completa</div>
                                        <div style="color:#f1f5f9; font-size:0.91rem; line-height:1.65;">${esc(rc.answer).replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')}</div>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    `;
                    const updateRecallHud = () => {
                        const reviewed = stage.querySelectorAll('.ets-recall-item.reviewed').length;
                        const pct = totalQ ? Math.round((reviewed / totalQ) * 100) : 0;
                        const cntEl = stage.querySelector('#ets-recall-count');
                        const barEl = stage.querySelector('#ets-recall-bar');
                        if (cntEl) cntEl.textContent = `${reviewed} de ${totalQ} testadas (${pct}%)`;
                        if (barEl) barEl.style.width = `${pct}%`;
                    };
                    stage.querySelectorAll('.ets-recall-item').forEach(item => {
                        const hintBtn = item.querySelector('[data-act="hint"]');
                        const ansBtn = item.querySelector('[data-act="answer"]');
                        const stEl = item.querySelector('.ets-recall-status');
                        hintBtn.addEventListener('click', () => {
                            const on = item.classList.toggle('show-hint');
                            hintBtn.textContent = on ? '🙈 Ocultar Dica' : '💡 Ver Dica Primeiro';
                        });
                        ansBtn.addEventListener('click', () => {
                            const on = item.classList.toggle('open');
                            if (on) {
                                item.classList.add('reviewed');
                                if (stEl) { stEl.textContent = '✓ Testada'; stEl.style.color = '#34d399'; }
                            }
                            ansBtn.textContent = on ? '▴ Ocultar Resposta' : '✅ Revelar Resposta';
                            updateRecallHud();
                        });
                    });
                    stage.querySelector('#ets-recall-show-all').addEventListener('click', () => {
                        stage.querySelectorAll('.ets-recall-item').forEach(item => {
                            item.classList.add('show-hint', 'open', 'reviewed');
                            item.querySelector('[data-act="hint"]').textContent = '🙈 Ocultar Dica';
                            item.querySelector('[data-act="answer"]').textContent = '▴ Ocultar Resposta';
                            const stEl = item.querySelector('.ets-recall-status');
                            if (stEl) { stEl.textContent = '✓ Testada'; stEl.style.color = '#34d399'; }
                        });
                        updateRecallHud();
                    });
                    stage.querySelector('#ets-recall-hide-all').addEventListener('click', () => {
                        stage.querySelectorAll('.ets-recall-item').forEach(item => {
                            item.classList.remove('show-hint', 'open');
                            item.querySelector('[data-act="hint"]').textContent = '💡 Ver Dica Primeiro';
                            item.querySelector('[data-act="answer"]').textContent = '✅ Revelar Resposta';
                        });
                    });
                }
                if (window.decorateAgileTerms) window.decorateAgileTerms(stage);
            };

            immLayer.querySelectorAll('.ets-lens-btn').forEach(b => {
                b.addEventListener('click', () => selectLens(b.getAttribute('data-lens'), false));
            });
            selectLens('feynman', false);
            if (window.scrollPortalToTop) window.scrollPortalToTop(true);
        }

        renderPath();
    };
})();
