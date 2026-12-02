# 03. Refinamento de Backlog, Histórias, INVEST, BDD, DoR & DoD

> Roteiro de Refinamento, 3C's, INVEST, User Story vs. Work Item, Improvement/Job/Technical Story, Use Case, Bugs, Critérios, BDD, Gherkin, Protótipo, Granularidade, Azure DevOps, DoR e DoD.

---

**Blocos consolidados do board Miro (`Oraculo Praticioner`):** 121


## 📌 Copy of Dor

- DOR
O Definition of Ready (DoR) garante a qualidade de uma história, épico, tarefa, sprint ou produto para que o trabalho possa ser iniciado. Você vai notar que irei utilizar DoR apenas para o conceito de história, mas o conceito é o mesmo para épico, tarefa, sprint ou DoR de um produto. O uso do DoR não é restrito ao framework Scrum, ele pode ser utilizado também no Kanban e outras metodologias ágeis. Exemplo 1: Equipe Front-End – História XYZ Protótipo de alta fidelidade pronto e validado com o usuário.Protótipo de alta fidelidade pronto e entregue para devs.Protótipo de acessibilidade pronto e entregue para devs.Todas histórias refinadas pelo time de desenvolvimento.Todas histórias estimadas pelo time de desenvolvimento.Todas as APIs prontas e validadas pelo time. Exemplo 2: Produto Open Banking As histórias devem estar escritas utilizando o modelo INVEST.Todas histórias refinadas.Possuir massa para testes.APIs dos parceiros prontas e validadas, que iremos utilizar na jornada X.Arquitetura desenhada.Ambientes de desenvolvimento pronto e devs com acesso.Ambiente de homologação pronto. | https://www.zup.com.br/blog/scrum-conceitos-e-como-aplicar, https://www.zup.com.br/blog/o-que-e-kanban, http://en.wikipedia.org/wiki/INVEST_%28mnemonic%29

- Todas as US devem ter protótipo
- Ao menos 3 critérios de aceite devem ser escritos
- Todos os critérios devem ter ao menos 1 cenário descrito
Descrição clara do item do backlog: A descrição do item do backlog deve ser clara e compreensível por toda a equipe.Critérios de aceitação definidos: Critérios de aceitação claros e bem definidos devem ser estabelecidos para que a equipe possa entender exatamente o que deve ser entregue.Estimativa de tamanho: A equipe deve ter uma ideia clara do tamanho do item do backlog para que possa planejar adequadamente.Priorização definida: O item do backlog deve ser priorizado para garantir que a equipe esteja trabalhando nas coisas certas no momento certo.Dependências identificadas: Qualquer dependência do item do backlog deve ser identificada antes que a equipe possa começar a trabalhar nele.Recursos disponíveis: A equipe deve ter os recursos necessários para concluir o item do backlog, como acesso a hardware ou software específico.Aprovações necessárias obtidas: Quaisquer aprovações necessárias para concluir o item do backlog devem ser obtidas antes que a equipe possa começar a trabalhar nele.

- User story refinada
- Minimamente ter ao menos wireframes na planning (idealmente layouts finais)
- Que não haja nenhum impedimento de fornecedor externo (sem verba)
- Os QAs precisam providenciar os BDDs antes da planning


## 📌 Copy of DOD

- DOD
Definition of Done, também conhecida por DoD, em português, significa definição de feito. É um artefato usado para garantir a qualidade do produto desenvolvido. Essa definição é um acordo aplicável a todas as histórias dos usuários, com o intuito de auxiliar na definição dos pontos necessários para que uma tarefa seja classificada como concluída. Tal acordo pode ser considerado genérico, pois não existe uma regra oficial dos pontos que ele deve abordar. Cada time é responsável por desenvolver a sua definição de pronto segundo as particularidades de cada produto, seu projeto e as necessidade dos usuários Exemplos de Definition of Done Agora que você já sabe o que é Definition of Done, a pergunta que pode surgir é: mas como eu coloco isso em prática com o meu time? Como já foi falado, não existe uma regra. O DoD pode variar de acordo com a decisão do time e especificidades do projeto. Mas é possível citar alguns exemplos genéricos que são eficientes: Testes unitários validados;Testes funcionais aprovados;Média em ambiente;Automação;Critérios de aceite contemplados;Códigos revisados;Product Owner aceita a história.Função liga e desliga implementadaDisfunções no codigoPair ProgrammingTeste cruzadoAprovado no Sonar | https://www.objective.com.br/insights/automacao-de-testes-um-pouco-da-nossa-historia/

- Todos os cenários devem ser automatizados
- 100% dos cenários devem passar nos testes
- Deve ser entregue no ambiente de produção
- Função de liga e desliga
- Entrega significa em ambiente de produção
- Não é considerado entregue, se não atender as regras de segurança da empresa
- Pipelines automatizados (disfunções no código, disfunções de padrões e também rodar o SONAR)
- Liga/desliga da funcionalidade em produção
- Testes automatizados prontos (Evidência)


## 📌 DoR

- Lista de Ingredientes com quantidade adequada para 3kg
- Orientações/ Dicas de Preparo e melhores utensílios
- Fontes pesquisadas
- Pesquisa em sites buscadores/ Google
- Fotos de Bolos
- DoD
- Chamada para ação/ título
- Texto revisado (ortografia)
- Publicação em Sites de Culinária
- Conter uma foto ilustrativa


## 📌 COMUNIDADE RELACIONAMENTO

- Pessoa | Capacidade Diária | Capacidade Semanal | Observação
- Everton
- Francisco
- Gisele
- CAPACIDADE COMUNIDADE
- RERUM (FORNECEDOR)
- André Barroncas
- Carlos Eduardo
- Katyele
- Sérgio Medeiros
- CAPACIDADE FORNECEDOR
- Troca de informações.
- Produto / Serviço:
- Data:
- 👨‍🏫
- Perfil: [Comunidade/Agilista/Outro]
- O que a gente tem o que o time trabalha, com bugs, melhorias? outros itens
- De onde vem as demandas? são clientes internos externos,?
- Qual nossa capacidade, nossa taxa de entrega?
- Quais as demandas existentes no processo? Quem solicita? Qual a frequência? Qual o volume?
- 4. Análise da Demanda
1- A quem (clientes) o time atende? 2- Quem são os envolvidos na entrega? 3- Qual o propósito do serviço? 4- O que define se houve sucesso na realização do serviço?

Quanto tempo uma demanda demora para ser entregue? Existem gargalos? Onde o fluxo trava? Quanto você entrega por período (Mês, Semana, Sprint, etc) Não se preocupe em ter números extremamente precisos

- 1. Propósito
- 3. Análise da Capacidade
- Tipo de demanda
- De onde vem?
- Quem recebe?
- Taxa de entrada
- Natureza da demanda
- SLA / Expectativa de entrega
- 1- Comunidades Diretorias de Áreas de Negócio (DTA, ???) Sistemas integrados/incorporados ao SINtegre
- 2- Comunidade de Relacionamento (Everton, Gisele e Francisco) Fornecedor RERUM ( 4 devs)
- Lider ou qualquer oessia da comunidade
- Planejada ou não planejada
- PESSOAS
- Tempo de produção da demanda?
- Gargalos identificados?
- Quanto entrega por Sprint?
- Capacidade Time X Entregas Realizadas
- Sistema de pedidos ou melhorias
- DEMANDAS
- 2. Diagnóstico aberto
- Se você pudesse melhorar/alterar algo, o que seria ou por onde começaria?
- O que tem de melhor por aqui?
- O que não nos ajuda muito por aqui?
- O que mais faz falta por aqui?
- O que tornaria nosso ambiente ideal
'- O que incomoda quando olhamos hoje para o serviço/produto/projeto do Time? - O que você sente falta? - Existe algo que você é cobrado e não consegue fazer/entregar bem? - Existe alguma dependência que dificulta a execução? - Existe alguma influência externa que dificulta a execução?'

- 5. Classes de serviço
- Quais demandas possuem um risco diferente das outras? Existem itens urgentes? Existem itens com prazo?
- 6. Cadências
- 7. Detalhes, acordos e políticas
Existem políticas? Porque elas existem? Quais problemas elas resolvem (ou buscam resolver)? São explícitas ou implícitas? Gatekeepers, acordos de transição ou especificação como (DoR) e de conclusão como (DoD)?

- Quais são as cadências e ciclos de feedback ? Qual é a frequência de cada uma, e quais são os pontos importantes?
- URGENTE
- Precisam ser desenvolvidas e entregues o mais breve, pois causam grandes impactos em pouco tempo.
- DATA FIXA
- Precisam ser entregues até uma data fixa, geralmente relacionadas a um contexto de situação sazonal ou eventual.
- PADRÃO
- Demandas que o time irá trabalhar quando não houver outras demandas com maior urgência.
- INTANGÍVEL
- O impacto é difícil de ser mensurado em um primeiro momento. Porém, com o passar do tempo, causará impacto negativo.
- OUTRO
- ????
- 8. Modelar o fluxo
- Como funciona o fluxo de demandas? Desenhe o workflow. Comece simples. Foque em mapear o fluxo atual ao invés de corrigi-lo
- Upstream (preparação/refinamento)
- Downstream (desenvolvimento/entrega)


## 📌 Se sim, quais são suas principais dores ?

- Conflito de agendas
- Conseguir se dividir em tempos de crises.
- Não dou atenção para todos, faço todas as cerimonias juntas
- Remarcação de agenda
- Colocar em prática o plano de ação
- Tempo para dar atenção como se queria
- Entender do negócio dos diferentes times
- no emprego atual ainda vou descobrir assumindo dois times, no anterior era bem tranquilo os 3. Jaque
- Tempo limitado para ajudar o time
- 5 dailys por dia
- Muitas reuniões (conflito de agenda)
- Conflito para marcar agenda de Retrospectivas
- Realidade de cada time muito diferente
- Tirar métricas por time pois estão no mesmo board <> raia
- Sempre pensar em um quebra gelo diferente para as retros
- Limitar o WIP pois estão no mesmo board
- Várias cerimônias
- Time com perfis bastante diferente
- Muitos times e acabo não conseguindo dar a atenção que eu gostaria
- Entender sobre as dependências dos times
- Lidar com pessoas quando o assunto é conflito
- Plano de ação
- Negócio bastante distintos entre squads


## 📌 time a

- 42 funcionalidades
- Cadastro de Produto
- Cadastro de Fornecedor
- Cliente
- analista
- Devs
- gerente
- Problema
- Implementar 42 funcionalidades
- semana 1
- Entregaram 48 funcionalidades
- semana 12 (após 90 dias)


## 📌 time B

- time a
- lead time médio - 11 dias baixa probabilidade de bugs trabalho colaborativo proximidade com o cliente problema-solução encaixado perfeitamente (feedback)
- lead time - 90 dias Alta probabilidade de bugs baixa cumplicidade dos membros com o resultado Alta probabilidade de ajustes


## 📌 Roteiro base para um bom refinamento

1) PO deve trazer as user stories priorizadas e com critérios de aceite prontos. 2) sempre que possível o po deve trazer wireframes de baixo nível para que todos possam melhor visualizar as telas e comportamentos. Esses wireframes podem ser previamente construídos com algum ui design. 3) o po deve apresentar as user stories ao time E explicar os critérios de aceite bem como os wireframes. 4) Abre-se então um espaço para o time perguntar e levantar questões técnicas e funcionais sobre cada user story. 5) A entrega final é o entendimento sobre cada user story refinada com o time e o Dod e dor CONSTRUÍDOS EM CONJUNTO.

- Você torna o time em robôs ?
- Lean
- Não DESPERDIÇAR O QUE ? TEMPO ???
- Refinamento funcional
- O QUE ?
- Refinamento técnico
- COMO?


## 📌 Épico - Cadastros

- Épico - Login
- Épico - Home
- Épico - Ofertas
- Épico - Play de conteúdo
- Épico - Cancelamento
- Épico - Assinatura
- Épico - Pagamento
- Épico - Sugestão de conteúdo
- Épico - Controle parental
- Feature - Cadastro com redes sociais
- Feature - Cadastro de séries
- Feature - Área não logada
- Feature - Área logada
- Feature - Oferta filmes
- Feature - Termos de uso
- Feature - Cancelamento (Pró-rata)
- Feature - Compra de conteúdo avulso
- Feature - Compra de conteúdos de parceiros
- Feature - Play de filmes
- Feature - Play de séries
- Feature - Oferta séries
- Feature - Oferta combo (filmes + parceiros)
- Feature - Pagamento dos parceiros
- Feature - Controle dos pais
- Feature - Pin para compra de conteúdos
- Feature - Carrosel séries
- Feature - Carrosel parceiros
- Feature - Carrosel continuar assistindo
- Feature - Carrosel ao vivo
- Feature - Cadastro de parceiros
- Feature - Cadastro de filmes
- Feature - Pagamento por cartão de crédito
- Feature - Bloqueio por tipo de conteúdos
- Feautre - Customização de interface para kids
- Feature - Pacote com recorrência mensal
- Feature - Play de conteúdos de parceiros
- Feature - Play Conteúdo ao vivo
- Feature - Login por biometria
- Feature - Login por redes sociais
- Feature - Conteúdos pagos
- Feature - Oferta ao vivo (Canais TV)
- Feature - Sugeridos para você
- Feature - Carrosel novidades na plataforma
- Feature - Carrosel filmes
- Feature - Oferta combo (filmes + séries)
- Feature - Oferta combo (Séries + parceiros)
- Feature - Cadastro com CPF/email
- Feature - Login por cpf/email
- Feature - Play conteúdos free
- Feature - Conteúdos free
- Feature - Pagamento na fatura do cliente
- US


## 📌 Quebra das atividades

- Computador com internet para pesquisas
- Bibliografias ou sites de buscas (referências)
- Acervo de fotos de bolos


## 📌 Sprint 1

- Cadastro de Usuário
- Cadastro de Produto
- Cadastro de fornecedor
- Cadastro de Clientes
- INPUT
- DESPERDÍCIO
- 1 definir VALOR
- VALOR
- 2 mapear cadeia de VALOR
- GESTÃO VISUAL
- Cadeia de valor - etanol
- Preparação do solo
- Plantio da cana
- Crescimento
- Venda no posto
- Pós Venda
- PARTE DE UMA CADEIA DE VALOR
- Backlog
- Análise
- Ag Dev
- Dev
- Ag Teste
- Teste
- Ag Atualização
- Pronto
- TRABALHO
- FILA


## 📌 KAIZEN

- Cultura da Empresa
- Mindset Da Gestão
- Gerencia com ações topdown
- Porque devemos fazer KAIZEN?
- SERMOS MAIS COMPETITIVOS
- DIMINUIR CUSTO
- LUCRAR MAIS
- Entender que sempre há o que ser melhorado/aperfeiçoado
- 7 tipos de desperdício
- desmerecimento do operacional a chegar gerar sindrome de impostor
- Desperdício é tudo que consome recursos, mas não agrega valor ao cliente
- Produção em excesso
- Espera
- Processamento desnecessário
- Estoque
- Transporte
- Movimentação
- Correção
- Criatividade dos colaboradores


## 📌 Como você administra dependências ?

- Fazendo uma rastreabilidade pelo Jira. Exemplo: Roadmap
- temos reuniões semanais com os rte para sanar dependências
- Temos reuniões com os lideres, e colocamos as principais dependências. Resulta tarefas no Azure
- alinhamentos em reuniões gravadas dependendo da necessidade
- Constante fup para o processo não se perder
- Dependências do time - via board (azure) Abro issue
- Dependências com outras áreas da empresa - visível no trello
- Via board no Azure
- Alinhamento nas arts syncs
- Quando tem dependencia, o card fica bloqueado e qual a razão
- Na inception já é mapeada algumas dependencias previstas
- alinhamentos realizados no painel de time (board)
- Program board no Miro
- estávamos iniciando o mapeamento pelo azure
- Trabalhando com cliente temos muitas dependencias
- Dashboard no Azure
- Board no miro alinhado na PI Planning


## 📌 Como você administra suas múltiplas demandas hoje ?

- Bloco de notas :(
- Confluence do time
- Microsoft to do /Azure /Agenda do Teams
- Impedimentos todos no trello por prioridade (visível para todos)
- Confluence
- Miro
- RTC Kaizen
- Deixo visível no Miro um board para cada time e revisito em alguns momentos nas dailies
- Anotações em cada daily do que falamos que vai ser feito para resolver o impedimento
- miro azure
- Coloco tudo no Azure. Desde o plano de ação da Retro, como as atividades diárias.
- Plano de ação no Azure
- Caderno com marcadores por cores
- Board no MIRO


## 📌 Frame 2

- Zona de descarte
- Épico
- Hipótese
- Validação inicial com os stakeholders
- Não houve validação com stakeholders
- Validação de negócio
- Não houve validação de negócio
- Desperdício
- Viabilidade técnica e funcional na construção dessa hipótese para produto
- Não houve viabilidade técnica ou funcional na construção da hipótese
- $$$$$$$$ Tempo E etc
- DESCARTE
- Baixa fidelidade das telas
- Telas e protótipos reais
- Vai gerar desmotivação dos profissionais
- Não tivesse aprovação ?!


## 📌 Épico

- Feature
- User Story
- Critérios de Aceite
- DoR
- DoD


## 📌 User Story 1

- Como Co-founder da api ágil, preciso de um texto que divulgue como a comunidade tem ajudado as pessoas para que eu posso o ter divulgado
- User Story 2
- Como Co-founder da api ágil, preciso de imagens que retratem o texto de depoimentos sobre a comunidade para que eu posso as ter divulgadas
- Artigo com depoimentos de como a api ágil tem transformado a vida das pessoas e ajudado na caminhada da agilidade
- Critérios de Aceite
- Texto deve possuir uma introdução sobre a api ágil
- Deve possuir 6 relatos sobre a transformação na caminhada dos agilistas
- Deve possuir exatamente 1000 caracteres
- A letra deve ser a Georgia
- Precisam ser duas imagens
- Time A
TEXTO, Texto, Texto,TEXTO, Texto, Texto,TEXTO, Texto, Texto,TEXTO, Texto, Texto,TEXTO, Texto, Texto,TEXTO, Texto, Texto,TEXTO, Texto, Texto,TEXTO, Texto, Texto,TEXTO, Texto, Texto,TEXTO, Texto, Texto,TEXTO, Texto, Texto,TEXTO, Texto, Texto,TEXTO, Texto, Texto,TEXTO, Texto, Texto,TEXTO, Texto, Texto,TEXTO, Texto, Texto,TEXTO, Texto, Texto,TEXTO, Texto, Texto,TEXTO, Texto, Texto,TEXTO, Texto, Texto,TEXTO, Texto, Texto,



## 📌 DoR (Definition of Ready)

- DoD (Definition of Done)
- Critérios de Aceite
exemplo do cotidiano: lavando a roupa suja Aqui em casa lavar a roupa significa: 1) Recolher a roupa suja do cesto; 2) Lavar e secar; 3) PEgar a roupa seca e dobrar; 4) Por fim deixar separadas (em pilhas) por dono em cima da cama de casal.

Definição de entrega acordada: é também um acordo feito entre o time scrum aplicado a todas as user stories com o objetivo de que todos tenham o mesmo entendimento do que significa algo pronto para ser entregue. Seria basicamente uma lista de verificação das atividades necessárias para que um incremento de software, por exemplo, seja considerado como completo.

critérios de aceite: É uma lista de critérios que precisam ser alcançados para que a User Story atenda os requisitos do usuário e seja aceita pelo Product Owner. Os critérios de aceitação contém informações adicionais que não foram inseridas nas users stories para não poluir o corpo principal do texto.

exemplo do cotidiano: lavando a roupa suja A FUNÇÃO SECAR A ROUPA DEVE SEGUIR OS SEGUINTE CRITÉRIOS: 1) pOSIÇÃO DE CENTRÍFUGA EM 800 ROTAÇÕES; 2) 30 MINUTOS DE SECAGEM;

