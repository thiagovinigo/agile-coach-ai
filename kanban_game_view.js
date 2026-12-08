// kanban_game_view.js — Integração nativa do thiagovinigo/kanbangame no Portal Agile Coach AI
(function () {
    const GAME_URL = 'kanban-game/index.html';
    const GUIDE_URL = 'kanban-game/material_treinamento.html';
    const REPO_URL = 'https://github.com/thiagovinigo/kanbangame';

    function injectStyles() {
        if (document.getElementById('kg-embed-styles')) return;
        const style = document.createElement('style');
        style.id = 'kg-embed-styles';
        style.textContent = `
            .kg-shell {
                display: flex;
                flex-direction: column;
                background: #0f172a;
                border-radius: 14px;
                overflow: hidden;
                border: 1px solid rgba(14, 165, 233, 0.28);
                box-shadow: 0 12px 32px rgba(15, 23, 42, 0.18);
                font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
            }
            .kg-shell.kg-standalone {
                border-radius: 0;
                border: none;
                border-top: 1px solid rgba(14, 165, 233, 0.2);
                height: calc(100vh - 70px);
                box-shadow: none;
            }
            .kg-toolbar {
                display: flex;
                align-items: center;
                justify-content: space-between;
                flex-wrap: wrap;
                gap: 10px;
                padding: 10px 16px;
                background: linear-gradient(90deg, #0f172a 0%, #1e293b 55%, #0c4a6e 100%);
                color: #f8fafc;
                border-bottom: 1px solid rgba(56, 189, 248, 0.25);
            }
            .kg-title-group {
                display: flex;
                align-items: center;
                gap: 10px;
                flex-wrap: wrap;
            }
            .kg-badge {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                background: rgba(14, 165, 233, 0.2);
                border: 1px solid rgba(56, 189, 248, 0.45);
                color: #7dd3fc;
                padding: 4px 10px;
                border-radius: 999px;
                font-size: 12px;
                font-weight: 700;
                letter-spacing: 0.2px;
            }
            .kg-sub {
                font-size: 12.5px;
                color: #cbd5e1;
            }
            .kg-actions {
                display: flex;
                align-items: center;
                gap: 8px;
                flex-wrap: wrap;
            }
            .kg-btn {
                display: inline-flex;
                align-items: center;
                gap: 6px;
                padding: 6px 11px;
                border-radius: 8px;
                border: 1px solid rgba(148, 163, 184, 0.3);
                background: rgba(30, 41, 59, 0.85);
                color: #f1f5f9;
                font-size: 12.5px;
                font-weight: 600;
                text-decoration: none;
                cursor: pointer;
                transition: all 0.16s ease;
            }
            .kg-btn:hover {
                background: rgba(14, 165, 233, 0.22);
                border-color: #38bdf8;
                color: #ffffff;
                transform: translateY(-1px);
            }
            .kg-btn-primary {
                background: linear-gradient(135deg, #0284c7, #0ea5e9);
                border-color: #38bdf8;
                color: #ffffff;
            }
            .kg-btn-primary:hover {
                background: linear-gradient(135deg, #0369a1, #0284c7);
            }
            .kg-frame-wrap {
                position: relative;
                width: 100%;
                flex: 1;
                background: #f8fafc;
            }
            .kg-shell:not(.kg-standalone) .kg-frame-wrap {
                height: 82vh;
                min-height: 720px;
            }
            .kg-frame {
                width: 100%;
                height: 100%;
                border: none;
                display: block;
                background: #f8fafc;
            }
            .kg-loading {
                position: absolute;
                inset: 0;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                gap: 10px;
                background: #0f172a;
                color: #cbd5e1;
                font-size: 14px;
                pointer-events: none;
                transition: opacity 0.25s ease;
            }
            .kg-loading.hidden {
                opacity: 0;
            }
        `;
        document.head.appendChild(style);
    }

    window.renderKanbanGameEmbed = function (targetEl, options) {
        if (!targetEl) return;
        injectStyles();

        const opts = options || {};
        const standalone = Boolean(opts.standalone);
        const deferUntilActive = Boolean(opts.deferUntilActive);

        targetEl.innerHTML = '';

        const shell = document.createElement('div');
        shell.className = 'kg-shell' + (standalone ? ' kg-standalone' : '');

        shell.innerHTML = `
            <div class="kg-toolbar">
                <div class="kg-title-group">
                    <span class="kg-badge">🎮 Kanban Game · Scrumban</span>
                    <span class="kg-sub">Drag &amp; Drop · WIP Limits · CFD · Modo IA · Retrospectiva</span>
                </div>
                <div class="kg-actions">
                    <a class="kg-btn" href="${GUIDE_URL}" target="_blank" rel="noopener noreferrer" title="Abrir Guia Completo Oficial de Kanban">
                        📖 Guia Oficial
                    </a>
                    <button type="button" class="kg-btn" data-kg-action="reload" title="Recarregar simulador">
                        🔄 Reiniciar
                    </button>
                    <button type="button" class="kg-btn" data-kg-action="fullscreen" title="Alternar tela cheia">
                        ⛶ Tela Cheia
                    </button>
                    <a class="kg-btn kg-btn-primary" href="${GAME_URL}" target="_blank" rel="noopener noreferrer" title="Abrir Kanban Game em nova aba">
                        ↗️ Nova Aba
                    </a>
                    <a class="kg-btn" href="${REPO_URL}" target="_blank" rel="noopener noreferrer" title="Repositório original thiagovinigo/kanbangame">
                        🐙 GitHub
                    </a>
                </div>
            </div>
            <div class="kg-frame-wrap">
                <div class="kg-loading">
                    <div style="font-size: 28px;">🎮</div>
                    <div>Carregando Kanban Game (Scrumban)...</div>
                </div>
                <iframe class="kg-frame" title="Kanban Game — Simulador Scrumban" allow="fullscreen"></iframe>
            </div>
        `;

        targetEl.appendChild(shell);

        const iframe = shell.querySelector('.kg-frame');
        const loader = shell.querySelector('.kg-loading');
        let loaded = false;

        function loadGame(forceReload) {
            if (loaded && !forceReload) return;
            loaded = true;
            if (loader) loader.classList.remove('hidden');
            iframe.src = forceReload ? `${GAME_URL}?r=${Date.now()}` : GAME_URL;
        }

        iframe.addEventListener('load', () => {
            if (iframe.getAttribute('src') && loader) {
                loader.classList.add('hidden');
            }
        });

        const reloadBtn = shell.querySelector('[data-kg-action="reload"]');
        if (reloadBtn) {
            reloadBtn.addEventListener('click', () => loadGame(true));
        }

        const fsBtn = shell.querySelector('[data-kg-action="fullscreen"]');
        if (fsBtn) {
            fsBtn.addEventListener('click', () => {
                if (document.fullscreenElement) {
                    document.exitFullscreen().catch(() => {});
                } else if (shell.requestFullscreen) {
                    shell.requestFullscreen().catch(() => window.open(GAME_URL, '_blank', 'noopener'));
                } else {
                    window.open(GAME_URL, '_blank', 'noopener');
                }
            });
        }

        if (deferUntilActive) {
            if (targetEl.classList.contains('active')) {
                loadGame(false);
            } else {
                const observer = new MutationObserver(() => {
                    if (targetEl.classList.contains('active')) {
                        loadGame(false);
                        observer.disconnect();
                    }
                });
                observer.observe(targetEl, { attributes: true, attributeFilter: ['class'] });
            }
        } else {
            loadGame(false);
        }
    };

    function initStandaloneView() {
        const viewEl = document.getElementById('kanban-game-view');
        if (!viewEl) return;
        window.renderKanbanGameEmbed(viewEl, { standalone: true, deferUntilActive: true });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initStandaloneView);
    } else {
        initStandaloneView();
    }
})();
