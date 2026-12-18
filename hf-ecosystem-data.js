// Ecossistema Hugging Face & Concorrentes (18 Plataformas Verificadas em 5 Camadas)
// Cada entrada inclui: descrição, 5 pilares (quando/onde/como/porque/comOQue), camada, modelo de preço, diferencial, comando/snippet e link oficial.
(function () {
    function buildPlatformContent(p) {
        return `
## ${p.icon} O que é ${p.name}?
${p.overview}

### 📊 Ficha Técnica Rápida
| Dimensão | Detalhe |
| :--- | :--- |
| **Camada do Ecossistema** | ${p.layer} |
| **Licença / Abertura** | ${p.openness} |
| **Modelo de Preço** | ${p.pricing} |
| **Melhor Para** | ${p.bestFor} |
| **Vs. Hugging Face** | ${p.vsHf} |

---

## ⚡ Como Começar na Prática
\`\`\`bash
${p.quickCmd}
\`\`\`

### ✨ Principais Pontos Fortes
${p.pros.map(x => `- ${x}`).join('\n')}

### ⚠️ Limitações & Pontos de Atenção
${p.cons.map(x => `- ${x}`).join('\n')}

---

> 🔗 **Site / Documentação Oficial:** [${p.officialLabel}](${p.officialUrl})
`.trim();
    }

    const RAW = {
        '1. Hugging Face (O Ecossistema Completo)': [
            {
                id: 'hf-hub-core', name: 'Hugging Face Hub', title: '01 · Hugging Face Hub (3,34M+ Modelos · 1,19M+ Datasets)', icon: '🤗',
                layer: 'Hub Público & Privado de IA', openness: 'Open-Source Core + SaaS',
                pricing: 'Free ($0) · PRO ($9/mês) · Team ($20/user) · Enterprise ($50+/user)',
                bestFor: 'Descobrir, versionar e baixar modelos open-weight, datasets e bibliotecas padrão (transformers/diffusers)',
                vsHf: 'É a referência central ("GitHub da IA") — mais de 3,34M modelos, 1,19M datasets e 1,56M Spaces.',
                description: 'O maior repositório aberto de IA do mundo: versionamento Git-LFS para pesos de modelos, datasets, model cards, benchmarks e as bibliotecas Python mais usadas (transformers, diffusers, peft, trl, smolagents).',
                triggers: ['pip install -U huggingface_hub transformers && hf auth login'],
                quando: 'Sempre que precisar encontrar modelos open-weight (Llama, Qwen, DeepSeek, Gemma, FLUX), baixar datasets ou versionar seus próprios fine-tunings.',
                onde: 'Na pesquisa de modelos, pipelines de treino/fine-tuning Python e gestão privada de modelos de squads de IA.',
                como: 'Crie uma conta gratuita, autentique com `hf auth login` e use `transformers` ou `hf download` para puxar pesos em safetensors/GGUF.',
                porque: 'Concentra quase 100% dos lançamentos open-weight globais com documentação padronizada (Model Cards) e licença explícita.',
                comOQue: ['Ollama', 'vLLM', 'OpenRouter', 'Atlas Global de Modelos'],
                overview: 'O **Hugging Face Hub** consolidou-se como o **"GitHub da Inteligência Artificial"**, ultrapassando **3,34 milhões de modelos**, **1,19 milhão de datasets** e **1,56 milhão de Spaces** mantidos por mais de 13 milhões de desenvolvedores e pesquisadores.',
                quickCmd: 'pip install -U "huggingface_hub[cli]" transformers\nhf auth login\nhf download Qwen/Qwen3-8B --local-dir ./models/qwen3-8b',
                pros: [
                    'Maior catálogo mundial de modelos (LLM, visão, áudio, robótica, 3D) e datasets curados.',
                    'Bibliotecas abertas líderes da indústria: `transformers`, `diffusers`, `accelerate`, `peft`, `trl`, `datasets`, `smolagents`.',
                    'Plano PRO ($9/mês) oferece 1 TB privado, 8x cota ZeroGPU e $2/mês em créditos de inferência.'
                ],
                cons: [
                    'Nem todo modelo listado é livre para uso comercial — é obrigatório conferir a licença no Model Card.',
                    'Para inferência em altíssima escala de produção, muitas empresas usam o HF como repositório e servem via vLLM, Fireworks ou Together.'
                ],
                officialLabel: 'huggingface.co', officialUrl: 'https://huggingface.co'
            },
            {
                id: 'hf-inference-providers', name: 'HF Inference Providers', title: '02 · HF Inference Providers (Gateway 50+ Provedores · 0% Markup)', icon: '⚡',
                layer: 'Gateway / Roteador API Unificado', openness: 'API OpenAI-Compatible',
                pricing: 'Pay-as-you-go com 0% markup sobre o provedor parceiro (créditos no Free/PRO)',
                bestFor: 'Chamar modelos open-weight via 1 chave HF usando a infra de Together, Groq, Cerebras, Fireworks, Replicate e DeepInfra',
                vsHf: 'Substituiu a antiga Serverless API monolítica por um gateway multi-provedor unificado (`router.huggingface.co/v1`).',
                description: 'Roteador oficial da Hugging Face compatível com SDK da OpenAI que conecta mais de 50 provedores externos de inferência sem taxa adicional (zero markup).',
                triggers: ['https://router.huggingface.co/v1/chat/completions'],
                quando: 'Quando quiser testar rapidamente dezenas de modelos do Hub via API sem criar conta separada em 10 provedores.',
                onde: 'Em protótipos, backends Node/Python e benchmarks comparativos de modelos open-weight.',
                como: 'Aponte o `base_url` do SDK da OpenAI para `https://router.huggingface.co/v1` passando seu `HF_TOKEN`.',
                porque: 'Centraliza faturamento e autenticação em 1 token com transparência total de custo (0% de markup).',
                comOQue: ['OpenRouter', 'Together AI', 'Groq', 'Fireworks AI'],
                overview: 'O **HF Inference Providers** transforma seu token do Hugging Face em um passaporte único para chamar modelos hospedados em parceiros especializados (Groq, Cerebras, Together, Fireworks, DeepInfra, Nebius, Replicate, fal.ai) com seleção automática por velocidade ou preço.',
                quickCmd: 'curl https://router.huggingface.co/v1/chat/completions \\\n  -H "Authorization: Bearer $HF_TOKEN" \\\n  -H "Content-Type: application/json" \\\n  -d \'{"model":"Qwen/Qwen3-32B:fastest","messages":[{"role":"user","content":"Olá!"}]}\'',
                pros: [
                    'Zero markup: paga exatamente o preço de tabela do provedor parceiro.',
                    'Sufixos inteligentes como `:fastest` ou `:cheapest` roteiam automaticamente.',
                    'Compatível 100% com o SDK oficial da OpenAI.'
                ],
                cons: [
                    'Depende da disponibilidade dos provedores parceiros; para SLA contratual rígido, o contrato direto ou Dedicated Endpoint é preferível.'
                ],
                officialLabel: 'HF Inference Providers Docs', officialUrl: 'https://huggingface.co/docs/inference-providers'
            },
            {
                id: 'hf-spaces-zerogpu', name: 'HF Spaces & ZeroGPU', title: '03 · HF Spaces & ZeroGPU (Demos Gradio/Streamlit/Docker)', icon: '🚀',
                layer: 'Hospedagem de Demos & Apps de IA', openness: 'Open Demos (Gradio/Streamlit/Docker)',
                pricing: 'CPU Basic Grátis · ZeroGPU compartilhado grátis (PRO tem 8x prioridade) · GPUs dedicadas por hora',
                bestFor: 'Publicar demos interativas de IA, PoCs para stakeholders e portfólio técnico em minutos',
                vsHf: 'Mais de 1,56 milhão de Spaces publicados — vitrine interativa onde a comunidade testa modelos no navegador.',
                description: 'Hospedagem nativa de aplicações web de IA (Gradio, Streamlit, HTML/JS ou Docker) com alocação dinâmica de GPU (ZeroGPU) sem pagar por GPU ociosa.',
                triggers: ['git push origin main  # deploy automático em huggingface.co/spaces'],
                quando: 'Ao validar uma PoC com o PO/cliente, publicar um demo de áudio/imagem/LLM ou testar modelos novos sem instalar nada localmente.',
                onde: 'Em Discovery de produto, workshops de IA e validação rápida de modelos open-weight.',
                como: 'Crie um Space no Hub escolhendo Gradio ou Docker, suba seu `app.py` e ative ZeroGPU se precisar de aceleração sob demanda.',
                porque: 'Reduz de dias para minutos o tempo entre um notebook experimental e um link clicável para toda a empresa testar.',
                comOQue: ['Gradio', 'Modal', 'Vercel', 'Replicate'],
                overview: 'Os **Hugging Face Spaces** permitem rodar demos interativas com zero configuração de servidor. Com **ZeroGPU**, GPUs NVIDIA potentes são alocadas dinamicamente apenas durante a execução de cada chamada e liberadas logo depois.',
                quickCmd: 'pip install gradio\n# Crie app.py com gr.Interface(...) e faça push para:\n# https://huggingface.co/spaces/SEU_USUARIO/meu-demo',
                pros: [
                    'Tier gratuito excelente para demos públicas em CPU e ZeroGPU.',
                    'Cada Space Gradio gera automaticamente uma API pronta para consumo.',
                    'Suporte completo a Docker customizado e Spaces privados no plano PRO/Team.'
                ],
                cons: [
                    'Spaces gratuitos entram em sleep após inatividade e ZeroGPU tem fila/limites por usuário.'
                ],
                officialLabel: 'Hugging Face Spaces', officialUrl: 'https://huggingface.co/spaces'
            },
            {
                id: 'hf-endpoints-jobs', name: 'HF Endpoints & Jobs', title: '04 · HF Dedicated Endpoints & Jobs (Produção & Treino)', icon: '🏭',
                layer: 'Infraestrutura Dedicada & Fine-Tuning', openness: 'Single-Tenant AWS/Azure/GCP',
                pricing: 'Por hora de GPU/CPU dedicada (ex: CPU ~$0,033/h; GPUs L4/A10G/L40S/H100/H200 sob demanda)',
                bestFor: 'Servir modelos privados/fine-tuned com scale-to-zero, VPC/PrivateLink e rodar jobs de treino sob demanda',
                vsHf: 'Camada enterprise gerenciada da HF que compete com SageMaker Endpoints, Baseten e RunPod.',
                description: 'Deploy em 1 clique de qualquer modelo do Hub em infraestrutura dedicada (AWS, Azure ou GCP) com autoscaling, scale-to-zero e Jobs pagos por minuto para treino/avaliação.',
                triggers: ['hf jobs run --flavor l4x1 python train.py'],
                quando: 'Quando precisar servir um modelo privado/fine-tuned com dados sensíveis, sem compartilhar GPU com terceiros.',
                onde: 'Em ambientes de produção corporativa com requisitos de latência previsível e isolamento.',
                como: 'Selecione o modelo no Hub → Deploy → Inference Endpoints → escolha região AWS/Azure/GCP, GPU e política de scale-to-zero.',
                porque: 'Elimina manutenção manual de clusters Kubernetes/vLLM mantendo os pesos dentro de endpoints isolados.',
                comOQue: ['vLLM', 'RunPod', 'Modal', 'AWS Bedrock'],
                overview: 'Os **Dedicated Inference Endpoints** e **HF Jobs** permitem colocar modelos open-weight (ou seus próprios checkpoints privados) em produção com containers otimizados (vLLM, TGI, TEI) e faturamento transparente por hora/minuto.',
                quickCmd: '# Submeter job de treino/eval sob demanda via CLI:\nhf jobs run --flavor a10g-small --secrets HF_TOKEN python eval.py',
                pros: [
                    'Deploy em poucos cliques direto de qualquer repositório do Hub.',
                    'Scale-to-zero economiza drasticamente fora do horário comercial.',
                    'PrivateLink e conformidade SOC2/HIPAA nos planos Enterprise.'
                ],
                cons: [
                    'Custo por hora de GPU pode ser maior que aluguel bruto em provedores bare-metal (RunPod/Vast.ai).'
                ],
                officialLabel: 'HF Inference Endpoints', officialUrl: 'https://huggingface.co/inference-endpoints/dedicated'
            }
        ],
        '2. Hubs & Registries Concorrentes': [
            {
                id: 'comp-modelscope', name: 'ModelScope (Alibaba)', title: '05 · ModelScope (Maior Rival do HF na Ásia · Casa do Qwen)', icon: '🌏',
                layer: 'Hub de Modelos & Datasets', openness: 'Open-Source Hub + SDK Python',
                pricing: 'Grátis para download/comunidade · Compute pago no Alibaba Cloud',
                bestFor: 'Acesso primário a modelos chineses de ponta (Qwen, DeepSeek, Wan, GLM, FunASR) e datasets asiáticos/multilíngues',
                vsHf: 'Principal concorrente direto do Hugging Face em escopo completo (modelos + datasets + studios + pipelines), líder absoluto na China.',
                description: 'Hub aberto mantido pela Alibaba Cloud com milhares de modelos de texto, visão, vídeo (Wan) e voz, sendo o canal primário da família Qwen e do ecossistema open-source chinês.',
                triggers: ['pip install modelscope && modelscope download --model Qwen/Qwen3-8B'],
                quando: 'Quando quiser baixar lançamentos da Alibaba/Qwen/Wan no minuto zero, explorar datasets asiáticos ou ter um mirror alternativo ao Hugging Face.',
                onde: 'Em projetos com modelos Qwen, vídeo generativo (Wan 2.1/2.2), OCR/ASR avançado e contingência de mirrors.',
                como: 'Instale `pip install modelscope` ou navegue em `modelscope.cn` (há versão internacional em inglês).',
                porque: 'Muitos modelos open-weight de altíssimo nível nascem primeiro no ModelScope e funcionam como espelho confiável fora do HF.',
                comOQue: ['Qwen 3', 'DeepSeek', 'Hugging Face Hub', 'vLLM'],
                overview: 'O **ModelScope** replica a experiência completa do Hugging Face (Modelos, Datasets, Studios estilo Spaces e SDK próprio), com forte foco em modelos multimodais, áudio/fala (FunASR), geração de vídeo (Wan) e toda a linha **Qwen**.',
                quickCmd: 'pip install modelscope\nmodelscope download --model Qwen/Qwen3-8B --local_dir ./qwen3-8b',
                pros: [
                    'Lançamentos imediatos de Qwen, Wan (vídeo), FunASR (voz) e modelos de laboratórios chineses.',
                    'Mirror estratégico excelente caso algum repositório sofra restrições regionais.',
                    'SDK Python simples compatível com fluxos PyTorch.'
                ],
                cons: [
                    'Parte da documentação da comunidade e fóruns está primariamente em mandarim.',
                    'Menor comunidade ocidental comparada ao Hugging Face.'
                ],
                officialLabel: 'modelscope.cn', officialUrl: 'https://www.modelscope.cn'
            },
            {
                id: 'comp-kaggle', name: 'Kaggle Models (Google)', title: '06 · Kaggle Models (Hub + Datasets + GPUs Grátis)', icon: '🏆',
                layer: 'Hub de Modelos, Datasets & Notebooks', openness: 'Comunidade Aberta (Google)',
                pricing: '100% Grátis (cota semanal de GPU T4/P100 e TPU nos Notebooks)',
                bestFor: 'Baixar modelos oficiais (especialmente Gemma), datasets tabulares/competitivos e treinar em notebooks com GPU gratuita',
                vsHf: 'Mais forte em Data Science clássico, competições e notebooks gratuitos integrados; menor catálogo de LLMs comunitários que o HF.',
                description: 'Plataforma do Google que une o maior repositório de datasets estruturados, hub de modelos pré-treinados (Gemma, Llama, Mistral, Keras/TF) e notebooks em nuvem com GPU/TPU grátis.',
                triggers: ['pip install kagglehub && python -c "import kagglehub; kagglehub.model_download(...)"'],
                quando: 'Para estudos, fine-tuning gratuito em GPU na nuvem, baixar modelos Gemma oficiais ou buscar datasets tabulares limpos.',
                onde: 'Em prototipação de Data Science, treinamentos educacionais e notebooks reprodutíveis.',
                como: 'Use a biblioteca `kagglehub` em Python ou abra um Kaggle Notebook com acelerador GPU ativado.',
                porque: 'Entrega armazenamento de modelos + datasets + compute gratuito no mesmo lugar, ideal para aprender e prototipar a custo zero.',
                comOQue: ['Gemma 3', 'Hugging Face Hub', 'Google Colab'],
                overview: 'O **Kaggle Models** integrou o antigo TensorFlow Hub ao ecossistema Kaggle, oferecendo downloads rápidos via `kagglehub`, versionamento de variantes (PyTorch, JAX, Keras, GGUF) e execução imediata em Notebooks com ~30h/semana de GPU gratuita.',
                quickCmd: 'pip install kagglehub\npython -c "import kagglehub; print(kagglehub.model_download(\'google/gemma-3/pyTorch/gemma-3-4b-it\'))"',
                pros: [
                    'Notebooks gratuitos com GPU/TPU prontos para rodar modelos sem cartão de crédito.',
                    'Canal oficial prioritário do Google para Gemma e modelos Keras/JAX.',
                    'Biblioteca `kagglehub` super leve para download em Python.'
                ],
                cons: [
                    'Catálogo de LLMs fine-tuned pela comunidade bem menor que o Hugging Face.',
                    'Não oferece endpoints de produção dedicados ou roteador de API.'
                ],
                officialLabel: 'kaggle.com/models', officialUrl: 'https://www.kaggle.com/models'
            },
            {
                id: 'comp-civitai', name: 'Civitai', title: '07 · Civitai (Hub Líder de Imagens, Vídeo, FLUX & LoRAs)', icon: '🎨',
                layer: 'Hub Especializado em Mídia Generativa', openness: 'Comunidade Aberta + Pesos Checkpoint/LoRA',
                pricing: 'Grátis para navegar e baixar · Assinaturas/Buzz para geração em nuvem',
                bestFor: 'Encontrar checkpoints fotorealistas, estilos visuais, LoRAs de FLUX/SDXL/Wan e prompts visuais testados',
                vsHf: 'Enquanto o HF lidera em LLMs e pesquisa acadêmica, o Civitai domina a comunidade criativa de imagem, vídeo e LoRAs visuais.',
                description: 'O maior hub visual de modelos generativos de imagem e vídeo do mundo — com galerias de exemplo, metadados de geração (seed, CFG, sampler) e milhares de LoRAs prontos para ComfyUI e fal.ai.',
                triggers: ['https://civitai.com/models  # Buscar por FLUX / SDXL / LoRA / ComfyUI'],
                quando: 'Ao montar pipelines visuais no ComfyUI, gerar assets com estilo consistente via LoRA ou buscar modelos visuais além dos pesos base.',
                onde: 'Em times de Design, Marketing, Jogos e pipelines de geração local/nuvem de imagens e vídeos.',
                como: 'Filtre por base model (ex: FLUX.1, SDXL, Wan), confira a licença comercial na barra lateral e baixe o `.safetensors`.',
                porque: 'Mostra exatamente o resultado visual de cada peso antes de baixar — economizando horas de tentativa e erro.',
                comOQue: ['fal.ai MCP', 'Replicate MCP', 'Blender MCP', 'Hugging Face Hub'],
                overview: 'O **Civitai** é o ponto de encontro de criadores de modelos de difusão e vídeo, organizando checkpoints, LoRAs, ControlNets e workflows de **ComfyUI** com preview real das imagens geradas.',
                quickCmd: '# Baixar checkpoint/LoRA via API Civitai (substitua MODEL_VERSION_ID e TOKEN):\ncurl -L "https://civitai.com/api/download/models/MODEL_VERSION_ID?token=$CIVITAI_TOKEN" -o lora.safetensors',
                pros: [
                    'Visualização rica de exemplos + prompts exatos usados em cada imagem.',
                    'Maior acervo mundial de LoRAs especializados (arquitetura, produto, UI, ilustração, vídeo).'
                ],
                cons: [
                    'Licenças variam muito entre criadores — sempre verifique se permite uso comercial.',
                    'Conteúdo comunitário diverso exige filtros ativos em ambiente corporativo.'
                ],
                officialLabel: 'civitai.com', officialUrl: 'https://civitai.com'
            },
            {
                id: 'comp-cloud-gardens', name: 'AWS · Azure · GCP Catalogs', title: '08 · AWS Bedrock/JumpStart · Azure AI Foundry · Vertex Model Garden', icon: '🏢',
                layer: 'Registries & Inferência Enterprise Cloud', openness: 'Cloud Gerenciada (Fechados + Open-Weight)',
                pricing: 'Pay-per-token (serverless) ou Provisioned Throughput por hora no faturamento da Cloud',
                bestFor: 'Empresas reguladas (bancos, saúde, governo) que exigem VPC, zero retenção de dados, SOC2/ISO/LGPD e contrato único de cloud',
                vsHf: 'Puxam modelos do HF e de labs proprietários (Claude, Gemini, Llama, Mistral, Nova), adicionando governança corporativa e billing unificado.',
                description: 'Os 3 grandes hubs corporativos das clouds hyperscalers: **AWS Bedrock + SageMaker JumpStart**, **Microsoft Azure AI Foundry** e **Google Vertex AI Model Garden**.',
                triggers: ['AWS Bedrock | Azure AI Foundry | Vertex AI Model Garden'],
                quando: 'Quando o jurídico/segurança proibir enviar dados para APIs públicas externas e exigir tudo dentro da VPC e contrato da cloud da empresa.',
                onde: 'Em sistemas corporativos em produção, bancos, seguradoras e ambientes com compliance estrito.',
                como: 'Ative o modelo desejado (Claude, Llama, Mistral, Nova, Gemini) no console da sua cloud e autentique via IAM/Managed Identity.',
                porque: 'Garante privacidade contratual (seus dados não treinam modelos), auditoria IAM, criptografia KMS e faturamento corporativo.',
                comOQue: ['Claude', 'Gemini', 'Amazon Nova', 'HF Dedicated Endpoints'],
                overview: 'Em vez de competir na comunidade aberta, **AWS**, **Azure** e **Google Cloud** operam catálogos curados onde você consome tanto modelos proprietários (Claude no Bedrock/Vertex, OpenAI no Azure) quanto open-weight (Llama, DeepSeek, Mistral, Qwen) dentro da sua rede privada.',
                quickCmd: '# Exemplo AWS Bedrock CLI — listar modelos disponíveis:\naws bedrock list-foundation-models --region us-east-1 --query "modelSummaries[0:5].[modelId,providerName]"',
                pros: [
                    'Conformidade enterprise (HIPAA, SOC2, PCI, LGPD, residência de dados por região).',
                    'Acesso a modelos proprietários + open-weight no mesmo contrato e rede privada (PrivateLink).',
                    'Não exige gerenciar GPUs no modo serverless.'
                ],
                cons: [
                    'Lançamentos open-weight demoram mais para entrar no catálogo do que no Hugging Face ou OpenRouter.',
                    'Curva maior de configuração IAM/quotas.'
                ],
                officialLabel: 'AWS Bedrock / Azure AI Foundry / Vertex AI', officialUrl: 'https://aws.amazon.com/bedrock/'
            }
        ],
        '3. Nuvens de Inferência & Roteadores API': [
            {
                id: 'comp-openrouter', name: 'OpenRouter', title: '09 · OpenRouter (Meta-Roteador Universal · Pagos & Free em 1 API)', icon: '🔀',
                layer: 'API Meta-Router & Agregador', openness: 'Gateway Unificado OpenAI-Compatible',
                pricing: 'Créditos pré-pagos (taxa ~5% na recarga) + dezenas de modelos `:free` grátis com rate limit',
                bestFor: 'Trocar entre GPT-5, Claude, Gemini, DeepSeek, Qwen e Llama mudando apenas 1 string (`model`) com fallback automático',
                vsHf: 'Agrega tanto modelos proprietários fechados (OpenAI/Anthropic/Google) quanto open-weight de 50+ provedores — o HF só roteia open-weight.',
                description: 'O roteador universal de LLMs mais popular entre devs: uma única chave API compatível com OpenAI dá acesso a centenas de modelos pagos e `:free`, com rankings públicos e roteamento por preço/uptime.',
                triggers: ['https://openrouter.ai/api/v1/chat/completions'],
                quando: 'Quando quiser comparar modelos pagos e open-weight sem manter 8 contas/SDKs diferentes ou precisar de fallback automático se um provedor cair.',
                onde: 'Em apps multi-modelo, agentes de código (Cline, Roo, Cursor, Kiro) e protótipos rápidos.',
                como: 'Gere uma API Key no OpenRouter, configure `baseURL: "https://openrouter.ai/api/v1"` e escolha o ID do modelo (ex: `deepseek/deepseek-r1:free`).',
                porque: 'Evita vendor lock-in e traz modelos gratuitos (`:free`) prontos para testar sem gastar nada.',
                comOQue: ['HF Inference Providers', 'Atlas Global de Modelos', 'Claude Code', 'Kiro'],
                overview: 'O **OpenRouter** atua como um balanceador global de LLMs: ele mede em tempo real latência, throughput (tokens/s) e uptime de cada provedor, direcionando suas requisições automaticamente com suporte a filtros de privacidade (`zero data retention`).',
                quickCmd: 'curl https://openrouter.ai/api/v1/chat/completions \\\n  -H "Authorization: Bearer $OPENROUTER_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{"model":"qwen/qwen3-32b","messages":[{"role":"user","content":"Explique MoE em 2 frases"}]}\'',
                pros: [
                    '1 única API para modelos pagos (Claude, GPT, Gemini, Grok) + open-weight (DeepSeek, Qwen, Llama).',
                    'Vários modelos marcados com `:free` para testes e estudos a custo zero.',
                    'Fallback automático entre provedores se um ficar fora do ar.'
                ],
                cons: [
                    'Adiciona um salto de rede intermediário e taxa na compra de créditos.',
                    'Em modelos `:free`, alguns provedores podem registrar prompts — verifique a flag ZDR para dados sensíveis.'
                ],
                officialLabel: 'openrouter.ai', officialUrl: 'https://openrouter.ai'
            },
            {
                id: 'comp-together', name: 'Together AI', title: '10 · Together AI (Inferência Rápida & Fine-Tuning Open-Weight)', icon: '🤝',
                layer: 'Cloud Especializada em Open-Weight', openness: 'API OpenAI-Compatible + Fine-Tuning',
                pricing: 'Pay-per-token competitivo (a partir de ~$0,10/1M tokens em modelos menores) + clusters dedicados',
                bestFor: 'Rodar e fazer fine-tuning (LoRA/Full) em Llama, DeepSeek, Qwen e FLUX com ótimo custo-benefício',
                vsHf: 'Muito mais rápida e focada em inferência/treino otimizado em escala do que o Hub genérico do HF.',
                description: 'Nuvem de inferência e fine-tuning focada em modelos open-source (criadora de otimizações como FlashAttention-3), oferecendo APIs serverless rápidas e clusters GPU dedicados.',
                triggers: ['https://api.together.xyz/v1'],
                quando: 'Quando quiser colocar Llama 4, DeepSeek-V3/R1 ou Qwen 3 em produção com preço baixo e opção de subir seu próprio fine-tuning.',
                onde: 'Em backends SaaS de alto volume que substituem APIs caras por modelos open-weight.',
                como: 'Use `base_url="https://api.together.xyz/v1"` no SDK da OpenAI ou faça upload de um JSONL para fine-tuning gerenciado.',
                porque: 'Combina preços muito menores que APIs proprietárias com excelente velocidade e fine-tuning simples.',
                comOQue: ['Fireworks AI', 'Hugging Face Hub', 'DeepSeek', 'Qwen 3'],
                overview: 'A **Together AI** especializou-se em executar modelos open-weight com kernels customizados de altíssima eficiência, suportando desde modelos leves até gigantes MoE (671B+) e modelos de imagem (FLUX).',
                quickCmd: 'curl https://api.together.xyz/v1/chat/completions \\\n  -H "Authorization: Bearer $TOGETHER_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{"model":"meta-llama/Llama-3.3-70B-Instruct-Turbo","messages":[{"role":"user","content":"Olá!"}]}\'',
                pros: [
                    'Excelente custo-benefício em modelos open-weight grandes (MoE e 70B+).',
                    'Pipeline nativo de fine-tuning LoRA e hospedagem imediata do adaptador.',
                    'Suporta LLMs, Embeddings, Rerank e FLUX na mesma conta.'
                ],
                cons: [
                    'Focada em open-weight — não hospeda modelos fechados como Claude ou GPT.'
                ],
                officialLabel: 'together.ai', officialUrl: 'https://www.together.ai'
            },
            {
                id: 'comp-fireworks', name: 'Fireworks AI', title: '11 · Fireworks AI (Ultra-Baixa Latência & Agentes em Produção)', icon: '🎆',
                layer: 'Cloud de Inferência High-Performance', openness: 'API OpenAI-Compatible + FireAttention',
                pricing: 'Pay-per-token serverless + on-demand GPUs dedicadas',
                bestFor: 'Agentes com chamadas em cadeia, Structured Outputs (JSON rigoroso), function calling rápido e SLA enterprise',
                vsHf: 'Motor proprietário FireAttention entrega latência muito menor que endpoints padrão.',
                description: 'Plataforma criada por ex-engenheiros do PyTorch focada em inferência ultrarrápida para produção, com suporte nativo a JSON Schema rigoroso, tool calling confiável e compliance HIPAA/SOC2.',
                triggers: ['https://api.fireworks.ai/inference/v1'],
                quando: 'Quando seu agente faz 10+ chamadas em sequência e cada milissegundo de latência (TTFT) impacta a experiência do usuário.',
                onde: 'Em sistemas agênticos de produção, atendimento em tempo real e pipelines de extração JSON.',
                como: 'Chame via SDK OpenAI apontando para `https://api.fireworks.ai/inference/v1` com `response_format` JSON Schema.',
                porque: 'Reduz latência drasticamente mantendo compatibilidade com modelos open-weight de ponta (DeepSeek, Qwen, Llama).',
                comOQue: ['Together AI', 'Groq', 'OpenRouter', 'DeepSeek'],
                overview: 'A **Fireworks AI** combina quantização FP8/FP4 sem perda relevante de qualidade com seu motor **FireAttention**, oferecendo uma das melhores combinações de velocidade, JSON garantido e conformidade para empresas.',
                quickCmd: 'curl https://api.fireworks.ai/inference/v1/chat/completions \\\n  -H "Authorization: Bearer $FIREWORKS_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{"model":"accounts/fireworks/models/deepseek-v3","messages":[{"role":"user","content":"Oi!"}]}\'',
                pros: [
                    'Velocidade e TTFT (Time to First Token) líderes de mercado em GPU.',
                    'Structured Outputs (JSON Schema) e Tool Calling extremamente confiáveis.',
                    'Opção de zero retenção de dados e deploy dedicado.'
                ],
                cons: [
                    'Catálogo curado (menor número de modelos exóticos do que o HF Hub).'
                ],
                officialLabel: 'fireworks.ai', officialUrl: 'https://fireworks.ai'
            },
            {
                id: 'comp-groq-cerebras', name: 'Groq & Cerebras', title: '12 · Groq & Cerebras (Hardware ASIC/LPU · 500–2.000+ tokens/s)', icon: '🏎️',
                layer: 'Inferência em Hardware Dedicado (Não-GPU)', openness: 'API OpenAI-Compatible (Modelos Open-Weight)',
                pricing: 'Tier gratuito generoso para testes + Pay-per-token muito barato',
                bestFor: 'Assistentes de voz em tempo real, autocompletar código instantâneo e loops rápidos de agentes',
                vsHf: 'Não são hubs de arquivos — são chips especializados (LPU da Groq / Wafer-Scale da Cerebras) rodando modelos do HF a velocidades surreais.',
                description: 'Provedores que construíram chips próprios de inferência (Groq LPU e Cerebras WSE) atingindo **500 a 2.500+ tokens por segundo** em Llama, Qwen, Whisper e modelos de raciocínio.',
                triggers: ['https://api.groq.com/openai/v1 | https://api.cerebras.ai/v1'],
                quando: 'Em bots de voz (latência < 300ms), classificação em tempo real, transcrição ultrarrápida (Whisper) ou loops de verificação instantâneos.',
                onde: 'Em interfaces conversacionais de voz, copilotos de baixa latência e agentes multi-etapas.',
                como: 'Crie uma conta (ambos têm free tier com rate limit) e chame via SDK OpenAI apontando para Groq ou Cerebras.',
                porque: 'Respostas inteiras chegam em fração de segundo — mudando completamente o que é possível em UX de IA.',
                comOQue: ['ElevenLabs MCP', 'Fireworks AI', 'HF Inference Providers'],
                overview: '**Groq** (Language Processing Units) e **Cerebras** (Wafer-Scale Engine) quebram o gargalo de largura de banda de memória das GPUs tradicionais, gerando texto quase instantaneamente com custo baixíssimo.',
                quickCmd: 'curl https://api.groq.com/openai/v1/chat/completions \\\n  -H "Authorization: Bearer $GROQ_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d \'{"model":"llama-3.3-70b-versatile","messages":[{"role":"user","content":"Resumo rápido de Scrum"}]}\'',
                pros: [
                    'Velocidade incomparável (centenas a milhares de tokens/segundo).',
                    'Tier gratuito excelente para desenvolvimento e MVPs.',
                    'Groq também roda Whisper (áudio para texto) centenas de vezes mais rápido que tempo real.'
                ],
                cons: [
                    'Catálogo enxuto de modelos (apenas modelos compilados para o chip proprietário).'
                ],
                officialLabel: 'groq.com & cerebras.ai', officialUrl: 'https://groq.com'
            },
            {
                id: 'comp-deepinfra', name: 'DeepInfra & SiliconFlow', title: '13 · DeepInfra & SiliconFlow (Inferência Ultra-Econômica)', icon: '💸',
                layer: 'Cloud de Inferência Low-Cost', openness: 'API OpenAI-Compatible',
                pricing: 'Pay-per-token agressivo (entre os menores preços por 1M tokens do mercado)',
                bestFor: 'Processamento em lote (batch), pipelines de RAG/Embeddings baratos e escalar DeepSeek/Qwen/Llama com orçamento enxuto',
                vsHf: 'Focados em otimizar custo por milhão de tokens nos modelos populares do Hugging Face.',
                description: 'Provedores focados em máxima eficiência de custo por milhão de tokens para LLMs open-weight, embeddings, rerankers e modelos de imagem.',
                triggers: ['https://api.deepinfra.com/v1/openai'],
                quando: 'Quando o projeto processa milhões de documentos/classificações e o custo por token é o principal gargalo de margem.',
                onde: 'Em pipelines de dados, indexação RAG, classificação em massa e SaaS de alto volume.',
                como: 'Conecte via SDK OpenAI direto ou selecione DeepInfra como provedor preferencial no OpenRouter / HF Inference.',
                porque: 'Entrega a mesma qualidade dos pesos open-weight gastando uma fração do preço de APIs fechadas.',
                comOQue: ['OpenRouter', 'Together AI', 'DeepSeek', 'Qwen 3'],
                overview: '**DeepInfra** (forte no ocidente) e **SiliconFlow** (forte em modelos chineses como DeepSeek/Qwen) competem agressivamente em preço por milhão de tokens e suportam dezenas de modelos open-weight sem mensalidade fixa.',
                quickCmd: 'curl https://api.deepinfra.com/v1/openai/chat/completions \\\n  -H "Authorization: Bearer $DEEPINFRA_TOKEN" \\\n  -H "Content-Type: application/json" \\\n  -d \'{"model":"deepseek-ai/DeepSeek-V3","messages":[{"role":"user","content":"Olá!"}]}\'',
                pros: [
                    'Preços extremamente competitivos em LLMs, embeddings e visão.',
                    'Sem taxa mínima mensal — paga apenas o que consumir.'
                ],
                cons: [
                    'Menos recursos de governança enterprise comparados a AWS Bedrock ou Fireworks.'
                ],
                officialLabel: 'deepinfra.com', officialUrl: 'https://deepinfra.com'
            }
        ],
        '4. GPUs Serverless & Mídia Generativa': [
            {
                id: 'comp-replicate', name: 'Replicate', title: '14 · Replicate (Modelos de Imagem, Vídeo & Áudio em 1 REST API)', icon: '🔁',
                layer: 'Serverless Model Runner (Cog)', openness: 'Open Models + Containers Cog',
                pricing: 'Pay-per-second / por geração (paga só o tempo de execução da GPU)',
                bestFor: 'Rodar FLUX, geração de vídeo, upscaling, remoção de fundo, clonagem de voz e empacotar seu próprio modelo com Cog',
                vsHf: 'Mais simples que o HF para transformar qualquer modelo open-source (especialmente mídia) em uma API REST pronta em 1 minuto.',
                description: 'Plataforma referência para executar modelos open-source na nuvem sem gerenciar GPUs, usando o padrão aberto **Cog** para empacotar modelos em containers.',
                triggers: ['pip install replicate && export REPLICATE_API_TOKEN=...'],
                quando: 'Ao adicionar geração de imagem, vídeo, áudio ou modelos Python customizados no seu app sem manter GPU ligada 24h.',
                onde: 'Em apps web/mobile criativos, automações n8n e agentes via Replicate MCP.',
                como: 'Escolha o modelo no catálogo `replicate.com/explore` e chame `replicate.run("owner/model", input={...})`.',
                porque: 'Escala de zero a milhares de requisições sem pagar por GPU ociosa.',
                comOQue: ['Replicate MCP', 'fal.ai', 'Civitai', 'Cloudinary MCP'],
                overview: 'O **Replicate** popularizou o conceito de rodar modelos open-source via API simples (pagando centavos por execução) e oferece o **Cog**, ferramenta open-source que substitui Dockerfiles complexos de CUDA por um arquivo `cog.yaml`.',
                quickCmd: 'pip install replicate\npython -c "import replicate; print(replicate.run(\'black-forest-labs/flux-schnell\', input={\'prompt\':\'minimalist ceramic mug studio photo\'}))"',
                pros: [
                    'Catálogo gigantesco de modelos de imagem, vídeo, áudio, 3D e OCR.',
                    'Scale-to-zero real e integração oficial via MCP.',
                    'Deploy de modelos próprios simplificado com Cog.'
                ],
                cons: [
                    'Cold start em modelos pouco usados pode levar alguns segundos.',
                    'Para LLMs de texto puro, provedores por token (Together/Fireworks/Groq) costumam ser mais baratos.'
                ],
                officialLabel: 'replicate.com', officialUrl: 'https://replicate.com'
            },
            {
                id: 'comp-fal', name: 'fal.ai', title: '15 · fal.ai (Nuvem Ultra-Rápida para FLUX, Vídeo & Áudio Real-Time)', icon: '🎬',
                layer: 'Serverless Media Inference', openness: 'API + Workflows + MCP Oficial',
                pricing: 'Pay-per-generation / por megapixel ou segundo de vídeo',
                bestFor: 'Geração ultrarrápida de imagens (FLUX, LoRAs), vídeos (Kling, Wan, Veo, Runway) e áudio em produção',
                vsHf: 'Motor otimizado especificamente para difusão e vídeo — muito mais rápido que rodar o mesmo modelo em Spaces/Endpoints genéricos.',
                description: 'A nuvem de inferência generativa mais rápida para mídia visual e vídeo, oferecendo centenas de modelos de imagem/vídeo/áudio com webhooks, filas e treinamento rápido de LoRA.',
                triggers: ['https://fal.ai/models  # + MCP oficial https://mcp.fal.ai/mcp-relay'],
                quando: 'Quando seu produto precisa gerar imagens em < 1 segundo, vídeos curtos, treinar LoRAs de marca/produto ou automatizar criativos.',
                onde: 'Em plataformas de design, marketing, vídeo-aulas, e-commerce e agentes via fal.ai MCP.',
                como: 'Instale `@fal-ai/client` ou `fal-client` (Python) e chame o endpoint do modelo desejado.',
                porque: 'Reúne os melhores modelos abertos e fechados de imagem/vídeo sob uma única API ultrarrápida.',
                comOQue: ['fal.ai MCP', 'Replicate', 'ElevenLabs MCP', 'Civitai'],
                overview: 'A **fal.ai** otimiza pipelines de difusão (FLUX, SD3.5, Wan, Kling, Recraft, Ideogram) em GPUs H100/B200 com compilação dedicada, entregando imagens em sub-segundo e fila assíncrona robusta para vídeos longos.',
                quickCmd: 'pip install fal-client\n# Configure FAL_KEY e chame fal_client.subscribe("fal-ai/flux/schnell", arguments={"prompt": "..."})',
                pros: [
                    'Velocidade líder de mercado em FLUX e geração de vídeo.',
                    'Treinamento de LoRA customizado em minutos direto via API.',
                    'Possui MCP oficial integrado na nossa Central de MCPs.'
                ],
                cons: [
                    'Focada em mídia (imagem/vídeo/áudio) — não é pensada para ser seu provedor principal de LLMs de texto.'
                ],
                officialLabel: 'fal.ai', officialUrl: 'https://fal.ai'
            },
            {
                id: 'comp-modal-runpod', name: 'Modal · Baseten · RunPod', title: '16 · Modal, Baseten & RunPod (Serverless GPU Customizado)', icon: '⚙️',
                layer: 'Infra Serverless GPU & Bare-Metal', openness: 'Bring Your Own Code / Weights (HF)',
                pricing: 'Por segundo de GPU (Modal/Baseten) ou aluguel de GPU por hora + Serverless (RunPod)',
                bestFor: 'Times de engenharia de IA que querem controle total em Python, vLLM customizado, pipelines complexos e scale-to-zero em H100/A100',
                vsHf: 'Substituem HF Dedicated Endpoints com mais flexibilidade de código Python (Modal), MLOps de produção (Baseten) ou menor custo de GPU (RunPod).',
                description: 'Três pilares de infra GPU moderna: **Modal** (infra 100% em decoradores Python com cold start sub-segundo), **Baseten** (Truss + produção enterprise) e **RunPod** (GPUs econômicas + vLLM Serverless).',
                triggers: ['pip install modal && modal setup'],
                quando: 'Quando você precisa rodar pipelines customizados (ex: Whisper + PyAnnote + FFmpeg + vLLM no mesmo container) pagando só pelos segundos usados.',
                onde: 'Em engenharia de ML/IA, processamento pesado de vídeo/áudio e hospedagem própria de modelos do Hugging Face.',
                como: 'No Modal, adicione `@app.function(gpu="H100")` em uma função Python e rode `modal deploy` — sem escrever YAML nem Terraform.',
                porque: 'Une o poder de GPUs dedicadas (H100/L40S) com a elasticidade de funções serverless.',
                comOQue: ['Hugging Face Hub', 'vLLM', 'HF Dedicated Endpoints'],
                overview: '**Modal**, **Baseten** e **RunPod** são as alternativas favoritas de engenheiros que baixam pesos do Hugging Face mas querem controle fino de container, batching, cache de pesos em volumes de rede e custo otimizado.',
                quickCmd: 'pip install modal\nmodal setup\n# No script Python: @app.function(gpu="L4") def infer(prompt): ... -> modal deploy app.py',
                pros: [
                    'Modal: experiência dev insuperável (tudo em Python puro + cold start ultrarrápido).',
                    'RunPod: excelente preço por hora em GPUs e templates prontos de vLLM/ComfyUI.',
                    'Baseten: observabilidade, autoscaling e SLA voltados para produção pesada.'
                ],
                cons: [
                    'Exigem conhecimento técnico de engenharia/Python (diferente de um chat pronto).'
                ],
                officialLabel: 'modal.com / baseten.co / runpod.io', officialUrl: 'https://modal.com'
            }
        ],
        '5. Execução 100% Local & Privacidade Total': [
            {
                id: 'comp-ollama', name: 'Ollama', title: '17 · Ollama (Rodar Modelos do HF 100% Local em 1 Comando)', icon: '🦙',
                layer: 'Runtime Local & Biblioteca GGUF', openness: '100% Open-Source (MIT)',
                pricing: '100% Grátis (usa sua própria RAM / GPU / Apple Silicon)',
                bestFor: 'Rodar Llama, Qwen 3, DeepSeek-R1, Gemma 3 e Phi-4 offline com zero custo por token e privacidade absoluta',
                vsHf: 'Consome modelos do Hugging Face (inclusive `ollama run hf.co/usuario/modelo`) com experiência 10x mais simples para rodar no notebook.',
                description: 'O padrão ouro mundial para executar LLMs localmente em Windows, macOS e Linux — com catálogo próprio, suporte direto a qualquer GGUF do Hugging Face e API local compatível com OpenAI.',
                triggers: ['ollama run qwen3:8b', 'ollama run hf.co/unsloth/DeepSeek-R1-Distill-Qwen-7B-GGUF'],
                quando: 'Para trabalhar offline, testar dados confidenciais/LGPD sem sair da máquina, estudar modelos open-weight ou economizar 100% em tokens de dev.',
                onde: 'Na máquina local do desenvolvedor, servidores internos on-premise e integração com Claude Code/Continue/Kiro/n8n.',
                como: 'Instale o Ollama e execute `ollama run gemma3:4b` ou `ollama run qwen3:8b`; a API fica pronta em `http://localhost:11434/v1`.',
                porque: 'Zero custo recorrente, zero vazamento de dados e setup em menos de 1 minuto.',
                comOQue: ['Hugging Face Hub', 'Gemma 3', 'Qwen 3', 'Phi-4', 'LM Studio'],
                overview: 'O **Ollama** empacota o motor `llama.cpp` em uma CLI e serviço de fundo impecáveis, gerenciando automaticamente VRAM, quantização (Q4_K_M, Q8_0) e compatibilidade direta com repositórios GGUF do Hugging Face.',
                quickCmd: '# Rodar modelos oficiais ou qualquer GGUF direto do Hugging Face:\nollama run qwen3:8b\nollama run gemma3:12b\nollama run hf.co/bartowski/Llama-3.2-3B-Instruct-GGUF',
                pros: [
                    'Simplicidade imbatível (1 comando instala e roda).',
                    'Puxa qualquer modelo GGUF diretamente do Hugging Face via prefixo `hf.co/`.',
                    'API local compatível com OpenAI em `localhost:11434/v1`.'
                ],
                cons: [
                    'Limitado pela RAM/VRAM da sua máquina (modelos 70B+ exigem hardware parrudo).'
                ],
                officialLabel: 'ollama.com', officialUrl: 'https://ollama.com'
            },
            {
                id: 'comp-lmstudio-vllm', name: 'LM Studio · llama.cpp · vLLM', title: '18 · LM Studio (Desktop Offline) + vLLM & SGLang (Servidores GPU)', icon: '🖥️',
                layer: 'Apps Desktop Offline & Engines de Produção', openness: 'vLLM/SGLang/llama.cpp Open-Source · LM Studio Grátis',
                pricing: 'Grátis (você paga apenas seu próprio hardware/servidor)',
                bestFor: 'LM Studio para interface visual offline ligada ao HF; vLLM / SGLang para servir LLMs em servidores GPU próprios com máxima vazão',
                vsHf: 'São os motores que efetivamente executam os pesos hospedados no Hugging Face, seja no seu PC (LM Studio) ou no datacenter (vLLM/SGLang).',
                description: '**LM Studio** traz buscador visual do Hugging Face com indicador se o modelo cabe na sua GPU/RAM; **vLLM** e **SGLang** são os motores open-source usados por quase todas as clouds de IA em produção.',
                triggers: ['vllm serve Qwen/Qwen3-8B --port 8000'],
                quando: 'Use **LM Studio** para chat local amigável e inspeção de quantizações; use **vLLM / SGLang** quando subir seu próprio servidor de inferência em GPU corporativa.',
                onde: 'LM Studio em notebooks (Windows/Mac/Linux); vLLM/SGLang em servidores Linux com GPUs NVIDIA/AMD.',
                como: 'No LM Studio, busque qualquer modelo do HF na aba Discover e baixe; no servidor Linux, rode `vllm serve org/modelo`.',
                porque: 'Permite autonomia total (self-hosting) sem depender de nenhuma API proprietária ou cloud de terceiros.',
                comOQue: ['Ollama', 'Hugging Face Hub', 'Modal / RunPod'],
                overview: 'Enquanto o **LM Studio** (e alternativas open-source como **Jan.ai**) democratiza o uso local com interface gráfica e servidor local OpenAI-compatible, o **vLLM** (PagedAttention) e o **SGLang** (RadixAttention) são os motores de produção que transformam GPUs próprias em APIs de altíssimo throughput.',
                quickCmd: '# Subir servidor de produção open-source direto de um modelo do Hugging Face:\npip install vllm\nvllm serve Qwen/Qwen3-8B --host 0.0.0.0 --port 8000',
                pros: [
                    'LM Studio verifica automaticamente se o modelo cabe na sua GPU/RAM antes de baixar.',
                    'vLLM e SGLang oferecem continuous batching, prefix caching e suporte imediato a novos modelos do HF.',
                    'Autonomia 100% independente de fornecedores externos.'
                ],
                cons: [
                    'vLLM/SGLang exigem administração de servidores Linux/CUDA/Docker.'
                ],
                officialLabel: 'lmstudio.ai & docs.vllm.ai', officialUrl: 'https://docs.vllm.ai'
            }
        ]
    };

    const out = {};
    const flat = [];
    for (const [cat, items] of Object.entries(RAW)) {
        out[cat] = items.map(p => {
            const entry = {
                id: p.id,
                name: p.name,
                category: cat,
                title: p.title,
                icon: p.icon,
                layer: p.layer,
                openness: p.openness,
                pricing: p.pricing,
                bestFor: p.bestFor,
                vsHf: p.vsHf,
                description: p.description,
                triggers: p.triggers,
                quando: p.quando,
                onde: p.onde,
                como: p.como,
                porque: p.porque,
                comOQue: p.comOQue,
                externalUrl: p.officialUrl,
                content: buildPlatformContent(p)
            };
            flat.push(entry);
            return entry;
        });
    }

    window.hfEcosystemData = out;
    window.hfEcosystemFlatList = flat;
})();