exemplo do cotidiano: lavando a roupa suja Aqui em casa para lavar a roupa, temos que verificar as seguintes coisas: 1) se temos sabão e amaciante; 2) se temos uma quantidade de exatos 3 kilos de roupa suja; 3) roupas devem possuir as mesmas tonalidades para serem lavadas juntas.

Definição de pronto para desenvolver: é um acordo entre o time scrum que deve ser aplicado para todas as user stories. Esse acordo ajuda ao time a entender se as user stories priorizadas possuem todas as informações e pré-requisitos necessários para serem desenvolvidas

- DoD (Miojo) Estar cozido (isso quer dizer cozinhando por 5 minutos) Adicionar o tempero ao término dos 5 minutos Utilizar sempre um PRATO FUNDO
- O sprint backlog CRESCE QUANDO MAIS É APRENDIDO


## 📌 Frame 1

- Atividades que ainda estão aguardando validação de produto para priorização do discovery.Repositório de melhorias e funcionalidades
- Validação do problemaDefinição proposta de valorDefinição de métricas
- Itens já refinados prontos para priorização de produto
- Priorização
- PrototipaçãoDefinição de fluxos
- Pré-refinamento
- Upstream
- Parking Lot
- Discovery
- UX
- Validação
- Refinamento
- Pronto pra começar
- Em dev
- Review
- Go live
- Follow up
- Concluído
- Conclusão do processo. Não tem mais ações de produto
- Coleta de resultadosDocumentação
- Habilitar TogglCronograma de lançamentoConfiguração de métricasComunicação
- Downstream


## 📌 DoD (Definition of Done)

- DoR (Definition of Ready)
Definação de entrega acordada: - Versão 1) a) Premissas das stories atendidas; b) Critérios de aceite descrito nas stories atendidos; c) Testes realizados (Quando Aplicável); d) Testes funcionais realizados no ambiente de QA; e) Bugs corrigidos (Quando Aplicável); f) Documentação criada e publicada na Wiki/Azure/Swagger/DocZ; g) Código-Fonte versionado; h) Critérios de geração de endpoints para monitoramento (Zabbix).

Definação de pronto para desenvolver: ( Versão 1) a) Layouts/Wireframes disponibilizados. (Quando aplicável); b) Critérios de Aceitação são claros e testáveis; c) Validada e Priorizada pelo PM/PO; d)Todas as dependências externas foram resolvidas (Bloqueio), se a dependência era em outra equipe/área ou em um fornecedor externo. (Quando aplicável); e) Pequena o suficiente para ser concluída durante em um PI; f) Os detalhes são suficientemente compreendidos.



## 📌 políticas explícitas

- Propósito
- planejar a entrega do resultado do downstream, o final do fluxo de trabalho
- Visa atingir o máximo de foco na conclusão do trabalho e solução de bloqueios e impedimentos
- Tem como propósito observar e rastrear o status do trabalho não do trabalhador
- A daily é uma reunião de coordenação e auto-organização
- Selecionar no backlog os itens a serem executados a seguir
- Quando necessário (risco)
- Todo dia
- 14:30h - 15h
- 15min 30min
- Frequencia / horarios
- Sob Demanda
- Segunda-feira as 9h
- Sexta-feira as 16h
- 30min 1h 2h
- Quem for importante para a demanda
- Todos Time
- Participantes
- Entre os participantes que irão trabalhar na demanda
- Todo time
- Compromisso de entrega de versão. Informações sobre problemas com a entrega e possíveis riscos para análise
- Compreensão de como melhor fluir o trabalho atual
- Qual o melhor movimento?
- Outcomes
- Seleção dos próximos itens a serem iniciados o refinamento e depois desenvolvimento
- Outcomes(resultado)
- daily
- Delivery Planning
- reabastecimento
- Pergunte para o CARD
- Ponto de compromisso
- Em intervalos regulares, o time reflete em como ficar mais efetivo, e então se ajustam e otimizam seu comportamento de acordo.
- Refletir sobre como a equipe gerencia seu trabalho e como eles podem melhorar
- Lista de desejo
- Análise da demanda
- Análise pronta
- Análise técnica
- Backlog do time
- Desenvolvimento
- Ag teste
- Teste
- Pronto
- 2 em 2 semanas (sexta-feira)
- 2h
- 16h-18h
- Existe algum card urgente?
- O que podemos finalizar hoje?
- Todos cards tem um dono?
- Existe algum card bloqueado? Como fazer para desbloquear ele?
- O que precisamos fazer para o card avançar?
- Todos que sejam necessários
- Tem algum card que podemos puxar agora?
- O que podemos atacar em conjunto?
- Tem alguém com muitos cards?
- Tem alguém fazendo algo que não está no board?
- Plano de ação para melhoria contínua
- service delivery review (Retrospctive)


## 📌 DoD (Definition of Done)

- DoR (Definition of Ready)


## 📌 Qual é o tamanho da fonte ?

- Épico - Cadastros
- Validar no SEFAZ se o CPF está ativo
- O campo de CPF e email deve estar preenchido
- Garantir que o CPF seja múltiplo de 11
- Não aceitar emails gratuitos (Consultar a área X da empresa que já existe o blacklist de emails)
- Qual é o tamanho? Qual é a cor ? Transparência ou haverá algum fundo?
- Feature - Cadastro com CPF/email
- Qual é a cor de background?
- Javascript pra validar o CPF e se está preenchido
- Máscara do CPF
- Frontend
- Como cliente eu quero utilizar meu CPF e email para me cadastrar na plataforma
- Critérios de Aceite
- O CPF deve ser validado
- Deve ser enviado um email de confirmação para o cliente
- Obrigatoriamente deve ser inserido o email e CPF
- 2 horas
- ESTIMAR = CHUTE
- Como descobrir a centralização dos CPF e EMAIL na tela de FullHD
- Como descobrir a centralização dos CPF e EMAIL na tela de 4k
- Em qual backend consultar sobre a blacklist ? É um serviço? É banco de dados?
- Garantir que o CPF é múltiplo de 11 por uma função XXXX
- Backend
- 4 horas
- Mensagem inválida em vermelho
- Escrever o BDD para validar o múltiplo de 11
- Como gerar o hexadecimal em CSS do azul escuro da tela
- Como cliente eu quero voltar da opção de cadastro para acessar o site da plataforma
- Ao aperta no voltar, deve mostrar novamente a área não-logada (site)
- Gravar o dados do usuário e exibir a mensagem XXXXXXXXX
- Voltar na tela de home não logada
- Itens funcionais (comportamentos)
- Itens técnicos


## 📌 Épico - Login

- Feature - Login por cpf/email
- Como cliente eu quero me logar na plataforma para ter acesso ao conteúdo
- Critérios de Aceite
- O cliente pode logar tanto por CPF quanto pelo email
- Como cliente eu quero recuperar minha senha para que eu volte a ter acesso a plataforma
- Deve ser informado o CPF do cliente e o email para recuperação será enviado para ele
- O cliente deve ser enviado para uma nova tela onde possa digitar sua nova senha
- Como cliente eu quero ter meu login salvo para que eu não precise digitar toda a vez que for acessar a plataforma
- O usuário deve ser salvo porém a senha não.
- Validação de CPF
- Itens funcionais (comportamentos)


## 📌 Frame 2

- Indiretos/Informados
- Diretos/Envolvidos
- RH
- Órgãos Públicos
- Dinheiro
- Depto Y
- Confiança
- Time
- DEVs
- SM
- Depto X
- Prefeitura
- Órgãos Reguladores
- Informação
- PO
- Gov. Estadual
- MKT
- PM
- Gov. Federal
- Poder
- CEO
- Plano de Comunicação


## 📌 Fluxo estratégico (Épicos)

- Follow-up
- Close/Done
- Backlog
- Análise de viabilidade da hipótese
- Priorização
- Descoberta
- Definição
- Ideação
- Validação
- Pronto para priorização do quarter
- Prototipação
- Handoff
- Geração de artefatosRefinamento Técnico Outcome: Documentação dos artefatosDocumentação Técnica
- Protótipo de alta fidelidadeNavegável Outcome: Protótipo de Alta fidelidade
- Validação InternaTeste de usuário Outcome: Documentação com validação interna + Validação de usuários (Se aplicável)
- Dinâmica de priorização em grupo. Outcome: Features priorizadas para o próximo quarter
- Geração de insightsDefinição do MVP Outcome: Aqui nascem as funcionalidades (Issue: Feature no Jira)
- Validação da hipóteseValidação com stakeholdersValiabilidade de business Obs: Nessa etapa será possível descartar caso não gere valor pro negócio.
- Discovery de produtoFase de pesquisa (Dinâmicas, entrevistas stakeholders ou entrevista em profundidade) Outcome: Documentação da pesquisa
- Formulário do épico no Jira
- Dinâmica de priorização do que estará no próximo quarter Dinâmica: Buy a epic game Outcome: Backlog do próximo quarter priorizado no upstream
- Construção de " Wireframe " baixa, médiaNavegável (quando necessário)Refinamento do Negócio + UX + Tech + Produto Outcome: Wireframes (baixo e médio)
- Geração de KPImétricas de acompanhamento Outcome: Dashboards, criação, validação e acompanhamento de OKR's
Campos para preencher Dor a ser resolvidaImpacto (mitigar churn, upsell etc)Como cliente resolve isso hojeÉ bug, melhoria ou GAP de regra de negócioSe relaciona com alguma demanda em andamento?EvidênciaGrau de urgência



## 📌 Feature - Play conteúdos free

- Épico - Play de conteúdo
- Como cliente quero dar play no conteúdo escolhido para o assistir
- Critérios de Aceite
- Como cliente eu quero pausar um conteúdo para que consiga continuar assistindo depois
- Como cliente eu quero ativas legendas para que posso entender as falas dos atores
- Como cliente eu quero escolher os idiomas disponíves para que eu possa mudá-los
- Como cliente eu quero navegar entre os tipos de conteúdos free para poder ver o que mais me interessa
- Itens funcionais (comportamentos)
- Itens técnicos


## 📌 Feature - Conteúdos free

- Épico - Home
- Como cliente eu quero acessar o conteúdo free para que eu possa assistir
- Critérios de Aceite
- Ao acessar a opção de conteúdos free, a listagem de Lançamentos deve vir selecionada
- Devem ser
- Como cliente eu quero visualizar os lançamentos para os assistir
- Como cliente eu quero buscar por qualquer título para o assistir
- Como cliente eu quero visualizar os conteúdos exclusivos para poder assinar
- Como cliente eu quero visualizar os conteúdos a la carte para poder comprar
- Itens funcionais (comportamentos)
- Itens técnicos


## 📌 Como cliente eu quero utilizar meu CPF e email para me cadastrar na plataformaComo cliente eu quero voltar da

- Suficientemente compreendido ?
- Wireframe/Layout ?
- TDD/BDD ?
- Dependências resolvidas?


## 📌 O que é impedimento pra você ?

- Pendencia de outra área
- Não conseguir avançar na atividade
- Falta de ambiente no cliente
- Problemas com usuários
- Demandas fora meta da Spint com urgência
- Muitas demandas poucos desenvolvedorees
- PO sem autonomia para priorizar o backlog
- Áreas administrativas com alta burocrácia
- Pendencia de segurança
- Não ter autonomia
- Documentação incompleta
- Não ter as informações necessárias para desenvolver suas tarefas
- burocracia (documentação)
- o coordenador de tecnologia (mas eu consigo quebrar esse bloqueio pq a empresa me da autonomia e o diretor cobra dos coordenadores)
- Falta de conhecimento com a ferramenta
- PO ausente nas duvidas dos times.
- demandas topdown
- gerencia não consulta equipe tecnica para discutir as demandas
- não ter dev. disponível para fazer a demanda a toque de caixa
- Não poder tomar decisões sobre o time
- prazo curto para fazer o produto e não ter tempo para contratar novos especialistas
- reuniões em excesso
- O time não querer abrir a câmera
- Não saber tecnicamente como fazer
- PO não sabe escrever uma US
- não ter processoas bem definidos
- gaps
- Falta de envolvimento de PO e RTE


## 📌 Como escalar os problemas ?

- Diretor Vice presidente Gerente senior Gerente executivo CEO CTO
- Estratégia
- Enterprise agile coach Agile transformation Head de agilidade
- Tática
- Coordenador Gerente Supervisor Encarregado
- Operacional


## 📌 políticas explícitas

- Não é possível melhorar algo que você não entende
- Apresentar como as coisas funcionam e como o trabalho é feito
- Políticas Explícitas no Kanban governam o comprometimento do time
- Onde estão os ambientes e acessos
- Exemplos de politicas
- Quem são os contatos do time
- Horários das cadências (encontros)
- Qual é a função de cada pessoa dentro do time
- Quais são as ferramentas que o time utiliza?
- DoD
- LT, Vazão, EF
- Qual é o endereço dos ambientes de DEV, TESTE, HML, PROD?
- DoR


## 📌 As pessoas estimam o seu trabalho e somente o seu trabalho Desenvolvedor estima desenvolvimentoAnalista estima

- CYCLE TIME
- Quantos itens o meu time entrega por período? Seman/mês/Quarter
- Tempo de Ciclo, uma parte do processo
- Organizar o trabalho, em vez das pessoas, torna tudo mais simples!
- Tipos de demanda
- Classes de serviço
- Policitas explicitas
- Padrões
- Métricas ( de fluxo)


## 📌 Como cliente eu quero utilizar meu CPF e email para me cadastrar na plataformaComo cliente eu quero voltar da

- Suficientemente compreendido ?
- Wireframe/Layout ?
- TDD/BDD ?
- Dependências resolvidas?


## 📌 Copy of Fluxo estratégico (Épicos)

- Backlog
- Análise de viabilidade da hipótese
- Priorização
- Descoberta
- Definição
- Ideação
- Validação
- Pronto para priorização do quarter
- Prototipação
- Handoff
- Follow-up
- Close/Done
- Formulário do épico no Jira


## 📌 Épico

- Feature
- US
- Critérios de Aceite
- Itens funcionais (comportamentos)
- Itens técnicos


## 📌 Épico - Login

- Feature - Login por cpf/email
- Critérios de Aceite
- O usuário deve ser salvo porém a senha não.
- Itens funcionais (comportamentos)
- Itens técnicos


## 📌 Épico - Cancelamento

- Como cliente eu quero cancelar facilmente minha assinatura para que eu nao seja mais membro da plataforma
- Critérios de Aceite
- Como cliente eu quero permanecer com acesso a plataforma até o final do ciclo para que eu ainda possa assitir aos conteudos
- Itens funcionais (comportamentos)
- Itens técnicos


## 📌 Épico - Pagamento

- Feature - Pagamento na fatura do cliente
- Como cliente eu quero poder visualizar minha fatura para entender o que está sendo cobrado
- Critérios de Aceite
- Como cliente eu quero poder pagar minha fatura via boleto para que eu renove minha assinatura
- Como cliente eu quero pagar minha fatura via cartão de crédito para que eu possa renovar minha assinatura
- Itens funcionais (comportamentos)
- Itens técnicos


## 📌 Épico

- Feature
- US
- Critérios de Aceite
- Itens funcionais (comportamentos)
- Itens técnicos


## 📌 Épico - Login

- Feature - Login por cpf/email
- Critérios de Aceite
- O usuário deve ser salvo porém a senha não.
- Itens funcionais (comportamentos)
- Itens técnicos


## 📌 upstream downstream

- DoR
- ponto de compromisso
- DoD


## 📌 DoR

- User story refinada
- DoD
- Entrega significa em ambiente de produção
- Testes automatizados prontos (Evidência)
- Liga/desliga da funcionalidade em produção
- Cliente x fornecedor (SM FAZ GESTÃO DE TUDO) GERENTE DE PROJETOS
- ENTREGA PESSOAS


## 📌 upstream downstream

- DoR
- ponto de compromisso


## 📌 upstream

- Taxa de descarte
- Aging
- Comprometo
- Lista de desejos
- Análise
- Refinamento Funcional
- Refinamento Técnico
- Pronto para Começar
- downstream
- Backlog
- Em andamento
- Em Testes
- Em Homologação
- Finalizado
- Bug


## 📌 Top

- Não senti abertura para falar e muita resistência dos devs
- Time e cliente participarem mais do processo de desenvolvimento
- Mudar de projeto
- Menos alteração de layout em todas as sprints, o time não esta fazendo algo funcional
- Consolidado dos problemas
- Retrabalho por causa do cliente
- O P.O da ONS
- O P.O não tem dominio do negocio
- Muitas trocas de prioridade durante o planejamento e sprint
- Histórias são alteradas na planning
- Carência em feedbacks, reconhecimento e acompanhamento das pessoas
- Falta de entendimento e refinamento do que precisa ser desenvolvido
- Dev desgastastado
- NG mais quer se comunicar


## 📌 SM

- Falta de massa de dados
- Infra
- Ambiente
- Sem VPN
- Bugs de outros produtos
- Aguardar demandas de terceiros
- Aprovação de outros times/áreas
- Dependências de time de dados
- Falta de especialista
- Escritas de estórias
- Arquitetura
- Bugs
- Melhorias


## 📌 Dor

- Todas as US devem ter protótipo
- User story refinada


## 📌 DOD

- Todos os cenários devem ser automatizados
- 100% dos cenários devem passar nos testes
- Deve ser entregue no ambiente de produção
- Função de liga e desliga
- Entrega significa em ambiente de produção
- Liga/desliga da funcionalidade em produção
- Testes automatizados prontos (Evidência)


## 📌 Colaboradores do Time

- Squad Regulatório/ORBI
- trouxe
- Vamos criar uma playlist?


## 📌 Cerimônia

- Refinamento
- Planejamento da Iteração
- Reunião Diária
- Review / Validação
- Retrospectiva


## 📌 Itajai

- Curitba
- NBA Colecionador de consoles Tenis de mesa
- Honestidade
- Moradia
- Hobbies
- Bionexo
- Meta
- Valores
- Proposito e descobrir pq a gente deve fazer uma planning
- Trabalho
- Respeito
- Domino
- Conheço
- Já ouvi falar
- Não conheço
- Traga uma foto que te representa
- Para termos um ambiente seguro respeitoso e saudável
- Claro Brasil
- Educação
- Conhecer toda as trilhas do mundo
- Nome + Papel
- Sidney (Nome + Papel)
- Metas
- Propósito
- Entendimento das necessidades
- Mais visão sobre o que precisa ser feito
- Alinhamento do time e área d negocio
- Inspecionar
- Informar impedimentos
- Confiança
- Comunicação
- Metricas
- Prioriza o backlog
- Informa os stakeholders sobre o produto
- Prioriza junto com o time
- Visão do produto
- Valida funcionalidade entregue
- Lidera a equipe
- Estima
- Não faz o papel do SM
- Dita o que o time faz
- Não diz como o time deve fazer
- Não delega
- Bacharel - Ciências da computação
- Segunda
- Terça
- Quarta
- Quinta
- Sexta
- Familia
- Amigos
- Semana 1
- Daily
- Planning
- Replicar agilidade pra vida
- Tira duvidas do time
- Scrum
- Trabalho em equipe
- Aprendizados
- Criatividade
- Compartilhamento de conhecimento
- Dinâmica
- Empatia
- Product Owner
- A cada 15 dias
- Seg 9:00
- terç a quinta da primeira semana
- Todos os dias da segunda semana
- 15 min
- Frequencia / horarios
- MBA - Gestão de serviços em TI
- Chefe de estado Débora
- Filho Davi
- Andressa
- Jonas
- Feedback
- Organização
- 1 por todos todos por 1
- Sinceridade
- Autonimia
- Pontualidade
- Allan
- Kanban
- Team scrum
- Participantes
- Faz...
- Não faz...
- Semana 2
- Refinamento Técnico
- Refinamento Funcional
- Review
- Safe
- Retro
- Meta da sprint
- US estimadas
- Listagem das tasks
- Outcomes
- Seu nome aqui: Débora
- Facilita
- Remove bloqueios
- coaching
- Cerimonias
- guardião do framework
- Não coda
- Não diz como
- Não é baba do time
- Não define framwork do desenvolvimento
- Não testa
- Não delega tarefas
- Nexus
- Deve existir...
- Ocorrências
- Não pontua story points
- Controla o timeboxe
- Fomenta o Scrum
- Fomenta evolução da equipe
- Não prioriza o backlog
- não estima
- Não faz métricas individuais
- não é chefe
- Agilista
- XP
- Criar o estatuto com os que mais apareceram
- Mentira
- Competição
- Falta de objetivo/proposito
- Desmmotivação
- Desrespeito
- Falta de colaboração
- Usar para reuniões de trabalho
- Product Discovery
- Usar para ausencias
- bullying
- Medo
- Egoismo
- Individualismo
- Usasr para cerimonias
- Lean Inception
- Desenvolve com autonomia e sustentabilidade
- Faz parte das decisões técnicas do projeto
- Ajuda o PO no refinamento
- Colabora com outros Devs
- Se compromete com a meta
- ajuda no DOD
- Altera prioridade
- Cancela sprint
- Cria historias
- Prioriza backlog
- Design Sprint
- Devs / UX
- M3.0
- Não Deve existir...
- Entendimento Tecnico
- Entendimento Funcional
- Manifesto do time yyyyyyy
- Dores
- No time _____ nossas reuniões sempre terão:
- O time esta muito disperso
- Ocorreram cenários em que pessoas foram sexistas
- Tem pessoas muito envergonhadas
- Semanal
- Quintas as 15:00 F
- Segundas as 15:00 T
- Camera Aberta
- Foco
- Abertura
- Escuta ativa
- Empatia, se alguém não esta bem deverá sinalizar
- QA
- PO + Devs
- SM
- Sugestões
- No time _____ nossas reuniões nunca terão:
- Criar o estatuto com os que mais apareceram no team building
- Recomendar a leitura por integrantes do time
- Leitura deverá ser feita em reuniões com muita dispersão ou ocorrências
- Discussões ou comentários Politicos
- Discussões ou comentários Religiosos
- Discussões ou comentários Sexistas
- Histórias prontas para codar
- Dor e Dod
- US refinadas que atendam o DOR
- No time _____ nossas ideias sempre Serão:
- Refinamento Técnico/ funcional
- Ouvidas sem julgamento
- Apresentados pontos positivos e negativos
- Escolhidas por votação
- No time _____ nossas decisões sempre Serão:
- Concensuais
- Votadas caso não haja consenso
- No time _____ nosso ambiente sempre Sera:
- Colaborativo
- Comunicativo


