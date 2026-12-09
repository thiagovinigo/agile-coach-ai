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
        },

        'growth-analytics-view': {
            title: 'Kit Product Growth, PLG & Analytics — PDFs & Planilha',
            subtitle: 'Guias práticos completos sobre Growth, PLG, Métricas, Aquisição, Otimização de Conversão (CRO) e Mapeamento de Métricas.',
            items: [
                { title: '01 · Introdução a Product Growth', path: 'downloads/growth/01_Introducao_Product_Growth.pdf', ext: 'pdf', size: '4,3 MB', tag: 'Fundamentos', desc: 'Bases do pensamento de Growth, funil AARRR e cultura de experimentação contínua.', when: 'Alinhamento inicial entre Produto, Marketing e Dados.' },
                { title: '02 · Modelos de Growth', path: 'downloads/growth/02_Modelos_de_Growth.pdf', ext: 'pdf', size: '1,5 MB', tag: 'Modelos', desc: 'Comparativo de motores de crescimento (Loops virais, conteúdo, vendas e produto).', when: 'Escolha do modelo de crescimento adequado ao produto.' },
                { title: '03 · Product-Led Growth (PLG)', path: 'downloads/growth/03_Product_Led_Growth_PLG.pdf', ext: 'pdf', size: '3,0 MB', tag: 'PLG', desc: 'Como usar o próprio produto como motor de aquisição, ativação e expansão (PQLs).', when: 'Desenho de onboarding self-service, trial e freemium.' },
                { title: '04 · Métricas de Growth', path: 'downloads/growth/04_Metricas_de_Growth.pdf', ext: 'pdf', size: '6,0 MB', tag: 'Métricas', desc: 'Guia detalhado de North Star, Cohort Retention, LTV/CAC, Payback e ativação.', when: 'Construção do painel executivo de Product Analytics.' },
                { title: '05 · Melhores Estratégias de Aquisição', path: 'downloads/growth/05_Estrategias_de_Aquisicao.pdf', ext: 'pdf', size: '8,4 MB', tag: 'Aquisição', desc: 'Mapeamento e otimização de canais orgânicos e pagos de aquisição sustentável.', when: 'Escala de aquisição após retenção estabilizada.' },
                { title: '06 · Introdução à Otimização de Conversão (CRO)', path: 'downloads/growth/06_Otimizacao_de_Conversao_CRO.pdf', ext: 'pdf', size: '5,7 MB', tag: 'CRO & A/B', desc: 'Como diagnosticar quedas no funil, desenhar hipóteses e rodar testes A/B confiáveis.', when: 'Otimização de landing pages, cadastro e checkout.' },
                { title: 'Planilha: Mapeamento das Métricas Entregáveis', path: 'downloads/growth/Mapeamento_Metricas_Entregaveis.xlsx', ext: 'xlsx', size: '54 KB', tag: 'Planilha', desc: 'Template em Excel para conectar entregáveis do produto às métricas de impacto no funil.', when: 'Planejamento trimestral de Produto & Analytics.' }
            ]
        },

        'lideranca-pacc-view': {
            title: 'Kit Liderança Ágil, PACC (6 Canvas) & Modern Agile',
            subtitle: 'Os 6 Canvas visuais do PACC prontos para Miro, Assessment Modern Agile, Regras RTE em Escala e Painéis de Autoconhecimento.',
            items: [
                { title: '01 · PACC Canvas 5W2H', path: 'downloads/lideranca/01_PACC_Canvas_5W2H.png', ext: 'png', size: '42 KB', tag: 'PACC', desc: 'Canvas visual prático para transformar planos estratégicos em ações claras com dono e prazo.', when: 'Fechamento de workshops e alinhamento de planos de ação.' },
                { title: '02 · PACC Job Description Vivo', path: 'downloads/lideranca/02_PACC_Job_Description.png', ext: 'png', size: '40 KB', tag: 'PACC', desc: 'Template visual para alinhar expectativas reais de papéis sem engessar colaboração.', when: 'Onboarding e reestruturação de lideranças/squads.' },
                { title: '03 · PACC Agile Project Canvas', path: 'downloads/lideranca/03_PACC_Agile_Project_Canvas.png', ext: 'png', size: '47 KB', tag: 'PACC', desc: 'Mural de 1 página consolidando visão, premissas, entregas, riscos e restrições.', when: 'Kick-off de iniciativas e projetos estratégicos.' },
                { title: '04 · PACC Alinhamento de Papéis', path: 'downloads/lideranca/04_PACC_Alinhamento_de_Papeis.png', ext: 'png', size: '41 KB', tag: 'PACC', desc: 'Quadro visual para eliminar zonas cinzentas entre PO, Agile Coach, Tech Lead e Gestor.', when: 'Resolução de sobreposição de papéis em squads.' },
                { title: '05 · PACC Alinhamento Executivo', path: 'downloads/lideranca/05_PACC_Alinhamento_Executivo.png', ext: 'png', size: '53 KB', tag: 'Executivo', desc: 'Canvas para pactuar patrocínio, métricas e governança com a diretoria.', when: 'Abertura de transformações ágeis com C-Level.' },
                { title: '06 · PACC Assessment Talent Canvas', path: 'downloads/lideranca/06_PACC_Assessment_Talent_Canvas.png', ext: 'png', size: '46 KB', tag: 'PDI & Coaching', desc: 'Canvas de desenvolvimento individual (fortalezas, gaps e próximos passos de carreira).', when: 'Sessões 1:1 de coaching e ciclos de PDI.' },
                { title: 'Assessment Modern Agile (Planilha)', path: 'downloads/lideranca/Assessment_Modern_Agile.xlsx', ext: 'xlsx', size: '1,1 MB', tag: 'Modern Agile', desc: 'Planilha completa para medir os 4 princípios do Modern Agile em times e lideranças.', when: 'Diagnóstico cultural trimestral de segurança e valor.' },
                { title: 'Regras RTE — Agilidade em Escala', path: 'downloads/lideranca/Regras_RTE_Agilidade_Escala.xlsx', ext: 'xlsx', size: '243 KB', tag: 'Escala / RTE', desc: 'Guia estruturado em planilha de práticas, cadências e governança para Release Train Engineers.', when: 'Coordenação de múltiplas squads e PI/QBR Planning.' },
                { title: 'PACC — Painéis de Autoconhecimento', path: 'downloads/lideranca/PACC_Autoconhecimento_Paineis.pdf', ext: 'pdf', size: '127 KB', tag: 'Coaching', desc: 'Guia prático de consolidação de autoconhecimento para líderes e Agile Coaches.', when: 'Jornadas de desenvolvimento de liderança servidora.' }
            ]
        },

        'gestao-hibrida-view': {
            title: 'Kit Requisitos, ROAM Board & Gestão Híbrida',
            subtitle: 'Planilhas comparativas de Engenharia de Requisitos × Ágil, Template ROAM Board em 4 Etapas e Playbook para Infra, Telecom e Segurança.',
            items: [
                { title: 'Comparativo: Engenharia de Requisitos (RUP/UC) × Ágil', path: 'downloads/hibrido/Comparativo_Engenharia_Requisitos_x_Agil.xlsx', ext: 'xlsx', size: '5 KB', tag: 'Requisitos', desc: 'Tabela comparativa prática usando cenário real de eSocial entre Engenharia de Requisitos e Épicos/Features/Stories.', when: 'Treinamentos de transição para analistas de negócio e PMO.' },
                { title: 'Template ROAM Board (4 Etapas de Risco)', path: 'downloads/hibrido/Template_ROAM_Board_4_Etapas.xlsx', ext: 'xlsx', size: '12 KB', tag: 'ROAM Board', desc: 'Planilha editável e limpa para classificar riscos em Resolved, Owned, Accepted e Mitigated.', when: 'PI Planning, Inceptions e comitês executivos de risco.' },
                { title: 'Programa de Capacitação Ágil: Infra, Telecom & Segurança', path: 'downloads/hibrido/Programa_Agilidade_Infra_Telecom_Seguranca.pdf', ext: 'pdf', size: '341 KB', tag: 'Infra & Sec', desc: 'Roteiro completo de adoção de Kanban, Classes de Serviço e ITIL v4 em times operacionais.', when: 'Transformação ágil de equipes de infraestrutura e segurança.' },
                { title: '4 Passos para Resolver Problemas Complexos em Projetos', path: 'downloads/hibrido/4_Passos_Resolver_Problemas_Complexos.pdf', ext: 'pdf', size: '1,1 MB', tag: 'Resolução', desc: 'Guia prático de abordagem sistêmica para destravar projetos corporativos complexos.', when: 'Diagnóstico e turnaround de projetos críticos.' }
            ]
        },

        'hub-workshops-view': {
            title: 'Kit Completo dos 4 Workshops Autorais & Inception',
            subtitle: 'Decks completos em PDF/PPTX e Caderno do Facilitador prontos para apresentar ou adaptar para sua empresa.',
            items: [
                { title: 'Workshop: O Papel do Agilista (Deck Completo)', path: 'downloads/workshops/Workshop_O_Papel_do_Agilista.pdf', ext: 'pdf', size: '1,2 MB', tag: 'Agilista', desc: 'Apresentação completa v67 desmistificando o papel estratégico do Agile Master / Agile Coach.', when: 'Alinhamento de expectativas com squads, POs e gestores.' },
                { title: 'Workshop: Cadências Ágeis (Deck Completo)', path: 'downloads/workshops/Workshop_Agilista_Cadencias.pdf', ext: 'pdf', size: '2,0 MB', tag: 'Cadências', desc: 'Apresentação v9 cobrindo propósito, entradas, saídas e faxina de reuniões nas squads.', when: 'Reestruturação de ritos e combate ao excesso de reuniões.' },
                { title: 'Workshop: Gestão Visual na Prática (Deck)', path: 'downloads/workshops/Workshop_Gestao_Visual.pdf', ext: 'pdf', size: '1,9 MB', tag: 'Gestão Visual', desc: 'Slides completos sobre design de quadros claros, sinalização de bloqueios, aging e WIP.', when: 'Workshops de evolução de quadros Jira, TFS ou Miro.' },
                { title: 'Caderno do Facilitador — Inception', path: 'downloads/workshops/Caderno_do_Facilitador_Inception.pdf', ext: 'pdf', size: '562 KB', tag: 'Inception', desc: 'Guia passo a passo do facilitador cobrindo preparação, dinâmicas, timing e fechamento de MVP.', when: 'Preparação e condução ao vivo de Inceptions.' },
                { title: 'Deck: Como Facilitar uma Inception', path: 'downloads/workshops/Deck_Facilitar_Inception.pdf', ext: 'pdf', size: '686 KB', tag: 'Inception', desc: 'Slides visuais de apoio para conduzir participantes pelas etapas da Inception.', when: 'Abertura e facilitação de sessões de Concepção/MVP.' },
                { title: 'Apresentação Editável: Transformação Ágil (PPTX)', path: 'downloads/workshops/Apresentacao_Transformacao_Agil.pptx', ext: 'pptx', size: '1,7 MB', tag: 'Editável PPTX', desc: 'Deck PowerPoint 100% editável sobre cultura, pilares e jornada de Transformação Ágil.', when: 'Palestras executivas e treinamentos corporativos.' }
            ]
        },

        'discovery-ia-view': {
            title: 'Kit Completo Flow Mastermind — Discovery de IA & Automação',
            subtitle: 'Os 4 materiais oficiais da pasta Mastermind/discovery (Planilha Template 11 abas, Exemplo Preenchido 20 abas, Guia do Consultor 48 págs e Deck Interativo HTML).',
            items: [
                { title: 'Planilha Template — Discovery de IA (11 abas)', path: 'contexto/discovery/discovery-ia-template.xlsx', ext: 'xlsx', size: '150 KB', tag: 'Template XLSX', desc: 'Planilha em branco com Capa, Checklist, Ficha da Área, Roteiro 2h, Processos, Inventário, Sistemas e Dados, Oportunidades, Priorização e Resumo.', when: 'Início de cada entrevista/workshop de Discovery de IA em uma nova área.' },
                { title: 'Planilha Exemplo Preenchido — 10 Áreas Reais (20 abas)', path: 'contexto/discovery/discovery-ia-exemplo-preenchido.xlsx', ext: 'xlsx', size: '237 KB', tag: 'Exemplo Real', desc: 'Modelo 100% preenchido com roteiros completos para Fiscal, Financeiro, Compras, Logística, RH, Loja, Prevenção, Marketing, SAC e Pricing.', when: 'Referência prática para calibrar perguntas, pontuação de impacto e priorização.' },
                { title: 'Guia do Consultor — Discovery de IA (48 páginas)', path: 'contexto/discovery/guia-do-consultor-discovery-ia.pdf', ext: 'pdf', size: '857 KB', tag: 'Guia Oficial PDF', desc: 'Playbook completo de campo para consultores conduzirem o Discovery de IA do diagnóstico ao roadmap executivo.', when: 'Preparação antes de facilitar workshops de Discovery com diretoria e operação.' },
                { title: 'Apresentação Interativa — Discovery que Vira Projeto', path: 'contexto/discovery_que_vira_projeto.html', ext: 'html', size: '4,1 MB', tag: 'Deck HTML', desc: 'Deck interativo oficial Flow Mastermind para apresentar a metodologia completa de Discovery de IA & Automação.', when: 'Abertura de workshops, reuniões comerciais e alinhamento executivo.' }
            ]
        },

        'construindo-sites-view': {
            title: 'Kit Completo — Construindo Sites com Claude Code (Barro Vivo)',
            subtitle: 'PDFs oficiais, modelos prontos para clientes reais (.md/.pdf) e links diretos do Drive para o Guia das 23 Aulas (27 MB), Gabarito (.zip) e banco de 17 fotos CC0 + 10 logos.',
            items: [
                { title: 'Checklist de Lançamento (56 Itens em 11 Blocos)', path: 'downloads/construindo-sites/checklist-de-lancamento.pdf', ext: 'pdf', size: '344 KB', tag: 'Go-Live PDF', desc: 'Checklist com caixinhas cobrindo conteúdo, 390px, acessibilidade AA, SEO, LGPD, HTTPS, Search Console e entrega.', when: 'Antes de publicar qualquer site em produção.' },
                { title: 'Guia de Marca — Ateliê Barro Vivo (4 págs)', path: 'downloads/construindo-sites/guia-de-marca-barro-vivo.pdf', ext: 'pdf', size: '1,5 MB', tag: 'Brandbook PDF', desc: 'Exemplo completo de identidade visual: 7 cores HEX com contraste, fontes, tom de voz e regras de fotografia.', when: 'Referência prática para travar marca no CLAUDE.md.' },
                { title: 'Briefing Original — Ateliê Barro Vivo (3 págs)', path: 'downloads/construindo-sites/briefing-barro-vivo.pdf', ext: 'pdf', size: '304 KB', tag: 'Briefing PDF', desc: 'Briefing enviado pela cliente fictícia Lúcia Tavares para exercício de organização e checagem de contradições.', when: 'Prática da Aula 03 cruzando PDF + transcrição + WhatsApp.' },
                { title: 'CLAUDE-modelo.md — Template Pronto p/ Sites', path: 'downloads/construindo-sites/CLAUDE-modelo.md', ext: 'md', size: '3 KB', tag: 'Template MD', desc: 'Template enxuto de CLAUDE.md com stack, dados centralizados, paleta travada, regras AA/390px e DoD.', when: 'Início de qualquer novo projeto de site no Claude Code.' },
                { title: 'briefing-modelo.md — Roteiro de 29 Perguntas', path: 'downloads/construindo-sites/briefing-modelo.md', ext: 'md', size: '4 KB', tag: 'Roteiro MD', desc: 'Roteiro de reunião de 30–45 min em 9 blocos + prompt pós-reunião para o Claude achar lacunas e contradições.', when: 'Primeira reunião de alinhamento com cliente real.' },
                { title: 'contrato-e-entrega.md — Termo, Acessos & Manutenção', path: 'downloads/construindo-sites/contrato-e-entrega.md', ext: 'md', size: '4 KB', tag: 'Entrega MD', desc: 'Modelo de termo de entrega, tabela de acessos no nome do cliente, regras de mudança e manutenção mensal.', when: 'Fechamento e entrega oficial do site ao cliente.' },
                { title: 'Guia do Aluno Completo — 23 Aulas (PDF 27,4 MB)', driveUrl: 'https://drive.google.com/file/d/1HMZkHQwq7YvzJ-sm2unLJH7sEQOJUez-/view', ext: 'pdf', size: '27,4 MB', tag: 'Drive · 23 Aulas', desc: 'Todos os passos numerados das 23 aulas com prompts prontos para copiar e resultado esperado de cada etapa.', when: 'Acompanhamento completo passo a passo do curso.' },
                { title: 'Gabarito Pronto com Git Tags (barro-vivo-gabarito.zip)', driveUrl: 'https://drive.google.com/file/d/1K5V-7_3y6VQVCuhdhPVz0blmsMZE9m6e/view', ext: 'zip', size: '5,8 MB', tag: 'Drive · Gabarito', desc: 'Site completo do Ateliê Barro Vivo com uma Git Tag para cada etapa do curso para comparar seu avanço.', when: 'Conferência e comparação quando travar em alguma aula.' },
                { title: 'Pasta Completa no Drive (17 Fotos CC0 + 10 Logos SVG/PNG)', driveUrl: 'https://drive.google.com/drive/folders/1X_-i8KG5Ul3y7txUK8-kLS8JHYhzcS7H', ext: 'folder', size: '37 MB', tag: 'Drive · Kit Full', desc: 'Acesso direto à pasta oficial com todas as 17 fotos CC0 da Aula 05, 10 versões do logo e arquivos originais.', when: 'Download dos assets visuais de fotografia e logotipos.' }
            ]
        }
    };
})();
