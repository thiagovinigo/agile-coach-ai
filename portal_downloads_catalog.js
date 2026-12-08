// Catálogo Oficial de Materiais & Downloads por Tema — Agile Coach AI Portal
// Alimenta automaticamente a aba "📥 Materiais & Downloads" via shared_tool_view.js + portal_downloads_studio.js
(function () {
    window.PORTAL_DOWNLOADS_CATALOG = {
        'scrum-view': {
            title: 'Kit Prático Scrum — Planilhas, Slides & Templates',
            subtitle: 'Templates prontos para conduzir Planning, Refinamento, Daily, Review, Retrospectiva e acompanhamento de Sprint.',
            items: [
                {
                    title: 'Planilha de Burndown da Sprint',
                    path: 'downloads/scrum/Burndown_Sprint.xlsx', ext: 'xlsx', size: '8 KB', tag: 'Acompanhamento',
                    desc: 'Planilha limpa e editável para acompanhar a queima diária de pontos/esforço da Sprint contra a linha ideal.',
                    when: 'Daily Scrum e monitoramento diário da meta da Sprint.'
                },
                {
                    title: 'Controle Completo de Sprints',
                    path: 'downloads/scrum/Controle_Sprints.xlsx', ext: 'xlsx', size: '601 KB', tag: 'Gestão',
                    desc: 'Planilha estruturada para consolidar capacidade, comprometimento, entregas e histórico de múltiplas Sprints.',
                    when: 'Sprint Planning e retrospectiva de previsibilidade da squad.'
                },
                {
                    title: 'Template de Indicadores da Sprint',
                    path: 'downloads/scrum/Indicadores_Sprint_Template.xlsx', ext: 'xlsx', size: '911 KB', tag: 'Indicadores',
                    desc: 'Painel editável com métricas de Velocity, taxa de conclusão, carry-over e saúde operacional da Sprint.',
                    when: 'Fechamento de Sprint e alinhamento com stakeholders.'
                },
                {
                    title: 'Calendário Visual da Sprint',
                    path: 'downloads/scrum/Calendario_da_Sprint.pptx', ext: 'pptx', size: '550 KB', tag: 'Cadências',
                    desc: 'Slide pronto com mapa de ritos e horários das cerimônias ao longo de uma Sprint de 2 semanas.',
                    when: 'Onboarding de times novos e alinhamento de agenda da squad.'
                },
                {
                    title: 'Hierarquia: Iniciativas → Épicos → Histórias → Tasks',
                    path: 'downloads/scrum/Hierarquia_Iniciativas_Epicos_Historias_Tasks.pptx', ext: 'pptx', size: '1,6 MB', tag: 'Backlog',
                    desc: 'Apresentação didática explicando o desdobramento do nível estratégico ao operacional no backlog ágil.',
                    when: 'Treinamentos de PO/Devs e padronização no Jira ou Azure DevOps/TFS.'
                },
                {
                    title: 'Template de Histórias de Usuário',
                    path: 'downloads/scrum/Template_Historias_de_Usuario.pptx', ext: 'pptx', size: '3,5 MB', tag: 'User Stories',
                    desc: 'Modelo visual com anatomia completa de User Story (INVEST, 3C’s, Critérios de Aceite e exemplos práticos).',
                    when: 'Workshops de escrita de histórias e sessões de refinamento.'
                },
                {
                    title: 'Template Visual de DoR & DoD',
                    path: 'downloads/scrum/Template_DoR_e_DoD.png', ext: 'png', size: '1,2 MB', tag: 'Qualidade',
                    desc: 'Quadro pronto para cocriar Definition of Ready e Definition of Done em Miro, FigJam ou parede física.',
                    when: 'Formação da squad ou revisão de acordos de entrada/saída.'
                },
                {
                    title: 'Board Visual de Refinamento Ágil',
                    path: 'downloads/scrum/Board_Refinamento_Agil.png', ext: 'png', size: '521 KB', tag: 'Refinamento',
                    desc: 'Estrutura visual passo a passo para conduzir sessões de refinamento focadas e sem desperdício.',
                    when: 'Refinamentos semanais com os 3 Amigos (PO + Dev + QA).'
                },
                {
                    title: 'Exemplo Real de Sprint Completa',
                    path: 'downloads/scrum/Exemplo_Real_Sprint.pdf', ext: 'pdf', size: '2,7 MB', tag: 'Estudo de Caso',
                    desc: 'Passo a passo ilustrado de uma Sprint real do planejamento à revisão.',
                    when: 'Capacitação de times iniciando no Scrum.'
                },
                {
                    title: 'Retrospectiva & Lições Aprendidas',
                    path: 'downloads/scrum/Retrospectiva_Licoes_Aprendidas.pptx', ext: 'pptx', size: '171 KB', tag: 'Retrospectiva',
                    desc: 'Deck pronto para facilitar lições aprendidas e registrar planos de ação acionáveis.',
                    when: 'Fechamento de Sprint, release ou marco de projeto.'
                },
                {
                    title: 'Guia do Scrum (PT-BR)',
                    path: 'downloads/scrum/Guia_do_Scrum_PTBR.pdf', ext: 'pdf', size: '220 KB', tag: 'Referência',
                    desc: 'Guia de referência do framework Scrum em português para consulta rápida.',
                    when: 'Tira-dúvidas sobre papéis, eventos e artefatos oficiais.'
                }
            ]
        },

        'kanban-view': {
            title: 'Kit Prático Kanban & Fluxo — Planilhas, CFD & Gestão Visual',
            subtitle: 'Planilhas de métricas de fluxo (CFD, Lead Time, Throughput), guias práticos e boas práticas de gestão visual.',
            items: [
                {
                    title: 'Master: Kanban Metrics (Planilha Completa)',
                    path: 'downloads/kanban/Master_Kanban_Metrics.xlsx', ext: 'xlsx', size: '125 KB', tag: 'Métricas',
                    desc: 'Planilha completa de métricas de fluxo Kanban: Lead Time, Throughput, percentis e visualização de gargalos.',
                    when: 'Acompanhamento de Service Delivery Review e previsibilidade.'
                },
                {
                    title: 'Planilha de CFD & Lead Time',
                    path: 'downloads/kanban/CFD_e_Lead_Time.xlsx', ext: 'xlsx', size: '38 KB', tag: 'Fluxo',
                    desc: 'Planilha leve para gerar Cumulative Flow Diagram (CFD) e distribuição de Lead Time rapidamente.',
                    when: 'Diagnóstico rápido de filas e estabilidade de fluxo.'
                },
                {
                    title: 'Guia Prático de Lead Time',
                    path: 'downloads/kanban/Guia_Lead_Time.pptx', ext: 'pptx', size: '1,1 MB', tag: 'Apresentação',
                    desc: 'Slides visuais explicando Lead Time, Cycle Time, percentis (P85) e como apresentar para stakeholders.',
                    when: 'Reuniões de alinhamento com negócio e lideranças.'
                },
                {
                    title: 'Kanban Picture Explicada',
                    path: 'downloads/kanban/Kanban_Picture_Explicada.docx', ext: 'docx', size: '494 KB', tag: 'Didático',
                    desc: 'Explicação visual detalhada dos elementos essenciais de um sistema Kanban maduro.',
                    when: 'Onboarding de novos membros em times Kanban.'
                },
                {
                    title: 'Kanban em 10 Passos (InfoQ Brasil)',
                    path: 'downloads/kanban/Kanban_em_10_Passos_InfoQ.pdf', ext: 'pdf', size: '1,2 MB', tag: 'Guia',
                    desc: 'Roteiro direto em 10 passos para implantar Kanban de forma evolucionária sem trauma.',
                    when: 'Implantação inicial de quadro, WIP e políticas explícitas.'
                },
                {
                    title: 'Boas Práticas de Gestão Visual',
                    path: 'downloads/kanban/Gestao_Visual_Boas_Praticas.pdf', ext: 'pdf', size: '689 KB', tag: 'Gestão Visual',
                    desc: 'Guia prático de design de quadros, cores, bloqueios, aging e sinalização visual eficiente.',
                    when: 'Redesenho de boards no Jira, Azure DevOps, Miro ou físicos.'
                },
                {
                    title: 'Avaliação do Time STATIK (Google Drawing)',
                    driveUrl: 'https://docs.google.com/drawings/d/1WKjcg4Xn8luqhuIHALOLnWGGZVj_ajCLmwiJHThGpvM/edit',
                    ext: 'drive', tag: 'STATIK',
                    desc: 'Canvas vivo no Google Drive para conduzir diagnóstico de fontes de insatisfação e desenho de sistema STATIK.',
                    when: 'Workshops de STATIK para desenhar ou evoluir o sistema Kanban.'
                }
            ]
        },

        'scrumban-view': {
            title: 'Kit Prático Scrumban — Transição & Gestão de Dependências',
            subtitle: 'Materiais visuais para conduzir a migração fluida de Scrum para Kanban/Scrumban e gerenciar dependências entre squads.',
            items: [
                {
                    title: 'Guia Visual: Mudando de Scrum para Kanban (PDF)',
                    path: 'downloads/scrumban/Transicao_Scrum_para_Kanban.pdf', ext: 'pdf', size: '4,1 MB', tag: 'Transição',
                    desc: 'Mapa visual passo a passo de como evoluir de Sprints fixas para fluxo puxado contínuo sem perder cadência.',
                    when: 'Times de sustentação, dados ou produto avaliando migrar para Scrumban.'
                },
                {
                    title: 'Mapeamento de Dependências (Deck)',
                    path: 'downloads/scrumban/Mapeamento_de_Dependencias.pptx', ext: 'pptx', size: '74 KB', tag: 'Dependências',
                    desc: 'Slides práticos para identificar, classificar e neutralizar dependências bloqueadoras entre times.',
                    when: 'Cadências de sincronização (Operations Review / Big Room Planning).'
                },
                {
                    title: 'Template Visual: Mapa de Dependências',
                    path: 'downloads/scrumban/Mapa_de_Dependencias_Template.png', ext: 'png', size: '1,6 MB', tag: 'Canvas',
                    desc: 'Template de alta resolução pronto para importar no Miro/FigJam e mapear dependências ao vivo.',
                    when: 'Sessões de planejamento cross-squad e desbloqueio de fluxo.'
                }
            ]
        },

        'metricas-view': {
            title: 'Kit Executivo de Métricas C-Level — Dashboards & Reports',
            subtitle: 'Coleção completa de dashboards editáveis (One-Page Report, Sprint, DevOps/DORA, Bugs, KPIs de Produto e Product Analytics).',
            items: [
                {
                    title: 'One-Page Report Executivo',
                    path: 'downloads/metricas/One_Page_Report_Executivo.pptx', ext: 'pptx', size: '875 KB', tag: 'C-Level',
                    desc: 'Template de relatório executivo em 1 página com status, entregáveis, riscos e indicadores-chave.',
                    when: 'Comitês executivos, Diretoria e Status mensal de portfólio.'
                },
                {
                    title: 'Dashboard de Status de Projeto Ágil',
                    path: 'downloads/metricas/Dashboard_Status_Projeto_Agil.pptx', ext: 'pptx', size: '215 KB', tag: 'Dashboard',
                    desc: 'Painel limpo de progresso, marcos, saúde do fluxo e pontos de atenção.',
                    when: 'Acompanhamento quinzenal ou mensal com sponsors.'
                },
                {
                    title: 'Dashboard Agile Sprint',
                    path: 'downloads/metricas/Dashboard_Agile_Sprint.pptx', ext: 'pptx', size: '1,0 MB', tag: 'Sprint',
                    desc: 'Deck visual para apresentar métricas da Sprint de forma clara e orientada a valor.',
                    when: 'Sprint Review e ritos de prestação de contas.'
                },
                {
                    title: 'Dashboard de Métricas de Performance',
                    path: 'downloads/metricas/Dashboard_Metricas_Performance.pptx', ext: 'pptx', size: '415 KB', tag: 'Performance',
                    desc: 'Visão consolidada de eficiência, vazão e evolução histórica da equipe.',
                    when: 'Reviews trimestrais (QBR) e comitês de eficiência.'
                },
                {
                    title: 'Dashboard de Sprint Review',
                    path: 'downloads/metricas/Dashboard_Sprint_Review.pptx', ext: 'pptx', size: '804 KB', tag: 'Review',
                    desc: 'Estrutura pronta para abrir a Sprint Review conectando entregas com métricas de impacto.',
                    when: 'Abertura e fechamento das Sprint Reviews.'
                },
                {
                    title: 'Dashboard DevOps & Engenharia (DORA)',
                    path: 'downloads/metricas/Dashboard_DevOps_DORA.pptx', ext: 'pptx', size: '1,2 MB', tag: 'DORA',
                    desc: 'Slides editáveis para reportar Deploy Frequency, Lead Time for Changes, MTTR e Change Failure Rate.',
                    when: 'Alinhamentos entre Agilidade, Engenharia e SRE/DevOps.'
                },
                {
                    title: 'Relatório Executivo de Bugs & Qualidade',
                    path: 'downloads/metricas/Relatorio_de_Bugs.pptx', ext: 'pptx', size: '1,1 MB', tag: 'Qualidade',
                    desc: 'Template para acompanhar abertura vs. fechamento de bugs, severidade e taxa de escape.',
                    when: 'Planos de ataque a débito de qualidade e estabilidade.'
                },
                {
                    title: 'KPIs de Produto (Deck)',
                    path: 'downloads/metricas/KPI_de_Produto.pptx', ext: 'pptx', size: '952 KB', tag: 'Produto',
                    desc: 'Apresentação estruturada de KPIs de negócio, adoção, retenção e valor entregue.',
                    when: 'Product Reviews com PMs e executivos.'
                },
                {
                    title: 'Mapa Mental de Planilha de Métricas',
                    path: 'downloads/metricas/Mapa_Mental_Planilha_Metricas.pdf', ext: 'pdf', size: '372 KB', tag: 'Mapa Mental',
                    desc: 'Visão panorâmica de como conectar métricas de fluxo, qualidade e negócio sem vanity metrics.',
                    when: 'Desenho do sistema de métricas de uma nova área ou tribo.'
                },
                {
                    title: 'Lista de Métricas de Product Analytics',
                    path: 'downloads/metricas/Lista_Metricas_Product_Analytics.xlsx', ext: 'xlsx', size: '3,1 MB', tag: 'Analytics',
                    desc: 'Catálogo completo em Excel de métricas de produto (aquisição, ativação, retenção, receita e referral).',
                    when: 'Definição de North Star Metric e KPIs de produto digital.'
                }
            ]
        },

        'po-view': {
            title: 'Kit Prático Product Owner — Backlog, Priorização & Visão',
            subtitle: 'Templates prontos de Backlog, PBB, ICE/RICE, Kano Model, Product Vision Box e Checklist de Lançamento.',
            items: [
                {
                    title: 'Template de Priorização ICE / RICE',
                    path: 'downloads/po/Template_Priorizacao_ICE_RICE.xlsx', ext: 'xlsx', size: '30 KB', tag: 'Priorização',
                    desc: 'Planilha com fórmulas prontas para pontuar e ranquear iniciativas por Reach, Impact, Confidence e Effort.',
                    when: 'Priorização trimestral e refinamento de roadmap com stakeholders.'
                },
                {
                    title: 'Template Kano Model (Satisfação vs. Entrega)',
                    path: 'downloads/po/Template_Kano_Model.xlsx', ext: 'xlsx', size: '59 KB', tag: 'Priorização',
                    desc: 'Planilha editável para classificar features em Básicas, Performance e Encantadoras.',
                    when: 'Decisões de escopo de MVP e diferenciação competitiva.'
                },
                {
                    title: 'Planilha de Priorização PACC',
                    path: 'downloads/po/Planilha_Priorizacao_PACC.xlsx', ext: 'xlsx', size: '12 KB', tag: 'Priorização',
                    desc: 'Planilha enxuta de priorização ponderada para destravar backlogs disputados.',
                    when: 'Alinhamento rápido com áreas de negócio.'
                },
                {
                    title: 'Product Vision Box Canvas',
                    path: 'downloads/po/Product_Vision_Box_Canvas.pdf', ext: 'pdf', size: '44 KB', tag: 'Visão',
                    desc: 'Canvas prático para alinhar proposta de valor, público, diferenciais e benefícios do produto.',
                    when: 'Inceptions e abertura de novos produtos ou iniciativas.'
                },
                {
                    title: 'Backlog do Produto — Exemplo Completo',
                    path: 'downloads/po/Backlog_do_Produto_Exemplo.xls', ext: 'xls', size: '23 KB', tag: 'Backlog',
                    desc: 'Exemplo real estruturado de Product Backlog pronto para adaptar para sua squad.',
                    when: 'Estruturação inicial de backlog ou mentoria de novos POs.'
                },
                {
                    title: 'Exemplos Práticos de Backlog de Produto',
                    path: 'downloads/po/Exemplos_Praticas_Backlog_Produto.docx', ext: 'docx', size: '22 KB', tag: 'Boas Práticas',
                    desc: 'Documento com padrões e exemplos reais de boas histórias, critérios e decomposição.',
                    when: 'Refinamentos e nivelamento de escrita com o time.'
                },
                {
                    title: 'Guia Completo: Produto + PBB + Lean',
                    path: 'downloads/po/Produto_PBB_e_Lean.docx', ext: 'docx', size: '10,7 MB', tag: 'PBB & Lean',
                    desc: 'Material completo conectando Product Backlog Building (PBB), Lean e construção colaborativa de backlog.',
                    when: 'Workshops de PBB e estruturação de novos produtos.'
                },
                {
                    title: 'Checklist de Lançamento de Produto',
                    path: 'downloads/po/Checklist_Lancamento_Produto.pptx', ext: 'pptx', size: '531 KB', tag: 'Go-To-Market',
                    desc: 'Apresentação-checklist para coordenar lançamento, comunicação, suporte e acompanhamento pós-go-live.',
                    when: 'Preparação de releases e lançamentos importantes.'
                },
                {
                    title: 'Guia de Frameworks para Product Managers',
                    path: 'downloads/po/Guia_Frameworks_Product_Managers.pdf', ext: 'pdf', size: '3,3 MB', tag: 'Referência',
                    desc: 'E-book de bolso com os principais frameworks de produto (Discovery, Priorização, Estratégia e Métricas).',
                    when: 'Consulta rápida para escolher o framework certo em cada situação.'
                }
            ]
        },

        'discovery-view': {
            title: 'Kit Prático Product Discovery — CSD, Mapa de Práticas & Visão',
            subtitle: 'Templates editáveis para estruturar hipóteses, Matriz CSD, Design Thinking, Lean Startup e entrevistas.',
            items: [
                {
                    title: 'Template Editável — Matriz CSD',
                    path: 'downloads/discovery/Template_Matriz_CSD.xlsx', ext: 'xlsx', size: '14 KB', tag: 'CSD',
                    desc: 'Planilha pronta para mapear Certezas, Suposições e Dúvidas no início de qualquer ciclo de Discovery.',
                    when: 'Kick-off de Discovery e planejamento de entrevistas com usuários.'
                },
                {
                    title: 'Mapa de Práticas: Design Thinking, Lean Startup e Outras',
                    path: 'downloads/discovery/Mapa_Praticas_DT_Lean_Startup.xlsx', ext: 'xlsx', size: '7 KB', tag: 'Frameworks',
                    desc: 'Tabela comparativa de quando combinar Design Thinking, Lean Startup, Lean Inception e Dual-Track.',
                    when: 'Escolha da abordagem certa conforme o nível de incerteza.'
                },
                {
                    title: 'Canvas de Visão do Produto — Banco de Perguntas',
                    path: 'downloads/discovery/Canvas_Visao_do_Produto_Perguntas.xlsx', ext: 'xlsx', size: '9 KB', tag: 'Entrevistas',
                    desc: 'Roteiro estruturado de perguntas poderosas para preencher o Product Vision Canvas sem respostas rasas.',
                    when: 'Sessões de alinhamento com stakeholders e descoberta inicial.'
                }
            ]
        },

        'estimativas-view': {
            title: 'Kit Prático de Estimativas Ágeis',
            subtitle: 'Guia visual de técnicas de estimativa relativa e planilha comparativa de assertividade.',
            items: [
                {
                    title: 'Guia Visual de Estimativas Ágeis',
                    path: 'downloads/estimativas/Guia_Visual_Estimativas_Ageis.png', ext: 'png', size: '3,6 MB', tag: 'Visual',
                    desc: 'Infográfico de alta resolução cobrindo Planning Poker, T-Shirt Sizing, Escala Fibonacci e boas práticas.',
                    when: 'Dinâmicas de nivelamento de estimativa com squads.'
                },
                {
                    title: 'Comparativo: Técnicas de Estimativa & Priorização (Assertividade)',
                    path: 'downloads/estimativas/Comparativo_Estimativa_e_Priorizacao_Assertividade.xlsx', ext: 'xlsx', size: '6 KB', tag: 'Comparativo',
                    desc: 'Planilha comparando grau de assertividade, esforço e contexto ideal de cada técnica.',
                    when: 'Escolher entre estimativa relativa, NoEstimates ou Monte Carlo.'
                }
            ]
        },

        'agil-view': {
            title: 'Kit Transformação Ágil — Assessments, Maturidade & Capacitação',
            subtitle: 'Planilhas de diagnóstico de maturidade ágil, autoavaliação, quiz e guias de boas práticas corporativas.',
            items: [
                {
                    title: 'Assessment de Maturidade Ágil de Times',
                    path: 'downloads/agil/Assessment_Maturidade_Agil_Times.xlsx', ext: 'xlsx', size: '1,2 MB', tag: 'Assessment',
                    desc: 'Planilha completa de avaliação de maturidade ágil por dimensão com consolidação automática.',
                    when: 'Diagnóstico trimestral de tribos e planos de evolução ágil.'
                },
                {
                    title: 'Autoavaliação de Time — Formulário (Slides)',
                    path: 'downloads/agil/Auto_Avaliacao_Formulario.pptx', ext: 'pptx', size: '279 KB', tag: 'Diagnóstico',
                    desc: 'Apresentação pronta para conduzir sessões guiadas de autoavaliação de práticas ágeis.',
                    when: 'Workshops de diagnóstico participativo com squads.'
                },
                {
                    title: 'Autoavaliação de Time — Planilha de Resultado',
                    path: 'downloads/agil/Auto_Avaliacao_Resultado.xlsx', ext: 'xlsx', size: '17 KB', tag: 'Radar',
                    desc: 'Planilha complementar para consolidar notas e gerar gráficos comparativos da autoavaliação.',
                    when: 'Consolidação pós-workshop para priorizar o plano de ação.'
                },
                {
                    title: 'Manifesto Ágil — Canvas Visual',
                    path: 'downloads/agil/Manifesto_Agil_Canvas.png', ext: 'png', size: '2,6 MB', tag: 'Cultura',
                    desc: 'Canvas visual de alta resolução para dinâmicas sobre os 4 valores e 12 princípios do Manifesto Ágil.',
                    when: 'Treinamentos de cultura ágil e onboarding organizacional.'
                },
                {
                    title: 'Guia de Boas Práticas Ágeis',
                    path: 'downloads/agil/Guia_Boas_Praticas_Ageis.pdf', ext: 'pdf', size: '436 KB', tag: 'Playbook',
                    desc: 'Compilado direto das principais práticas ágeis para referência rápida do time.',
                    when: 'Manual de bolso para squads em transição ágil.'
                },
                {
                    title: 'Quiz Manifesto Ágil (Importação Forms)',
                    path: 'downloads/agil/Quiz_Manifesto_Agil.xlsx', ext: 'xlsx', size: '10 KB', tag: 'Quiz',
                    desc: 'Banco de perguntas pronto em planilha para aplicar quiz interativo em treinamentos.',
                    when: 'Workshops de capacitação e nivelamento de cultura ágil.'
                },
                {
                    title: 'Workshop: O Papel do Agilista v67 (Slides Vivos no Drive)',
                    driveUrl: 'https://docs.google.com/presentation/d/1AwF5R0TRbyrf5UObrbO8cy_-iNSPT18IiejRNmYBW6M/edit',
                    ext: 'drive', tag: 'Workshop',
                    desc: 'Acesso rápido ao deck de Gestão Visual / Workshops corporativos no seu Google Drive.',
                    when: 'Apresentações e treinamentos internos de transformação ágil.'
                }
            ]
        },

        'elite-view': {
            title: 'Kit Time de Elite — Health Check, Motivadores & Papéis',
            subtitle: 'Ferramentas práticas de alta performance, engajamento (Management 3.0) e alinhamento de responsabilidades.',
            items: [
                {
                    title: 'Diagnóstico: Avaliação de Equipes de Alto Impacto',
                    path: 'downloads/elite/Diagnostico_Equipes_Alto_Impacto.xlsx', ext: 'xlsx', size: '727 KB', tag: 'Diagnóstico',
                    desc: 'Planilha estruturada de diagnóstico para medir autonomia, clareza, entrega de valor e sinergia.',
                    when: 'Avaliação semestral de squads e definição de plano de coaching.'
                },
                {
                    title: 'Squad Health Check (Canvas Visual)',
                    path: 'downloads/elite/Squad_Health_Check.png', ext: 'png', size: '1,6 MB', tag: 'Saúde',
                    desc: 'Template visual no modelo Spotify Health Check (Verde/Amarelo/Vermelho + tendência) para facilitar ao vivo.',
                    when: 'Retrospectivas trimestrais de saúde e clima da squad.'
                },
                {
                    title: 'Moving Motivators (Management 3.0)',
                    path: 'downloads/elite/Moving_Motivators_M30.png', ext: 'png', size: '1,1 MB', tag: 'M3.0',
                    desc: 'Tabuleiro visual das 10 cartas CHAMPFROGS para mapear motivação intrínseca em 1:1s e team building.',
                    when: 'Onboarding de pessoas, 1:1s e gestão de mudanças no time.'
                },
                {
                    title: 'Funções e Responsabilidades na Squad',
                    path: 'downloads/elite/Funcoes_e_Responsabilidades.pptx', ext: 'pptx', size: '106 KB', tag: 'Papéis',
                    desc: 'Deck editável para clarificar fronteiras e colaborações entre PO, Agile Master, Tech Lead, Devs e QA.',
                    when: 'Alinhamento de expectativas em times novos ou reestruturados.'
                }
            ]
        },

        'facilitador-dinamicas-view': {
            title: 'Kit do Facilitador — Masterclass, Games & Quebra-Gelos',
            subtitle: 'Materiais práticos de facilitação profissional, games de aprendizagem e dinâmicas prontas.',
            items: [
                {
                    title: 'Masterclass: Rota da Facilitação (PDF Completo)',
                    path: 'downloads/facilitacao/Masterclass_Rota_da_Facilitacao.pdf', ext: 'pdf', size: '13,1 MB', tag: 'Masterclass',
                    desc: 'Material completo de estruturação de workshops, postura do facilitador e condução de grupos difíceis.',
                    when: 'Preparação de workshops estratégicos, inceptions e grandes facilidades.'
                },
                {
                    title: 'Guia de Instruções — Games para Aprendizagem',
                    path: 'downloads/facilitacao/Guia_Games_para_Aprendizagem.pdf', ext: 'pdf', size: '113 KB', tag: 'Games',
                    desc: 'Roteiro passo a passo de dinâmicas e jogos sérios para ensinar agilidade de forma experiencial.',
                    when: 'Treinamentos corporativos, kick-offs e team building.'
                },
                {
                    title: 'Dinâmica Visual de IceBreaker',
                    path: 'downloads/facilitacao/Dinamica_IceBreaker_Visual.png', ext: 'png', size: '692 KB', tag: 'Quebra-Gelo',
                    desc: 'Board pronto de quebra-gelo visual para abrir reuniões remotas ou híbridas com energia.',
                    when: 'Primeiros 5 minutos de workshops, retrospectivas e inceptions.'
                },
                {
                    title: 'Caderno do Facilitador (Slides Vivos no Drive)',
                    driveUrl: 'https://docs.google.com/presentation/d/1VKh5LJq8F4WZ5jfBRgOuyw83t6Mhy2kUWSOqSgcnUm0/edit',
                    ext: 'drive', tag: 'Inception',
                    desc: 'Caderno completo de facilitação de Inceptions editável direto no seu Google Drive.',
                    when: 'Preparação e condução de Inceptions de produto/projeto.'
                }
            ]
        },

        'tecnicas-facilitacao-view': {
            title: 'Kit Técnicas de Facilitação — Rota, Games & Caderno',
            subtitle: 'Acesso direto aos mesmos guias essenciais de facilitação e roteiros prontos para aplicar em sala ou remoto.',
            items: [
                {
                    title: 'Masterclass: Rota da Facilitação (PDF Completo)',
                    path: 'downloads/facilitacao/Masterclass_Rota_da_Facilitacao.pdf', ext: 'pdf', size: '13,1 MB', tag: 'Masterclass',
                    desc: 'Playbook visual completo sobre preparação, divergência, convergência e fechamento de sessões.',
                    when: 'Planejamento de qualquer facilitação de médio ou grande porte.'
                },
                {
                    title: 'Guia de Instruções — Games para Aprendizagem',
                    path: 'downloads/facilitacao/Guia_Games_para_Aprendizagem.pdf', ext: 'pdf', size: '113 KB', tag: 'Games',
                    desc: 'Catálogo estruturado de jogos rápidos para fixação de conceitos ágeis.',
                    when: 'Aulas, workshops e dinâmicas de engajamento.'
                },
                {
                    title: 'Dinâmica Visual de IceBreaker',
                    path: 'downloads/facilitacao/Dinamica_IceBreaker_Visual.png', ext: 'png', size: '692 KB', tag: 'Quebra-Gelo',
                    desc: 'Template visual pronto para copiar no Miro ou compartilhar em tela.',
                    when: 'Abertura rápida de cerimônias e workshops.'
                },
                {
                    title: 'Roteiro de Fala de Facilitação v17 (Drive)',
                    driveUrl: 'https://docs.google.com/presentation/d/1oQtjyFe5_76TCDhsOlFJKxTpsqEB_-s2h363swIJLbc/edit',
                    ext: 'drive', tag: 'Roteiro',
                    desc: 'Roteiro vivo no Google Drive com falas, transições e timing de facilitação.',
                    when: 'Ensaio e condução ao vivo de workshops estruturados.'
                }
            ]
        },

        'okrs-view': {
            title: 'Kit Prático de OKRs — Planilhas, Templates & OKR Canvas',
            subtitle: 'Ferramentas editáveis prontas para desenhar, acompanhar semanalmente e pontuar OKRs de empresa, tribos e squads.',
            items: [
                {
                    title: 'Ferramenta Completa de Gestão de OKR',
                    path: 'downloads/okrs/Ferramenta_Gestao_OKR.xlsx', ext: 'xlsx', size: '332 KB', tag: 'Gestão OKR',
                    desc: 'Planilha estruturada com acompanhamento semanal de Key Results, progresso automático e visão executiva.',
                    when: 'Check-ins semanais e consolidação de progresso trimestral.'
                },
                {
                    title: 'Template Estratégico de OKRs (Empresa → Squad)',
                    path: 'downloads/okrs/Template_OKRs_Estrategico.xlsx', ext: 'xlsx', size: '123 KB', tag: 'Cascateamento',
                    desc: 'Modelo limpo de cascateamento de Objetivos, Key Results, baselines, metas e responsáveis.',
                    when: 'Planejamento trimestral e alinhamento horizontal entre squads.'
                },
                {
                    title: 'OKR Canvas (Google Drawing Vivo no Drive)',
                    driveUrl: 'https://docs.google.com/drawings/d/1WGYa9fRKdNjBArL4efk-J5MEZ1UrQo7Qwh3FYB9OH4o/edit',
                    ext: 'drive', tag: 'Canvas',
                    desc: 'Canvas visual em 1 página no Google Drive para cocriar Objetivo, KRs, Guardrails e iniciativas com o time.',
                    when: 'Workshops de definição de OKRs na semana anterior ao trimestre.'
                }
            ]
        },

        'lean-pdca-view': {
            title: 'Kit Científico Lean, PDCA, A3 & TASC',
            subtitle: 'Planilhas e playbooks prontos para rodar análises de causa raiz (TASC), Relatórios A3 e ciclos PDCA que saem do papel.',
            items: [
                {
                    title: 'Planilha Completa de Ciclo PDCA (FM2S)',
                    path: 'downloads/lean/Planilha_PDCA_FM2S.xlsx', ext: 'xlsx', size: '232 KB', tag: 'PDCA',
                    desc: 'Planilha estruturada cobrindo Plan, Do, Check e Act com acompanhamento de metas e causas raízes.',
                    when: 'Condução de experimentos estruturados de melhoria contínua.'
                },
                {
                    title: 'Relatório A3 Lean (Modelo de Referência)',
                    path: 'downloads/lean/Relatorio_A3_Lean.pdf', ext: 'pdf', size: '49 KB', tag: 'Relatório A3',
                    desc: 'Guia visual compacto dos 7 blocos do Relatório A3 em uma única página executiva.',
                    when: 'Diagnóstico e alinhamento de problemas complexos com liderança.'
                },
                {
                    title: 'Técnica de Análise Sistemática de Causas (TASC)',
                    path: 'downloads/lean/Tecnica_Analise_Sistematica_Causas_TASC.pdf', ext: 'pdf', size: '171 KB', tag: 'Causa Raiz',
                    desc: 'Roteiro passo a passo de investigação de causa raiz sem caça às bruxas para incidentes e gargalos crônicos.',
                    when: 'Post-mortems, redução de bugs recorrentes e problemas sistêmicos.'
                },
                {
                    title: 'Planilha de Plano de Ação de Melhoria',
                    path: 'downloads/lean/Planilha_Plano_de_Acao_Melhoria.xlsx', ext: 'xlsx', size: '14 KB', tag: '5W2H / Kaizen',
                    desc: 'Planilha leve e objetiva para controlar ações de melhoria, donos, prazos e validação de eficácia.',
                    when: 'Acompanhamento de planos de ação saídos de Retrospectivas e A3.'
                }
            ]
        }
    };
})();