## 📌 Competências do time

- Competência | Altair Ferrari | Alex Santini | Bruno Diesel Teston | Henrique Fonseca | Felipe Guermandi | Maira Cristina | Priscila de Paula | Pulga
- Back-end: Plataforma Node.JS (JavaScript) com framework NestJS
- Back-end: PHP com framework Laravel e Slim framework
- Front-end: Framework Vue.JS (JavaScript)
- Front-end: Biblioteca React (JavaScript) com framework Nest.JS
- Front-end: Angular (JavaScript)
- RabbitMQ (Software de mensagens)
- PostgreSQL (Sistema gerenciador de banco de dados)
- MySQL Server (Sistema gerenciador de banco de dados)
- Git (Sistema de controle de versões)
- Escrita de testes automatizados (TDD, BDD, unitários, feature, integrados)
- CI/CD (continuous integration/continuous delivery) análise de etapas, mensagens, correções
- Docker (Criação e uso de ambientes isolados - container)
- Monitoramento de logs e observabilidade
- Desenvolvimento Mobile (Geral)
- Regra de negócio (Geral)
- Comunicação oral (Palestrar sobre assuntos)
- Treinamento / mentoria / criação de material
- Documentação de atividades / rotinas executadas
- Facilitação de cerimônias
- Rastreamento de erros
- Testes de caixa preta / tela (Criação de casos de teste)
- Testes de caixa branca / código
- Ferramentas de automação (Cypress, Selenium, Cucumber, etc)
- Escrita de requisitos de software RF (Requisitos Funcionais)
- Escrita de requisitos de software RNF (Requisitos não Funcionais / critérios)
- Métricas - Criação / leitura (Lead time / Cycle time / Throughput / etc)
- Kanban
- SCRUM
- Product Backlog Building
- eXtreme Programing (XP)
- Lean Inception
- Wireframming - Prototipação de baixa fidelidade (Adobe XD, Balsamic Mockups, Figma, etc)
- Design Thinking
- Truco


## 📌 Historias

- INvest
- Dor
- PDF´s e imagens de apoio


## 📌 New grid

- ATIVIDADES DO TIME﻿ | AGILE LEADER | PRODUCT OWNER | COORDENADOR DE ENGENHARIA | TECH LEAD | DEV TEAM | QA


## 📌 Roteiro base para um bom refinamento

- Você torna o time em robôs ?
- Lean
- Não DESPERDIÇAR O QUE ? TEMPO ???
- Refinamento funcional
- O QUE ?
- Refinamento técnico
- COMO?


## 📌 Épico - Login

- Épico -
- Épico - Home
- Feature -
- Feature - Cadastro com CPF/email
- Feature - Login por cpf/email
- Feature - Conteúdos free
- colocar exemplo
- US


## 📌 EAP

- Home da plataforma (Área não logada)
- Cadastro do usuário
- Login do usuário
- Sugestão de conteúdos
- Controle parental
- Play de conteúdos (Contratado)
- Play de conteúdos (free)
- Home da plataforma (Área logada)
- Ofertas de pacotes/conteúdos
- Compra de conteúdos (Assinatura)
- Pagamento
- Cancelamento da assinatura


## 📌 Estrutura Issue Type

- Épico
- Feature
- User Story
- Critérios de Aceite
- DoR
- DoD


## 📌 DoR

- User story refinada


## 📌 DoD

- Entrega significa em ambiente de produção
- Testes automatizados prontos (Evidência)
- Liga/desliga da funcionalidade em produção


## 📌 Qual é o tamanho da fonte ?

- Épico - Cadastros
- Feature - Cadastro com CPF/email
- Validar no SEFAZ se o CPF está ativo
- O campo de CPF e email deve estar preenchido
- Garantir que o CPF seja múltiplo de 11
- Critérios de Aceite
- O CPF deve ser validado
- Qual é a cor de background?
- CN1:
- Máscara do CPF
- Cenário cadastro com validação de dados
- Frontend
- 2 horas
- ESTIMAR = CHUTE
- BDD
- Backend
- Dado que
- seja informado o CPF "123456789"
- E que seja informado o email "marcos@gmail.com"
- 4 horas
- Mensagem inválida em vermelho
- Quando
- Cadastrar o cliente
- Escrever o BDD para validar o múltiplo de 11
- Então
- O cliente será cadastrado na plataforma
- Será enviado um e-mail com o texto "XXXXXX" para o email "marcos@gmail.com"
- Voltar na tela de home não logada
- Itens funcionais (comportamentos)
- Itens técnicos


## 📌 Épico -

- Protótipo aqui
- Feature -
- CN
- BDD
- Validação de CPF
- Itens funcionais (comportamentos)


## 📌 Feature - Play conteúdos free

- Épico - Play de conteúdo
- Critérios de Aceite
- Somente usuários cadastrados podem assistir os conteúdos
- Esquema do Cenário
- Dado que
- Existam os clientes: <cliente> com o e-mail: <email>
- E exista o seguinte conteúdo: <conteudo>
- Quando
- Assistir o conteúdo
- Então
- O conteúdo será exibido
- Exemplos
- '\| cliente \|'
- '\| email\|'
- '\| Marcos\|'
- '\| marcos@gmail.com\|'


## 📌 Épico - Login

- Feature - Login por cpf/email
- Critérios de Aceite
- Dado que
- Exista o cliente "Marcos" com o e-mail "marcos@gmailcom"
- Quando
- Efetuar o login
- Então
- O login será realizado com sucesso
- Exista o cliente "Marcos" com o e-mail "marcos@gmail.com"
- Recuperar a senha
- Será enviado um e-mail de recuperação de senha para o e-mail "marcos@gmail.com"
- E a situação do cliente "Marcos" será alterado para "Pendente Senha"


## 📌 Épico - Cadastros

- Épico - Login
- Épico - Home
- Épico - Ofertas
- Épico - Play de conteúdo
- Épico - Cancelamento
- Épico - Assinatura
- Épico - Pagamento
- Épico - Sugestão de conteúdo
- Épico - Controle parental
- Feature - Cadastro com redes sociais
- Feature - Cadastro de séries
- Feature - Oferta filmes
- Feature - Termos de uso
- Feature - Área não logada
- Feature - Área logada
- Feature - Oferta séries
- Feature - Oferta combo (filmes + parceiros)
- Feature - Play de filmes
- Feature - Play de séries
- Feature - Cancelamento (Pró-rata)
- Feature - Compra de conteúdo avulso
- Feature - Compra de conteúdos de parceiros
- Feature - Carrosel séries
- Feature - Carrosel parceiros
- Feature - Carrosel continuar assistindo
- Feature - Carrosel ao vivo
- Feature - Controle dos pais
- Feature - Pin para compra de conteúdos
- Feature - Pagamento dos parceiros
- Feature - Cadastro de parceiros
- Feature - Cadastro de filmes
- Feature - Pagamento por cartão de crédito
- Feature - Bloqueio por tipo de conteúdos
- Feautre - Customização de interface para kids
- Feature - Pacote com recorrência mensal
- Feature - Play de conteúdos de parceiros
- Feature - Play Conteúdo ao vivo
- Feature - Login por biometria
- Feature - Login por redes sociais
- Feature - Conteúdos pagos
- Feature - Oferta ao vivo (Canais TV)
- Feature - Sugeridos para você
- Feature - Carrosel novidades na plataforma
- Feature - Carrosel filmes
- Feature - Oferta combo (filmes + séries)
- Feature - Oferta combo (Séries + parceiros)
- Feature - Cadastro com CPF/email
- Feature - Login por cpf/email
- Feature - Play conteúdos free
- Feature - Conteúdos free
- Feature - Pagamento na fatura do cliente
- US


## 📌 Épico

- Feature
- User Story
- Critérios de Aceite
- DoR
- DoD


## 📌 Feature - Conteúdos free

- Épico - Home
- Critérios de Aceite
- Ao acessar a opção de conteúdos free, a listagem de Lançamentos deve ser a primeira a ser exibida
- Esquema do Cenário
- Dado que
- Existam os seguintes filmes: <filmes>
- Quando
- Acessar o conteúdo free
- Então
- A ordem de visualização será: <ordem>
- Exemplos
- filmes
- situação
- ordem
- '\| hobbit, Avengers, Godzilla\| \| Homem Aranha, Steve Jobs, Panico 4\|'
- '\|antigo, lançamento, antigo\| \|antigo, antigo, lançamento\|'
- '\| Avengers, hobbit, Godzilla\| \| Panico 4, Homem Aranha, Steve Jobs\|'


## 📌 Épico - Cadastros

- Feature - Cadastro com CPF/email
- Critérios de Aceite
- O CPF deve ser validado
- Dado que
- seja informado o CPF "123456789"
- Quando
- Cadastrar o cliente
- Então
- O cliente será cadastrado na plataforma
- E será exibida a mensagem "Cliente cadastrado"
- E que não seja informado o email
- O cliente não será cadastrado na plataforma
- E será exibida a mensagem "Email obrigatório"


## 📌 Épico - Cancelamento

- Critérios de Aceite
- Dado que
- Quando
- Então


## 📌 Épico - Pagamento

- Feature - Pagamento na fatura do cliente
- Critérios de Aceite
- Dado que
- Quando
- Então


## 📌 DoR

- Todas as US devem ter protótipo
- DoD
- Todos os cenários devem ser automatizados
- 100% dos cenários devem passar nos testes
- Deve ser entregue no ambiente de produção


## 📌 DoR (Definition of Ready)

- DoD (Definition of Done)
- Critérios de Aceite
Definação de entrega acordada: é também um acordo feito entre o time scrum aplicado a todas as user stories com o objetivo de que todos tenham o mesmo entendimento do que significa algo pronto para ser entregue. Seria basicamente uma lista de verificação das atividades necessárias para que um incremento de software, por exemplo, seja considerado como completo.

Definação de pronto para desenvolver: é um acordo entre o time scrum que deve ser aplicado para todas as user stories. Esse acordo ajuda ao time a entender se as user stories priorizadas possuem todas as informações e pré-requisitos necessários para serem desenvolvidas



## 📌 Action items

- Owned
- Status
- Ter pelo menos 3 fornecedores homologados até o final de Q2 - 30/06
- Owned: Sidney
- Acelerar a pesquisa de fornecedor de canais ao vivo
- Ambiente funcionando e operando para os clientes - TBD (To be defined)
- Owned: Arquitetura/segurança/Infra (DevSecOps)
- Arquitetura e ambiente de produção na AWS


## 📌 Forecast (previsão) 02/07

- Forecast (Previsão) Q3/22
- Forecast (Previsão) Q4/22
- Forecast (Previsão) Q1/22
- Forecast (Previsão) Q2/22
- Catálogo de filmes
- Vai pro backlog despriorizado
- Volta pro backlog não planejado
- Catálogo de Séries
- Tela inicial da plataforma
- Área logada com todos os carrosséis
- Catálogo de canais ao vivo
- Outcome: Clientes utilizando a plataforma com filmes e séries
Premissa: Fechamento de contrato com o fornecedor de filmes até Q2Fechamento de contrato com o fornecedor de séries até Q3Fechamento do contrato com o fornecedor de canais ao vivo até Q2

Riscos e impactos: Se falhar alguma premissa, penalti de 1 quarter.O catálogo de filmes não conter todos lançamentos em Q3/22.Como mitigar ? Ter um segundo fornecedor de filmes.



## 📌 Planning | Indicadores

- Retrospective | Indicadores
- Sprint / Daily | Indicadores
- As pessoas que trabalham em nossos times tendem a ficar em nossa empresa?
Oportunidades e ações sugeridas: Lista inicial de ações, práticas e dinâmicas, para avaliação da aderência ao dia a dia, visando a ser ágil e não apenas fazer ágil.

- Turnover
- rotina de busca de ceps
- Allan
- Como nossos empregados avaliam nossa empresa?


## 📌 Refinamento é essencial para uma boa planning

- Clientes reclamam que não entregamos no prazo
- VS
- Fomentar a prática de Gestão à Vista
- Evoluir a maturidade técnica e de negócio do time
- Desenvolver a cultura de gestão por dados
- Contexto
- Agentes de mudança


## 📌 Refinamento

- Pronto pra começar
- Orientar o time para não voltar o item para o fluxo anterior
- Tomar cuidado com os próximos dias, pois os problemas podem vir logo depois
- Time 2
- Owner: Devs
- O SM é responsável pela eficácia do Scrum Team. Eles fazem isso permitindo que o Scrum Team melhore suas práticas, dentro do framework Scrum
- Provocando a remoção de impedimentos ao progresso do Scrum Team
- Coach
- Escudo contra interferências
- Líder que serve
- Removedor de impedimento (NATO)
- app de gestão financeira pessoal
- Autoridade de Processo
- Agente de mudanças
- Gestão
- Ajudar o Scrum Team a se concentrar na criação de incrementos de alto valor que atendem à Definição de Pronto
- SMs são verdadeiros líderes que servem ao Scrum Team e à organização como um todo
- Gestão do fluxo
- Mudanças são normais em um cenário de Upstream (ideação)
- Taxa de desperdício no Downstream
- Em dev
- Go live
- Follow up
- Concluído
- CFD dos membros exclusivos
- Aberto um serviço
- Análise da demanda
- Avaliação de criticidade
- Determina a categoria do serviço
- Pronto pra desenvolver
- Desenvolve
- Code review
- QA
- Homologa
- Libera pra produção
- Mudanças na sprint não são bem vindas
- Gestão para entrega de escopo
- Cenário de gestão de pessoas
Indica: Alta variabilidade, grande dispersão nos dados, causa raiz muitas vezes esta ligada a quantidade de trabalho em fila, parado aguardando ser processado, quanto maior a fila maior e a variabilidade do sistema, independentemente da complexidade dos itens. Ações: Gestão efetiva de filas ex: dependências de fornecedores ou áreas externas. Criar previsibilidade e padronização de fatores causadores de filas.

- 1 mês - 3 horas
- Coleta de resultadosDocumentação
- Downstream
Cerimônias - Daily Scrum Qual é o público? Developers. SM e PO participam se estiverem participando ativamente da sprint como developers. Dono: Developers - Sprint Retro Qual é o público? Scrum team Dono: Scrum team - Sprint review Qual é o público? Scrum team + Stakeholders Dono: Scrum team - Sprint Planning Qual é o público? Scrum team Dono: Developers Sprint em andamento

- PRAZO EM CADA ETAPA
somos uma startup que vai construir um aplicativo revolucionário de gestão financeira pessoal temos investidores anjo que colocaram muito dinheiro nesse nosso investimento vamos prezar muito pela usabilidade e disponibilidade das funcionalidades em qualquer lugar do brasil teremos integrações com as principais bandeiras de cartão para trazer os lançamentos realizados pelos clientes também teremos uma lista de investimentos disponíveis para nossos usuários investirem seu dinheiro através do nosso aplicativo

Guia de um Agilista: Analisando a saúde do Processo " Plataformatec Blog | http://blog.plataformatec.com.br/2018/02/guia-de-um-agilista-analisando-a-saude-do-processo/

- Políticas Explícitas
- Meça e gerencie o fluxo
- 15 dias - Geralmente é menor
- O scrum team: O que foi bom ? O que não foi bom? O que devemos melhorar ?
- habilidades
- 15 min Inspecionar e adaptar qualquer desvio em busca de cumprir a entrega
- Sempre que necessário
- folha de pagamento
Tela Cadastro Tela de Login Tela de perfil acesso Lista de filmes Carrossel por genêro Escolher um filme ou série Play no conteúdo Sair do conteúdo Sair da plataforma Netflix

- O cliente está sem NADA
- Não vai rolar ENTREGA
- Go horse
- ESTOQUE
- Tetris
- A cada retrospectiva de sprint
- Ao final do projeto
- Tempo: 8 horas
- 1 mês ou menos
- Q#S&Rd4T!Qr7AsrL
- 15º 1 mês - 4 horas 15 dias - Geralmente vc gasta menos
somos uma software house contratada para criar um sistema para cálculo de folha de pagamento dos colaboradores. Gostaria que pudesse cadastrar todos meus colaboradores, informando nome, cpf, data de nascimento, cargo e salário. Como possuo uma empresa com muitos colaboradores, gostaria de uma forma simples de cadastrar todos os usuários de uma única vez. Essas informações são muito importantes, então é necessário que todas as medidas de segurança possíveis sejam tomadas para que ninguém tenha acesso as informações dos meus colaboradores. Esse sistema precisa ficar disponível em um período de 24/7, pois temos turnos todos os dias dentro da empresa teremos que disponibilizar as informações de folha com a receita

- Concluir todas atividades que foram para o sprint backlog
- DESPERDÍCIO
- Todas atividades que serão executadas, estão no backlog da SPRINT (Todo trabalho dos desenvolvedores)
- Coletar feedback sobre a entrega de valor
- Tela Cadastro Tela de Login
- Dono do produto - Product owner
- Entrega de valor do que foi selecionado para a SPRINT
- Tela de cadastro Tela de login
- Partes interessadas
- Conclusão
- O propósito é inspecionar o resultado da Sprint e determinar as adaptações futuras
- O PO aprova a entrega


## 📌 Refinamento funcional

