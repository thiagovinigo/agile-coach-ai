document.addEventListener('DOMContentLoaded', () => {
    initConstruindoSitesView();
});

function initConstruindoSitesView() {
    if (typeof construindoSitesData === 'undefined' || !window.createStandardToolView) return;

    window.createStandardToolView({
        containerId: 'construindo-sites-view',
        title: 'Construindo Sites com Claude Code',
        badge: 'Flowgrammers · 23 Aulas · Case Barro Vivo',
        icon: '🌐',
        tagline: 'Jornada prática completa do briefing ao site no ar com Claude Code, Astro + Tailwind, marca real, LGPD, SEO e modelos prontos para clientes',
        description: 'Kit oficial do curso gratuito <strong>Construindo Sites com Claude Code (Flowgrammers)</strong> usando o case prático <strong>Ateliê Barro Vivo</strong>. Reúne a transcrição real de briefing (1.599 palavras), 27 mensagens de WhatsApp para FAQ, guia de marca, além dos <strong>4 modelos reutilizáveis para clientes reais</strong>: <code>CLAUDE-modelo.md</code>, roteiro de briefing (29 perguntas em 9 blocos), checklist de lançamento (56 itens em 11 blocos) e termo de entrega/acessos.',
        themeColor: '#b5532e',
        themeGradient: 'linear-gradient(135deg, #431407 0%, #1c1917 55%, #7c2d12 100%)',
        itemType: 'ConstruindoSites',
        pills: [
            { text: '☁️ Pasta Completa no Drive (Kit + Fotos + Gabarito)', link: 'https://drive.google.com/drive/folders/1X_-i8KG5Ul3y7txUK8-kLS8JHYhzcS7H' },
            { text: '📘 Guia do Aluno (23 Aulas · 27 MB)', link: 'https://drive.google.com/file/d/1HMZkHQwq7YvzJ-sm2unLJH7sEQOJUez-/view' },
            { text: '📦 Gabarito c/ Git Tags (.zip)', link: 'https://drive.google.com/file/d/1K5V-7_3y6VQVCuhdhPVz0blmsMZE9m6e/view' },
            { text: '📋 29 Perguntas de Briefing' },
            { text: '✅ 56 Itens de Go-Live' },
            { text: '🧠 CLAUDE-modelo.md Pronto' }
        ],
        tabs: [
            { id: 'all', label: '🌟 Todo o Kit & Modelos (11)' },
            { id: '1. Guia do Curso', label: '🗺️ Guia & Setup (3)' },
            { id: '2. Case Barro Vivo', label: '🏺 Case Barro Vivo (4)' },
            { id: '3. Modelos', label: '📋 Modelos p/ Clientes (4)' },
            { id: 'cheatsheet', label: '⚡ Fluxo Completo & Prompts Prontos' }
        ],
        data: construindoSitesData,
        cheatsheetHtml: `
            <div style="padding:10px 20px 40px; background:#fff; min-height:100%; border-radius:12px;">
                <div style="margin-bottom:22px; border-bottom:2px solid #e2e8f0; padding-bottom:16px;">
                    <h2 style="color:#0f172a; margin:0 0 6px 0; display:flex; align-items:center; gap:10px;">
                        <span>🌐</span> Construindo Sites com Claude Code — Fluxo do Briefing à Entrega
                    </h2>
                    <p style="color:#64748b; margin:0; font-size:14.5px;">
                        O método passo a passo para sair de uma conversa desorganizada com o cliente até um site rápido, acessível (AA), com SEO/LGPD e acessos 100% no nome do cliente.
                    </p>
                </div>

                <!-- 1. Pipeline das 6 Etapas -->
                <div class="ruflo-cheatsheet-card" style="border-left: 4px solid #b5532e;">
                    <div class="ruflo-cheatsheet-title">
                        <span>🗺️</span> 1. As 6 Etapas Práticas do Método (23 Aulas)
                    </div>
                    <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(250px, 1fr)); gap:10px; margin-top:10px;">
                        <div style="background:#fff7ed; border:1px solid #fed7aa; border-radius:10px; padding:12px;">
                            <div style="font-weight:800; color:#9a3412; font-size:13px;">1. Briefing &amp; Contradições</div>
                            <div style="font-size:13px; color:#431407; margin-top:4px; line-height:1.45;">Grave a reunião (29 perguntas), junte prints de WhatsApp e peça ao Claude para consolidar e apontar contradições (nunca decida preço/horário sozinho!).</div>
                        </div>
                        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:12px;">
                            <div style="font-weight:800; color:#0f172a; font-size:13px;">2. CLAUDE.md + Dados Únicos</div>
                            <div style="font-size:13px; color:#334155; margin-top:4px; line-height:1.45;">Copie <code>CLAUDE-modelo.md</code> para a raiz e centralize preços, turmas e WhatsApp em um único <code>src/dados/empresa.json</code>.</div>
                        </div>
                        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:12px;">
                            <div style="font-weight:800; color:#0f172a; font-size:13px;">3. Marca &amp; Anti-Genérico</div>
                            <div style="font-size:13px; color:#334155; margin-top:4px; line-height:1.45;">Trave paleta HEX, fontes (ex: Fraunces + Instrument Sans), tom de voz e regra do que <strong>nunca</strong> fazer (ex: zero gradiente roxo ou lorem ipsum).</div>
                        </div>
                        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:12px;">
                            <div style="font-weight:800; color:#0f172a; font-size:13px;">4. Construção Mobile-First</div>
                            <div style="font-size:13px; color:#334155; margin-top:4px; line-height:1.45;">Confira sempre em <strong>390 px</strong> (celular primeiro), contraste AA, <code>alt</code> em toda imagem, 1 <code>h1</code> por página e <code>npm run build</code> sem erro.</div>
                        </div>
                        <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:12px;">
                            <div style="font-weight:800; color:#0f172a; font-size:13px;">5. Checklist de 56 Itens (Go-Live)</div>
                            <div style="font-size:13px; color:#334155; margin-top:4px; line-height:1.45;">Valide os 11 blocos do <code>checklist-de-lancamento.pdf</code>: SEO, formulário, LGPD, domínio/HTTPS, Search Console e backup Git.</div>
                        </div>
                        <div style="background:#ecfdf5; border:1px solid #a7f3d0; border-radius:10px; padding:12px;">
                            <div style="font-weight:800; color:#065f46; font-size:13px;">6. Entrega &amp; Manutenção</div>
                            <div style="font-size:13px; color:#065f46; margin-top:4px; line-height:1.45;">Domínio, hospedagem, GitHub e e-mail sempre no <strong>CPF/CNPJ do cliente</strong> + plano claro de mudanças e manutenção mensal.</div>
                        </div>
                    </div>
                </div>

                <!-- 2. Prompts Prontos -->
                <div class="ruflo-cheatsheet-card" style="border-left: 4px solid #0284c7;">
                    <div class="ruflo-cheatsheet-title">
                        <span>💬</span> 2. Prompts Oficiais do Curso (Prontos para Copiar)
                    </div>
                    <div class="tool-code-container">
                        <div class="tool-code-header">
                            <span>Prompts de Briefing, Validação de CLAUDE.md e Auditoria Pré-Publicação</span>
                            <button class="tool-copy-btn" onclick="copyToolCodeSnippet(this)">Copiar</button>
                        </div>
                        <pre class="tool-code-block"><code># 1) Organizar transcrição de reunião + detectar contradições (Aula 3):
Organize esta reunião num briefing com: o negócio, o problema, os objetivos, o público, os serviços e preços, as páginas, a marca, o prazo e o orçamento. No fim, liste o que ficou faltando e o que se contradiz.

# 2) Transformar conversas de WhatsApp em FAQ real (Aula 3):
Leia o arquivo whatsapp-da-bia.txt, agrupe as dúvidas que mais se repetem e escreva uma seção de Perguntas Frequentes direta, acolhedora e sem jargão, mantendo apenas informações confirmadas no briefing.

# 3) Auditar o CLAUDE.md antes de começar a codar:
Leia o CLAUDE.md e me diga o que está faltando, ambíguo ou faltando travar sobre marca, dados e critérios de pronto.

# 4) Checklist antes de dizer que uma página está pronta:
Rode npm run build sem erro, confira a página em 390px (celular) e desktop, valide contraste AA / alt / único h1 / label nos campos, faça um commit explicando o que mudou e me diga o que ficou pendente.</code></pre>
                    </div>
                </div>
            </div>
        `
    });
}

window.initConstruindoSitesView = initConstruindoSitesView;
