// Drehbuchtreue-Prüfer: node src/story/chapters/c7_c9/check_lines.mjs [--verbose]
// Gleicht alle Zeilen-IDs mit Präfix c7_/c8_/c9_/cr_ aus content/script/lines.json gegen den Code ab.
// Eine ID gilt als „gespielt", wenn sie im Kapitel-Code (c7/c8/c9.js, c7_c9/*.js) oder im zuständigen Minigame
// (aura_battle, kevin_tribunal, gerhard_boss – die sprechen Story-Zeilen selbst) als String steht.
// Dynamisch gebaute IDs (`c9_flauschi_tirade_0${i}`, 'cr_ans_' + n) zählen über ihr Präfix.
// Alles andere muss mit Grund in ABWEICHUNGEN stehen – sonst Exit-Code 1.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');
const rd = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');

/** IDs, die bewusst NICHT (wörtlich) gespielt werden – mit Grund. */
export const ABWEICHUNGEN = {
  // (derzeit keine: jede Zeile wird gespielt)
};

const SOURCES = {
  'c7.js': 'src/story/chapters/c7.js',
  'c8.js': 'src/story/chapters/c8.js',
  'c9.js': 'src/story/chapters/c9.js',
  'credits.js': 'src/story/chapters/c7_c9/credits.js',
  'fx.js': 'src/story/chapters/c7_c9/fx.js',
  'common.js': 'src/story/chapters/c7_c9/common.js',
  'mg:aura_battle': 'src/minigames/aura_battle/index.js',
  'mg:kevin_tribunal': 'src/minigames/kevin_tribunal/index.js',
  'mg:kevin_tribunal/data': 'src/minigames/kevin_tribunal/data.js',
  'mg:gerhard_boss': 'src/minigames/gerhard_boss/index.js',
};

export function check() {
  const j = JSON.parse(rd('content/script/lines.json'));
  const L = j.lines || j;
  const all = (Array.isArray(L) ? L.map((x) => x.id) : Object.keys(L)).filter((i) => /^(c7|c8|c9|cr)_/.test(i));
  const code = {};
  for (const [k, p] of Object.entries(SOURCES)) { try { code[k] = rd(p).replace(/^\s*\/\/.*$/gm, ''); } catch { code[k] = ''; } }
  const where = (id) => {
    const out = [];
    const re = new RegExp(`['"\`]${id}['"\`]`);
    for (const [k, src] of Object.entries(code)) if (re.test(src)) out.push(k);
    if (out.length) return out;
    // Präfix-Konstruktionen
    for (const [k, src] of Object.entries(code)) {
      for (const m of src.matchAll(/`((?:c[789]|cr)_[a-z0-9_]*)\$\{/g)) if (id.startsWith(m[1])) out.push(k + ' (dyn)');
      for (const m of src.matchAll(/['"]((?:c[789]|cr)_[a-z0-9_]*_)['"]\s*\+/g)) if (id.startsWith(m[1])) out.push(k + ' (dyn)');
    }
    return out;
  };
  const rows = all.map((id) => ({ id, at: where(id), dev: ABWEICHUNGEN[id] || null }));
  const missing = rows.filter((r) => !r.at.length && !r.dev);
  return { total: all.length, rows, missing };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const { total, rows, missing } = check();
  const verbose = process.argv.includes('--verbose');
  for (const r of rows) if (verbose || !r.at.length) console.log(`${r.at.length ? '✔' : r.dev ? '≈' : '✘'} ${r.id.padEnd(26)} ${r.at.join(', ') || r.dev || 'FEHLT'}`);
  const byPrefix = {};
  for (const r of rows) { const p = r.id.split('_')[0]; (byPrefix[p] ||= { n: 0, ok: 0 }).n++; if (r.at.length || r.dev) byPrefix[p].ok++; }
  console.log(`\n${total} IDs · ` + Object.entries(byPrefix).map(([p, v]) => `${p}: ${v.ok}/${v.n}`).join(' · ') + ` · fehlend: ${missing.length}`);
  process.exit(missing.length ? 1 : 0);
}
