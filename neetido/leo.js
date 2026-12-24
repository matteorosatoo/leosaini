/* le regole comuni: riga in alto a destra, macchie al posto dei blocchi, serigrafia, e l'ingresso attraverso la pupilla.
   Si carica dopo segni.js e prima degli altri script della pagina. */
const LEO = (() => {
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, NS = 'http://www.w3.org/2000/svg';

/* una macchia: bordo morbido e irregolare. rx e ry = quanto e' larga e alta. restituisce un path svg */
function macchia(cx, cy, rx, ry, seme = 0, t = 0, amp = .1, n = 9) {
  const p = []; for (let i = 0; i < n; i++) { const a = i / n * 6.2832, k = 1 + amp * (Math.sin(a * 2 + seme * 2.3 + t) + .7 * Math.sin(a * 3 - seme * 1.7 - t * 1.3) + .4 * Math.sin(a * 5 + seme + t * .8)); p.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); }
  let d = `M${p[0].map(v => v.toFixed(1))}`; for (let i = 0; i < n; i++) { const [a, b, c, e] = [-1, 0, 1, 2].map(j => p[(i + j + n) % n]); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + 'Z';
}
/* un sasso: come la macchia ma riempie quasi tutto il riquadro w x h, taglia solo gli angoli. serve per foto, video e barre.
   giro = quanto e' tondo l'angolo (0..1 del lato corto), amp = quanto si muove il bordo in pixel */
function sasso(x, y, w, h, seme = 0, t = 0, giro = .42, amp = 5) {
  const r = Math.min(w, h) * giro, p = [], n = 5, on = (i, j) => amp * Math.sin(seme * 3.1 + i * 1.9 + j * 2.7 + t * (1 + j * .13));
  const lato = (ax, ay, bx, by, nx, ny, i) => { const L = Math.hypot(bx - ax, by - ay), q = Math.max(1, Math.round(L / 160)); for (let j = 0; j <= q; j++) { const u = j / q, o = on(i, j) - amp; p.push([ax + (bx - ax) * u + nx * o, ay + (by - ay) * u + ny * o]); } };
  lato(x + r, y, x + w - r, y, 0, -1, 0); p.push([x + w - r * .3, y + r * .3]); lato(x + w, y + r, x + w, y + h - r, 1, 0, 1); p.push([x + w - r * .3, y + h - r * .3]); lato(x + w - r, y + h, x + r, y + h, 0, 1, 2); p.push([x + r * .3, y + h - r * .3]); lato(x, y + h - r, x, y + r, -1, 0, 3); p.push([x + r * .3, y + r * .3]);
  const m = p.length; let d = `M${p[0].map(v => v.toFixed(1))}`; for (let i = 0; i < m; i++) { const [a, b, c, e] = [-1, 0, 1, 2].map(j => p[(i + j + m) % m]); d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`; } return d + 'Z';
}

/* [data-macchia="#141414"]: dietro la scritta c'e' una macchia che trema. .bl la prende da sola (nera; .bl.r nel colore della sezione se data-tinta).
   [data-sasso]: foto, video o barra ritagliati a sasso. tutto a otto disegni al secondo, solo se si vede */
const vivi = [], vede = new IntersectionObserver(q => q.forEach(o => { const v = o.target.leo; v.su = o.isIntersecting; if (v.su) v.fa(); }), { rootMargin: '80px' });
let k = 0; const T = () => k * .2;
function monta(e = document) {
  e.querySelectorAll('[data-macchia],.bl').forEach(b => { if (b.leo) return; const s = document.createElementNS(NS, 'svg'), p = document.createElementNS(NS, 'path'), i = vivi.length + 1; s.setAttribute('class', 'mac'); s.setAttribute('aria-hidden', 'true'); s.append(p); b.append(s); if (b.dataset.macchia) p.setAttribute('fill', b.dataset.macchia); b.classList.add('conmac');
    b.leo = { fa() { const w = b.offsetWidth, h = b.offsetHeight; if (w) p.setAttribute('d', macchia(w / 2, h * .5, w * .53 + h * .5, h * .82, i, T(), .045)); } }; vivi.push(b); vede.observe(b); });
  e.querySelectorAll('[data-sasso]').forEach(b => { if (b.leo) return; const i = vivi.length + 1; b.leo = { fa() { const w = b.offsetWidth, h = b.offsetHeight; if (w) b.style.clipPath = `path("${sasso(0, 0, w, h, i, T(), +b.dataset.sasso || .42, Math.min(7, Math.min(w, h) * .03))}")`; } }; vivi.push(b); vede.observe(b); });
}
const batte = () => vivi.forEach(b => b.leo.su && b.isConnected && b.leo.fa());
if (!calmo) setInterval(() => { if (!document.hidden) { k++; batte(); } }, 125); addEventListener('resize', batte);

/* la riga in alto a destra: la prende dalla sezione che sta sotto la testata (data-riga="...") */
const testa = document.querySelector('.testa'), riga = document.createElement('span'); riga.className = 'riga'; if (testa) testa.append(riga);
function scrivi() { let t = ''; document.querySelectorAll('[data-riga]').forEach(e => { const r = e.getBoundingClientRect(); if (r.top <= 40 && r.bottom > 40) t = e.dataset.riga; }); if (riga.textContent !== t) riga.textContent = t; }
/* la serigrafia sta stampata sulla pagina: scorre insieme a lei */
const stampa = document.createElement('div'); stampa.className = 'stampa-seri'; stampa.setAttribute('aria-hidden', 'true'); document.body.append(stampa);
function scorre() { stampa.style.transform = `translateY(${-(scrollY % 1024)}px)`; scrivi(); } addEventListener('scroll', scorre, { passive: true }); addEventListener('resize', scrivi);

/* l'ingresso: l'occhio della sezione si apre, guarda, e si entra dalla pupilla in tre scatti. un tocco o la rotella lo saltano */
function entra(pupilla, colore) {
  if (calmo || document.documentElement.dataset.noentra) return; const c = document.createElement('canvas'), x = c.getContext('2d'); c.className = 'ingresso'; c.style.background = 'none'; document.body.append(c);
  const W = innerWidth, H = innerHeight, d = Math.min(1.5, devicePixelRatio || 1), a0 = Math.min(W * .3, H * .5); c.width = W * d; c.height = H * d; let t0 = 0, ultimo = -1, finito = false;
  const via = () => { finito = true; c.remove(); ['pointerdown', 'wheel', 'keydown'].forEach(e => removeEventListener(e, via)); }; ['pointerdown', 'wheel', 'keydown'].forEach(e => addEventListener(e, via, { passive: true }));
  (function giro(ms) { if (finito) return; requestAnimationFrame(giro); if (!t0) t0 = ms || 0; const t = ((ms || 0) - t0) / 1000, q = Math.floor(t * 24); if (q === ultimo) return; ultimo = q; if (t > 1.62) return via();
    const ap = t < .15 ? 0 : t < .25 ? .45 : 1, g = t < .5 ? [0, 0] : t < .75 ? [.8, 0] : t < 1 ? [-.8, 0] : [0, 0];
    /* tre scatti di cinque fotogrammi: ogni volta piu' dentro */
    const sc = [1, 2.1, 5.5, 26], v = Math.max(0, (t - 1.12) / .16), i = Math.min(2, Math.floor(v)), u = 1 - (1 - Math.min(1, v - i)) ** 3, z = t < 1.12 ? 1 : sc[i] * (sc[i + 1] / sc[i]) ** u;
    x.setTransform(d, 0, 0, d, 0, 0); x.globalCompositeOperation = 'source-over'; x.fillStyle = colore; x.fillRect(0, 0, W, H); SEGNI.occhio(x, W / 2, H * .53, a0 * z, { pupilla, apre: ap, guarda: g, buco: t >= 1.12, bianco: '#F5F3EE' }); })(0);
}
monta(); scrivi();
return { macchia, sasso, monta, entra, scrivi, tempo: T };
})();