- Seja o entendimento Tecnico
- 2 x por semana
- 2 horas
- Não seja na segunda e na sexta
- Terças e Quintas
- Não pode ser segunda feira
- Quarta e Sexta ?
- Aberto a alinhamento semanal
- Frequencia / horarios
- Luiz
- Fred
- Bibiana
- Simone
- Fabio
- Pitta
- Wallace
- Participantes
- Historia padronizada
- Card cadastrado no TFS
- Revisão de HST da reunião anterior
- Task
- Esforço ou hora produto será realizado pelo fornecedor
- Outcomes
- Aqui estará o padrão da história escolhida no " treinamento de sexta"
- 1) Levantamento de requisitos da estória 2) Escrita da estória 3) Revisão e formalização
- Dependências?
- O que foi legal?
- O que pode ter mais?
- O que faltou?
- RETROSPECTIVE:
- OUTROS:
- REVIEW:
- Ex.: ferramentas, pessoas, ...
- DoR
- O item já possui suas tarefas técnicas descritas.
- O item está coberto por critérios de aceite & BDD.
- O item está mapeado uma interface (quando necessário).
- As estórias devem estar liberadas pelo time de engenharia da ONS
- O item já foi estimado pela equipe de engenharia da AMcom.
- Habilitadores técnicos e exploratorios assim como débito tecnico deve seguir os requisitos anteriores? Tag
- Usar invest e padrão 3W's
- DoD
- Todas as funcionalidades testadas pela equipe de desenvolvimento
- Contempla os critérios de aceite estabelecidos.
- Está documentado para o uso/evidências de teste.
- Está aderente aos padrões de codificação.
- Códigos revisados
- Está aderente as tecnologias da companhia
- Deve atender critérios de perfomance
- Testes automatizados prontos (Evidência)
- OBSERVAÇÕES:
- Arquivos uteis
- Create game | https://planningpokeronline.com/new-game/
- Poker site
[Aula 3] - Workshop: Refinamento de backlog | https://dashboard.kiwify.com.br/course/08974d1c-9fe8-46be-b2d1-3e2be19408d7?lesson=e9874a1e-5096-4c0c-a8d2-822a4dfd9180

[Aula 1] - Tudo sobre o framework SCRUM | https://dashboard.kiwify.com.br/course/08974d1c-9fe8-46be-b2d1-3e2be19408d7?lesson=9cd70d8c-1843-4c48-ae2b-71b2f8862f60, https://dashboard.kiwify.com.br/course/08974d1c-9fe8-46be-b2d1-3e2be19408d7?lesson=634fa9a8-63de-4b23-83a1-192b11bd88fc

- [Aula 8] - LEAN - A base da agilidade | https://dashboard.kiwify.com.br/course/08974d1c-9fe8-46be-b2d1-3e2be19408d7?lesson=e22bbf8f-ccd2-4c57-8ce3-d60c5f9e7a02
[Aula 9] - Agilidade e Métodos Ágeis [Aula] - Manifesto agil | https://dashboard.kiwify.com.br/course/08974d1c-9fe8-46be-b2d1-3e2be19408d7?lesson=634fa9a8-63de-4b23-83a1-192b11bd88fc



## 📌 Refinamento Técnico

- TIME É
- TIME NÃO É
- TIME NÃO FAZ
- TIME FAZ
- Faz parte da transformação agil de equipes e organizações, é a base da agidae
Evite cair no preciosismo de querer saber exatamente todos os detalhes das demandas, na maioria das vezes a informação aproximada com alguma variação é muito melhor do que nenhuma informação. Na ausência de informações super detalhadas, converse com as pessoas que trabalham no fluxo, com gestores e com quem gera a necessidade do produto/serviço. Foque inicialmente em levantar tudo que já está em execução e tudo que já está planejado para fazer e que as pessoas já se comprometeram e o que foi entregue na semana anterior, assim você sai da subjetividade e se concentra no que já é fato. O primeiro passo é identificar os “Tipos de demanda”, nada mais é do que identificar quais são os tipos de trabalho que passam pelo fluxo. Como estes exemplos abaixo: ProjetoDemandas de roadmap de produtoDemandas legaisBugsIncidentesDébito técnicoExperimentosDemandas de clientesSe ficar difícil de identificar, comece olhando a última semana, depois os últimos 15 dias, se conseguir chegar nos últimos 30 dias já está excelente para começar. Vou deixar abaixo algumas perguntas que podem ajudar a destravar a conversa e que vão lhe ajudar a explorar os tipos de demandas: Nesta última semana quais foram as “coisas” que vocês trabalharam?Tem alguma época do mês ou do ano que vocês precisam atuar em algo que só chega neste período?Há tarefas ou solicitações que chegam de forma urgente ou sem planejamento algum?Tem solicitações ou coisas que chegam e que são urgentes e vocês tem que parar tudo para atender?As demandas chegam todas por um único local ou chegam por várias fontes/solicitantes diferentes?Após conseguir levantar os principais tipos de demanda, você pode tentar agrupar caso tenham muitas, você agrupar e reunir os 6 principais tipos de demanda. Na sequência explore estes aspectos para cada tipo de demanda: De onde vem? Identifique a origem da demanda, se é interna ou externa, de qual área.Quem recebe? Identifique quem recebe e o que faz com a demanda para avaliar as expectativas.Taxa de entrada Quantas vezes recebemos esse tipo de demanda por semana ou mês? Identifique o volume, por semana ou por mês, lembrando que pode ser um valor aproximado, se for difícil olhar por mês olhe para as últimas semanas. Geralmente as demandas com maior volume merecem alguma atenção especial para ter mais informações.Natureza da Demanda PlanejadaNão PlanejadaSazonal — Chega em uma época específica do mês ou do ano. Muitas vezes o fluxo já está sobrecarregado e quando essas demandas chegam não há preparo para lidar com elas.AleatóriaSLA / Expectativa de entrega Qual a expectativa de tempo de entrega? Identifique a expectativa de entrega e identifique se há algo que pode complementar as fontes de insatisfação.Um formato útil para registar essas informações é criar uma tabela/planilha que ajude a organizar os dados e agrupar os tipos de demanda. Exemplo Análise da demanda

O principal objetivo é entender as classes de serviço já existentes, por isso a dica de descobrir o que entra urgente ou atravessado VS o resto, na maioria dos casos já é o suficiente para começar e acaba simplificando o entendimento das pessoas. No entanto nessa etapa sobre classes de serviço, vemos de forma recorrente a pessoa que está facilitando o STATIK começar a introduzir os conceitos de classe de serviço e tentar implementar esses conceitos para cada categoria de demanda, muitas vezes enchendo de conteúdo teórico as demais pessoas envolvidas neste processo — fazendo que você caia exatamente no 3o erro comum, tentando ser o cara mais esperto da sala — e sendo o professor que vai ensinar pra todo mundo o que é classe de serviço e como segmentar suas demandas utilizando cada um dos seus conceitos. A consequência desse tipo de postura é que provavelmente, logo no STATIK você já começa a enfrentar resistência das pessoas, pelo fato de você estar fazendo design de processo. Fuja da armadilha de querer usar o STATIK para ensinar sobre classes de serviços e não use o momento para implementar as classes de serviço, foque em entender as coisas como elas são hoje e não em introduzir coisas novas. Para que você não caia nessa cilada, limite-se apenas a descobrir o perfil de risco das demandas existentes. Veja se existem demandas com prazo, se existem demandas urgentes, se existe algum tipo de demanda com priorização diferente. Categorize essas demandas utilizando uma nomenclatura que todos conheçam e evite introduzir termos que possam ser complicados demais para as pessoas naquele momento. Como referência, as classes de serviço determinam com a demanda deve ser tratada pelo fluxo de trabalho. Itens urgentes são aqueles que precisam ser entregues o quanto antes ou que já deveria ter sido entregues. Geralmente estão relacionados a problemas, incidentes ou falhas graves, pois quanto mais cedo entregues, maior a percepção de valor.Itens com data tem uma expectativa relacionada com a entrega para que o valor/resultado possa ser percebido. Algumas vezes, antecipar não aumenta a percepção de valor.Itens normais são aqueles que o time trata de forma comum no dia-a-dia, prioriza e executa.Há também os itens intangíveis que não tem um retorno ou resultado claro. De forma inicial eu recomendo tratar junto com os itens normais para simplificar no momento do STATIK.Uma dica é explorar com o grupo alguns exemplos práticos, relacionando com as demandas que foram discutidas nas etapas anteriores para entender o volume. Um exemplo prático que aconteceu com um time de de Marketing, foi quando rodamos o STATIK e identificamos que o principal problema eram as demandas que vinha atravessadas e urgentes pelo RH que sempre trazia em cima da hora. O STATIK ajudou a dar essa visão e o primeiro passo foi organizar o fluxo para deixar esse problema visível e depois organizar a entrada desse tipo de demanda. Fluxo de Trabalho

- Semana 3
Nessa aula apresentamos as possíveis soluções para organizar as demandas/projetos/dependências e entregamos utilizando um quadro Kanban no Jira e Azure. É muito importante focar naquilo que mais gera valor nas entregas e para você precisa focar em mapear os seguintes pontos: Planejamento integrado e mapeamento de depedências Gerenciamento de Riscos e medir possível impactos Mitigar os riscos e combinar o jogo com todos Deixar claro papéis e responsabilidades de todos envolvidos Escalar os problemas de acordo com a criticidade Há uma técnica muito efetiva para escalar problemas da camada operacional para camada tática e da camada tática para camada estratégica. Ilustramos na figura abaixo:

- Teste automatizado, executar somente o que foi proposto
- Quantidade de trabalho que entra no fluxo deve ser igual em media a quantidade de trabalho que sai
- pessoas com multidisciplinaridade
- Descobrir a causa raiz, pode se usar o 5 porques
- Usar para ausencias
- Usar para cerimonias
- Usar para Ferias
- Usar para reuniões de trabalho
Para o seu processo funcionar de forma minimamente eficiente, com certeza existem algumas cadências, reuniões ou momentos de reflexão. Sejam elas sobre o processo, sobre as entregas, ou para decidir o que entregaremos ou como algo será entregue. Talvez essas reuniões não sejam cerimônias formais ou que aconteçam com uma periodicidade fixa, mas são cadências onde as pessoas avaliam problemas, processos, demandas e tomam decisões. Vale a pena tomar nota dessas cadências e entender o propósito de cada uma delas. É comum nas organizações que estão começando com o método Kanban terem uma rotina de planejamento e acompanhamento. A dica é observar e ficar a atento a variações destas 3 rotinas principais: Reunião simples de planejamento e alinhamento para a semana (Replenishment Meeting)Reunião diária para acompanhamento do trabalho no quadro Kanban (Kanban Meeting)Retrospectiva ao final da semana para avaliar com o time o que foi entregue, o resultados e os pontos de melhoria no fluxo (Service Delivery Review)Não mude e evite criar resistências, comece com as rotinas já existentes, com os mesmos nomes e depois, se necessário, evolua com o passar dos dias. Caso alguma rotina não esteja presente na organização, não tem problema manter como está. Com o passar dos dias a falta dessa cadência pode ficar evidente e você pode introduzi-la se necessário. Projete o sistema Sistema Kanban e coloque em prática O Kanban tem os 3 princípios de gestão da mudança que são um guia e nos orientam, neste momento de começar a introduzir a prática eles são ainda mais importantes: 1. Comece com o que você faz hoje. Respeite o processo atual, papéis, títulos e responsabilidades.2. Concorde em buscar mudanças evolucionárias e incrementais. 3. Liderança em todos os níveis. Já reforçamos bastante durante todo o artigo sobre a importância de trazer a realidade ao invés de julgar, por isso na hora de colocar em prática não esqueça destes princípios. Neste momento temos geralmente 2 cenários: Cenário 1 — Organização que não possui nenhuma maneira estruturada de gestão do trabalho onde tudo é feito por planilhas, e-mails ou até lista de tarefas individuais.Cenário 2 — Organização que tem alguma maneira de gerir o trabalho geralmente com algum software como Trello, Jira, Microsoft TFS, VersionOne ou alguma ferramenta de gestão de projetos.Independente do cenário, a recomendação é focar no fluxo de trabalho que foi discutido no Canvas STATIK. Caso tenha dificuldade de representar o fluxo por completo, fique tranquilo começar com uma abordagem parcial, desde que garanta que as insatisfações vão ficar evidentes e sem perder de vista todo o fluxo (visão sistêmica), pois a maioria dos problemas aparecem nas iterações entre as partes. Tenha em mente que esse é o primeiro passo para a mudança, seja cuidadoso e o mais importante neste momento é trazer o trabalho para a gestão visual e observar. Lembre-se do princípio “Comece com o que você faz hoje”. Em tempos de trabalho presencial, a recomendação é começar com um quadro físico que gera menos resistência, mas sabemos que a realidade atualmente é o trabalho remoto, então uma das ferramentas digitais mais simples para começar é o Trello. Para as organizações que já tem alguma ferramenta a dica é evitar fricção, use a ferramenta existente. Depois de desenhar o fluxo, basta levar todas as demandas que estão em andamento para a etapa do fluxo, use marcações ou etiquetas para representar os tipos de demandas e classes de serviços. Ter a classificação correta das informações vai ajudar a coletar as informações corretamente. Reforce as cadências e rotinas que foram mapeadas, relembre o objetivo e combine as datas e horários de cada momento. Com o passar dos dias as insatisfações vão ficar evidentes, assim como o volume de demandas em andamento e os gargalos. As cadências servirão para que as pessoas reflitam sobre essas insatisfações e você pode provocar as melhorias que atacam as insatisfações, dando um primeiro passo para a melhoria contínua. É bem comum em até 2 meses já ter uma grande evolução e você pode começar a olhar para as outras práticas do método Kanban e continuar evoluindo seu sistema de trabalho. Mas não se apresse, cada coisa acontece no seu tempo. Não esqueça de evidenciar as melhorias e as conquistas, desta forma você ajuda a criar um olhar além dos problemas, gera engajamento para continuar evoluindo e te faz trabalhar de forma mais pragmática e guiada em evidências. Lembre-se: Não modele um sistema mais complicado do que o necessário.Talvez só ter um quadro já seja um ganho suficiente para o momento.De início os principais ganhos vem da gestão visual, tornando as insatisfações explícitas.“Um sistema nunca é a soma das partes. É o produto da interação entre as partes” — Russell Ackoff

- Ocorrências
- Finalidade
- Altera prioridade
- Cancela sprint
- Cria historias
- Prioriza backlog
- Desenvolve com autonomia e sustentabilidade
- Faz parte das decisões técnicas do projeto
- Ajuda o PO no refinamento
- Colabora com outros Devs
- Se compromete com a meta
- ajuda no DOD
- Data
- Porque será feito
- Just -in - time = JIT Produto certo na quantidade certa no local certa, planejar de acordo com o ritmo da produção, takt time
- Autonomação - Confiabilidade e qualidade na fonte, ou seja tornar sempre os problemas visíveis, com ferramentas lean.
- Ferramenta de fluxo:
- Qual a diferença em quem compra uma ferrari x uno, se for somente para se locomover, ou para outros benefícios e valor
- Bloqueios
- Resolvidas...
Estimular o aprendizado, estimulando fazendo com que as pessoas trabalhem em pares, que tenham momentos de trocas de experiência, que façam benchmarking, criar meios para que as pessoas possam refletir sobre o aprendizado ocorrido nas retrospectivas, objervando praticas de outras equipe ou mercado, fazendo com que tragam isso para dentro do seu trabalho melhorando seu fluxo de trabalho.

Adiar comprometimentos, diz respeito a vc so decidir no ultimo instante, somente quando tem um numero de informações suficientes para decidir, evitar tomar decisões rápidas sem analisar fatores que podem e consequências que podem gerar anomalias e consequência graves no trabalho.

- Acessos:
Desperdício 1 - MURA. Gerado por uma destruição desigual do trabalho, por falhas e inconsistências, além de produção irregular pode ser pela distribuição irregular das tarefas, as vezes produzindo muito as vezes pouco, com tarefas mt grandes ou muitos pequenas com mt ou pouco valor.

Desperdício 2 - MURI. Irracionalidade em procedimento e horas de trabalho que levam a produção de produtos defeituosos como exemplo burnout, levando as pessoas ao stress, com sobrecarga, levando a geração ode defeitos pela desatenção, gerando desperdício/defeito produzindo algo que precisara ser refeito.

Desperdício 2 - MUDA. Trata da insuficiência de padronização ou de racionalização das atividades, exemplo uma falta de padrão de processo cada vez se fazendo de um jeito, isso gera desperdício

- Vamos começar a terminar o que foi começado antes de criar coisas novas
- Sempre estar acompanhando criando uma limitação de trabalho em progresso para forçar a terminar antes de começar
Integrar a qualidade, ou seja não existe mais o só uma pessoa e responsável por testar, por validar o trabalho, não todo mundo pode e deve validar o trabalho do outro no final todos ganhão. ao contrario disso pode se chegar ao final e identificar uma falha que ocorreu nas etapas iniciais, isso é desperdício.

https://drive.google.com/drive/u/0/folders/166tMUZcC9LHHK5PdRHZFTR4jyp0rRRR3 Metricas PM3 | https://drive.google.com/drive/u/0/folders/166tMUZcC9LHHK5PdRHZFTR4jyp0rRRR3

Se não esta acordado, se não tem necessidade, se o cliente não vai pagar ou fidelizar o cliente, talvez não seja necessário e deve ser identificado ou eliminado, do produto ou da execução

Rever processos, complexos e com muitos passos para otimizar o fluxo de trabalho, da cadeia de valor, através do mapeamento do fluxo e cadeia de valor, identificando todas as atividades que são realizadas em cada serviço da equipe e a partir dai identificar o que pode ser melhorado, eliminado ou otimizado

- Crie o checkout de pagamento de um site de petshop
- Dinâmica do Pa. PB
- Riscos e oportunidades
Qual o propósito do produto/serviço? O que o torna ajustado ao propósito dos clientes? Qual a definição de sucesso do produto/serviço? É muito comum as pessoas terem alguma dificuldade para identificar o propósito do produto/serviço, muitas vezes por não estar familiarizadas com a palavra, ou por remeter a algo mais intangível. Nossa dica é mudar um pouco o vocabulário e usar algumas perguntas: Quem é o nosso cliente? Ajuda a trazer o foco no cliente final.Quem são os envolvidos na entrega deste produto/serviço ao cliente final? Isto ajuda a trazer um pouco mais de clareza sobre quem está envolvido.Porque essas pessoas existem? O que aconteceria com o nosso cliente se nosso produto/serviço não existisse? Isso ajuda a tangibilizar o impacto. Caso a resposta ainda seja um pouco ampla, você pode aprofundar com a pergunta “Por que?” até ter algo mais tangível.Se ainda ficar com algumas lacunas, vale avançar e durante as demais etapas você pode voltar e complementar.Esta etapa é muito importante para que se possa entender o impacto do seu produto/serviço e conectar com as demais etapas.

- Papeis na agilidade
- Manifesto para Desenvolvimento Ágil de Software | https://agilemanifesto.org/iso/ptbr/manifesto.html
- Mapear onde esta realmente o valor e identificar e remover ou bloquear desperdicios
- Tentar antecipar ou posteriormente tratar com o pdca e sempre devolvendo as mudanças para o time visualizar o que foi feito
Evitar a troca de tarefas, exemplo um profissional que trabalha partes do dias em diferentes projeto. Isso e troca desnecessária de tarefa pq vc poderia se concentrar em acabar o que se começou com todo setup mental realizando uma uma atividade, quanto isso custa essas trocas de tarefa, bugs? falta de atenção ?: falta de rapidez

- Coletar
- Apresentar
- Quanto mais padronizado os processos mais eficiencia se acredita ter atraves do lean
- Conceito Heijunka Nivelar conhecimento e competencias
- Eventos kaizen para melhora continua, ciuclos pdca de melhoria continua
Encontrar ponto de equilíbrio, com uma produção mais padrão para que seja possível metrificar e visualizar a eficiência produtiva, quando definimos historias de usuários para serem desenvolvidas elas precisam ter um tamanho de lote mais igual o possível para evitar picos e quedas bruscas de produção.

- Criar padrões reduzindo a volatilidade
Respeitar as pessoas, ou seja Não olhar as pessoas como recursos, entender seus receios e medos, criar um ambiente que permitam elas se realizarem, preservando a saúde física e mental das pessoas criar rapport.

Otimizar o todo, ou seja sempre trabalhar a melhoria, olhando sempre para ciclos onde eu possa planejar executar adaptar e melhor, nada e tão bom e perfeito que não pode ser melhorado, Não existe empresa, pessoas, equipe, processos ou produtos que não possam melhorar alguma coisa.

