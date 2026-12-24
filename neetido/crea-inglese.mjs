/* Crea la versione inglese (/en) partendo dalle pagine italiane e da inglese.json. La lancia Vercel a ogni pubblicazione (vercel.json, buildCommand):
   le pagine italiane escono identiche, in dist/en ci sono le stesse pagine tradotte. Non si scrive mai a mano dentro dist.
   Un testo senza traduzione resta in italiano e viene elencato nel log: il sito si pubblica lo stesso.
   Titolo di un video in inglese: data-en="..." sul <b> o sull'<i> della figcaption. */
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
const QUI = new URL('./', import.meta.url).pathname, OUT = QUI + 'dist/', EN = OUT + 'en/', FUORI = ['dist', 'crea-inglese.mjs', 'inglese.json', 'vercel.json', 'node_modules', '.vercel', '.git'];
const { testi, js } = JSON.parse(readFileSync(QUI + 'inglese.json', 'utf8')), manca = new Set(), PAGINE = ['index', 'dub', 'web', 'prod'];
rmSync(OUT, { recursive: true, force: true }); mkdirSync(EN, { recursive: true });
for (const f of readdirSync(QUI)) if (!FUORI.includes(f)) cpSync(QUI + f, OUT + f, { recursive: true });

const pulito = s => s.replace(/\s+/g, ' ').trim(), lettere = s => /[a-zà-ù]{2}/i.test(s);
const UGUALI = new Set(['neetido', 'studio', 'dub', 'web', 'prod', 'contattaci', 'en', 'the only limit', 'is our', 'imagination.', 'create.', 'ideas to see.', 'audio', 'english']); UGUALI.delete('contattaci');
const tr = (s, dove) => { const p = pulito(s); if (!lettere(p) || UGUALI.has(p)) return s; const t = testi[p]; if (t === undefined) { manca.add(`${dove}: ${p}`); return s; } return s.replace(s.trim(), () => t); };
/* i percorsi dei file diventano assoluti: le pagine inglesi stanno una cartella piu' giu' (type="video/mp4" non e' un percorso) */
const file = s => s.replace(/(?<!type=)(["'`(])(img|video|audio|font)\//g, '$1/$2/');

for (const p of PAGINE) {
  let h = readFileSync(QUI + p + '.html', 'utf8').replace(/<!--[\s\S]*?-->\n?/g, ''); const via = p === 'index' ? '' : '/' + p;
  h = h.replace(/(<(b|i)\b[^>]*\bdata-en="([^"]*)"[^>]*>)[^<]*(<\/\2>)/g, (_, a, _t, en, z) => `${a}\u0001${en}${z}`);
  h = h.replace(/>([^<]+)</g, (m, t) => t.startsWith('\u0001') ? `>${t.slice(1)}<` : `>${tr(t, p)}<`);
  h = h.replace(/\b(content|aria-label|data-riga|alt)="([^"]*)"/g, (m, a, t) => /^(https?:|width=|website|summary)/.test(t) ? m : `${a}="${tr(t, p)}"`);
  h = h.replace('<html lang="it">', '<html lang="en">').replace(/(<link rel="canonical" href="|<meta property="og:url" content=")[^"]*/g, `$1https://neetido.com/en${via}`);
  h = h.replace(/href="\/(dub|web|prod)"/g, 'href="/en/$1"').replace(/href="\/#/g, 'href="/en#');
  h = h.replace(/<a class="contatti lingua"[^>]*>[^<]*<\/a>/, `<a class="contatti lingua" href="${via || '/'}" hreflang="it" lang="it" aria-label="italiano">ita</a>`);
  h = file(h).replace(/href="([\w-]+\.css)"/g, 'href="/$1"').replace(/src="([\w-]+\.js)"/g, 'src="/en/$1"');
  writeFileSync(EN + p + '.html', h);
}
for (const f of readdirSync(QUI).filter(f => f.endsWith('.js'))) {
  let s = file(readFileSync(QUI + f, 'utf8'));
  for (const [it, en] of js[f] || []) { if (!s.includes(it)) manca.add(`${f}: ${it}`); s = s.split(it).join(en); }
  if (f === 'dub.js') s = s.replace(/'(\d+),(\d%)'/g, "'$1.$2'").replace(/\((\d+),(\d)%\)/g, '($1.$2%)');
  writeFileSync(EN + f, s);
}
console.log(manca.size ? `inglese: ${manca.size} testi senza traduzione\n  ` + [...manca].join('\n  ') : 'inglese: tutto tradotto');
