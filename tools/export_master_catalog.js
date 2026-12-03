// Gerador estático do MAPA_MESTRE_TEMAS.md na raiz do repositório Agile Coach AI
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');

function runJsInSandbox(relPath, extraGlobals = {}) {
    const full = path.join(ROOT, relPath);
    if (!fs.existsSync(full)) return {};
    const code = fs.readFileSync(full, 'utf8');
    const sandbox = { window: {}, console, ...extraGlobals };
    sandbox.window = sandbox;
    try {
        vm.runInNewContext(code, sandbox, { filename: relPath });
    } catch (e) {
        // Alguns arquivos podem depender de DOM opcional
    }
    return sandbox;
}

function parseSidebarSections() {
    const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const groups = [];
    const groupRe = /<div class="nav-group-title">([^<]+)<\/div>([\s\S]*?)(?=<div class="nav-group-title">|<\/nav>)/g;
    let gm;
    while ((gm = groupRe.exec(html)) !== null) {
        const groupName = gm[1].trim();
        const body = gm[2];
        const items = [];
        const itemRe = /<a[^>]*href="(#[^"]+)"[^>]*data-target="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g;
        let im;
        while ((im = itemRe.exec(body)) !== null) {
            const label = im[3].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
            items.push({ hash: im[1], target: im[2], label });
        }
        if (items.length) groups.push({ groupName, items });
    }
    return groups;
}

function extractKbModernTopics() {
    const src = fs.readFileSync(path.join(ROOT, 'kb_modern_views.js'), 'utf8');
    const result = {};
    const viewRe = /containerId:\s*'([^']+)'[\s\S]*?title:\s*'([^']+)'[\s\S]*?data:\s*buildCategorizedData\(doc,\s*\{([\s\S]*?)\}\s*\)/g;
    let vmMatch;
    while ((vmMatch = viewRe.exec(src)) !== null) {
        const cid = vmMatch[1];
        const vTitle = vmMatch[2];
        const block = vmMatch[3];
        const topics = [];
        const titleRe = /title:\s*'([^']+)'/g;
        let tm;
        while ((tm = titleRe.exec(block)) !== null) {
            topics.push(tm[1]);
        }
        result[cid] = { title: vTitle, topics };
    }
    return result;
}

function extractFlatDataTopics(relPath, getterName, varName) {
    const sb = runJsInSandbox(relPath, {
        miroBoardWrap: () => '',
        miroSticky: () => '',
        document: { addEventListener: () => {} }
    });
    let data = null;
    if (getterName && typeof sb[getterName] === 'function') {
        try { data = sb[getterName](); } catch (_) {}
    }
    if (!data && varName && sb[varName]) data = sb[varName];
    if (!data) return [];
    const out = [];
    if (Array.isArray(data)) {
        data.forEach(it => out.push({ cat: it.category || 'Geral', title: it.title || it.name, desc: it.description || '' }));
    } else if (typeof data === 'object') {
        Object.keys(data).forEach(cat => {
            (data[cat] || []).forEach(it => out.push({ cat, title: it.title || it.name, desc: it.description || '' }));
        });
    }
    return out;
}