Entregar rapidamente, ou seja trabalhar em pacotes de entrega em tarefas que consigam gerar rapidamente valor, trabalhar em atividades que passem rapidamente pelo fluxo de trabalho, que tenham o menor risco ou duvidas para se fazer e que ao final possa rapidamente ser experimentado e corrigido.

- Board de programa - Plano integrado
- ARR ROI Evita churn Conquista de 50% da fatia de mercado
Tudo em volta que se faz necessário para produção squad, equipes em diferentes andares fazendo movimentações desnecessárias, deve se criar um tralho integrado e próximos.

- Pontos de melhoria e próximo planejamento
Criar um ritmo de trabalho sustentável, onde não se produza itens para estocar, sempre pensando que meu trabalho tem que estar pronto ao ser finalizado para que o fluxo continue

- 5 S para organização
Reuniões, quanto se espera pessoa seja para reuniões ou iniciar um trabalho e quando esse atraso custa, quanto tempo custa estar impedido de terminar sua atividade em reuniões que poderiam ser reunidas por e-mail ou conversa. Isso gera atraso

Pode responder as 3 perguntas O que fiz ontem que nos ajudou em direção a meta - O que farei hoje que vai nos ajudar a atingir a meta - Existe algum tipo de bloqueio ou impedimento que nos afetara em direção a meta

- PErgunta do Jeff: O que nos impede de terminas mais rapido o trablho que iniciamos ou a historia q iniciamos
Eliminar desperdícios, ou seja ter condições de a todo momento, estar identificando observando estar atento em pontos ou atividades, tarefas, processos que vc pode eliminar, que podem estar gerando desperdício, ou seja não agregam valor nenhum a produto nem ao serviço nem ao cliente e muito menos para empresa, e podem estar ali, atrapalhando teu fluxo de trabalho, gerando custos e tornando teu leadtime maior teu cycletime maior.

Squad Health check - https://engineering.atspotify.com/2014/09/squad-health-check-model/ Material do pacc Lista de Excel do pacc, videos de retrospectivas https://drive.google.com/drive/u/0/folders/1q44iPT37gwoFha3FDQ4F9SwZn63Aox8U | https://engineering.atspotify.com/2014/09/squad-health-check-model/, https://drive.google.com/drive/u/0/folders/1q44iPT37gwoFha3FDQ4F9SwZn63Aox8U

- Planejamento da próxima sprint:
A importância do feedback está em valorizar a oportunidade da avaliação para estreitar ou endireitar relacionamentos interpessoais na empresa. Como abordamos desde o começo, o feedback é um grande aliado da produtividade e do sucesso profissional das empresas, líderes e colaboradores. Práticas de feedbacks - Líder para liderados Estimular que o liderado traga os temas, dificuldades e problemas para acontecer a conversa segura. Passo 1: Defina a recorrência (Eu hoje faço de 15 em 15 dias) Passo 2: Defina a duração. (Recorrência: 15 dias - 30 min) (Recorrência 30 dias - 1h) Passo 3: Escolha uma ferramenta para registrar. Aqui temos o feedz, mas você pode usar qualquer uma, o Miro vai bem. Passo 4: De 0 a 5 como está o fit do liderado com a empresa? Alinhamento Cultural Alinhamento com a cultura e valores da empresa Foco no Cliente Esforço e foco em entregar sucesso aos clientes Entregas de qualidade Faz entregas de qualidade e dentro do prazo acordado Nesta parte 2 da aula, percorremos 4 modelos de feedback que funcionam e deixamos abaixo os templates para você adequar e utilizar na sua realidade: Modelo: Ótimas reuniões A reunião que você organizou estava muito boa. Agenda preparada e reunião concisa otimizam nosso tempo, parabéns! Modelo: Ótimas ideias Muito legal! Você tem ajudado a equipe com suas ideias e sugestões de melhorias, continue assim!

Se todos se comprometerem em testar em validar, em eliminar em observar se o produto ou serviço esta atendendo a qualidade, em não deixar chegar no final passando por todo fluxo para no final sinalizar que tem defeito eu estou eliminando o desperdício.

- Tração
Criar fluxo de demanda puxada, com critérios claros de priorização, de prioridades. de tipos de item, de como as demandas chegam para o time, de politicas explicitas

- Ir para o gemba
- Respeitar sempre as pessoas
- Trabalhar para o cliente
- Perguntar semrpe o "por que"
Esqueça o sanduíche de elogios e experimente o Feedback Wrap! Esta Prática de Gerenciamento 3.0 aborda um desafio que muitos de nós estamos tentando superar com nossas equipes hoje: dar feedback acionável, do tipo que leva a uma ação positiva e automotivada, não a colegas de equipe descontentes. As avaliações de desempenho anuais e trimestrais são bastante inúteis, fora de contexto e temidas por ambos os lados, como um aluno na sala do diretor. Assim como precisamos de alternativas ao antigo sistema de bônus anual , precisamos melhorar drasticamente a forma como damos feedback aos funcionários. O feedback wrap faz parte de todo um ambiente de confiança que é essencial para o futuro transparente do trabalho. O feedback wrap ajuda as pessoas a se concentrarem tanto na melhoria pessoal quanto na melhoria sistemática. #1 Descreva seu contexto: Comece oferecendo contexto para aumentar a compreensão e a apreciação da outra pessoa sobre sua situação. “Estou escrevendo para você enquanto estou fazendo as malas para minhas férias. Desculpe pela brevidade desta mensagem.” #2 Liste suas observações: Você então oferece observações – sem apontar o dedo – de exemplos e instâncias específicas. “Eu verifiquei o site do seu evento e notei que há um erro de ortografia em meu nome na página principal.” #3 Expresse suas emoções: Você deixa o destinatário saber como se sente sobre os fatos, criando consciência do impacto dos fatos sobre você, sem culpar ninguém em particular. “Fiquei um pouco desapontado porque havia escrito meu nome corretamente nos materiais que forneci.” #4 Classificar por valor: Você explica suas necessidades, porque o receptor pode não perceber o que é importante para você. “É importante para mim que seus participantes vejam meu nome escrito corretamente; eles podem tentar encontrar mais informações sobre mim.” #5 Termine com sugestões: Você permite que a pessoa descubra o que precisa ser feito para fechar a lacuna entre as necessidades e os fatos, e oferece uma ou duas sugestões para levar as coisas adiante. “Espero que alguém possa corrigir o erro e ficarei feliz em verificar a precisão de qualquer outra informação, se desejar.” | https://management30.com/practice/merit-money/

Incentivar que as pessoas usem a criatividade, que elas usem seu talento, elas estão no gemba executando a atividade, elas sabem a melhor forma de fazer, elas sabem o desperdício que existem e a melhor forma de resolve-lo

EX: Em um workshop se usou muitas lixeiras, deixando mt lixo acumulado como não se trabalhavam finais de semana na limpeza, foi se procurar sacos de lixos e ao se levantar o saco, percebeu se que tinham saco embaixo de cada lixeira preparados para reposição, ou seja a pessoa pensou em eliminar desperdício, tempo, acionar pessoas desnecessariamente e falta de recursos com criatividade,

- Criatividade deve ser estimulada, com um ambiente seguro, que as pessoas possam ter liberdade e autonomia para realizar esses pequenos experimentos
Entendendo os papéis no Agile A agilidade está ganhando visibilidade no mercado e atualmente existem diversas vagas nesse meio, com nomes similares. É comum ter essas dúvidas: Quais as responsabilidades esperadas para o Product Owner?Que habilidades preciso ter para ser Agile Coach?Quais skills preciso desenvolver para Scrum Master? Se você também em algum momento já teve alguma destas dúvidas, vamos entender o detalhamento de cada papel a seguir. Scrum Master O Scrum Master ou SM, como é popularmente conhecido, é um dos papéis existentes na composição do time Scrum, junto com Product Owner e Desenvolvedorxs (baseado no framework Scrum). O papel de SM, tem como objetivo ajudar o time e a organização, a entenderem a teoria e a prática do uso do Scrum no seu dia a dia. O Scrum Master costuma acompanhar apenas uma equipe. Em algumas empresas esse número pode variar. Algumas das funções do SM, são: - Treinar o time para ser cada vez auto gerenciável e multifuncional- Apoiar o time para que ele foque sempre em entregas de alto valor- Garantir que os eventos do Scrum aconteçam e sejam sempre produtivos (respeitando o timebox)- Quando necessário, ensinar a(o) Product Owner sobre técnicas de priorização eficazes para manter o backlog do Produto atualizado- Apoiar o time para entender a importância dos itens estarem claros e concisos para entrar na sprint- Facilitar cerimônias, quando necessário- Apoiar na remoção de impedimentos, quando necessárioHabilidades importantes para este papel, são: - Gestão de conflito- Saber dar e receber feedbacks- Gostar de lidar com pessoas- Gostar de resolver problemas- Saber lidar com ambientes/entregas complexas- Saber transmitir o conhecimento que possui para as demais pessoas- Ter escuta ativa- Conseguir transitar bem em todos os níveis da organização- Facilitação- Ser um agente de mudanças Agile Master O papel de Agile Master, é um papel criado há menos tempo que o do Scrum Master e que possui diferenças pontuais do papel citado acima, como: - Possui conhecimento/Experiência de atuação com outros frameworks/ métodos, além do Scrum- Em algumas situações, o Agile Master ou AM (como é popularmente conhecido), pode ter que apoiar mais de um time, o que algumas vezes acontece com o Scrum Master, porém com menor frequência.- Já adota métricas de eficiência como throughput e lead time nas entregas do timeNo restante, todas as atribuições feitas no papel de Scrum Master são aderentes ao papel do Agile Master. Porém, nunca focando em um framework/método específico e sim fazendo um hibrido de práticas ágeis. Product Owner O papel de Product Owner ou PO (como é popularmente conhecido), é também um dos papéis existentes no Framework Scrum. O Scrum Guide lista suas responsabilidades: Maximizar o valor do produto resultante do trabalho do time ScrumGerenciamento eficaz do Product Backlog, garantindo que ele seja transparente, visível e compreensívelDesenvolver e comunicar explicitamente a meta do produtoCriar e comunicar claramente os itens do Product BacklogOrdenar os itens do Product BacklogApoiar o time com dúvidas de Negócio/ProdutoImp | https://www.katalise.com.br/post/3-metricas-ageis-de-fluxo, https://www.scrumguides.org/index.html

É muito comum as pessoas sofrerem com falta de informação para analisar a capacidade, muitas vezes até desistem por acharem que não tem informações suficientes, especialmente quando você está entrando em uma organização que ainda possui poucos registros quantitativos sobre as entregas. Você não precisa de um sistema de métricas super apurado para fazer um entendimento inicial sobre a capacidade. Se você tiver, será ótimo, mas caso não tenha, não se frustre. Então fique tranquilo, vamos tentar desmistificar essa etapa, para que você consiga levantar informações valiosas, mesmo onde parece que não há informações. Podemos garantir, sempre há informações e com as perguntas certas você vai conseguir encontrá-las. O principal objetivo é entender como a organização consegue atender a demanda atual e identificar se existe alguma sobrecarga e de onde ela vem. Para isso o melhor é buscar o histórico das últimas semanas e trazer tudo o que foi entregue, geralmente olhar no mínimo 2 semanas e o ideal é que sejam as entregas de 1 ou 2 meses. Itens para coletar de cada demanda entregue: Identifique os tipos de demanda.Identifique quanto tempo cada item demorou para ser entregue.Identifique se algo ficou bloqueado e qual foi a causa.Identifique se houve sobrecarga de trabalho.Identifique como foram tratados as demandas sazonais e se houve sobrecarga ou trabalho com horas extras das pessoas.Não se preocupe muito com a precisão das informações, algumas vezes não há o dado exato. Uma informação aproximada já é bem útil. Neste ponto você já consegue entender o volume de entrega que sai do time e pode cruzar com o volume que entra para o time. A dica aqui é olhar se as demandas que mais entram estão em equilíbrio com as que mais saem, pois pode haver oportunidades para explorar e priorizar melhor. Um exemplo: Se você identifica que o serviço entrega entre 5 e 10 de um tipo de demanda por semana, mas toda semana chega entre 15 e 20 itens, você já consegue evidenciar que há um problema. Fica evidente que há uma sobrecarga e você pode correlacionar com a análise da demanda para entender a origem da sobrecarga. Seguindo a ideia de Pareto, aqui o objetivo é destacar os 20% das demandas que são 80% dos problemas.

- Criar o mindset e o ambiente para que todos possam buscar pontos de atenção, melhoria e desperdício
O principal objetivo é entender as etapas que já existem atualmente para que o trabalho seja concluído. Não tente corrigir o fluxo — novamente, não caia na armadilha de ser o cara mais esperto da sala — o objetivo aqui é modelar o fluxo como ele é hoje. Há um instinto natural de olharmos alguns problemas e já querer corrigir no mapeamento, ou julgar que está errado, isso acaba gerando até mesmo um sentimento ruim nas pessoas, parecendo que está tudo errado e muitas vezes você acaba perdendo detalhes sobre o cenário, pois as pessoas podem ficar com receio do julgamento. Pode haver também alguma pressão para já arrumar o fluxo de algo já conhecido e você como facilitador do STATIK deve reforçar que o primeiro passo para a mudança, é gerar o entendimento comum do cenário por diferentes pontos de vista Ao se deparar com uma melhoria de fluxo durante o mapeamento, garanta que a insatisfação para aquele ponto está mapeada, isso vai ajudar que isso não seja esquecido, pois podem haver múltiplas formas de resolver a insatisfação. A discussão sobre um ponto de melhoria no fluxo pode ser feita na sequência dentro de alguns dias a observação desse fluxo na prática. Geralmente em 1 semana os principais problemas e insatisfações vão ficar muito evidentes. Dicas importantes: Não julgue o fluxo e a realidadeNeste momento, limite-se a mapear como é o fluxo na realidadeSe tiver muitas particularidades, tenha foco nas mais importantesTipos de demandas diferentes, podem ter fluxos diferentesComece simples representando apenas a realidade, isso vai ajudar a evidenciar os principais problemas e insatisfações atuais. Faça primeiro um rascunho, é importante desenhar e tornar o mapeamento visível para que todos tenham o mesmo entendimento da realidade. Não é problema você começar a mapear o processo a nível de time, mas tenha em mente que o STATIK é sobre pensamento sistêmico (“System Thinking Approach”), portanto se você utilizar esta abordagem para entender onde esse time está no todo e como impacta o resultado do cliente. Isso irá te prover um alinhamento global com produto/serviço e vai te fazer olhar para as insatisfações sobre uma ótica mais ampla. Esta abordagem ajuda a identificar os principais gargalos, traz à tona os conflitos de comunicação entre diferentes áreas ou times que trabalham no fluxo e ajuda a identificar onde é o melhor lugar para começar a atuar.

- Valor vs complexidade + buy a feature game
- Happiness Door
O grande segredo aqui é garantir um entendimento amplo de todo o fluxo com os diferentes pontos de vista, o que chamamos de visão sistêmica. Busque trazer todos os envolvidos direta ou indiretamente na entrega do produto/serviço, isso lhe ajudará a entender os 2 lados, interno e externo para evitar o viés de focar só em uma das partes. Um alinhamento parcial nessa etapa pode gerar uma mudança inadequada, com práticas que talvez não resolvam as reais insatisfações por trás daquele produto/serviço, uma vez que várias insatisfações deixaram de ser mapeadas e várias pessoas importantes dentro do fluxo de entrega deixaram de ser ouvidas. Insatisfação Interna Sob ponto de vista de quem participa da entrega que estão envolvidos na construção e entrega do produto/serviço. Equipe de trabalhoPessoas desenvolvedorasPessoas de produto/designPessoas gestoras e/ou stakeholders internosOutras equipes envolvidas no processoPessoas terceirizadas que participam da construçãoFornecedores que participam da construçãoInsatisfação externa Sob o ponto de vista de quem recebe a entrega e é impactado pelo resultado do produto/serviço. Cliente que paga pelo produto/serviçoUsuários finais do produto/serviçoPessoas que fazem atendimento e suporte ao cliente (Ajudam a trazer a visão do cliente)Stakeholders externosA dica principal aqui é evitar aprofundar demais logo de início o processo virar um muro de lamentações, busque inicialmente pegar as insatisfações mais relevantes. Se você chegar entre 3 e 5 insatisfações internas e entre 3 e 5 insatisfações externas, já é suficiente para avançar. Caso você sinta que há muitas informações nas insatisfações, tenha calma para ouvir e depois tente priorizar quais são as mais relevantes. Outro ponto importante nesta etapa é garantir que estamos olhando de fato para as insatisfações externas. É muito comum ter várias insatisfações internas e ficar com poucas externas, principalmente em cenários de baixa maturidade. Neste caso, se um lado estiver muito mais forte que o outro, tente observar se não está faltando envolver outras pessoas que possam trazer a visão mais ampla. Caso não tenha acesso direto ao cliente, você pode recorrer a pessoas que atendem o cliente para trazer uma visão aproximada. Algumas perguntas que podem ajudar a dar o início no mapeamento das insatisfações: O que te incomoda hoje quando olhamos para esse produto/serviço?O que você sente falta?O que você é cobrado e não consegue atender bem?Temos alguma dependência que dificulta a execução?Se identificar que há ainda algo não revelado, uma opção é avançar e continuar atento às insatisfações para coletar durante as demais etapas, é muito comum as insatisfações virem à tona principalmente quando falamos das demandas e do fluxo. Fique a vontade de voltar e preencher com outras insatisfações conforme você identificar nas etapas seguintes. Depois de muito analisar os fluxos de produtos e serviços, principalmente em cenários ainda pouco explorados, identificamos que há algumas insatisfações que aparecem de forma bastante recorrente, queremos compartilhar para te ajudar a ficar atento. Insatisfações comuns: Desalinhamento de informações onde uma área “coloca a culpa” na outra, neste caso durante o entendimento do fluxo ficará mais claro e você poderá explorar mais.Demora na entregaFalta de colaboração entre equipes e a prioridade não é claraProblema de qualidade ou muito retrabalhoA entrega sempre demora ou não aconteceEstamos devagar e não temos a velocidade esperadaDesalinhamento sobre a expectativa de quando vai ser entregue entre a empresa e o clienteCom frequência não cumpre as datas ou acordos de nível de serviçoMas lembre-se, isso não é um “cardápio” de insatisfações ou um guia, é só uma referência para ajudar principalmente os mais iniciantes a identificar e explorar, pois muitas vezes surge só uma palavra como “De

Sprint Review O propósito da Sprint Review é inspecionar o resultado da Sprint e determinar as adaptações futuras. O Scrum Team apresenta os resultados de seu trabalho para os principais stakeholders e o progresso em direção a Meta do Produto é discutido. Durante o evento, o Scrum Team e os stakeholders revisam o que foi realizado na Sprint e o que mudou em seu ambiente. Com base nessas informações, os participantes colaboram sobre o que fazer a seguir. O Product Backlog também pode ser ajustado para atender a novas oportunidades. A Sprint Review é uma sessão de trabalho e o Scrum Team deve evitar limitá-la a uma apresentação. A Sprint Review é o penúltimo evento da Sprint e tem um Timebox com prazo máximo de quatro horas para uma Sprint de um mês. Para Sprints mais curtas, o evento geralmente é mais curto. Daily Scrum O propósito da Daily Scrum é inspecionar o progresso em direção a Meta da Sprint e adaptar o Sprint Backlog conforme necessário, ajustando o próximo trabalho planejado. A Daily Scrum é um evento de 15 minutos para os Developers do Scrum Team. Para reduzir a complexidade, é realizado no mesmo horário e local, todos os dias úteis da Sprint. Se o Product Owner ou o Scrum Master estão trabalhando ativamente nos itens do Sprint Backlog, eles participam como Developers. Os Developers podem selecionar qualquer estrutura e técnicas que quiserem, desde que seu Daily Scrum se concentre no progresso em direção a Meta da Sprint e produza um plano de ação para o próximo dia de trabalho. Isso cria foco e melhora o autogerenciamento. As Daily Scrums melhoram as comunicações, identificam os impedimentos, promovem a rápida tomada de decisões e consequentemente, eliminam a necessidade de outras reuniões. A Daily Scrum não é o único momento em que os Developers podem ajustar seu plano. Eles costumam se reunir ao longo do dia para discussões mais detalhadas sobre a adaptação ou replanejamento do resto do trabalho da Sprint. Referência: https://scrumguides.org/ | https://scrumguides.org/

