# App de Corrida — Cadence Run (Mobile · celular único · navegação por clique · zero JS) — v3

Você é um designer de produto que codifica. Crie um app mobile de corrida navegável em um único arquivo HTML com APENAS HTML e CSS — proibido qualquer JavaScript (sem <script>, sem handlers). A navegação entre telas é REAL (clique nas abas) usando a técnica de radio buttons escondidos + labels, especificada abaixo. Siga o esqueleto à risca — ele é a parte mais importante do prompt.

---

## 1. VISUAL

Segue integralmente o design system anexo (design-system.html + design-system.css): tokens, tipografia, superfícies, badges e padrão de gráficos. Não invente cores nem escalas. É um app de consumo, não dashboard: fotos grandes, cards generosos, poucos números por tela, muito respiro.

### Fotos (regra obrigatória)

- EXCLUSIVAMENTE `https://picsum.photos/seed/{palavra}/{largura}/{altura}` (seeds diferentes por foto: dawn, trail, road, shoes, city). PROIBIDO `images.unsplash.com/photo-...` — esses IDs saem inventados e quebram
- Toda foto: `width:100%; object-fit:cover`, dentro de wrapper `position:relative; overflow:hidden`, com overlay `linear-gradient(to top, var(--bg-0) 10%, transparent 60%)` por cima. Nunca texto sobre foto sem overlay. `alt=""`

---

## 2. ESQUELETO OBRIGATÓRIO (copie esta estrutura exatamente)

Um único celular centralizado na página (fundo --bg-0, o celular com leve glow teal):

```
<body>
  <div class="stage"><!-- display:flex; min-height:100vh; align-items:center; justify-content:center -->
    <section class="phone"><!-- width:390px; height:844px; border-radius:40px; border --border-m;
                                overflow:hidden; background --bg-1; display:flex; flex-direction:column -->


      <!-- 1) RADIOS DE NAVEGAÇÃO — primeiros filhos do .phone, todos escondidos -->
      <input type="radio" name="nav" id="nav-inicio" checked>
      <input type="radio" name="nav" id="nav-atividades">
      <input type="radio" name="nav" id="nav-correr">
      <input type="radio" name="nav" id="nav-plano">
      <input type="radio" name="nav" id="nav-perfil">
      <input type="radio" name="nav" id="nav-detalhe"><!-- tela sem aba própria -->


      <!-- 2) STATUSBAR -->
      <div class="statusbar"><!-- 9:41 + ícones fake em CSS, fluxo normal --></div>


      <!-- 3) TELAS -->
      <div class="screens"><!-- flex:1; overflow:hidden; position:relative -->
        <section class="screen" id="s-inicio">…</section>
        <section class="screen" id="s-atividades">…</section>
        <section class="screen" id="s-correr">…</section>
        <section class="screen" id="s-plano">…</section>
        <section class="screen" id="s-perfil">…</section>
        <section class="screen" id="s-detalhe">…</section>
      </div>


      <!-- 4) TABBAR — ÚLTIMO filho, na base por ser o último do flex column -->
      <nav class="tabbar">
        <label for="nav-inicio">ícone + Início</label>
        <label for="nav-atividades">ícone + Atividades</label>
        <label for="nav-correr" class="tab-run">botão circular central</label>
        <label for="nav-plano">ícone + Plano</label>
        <label for="nav-perfil">ícone + Perfil</label>
      </nav>
    </section>
  </div>
</body>

/* mecânica de navegação — copie e complete */
.phone > input[name="nav"] { display: none; }
.screen { display: none; }
#nav-inicio:checked     ~ .screens #s-inicio     { display: flex; }
#nav-atividades:checked ~ .screens #s-atividades { display: flex; }
#nav-correr:checked     ~ .screens #s-correr     { display: flex; }
#nav-plano:checked      ~ .screens #s-plano      { display: flex; }
#nav-perfil:checked     ~ .screens #s-perfil     { display: flex; }
#nav-detalhe:checked    ~ .screens #s-detalhe    { display: flex; }


/* aba ativa */
#nav-inicio:checked     ~ .tabbar label[for="nav-inicio"]     { color: var(--accent); }
/* …idem para as demais abas… */


/* entrada da tela nas trocas (as telas são flex column, gap 16px, padding 16px, overflow:hidden) */
.screen { flex-direction: column; gap: 16px; padding: 16px; height: 100%; animation: screen-in 0.35s var(--ease-out); }
@keyframes screen-in { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
```

### Regras críticas

