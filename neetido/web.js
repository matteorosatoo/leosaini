{
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const tra = (v, a, b) => Math.max(0, Math.min(1, (v - a) / (b - a))), frena = t => 1 - (1 - t) ** 4;
let W, H; const visto = e => { const r = e.getBoundingClientRect(); return r.top < H * .6 && r.bottom > H * .4; };
if (!location.hash) LEO.entra('rotella', '#19FF75');

const fr = $('#frase');

/* un canvas grande quanto il suo posto, in pixel css */
function foglio(c) { const d = Math.min(2, devicePixelRatio || 1), w = c.clientWidth, h = c.clientHeight, x = c.getContext('2d'); if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, w, h); return [x, w, h]; }
const caso = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - Math.floor(v); };

/* ---- 1b. il codice: colonne di 0 e 1 scritte a mano che scendono, ognuna col suo passo. vicino al mouse diventano nere ---- */
const bin = $('#binario'); let topo = null; if (!TEL) fr.addEventListener('pointermove', e => { topo = [e.clientX, e.clientY + scrollY]; }); if (!TEL) fr.addEventListener('pointerleave', () => { topo = null; });
function codice(s) {
  const [x, w, h] = foglio(bin), f = Math.max(32, w / 31), cx = f * .98, cy = f * 1.12, n = Math.ceil(w / cx), m = Math.ceil(h / cy) + 2, giu = $('.sotto', fr).offsetTop - 8, fino = giu + 58;
  x.font = `400 ${f}px Sincero`; x.textAlign = 'center'; x.textBaseline = 'middle';
  for (let c = 0; c < n; c++) {
    const v = 1.6 + 3.4 * caso(c, 1), testa = s * v + caso(c, 2) * 60, u = testa % 1, base = Math.floor(testa), lunga = 9 + Math.floor(caso(c, 3) * 12);
    for (let r = -1; r < m; r++) {
      /* q = quanto dista dalla testa della sua scia */
      const q = ((base - r) % lunga + lunga) % lunga, id = r - base, X = (c + .5) * cx, Y = (r + u) * cy; if ((Y > giu && Y < fino && X < w * .68) || (Y < 58 && (X < w * .19 || X > w * .75))) continue;
      const vicino = topo && Math.hypot(X - topo[0], Y - topo[1]) < f * 3.4; x.globalAlpha = vicino ? 1 : q ? .16 + .74 * (1 - q / lunga) : 1; x.fillStyle = vicino ? '#141414' : q ? '#008F3F' : '#F5F3EE';
      x.fillText(caso(c + 7, id + (q < 2 ? Math.floor(s * 6) : 0)) > .5 ? 1 : 0, X, Y);
    }
  }
  x.globalAlpha = 1;
}
/* da telefono: le stesse colonne, ma le cifre sono gia' disegnate una volta e si timbrano. dietro alle scritte piove piu' rado e leggero.
   il punto dove diventano nere segue il dito; se nessuno tocca se ne va in giro da solo sopra alla frase */
let timbri = null, dita = 0;
function codiceTel(s) {
  const w = bin.clientWidth, h = bin.clientHeight, d = Math.min(1.5, devicePixelRatio || 1), f = Math.max(32, w / 20), cx = w / Math.round(w / f), cy = f * 1.12, n = Math.round(w / cx), m = Math.ceil(h / cy) + 1, q = Math.ceil(f * 1.3 * d), x = bin.getContext('2d');
  if (bin.width !== Math.round(w * d) || bin.height !== Math.round(h * d)) { bin.width = Math.round(w * d); bin.height = Math.round(h * d); timbri = null; }
  if (!timbri) { timbri = document.createElement('canvas'); timbri.width = q * 2; timbri.height = q * 3; const y = timbri.getContext('2d'); y.font = `400 ${f * d}px Sincero`; y.textAlign = 'center'; y.textBaseline = 'middle'; ['#008F3F', '#F5F3EE', '#141414'].forEach((c, i) => { y.fillStyle = c; y.fillText(0, q / 2, (i + .5) * q); y.fillText(1, q * 1.5, (i + .5) * q); }); }
  x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, bin.width, bin.height);
  const su = $('.gig', fr).offsetTop - f * .4, giu = $('.sotto', fr).offsetTop - f * .3, [tx, ty] = topo || [w * (.5 + .4 * Math.sin(s * .53)), 76 + (su - 76) * (.5 + .42 * Math.sin(s * .81 + 1))];
  for (let c = 0; c < n; c++) {
    const v = 1.6 + 3.4 * caso(c, 1), testa = s * v + caso(c, 2) * 60, u = testa % 1, base = Math.floor(testa), lunga = 9 + Math.floor(caso(c, 3) * 12);
    for (let r = -1; r < m; r++) {
      const k = ((base - r) % lunga + lunga) % lunga, id = r - base, X = (c + .5) * cx, Y = (r + u) * cy, dietro = Y > su; if (Y < 66 || Y > giu || (dietro && caso(c + 31, id) > .34)) continue;
      const vicino = !dietro && Math.hypot(X - tx, Y - ty) < f * 2.6, cifra = caso(c + 7, id + (k < 2 ? Math.floor(s * 6) : 0)) > .5 ? 1 : 0;
      x.globalAlpha = (vicino || !k ? 1 : .16 + .74 * (1 - k / lunga)) * (dietro ? .6 : 1); x.drawImage(timbri, cifra * q, (vicino ? 2 : k ? 0 : 1) * q, q, q, Math.round(X * d - q / 2), Math.round(Y * d - q / 2), q, q);
    }
  }
  x.globalAlpha = 1;
}
if (TEL) {
  const tocca = e => { const t = e.touches[0], r = fr.getBoundingClientRect(); clearTimeout(dita); topo = [t.clientX, t.clientY - r.top]; }, lascia = () => { clearTimeout(dita); dita = setTimeout(() => { topo = null; }, 700); };
  fr.addEventListener('touchstart', tocca, { passive: true }); fr.addEventListener('touchmove', tocca, { passive: true }); fr.addEventListener('touchend', lascia, { passive: true }); fr.addEventListener('touchcancel', lascia, { passive: true });
}