- Download arquivo
- Download questionario ==>>
Dentro de um fluxo de trabalho Kanban, as políticas explícitas são aplicadas em diferentes estágios para assegurar que o trabalho flua suavemente do início ao fim. Aqui estão exemplos de como essas políticas podem ser integradas em um fluxo de trabalho: Etapa 1: Solicitação ou Backlog Política de Entrada: "Todas as novas solicitações devem ser acompanhadas de uma breve descrição e uma justificativa do valor para o negócio antes de entrar no backlog." Política de Priorização: "As solicitações no backlog são classificadas semanalmente de acordo com a estratégia de negócios e a disponibilidade de recursos." Etapa 2: Análise / Design Política de Pull: "Analistas/designers podem puxar novas tarefas somente se não houver tarefas em análise/design." Política de WIP (Work in Progress): "Limitar a duas tarefas por pessoa na coluna de Análise/Design para evitar sobrecarga e manter a qualidade." Etapa 3: Desenvolvimento Política de DoR: "Uma tarefa só pode ser puxada para o Desenvolvimento se todos os critérios de prontidão forem cumpridos, incluindo especificações detalhadas e design aprovado." Política de Bloqueadores: "Se uma tarefa de desenvolvimento é bloqueada por mais de dois dias, ela deve ser movida para a coluna de bloqueio e discutida na próxima reunião diária." Etapa 4: Testes Política de DoD: "Uma tarefa só passa para a coluna de Concluído após todos os testes serem realizados com sucesso e os critérios de aceitação serem atendidos." Política de Qualidade: "Defeitos identificados durante o teste devem ser registrados e endereçados antes que a tarefa seja considerada pronta." Etapa 5: Revisão / QA (Controle de Qualidade) Política de Revisão de Código: "Todo código deve passar por uma revisão de pares antes de ser movido para a fase de QA." Política de Feedback: "Feedback do QA deve ser fornecido dentro de 24 horas após a revisão para evitar atrasos no ciclo de vida do desenvolvimento." Etapa 6: Implantação / Entrega Política de Lançamento: "As versões de software só serão lançadas após a aprovação do QA e a confirmação de que todos os itens do DoD foram satisfeitos." Política de Gestão de Mudanças: "Todas as alterações significativas introduzidas na base de código devem ser documentadas e comunicadas a todos os membros da equipe." Etapa 7: Manutenção / Suporte Política de Solicitações de Suporte: "Solicitações de suporte devem ser categorizadas e tratadas com base na sua prioridade e impacto no usuário final." Política de Comunicação de Incidentes: "Incidentes críticos devem ser comunicados imediatamente às partes interessadas com um plano de ação claro para resolução." Implementando estas políticas explícitas em cada etapa do fluxo Kanban, a equipe pode garantir um processo claro e eficiente, onde as expectativas são geridas e os problemas são rapidamente identificados e resolvidos. Isso leva a uma melhor previsibilidade, qualidade e satisfação do cliente.

No método Kanban, as políticas explícitas são regras ou diretrizes claras que todos na equipe entendem e seguem para garantir a transparência e a eficácia do processo. Aqui estão alguns exemplos de políticas explícitas que podem ser identificadas em um fluxo Kanban: 1. Política de Pull (Puxar) Exemplo: "Os membros da equipe só devem puxar uma nova tarefa quando têm capacidade disponível e a tarefa anterior está concluída." 2. Definição de Pronto (Definition of Ready - DoR) Exemplo: "Uma história de usuário só pode entrar no fluxo do Kanban se todos os critérios de prontidão forem atendidos, como ter aceitação clara e testável critérios e todas as dependências resolvidas." 3. Definição de Feito (Definition of Done - DoD) Exemplo: "Uma tarefa só pode ser considerada concluída se atender a todos os critérios de conclusão, incluindo passar por todos os testes necessários e revisões de código." 4. Limites de Trabalho em Progresso (WIP) Exemplo: "Não deve haver mais do que três tarefas em progresso por membro da equipe em qualquer momento para garantir foco e eficiência." 5. Política de Reabastecimento Exemplo: "O backlog deve ser reabastecido com novas tarefas apenas durante a reunião de planejamento, com a participação de todos os membros da equipe." 6. Políticas de Priorização Exemplo: "As tarefas são priorizadas com base no valor de negócio e urgência, conforme acordado pela equipe e stakeholders." 7. Tratamento de Bloqueadores Exemplo: "Quando uma tarefa está bloqueada, ela deve ser sinalizada imediatamente e tratada na reunião diária de stand-up para resolução." 8. Políticas de Qualidade Exemplo: "Todo o código deve passar por uma revisão de pares antes de ser considerado para deploy, garantindo que os padrões de qualidade sejam mantidos." 9. Frequência de Revisão de Processos Exemplo: "O processo Kanban será revisto a cada duas semanas durante a retrospectiva para identificar oportunidades de melhoria contínua." 10. Gestão de Mudanças Exemplo: "Qualquer mudança nas políticas existentes requer um acordo de toda a equipe e deve ser comunicada de forma clara e registrada para referência futura." As políticas explícitas são essenciais no Kanban, pois ajudam a garantir que todos estejam na mesma página e que o processo seja o mais eficiente possível. Elas também ajudam na identificação e resolução de problemas mais rapidamente, pois fornecem um conjunto claro de expectativas para a equipe seguir.

- Usar no treinamento do Scrum Baixar outros pdfs da aula de po e scrum
- Politicas explicitas
BDD é técnica de desenvolvimento ágil que visa integrar regras de negócios com linguagem de programação, focando o comportamento do software. O foco em BDD é a linguagem e as interações usadas no processo de desenvolvimento de software. Desenvolvedores que se beneficiam destas técnicas escrevem os testes em sua língua nativa em combinação com a linguagem ubíqua (Ubiquitous Language). Isso permite que eles foquem em por que o código deve ser criado, ao invés de detalhes técnicos, e ainda possibilita uma comunicação eficiente entre as equipes de desenvolvimento e testes. A linguagem de negócio usada em BDD é extraída das estórias ou especificações fornecidas pelo cliente durante o levantamento dos requisitos. Alguns frameworks utilizam o conteúdo das estórias escritas em um arquivo de texto como cenários para os testes. Quando Dan North apresentou este conceito em 2003, ele sugeriu um padrão para escrita destes arquivos. Quando Dan North (criador do BDD) fala sobre a técnica, ele sempre esclarece que o propósito não é anular as práticas de TDD, muito pelo contrário, é adicionar a elas uma série de outras vantagens, dentre as quais se podem listar: Comunicação entre equipes: na maioria das empresas de desenvolvimento de software é difícil fazer com que desenvolvedores e testadores trabalhem em conjunto para atingir um objetivo. BDD possibilita esta integração porque os testadores podem escrever os cenários de testes para os desenvolvedores implementarem;Compartilhamento de conhecimento: com desenvolvedores e testadores trabalhando juntos, ao longo do tempo, um irá transferir o seu conhecimento para o outro, criando assim uma equipe multifuncional;Documentação dinâmica: algumas equipes ágeis afirmam que não documentam o sistema porque a manutenção destes artefatos é custosa. Usando os frameworks de BDD estes artefatos são gerados dinamicamente sem nenhum esforço adicional. Alguns, inclusive, geram relatórios em formato HTML, o que irá facilitar uma consulta posterior;Visão do todo: Fergus O’Connell, em sua obra “How to Run Successful High-Tech Project-Based Organizations”(Artech House, 1999), apresenta uma relação dos principais motivos que levamprojetos de software ao fracasso. O primeiro deles é: “os objetivos do projeto não são bem definidos e compartilhados entre todos os envolvidos”. Por este motivo, BDD sugere que os analistas/testadores escrevam os cenários antes mesmo dos testes serem implementados, e desta forma os desenvolvedores terão uma visão geral do objetivo do projeto antes de codificá-lo.

- 👨‍🏫
- Empresa (opcional) / Serviço:
- Data:
- Seu Nome:
- (0) Propósito do Serviço
- (2) Análise da Demanda
- Tipo de demanda
- De onde vem?
- Quem recebe?
- Taxa de Entrada
- Natureza da Demanda
- SLA / Expectativa de entrega
Team building é um processo importante para fortalecer as relações entre os membros de uma equipe, melhorar a comunicação e colaboração e aumentar a produtividade. Existem muitos tópicos e eventos que podem ser utilizados para realizar um bom team building. Aqui estão alguns exemplos: Jogos e desafios: Jogos e desafios são ótimas maneiras de promover a colaboração e o trabalho em equipe. Eles podem ser físicos, como atividades ao ar livre ou jogos de tabuleiro, ou virtuais, como jogos online ou desafios em grupo.Dinâmicas de grupo: Dinâmicas de grupo são atividades que envolvem a participação de todos os membros da equipe. Elas podem ser usadas para melhorar a comunicação, a confiança e a empatia entre os membros da equipe.Workshops e treinamentos: Workshops e treinamentos são ótimas maneiras de desenvolver habilidades e conhecimentos específicos. Eles podem ser usados para melhorar a eficácia da equipe em áreas como liderança, resolução de conflitos, comunicação ou gerenciamento de projetos.Atividades sociais: Atividades sociais, como saídas para happy hours, almoços ou jantares em grupo, podem ser usadas para fortalecer as relações entre os membros da equipe e melhorar a cultura da empresa.Trabalhos voluntários: Trabalhos voluntários são ótimas maneiras de incentivar o trabalho em equipe e promover o engajamento dos membros da equipe com a comunidade.Exemplos de eventos de team building: Escape room: um jogo de equipe em que os membros da equipe precisam trabalhar juntos para encontrar pistas e resolver quebra-cabeças para escapar de uma sala.Workshop de comunicação: um treinamento em que os membros da equipe aprendem técnicas para melhorar a comunicação e a escuta ativa.Jogo de tabuleiro colaborativo: um jogo de tabuleiro em que os membros da equipe precisam trabalhar juntos para alcançar um objetivo comum.Trabalho voluntário em um abrigo de animais: uma atividade em que a equipe trabalha em conjunto para ajudar a cuidar de animais em um abrigo.Dia de aventura ao ar livre: uma atividade ao ar livre em que a equipe participa de atividades como trilhas, escalada ou rafting.Independentemente do evento escolhido, é importante que os membros da equipe estejam engajados e se sintam incluídos. Também é importante que o evento seja adaptado às necessidades e interesses da equipe, para que todos possam se divertir e aprender juntos.

- (1) Fontes de Insatisfação
- Interna
- Externa
- '- Valor agregado para negócio ou cliente +'
- 🏊‍♂️
- (3) Análise de Capacidade
- (5) Definir Classes de Serviço
Forms no google https://docs.google.com/forms/... | https://docs.google.com/forms/d/1XRfjAInyA8GXMbrbaLjz7JATomBtalnAPieAwn444lQ/edit?usp=sharing, https://docs.google.com/forms/...

- (6) Detalhes do Sistema Kanban
- (4) Modelar o Fluxo de Trabalho
- Upstream (preparação/refinamento)
- Downstream (desenvolvimento/entrega)
- User story refinada


## 📌 Exemplo Prático: SAFe

- Banco Digital — 5 squads · 50 pessoas
- ART — Agile Release Train
- Squad Conta
- Squad Cartão
- Squad Pix
- Squad Invest.
- Squad Segurança
- 10 pessoas
- PI Planning — a cada 10 semanas
- Sprint 1
- Sprint 2
- Sprint 3
- Sprint 4
- Sprint 5
- 2 sem
- 5 sprints × 2 semanas = 10 semanas por PI
- Program Board — Dependências
- Conta
- API de autenticação → Segurança
- Integração pagamento → Pix
- Cartão
- Delivery
- Pix
- Notificações → Conta
- Release coordenada de
- Saldo em tempo real → Conta
- Investimentos
- Novo App Mobile
- 50 pessoas
- 5 squads


## 📌 Top

- Mudar de projeto
- Consolidado dos problemas
- Retrabalho por causa do cliente
- O P.O da ONS
- O P.O não tem dominio do negocio
- Histórias são alteradas na planning
- Dev desgastastado
- NG mais quer se comunicar


## 📌 Roteiro base para um bom refinamento

- Você torna o time em robôs ?
- Lean
- Não DESPERDIÇAR O QUE ? TEMPO ???
- Refinamento funcional
- O QUE ?
- Refinamento técnico
- COMO?


## 📌 Épico - Login

- Épico -
- Épico - Home
- Home não logada
- Feature -
- Cadastro com cpf e e-mail
- Login acesso simulado
- Perguntas frequentes
- Campo para prospect
- Chat do whattsapp
- Tira duvidas
- Feature - Cadastro com CPF/email
- Feature - Login por cpf/email
- Feature - Conteúdos free
- Como lead eu devo ter acesso simulado para acessar conteúdo free
- Como um lead eu devo poder tirar minhas duvidas através de um canal watts para efetuar a compra do plano
- colocar exemplo
- US
- Como lead eu devo receber aviso do encerramento do acesso simulado para pode decidir se assinarei o plano
- Como um lead eu devo pode ver perguntas frequentes para conhecer mais o produto


## 📌 3C´s

- 3Cs
- Card
- Conversation
- Confirmation
- A user story precisa estar escrita em algum lugar, em geral um cartão pautado e suficiente.
- A user Story deve ser usada para estimular a discussão do requisito entre o cliente e o time.
- A User Story, precisa estar definida de forma que seja possível confirmar que ela esta o pronta


## 📌 Ex: 3C´s

- 3Cs
- Quem? O que? Porquê?
- Como um Diretor, gostaria de obter o volume de vendas do mês para acompanhar o atingimento das metas
- Como um cliente eu gostaria de visualizar os planos existentes para decidir qual devo comprar
- Como um vendedor eu devo consultar o estoque de um determinado produto para vender corretamente a quantidade ao cliente


## 📌 EAP

- Home da plataforma (Área não logada)
- Cadastro do usuário
- Login do usuário
- Sugestão de conteúdos
- Controle parental
- Play de conteúdos (Contratado)
- Play de conteúdos (free)
- Home da plataforma (Área logada)
- Ofertas de pacotes/conteúdos
- Compra de conteúdos (Assinatura)
- Pagamento
- Cancelamento da assinatura


## 📌 Invest

- Substituir até aqui por linha do tempo
- Independente
- Negociável
- Valiosa
- Estimavel
- Pequena
- Testável
Sempre que possível cuidados devem ser tomados para evitar a introdução de dependências entre as histórias. Dependências entre histórias levas a problemas de priorização e planejamento Dependências dentre histórias trazem mais complexidade ao processo de estimativa.

As histórias não são um contrato explicito com todas as características. Isso é feito em conjunto com o PO. Com o tempo, a historia pode adquirir mais detalhes, ideias de teste e assim por diante.

Uma história de usuário precisa ter valor para o cliente. Se não tiver valor, não deve ser implementada. O dono do produto precisa satisfazer os diversos " clientes" diferentes: Usuários internos, externos entre outros.

Uma boa história deve possibilitar estimativa. Não precisamos de uma estimativa exata, mas apenas o suficiente para ajudar a ordenação e agendar a construção: Há 3 razões comuns de porque uma historia não pode ser estimada com precisão. 1. Informação insuficiente ou falta de conhecimento do time na área de negocio. - Obtenha mais detalhes. 2. Nova tecnologia ou falta de conhecimento do time: - Execute uma historia spike para explorar a tecnologia. 3. Historia grande demais. - Divida a história em outras menores.

Algumas histórias podem ser muito grandes, outras muito o pequenas e outras ter o tamanho ideal. Boas histórias tendem a ser pequenas, mas se forem muito pequenas também vão atrapalhar o planejamento e o bom andamento do projeto. Histórias com o tamanho adequado são aquelas onde é possível implementa-las em no máximo 1 Sprint.

Uma boa história deve ser testável. Isso é, após concluída, alguém pode checar se o resultado obtivo esta de acordo com o que foi definido na história. Aqui entram os critérios de aceitação e bdd.

- História dependente: Como um cliente, eu quero efetuar o pagamento através de diversos meios de pagamento.
- Uma boa história capta a essência não os detalhes.
Exemplos: Para compradores que estão pesquisando pode ser importante manter o carrinho de compras. Para usuários decididos pode ser importante um botão de compra direta e pagamento(checkout)

- Exemplos: Para usuários decididos pode ser importante um botão de compra direta e pagamento(checkout)
Deve reunir um numero de detalhes suficiente através das conversas, para que seja estimado o seu tempo total de realização, o custo de desenvolvimento, e outras métricas que sejam necessárias. Caso a estória não possa ser estimada, e conveniente reavaliá-la e se necessário dividi-la.

- Deve existir um acordo entre o Time e o PO sobre o tamanho máximo de uma história dentro da iteração, sendo maior deve ser quebra-la.
Testabilidade sempre foi uma característica de bons requisitos; o mesmo é aplicável á Histórias. Se o PO não sabe como testar algo, significa que a história ainda não esta clara o suficiente.

- História independente: Como um cliente, eu quero efetuar o pagamento através do cartão de crédito
- História independente: Como um cliente, eu quero efetuar o pagamento através do boleto bancário
Cartões de história são lembres para uma conversa e não requisitos detalhados. O desafio e justamente aprender a incluir somente os detalhes suficientes e necessários

Independente: Histórias são mais facilmente trabalhadas quando são independentes, ou seja, quando não dependem tão fortemente de outras histórias. Negociável: Histórias não são contratos imutáveis; boas histórias focam na essência e não os detalhes de uma feature. Esses detalhes podem mudar/ evoluir durante o trabalho. Valor: A premissa de uma história é que ela agregue valor ao produto, para o cliente. Estimável: O time precisa ser capaz de estimar uma História. Se o time não consegue ainda estimar uma determinada história, isso significa que a história não está clara o suficiente ou que time ainda não compreendeu amplamente a essência da história. Small (Pequena): Boas histórias são pequenas. Deve existir um acordo entre Time e Product Owner sobre o tamanho máximo de uma história dentro da Iteração. Além disso, quando as histórias são menores, as chances de ter uma estimativa mais acurada aumentam. Testável: Testabilidade sempre foi uma característica de bons requisitos; o mesmo é plenamente aplicável à Histórias. Se o PO não sabe como testar algo, HISTÓRIA DE USUÁRIO significa que a história ainda não está clara o suficiente.



## 📌 O que não é

- O que não é:
História não é uma forma de você definir como a funcionalidade será implementada História não é uma forma de se definir cada detalhe do requisito. Não é obrigação contratual nem escrito em pedra. Não é a única forma de levantamento de requisitos para projetos ágeis



## 📌 Checklist

- E se fosse um check-list
1. Histórias devem guiar o desenvolvimento 2. Elas não devem ser escritas por desenvolvedores 3. Elas estimulam a conversação 4. Elas são pequenos fragmentos de informação 5. Elas devem ser negociáveis! 6. Elas devem ser independentes! 7. Elas devem poder ser estimadas! 8. Elas devem poder ser testadas! 9. Elas devem agregar valor para o cliente!



## 📌 Copy of Agenda

- Outras formas de contar historia
- Improvement Story
- Job Story
- Technical Story
- Use Case
- Bugs
- Outras histórias


## 📌 Improvement Story

Você já esteve em uma situação em que achou que história de usuário era “too much”, era um “exagero” para aquela pequena melhoria que precisava ser implementada? Pois é, você não é o único! Todos nós já passamos por isso, mas fique tranquilo que as Improvement Stories vão te ajudar nessa missão. Improvement Stories, ou “histórias para melhoria”, são alternativas bastante interessantes às histórias de usuário e funcionam muito bem em situações em que deseja-se melhorar uma funcionalidade existente, desde que essa melhoria seja relativamente pequena e bastante óbvia, pois focam na solução daquela situação