- Os 6 radios são os PRIMEIROS filhos diretos de `.phone` — os seletores `~` dependem disso. Não os mova para dentro de nenhuma div
- `label[for]` funciona de qualquer lugar do documento: os cards de corrida do Início e de Atividades são `<label for="nav-detalhe">` (`cursor:pointer`) — clicar neles abre a tela de detalhe. A tela de detalhe tem um botão voltar no topo: `<label for="nav-atividades">` com chevron-left
- Tabbar é o ÚLTIMO filho do `.phone` (base natural do flex column). PROIBIDO tabbar no topo, proibido `position absolute/fixed` nela. O botão "Correr" central se eleva via `margin-top` negativo no próprio label — não via absolute
- Dentro das telas, TUDO em fluxo normal (blocos empilhados). `position:absolute` só dentro de wrapper de foto (overlay/texto) — nunca em seções, títulos ou cards
- Cada tela cabe em ~700px úteis — se não couber, reduza itens; nada cortado ou vazando
- REGRA CRÍTICA PARA A TABBAR: Use sempre `<div class="tabbar">` em vez da tag semântica `<nav>` para construir a barra de navegação inferior do celular. O arquivo design-system.css possui estilos globais atrelados diretamente à tag `<nav>` (como `position: fixed; top: 0;`) voltados para o desktop, que herdam acidentalmente e quebram a posição da tabbar mobile, jogando-a para o topo da janela.

---

## 3. AS 6 TELAS

### #s-inicio (aba Início — tela inicial, radio checked)

- Header: "Bom dia, Lucas" + avatar à direita
- Hero card com FOTO (seed: dawn, ~260px), overlay, e por cima: "Meta da semana" + anel de progresso 81% (SVG estático, inteiro visível) + "32,4 / 40 km"
- Linha de 3 stat chips com scroll lateral: Pace 5'12" · Tempo 2h48 · Elevação 284m
- Card "Próximo treino": Intervalado 6×800m · amanhã · badge + pace alvo
- "Recentes": 2 cards (mini-foto quadrada + nome + distância/pace), cada um como `<label for="nav-detalhe">`

### #s-atividades (aba Atividades)

- Título + pills de filtro (Tudo ativo · Longão · Intervalado · Base) — visuais
- 3 cards de corrida (foto banner 16:9 com overlay, nome, data, 3 stats, badge do tipo), todos `<label for="nav-detalhe">`; um com badge "Recorde 5K"

### #s-correr (aba Correr — botão central)

- "Mapa" SVG estilizado no topo (~200px: path com gradiente do DS, dot atual pulsando NO LUGAR — scale+opacity, transform-box: fill-box, transform-origin: center)
- Pace atual GIGANTE (Outfit 200, 5'04") + label; distância 4,2 km e tempo 21:18 lado a lado
- Barra de zonas Z1–Z5 (Z3 ativa) + "152 bpm"
- Botão de pausa circular grande em gradiente + finalizar (ghost)

### #s-detalhe (sem aba — abre pelos cards; botão voltar no topo)

- Voltar (label for="nav-atividades", chevron-left + "Atividades")
- Foto de capa (~180px, seed: trail) com overlay + "Longão de domingo" e data por cima
- Grid 2×3 de stats: distância, tempo, pace, FC média, cadência, calorias
- Pace por km: 6 barras horizontais compactas, melhor km destacado

### #s-plano (aba Plano)

- Card do plano com foto de fundo sutil (overlay forte): "Sub-50 nos 10K" · semana 6/12 · barra de progresso
- Lista seg→dom: concluídos com check teal + pace realizado, hoje com borda accent, futuros neutros, um "Descanso"
- Resumo: "Planejado 42 km · Realizado 32,4 km" em barras comparativas

### #s-perfil (aba Perfil)

- Avatar grande, nome, "Plano Pro"
- 3 números da vida: 682 km no ano · 84 corridas · streak 5 sem
- Recordes 1K/5K/10K/21K em grid 2×2 (5K com badge "novo!")
- 4 linhas de configurações: Conta, Notificações, Unidades, Sair (ícone + chevron)

---

## 4. REGRAS TÉCNICAS

- Zero JavaScript — busque `<script>` no arquivo final e confirme que não existe
- Anéis/progressos em SVG estático: C = 2πr, `stroke-dasharray: (fração × C) C`, já no valor final
- Animações: só entrada de tela (screen-in) e ambientais do DS em CSS (pulse no lugar, shimmer)
- Ícones: Font Awesome via CDN (só o `<link>` CSS)
- Fontes Outfit + Inter via Google Fonts (mesmos links do DS)
- Nada de emoji na UI; nenhum estilo fora do DS anexo (exceto stage/phone/statusbar/tabbar/mecânica dos radios)

## 5. CHECKLIST FINAL (verifique item a item)

- [ ] Zero `<script>`
- [ ] 6 radios como primeiros filhos de .phone; clicar em cada aba troca a tela de verdade
- [ ] Início aparece ao abrir (radio checked); aba ativa muda de cor conforme o radio
- [ ] Cards de corrida abrem o Detalhe; o Detalhe tem voltar funcionando
- [ ] Tabbar na BASE (último filho), "Correr" elevado via margin — nada de absolute
- [ ] Só picsum.photos nas imagens; todas com overlay
- [ ] Nenhum conteúdo sobreposto, cortado ou vazando em nenhuma tela
- [ ] Anel 81%, Z3 ativa, hoje destacado no plano