let ultimo = 0; const inVista = e => { const r = e.getBoundingClientRect(); return r.top < H && r.bottom > 0; };
requestAnimationFrame(function gira(ms) { requestAnimationFrame(gira); if (ms - ultimo < 40 || document.hidden) return; ultimo = ms; if (inVista(fr)) (TEL ? codiceTel : codice)(calmo ? 4 : ms / 1000); });

/* ---- testata, scritte grandi, barre ---- */
function testata() { document.body.classList.toggle('rossa', $$('[data-piena]').some(e => { const r = e.getBoundingClientRect(); return r.top <= 34 && r.bottom > 34; })); }
const ba = $('.barre'); new IntersectionObserver(l => l.forEach(o => { if (o.isIntersecting) ba.classList.add('vista'); }), { threshold: TEL ? .15 : .6 }).observe(TEL ? $('.righe', ba) : ba); /* sul telefono il blocco puo' essere piu' alto dello schermo: contano solo le due righe */
/* da telefono la rotella sta a destra di "il sito", alta come le lettere: riempie il posto che la prima riga lascia libero */
function posa() {
  if (!TEL) return; timbri = null; const e = $('.fine .fit'), c = $('.fine .fondale'), s = $('.fine'), a = document.createRange(); a.selectNodeContents(e.firstChild);
  const t = a.getBoundingClientRect(), r = s.getBoundingClientRect(), f = parseFloat(e.style.fontSize), l = Math.min(f * .8, r.right - parseFloat(getComputedStyle(s).paddingLeft) - t.right - f * .12);
  c.style.cssText = `left:auto;right:${getComputedStyle(s).paddingLeft};top:${t.top - r.top + t.height / 2 - l / 2}px;width:${l}px;height:${l}px`;
}
function misure() {
  W = document.documentElement.clientWidth; H = innerHeight;
  const gi = $('.gig'), m = TEL ? parseFloat(getComputedStyle(fr).paddingLeft) : W / 24; gi.style.fontSize = '100px'; gi.style.fontSize = Math.min(100 * (W - 2 * m) / gi.offsetWidth, 100 * (H - (TEL ? 176 + $('.sotto', fr).offsetHeight : 226)) / gi.offsetHeight) + 'px';
  $$('.fit').forEach(e => { const g = parseFloat(getComputedStyle(e.closest('section')).paddingLeft); e.style.cssText = 'font-size:100px;width:max-content'; e.style.cssText = `font-size:${Math.min(100 * (W - 2 * g) / e.offsetWidth, H * .245)}px;width:max-content;margin-left:-.04em`; }); posa(); testata();
}
if (TEL) $('.fine .fondale').dataset.colore = '#008F3F'; /* piccola: un verde piu' fondo, se no si perde */
history.scrollRestoration = 'manual'; misure(); Promise.all(['900 40px Inchiostro', '400 40px Libro', '300 40px Chiaro', '400 40px Sincero'].map(f => document.fonts.load(f, 'Aa ciao'))).then(misure);
addEventListener('scroll', testata, { passive: true }); addEventListener('resize', misure);
}
