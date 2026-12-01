// ALREADY APPLIED (Dec 2026): the four source files were removed after this ran, so it is kept for the record only.
// One-off consolidation of the four stacked stylesheets into src/styles/site.css.
// Run: node scripts/consolidate-css.mjs
//   1. Concatenates base, motion, theme and brand in their cascade order.
//   2. Collects every top-level `:root` custom property into one token block (last value wins, as before).
//   3. Drops declarations that a later rule with the identical selector, in the same @media context, overrides.
//   4. Drops selectors whose classes or ids appear nowhere in the pages, templates, content or scripts.
//   5. Replaces literal colours with their token where the token is defined only once (in :root).
// The result renders the same as the four files did; scripts/qa.mjs and a computed-style diff check that.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import postcss from 'postcss';
import { transform } from 'lightningcss';

const ROOT = process.cwd();
const ORDER = ['base', 'motion', 'theme', 'brand'];
const SKIP = new Set(['node_modules', 'dist', 'extracted-content', '.playwright-mcp', 'public']);
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? (SKIP.has(n) ? [] : walk(p)) : [p]; });

// Words used anywhere in markup or code: a selector survives if all of its class and id names are among them.
const tokens = new Set();
for (const f of walk(ROOT).filter((f) => /\.(html|mjs|js|jsx)$/.test(f) && !f.endsWith('consolidate-css.mjs'))) {
  for (const w of readFileSync(f, 'utf8').match(/[A-Za-z0-9_-]+/g) || []) tokens.add(w);
}

const root = postcss.root();
for (const name of ORDER) {
  const css = readFileSync(join(ROOT, 'src/styles', `${name}.css`), 'utf8');
  root.append(postcss.comment({ text: ` ---- from ${name}.css ---- ` }));
  root.append(postcss.parse(css).nodes);
}

const ctx = (node) => { const a = []; for (let p = node.parent; p && p.type !== 'root'; p = p.parent) if (p.type === 'atrule') a.unshift(`@${p.name} ${p.params}`); return a.join(' > '); };
const inKeyframes = (node) => { for (let p = node.parent; p; p = p.parent) if (p.type === 'atrule' && /keyframes$/.test(p.name)) return true; return false; };
const stats = { tokens: 0, overridden: 0, selectorsPurged: 0, rulesPurged: 0, literalsTokenised: 0 };

// 2. Token block
const tokenDecls = new Map();
root.walkRules((r) => {
  if (r.selector.trim() !== ':root' || r.parent.type !== 'root') return;
  r.walkDecls((d) => { if (d.prop.startsWith('--')) { tokenDecls.set(d.prop, d.value); d.remove(); } });
  if (!r.nodes.length) r.remove();
});
const tokenRule = postcss.rule({ selector: ':root' });
for (const [prop, value] of tokenDecls) tokenRule.append({ prop, value });
stats.tokens = tokenDecls.size;

// 3. Overridden declarations (same selector, same context, later rule wins)
const FALLBACK = /dvh|svh|lvh|color-mix|oklch|lab\(|lch\(/;
const seen = new Map(); // key -> [{ decl }]
const rules = []; root.walkRules((r) => { if (!inKeyframes(r)) rules.push(r); });
for (let i = rules.length - 1; i >= 0; i--) {
  const r = rules[i];
  const key = ctx(r) + '|' + r.selector.replace(/\s+/g, ' ').trim();
  const later = seen.get(key) || new Map();
  const mine = new Map();
  r.each((d) => {
    if (d.type !== 'decl') return;
    const l = later.get(d.prop);
    if (l && !(d.important && !l.important) && !FALLBACK.test(l.value)) { d.remove(); stats.overridden++; return; }
    if (!mine.has(d.prop)) mine.set(d.prop, d);
  });
  for (const [p, d] of mine) if (!later.has(p)) later.set(p, d);
  seen.set(key, later);
  if (!r.nodes.length) r.remove();
}

// 4. Unused selectors
const purged = [];
root.walkRules((r) => {
  if (inKeyframes(r)) return;
  const keep = r.selectors.filter((s) => {
    // Names inside :is() / :where() / :not() / :has() are alternatives or conditions, so they never make a selector dead.
    let bare = s.replace(/\[[^\]]*\]/g, '');
    for (let i = 0; i < 3; i++) bare = bare.replace(/:(not|is|where|has)\([^()]*\)/g, '');
    const names = [...bare.matchAll(/[.#](-?[_a-zA-Z][\w-]*)/g)].map((m) => m[1]);
    return names.every((n) => tokens.has(n));
  });
  if (keep.length === r.selectors.length) return;
  stats.selectorsPurged += r.selectors.length - keep.length;
  if (process.env.CSS_PURGE_LOG) purged.push(...r.selectors.filter((s) => !keep.includes(s)));
  if (keep.length) r.selectors = keep; else { r.remove(); stats.rulesPurged++; }
});
root.walkAtRules((a) => { if (['media', 'supports', 'layer', 'container'].includes(a.name) && a.nodes && !a.nodes.length) a.remove(); });

// 5. Literal colours -> tokens, only for tokens with a single definition anywhere
const defs = new Map(); root.walkDecls((d) => { if (d.prop.startsWith('--')) defs.set(d.prop, (defs.get(d.prop) || 0) + 1); });
const colourToken = new Map();
for (const [prop, value] of tokenDecls) {
  if (defs.get(prop)) continue; // redefined in some scope: a var() would change meaning there
  if (/^#[0-9a-f]{6}$/i.test(value) && !colourToken.has(value.toLowerCase())) colourToken.set(value.toLowerCase(), prop);
}
root.walkDecls((d) => {
  if (d.prop.startsWith('--')) return;
  d.value = d.value.replace(/#[0-9a-f]{6}\b/gi, (hex) => { const t = colourToken.get(hex.toLowerCase()); if (t) { stats.literalsTokenised++; return `var(${t})`; } return hex; });
});

root.prepend(tokenRule);
root.prepend(postcss.comment({ text: `\n   Wealth Bridge site stylesheet (single file).\n   Generated from the former base, motion, theme and brand layers by scripts/consolidate-css.mjs,\n   then maintained by hand. Tokens first: colours, type scale, radii, spacing.\n   Edit tokens in the :root block below rather than adding new literal colours.\n` }));

const raw = root.toString();
// Targets keep classic min-width/max-width media queries (range syntax needs Safari 16.4+), matching the build target es2019.
const v = (major) => major << 16;
const targets = { chrome: v(80), edge: v(80), firefox: v(78), safari: v(13), ios_saf: v(13), samsung: v(12) };
const { code } = transform({ filename: 'site.css', code: Buffer.from(raw), minify: false, errorRecovery: true, targets });
writeFileSync(join(ROOT, 'src/styles/site.css'), code);
const before = ORDER.reduce((s, n) => s + statSync(join(ROOT, 'src/styles', `${n}.css`)).size, 0);
console.log(JSON.stringify({ ...stats, bytesBefore: before, bytesAfter: code.length }, null, 1));
if (process.env.CSS_PURGE_LOG) writeFileSync(process.env.CSS_PURGE_LOG, purged.join('\n'));