APLICAÇÃO: As Improvement Stories são recomendas em produtos de software mais “maduros”, bem depois da entrega do MVP (Minimum Viable Product - Produto Minimamente Viável), geralmente em suporte ou BAU (Business as Usual). FORMATO Elas seguem basicamente o formato descrito abaixo.

DICA EXTRA: Improvement Stories também podem ser utilizadas em situações que não se têm certeza se algo é bug, evitando todo aquela discussão se “é bug ou não”. Afinal é mais importante que o time resolva aquela situação ou implemente aquela funcionalidade o mais rápido possível, do que perca tempo discutindo ou tentando achar um culpado.



## 📌 Job Story

Se você já criou um backlog de produto bastante extenso usando a tradicional história de usuário [“Como um , etc”], você certamente já se deparou com a situação em que o usuário não era tão relevante quanto a ação [“Eu quero...”], e que se talvez você tivesse substituído o “Como um consumidor” por “Como um usuário”, não teria feito nenhuma diferença significativa para o entendimento daquela história. Pois bem, se você estiver em uma situação em que você se sinta meio que ‘obrigado’ a identificar um tipo de usuário só porque faz parte do template, ou a definir um usuário ‘genérico’ só pra não deixar o “Como um....” sem preencher, talvez você deva tentar substituir essa história de usuário por Job Story. As Job Stories são uma alternativa interessante às User Stories, principalmente quando se precisa focar mais na situação que será o gatilho daquela ação, do que no tipo de usuário que quer algo. Isso, obviamente, pode variar de item pra item, a depender da necessidade, podendo resultar em um product backlog misto, com histórias de usuário E Job Stories no mesmo backlog, sem problemas.

APLICAÇÃO: Job Stories são indicadas em situações em que é difícil conseguir identificar um usuário específico, ou ainda em cenários em que a situação é mais relevante do que o usuário que irá executar aquela ação.

Job Stories podem também ser eficazes em projetos curtos, onde o tempo e o esforço para treinar e tentar convencer os clientes/times dos benefícios das histórias de usuário e critérios de aceitação são tão grandes, comparado ao tamanho e duração do projeto, que não justifica o esforço.



## 📌 Technical Story

Technical Story talvez seja o modelo mais controverso de todos apresentados. Focando no objetivo e no resultado/valor esperado”. Porém, como o nome sugere, as Technical Stories são mais focadas na parte técnica da implementação e são usadas principalmente em “SPIKES”, embora também possam ser usadas para identificação de requisitos não funcionais. De maneira resumida, SPIKE - originado no XP (Extreme Programming) - trata-se de um pequeno experimento, semelhante a uma investigação, que permite ao time aprender mais sobre uma determinada área da aplicação, geralmente o suficiente para poder realizar a estimativa e minimizar os riscos da implementação de uma funcionalidade.

- APLICAÇÃO: Technical Stories são recomendadas quando se deseja descrever requisitos técnicos, não funcionais e/ou SPIKES.


## 📌 Use Case

Use Cases ou Casos de Uso descrevem uma sequência de ações que permitirão a um ator atingir um ou mais objetivos. Geralmente, eles estão relacionados a um processo bem definido e basicamente descrevem de uma maneira bem estruturada, as interações entre o sistema que será construído e seus atores, que pode ser uma pessoa, um sub-sistema ou um dispositivo físico que interage com esse sistema.

APLICAÇÃO: Casos de uso podem ser usados em projetos onde seja necessário documentar todos os requisitos de uma vez e em bastante detalhe. Uma aplicação interessante de Use Cases fora do âmbito de requisitos é para a identificação dos principais cenários e fluxos para teste de carga (Load testing).

Existem variações desse modelo básico de caso de uso acima apresentado, que incluem coisas como: o nível e o escopo do caso de uso, assim como qualquer fluxo alternativo, qualquer extensão e pós-condição. Na prática, essa complexidade e detalhamento vão variar de caso a caso, dependendo da situação e necessidade.



## 📌 Bugs

Um modelo genérico o bastante para poder ser utilizado em praticamente todas essas situações, e que tem se demonstrado bastante eficaz na identificação e reprodução de problemas deste gênero.

- APLICAÇÃO: Este template pode ser utilizado para identificação, reprodução e resolução de bugs, defeitos, falhas ou erros de software
Este modelo é bastante simples e muito poderoso, pois reune o mínimo de informação necessária para que seja possível realizar uma investigação eficaz, evitando que o time perca tempo buscando/perguntando por informações faltantes.



## 📌 Bugs

DICA EXTRA Caso queira aumentar ainda mais a chance do seu time resolver um bug, defeito, falha ou erro sem precisar perder tempo procurando por informação faltante, adicione ao modelo os items complementares abaixo apresentados A adição dos items complementares pode até não parecer muito significativa, mas certamente é o suficiente para fazer a diferença no time, pois ajuda a evitar perda de tempo tentando adivinhar coisas como: o dispositivo que o usuário estava usando, ou se isso aconteceu no IE or Mozila, ou ainda se foi num ambiente de teste ou em produção.



## 📌 Critérios

- Critérios de aceitação
Os critérios de aceitação garantem o entendimento daquilo que são regras a serem validadas para saber se a história atingiu seu objetivo e valor propostos. Inicialmente e para muitos times, critérios de aceitação são relatos textuais contendo cada uma das regras que envolvem determinada história. Representam prioritariamente condições, restrições ou condições que devem ser atendidas para se ter aceite. Sendo umas das melhores maneiras de ampliar o entendimento de negocio acerca das histórias e funcionalidades. Representam a confirmação da implementação dos REQUISITOS, normalmente apoiadas pelo BDD, sendo seu cenário ideal ter o critérios bem claros com seus cenários de teste finalizando o entendimento ideal para iniciar o desenvolvimento. É uma lista de critérios que precisam ser alcançados para que a User Story atenda os requisitos do usuário e seja aceita pelo Product Owner. Os critérios de aceitação contém informações adicionais que não foram inseridas nas users stories para não poluir o corpo principal do texto.



## 📌 BDD

Dan North apresentou este conceito em 2003: BDD é técnica de desenvolvimento ágil que visa integrar regras de negócios com linguagem de programação, focando o comportamento do software.Comunicação entre equipes: na maioria das empresas de desenvolvimento de software é difícil fazer com que desenvolvedores e testadores trabalhem em conjunto para atingir um objetivo. BDD possibilita esta integração porque os testadores podem escrever os cenários de testes para os desenvolvedores implementarem;Compartilhamento de conhecimento: cDocumentação dinâmica:Visão do todo:

- Dan North


## 📌 Gherkin

- Melhorar olhar a aula do Allan
A notação Gherkin (Dado que – Quando – Então) Descreve comportamentos para testes do Behavior Driven Development (BDD). O objetivo é criar automação de testes a partir da descrição baseada em exemplos (comportamentos) de quando o usuários interage com o sistema, um a um, exemplos reais. Ex: Como usuário, Preciso fazer login, Para ver minhas campanhas de marketing. Poderíamos ter como critérios Dado que estou na página de login, Quando insiro meu nome de usuário e senha corretamente E clico em ‘Entrar’, Então sou levado ao painel. Ex: Na narrativa de Como cliente que comprou um produto, devo poder devolvê-lo, caso esteja com defeito. Um critério de aceitação textual é que ao devolvê-lo com sucesso deve receber o valor integral de volta. Com Gherkin temos um exemplo prático, como: Dado que Jorge comprou um computador por R$10000, Quando ele devolve o computador com sucesso, Então Jorge deve ser reembolsado em R$10000.



## 📌 Importância do prototipo

- Prototipação
Juntando as histórias com critérios de aceitação mais BDD temos uma história mais completa e pronta para ser estimada e desenvolvidas. As histórias podem ser spikes, wireframes ou protótipos de baixa ou alta fidelidade, podem seguir a ideia de um story board contendo ações ou a jornada do usuário nas telas do produto. Vantagens: 1. Apresentar o conceito 2. Demonstrar a capacidade de entrega da equipe 3. Descobrir se a solução é desejável, praticável ou viável 4. Testar e validar antes de implementar 5. Feedback dos usuários 6. Resultado rápidos para o cliente 7. Aprovação para desenvolvimento 8. Entendimento da equipe multi-disciplinar Ferramentas: PapelQuadro brancoMiroMockflowBalsamiqFigmaAxxure



## 📌 Resultado

- Uma boa história
- Contem informações suficientes para ser desenvolvida e testada, deve ser guiada pelo Dor, definição de preparado e sua DoD definição de pronto.
- 3´C
- 3´W
- Criterios
- BDD
- Protótipo
- DOR E DOD


## 📌 Dor

- Todas as US devem ter protótipo
- User story refinada


## 📌 DOD

Definition of Done, também conhecida por DoD, em português, significa definição de feito. É um artefato usado para garantir a qualidade do produto desenvolvido. Essa definição é um acordo aplicável a todas as histórias dos usuários, com o intuito de auxiliar na definição dos pontos necessários para que uma tarefa seja classificada como concluída. Tal acordo pode ser considerado genérico, pois não existe uma regra oficial dos pontos que ele deve abordar. Cada time é responsável por desenvolver a sua definição de pronto segundo as particularidades de cada produto, seu projeto e as necessidade dos usuários Exemplos de Definition of Done Agora que você já sabe o que é Definition of Done, a pergunta que pode surgir é: mas como eu coloco isso em prática com o meu time? Como já foi falado, não existe uma regra. O DoD pode variar de acordo com a decisão do time e especificidades do projeto. Mas é possível citar alguns exemplos genéricos que são eficientes: Testes unitários validados;Testes funcionais aprovados;Média em ambiente;Automação;Critérios de aceite contemplados;Códigos revisados;Product Owner aceita a história. | https://www.objective.com.br/insights/automacao-de-testes-um-pouco-da-nossa-historia/

- Todos os cenários devem ser automatizados
- 100% dos cenários devem passar nos testes
- Deve ser entregue no ambiente de produção
- Função de liga e desliga
- Entrega significa em ambiente de produção
- Testes automatizados prontos (Evidência)
- Liga/desliga da funcionalidade em produção


## 📌 Epicas

- Historias Grandes
São Histórias de Usuários de grande porte, normalmente aquelas que são demasiado grandes para implementar em uma única iteração e, portanto, elas precisam ser decompostas em Histórias do Usuário menores. Normalmente são criadas no inicio da concepção do produto onde se tem grau grade de desejos ao invés de necessidades. Os épicos são difíceis de planejar e estimar



## 📌 Copy of Granularidade

