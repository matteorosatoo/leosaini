/* i segni di Leo a pennarello: occhio (studio), mondo (dub), rotella (web), cinepresa (prod), e l'occhio che cambia pupilla.
   Disegni provvisori: quando arrivano quelli a mano si cambiano solo qui.
   Tutti si disegnano su un contesto 2d: SEGNI.occhio(x, cx, cy, a, opzioni). Tremano con quattro disegni mescolati, otto al secondo.
   Nella pagina basta <canvas data-segno="mondo"></canvas>: si disegna da solo, largo e alto quanto il css. */
const SEGNI = (() => {
const NERO = '#141414', CARTA = '#F5F3EE', PI = Math.PI, calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, GIRO = [0, 2, 1, 3, 0, 3, 1, 2];
/* il disegno di adesso: k conta gli ottavi di secondo, f dice quale dei quattro disegni */
const k = () => calmo ? 3 : Math.floor(performance.now() / 125), f = () => GIRO[k() % 8];
const h = (s, i) => { let v = Math.imul((s | 0) ^ Math.imul(i | 0, 374761393), 668265263); v ^= v >>> 13; v = Math.imul(v, 1274126177); v ^= v >>> 16; return (v >>> 0) / 2147483648 - 1; };
const rum = (s, v) => { const i = Math.floor(v), t = v - i, u = t * t * (3 - 2 * t); return h(s, i) * (1 - u) + h(s, i + 1) * u; };

/* una linea passata a mano: punti fitti, un'onda lenta che da' il carattere e una piccola che cambia a ogni disegno */
function mano(x, p, s, seme, o = {}) {
  const amp = (o.amp == null ? 1 : o.amp) * s, fo = o.f == null ? f() : o.f, q = []; let l = 0;
  for (let i = 0; i < p.length; i++) { if (i) l += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); const u = l / (s * 60), b = l / (s * 16); q.push([p[i][0] + amp * (1.5 * rum(seme, u) + .7 * rum(seme + 101 + fo * 17, b)), p[i][1] + amp * (1.5 * rum(seme + 7, u) + .7 * rum(seme + 211 + fo * 17, b))]); }
  if (o.chiusa) { const n = q.length, m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; q[0] = q[n - 1] = m(q[0], q[n - 1]); }
  x.moveTo(...q[0]); for (let i = 1; i < q.length - 1; i++) x.quadraticCurveTo(q[i][0], q[i][1], (q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2); x.lineTo(...q[q.length - 1]); if (o.chiusa) x.closePath();
}
const retta = (a, b, n = 10) => Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
const giro = (cx, cy, r, n = 26, ry = r) => Array.from({ length: n + 1 }, (_, i) => [cx + r * Math.cos(i / n * 2 * PI), cy + ry * Math.sin(i / n * 2 * PI)]);
const riga = (x, p, s, seme, w, col, o) => { x.beginPath(); mano(x, p, s, seme, o); x.lineWidth = w; x.lineCap = x.lineJoin = 'round'; x.strokeStyle = col; x.stroke(); };
const pieno = (x, p, s, seme, col, o) => { x.beginPath(); mano(x, p, s, seme, { ...o, chiusa: true }); x.fillStyle = col; x.fill(); };

/* la rotella: dodici raggi, uno piu' grosso che gira di uno scatto alla volta. r = raggio */
function rotella(x, cx, cy, r, o = {}) {
  const col = o.colore || NERO, t = o.gira == null ? k() : Math.floor(o.gira), n = 12, da = o.dentro == null ? .38 : o.dentro;
  for (let i = 0; i < n; i++) { const a = (i + t) / n * 2 * PI - PI / 2, g = i / (n - 1), w = r * (.07 + .1 * g) * (o.peso || 1), fine = r * (.72 + .26 * g) - w / 2; riga(x, retta([cx + r * da * Math.cos(a), cy + r * da * Math.sin(a)], [cx + fine * Math.cos(a), cy + fine * Math.sin(a)], 4), r / 100, 30 + i, w, col); }
}
/* il mondo che gira. r = raggio; fili = colore dei fili che collegano le citta' (null = senza); filo = quanto sono spessi (1 = normale) */
const CITTA = [[45.5, 9.2], [40.7, -74], [30.3, -97.7], [-23.5, -46.6], [51.5, 0], [6.5, 3.4], [33.6, -7.6], [28.6, 77.2], [35.7, 139.7], [-33.9, 151.2], [55.7, 37.6], [-1.3, 36.8]];
function mondo(x, cx, cy, r, o = {}) {
  const col = o.colore || NERO, w = (o.peso || 1) * r * .055, g = (o.gira == null ? k() * 3 : o.gira), passo = o.passo || 30, s = r / 100, incl = .32;
  const pr = (la, lo) => { la *= PI / 180; lo = (lo - g) * PI / 180; const X = Math.cos(la) * Math.sin(lo), Y = Math.sin(la), Z = Math.cos(la) * Math.cos(lo); return [cx + r * X, cy - r * (Y * Math.cos(incl) - Z * Math.sin(incl)), Y * Math.sin(incl) + Z * Math.cos(incl)]; };
  if (o.fondo) { x.beginPath(); x.arc(cx, cy, r, 0, 2 * PI); x.fillStyle = o.fondo; x.fill(); }
  const linea = (punti, seme) => { let run = []; const via = () => { if (run.length > 3) riga(x, run, s, seme, w * .72, col); run = []; }; punti.forEach(p => { if (p[2] > .01) run.push(p); else via(); }); via(); };
  for (let i = -60; i <= 60; i += passo) linea(Array.from({ length: 61 }, (_, j) => pr(i, g - 180 + j * 6)), 20 + i);
  for (let i = -180; i < 180; i += passo) linea(Array.from({ length: 29 }, (_, j) => pr(-84 + j * 6, i)), 200 + i);
  riga(x, giro(cx, cy, r, 34), s, 3, w, col, { chiusa: true });
  if (o.fili) CITTA.forEach((c, i) => { if (!i) return; const A = pr(...CITTA[(i * 5) % CITTA.length]), B = pr(...c); if (A[2] < .1 || B[2] < .1 || A[0] === B[0]) return; const mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, d = Math.hypot(A[0] - B[0], A[1] - B[1]), vx = mx - cx, vy = my - cy, v = Math.hypot(vx, vy) || 1, C = [mx + vx / v * d * .3, my + vy / v * d * .3 - d * .1];
    riga(x, Array.from({ length: 13 }, (_, j) => { const t = j / 12, a = (1 - t) ** 2, b = 2 * t * (1 - t), e = t * t; return [a * A[0] + b * C[0] + e * B[0], a * A[1] + b * C[1] + e * B[1]]; }), s, 400 + i, w * 1.05 * (o.filo || 1), o.fili); [A, B].forEach((q, j) => pieno(x, giro(q[0], q[1], r * .055, 10), s * .4, 450 + i * 2 + j, o.fili)); });
}
/* la bobina: r = raggio */
function bobina(x, cx, cy, r, o = {}) {
  const col = o.colore || NERO, g = o.gira == null ? k() * .16 : o.gira, s = r / 100, n = o.buchi || 3, w = (o.peso || 1) * r * .1;
  riga(x, giro(cx, cy, r, 26), s, o.seme || 5, w, col, { chiusa: true });
  for (let i = 0; i < n; i++) { const a = g + i / n * 2 * PI, p = giro(cx + r * .54 * Math.cos(a), cy + r * .54 * Math.sin(a), r * (n > 3 ? .19 : .25), 12); if (o.pieni) pieno(x, p, s * .6, 20 + i, col); else riga(x, p, s * .6, 20 + i, w * .9, col, { chiusa: true }); }
  if (o.pieni) pieno(x, giro(cx, cy, r * .09, 9), s * .4, 40, col); else riga(x, giro(cx, cy, r * .11, 9), s * .5, 40, w * .8, col, { chiusa: true });
}
/* la cinepresa sul treppiede. s = meta' larghezza del corpo; l'obiettivo guarda a destra (verso: -1 a sinistra); cy = centro del corpo */
function cinepresa(x, cx, cy, s, o = {}) {
  const col = o.colore || NERO, v = o.verso || 1, w = (o.peso || 1) * s * .085, u = s / 100, P = (a, b) => [cx + v * a * s, cy + b * s], lin = (pt, seme) => { x.beginPath(); for (let i = 0; i < pt.length - 1; i++) mano(x, retta(P(...pt[i]), P(...pt[i + 1])), u, seme + i); x.lineWidth = w; x.lineCap = x.lineJoin = 'round'; x.strokeStyle = col; x.stroke(); };
  if (o.gambe !== false) [[-.27, -.98], [0, 0], [.27, .98]].forEach((q, i) => lin([[q[0], .66], [q[1], o.lunghe || 3]], 60 + i * 5));
  if (o.fondo) { x.beginPath(); [[-1, -.64], [1, -.64], [1, .64], [-1, .64]].forEach((q, i) => x[i ? 'lineTo' : 'moveTo'](...P(...q))); x.fillStyle = o.fondo; x.fill(); }
  lin([[-1, -.64], [1, -.63], [.99, .64], [-1.01, .65], [-1, -.64]], 10); lin([[1, -.28], [1.3, -.3], [1.72, -.6], [1.7, .5], [1.32, .22], [1, .22]], 25); lin([[-1, -.42], [-1.3, -.42], [-1.3, -.12], [-1, -.1]], 40);
  const g = o.gira == null ? k() * .16 : o.gira; [[-.5, 1], [.62, -1]].forEach((q, i) => bobina(x, ...P(q[0], -1.24), s * .54, { colore: col, gira: g * q[1] + i, peso: (o.peso || 1) * 1.35, seme: 5 + i }));
}
/* l'occhio con le ciglia. a = meta' larghezza.
   pupilla: 'tondo' studio, 'mondo' dub, 'rotella' web, 'bobina' prod. apre: 1 aperto, 0 chiuso. guarda: [x, y] da -1 a 1.
   r = quanto e' grande la pupilla (1 = normale). colore = inchiostro, bianco = dentro */
function occhio(x, cx, cy, a, o = {}) {
  const col = o.colore || NERO, bia = o.bianco === undefined ? CARTA : o.bianco, ap = o.apre == null ? 1 : o.apre, w = (o.peso || 1) * a * .1, s = a / 100, su = .62 * a, giu = .58 * a, gu = o.guarda || [0, 0], yy = -su * ap + giu * (1 - ap);
  const arco = (alto, n = 30) => Array.from({ length: n + 1 }, (_, i) => { const t = -1 + 2 * i / n; return [cx + t * a, cy + alto * Math.pow(Math.max(0, 1 - t * t), .78)]; }), sopra = arco(yy), sotto = arco(giu);
  if (ap > .08) {
    x.save(); x.beginPath(); sopra.forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](...p)); [...sotto].reverse().forEach(p => x.lineTo(...p)); x.closePath(); if (bia) { x.fillStyle = bia; x.fill(); } x.clip();
    const r = .45 * a * (o.r || 1), px = cx + gu[0] * a * .34, py = cy + gu[1] * a * .16, tipo = o.pupilla || 'tondo';
    if (o.buco) { x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(px, py, r, 0, 2 * PI); x.fill(); x.globalCompositeOperation = 'source-over'; }
    else {
      pieno(x, giro(px, py, r, 26), s, 70, col); const den = bia || CARTA;
      if (tipo === 'tondo') pieno(x, giro(px + r * .34, py - r * .36, r * .22, 12), s * .5, 80, den);
      if (tipo === 'mondo') mondo(x, px, py, r * .76, { colore: den, passo: 45, peso: 1.7, gira: o.gira });
      if (tipo === 'rotella') rotella(x, px, py, r * .84, { colore: den, dentro: .36, peso: 1.15, gira: o.gira });
      if (tipo === 'bobina') bobina(x, px, py, r * .78, { colore: den, buchi: 5, pieni: true, gira: o.gira, peso: .8 });
    }
    x.restore();
  }
  riga(x, sotto, s, 1, w, col); if (ap > .08) riga(x, sopra, s, 2, w, col);
  if (o.ciglia !== false) [-.74, -.38, 0, .39, .74].forEach((t, i) => { const e = Math.pow(1 - t * t, .78), chiuso = ap < .3, Y = cy + (chiuso ? giu : yy) * e, dx = t * .75, dy = chiuso ? .72 : -1, l = Math.hypot(dx, dy), q = [cx + t * a * 1.03, Y]; riga(x, retta([q[0] + dx / l * a * .1, q[1] + dy / l * a * .1], [q[0] + dx / l * a * .32, q[1] + dy / l * a * .32], 5), s, 50 + i, w * .95, col); });
}
/* lo sbattere: a meta', chiuso, a meta', ogni sette secondi circa. d sfasa un occhio dall'altro */
const sbatte = (d = 0) => { const t = (k() + d) % 58; return t === 52 || t === 53 ? 0 : t === 51 || t === 54 ? .45 : 1; };

