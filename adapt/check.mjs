// Checks a Panorama data file outside the page, with the page's own rules:
// the rules are read from panorama/index.html (the stretch between "check:start" and "check:end"),
// so there is no second copy to keep.
//
// usage: node adapt/check.mjs my-data.json
// exits with 0 if the file is fine, 1 if there is a problem, 2 if the command was misused.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const arquivo = process.argv[2];
if (!arquivo){ console.error('usage: node adapt/check.mjs my-data.json'); process.exit(2); }

const pagina = readFileSync(fileURLToPath(new URL('../panorama/index.html', import.meta.url)), 'utf8');
const trecho = pagina.match(/\/\* check:start[\s\S]*?\*\/([\s\S]*?)\/\* check:end \*\//);
if (!trecho){ console.error('Could not find the rules in panorama/index.html.'); process.exit(2); }
const confereDados = new Function(trecho[1] + '\nreturn confereDados;')();

let texto, dados;
try { texto = readFileSync(arquivo, 'utf8'); }
catch (e){ console.error('Could not read the file: ' + e.message); process.exit(2); }
try { dados = JSON.parse(texto.replace(/^\uFEFF/, '')); }
catch (e){ console.error('The file is not valid JSON: ' + e.message); process.exit(1); }

const problemas = confereDados(dados);
if (problemas.length){
  console.error(`${problemas.length} problem(s) in ${arquivo}:\n- ` + problemas.join('\n- '));
  process.exit(1);
}

// Warnings: they do not stop the file from being used, but the map is better without them.
const avisos = [], nos = dados.nodes, lig = dados.links || [];
const doTipo = t => nos.filter(n => n.t === t), areas = doTipo('area');
if (areas.length > 14) avisos.push(`${areas.length} areas: above 14 the map gets crowded.`);
if (doTipo('sector').length > 6) avisos.push(`${doTipo('sector').length} sectors: above 6 the map gets crowded.`);
for (const s of doTipo('sector')) if (!areas.some(a => a.g === s.id)) avisos.push(`"${s.id}" is a sector with no areas.`);
for (const p of doTipo('project')) if (!nos.some(n => n.p === p.id)) avisos.push(`"${p.id}" is a project with no items: no thread leaves it.`);
for (const a of areas){
  if (!(a.who || []).length) avisos.push(`"${a.id}" has nobody in charge ("who").`);
  const filhos = nos.filter(n => n.g === a.id).length;
  if (filhos > 9) avisos.push(`"${a.id}" has ${filhos} items: above 9 the list does not fit whole on the card.`);
}
for (const n of nos){
  if (n.n.length > 36) avisos.push(`"${n.id}": name with ${n.n.length} characters; the map cuts it, and up to about 28 reads better.`);
  if (n.e === 'done' && !n.doneOn) avisos.push(`"${n.id}" is done, but "doneOn" does not say when.`);
  if (n.e === 'blocked' && n.t === 'item' && !lig.some(l => l.b === n.id && (l.k === 'blocks' || l.k === 'depends')))
    avisos.push(`"${n.id}" is waiting on someone, but no link says who or what.`);
}

const conta = t => doTipo(t).length;
console.log(`All good: ${conta('sector')} sectors, ${conta('area')} areas, ${conta('project')} projects, ${conta('item')} items, ${conta('person')} people, ${conta('system')} systems, ${lig.length} links.`);
if (avisos.length) console.log('Warnings:\n- ' + avisos.join('\n- '));
