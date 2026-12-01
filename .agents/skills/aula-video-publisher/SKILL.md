---
name: aula-video-publisher
description: >-
  Use esta skill sempre que o usuário enviar materiais de aula/treinamento (PDF, HTML de slides, DOCX, MD ou ZIP) ou pedir para gerar a guarda estruturada dos arquivos e criar vídeo-aulas narradas (.mp4) publicadas no portal Agile Coach AI (suportando tanto o Motor Rápido de Formação Completa quanto o Motor Cinematográfico HyperFrames 30fps).
---

# Aula & Vídeo Publisher — Pipeline Híbrido Oficial Agile Coach AI

Esta skill padroniza a transformação de qualquer conteúdo de aula/metodologia em:
1. **Guarda estruturada no padrão do portal** (`<modulo>/`, `<modulo>-data.js` e `<modulo>_view.js` usando `shared_tool_view.js`, ou nas abas principais em `app.js`).
2. **Arquitetura Híbrida de Vídeo-Aulas (`.mp4` Full HD 1080p + Voz Neural `pt-BR`):**
   - **🎬 Motor Cinematográfico (HeyGen HyperFrames 30fps GSAP):** Vídeo-âncora executivo (1 a 2 min) onde diagramas, quadros vivos, mitos riscados e métricas nascem no exato segundo em que a locução cita cada conceito (`npx --yes hyperframes@0.10.2 check` + `render`).
   - **📚 Motor de Escala & Acervo (`tools/videoaula_builder.py`):** Formação completa cobrindo 10 a 50+ slides/páginas de PDF em segundos, ultraleve para Git/CDN (`H.264 -tune stillimage -crf 28` @ 5fps + barra *"PARA GRAVAR"* + capítulos clicáveis).
3. **Publicação Integrada com Seletor Duplo:** Player `<video>` nativo no portal e player standalone (`Player_<Modulo>.html`) permitindo alternar com 1 clique entre **`🎬 Resumo Motion 30fps (HyperFrames)`** e **`📚 Formação Completa (Todos os Slides)`**.

---

## Fluxo Passo a Passo Obrigatório

### Passo 1 — Ingestão e Guarda dos Arquivos
1. Extraia/organize os arquivos originais e cadernos em Markdown dentro da pasta do módulo.
2. Estruture o catálogo em `<modulo>-data.js` seguindo o padrão de categorias (`id`, `title`, `icon`, `path`, `description`, `triggers`, `content`).

### Passo 2A — Formação Completa (`tools/videoaula_builder.py`)
Monte o `spec.json` cobrindo 100% dos tópicos/slides com:
- `title`, `short_label`, `instructor`, `voice` (**padrão obrigatório: `pt-BR-ThalitaMultilingualNeural`** — voz brasileira nativa com code-switching bilíngue real para termos em inglês; ou `pt-BR-AntonioNeural` que passa automaticamente pelo dicionário fonético em `tools/tts_pronunciation.py`), `accent_rgb`, `output_mp4`, `output_manifest`.
- Lista `slides` (`pdf_page`, `html_slide` ou `card_slide` com `clean_glyphs()` automático), `"speech"` natural e `"takeaway"` curto (`≤ 115` caracteres).
- Execute:
  ```powershell
  python tools/videoaula_builder.py scratch/<modulo>_video_spec.json
  ```

### Passo 2B — Vídeo-Âncora Animado (`HeyGen HyperFrames 30fps`)
Para criar a abertura/resumo cinematográfico de alta retenção (3 atos, ~60–90s):
1. Gere os áudios neurais `vo_01.mp3`..`vo_03.mp3` via `edge-tts` em `scratch/hyperframes_<modulo>/assets/` e meça a duração exata de cada faixa com `ffprobe`.
2. Monte `index.html` + sub-composições `compositions/s01.html..s03.html` dentro de `<template>` seguindo o contrato HyperFrames (`hyperframes/skills/hyperframes/SKILL.md`):
   - `gsap.timeline({ paused: true })` usando apenas `gsap.fromTo` (nunca `from` solto e nunca animar `.clip` diretamente — anime o filho interno).
   - Fontes nativas suportadas pelo compilador (`Outfit`, `Inter`, `JetBrains Mono`) e margem segura dentro de 80%/90% (`padding: 110px 196px`).
   - Coreografe dispositivos visuais reais (*mito riscado*, *quadro puxado vivo*, *diagrama crescendo na palavra falada*).
3. Audite e renderize com GPU (`NODE_OPTIONS="--use-system-ca"`):
   ```powershell
   npx --yes hyperframes@0.10.2 check "scratch/hyperframes_<modulo>" --json
   npx --yes hyperframes@0.10.2 render "scratch/hyperframes_<modulo>" -o "scratch/hyperframes_<modulo>/raw.mp4" -f 30 --skill=hyperframes
   ```
4. Compacte o `.mp4` final para entrega web rápida (`ffmpeg -crf 23 -movflags +faststart`) salvando em `assets/videos/Videoaula_<Modulo>_HyperFrames.mp4` (~1,5–2,5 MB).

### Passo 3 — Integração no Portal e Verificação
1. Conecte os vídeos e capítulos clicáveis na view do portal (`app.js` ou `<modulo>-data.js`) e gere também `assets/videos/Player_<Modulo>.html` para teste local direto (`file:///`).
2. Valide `node -c app.js`, verifique os streams `h264 + aac` com `ffprobe` e inspecione frames extraídos antes de concluir.
