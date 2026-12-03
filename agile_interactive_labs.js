// Mini-Laboratórios Interativos de Agilidade (Aprender Fazendo & Executando Passo a Passo)
(function () {
    window.AGILE_LABS_CATALOG = [
        {
            id: 'little-law',
            icon: '📐',
            title: 'Simulador Lei de Little & Limite de WIP (Kanban)',
            shortTitle: 'Lei de Little & WIP',
            category: 'Kanban & Fluxo',
            desc: 'Arraste os sliders de WIP e Throughput e veja na hora quanto seu Lead Time despenca ao limitar trabalho em andamento.'
        },
        {
            id: 'cost-of-delay',
            icon: '🚦',
            title: 'Lab Classes de Serviço & Custo do Atraso (Expedite)',
            shortTitle: 'Classes de Serviço',
            category: 'Kanban & Políticas',
            desc: 'Simule a chegada de urgências (Expedite vs. Data Fixa vs. Standard vs. Intangível) e veja o impacto no fluxo e como negociar.'
        },
        {
            id: 'scrum-health',
            icon: '🩺',
            title: 'Simulador de Saúde da Sprint (Saudável vs. Zombie Scrum)',
            shortTitle: 'Saúde da Sprint',
            category: 'Scrum na Prática',
            desc: 'Ajuste os 4 sinais reais do seu time e receba na hora o diagnóstico empírico + plano de resgate passo a passo.'
        },
        {
            id: 'cynefin-stacey',
            icon: '🧭',
            title: 'Bússola Scrum vs. Kanban vs. Scrumban (Cynefin / Stacey)',
            shortTitle: 'Scrum vs. Kanban',
            category: 'Estratégia & Fluxo',
            desc: 'Selecione a previsibilidade da demanda e a incerteza do produto para descobrir o framework ideal e os 3 primeiros passos.'
        },
        {
            id: 'story-checker',
            icon: '📝',
            title: 'Validador Vivo de User Story (3C’s + INVEST + BDD)',
            shortTitle: 'Validador de Story',
            category: 'Backlog & Qualidade',
            desc: 'Monte uma história, cheque os 6 critérios INVEST e gere o card pronto em Gherkin (Dado/Quando/Então) para copiar.'
        },
        {
            id: 'wsjf',
            icon: '⚖️',
            title: 'Calculadora WSJF Interativa (Priorização por Custo do Atraso)',
            shortTitle: 'Calculadora WSJF',
            category: 'Produto & Escala',
            desc: 'Ajuste Valor, Urgência, Risco e Tamanho de 4 iniciativas reais e veja o backlog se reordenar ao vivo pelo maior WSJF.'
        },
        {
            id: 'dynamic-picker',
            icon: '🎭',
            title: 'Seletor de Dinâmica & Facilitação por Dor do Time',
            shortTitle: 'Seletor de Dinâmica',
            category: 'Facilitação & Times',
            desc: 'Escolha o sintoma real do seu time (retro travada, falta de acordos, conflito, backlog confuso) e receba o roteiro passo a passo.'
        }
    ];

    function injectLabStyles() {
        if (document.getElementById('agile-labs-styles')) return;
        const st = document.createElement('style');
        st.id = 'agile-labs-styles';
        st.textContent = `
            .ag-lab-overlay {
                position: fixed; inset: 0; z-index: 100020;
                background: rgba(2, 6, 23, 0.78); backdrop-filter: blur(5px);
                display: flex; align-items: center; justify-content: center;
                padding: 18px; box-sizing: border-box;
                font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
            }
            .ag-lab-modal {
                width: 100%; max-width: 880px; max-height: 90vh;
                background: #ffffff; border-radius: 16px; overflow: hidden;
                display: flex; flex-direction: column;
                box-shadow: 0 24px 60px rgba(2, 6, 23, 0.45);
                border: 1px solid #cbd5e1;
            }
            .ag-lab-header {
                background: linear-gradient(135deg, #0b1e49 0%, #0f172a 60%, #1e3a8a 100%);
                color: #f8fafc; padding: 16px 20px;
                display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
            }
            .ag-lab-tabs {
                display: flex; gap: 8px; flex-wrap: wrap;
                background: #f1f5f9; padding: 10px 20px; border-bottom: 1px solid #e2e8f0;
            }
            .ag-lab-tab {
                border: 1px solid #cbd5e1; background: #fff; color: #334155;
                padding: 7px 13px; border-radius: 999px; font-size: 0.82rem; font-weight: 700;
                cursor: pointer; transition: all 0.15s ease;
            }
            .ag-lab-tab.active {
                background: #2563eb; border-color: #2563eb; color: #fff;
            }
            .ag-lab-body {
                padding: 20px 24px 26px; overflow-y: auto; flex: 1; background: #f8fafc;
            }
            .ag-lab-card {
                background: #fff; border: 1px solid #cbd5e1; border-radius: 12px;
                padding: 16px 18px; margin-bottom: 14px;
            }
            .ag-lab-grid {
                display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px;
            }
            .ag-lab-label {
                display: block; font-size: 0.84rem; font-weight: 700; color: #0f172a; margin-bottom: 6px;
            }
            .ag-lab-select, .ag-lab-input, .ag-lab-textarea {
                width: 100%; box-sizing: border-box; border: 1.5px solid #cbd5e1; border-radius: 8px;
                padding: 9px 11px; font-size: 0.88rem; color: #0f172a; background: #fff;
                font-family: inherit;
            }
            .ag-lab-select:focus, .ag-lab-input:focus, .ag-lab-textarea:focus {
                outline: none; border-color: #2563eb;
            }
            .ag-score-meter {
                height: 14px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin: 10px 0;
            }
            .ag-score-fill {
                height: 100%; border-radius: 999px; transition: width 0.25s ease, background 0.25s ease;
            }
            .ag-step-pill {
                display: flex; align-items: flex-start; gap: 10px;
                background: #f8fafc; border: 1px solid #e2e8f0; border-left: 4px solid #2563eb;
                padding: 10px 12px; border-radius: 8px; font-size: 0.88rem; color: #1e293b; margin-bottom: 8px;
            }
            .ag-invest-chip {
                display: flex; align-items: flex-start; gap: 8px; padding: 9px 11px;
                background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 9px;
                cursor: pointer; font-size: 0.84rem; color: #1e293b; transition: all 0.15s ease;
            }
            .ag-invest-chip.checked {
                background: #ecfdf5; border-color: #10b981;
            }
        `;
        document.head.appendChild(st);
    }

    function renderScrumHealthLab(root) {
        root.innerHTML = `
            <div class="ag-lab-card">
                <div style="font-size:1rem; font-weight:800; color:#0f172a; margin-bottom:4px;">🩺 Simulador de Saúde da Sprint</div>
                <p style="margin:0 0 14px; font-size:0.88rem; color:#475569;">Configure como sua Sprint funciona hoje para calcular o risco de <strong>Zombie Scrum</strong> e gerar um plano de ação passo a passo.</p>
                <div class="ag-lab-grid">
                    <div>
                        <label class="ag-lab-label" for="lab-sh-goal">1. Clareza do Sprint Goal</label>
                        <select id="lab-sh-goal" class="ag-lab-select">
                            <option value="25">Claro em 1 frase e guia decisões do time</option>
                            <option value="12">Existe no Jira, mas quase ninguém lembra</option>
                            <option value="0">Não temos (ou é "entregar o que der")</option>
                        </select>
                    </div>
                    <div>
                        <label class="ag-lab-label" for="lab-sh-wip">2. Itens em Progresso (WIP) por pessoa: <span id="lab-sh-wip-val" style="color:#2563eb;">2</span></label>
                        <input id="lab-sh-wip" type="range" min="1" max="5" step="1" value="2" style="width:100%; accent-color:#2563eb;" />
                        <div style="display:flex; justify-content:space-between; font-size:0.74rem; color:#64748b;">
                            <span>1 (Enxuto/Foco)</span><span>3 (Multitarefa)</span><span>5 (Caos)</span>
                        </div>
                    </div>
                    <div>
                        <label class="ag-lab-label" for="lab-sh-dod">3. Rigor da Definition of Done (DoD)</label>
                        <select id="lab-sh-dod" class="ag-lab-select">
                            <option value="25">100% seguida antes de qualquer Review</option>
                            <option value="12">Seguida às vezes (abrimos exceções na sexta)</option>
                            <option value="0">Não existe DoD formal (tudo fica "90% pronto")</option>
                        </select>
                    </div>
                    <div>
                        <label class="ag-lab-label" for="lab-sh-daily">4. Estilo da Daily Scrum (15 min)</label>
                        <select id="lab-sh-daily" class="ag-lab-select">
                            <option value="25">Walk the Board (direita→esquerda) pelos Developers</option>
                            <option value="12">3 perguntas rápidas, mas pouco colaborativa</option>
                            <option value="0">Relatório de status de 35 min para o gestor/SM</option>
                        </select>
                    </div>
                </div>
            </div>
            <div id="lab-sh-result" class="ag-lab-card"></div>
        `;

        const update = () => {
            const goal = Number(root.querySelector('#lab-sh-goal').value);
            const wip = Number(root.querySelector('#lab-sh-wip').value);
            const dod = Number(root.querySelector('#lab-sh-dod').value);
            const daily = Number(root.querySelector('#lab-sh-daily').value);
            root.querySelector('#lab-sh-wip-val').textContent = String(wip);

            const wipScore = wip === 1 ? 25 : (wip === 2 ? 18 : (wip === 3 ? 10 : (wip === 4 ? 4 : 0)));
            const score = goal + wipScore + dod + daily;

            let badge = '🚀 Scrum de Alta Performance';
            let color = '#10b981';
            let diag = 'Seu time opera com empirismo real: foco claro, fluxo enxuto e entregas confiáveis.';
            if (score < 45) {
                badge = '🧟 Alerta Vermelho: Zombie Scrum';
                color = '#ef4444';
                diag = 'Os ritos estão acontecendo no papel, mas o excesso de WIP e a falta de metas/DoD estão criando uma mini-cascata interna.';
            } else if (score < 78) {
                badge = '⚠️ Zona de Risco: Scrum Mecânico';
                color = '#f59e0b';
                diag = 'Boa base, mas gargalos de foco ou qualidade estão drenando a previsibilidade no fim da Sprint.';
            }

            const plan = [];
            if (goal < 25) plan.push('<strong>Passo 1 (Sprint Goal):</strong> Na próxima Planning, gaste os primeiros 20 minutos escrevendo o Sprint Goal em 1 frase de resultado e fixe-o no topo do quadro.');
            if (wip >= 2) plan.push(`<strong>Passo ${plan.length + 1} (Cortar WIP):</strong> Baixe o WIP de ${wip} para <strong>1 item por pessoa</strong> (regra: "pare de começar e comece a terminar").`);
            if (dod < 25) plan.push(`<strong>Passo ${plan.length + 1} (Blindar DoD):</strong> Defina 5 critérios objetivos de Pronto com o time e proíba mostrar itens "90% prontos" na Review.`);
            if (daily < 25) plan.push(`<strong>Passo ${plan.length + 1} (Daily Walk the Board):</strong> Amanhã conduza a Daily em 15 min olhando os cards da direita para a esquerda perguntando "o que falta para fechar hoje?".`);
            if (!plan.length) plan.push('<strong>Próximo Nível:</strong> Seu básico está excelente! Evolua medindo Lead Time (percentil 85%) e trazendo usuários reais para testar o Incremento na Review.');

            root.querySelector('#lab-sh-result').innerHTML = `
                <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">
                    <div style="font-size:1.05rem; font-weight:800; color:${color};">${badge}</div>
                    <div style="font-size:1.3rem; font-weight:900; color:#0f172a;">${score} / 100</div>
                </div>
                <div class="ag-score-meter"><div class="ag-score-fill" style="width:${score}%; background:${color};"></div></div>
                <p style="margin:6px 0 14px; font-size:0.9rem; color:#334155;">${diag}</p>
                <div style="font-size:0.84rem; font-weight:800; color:#0f172a; margin-bottom:8px; text-transform:uppercase; letter-spacing:0.4px;">🛠️ Seu Plano de Ação Passo a Passo</div>
                ${plan.map(p => `<div class="ag-step-pill" style="border-left-color:${color};"><span>✅</span><div>${p}</div></div>`).join('')}
            `;
        };

        root.querySelectorAll('select, input').forEach(el => el.addEventListener('input', update));
        update();
    }

    function renderCynefinStaceyLab(root) {
        root.innerHTML = `
            <div class="ag-lab-card">
                <div style="font-size:1rem; font-weight:800; color:#0f172a; margin-bottom:4px;">🧭 Bússola Scrum vs. Kanban vs. Scrumban</div>
                <p style="margin:0 0 14px; font-size:0.88rem; color:#475569;">Responda às 2 variáveis abaixo sobre a realidade do seu time e descubra qual abordagem encaixa melhor (e como começar passo a passo).</p>
                <div class="ag-lab-grid">
                    <div>
                        <label class="ag-lab-label" for="lab-cs-demand">1. Como chegam as demandas na semana?</label>
                        <select id="lab-cs-demand" class="ag-lab-select">
                            <option value="planned">Planejáveis em ciclos de 1–4 semanas (Produto evolutivo)</option>
                            <option value="mixed">Produto planejado + vários incidentes/urgências toda semana</option>
                            <option value="volatile">Fila contínua altamente volátil (Suporte, Ops, Sustentação)</option>
                            <option value="fixed">Escopo 100% conhecido, repetitivo e sem surpresas (Receita pronta)</option>
                        </select>
                    </div>
                    <div>
                        <label class="ag-lab-label" for="lab-cs-uncert">2. Grau de incerteza (Requisitos &amp; Tecnologia)</label>
                        <select id="lab-cs-uncert" class="ag-lab-select">
                            <option value="complex">Alto — descobrimos a melhor solução testando com usuários (Complexo)</option>
                            <option value="complicated">Moderado — especialistas conseguem analisar e desenhar (Complicado)</option>
                            <option value="clear">Baixo — processo padronizado, causa e efeito óbvios (Claro)</option>
                            <option value="chaotic">Crise ativa — incidente crítico rodando agora (Caótico)</option>
                        </select>
                    </div>
                </div>
            </div>
            <div id="lab-cs-result" class="ag-lab-card"></div>
        `;

        const update = () => {
            const demand = root.querySelector('#lab-cs-demand').value;
            const uncert = root.querySelector('#lab-cs-uncert').value;

            let pick = '🔵 Scrum (Framework Empírico)';
            let domain = 'Domínio Complexo (Cynefin / Stacey)';
            let color = '#2563eb';
            let why = 'A incerteza é alta e a demanda permite proteger um Sprint Goal de 1–2 semanas para aprender com Incrementos reais.';
            let steps = [
                'Defina um Product Goal claro e Sprints curtas de 2 semanas.',
                'Proteja o Sprint Goal contra interrupções e faça Reviews com usuários reais.',
                'Use a Retrospectiva para adaptar o processo a cada ciclo.'
            ];

            if (uncert === 'chaotic') {
                pick = '🚨 Resposta de Crise (War Room + Expedite)';
                domain = 'Domínio Caótico (Cynefin)';
                color = '#ef4444';
                why = 'Em incêndio ativo, não faça Planning nem análise longa: aja primeiro para estancar o sangramento e estabilizar o sistema.';
                steps = [
                    'Nomeie 1 comandante de incidente e congele demandas normais temporariamente.',
                    'Estabilize o serviço e restaure a operação mínima.',
                    'Após estabilizar, faça um Post-Mortem sem culpa e transforme causas-raiz em itens do backlog.'
                ];
            } else if (demand === 'volatile') {
                pick = '🩵 Método Kanban (Fluxo Contínuo Puxado)';
                domain = uncert === 'complex' ? 'Complexo com Fila Volátil' : 'Complicado / Serviço Contínuo';
                color = '#0ea5e9';
                why = 'Sprints seriam quebradas toda semana por urgências. Kanban permite repriorizar no Ponto de Compromisso protegendo quem está executando via Limite de WIP.';
                steps = [
                    'Mapeie o fluxo real do time hoje (STATIK) incluindo filas de espera.',
                    'Aplique Limite de WIP por coluna e crie Classes de Serviço (máx. 1 Expedite).',
                    'Acompanhe Lead Time e Throughput semanalmente na Service Delivery Review.'
                ];
            } else if (demand === 'mixed') {
                pick = '🔀 Scrumban (Híbrido: WIP + Cadências Ágeis)';
                domain = 'Complexo/Complicado com Demanda Mista';
                color = '#7c3aed';
                why = 'Une a disciplina de Limite de WIP e reabastecimento contínuo do Kanban com as cerimônias de Review e Retrospectiva do Scrum.';
                steps = [
                    'Reserve uma fatia explícita de capacidade para incidentes (ex.: 25%) e outra para produto (75%).',
                    'Aplique Limite de WIP rigoroso nas colunas do quadro.',
                    'Mantenha Review quinzenal com stakeholders e Retrospectiva focada em reduzir interrupções.'
                ];
            } else if (demand === 'fixed' && uncert === 'clear') {
                pick = '📋 Checklist Padronizado / Fluxo Preditivo Enxuto';
                domain = 'Domínio Claro (Cynefin)';
                color = '#10b981';
                why = 'Quando a receita já é 100% conhecida e repetitiva, padronização e automação entregam melhor que cerimônias de descoberta.';
                steps = [
                    'Documente o checklist operacional padrão (SOP) passo a passo.',
                    'Automatize etapas repetitivas para eliminar erro humano.',
                    'Monitore tempos de execução e exceções em um quadro visual simples.'
                ];
            }

            root.querySelector('#lab-cs-result').innerHTML = `
                <div style="display:inline-block; background:${color}18; color:${color}; border:1px solid ${color}55; padding:4px 11px; border-radius:999px; font-size:0.78rem; font-weight:800; margin-bottom:8px;">${domain}</div>
                <div style="font-size:1.2rem; font-weight:900; color:#0f172a; margin-bottom:6px;">Recomendação: ${pick}</div>
                <p style="margin:0 0 14px; font-size:0.9rem; color:#334155;"><strong>Por quê:</strong> ${why}</p>
                <div style="font-size:0.84rem; font-weight:800; color:#0f172a; margin-bottom:8px; text-transform:uppercase;">🛠️ 3 Primeiros Passos Para Executar</div>
                ${steps.map((s, i) => `<div class="ag-step-pill" style="border-left-color:${color};"><strong>${i + 1}.</strong><div>${s}</div></div>`).join('')}
            `;
        };

        root.querySelectorAll('select').forEach(el => el.addEventListener('change', update));
        update();
    }

    function renderStoryCheckerLab(root) {
        const investList = [
            { k: 'I', name: 'Independente', hint: 'Pode ser entregue sem esperar outra história travada' },
            { k: 'N', name: 'Negociável', hint: 'Foca no problema/valor, deixando o "como" aberto para conversa' },
            { k: 'V', name: 'Valiosa', hint: 'Gera benefício claro e perceptível para o usuário/negócio' },
            { k: 'E', name: 'Estimável', hint: 'O time entende o suficiente para dimensionar o esforço' },
            { k: 'S', name: 'Small (Pequena)', hint: 'Cabe em 1–3 dias dentro da Sprint (se não, fatie!)' },
            { k: 'T', name: 'Testável', hint: 'Tem critérios objetivos de aceite (Dado/Quando/Então)' }
        ];

        root.innerHTML = `
            <div class="ag-lab-card">
                <div style="font-size:1rem; font-weight:800; color:#0f172a; margin-bottom:4px;">📝 Validador Vivo de User Story (3C’s + INVEST + BDD)</div>
                <p style="margin:0 0 14px; font-size:0.86rem; color:#475569;">Preencha o cartão, marque os critérios INVEST e copie a User Story pronta para o Jira ou Azure DevOps.</p>
                <div class="ag-lab-grid">
                    <div>
                        <label class="ag-lab-label">Como [Persona]</label>
                        <input id="lab-st-who" class="ag-lab-input" value="cliente cadastrado no app" />
                    </div>
                    <div>
                        <label class="ag-lab-label">Quero [Ação / Capacidade]</label>
                        <input id="lab-st-what" class="ag-lab-input" value="baixar a 2ª via do boleto em 1 clique" />
                    </div>
                </div>
                <div style="margin-top:10px;">
                    <label class="ag-lab-label">Para [Benefício / Valor Real]</label>
                    <input id="lab-st-why" class="ag-lab-input" value="pagar em dia sem precisar abrir chamado no suporte" />
                </div>
                <div style="margin-top:10px;">
                    <label class="ag-lab-label">Critério de Aceite BDD (Dado / Quando / Então)</label>
                    <textarea id="lab-st-bdd" rows="3" class="ag-lab-textarea">DADO que tenho uma fatura em aberto
QUANDO clico em "Baixar 2ª via"
ENTÃO o PDF atualizado é gerado em até 3 segundos com código de barras copiável</textarea>
                </div>
                <div style="margin-top:14px;">
                    <label class="ag-lab-label">Checklist INVEST (clique nos critérios atendidos):</label>
                    <div class="ag-lab-grid" id="lab-st-invest">
                        ${investList.map((it, idx) => `
                            <label class="ag-invest-chip ${idx < 4 ? 'checked' : ''}">
                                <input type="checkbox" ${idx < 4 ? 'checked' : ''} data-k="${it.k}" style="margin-top:3px; accent-color:#10b981;" />
                                <div><strong>${it.k} — ${it.name}</strong><div style="font-size:0.78rem; color:#475569;">${it.hint}</div></div>
                            </label>
                        `).join('')}
                    </div>
                </div>
            </div>
            <div id="lab-st-out" class="ag-lab-card"></div>
        `;

        const update = () => {
            const who = root.querySelector('#lab-st-who').value.trim() || '[persona]';
            const what = root.querySelector('#lab-st-what').value.trim() || '[ação]';
            const why = root.querySelector('#lab-st-why').value.trim() || '[valor]';
            const bdd = root.querySelector('#lab-st-bdd').value.trim();

            let checkedCount = 0;
            root.querySelectorAll('#lab-st-invest input[type="checkbox"]').forEach(cb => {
                cb.parentElement.classList.toggle('checked', cb.checked);
                if (cb.checked) checkedCount++;
            });

            const textBonus = (who.length > 3 ? 10 : 0) + (what.length > 5 ? 10 : 0) + (why.length > 5 ? 10 : 0) + (/dado/i.test(bdd) && /quando/i.test(bdd) && /ent[aã]o/i.test(bdd) ? 10 : 0);
            const score = Math.round((checkedCount / 6) * 60 + textBonus);
            const color = score >= 85 ? '#10b981' : (score >= 60 ? '#f59e0b' : '#ef4444');
            const status = score >= 85 ? '✅ Pronta para a Sprint (Ready!)' : (score >= 60 ? '⚠️ Quase pronta — revise os itens desmarcados' : '🔴 Muito vaga ou grande — refine antes da Planning');

            const formatted = `### User Story\n**Como** ${who},\n**Quero** ${what},\n**Para** ${why}.\n\n### Critérios de Aceite (BDD)\n${bdd || '(Adicionar cenário Dado / Quando / Então)'}\n\n### Checklist INVEST: ${checkedCount}/6 atendidos (${score}%)`;

            root.querySelector('#lab-st-out').innerHTML = `
                <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">
                    <div style="font-weight:800; color:${color};">${status}</div>
                    <strong style="font-size:1.15rem; color:#0f172a;">Prontidão: ${score}%</strong>
                </div>
                <div class="ag-score-meter"><div class="ag-score-fill" style="width:${score}%; background:${color};"></div></div>
                <pre style="background:#0f172a; color:#e2e8f0; padding:12px 14px; border-radius:8px; font-size:0.82rem; white-space:pre-wrap; margin:10px 0;">${formatted.replace(/</g, '&lt;')}</pre>
                <button type="button" id="lab-st-copy" style="background:#2563eb; color:#fff; border:none; padding:9px 16px; border-radius:8px; font-weight:700; font-size:0.84rem; cursor:pointer;">📋 Copiar User Story Pronta</button>
            `;
            root.querySelector('#lab-st-copy').addEventListener('click', (e) => {
                navigator.clipboard.writeText(formatted).then(() => {
                    e.target.textContent = '✅ Copiado para a área de transferência!';
                    setTimeout(() => { e.target.textContent = '📋 Copiar User Story Pronta'; }, 1800);
                });
            });
        };

        root.querySelectorAll('input, textarea').forEach(el => el.addEventListener('input', update));
        root.querySelectorAll('input[type="checkbox"]').forEach(el => el.addEventListener('change', update));
        update();
    }

    function renderLittleLawLab(root) {
        root.innerHTML = `
            <div class="ag-lab-card">
                <div style="font-size:1rem; font-weight:800; color:#0f172a; margin-bottom:4px;">📐 Simulador Lei de Little &amp; Limite de WIP</div>
                <p style="margin:0 0 14px; font-size:0.88rem; color:#475569;">Fórmula real do Kanban: <strong>Lead Time Médio = WIP ÷ Throughput</strong>. Teste na prática o que acontece quando você reduz itens abertos sem aumentar horas trabalhadas!</p>
                <div class="ag-lab-grid">
                    <div>
                        <label class="ag-lab-label" for="lab-ll-wip">1. WIP Atual (itens em andamento no quadro): <strong id="lab-ll-wip-v" style="color:#0284c7;">12</strong></label>
                        <input id="lab-ll-wip" type="range" min="1" max="30" step="1" value="12" style="width:100%; accent-color:#0284c7;" />
                        <div style="display:flex; justify-content:space-between; font-size:0.74rem; color:#64748b;"><span>1 (Ultra enxuto)</span><span>15</span><span>30 (Engarrafado)</span></div>
                    </div>
                    <div>
                        <label class="ag-lab-label" for="lab-ll-tp">2. Throughput (entregas concluídas/semana): <strong id="lab-ll-tp-v" style="color:#10b981;">3</strong></label>
                        <input id="lab-ll-tp" type="range" min="1" max="15" step="1" value="3" style="width:100%; accent-color:#10b981;" />
                        <div style="display:flex; justify-content:space-between; font-size:0.74rem; color:#64748b;"><span>1/sem</span><span>8/sem</span><span>15/sem</span></div>
                    </div>
                </div>
            </div>
            <div id="lab-ll-out" class="ag-lab-card"></div>
        `;

        const update = () => {
            const wip = Number(root.querySelector('#lab-ll-wip').value);
            const tp = Number(root.querySelector('#lab-ll-tp').value);
            root.querySelector('#lab-ll-wip-v').textContent = String(wip);
            root.querySelector('#lab-ll-tp-v').textContent = String(tp);

            const ltWeeks = wip / tp;
            const ltDays = Math.round(ltWeeks * 7);
            const cutWip = Math.max(1, Math.round(wip * 0.6));
            const newLtWeeks = cutWip / tp;
            const savedDays = Math.max(0, ltDays - Math.round(newLtWeeks * 7));

            const ratio = wip / tp;
            let state = '🚀 Fluxo Fluido & Previsível';
            let color = '#10b981';
            let fillPct = Math.min(100, Math.round(ratio * 18));
            if (ratio > 3.5) {
                state = '🚨 Fluxo Congestionado (Fila Alta!)';
                color = '#ef4444';
            } else if (ratio > 2) {
                state = '⚠️ Atenção: Excesso de Trabalho Paralelo';
                color = '#f59e0b';
            }

            const dots = Array.from({ length: Math.min(wip, 24) }, () => `<span style="display:inline-block; width:14px; height:14px; border-radius:4px; background:${color}; opacity:0.85;"></span>`).join('');

            // Gráfico SVG de Curva ao Vivo (Lead Time × WIP) estilo Ensina-Tudo v12
            const W = 460, H = 165, padL = 40, padR = 16, padT = 16, padB = 26;
            const maxWip = 30;
            const maxLt = Math.max(2, (maxWip / tp) * 1.1);
            const iW = W - padL - padR, iH = H - padT - padB;
            const pts = [];
            for (let w = 1; w <= maxWip; w += 2) {
                const x = padL + ((w - 1) / (maxWip - 1)) * iW;
                const y = padT + iH - ((w / tp) / maxLt) * iH;
                pts.push({ w, x, y });
            }
            const curX = padL + ((wip - 1) / (maxWip - 1)) * iW;
            const curY = padT + iH - (ltWeeks / maxLt) * iH;
            const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
            const areaPath = `${linePath} L ${pts[pts.length - 1].x.toFixed(1)} ${(padT + iH).toFixed(1)} L ${pts[0].x.toFixed(1)} ${(padT + iH).toFixed(1)} Z`;
            const chartSvg = `
                <svg viewBox="0 0 ${W} ${H}" style="width:100%; height:auto; display:block;">
                    <defs>
                        <linearGradient id="llAreaGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stop-color="${color}" stop-opacity="0.34" />
                            <stop offset="95%" stop-color="${color}" stop-opacity="0.02" />
                        </linearGradient>
                    </defs>
                    <line x1="${padL}" y1="${padT + iH}" x2="${W - padR}" y2="${padT + iH}" stroke="#cbd5e1" />
                    <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + iH}" stroke="#cbd5e1" />
                    <path d="${areaPath}" fill="url(#llAreaGrad)" />
                    <path d="${linePath}" fill="none" stroke="${color}" stroke-width="2.8" />
                    <line x1="${curX.toFixed(1)}" y1="${curY.toFixed(1)}" x2="${curX.toFixed(1)}" y2="${padT + iH}" stroke="#0f172a" stroke-dasharray="3 3" />
                    <circle cx="${curX.toFixed(1)}" cy="${curY.toFixed(1)}" r="6" fill="${color}" stroke="#0f172a" stroke-width="2" />
                    <text x="${Math.min(W - 95, Math.max(padL + 6, curX + 8)).toFixed(1)}" y="${Math.max(padT + 12, curY - 6).toFixed(1)}" fill="#0f172a" font-size="11" font-weight="800">Você: ${ltWeeks.toFixed(1)} sem</text>
                    <text x="${padL}" y="${H - 6}" fill="#64748b" font-size="10">WIP 1</text>
                    <text x="${(padL + iW / 2).toFixed(1)}" y="${H - 6}" text-anchor="middle" fill="#64748b" font-size="10">WIP 15</text>
                    <text x="${W - padR}" y="${H - 6}" text-anchor="end" fill="#64748b" font-size="10">WIP 30</text>
                    <text x="${padL - 5}" y="${padT + 8}" text-anchor="end" fill="#64748b" font-size="10">${maxLt.toFixed(0)}s</text>
                </svg>
            `;

            root.querySelector('#lab-ll-out').innerHTML = `
                <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px;">
                    <div style="font-size:1.05rem; font-weight:800; color:${color};">${state}</div>
                    <div style="font-size:1.25rem; font-weight:900; color:#0f172a;">Lead Time: ${ltWeeks.toFixed(1)} sem (~${ltDays} dias)</div>
                </div>
                <div class="ag-score-meter"><div class="ag-score-fill" style="width:${fillPct}%; background:${color};"></div></div>
                <div class="ag-lab-grid" style="margin:10px 0 14px;">
                    <div style="padding:10px 12px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px;">
                        <div style="font-size:0.74rem; font-weight:800; color:#64748b; margin-bottom:6px; text-transform:uppercase;">📈 Curva Ao Vivo: Lead Time × WIP (Throughput ${tp}/sem)</div>
                        ${chartSvg}
                    </div>
                    <div style="padding:10px 12px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px;">
                        <div style="font-size:0.74rem; font-weight:800; color:#64748b; margin-bottom:8px; text-transform:uppercase;">Visualização da Fila em Andamento (${wip} cards abertos)</div>
                        <div style="display:flex; gap:5px; flex-wrap:wrap; margin-bottom:10px;">${dots}</div>
                        <div style="background:#eff6ff; border:1px solid #93c5fd; border-radius:9px; padding:10px 12px; font-size:0.84rem; color:#1e3a8a;">
                            💡 <strong>Experimento Instantâneo:</strong> cortando o WIP de <strong>${wip}</strong> para <strong>${cutWip}</strong>, seu Lead Time cai para <strong>${newLtWeeks.toFixed(1)} sem</strong> — economizando <strong>${savedDays} dias</strong> por entrega!
                        </div>
                    </div>
                </div>
                <div class="ag-step-pill" style="border-left-color:${color};"><strong>1.</strong><div>Trave novas entradas no quadro hoje até o WIP cair de ${wip} para ${cutWip}.</div></div>
                <div class="ag-step-pill" style="border-left-color:${color};"><strong>2.</strong><div>Na Daily de fluxo, pergunte primeiro pelos cards mais próximos da direita ("o que falta para fechar hoje?").</div></div>
                <div class="ag-step-pill" style="border-left-color:${color};"><strong>3.</strong><div>Acompanhe o Lead Time (percentil 85%) por 3 semanas e mostre o ganho real no gráfico.</div></div>
            `;
        };

        root.querySelectorAll('input').forEach(el => el.addEventListener('input', update));
        update();
    }

    function renderCostOfDelayLab(root) {
        root.innerHTML = `
            <div class="ag-lab-card">
                <div style="font-size:1rem; font-weight:800; color:#0f172a; margin-bottom:4px;">🚦 Lab Classes de Serviço &amp; Custo do Atraso</div>
                <p style="margin:0 0 14px; font-size:0.88rem; color:#475569;">Simule uma demanda chegando no seu sistema Kanban e veja qual política explícita aplicar (sem deixar o <em>Expedite</em> destruir a previsibilidade).</p>
                <div class="ag-lab-grid">
                    <div>
                        <label class="ag-lab-label" for="lab-cod-type">1. Perfil da demanda que chegou agora:</label>
                        <select id="lab-cod-type" class="ag-lab-select">
                            <option value="expedite">🔥 Sistema crítico fora do ar / perda imediata de receita (Expedite)</option>
                            <option value="fixed">📅 Obrigação legal, Black Friday ou evento com data rígida (Data Fixa)</option>
                            <option value="standard">📦 Feature normal ou melhoria de produto (Standard)</option>
                            <option value="intangible">🔧 Débito técnico, segurança preventiva ou automação (Intangível)</option>
                        </select>
                    </div>
                    <div>
                        <label class="ag-lab-label" for="lab-cod-exp">2. Quantos itens Expedite já estão abertos no quadro? <strong id="lab-cod-exp-v" style="color:#ef4444;">1</strong></label>
                        <input id="lab-cod-exp" type="range" min="0" max="5" step="1" value="1" style="width:100%; accent-color:#ef4444;" />
                        <div style="display:flex; justify-content:space-between; font-size:0.74rem; color:#64748b;"><span>0 (Livre)</span><span>1 (Limite)</span><span>5 (Tudo urgente!)</span></div>
                    </div>
                </div>
            </div>
            <div id="lab-cod-out" class="ag-lab-card"></div>
        `;

        const update = () => {
            const type = root.querySelector('#lab-cod-type').value;
            const expCount = Number(root.querySelector('#lab-cod-exp').value);
            root.querySelector('#lab-cod-exp-v').textContent = String(expCount);

            const specs = {
                expedite: {
                    name: '🔥 Classe Expedite (Urgência Real)',
                    color: '#ef4444',
                    rule: 'Fura a fila e atravessa o quadro com foco máximo — MAS o limite saudável é no máximo 1 Expedite por vez no sistema inteiro!',
                    steps: [
                        'Confirme o impacto real: existe perda imediata mensurável hoje se esperar?',
                        'Se já houver 1 Expedite ativo, negocie qual dos dois espera — nunca abra 2 ou 3 simultâneos.',
                        'Após resolver, faça Blocker/Root-Cause Analysis para evitar que o incidente se repita.'
                    ]
                },
                fixed: {
                    name: '📅 Classe Data Fixa (Fixed Delivery Date)',
                    color: '#f59e0b',
                    rule: 'Custo do atraso dispara após a data limite. Comece no momento certo (Lead Time p85 + margem) em vez de correr de última hora.',
                    steps: [
                        'Calcule: Data Limite menos seu Lead Time p85 (ex.: 15 dias) = data exata para puxar o card.',
                        'Se atrasar e entrar na zona de risco, promova temporariamente de prioridade com transparência.',
                        'Valide se a data é real (lei/campanha) ou apenas "desejo arbitrário".'
                    ]
                },
                standard: {
                    name: '📦 Classe Standard (Padrão · FIFO)',
                    color: '#0284c7',
                    rule: 'Maior parte do fluxo (60–75% da capacidade). Entra por ordem de chegada no Commitment Point respeitando o SLE de 85%.',
                    steps: [
                        'Ordene no Replenishment por valor/WSJF e puxe somente quando abrir vaga no Limite de WIP.',
                        'Acompanhe o Aging WIP na Daily para evitar que o card fique esquecido.',
                        'Comunique a previsão usando seu SLE histórico de 85%.'
                    ]
                },
                intangible: {
                    name: '🔧 Classe Intangível (Sustentabilidade)',
                    color: '#7c3aed',
                    rule: 'Baixa urgência hoje, mas risco silencioso alto amanhã (débito técnico, testes, segurança). Precisa de cota reservada!',
                    steps: [
                        'Reserve explicitamente 15–20% da capacidade (ex.: 1 slot fixo no quadro) para itens Intangíveis.',
                        'Traduza o risco técnico em impacto de negócio (ex.: "evita 2 dias de incidente por mês").',
                        'Não deixe itens Standard comerem 100% da capacidade — ou o sistema vai travar no trimestre seguinte.'
                    ]
                }
            };

            const s = specs[type];
            const codCurves = {
                expedite: 'M 32 115 L 55 24 L 385 18',
                fixed: 'M 32 112 L 220 110 L 236 22 L 385 18',
                standard: 'M 32 114 L 385 36',
                intangible: 'M 32 115 Q 240 112 385 26'
            };
            const codSvg = `
                <svg viewBox="0 0 410 135" style="width:100%; height:auto; display:block;">
                    <line x1="32" y1="115" x2="392" y2="115" stroke="#cbd5e1" />
                    <line x1="32" y1="12" x2="32" y2="115" stroke="#cbd5e1" />
                    <path d="${codCurves[type]}" fill="none" stroke="${s.color}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
                    <text x="392" y="130" text-anchor="end" fill="#64748b" font-size="10">Tempo de Atraso →</text>
                    <text x="26" y="20" text-anchor="end" fill="#64748b" font-size="10">R$</text>
                    ${type === 'fixed' ? '<line x1="228" y1="16" x2="228" y2="115" stroke="#f59e0b" stroke-dasharray="3 3" /><text x="234" y="96" fill="#b45309" font-size="10" font-weight="800">Data Limite!</text>' : ''}
                </svg>
            `;
            const expWarning = expCount > 1
                ? `<div style="background:#fef2f2; border:1.5px solid #ef4444; color:#991b1b; border-radius:10px; padding:11px 14px; margin-bottom:12px; font-size:0.88rem;">🚨 <strong>ANTI-PADRÃO DETECTADO (${expCount} Expedites ativos!):</strong> Quando tudo é Expedite, NADA é Expedite! O Lead Time de todos os itens Standard já está sendo degradado em ~${expCount * 40}%. Congele novas emergências e encerre o que está aberto primeiro.</div>`
                : (expCount === 1 && type === 'expedite'
                    ? `<div style="background:#fffbeb; border:1.5px solid #f59e0b; color:#92400e; border-radius:10px; padding:11px 14px; margin-bottom:12px; font-size:0.88rem;">⚠️ <strong>Limite de Expedite atingido (1/1):</strong> Para este novo item furar a fila agora, o stakeholder precisa decidir explicitamente qual Expedite atual será pausado!</div>`
                    : '');

            root.querySelector('#lab-cod-out').innerHTML = `
                ${expWarning}
                <div class="ag-lab-grid" style="margin-bottom:12px; align-items:center;">
                    <div>
                        <div style="font-size:1.12rem; font-weight:900; color:${s.color}; margin-bottom:6px;">${s.name}</div>
                        <p style="margin:0; font-size:0.9rem; color:#334155;"><strong>Política Explícita:</strong> ${s.rule}</p>
                    </div>
                    <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:8px 10px;">
                        <div style="font-size:0.72rem; font-weight:800; color:#64748b; text-transform:uppercase; margin-bottom:4px;">📈 Perfil de Custo do Atraso (Cost of Delay)</div>
                        ${codSvg}
                    </div>
                </div>
                <div style="font-size:0.82rem; font-weight:800; color:#0f172a; margin-bottom:8px; text-transform:uppercase;">🛠️ Como Executar Passo a Passo</div>
                ${s.steps.map((st, i) => `<div class="ag-step-pill" style="border-left-color:${s.color};"><strong>${i + 1}.</strong><div>${st}</div></div>`).join('')}
            `;
        };

        root.querySelectorAll('select, input').forEach(el => el.addEventListener('input', update));
        update();
    }

    function renderWsjfLab(root) {
        const items = [
            { name: 'Checkout em 1 Clique (Pix)', bv: 13, tc: 8, rr: 5, size: 3 },
            { name: 'Relatório Executivo PDF', bv: 5, tc: 3, rr: 2, size: 5 },
            { name: 'Correção de Segurança LGPD', bv: 8, tc: 13, rr: 13, size: 5 },
            { name: 'App Dark Mode', bv: 3, tc: 1, rr: 1, size: 8 }
        ];
        const fib = [1, 2, 3, 5, 8, 13, 20];

        root.innerHTML = `
            <div class="ag-lab-card">
                <div style="font-size:1rem; font-weight:800; color:#0f172a; margin-bottom:4px;">⚖️ Calculadora WSJF Interativa (SAFe / Reinertsen)</div>
                <p style="margin:0 0 12px; font-size:0.86rem; color:#475569;">Fórmula: <strong>WSJF = (Valor de Negócio + Criticidade Temporal + Redução de Risco) ÷ Duração</strong>. Edite os nomes ou notas Fibonacci e veja a ordem de prioridade ao vivo!</p>
                <div style="overflow-x:auto;">
                    <table style="width:100%; border-collapse:collapse; font-size:0.84rem;" id="lab-wsjf-table">
                        <thead>
                            <tr style="background:#0f172a; color:#f8fafc;">
                                <th style="padding:8px 10px; text-align:left;">Iniciativa / Feature</th>
                                <th style="padding:8px;">Valor</th>
                                <th style="padding:8px;">Urgência</th>
                                <th style="padding:8px;">Risco</th>
                                <th style="padding:8px;">Duração</th>
                                <th style="padding:8px;">WSJF</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${items.map((it, idx) => `
                                <tr data-idx="${idx}" style="border-bottom:1px solid #e2e8f0;">
                                    <td style="padding:7px;"><input type="text" class="ag-lab-input" data-f="name" value="${it.name}" style="padding:6px 8px; font-size:0.83rem;" /></td>
                                    ${['bv', 'tc', 'rr', 'size'].map(f => `
                                        <td style="padding:6px; text-align:center;">
                                            <select class="ag-lab-select" data-f="${f}" style="padding:5px 6px; width:64px;">
                                                ${fib.map(v => `<option value="${v}" ${it[f] === v ? 'selected' : ''}>${v}</option>`).join('')}
                                            </select>
                                        </td>
                                    `).join('')}
                                    <td style="padding:8px; text-align:center; font-weight:900; color:#2563eb;" data-wsjf-cell>—</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
            <div id="lab-wsjf-rank" class="ag-lab-card"></div>
        `;

        const update = () => {
            const ranked = items.map((it, idx) => {
                const tr = root.querySelector(`tr[data-idx="${idx}"]`);
                it.name = tr.querySelector('[data-f="name"]').value.trim() || `Item ${idx + 1}`;
                it.bv = Number(tr.querySelector('[data-f="bv"]').value);
                it.tc = Number(tr.querySelector('[data-f="tc"]').value);
                it.rr = Number(tr.querySelector('[data-f="rr"]').value);
                it.size = Number(tr.querySelector('[data-f="size"]').value) || 1;
                const cod = it.bv + it.tc + it.rr;
                const score = cod / it.size;
                tr.querySelector('[data-wsjf-cell]').textContent = score.toFixed(2);
                return { ...it, cod, score };
            }).sort((a, b) => b.score - a.score);

            root.querySelector('#lab-wsjf-rank').innerHTML = `
                <div style="font-size:0.86rem; font-weight:800; color:#0f172a; margin-bottom:10px; text-transform:uppercase;">🏆 Ordem Recomendada de Execução (Maior Retorno no Menor Tempo)</div>
                ${ranked.map((r, i) => `
                    <div class="ag-step-pill" style="border-left-color:${i === 0 ? '#10b981' : (i === 1 ? '#2563eb' : '#94a3b8')}; justify-content:space-between; align-items:center;">
                        <div><strong>#${i + 1} · ${r.name}</strong> <span style="color:#64748b; font-size:0.8rem;">(CoD ${r.cod} ÷ Duração ${r.size})</span></div>
                        <span style="background:${i === 0 ? '#10b981' : '#0f172a'}; color:#fff; padding:4px 10px; border-radius:999px; font-weight:900; font-size:0.82rem;">WSJF ${r.score.toFixed(2)}</span>
                    </div>
                `).join('')}
            `;
        };

        root.querySelectorAll('input, select').forEach(el => el.addEventListener('input', update));
        root.querySelectorAll('select').forEach(el => el.addEventListener('change', update));
        update();
    }

    function renderDynamicPickerLab(root) {
        const scenarios = {
            quiet: {
                title: '🤐 Time Calado ou Apenas 2 Pessoas Falam',
                picks: [
                    { name: '1-2-4-All (Liberating Structures)', time: '15 min', steps: '1 min reflexão individual silenciosa → 2 min em dupla → 4 min em quarteto → 5 min compartilhamento geral.' },
                    { name: 'Silent Brainwriting / Post-its Anônimos', time: '20 min', steps: '5 min escrevendo sem falar → 5 min agrupando temas → 10 min votação por pontos (dot voting).' }
                ],
                sectionId: 'tecnicas-facilitacao-view',
                sectionLabel: 'Abrir Técnicas de Facilitação'
            },
            retro: {
                title: '🔄 Retrospectiva Repetitiva / Sem Ações Reais',
                picks: [
                    { name: 'TRIZ ("Como Garantir o Pior Resultado?")', time: '35 min', steps: '1) Liste tudo que garante fracassar → 2) Marque o que já fazemos hoje → 3) Escolha 1 ação para cortar já.' },
                    { name: '15% Solutions + DAKI 2.0', time: '30 min', steps: 'Foque apenas no que o time tem 100% de autonomia para mudar amanhã sem pedir permissão + defina 1 dono.' }
                ],
                sectionId: 'facilitador-dinamicas-view',
                sectionLabel: 'Abrir Dinâmicas Facilitador'
            },
            agreements: {
                title: '🤝 Conflitos, Falta de Acordos ou Time Novo',
                picks: [
                    { name: 'Dinâmica de Acordos de Time (Modelos 01/02)', time: '45 min', steps: 'Levante dores em comunicação, cerimônias e PRs → vote nos 6 combinados essenciais → fixe no topo do board.' },
                    { name: 'Delegation Poker + Moving Motivators (M3.0)', time: '40 min', steps: 'Mapeie o que motiva cada pessoa e negocie em cartas (1–7) quem decide cada tema do dia a dia.' }
                ],
                sectionId: 'oraculo-practitioner-view',
                sectionLabel: 'Abrir Oráculo Practitioner (Acordos)'
            },
            mvp: {
                title: '🚀 Alinhamento de Produto Novo / MVP Gigante',
                picks: [
                    { name: 'Lean Inception (É/Não É + Sequenciador + MVP Canvas)', time: 'Workshop 1–5d', steps: 'Alinhe Visão e Fronteiras → revise Esforço×Valor×UX → fatie ondas no Sequenciador → feche MVP Canvas.' },
                    { name: 'User Story Mapping 2D (Jeff Patton)', time: '90 min', steps: 'Desenhe a jornada horizontal do usuário → corte uma fatia fina ponta a ponta para o MVP #1.' }
                ],
                sectionId: 'oraculo-specialist-view',
                sectionLabel: 'Abrir Oráculo Specialist (Lean Inception)'
            },
            health: {
                title: '🩺 Baixa Confiança, Sobrecarga ou Desalinhamento',
                picks: [
                    { name: 'Squad Health Check + Plano PDCA', time: '45 min', steps: 'Vote Verde/Amarelo/Vermelho em 8 dimensões → debata divergências → monte 1 plano PDCA focado.' },
                    { name: 'Feedback Wrap + CNV (1:1s Estruturados)', time: '30 min', steps: 'Contexto + Fatos observáveis + Emoção/Necessidade + Pedido concreto de melhoria.' }
                ],
                sectionId: 'oraculo-practitioner-view',
                sectionLabel: 'Abrir Oráculo Practitioner (Health Check)'
            }
        };

        root.innerHTML = `
            <div class="ag-lab-card">
                <div style="font-size:1rem; font-weight:800; color:#0f172a; margin-bottom:4px;">🎭 Seletor de Dinâmica &amp; Facilitação por Dor do Time</div>
                <p style="margin:0 0 12px; font-size:0.86rem; color:#475569;">Selecione o sintoma que está acontecendo no seu time hoje para receber as dinâmicas mais eficazes com roteiro passo a passo:</p>
                <select id="lab-dp-select" class="ag-lab-select">
                    ${Object.keys(scenarios).map(k => `<option value="${k}">${scenarios[k].title}</option>`).join('')}
                </select>
            </div>
            <div id="lab-dp-out" class="ag-lab-card"></div>
        `;

        const update = () => {
            const k = root.querySelector('#lab-dp-select').value;
            const sc = scenarios[k];
            root.querySelector('#lab-dp-out').innerHTML = `
                <div style="font-size:1.05rem; font-weight:900; color:#7c3aed; margin-bottom:12px;">${sc.title}</div>
                ${sc.picks.map((p, i) => `
                    <div class="ag-step-pill" style="border-left-color:#7c3aed; flex-direction:column; gap:5px;">
                        <div style="display:flex; justify-content:space-between; width:100%; align-items:center;">
                            <strong style="color:#0f172a;">${i + 1}. ${p.name}</strong>
                            <span style="background:#ede9fe; color:#6d28d9; font-size:0.74rem; font-weight:800; padding:2px 8px; border-radius:999px;">⏱️ ${p.time}</span>
                        </div>
                        <div style="font-size:0.86rem; color:#334155;"><strong>Roteiro:</strong> ${p.steps}</div>
                    </div>
                `).join('')}
                <button type="button" id="lab-dp-go" style="margin-top:10px; background:#7c3aed; color:#fff; border:none; padding:9px 15px; border-radius:8px; font-weight:700; font-size:0.84rem; cursor:pointer;">↗ ${sc.sectionLabel}</button>
            `;
            root.querySelector('#lab-dp-go').addEventListener('click', () => {
                window.closeAgileLab();
                const link = document.querySelector(`.nav-item[data-target="${sc.sectionId}"]`);
                if (link) link.click();
            });
        };

        root.querySelector('#lab-dp-select').addEventListener('change', update);
        update();
    }

    function renderLabById(labId, container) {
        if (labId === 'little-law') renderLittleLawLab(container);
        else if (labId === 'cost-of-delay') renderCostOfDelayLab(container);
        else if (labId === 'cynefin-stacey') renderCynefinStaceyLab(container);
        else if (labId === 'story-checker') renderStoryCheckerLab(container);
        else if (labId === 'wsjf') renderWsjfLab(container);
        else if (labId === 'dynamic-picker') renderDynamicPickerLab(container);
        else renderScrumHealthLab(container);
    }

    function onLabEsc(e) {
        if (e.key === 'Escape') window.closeAgileLab();
    }

    window.closeAgileLab = function () {
        const el = document.getElementById('ag-lab-overlay');
        if (el) el.remove();
        document.removeEventListener('keydown', onLabEsc);
    };

    window.openAgileLab = function (initialLabId) {
        injectLabStyles();
        const activeId = window.AGILE_LABS_CATALOG.some(l => l.id === initialLabId) ? initialLabId : window.AGILE_LABS_CATALOG[0].id;
        let overlay = document.getElementById('ag-lab-overlay');
        if (overlay) overlay.remove();

        overlay = document.createElement('div');
        overlay.id = 'ag-lab-overlay';
        overlay.className = 'ag-lab-overlay';
        overlay.innerHTML = `
            <div class="ag-lab-modal" role="dialog" aria-modal="true">
                <div class="ag-lab-header">
                    <div>
                        <div style="font-size:1.05rem; font-weight:800;">🎛️ Mini-Laboratórios Interativos de Agilidade</div>
                        <div style="font-size:0.82rem; color:#cbd5e1;">Pratique e simule cenários reais para fixar e executar passo a passo</div>
                    </div>
                    <button type="button" onclick="closeAgileLab()" style="background:#ef4444; color:#fff; border:none; padding:7px 13px; border-radius:8px; font-weight:700; cursor:pointer;">✖ Fechar</button>
                </div>
                <div class="ag-lab-tabs">
                    ${window.AGILE_LABS_CATALOG.map(l => `
                        <button type="button" class="ag-lab-tab ${l.id === activeId ? 'active' : ''}" data-lab-id="${l.id}">${l.icon} ${l.shortTitle}</button>
                    `).join('')}
                </div>
                <div class="ag-lab-body" id="ag-lab-stage"></div>
            </div>
        `;
        overlay.addEventListener('click', (e) => { if (e.target === overlay) window.closeAgileLab(); });
        document.body.appendChild(overlay);
        document.addEventListener('keydown', onLabEsc);

        const stage = overlay.querySelector('#ag-lab-stage');
        const tabs = overlay.querySelectorAll('.ag-lab-tab');
        tabs.forEach(btn => {
            btn.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                btn.classList.add('active');
                renderLabById(btn.getAttribute('data-lab-id'), stage);
            });
        });

        renderLabById(activeId, stage);
    };
})();