- Refinar o safe em topicos e nao textos
- Definição no SAFe
- SAFe
O ágil então começou a ser pensado para grandes empresas, e surgiu o conceito de “ágil em escala“. Hoje um dos frameworks mais difundidos para lidar com ágil em escala é o SAFe (Scaled Agile Framework). No SAFe: ÉpicosFeatureUser StorySão os principais artefatos de especificação utilizados. Um Epic é o equivalente ao conceito de Módulo. Geralmente temos um sistema e esse sistema é dividido em módulos, que agrupam funcionalidades (geralmente disponíveis através de interface gráfica). Uma Feature faz parte de um Módulo, e possui seus Requisitos Funcionais e suas Regras de Negócio. Uma User Story é uma função da Feature. Equivale aos Requisitos Funcionais de uma interface gráfica, por exemplo. Requisitos Não Funcionais geralmente atendem/suportam mais de um Requisito Funcional ou funcionalidade do sistema. Os Requisitos Não Funcionais equivalem a Feature (afinal o aspecto não funcional do produto também é parte do produto) e seu escopo é representado em User Stories (geralmente chamamos de “histórias técnicas") quebradas e de menor tamanho. Obs.: Para isso devemos usar artefatos como Spike, Débito técnico ou POC

- Epic
- Feature
- User Story
- Task


## 📌 Copy of Granularidade

- Definição no SAFe
O objetivo de um Épico é entregar um tema de negócio. Um épico agrupa 1 ou mais features (funcionalidades/características) que estão no contexto do épico. Duração: Maior que 1 mês, pois a boa prática de previsibilidade preza que uma feature não tenha mais que 1 mês, e um épico deve ter no mínimo 1 feature. Menor que 3 meses, pois a boa prática em contextos ágeis, o ideal é trabalhar com horizontes de 3 meses, revisitando a estratégia do produto a cada trimestre. Feature (Funcionalidade/Característica) O objetivo de uma Feature é entregar uma funcionalidade do produto. Uma Feature agrupa 1 ou mais User Stories (requisitos funcionais) que estão no contexto da Feature. Duração: Menor que 1 mês, pois a boa prática de previsibilidade preza que uma feature não tenha mais que 1 mês e uma feature deve ter no mínimo 1 user story. Maior que 1 semana, pois a boa prática em contextos ágeis, quando menor que 1 semana é pequeno demais (passa a ser uma história). User Story (História de usuário) O objetivo da User Story é realizar uma pequena entrega que represente valor de negócio ao consumidor final. Uma história de usuário agrupa 1 ou mais Tasks (tarefas são atividades diárias que precisam ser realizadas para que a história seja concluída) que estão agrupadas na história. Duração Menor que 1 semana, pois a boa prática de estimativas e controle preza que uma história não tenha mais que 1 semana. Maior que 1 dia, pois a boa prática em contextos ágeis, quando menor que 1 dia é pequeno demais e passa a ser uma task.



## 📌 Granularidade

- Onde estão as Histórias
Vimos que as histórias tem tamanho diferentes, representam desejos de usuárias, servem como lembrete tem tamanhos e nomes diferentes em seus mais variados itens de trabalho. Histórias nas técnicas:

- User Story
- FDD
- SAFe
- Lean Incepition
- PBB
- Outras
- Iniciativas
- Thema / Negócio
- Área de Negocio
- Epic
- MVP
- Feature
- Atividade de negocio
- Feature(ARO)
- Task


## 📌 Finalizando

- Jira
- Issues Types
- Feature
- Campos específicos
- Fluxo específico
- Tela específica
- Épico
- Estória
- Tarefas
- Sub Tarefas
- Bugs


## 📌 Azure

- Workitems types
- Agile process
- Epic
- Form específico
- Hierarquia Parent (features)
- Campos específicos
- Features
- Hierarquia Parent (PBIs)
- Product Backlog items
- Hierarquia Parent (Tasks)
- User story
- Tasks
- Hierarquia Child (PBIs)
- Bugs
- Pode ou não seguir uma hierarquia


## 📌 Não confunda User Storye com Work Item

Assim como os métodos e ferramentas , temos itens de trabalho padrão no Azure, Jira e Kanbanize que são os mais utilizados no momento. Más nada nos impede de criar nosso fluxo de Discovery e Delivery com nossos próprios itens de trabalho

- Basic
- Epic
- Todos os itens dentro do Azure são workitems
- Features
- Habilitador
- Agile
- Product Backlog items
- Melhorias
- Sustentação
- Débtos tecnicos
- User story
- Scrum
- Tasks
- CMMI
- Bugs
- Capability Maturity Model Integration (Modelo de Capacidade e Maturidade Integrado)


## 📌 Injection

Invertendo o Formato das Histórias de Usuários Mike Cohn propõe o seguinte Modelo para se escrever histórias de usuário: Para {objetivo} Como {beneficiado} Quero {funcionalidade} A injeção de Funcionalidades propõe uma formato de diferente que começa pelo valor de negócio

- Mike Cohn
- Anos 90
- Para evitar spam no meu site como um moderador de fórum eu quero que os usuários preencham um captcha antes de comentar. Ou ainda
- Para evitar spam no meu site como um moderador de fórum eu quero que os usuários respondam uma pergunta matemática Ou ainda
- Para evitar spam no meu site como um moderador de fórum eu quero que determinados IPs sejam banidos


## 📌 Invest

Disseminado por Mike Cohn em User Stories Found de 2004, INVEST representa os critérios essenciais de uma história do usuário: IndependenteNegociávelValorosoEstimávelPequeno (Small)Testável Derivados do acrônimo SMART (Específico, Mensurável, Atingível, Relevante, Time-boxed), não devem ser dogmas, mas representam boas práticas recomendadas em requisitos ágeis.

- Mike Cohn


## 📌 Estrutura Issue Type

- Épico
- Feature
- User Story
- Critérios de Aceite
- DoR
- DoD


## 📌 DoR

- User story refinada


## 📌 DoD

- Entrega significa em ambiente de produção
- Testes automatizados prontos (Evidência)
- Liga/desliga da funcionalidade em produção


## 📌 Qual é o tamanho da fonte ?

- Épico - Cadastros
- Feature - Cadastro com CPF/email
- Validar no SEFAZ se o CPF está ativo
- O campo de CPF e email deve estar preenchido
- Garantir que o CPF seja múltiplo de 11
- Critérios de Aceite
- O CPF deve ser validado
- Qual é a cor de background?
- CN1:
- Máscara do CPF
- Cenário cadastro com validação de dados
- Frontend
- 2 horas
- ESTIMAR = CHUTE
- BDD
- Backend
- Dado que
- seja informado o CPF "123456789"
- 4 horas
- Mensagem inválida em vermelho
- Quando
- Cadastrar o cliente
- Escrever o BDD para validar o múltiplo de 11
- Então
- O cliente será cadastrado na plataforma
- Voltar na tela de home não logada
- Itens funcionais (comportamentos)
- Itens técnicos


## 📌 Épico -

- Protótipo aqui
- Feature -
- CN
- BDD
- Validação de CPF
- Itens funcionais (comportamentos)


## 📌 Historias

- INvest
- Dor
- PDF´s e imagens de apoio


## 📌 Liste as histórias candidatas

- Defina a necessidade de priorizar
- Acordos de Time ou Acordos de Trabalho
REUNIÃO ESTRUTURADA - ACORDOS DE TIME / ACORDOS DE TRABALHO O QUE É: Uma sessão para Acordos de Time ou Acordos de Trabalho, é uma reunião estruturada na qual os membros da equipe se reúnem para discutir e estabelecer acordos sobre como eles vão trabalhar juntos. OBJETIVOS: Apoiar na colaboração, comunicação e cumprimento das tarefas.Criar engajamento e corresponsabilização.Definir expectativas claras.Estabelecer acordos mútuos sobre questões como horários de trabalho, prazos, comunicação, responsabilidades e tarefas. COMO FAZER: Prepare-se: antes da sessão, é importante que você se prepare e que esteja bem informado sobre os objetivos, as metas e as necessidades da equipe. Além disso, você deve escolher uma abordagem que funcione melhor para sua equipe, pois existem várias opções disponíveis.Estabeleça uma agenda: crie uma agenda clara e estruturada para a sessão, incluindo todos os pontos importantes que devem ser examinados. Certifique-se de que todos os membros da equipe tenham acesso à agenda antes da sessão.Defina as regras: estabeleça as regras para a sessão e certifique-se de que todos os membros da equipe entendam o que é esperado deles durante uma sessão. Isso pode incluir coisas como: respeitar a opinião de todos, não interromper quando alguém estiver falando, etc.Iniciar uma sessão: inicie uma sessão apresentando o objetivo da mesma e explicando o que é um acordo de equipe. Também é importante enfatizar a importância de ter acordos claros e bem definidos para o trabalho em equipe.Realize atividades: existem diversas atividades que podem ser realizadas durante uma sessão para ajudar a equipe a estabelecer acordos, tais como tempestade de ideias e mapas mentais. Utilize aquela que melhor se adequar à realidade da equipe. Dê oportunidade a equipe para discutir suas expectativas, prioridades e valores para o trabalho em equipe, e a estabelecer acordos claros e bem definidos.Revise os acordos: ao final da sessão revise os acordos definidos e garanta que estes estejam claros e disponíveis para todos.Feedback e melhoria contínua: se necessário, defina as próximas etapas e ações a serem tomadas. Defina também a periodicidade para a revisão dos acordos de trabalho.Novos membros: apresente os acordos para novos membros e oportunize a participação destes em uma revisão e ou redefinição de acordos.

- Regras do time
- Principais papéis
- Agenda do projeto
- Mapa de habilidades
- Mapa de habilidades Pessoais
- Time e papéis
- Domino
- Conheço
- Já ouvi falar
- Não conheço
- Thiago
- Papel
- Eu pareço normal Mas.....
- Nome + Papel
- Propósito
- Entendimento das necessidades
- Mais visão sobre o que precisa ser feito
- Alinhamento do time e área d negocio
- Inspecionar
- Informar impedimentos
- Itajai
- Curitba
- Confiança
- Respeito
- Comunicação
- Metas
- Metricas
- Prioriza o backlog
- Informa os stakeholders sobre o produto
- Prioriza junto com o time
- Visão do produto
- Valida funcionalidade entregue
- Lidera a equipe
- Estima
- Não faz o papel do SM
- Dita o que o time faz
- Não diz como o time deve fazer
- Não delega
- Futebol
- Trilhas
- Honestidade
- Característica mais marcante
- Principal expectativa sobre o projeto
- Churrasco
- Moradia
- Tira duvidas do time
- Scrum
- Hobbies
- Trabalho em equipe
- Aprendizados
- Criatividade
- Compartilhamento de conhecimento
- Dinâmica
- Empatia
- Product Owner
- A cada 15 dias
- Seg 9:00
- terç a quinta da primeira semana
- Todos os dias da segunda semana
- 15 min
- Frequencia / horarios
- Meta
- Valores
- Trabalho
- Feedback
- Organização
- 1 por todos todos por 1
- Sinceridade
- Autonimia
- Pontualidade
- Kanban
- Traga uma foto que te representa
- Team scrum
- Participantes
- GVT ECONET INSIGHT
- Faz...
- Não faz...
- Educação
- Conhecer toda as trilhas do mundo
- Bacharel - Ciências da computação
- Safe
- Meta da sprint
- US estimadas
- Listagem das tasks
- Outcomes
- Familia
- Cursos em agilidade + KSD + KSI + PSM etc...
- Amigos
- Replicar agilidade pra vida
- MBA - Ciência de dados
- Facilita
- Remove bloqueios
- coaching
- Cerimonias
- guardião do framework
- Não coda
- Não diz como
- Não é baba do time
- Não define framwork do desenvolvimento
- Não testa
- Não delega tarefas
- Chefe de estado Débora
- Nexus
- Cachorro: Lucky
- Netto
- Eric
- Planning
- Daily
- Deve existir...
- Não pontua story points
- Controla o timeboxe
- Fomenta o Scrum
- Fomenta evolução da equipe
- Não prioriza o backlog
- não estima
- Não faz métricas individuais
- não é chefe
- Agilista
- XP
- Criar o estatuto com os que mais apareceram
- Mentira
- Competição
- Falta de objetivo/proposito
- Desmmotivação
- Desrespeito
- Falta de colaboração
- Product Discovery
- bullying
- Medo
- Egoismo
- Individualismo
- Lean Inception
- Desenvolve com autonomia e sustentabilidade
- Faz parte das decisões técnicas do projeto
- Ajuda o PO no refinamento
- Colabora com outros Devs
- Se compromete com a meta
- ajuda no DOD
- Altera prioridade
- Cancela sprint
- Cria historias
- Prioriza backlog
- Design Sprint
- Devs / UX
- M3.0
- Review
- Retro
- Não Deve existir...
- Entendimento Tecnico
- Entendimento Funcional
- Estatuto
- No time _____ nossas reuniões sempre terão:
- Camera Aberta
- Foco
- Abertura
- Escuta ativa
- Semanal
- Quintas as 15:00 F
- Segundas as 15:00 T
- QA
- No time _____ nossas reuniões nunca terão:
- Discussões ou comentários Politicos
- Discussões ou comentários Religiosos
- Discussões ou comentários Sexistas
- PO + Devs
- SM
- No time _____ nossas ideias sempre Serão:
- Ouvidas sem julgamento
- Apresentados pontos positivos e negativos
- Histórias prontas para codar
- Dor e Dod
- US refinadas que atendam o DOR
- No time _____ nossas decisões sempre Serão:
- Concensuais
- Votadas caso não haja consenso
- Refinamento Técnico/ funcional
- No time _____ nosso ambiente sempre Sera:
- Colaborativo
- Comunicativo
- Exemplos
- Refine
EXEMPLO (Time_050 - 59566): Menu: CÁLCULOS > CONSULTAR TAXAS DE REFERÊNCIA Habilitar a funcionalidade para que seja possível o uso de usinas dpp (agg_e_usinadpp) ao manter as taxas de referência. Também ordernar o conjunto de usinas por ordem crescente na combo de seleção da usina na modal do cadastro. <<protótipo>> História de usuário: Consultar taxas de referência com uso de usinas DPP e ordenação por ordem crescente Como um usuário do sistema, eu quero ser capaz de consultar as taxas de referência utilizando usinas DPP, e também quero que as opções de usinas sejam ordenadas por ordem crescente para facilitar a seleção. Critérios de aceitação: A opção para utilizar usinas DPP deve estar disponível na tela de consulta de taxas de referência.A lista de opções de usinas deve ser ordenada por ordem crescente na modal de cadastro.As taxas de referência devem ser exibidas corretamente quando as usinas DPP são selecionadas.As taxas de referência devem ser exibidas corretamente para usinas que não são DPP. Cenários: Cenário 1: Consultar taxas de referência com uso de usinas DPP Dado que eu estou na tela de consulta de taxas de referência E seleciono a opção de utilizar usinas DPP E seleciono uma usina DPP na lista de opções Quando eu clico em "consultar" Então as taxas de referência para a usina DPP selecionada devem ser exibidas corretamente na tela. Cenário 2: Consultar taxas de referência sem uso de usinas DPP Dado que eu estou na tela de consulta de taxas de referência E seleciono a opção de não utilizar usinas DPP E seleciono uma usina que não é DPP na lista de opções Quando eu clico em "consultar" Então as taxas de referência para a usina selecionada devem ser exibidas corretamente na tela BDD (Behavior Driven Development): Dado que estou na tela de consulta de taxas de referência Quando seleciono a opção de utilizar usinas DPP E seleciono uma usina DPP na lista de opções E clico em "consultar" Então as taxas de referência para a usina DPP selecionada são exibidas corretamente na tela Dado que estou na tela de consulta de taxas de referência Quando seleciono a opção de não utilizar usinas DPP E seleciono uma usina que não é DPP na lista de opções E clico em "consultar" Então as taxas de referência para a usina selecionada são exibidas corretamente na tela

- Modelos e Exemplos de Padrões de Entrada de Demanda
- IDENTIFICAÇÃO
- AQUECIMENTO
- EXPECTATIVAS
- Features vinculadas a épicos
- Estórias de usuario vinculadas a features
- User Story Como um <Tipo de usuário> Eu quero <Ação/Objetivo> Para que <Porque/Resultado esperado>
- Trilhas / Surf
- Fura fila seguindo modelos de priorização
- Improvement Stories, ou “histórias para melhoria” Nós temos <Situação do momento>, Nós queremos ter <Situação desejada>, Para que <Porque/Resultado esperado>
- Critérios de Aceite
- O CPF deve ser validado
- ACORDOS PARA A SESSÃO
- MBA - Gestão de serviços em TI
- 👨‍🏫
Technical Story (História Técnica) A fim de OU Para <Atingir um objetivo>, <Um sistema ou persona> precisa < 'Fazer' alguma ação> Resultado esperado: <Relatório da investigação> OU <Lista de ações que serão incorporadas no backlog

- Respeitar a opinião de todos.
- Empresa (opcional) / Serviço:
- Data:
- Seu Nome:
- Ter um escalonamento de medidas para gargalos
- Estar presente integralmente.
- Manter a câmera aberta.
- Dado que
- seja informado o CPF "123456789"
- (0) Propósito do Serviço
- Cenário: xyz
- (2) Análise da Demanda
- Job Story Quando <Situação> Eu quero <Motivação> Para que eu possa <Resultado esperado>
- ACORDOS DO TIME MASH.
- AGENDA
- Tipo de demanda
- De onde vem?
- Quem recebe?
- Taxa de Entrada
- Natureza da Demanda
- SLA / Expectativa de entrega
- ENTENDIMENTO / REFINAMENTO:
- SPRINT E DAILY
- ENTRADA DE DEMANDAS:
- 3 W´s
- Seja feito o entendimento do negocio
- Refinamento funcional
- Seja o entendimento Tecnico
- 2 x por semana
- 2 horas
- Não seja na segunda e na sexta
- Terças e Quintas
- Não pode ser segunda feira
- Quarta e Sexta ?
- Aberto a alinhamento semanal
Use Case (Caso de Uso) Objetivo <O que o ator quer atingir> Pré-condições <Condições que devem ser verdade antes to caso de uso iniciar> Ator primário <Usuários, papéis, tipos de usuários> Cenário principal de sucesso <Descreve o passo-a-passo de um caso de uso de sucesso> Pós-condições <Condições que são verdades após um caso de uso encerrar com sucesso

- Luiz
- Fred
- Bibiana
- Simone
- Fabio
- Pitta
- Wallace
- Historia padronizada
- Card cadastrado no TFS
- Revisão de HST da reunião anterior
- Task
- Quando
- Cadastrar o cliente
- (1) Fontes de Insatisfação
- Dependências?
- Interna
- Externa
- 🏊‍♂️
Bugs Título <Breve descrição do problema> Passo-a-passo <Passo-a-passo de como reproduzir o problema> 1. Passo 1 2. Passo 2 3. ... Comportamento esperado <Saída esperada/correta> Comportamento atual <Saída atual> URL <Link para a página onde o problema foi encontrado> Ambiente <Ambiente onde o problema foi encontrado - ex. Dev/QA/STG/PRD> Screenshot <Evidências/fotos/mensagens de erro ou qualquer fato relevante> Versão do navegador <Versão vigente do dispositivo onde problema ocorreu> Dispositivo <Tipo de dispositivo - ex. computador, tablet, celular> Tipo de usuário <Tipo de usuário - ex. vendedor, admin, visitante> Comentário <Qualquer comentário relevante>

- (3) Análise de Capacidade
- (5) Definir Classes de Serviço
- RETROSPECTIVE:
- OUTROS:
- REVIEW:
- Ex.: ferramentas, pessoas, ...
- DoR
- Usar invest e padrão 3W's
- Então
- O cliente será cadastrado na plataforma
- DoD
- Está aderente aos padrões de codificação.
- Códigos revisados
- Está aderente as tecnologias da companhia
- Deve atender critérios de perfomance
- Testes automatizados prontos (Evidência)
- (6) Detalhes do Sistema Kanban
- (4) Modelar o Fluxo de Trabalho
- Task 1
- OBSERVAÇÕES:
- Upstream (preparação/refinamento)
- Task 2
CRITÉRIOS DE ACEITAÇÃO: definir as condições que devem ser satisfeitas para que uma determinada funcionalidade ou requisito do sistema seja considerado completo e atenda às expectativas do usuário. Definido pelo PO, na entrada da demanda.Define escopo, limitando até onde será desenvolvida a funcionalidade.Estabelece critérios de qualidade e teste (guia QA para aferir se a funcionalidade está ou não de acordo).Critérios para a definição do DoD. CENÁRIO: definir o comportamento esperado do sistema considerando a interação do usuário e a resposta do sistema. BDD (Behavior Driven Development): enfatiza a colaboração entre desenvolvedores, testadores e clientes para garantir que todos entendam e estejam de acordo com os requisitos do sistema. No BDD os requisitos são expressos em termos de comportamento esperado do sistema em determinados cenários. O BDD é usado para ajudar a equipe a entender e especificar o comportamento do sistema e para criar testes automatizados que verificam esse comportamento.

- Task 3
- Downstream (desenvolvimento/entrega)
- User story refinada
- Stakeholder
- Influência x Interesse
- Ação
- Meio
- Frequência
- Informação
- Gestor do Projeto
- Gerenciar de Perto
- Status Report
- E-mail / Dashboard
- Status Report / Financeiro
- Entrega significa em ambiente de produção
- Liga/desliga da funcionalidade em produção
- Orgão municipal fiscalização de transito
- Interface / e-mail
- Diário
- Report operacional
- Priorize
- Manter Informado
- Liderança dos bairros impactados
- Informativo
- E-mail / Whatsapp
- Mensal
- Itinerário / Preço / Horário
- Arquivos
- Livros
Template de Acordos de Trabalho Identificação Time: [Nome do Time] Data: [Data Atual] Versão: [Versão do Documento] Participantes: [Lista de Participantes] Aquecimento Check-in: Em uma palavra, registre seu sentimento/energia. Expectativas Cada membro da equipe compartilha suas expectativas para o trabalho em equipe e o que espera dos outros membros. Acordos para a Sessão Respeitar a opinião de todos. Não interromper quando alguém estiver falando. Estar presente integralmente. Manter a câmera aberta. Agenda Introdução (05 minutos) Apresentação do facilitador e dos membros da equipe. Explicação do objetivo da sessão e do que é um acordo de trabalho. Atividade de Aquecimento (15 minutos) Uma atividade para que a equipe se conheça melhor e se sinta confortável para compartilhar suas expectativas. Revisão das Expectativas (20 minutos) Discussão das expectativas, garantindo que todos tenham a oportunidade de falar e que haja um entendimento mútuo. Estabelecimento dos Acordos (40 minutos) Com base nas expectativas, a equipe estabelece acordos claros e bem definidos para o trabalho em equipe. Os acordos podem incluir horários de trabalho, prazos, comunicação, responsabilidades e tarefas. Revisão e Ajuste dos Acordos (10 minutos) Revisar e ajustar os acordos, se necessário. Comprometimento da equipe com os acordos estabelecidos. Encerramento (15 minutos) Resumir os acordos estabelecidos. Coletar feedback sobre a sessão. Agradecer a equipe pela participação e definir as próximas etapas e ações a serem tomadas. Acordos do Time Horários de Trabalho: [Detalhes dos Horários] Qualidade do Trabalho: [Padrões de Qualidade] Prazos: [Definição e Acompanhamento de Prazos] Comunicação: [Canais e Expectativas de Comunicação] Conflitos: [Resolução de Conflitos] Ferramentas e Tecnologias: [Ferramentas Utilizadas] Processo / Fluxo: [Metodologia e Fluxo de Trabalho] Outros: [Outros Acordos] Observações Comprometimento do time em cumprir os acordos de trabalho. - Check-out: Em uma palavra, registre seu sentimento/energia. Este template serve como um guia para estabelecer acordos de trabalho eficazes dentro de uma equipe, promovendo colaboração, comunicação e corresponsabilização.

Objetivo: Auxiliar o time a entender o que é necessário para começar a desenvolver a nova funcionalidade, com a ferramenta 7D temos uma visão das 7 dimensões da feature, sendo elas: Usuáro: Quem irá utilizar a funcionalidade;Interface: Em qual momento ou onde é possível encontrar essa funcionalidade;Ações: O que é necessário para que o usuário faça uso dessa funcionalidade;Dados: Quais dados é necessário para utilizar essa funcionalidadeRegras de negócio: Quais regras/requisitos estão relacionadas a essa funcionalidade;Qualidade: qual a qualidade da funcionalidade oferecida;Ambiente: onde essa funcionalidade estará disponível. Método: Para dinâmicas de refinamento é interessante participar ao menos um desenvolvedor de cada área do projeto (iOS, Android e/ou API), tester do projeto, designer e o Product Owner. Primeiramente defina qual funcionalidade será analisada através da dinâmica e peça ao P.O. para dar uma explicação geral sobre. Utiliza entre 3 a 8 minutos para preencherem em conjunto cada uma das 7 dimensões da dinâmica. Após finalizada a dinâmica, a funcionalidade pode ser considerada como definida para ser desenvolvida. Timebox: Explicação sobre a dinâmica: 5 minutosDefinição e explicação geral da funcionalidade pelo P.O.: até 10 minutosPreenchimento de cada dimensão: de 3 a 8 minutos

- Praticioner
- Assessment
- Papéis e Responsabilidades
- Head de Performance
- Head de Produto - CPO
- Head de Agilidade
- CTO
- DIRETORIA
- CONSELHO
- Estrutura
- NÃO É
- Empresas
- Filiais
- ESTRATÉGICO CORPORTATIVO
- Hierarquia de Backlog
- Cadeia de Valor
- FAZ
- NÃO FAZ
- Projeto
- Produto
- Métricas de Eficácia (de Produto)
- Métricas
- NPS
- Ativação
- ROI
- ANUAL
- Churn
- Faturamento
- Vendas
- Business/Epic Owner
- STE - Solution Train Engenieer
- Enterprise Agile Coach
- Áreas
- Alianças
- ESTRATÉGICO
- Épicos
- Apoia vários ARTs
- Não é chefe de PMs
- Não é chefe de RTEs
- Roadmap
- Customer Leadtime
- QUARTER
- Product Manager
- RTE
- Agile Coach
- Tático + Estratégico
- Departamentos / Áreas
- Tribos
- TÁTICO
- Funcionalidades
- Apoia setores da organização
- Escala agilidade
- Tem visão sistêmica
- Capacita agilistas de times
- Orquestra a cadência de entregas entre vários times
- Apoia diversos papéis
- Apoia times
- Não é chefe de SM/AM
- Define o Roadmap de Features com base nos OKRs
- Faz levantamento de hipóteses de negócio
- Olha para a vazão das features
- Define o roadmap do produto com base nos OKRs
- Garante e apoia o DOR (definition of Ready) e DOD (definition os Done) de Features
- Olha para o leadtime das Features
- Olha para métricas de leadtime, cycletime e vazão do time
- Domina métricas de eficiência e eficácia
- Forecast (Previsibilidade)
- burndown / burnup
- Leadtime / cycletime / troughput
- Scrum Master / Agile Master
- Devs
- Time
- Squad
- Tasks / User stories
- Define Critérios de Aceite
- Gerencia riscos e dependências (negócio ou técnica) com outros times
- Remove impedimentos
- Gestão do Backlog
- Apoia o time a desenvolver sua autonomia
- Tem a Visão de Negócio
- Escreve HST
- Facilitar cerimônias
- Guia o time no processo/fluxo
- Estima HST/tasks
- Comando e controle
- Estimativa de desenvolvimento
- Não é chefe do time
- Não estima pelo time
- Garante e apoia o DOR (definition of Ready) e DOD (definition os Done) de HST
- Realizar os testes de aceitação de stories.
- Olha para a vazão do time
- Olha para o Lead Time das US
- Monitora e aponta os riscos no nível de squad/time
- Domina métricas de eficiência
- Task / Story Points
- ITERAÇÃO / SPRINT
- Métricas de Eficiência
- Pergunte para o CARD
- O que precisamos fazer para o card avançar?
- Todos cards tem um dono?
- Existe algum card urgente?
- O que podemos finalizar hoje?
- Tem algum card que podemos puxar agora?
- O que podemos atacar em conjunto?
- Tem alguém com muitos cards?
- Adicionar dinamica US com BDD
- Explicar sobre itens de trabalho x user storyes
- Outras Formas
- Story + Critérios + BDD


## 📌 Note que o valor permanece, mas a funcionalidade pode mudar. Por isso é importante que o time foque em obter o

Narrativa (Quem – O que – Porquê) A ideia era perguntar ao usuário as suas necessidades e ir registrando-as em pequenos cartões que poderiam ser então ordenados, priorizados, finalmente a seu tempo, ter seu entendimento refinado. Ao natural surgiram conceitos como 3C (Ron Jeffries), INVEST e MoSCoW, também os critérios de aceitação, uma forma natural para descrever as regras essenciais envolvidas na validação daquela história por aquele usuário. Com o tempo consolidou-se a imagem de histórias do usuário como cartões com a sua narrativa de um lado e os seus critérios de aceitação do outro, ao mesmo tempo mínimos e suficientes para a compreensão do que e porque o usuário desejava ou necessitava tal funcionalidade. Um nome que também precisa ser citado nesta retrospectiva das histórias é o de Mike Cohn, responsável pelo antológico site da Mountain Goat SW,
