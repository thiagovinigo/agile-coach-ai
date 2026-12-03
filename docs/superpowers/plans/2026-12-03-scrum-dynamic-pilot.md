# Scrum Dynamic Experience Pilot Implementation Plan

> **For agentic workers:** Native execution in this session (pilot scoped exclusively to `scrum-view` per user request, after checkpointing `stable` at `60c07a7`).

**Goal:** Deliver the full interactive "Entenda → Fixe → Execute Passo a Passo" experience — Live Glossary (50+ terms), in-page/Ctrl+K Term Search, Step-by-Step Dynamic Mode, Focused Flashcards Modal, Interactive Audit Checklists, and 3 Scrum Mini-Labs — scoped exclusively to `#scrum` (`scrum-view`) so the user can test before rolling out to the other 13 Agility modules and Master Index.

**Architecture:** Three modular vanilla-JS files (`agile_glossary_data.js`, `agile_interactive_labs.js`, `agile_glossary_engine.js`) hooked cleanly into `shared_tool_view.js` behind a strict allowlist `window.AGILE_DYNAMIC_ENABLED_VIEWS = ['scrum-view']`, leaving all other 58 portal views completely untouched.

**Tech Stack:** Vanilla HTML5/CSS3/ES6 JS, `TreeWalker` DOM decorator, `localStorage` progress persistence, Node.js syntax/unit verification, Chrome local verification on `http://localhost:8080`.

**Spec:** `docs/superpowers/specs/2026-12-03-portal-dinamico-glossario-mapa-mestre-design.md`

## Global Constraints
- Vanilla JS/HTML/CSS only (no build step, no external API calls).
- Strictly isolated to `scrum-view` via `window.AGILE_DYNAMIC_ENABLED_VIEWS = ['scrum-view']`.
- Never alter `memorex_subtopics.js`, video players, or any non-Scrum module in this pilot.
- Auto-highlight marks at most the first occurrence of each glossary term per rendered document container and skips `CODE, PRE, A, BUTTON, H1-H4, SVG, SCRIPT, STYLE, .mxs-card, .ag-term`.

## Review Focus
- Accent-insensitive search (`empirismo`, `transparencia`, `definicao`, `retrospectiva`) finds exact accented terms.
- Switching between `👣 Passo a Passo` and `📄 Ver Completo` preserves all DOM elements, tables, and interactive checkboxes without duplicating nodes or breaking event handlers.
- Selecting text inside `#scrum-view` shows the floating `💡 Explicar` pill and hides cleanly when clicking outside or pressing `ESC`.
- Video items (`skill.videoUrl`) in Scrum remain untouched by step-by-step pagination while still exposing Glossary & Lab quick access.
- Zero JS console errors across `#scrum` tabs (`Infográfico & Memorex`, `Guia Completo`, `Vídeo-Aulas`, `Teoria`, `Eventos`, `Facilitação`, `Cheatsheet`).

---

### Task 1: Curated Scrum & Agility Glossary Data (`agile_glossary_data.js`)
- Create `agile_glossary_data.js` exporting `window.AGILE_GLOSSARY` (55+ structured terms: `id, term, aliases, category, simple, fixation, steps, pitfall, labId`) and `window.SCRUM_ACTION_GUIDES` (actionable 1-2-3 execution checklists keyed by Scrum topic ID).
- Verify with Node script: zero duplicate IDs, all required fields populated, valid JS syntax.

### Task 2: 3 Interactive Scrum Mini-Labs (`agile_interactive_labs.js`)
- Create `agile_interactive_labs.js` exporting `window.AGILE_LABS_CATALOG` and `window.openAgileLab(labId)`:
  1. `scrum-health`: Sprint Health vs. Zombie Scrum Simulator (4 live sliders/toggles → live score + custom 1-2-3 rescue plan).
  2. `cynefin-stacey`: Scrum vs. Kanban vs. Scrumban Compass (2 scenario selectors → recommended framework + why + first 3 steps).
  3. `story-checker`: Live User Story Validator (3C's + INVEST checklist + Gherkin BDD builder + readiness score + copy button).
- Verify with `node --check`.

### Task 3: Live Glossary Engine, Step-by-Step Study Bar & Flashcards Modal (`agile_glossary_engine.js`)
- Create `agile_glossary_engine.js` with:
  - `window.AGILE_DYNAMIC_ENABLED_VIEWS = ['scrum-view']`
  - `window.decorateAgileTerms(rootEl)` using safe `TreeWalker` (1st match per term, skips protected tags)
  - `window.openAgileTermDrawer(termId)` (Entenda → Fixe → Execute checklist persisted in `localStorage` + Lab CTA)
  - `window.openAgileTermSearch(initialQuery)` (accent-insensitive search across Glossary + 3 Labs + Scrum topics, wired to `Ctrl+K` when `#scrum-view` is active)
  - Floating `"💡 Explicar"` text-selection pill scoped to `#scrum-view`
  - `window.mountAgileDynamicExperience(contentArea, ctx)`:
    - Converts `- [ ]` checklist items into interactive scored audit checklists
    - Injects topic-specific execution guide cards (`SCRUM_ACTION_GUIDES`)
    - Mounts Dynamic Study Bar: `👣 Passo a Passo` / `📄 Ver Completo`, `🧠 Fixar (Flashcards)` unified modal, `🔎 Buscar nesta página` highlighter, `📖 Glossário (55+)`, `🎛️ Praticar (Labs)`
    - Also mounts a sleek quick-bar inside `#scrum-view`'s hero so Glossary Search (`Ctrl+K`) and the 3 Mini-Labs are 1 click away even on the `Memorex` tab.

### Task 4: Wire Pilot into `shared_tool_view.js` & `index.html` + Browser Verification
- Modify `shared_tool_view.js` to register `window.PORTAL_VIEW_CONTROLLERS[config.containerId]` and call `window.mountAgileDynamicExperience` / `window.mountAgileHeroBar` when `config.containerId` is in `AGILE_DYNAMIC_ENABLED_VIEWS`.
- Modify `index.html` to include the 3 new scripts before `shared_tool_view.js` with `?v=20261203v1`.
- Start `python tools/local_server.py` and verify `#scrum` thoroughly in Chrome (all tabs, auto-highlighted terms, Drawer, Step-by-Step mode, Flashcards modal, interactive checklist, 3 Mini-Labs, zero console errors).
