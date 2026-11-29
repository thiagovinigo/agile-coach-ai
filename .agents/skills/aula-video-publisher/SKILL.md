---
name: aula-video-publisher
description: >-
  Use esta skill sempre que o usuário enviar materiais de aula/treinamento (PDF, HTML de slides, DOCX, MD ou ZIP) ou pedir para gerar a guarda estruturada dos arquivos e criar vídeo-aulas narradas (.mp4) publicadas no portal Agile Coach AI.
---

# Aula & Vídeo Publisher — Pipeline Oficial Agile Coach AI

Esta skill padroniza a transformação de qualquer conteúdo bruto de aula/metodologia em:
1. **Guarda estruturada no padrão do portal** (`<modulo>/`, `<modulo>-data.js` e `<modulo>_view.js` usando `shared_tool_view.js`).
2. **Vídeo-aula real em `.mp4` (Full HD 1080p + Voz Neural pt-BR)** otimizada para web/Vercel (`H.264 -tune stillimage -crf 28` + `AAC 64kbps mono`, tipicamente 4–10 MB por aula completa) com barra inferior *"PARA GRAVAR"* e capítulos clicáveis por slide.
3. **Publicação integrada no site** com player `<video>` nativo e índice de minutagem (`videoUrl` + `chapters` suportados diretamente pelo `shared_tool_view.js`).

## Fluxo Passo a Passo Obrigatório

### Passo 1 — Ingestão e Guarda dos Arquivos
1. Extraia/organize os arquivos originais e cadernos em Markdown dentro da pasta do módulo (ex.: `discovery-ia/` ou `academia-ia/<slug>/`).
2. Estruture o catálogo em `<modulo>-data.js` seguindo o padrão de categorias com `id`, `title`, `icon`, `path`, `description`, `triggers` e `content` explicando cada conceito e slide de forma didática.

### Passo 2 — Roteiro Pedagógico Slide a Slide (`spec.json`)
Monte um arquivo JSON de especificação para o motor `tools/videoaula_builder.py` contendo:
- `title`, `short_label`, `instructor`, `voice` (`pt-BR-AntonioNeural` ou `pt-BR-FranciscaNeural`), `accent_rgb`, `output_mp4` e `output_manifest`.
- Lista `slides`, onde cada item define:
  - A fonte visual do slide:
    - `{"type": "pdf_page", "pdf": "caminho.pdf", "page": 0}` para páginas de PDF;
    - `{"type": "html_slide", "html": "deck.html", "index": 0}` para decks HTML (`<section class="slide">`);
    - `{"type": "card_slide", "badge": "...", "title": "...", "subtitle": "...", "bullets": [...]}` para tópicos vindos de Markdown/DOCX sem slide pronto.
  - `"speech"`: explicação falada natural, clara, conversacional, pronunciando siglas de forma fluida em português.
  - `"takeaway"`: frase curta (até 115 caracteres) de memorização que aparece na barra inferior de estúdio (`PARA GRAVAR`).

### Passo 3 — Renderização do `.mp4` Otimizado para Web
Execute o motor reutilizável:
```powershell
python tools/videoaula_builder.py caminho/para/spec.json
```
O script renderiza os quadros em `1920x1080`, sintetiza os áudios neurais via `edge-tts`, codifica com `FFmpeg` em perfil leve de alta nitidez para slides (`-crf 28 -r 5 -b:a 64k`) e grava o `.mp4` + `chapters.json` com os timestamps exatos de cada slide.

### Passo 4 — Integração no Portal e Deploy
1. Adicione/atualize o item de Vídeo-Aula no `<modulo>-data.js` passando `videoUrl: "<pasta>/videos/arquivo.mp4"` e `chapters: [...]` (o `shared_tool_view.js` renderiza automaticamente o player `<video>` com salto por slide!).
2. Se criar pasta estática nova na raiz, adicione-a em `vercel.json` (`@vercel/static` + `excludeFiles` do `api/index.py`) e verifique `.vercelignore` (para não bloquear `.mp4` ou `.pdf` desejados).
3. Atualize o query param `?v=...` no `index.html` (cache busting), valide sintaxe JS com `node -c` e verifique os streams do `.mp4` com `ffprobe`.