/* i canvas nella pagina. attributi: data-segno, data-colore, data-bianco, data-fili, data-filo, data-pupilla, data-peso; l'occhio segue il mouse */
const topo = { x: 0, y: 0 }, vivi = []; addEventListener('pointermove', e => { topo.x = e.clientX; topo.y = e.clientY; topo.c = 1; });
const verso = (px, py) => { if (!topo.c) return [[0, 0], [-.6, 0], [.6, .1], [0, 0]][Math.floor(k() / 16) % 4]; const dx = topo.x - px, dy = topo.y - py, d = Math.hypot(dx, dy) || 1, q = Math.min(1, d / 260); return [dx / d * q, dy / d * q]; };
function disegna(c) {
  const d = Math.min(2, devicePixelRatio || 1), W = c.clientWidth, H = c.clientHeight, x = c.getContext('2d'), z = c.dataset; if (!W || !H) return; if (c.width !== Math.round(W * d) || c.height !== Math.round(H * d)) { c.width = Math.round(W * d); c.height = Math.round(H * d); }
  x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H); const col = z.colore || getComputedStyle(c).color, o = { colore: col, peso: +z.peso || 1 };
  if (z.segno === 'occhio') { const a = Math.min(W * .47, H * .56), q = c.getBoundingClientRect(); occhio(x, W / 2, H * .57, a, { ...o, bianco: z.bianco === 'no' ? null : z.bianco || CARTA, pupilla: z.pupilla, apre: sbatte(vivi.indexOf(c) * 9), guarda: verso(q.left + W / 2, q.top + H / 2) }); }
  if (z.segno === 'mondo') mondo(x, W / 2, H / 2, Math.min(W, H) * .46, { ...o, fili: z.fili || null, filo: +z.filo || 1, fondo: z.fondo });
  if (z.segno === 'rotella') rotella(x, W / 2, H / 2, Math.min(W, H) * .48, o);
  if (z.segno === 'bobina') bobina(x, W / 2, H / 2, Math.min(W, H) * .45, { ...o, buchi: 5, pieni: true });
  if (z.segno === 'cinepresa') { const s = Math.min(W / 3.2, H / 5); cinepresa(x, W / 2 - s * .2, s * 1.95, s, { ...o, lunghe: (H - s * 2.1) / s, verso: +z.verso || 1 }); }
}
const vede = new IntersectionObserver(q => q.forEach(e => { e.target.vede = e.isIntersecting; if (e.isIntersecting) disegna(e.target); }), { rootMargin: '60px' });
function monta(e = document) { e.querySelectorAll('canvas[data-segno]').forEach(c => { if (!vivi.includes(c)) { vivi.push(c); vede.observe(c); } }); }
monta(); if (!calmo) setInterval(() => { if (!document.hidden) vivi.forEach(c => c.vede && disegna(c)); }, 125);
return { k, f, rum, mano, riga, pieno, retta, giro, rotella, mondo, bobina, cinepresa, occhio, sbatte, verso, topo, monta, disegna, NERO, CARTA };
})();