function main() {
    const groups = parseSidebarSections();
    const kbTopics = extractKbModernTopics();
    const glossSb = runJsInSandbox('agile_glossary_data.js');
    const labsSb = runJsInSandbox('agile_interactive_labs.js');
    const glossary = glossSb.AGILE_GLOSSARY || [];
    const labs = labsSb.AGILE_LABS_CATALOG || [];

    const scrumTopics = extractFlatDataTopics('scrum-data.js', null, 'scrumData');
    const pracTopics = extractFlatDataTopics('oraculo-practitioner-data.js', 'getOraculoPractitionerData');
    const specTopics = extractFlatDataTopics('oraculo-specialist-data.js', 'getOraculoSpecialistData');
    const discTopics = extractFlatDataTopics('discovery-data.js', null, 'discoveryData');
    const tfsTopics = extractFlatDataTopics('tfs-data.js', null, 'tfsData');
    const dinTopics = extractFlatDataTopics('facilitador_dinamicas_data.js', null, 'facilitadorDinamicasData');
    const tecTopics = extractFlatDataTopics('tecnicas_facilitacao_data.js', null, 'tecnicasFacilitacaoData');

    const totalSections = groups.reduce((acc, g) => acc + g.items.length, 0);
    const today = new Date().toISOString().slice(0, 10);

    let md = `# 📋 Mapa Mestre de Temas & Tópicos — Agile Coach AI Portal\n\n`;
    md += `> **Atualizado em:** ${today} · **Seções no Portal:** ${totalSections} · **Glossário Vivo:** ${glossary.length} termos · **Mini-Labs Interativos:** ${labs.length}\n`;
    md += `> Use esta lista mestra para planejar apresentações, treinamentos, workshops ou detalhamentos maiores. No portal, acesse **\`📋 Mapa Mestre & Pautas\`** (\`#mapa-mestre\`) para selecionar tópicos e gerar automaticamente o roteiro em Markdown!\n\n`;

    md += `---\n\n## 1. 🗺️ Índice Geral das ${totalSections} Seções do Portal\n\n`;
    groups.forEach(g => {
        md += `### ${g.groupName} (${g.items.length})\n`;
        g.items.forEach(it => {
            md += `- **${it.label}** (\`${it.hash}\` → \`${it.target}\`)\n`;
        });
        md += `\n`;
    });

    md += `---\n\n## 2. ⚡ Detalhamento Completo dos 14 Módulos de Agilidade & Facilitação\n\n`;

    const writeModuleList = (heading, list) => {
        md += `### ${heading} (${list.length} tópicos)\n`;
        list.forEach((t, i) => {
            const desc = t.desc ? ` — *${t.desc.replace(/\s+/g, ' ').slice(0, 150)}*` : '';
            md += `${i + 1}. **${t.title}** \`[${t.cat}]\`${desc}\n`;
        });
        md += `\n`;
    };

    writeModuleList('🔵 Scrum — Guia Completo (Scrum Guide 2020)', scrumTopics);
    writeModuleList('🔮 Oráculo Practitioner (Miro — 12 Canvases + 54 Anexos + 14 Recortes)', pracTopics);
    writeModuleList('🎯 Oráculo Specialist (Miro — 10 Canvases + 6 Anexos + 14 Recortes)', specTopics);
    writeModuleList('🔍 Product Discovery', discTopics);
    writeModuleList('⚙️ Especialista TFS / Azure DevOps', tfsTopics);

    Object.keys(kbTopics).forEach(cid => {
        const info = kbTopics[cid];
        md += `### ${info.title} (\`#${cid.replace(/-view$/, '')}\` · ${info.topics.length} tópicos)\n`;
        info.topics.forEach((t, i) => {
            md += `${i + 1}. **${t}**\n`;
        });
        md += `\n`;
    });

    // Dinâmicas & Técnicas (resumo por categoria + lista)
    const writeGroupedCatalog = (heading, list) => {
        const byCat = {};
        list.forEach(it => { (byCat[it.cat] = byCat[it.cat] || []).push(it.title); });
        md += `### ${heading} (${list.length} técnicas/dinâmicas)\n`;
        Object.keys(byCat).forEach(c => {
            md += `- **${c} (${byCat[c].length}):** ${byCat[c].join(' · ')}\n`;
        });
        md += `\n`;
    };
    if (dinTopics.length) writeGroupedCatalog('📖 Dinâmicas Facilitador', dinTopics);
    if (tecTopics.length) writeGroupedCatalog('🧠 Técnicas de Facilitação', tecTopics);

    md += `---\n\n## 3. 🎛️ Os ${labs.length} Mini-Laboratórios Interativos\n\n`;
    labs.forEach((l, i) => {
        md += `${i + 1}. **${l.icon} ${l.title}** \`[${l.category}]\` — ${l.desc}\n`;
    });
    md += `\n`;

    md += `---\n\n## 4. 📖 Glossário Vivo de Termos Complicados (${glossary.length} termos)\n\n`;
    const byGlossCat = {};
    glossary.forEach(t => { (byGlossCat[t.category] = byGlossCat[t.category] || []).push(t); });
    Object.keys(byGlossCat).forEach(cat => {
        md += `### ${cat} (${byGlossCat[cat].length})\n`;
        byGlossCat[cat].forEach(t => {
            md += `- **${t.term}:** ${t.simple}\n`;
        });
        md += `\n`;
    });

    const outPath = path.join(ROOT, 'MAPA_MESTRE_TEMAS.md');
    fs.writeFileSync(outPath, md, 'utf8');
    console.log(`EXPORT_OK file=MAPA_MESTRE_TEMAS.md bytes=${Buffer.byteLength(md, 'utf8')} sections=${totalSections} glossary=${glossary.length} labs=${labs.length} kbViews=${Object.keys(kbTopics).length}`);
}

main();
