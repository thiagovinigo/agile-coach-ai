# CLAUDE.md · site da [Nome da empresa]

<!--
Modelo do curso "Construindo sites com Claude Code" (Flowgrammers).
Como usar: copie este arquivo para a raiz do projeto com o nome CLAUDE.md, troque tudo que
está entre [colchetes] e apague o que não servir. Os exemplos são do Ateliê Barro Vivo,
a empresa fictícia do curso. Curto é melhor: o Claude lê este arquivo no começo de toda
conversa. Depois de preencher, peça: "Leia o CLAUDE.md e me diga o que está faltando."
E apague este comentário.
-->

## O projeto

Site da [Nome da empresa]: [o que ela faz, em uma linha; ex.: cerâmica autoral e aulas de
torno em Curitiba]. Cliente: [nome e papel; ex.: Lúcia Tavares, fundadora]. Eu faço e
mantenho o site.

O site existe para:
1. [objetivo principal; ex.: encher as turmas de terça e quinta, com inscrição pelo WhatsApp]
2. [ex.: responder as perguntas frequentes antes do WhatsApp]
3. [ex.: aparecer no Google para "aula de cerâmica em Curitiba"]

Público: [quem visita, em uma frase; ex.: adultos de 25 a 55 anos que nunca tocaram em argila].

## Stack e comandos

- [ex.: Astro + Tailwind CSS], site estático, Node [versão].
- `npm run dev`: abre o site em http://localhost:[porta].
- `npm run build`: gera a versão de publicação em `[dist/]`.
- Publicação: [hospedagem], que publica sozinha a cada push na branch `main`.

## Onde está cada coisa

- Dados da empresa (preços, turmas, horário, endereço, WhatsApp): `[src/dados/empresa.json]`.
  Preço e horário só existem ali; as páginas leem desse arquivo.
- Páginas: `[src/pages/]`. Componentes: `[src/components/]`. Posts: `[src/content/blog/]`.
- Marca (logo, cores, fontes): `[marca/]`. Fotos: `[public/fotos/]`, com os créditos em `CREDITOS.md`.

## Marca

- Cores: fundo `[#FBF7F1]`, texto `[#2A2522]`, botões e destaques `[#B5532E]`. Nenhuma outra.
- Fontes: títulos em [Fraunces], texto em [Instrument Sans], servidas pelo próprio site.
- Tom: [ex.: acolhedor e direto; fala "você"; frases curtas; sem exagero e sem jargão].
- Fotos: [ex.: só peças, mãos e o ateliê; nunca rosto de pessoa].
- Nunca: [ex.: gradiente roxo, emoji em título, pop-up, carrinho de compras].

## Regras

- Português do Brasil, com acento. Nada de lorem ipsum: se faltar texto, pergunte.
- Nada inventado: preço, horário, depoimento e número saem dos dados ou do briefing.
  Conteúdo de exemplo fica marcado como exemplo.
- Celular primeiro: confira em 390 px de largura antes de dar uma página por pronta.
- Acessibilidade: contraste AA, `alt` em toda imagem, um `h1` por página, `label` em todo campo.
- Pergunte antes de instalar dependência nova ou de mudar a estrutura de pastas.
- Nada de senha ou chave no código: elas ficam no `.env`, que não vai para o Git.

## Antes de dizer que terminou

1. `npm run build` sem erro.
2. Abra a página no navegador, no tamanho do celular e no do computador.
3. Faça um commit com uma mensagem que diga o que mudou.
4. Me diga o que mudou e o que ficou pendente.
