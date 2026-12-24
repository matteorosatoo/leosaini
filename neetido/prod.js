{
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const tra = (v, a, b) => Math.max(0, Math.min(1, (v - a) / (b - a))), cima = e => e.getBoundingClientRect().top + scrollY;
const nome = $('.testa .nome'), ini = $('i', nome), rigat = $('.testa .riga');
let W, H;
const suona = v => { if (!calmo) v.play().catch(() => {}); };
LEO.entra('bobina', '#4078FF');
function misure() {
  W = document.documentElement.clientWidth; H = innerHeight;
  $$('.fit').forEach(e => { const g = parseFloat(getComputedStyle(e.closest('section')).paddingLeft), c = $('.fondale', e.closest('section')), di = c && getComputedStyle(c).position === 'absolute'; /* di fianco alla cinepresa la scritta ne tocca solo il bordo */
    const largo = di ? Math.min(W - 2 * g, c.offsetLeft + c.offsetWidth * .08 - g) : W - 2 * g; e.style.cssText = 'font-size:100px;width:max-content'; e.style.cssText = `font-size:${Math.min(100 * largo / e.offsetWidth, H * .62 / 1.6)}px;width:max-content;margin-left:-.04em`; });
  /* telefono: ogni frase prende tutta la larghezza */
  if (TEL) $$('.d p').forEach(e => { e.style.fontSize = '100px'; e.style.width = 'max-content'; const w = e.offsetWidth; e.style.fontSize = Math.min(98 * (W - 40) / w, H * .24) + 'px'; });
}

if (TEL) { $('#guarda video').poster = 'video/tel/create.jpg'; $('#ia video').poster = 'video/tel/ia.jpg'; $('#ia .fermo').style.background = '#141414 url(video/tel/ia.jpg) center/cover'; }

/* ---- 1. create. le lettere sono finestre: ogni taglio e' un'altra scena, da sola o muovendo il mouse. chi e' nascosto aspetta gia' al punto giusto ---- */
const gu = $('#guarda'), vg = $$('video', gu), TAGLI = [[1, 1], [0, 4.7], [1, 5.2], [0, 6], [1, 8.4], [0, .6], [1, 10], [0, 8.4]]; let tg = 0, giro, guSu = true;
function taglia() {
  const k = TAGLI[tg][0]; tg = (tg + 1) % TAGLI.length; suona(vg[k]);
  vg.forEach((v, j) => { v.style.visibility = j === k ? 'visible' : 'hidden'; if (j !== k) { v.pause(); v.currentTime = TAGLI[tg][1]; } });
  clearInterval(giro); if (!calmo) giro = setInterval(() => { if (!document.hidden && guSu) taglia(); }, 1500);
}
if (!TEL) vg[TAGLI[0][0]].currentTime = TAGLI[0][1];
let dove = null, somma = 0;
/* telefono: un video solo gia' montato (video/tel/create.mp4), senza salti */
if (TEL) { vg[0].loop = true; new IntersectionObserver(([o]) => o.isIntersecting ? suona(vg[0]) : vg[0].pause()).observe(gu); }
else {
gu.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; if (dove) somma += Math.hypot(e.clientX - dove[0], e.clientY - dove[1]); dove = [e.clientX, e.clientY]; if (somma > 130) { somma = 0; taglia(); } });
new IntersectionObserver(([o]) => { guSu = o.isIntersecting; if (guSu) taglia(); else vg.forEach(v => v.pause()); }).observe(gu);
}
/* telefono: cr / ea / te. ogni lettera e' messa per il suo inchiostro, cosi' ogni riga e' larga uguale e la parola riempie lo schermo */
function lettereTel() {
  const s = $('#lettere'), x = document.createElement('canvas').getContext('2d'), alto = 64, largo = W - 40, aria = 11; x.font = '900 1000px Inchiostro,Arial,sans-serif';
  const righe = ['cr', 'ea', 'te.'].map(t => { let p = 0, su = 0, giu = 0; const m = [...t].map(c => { const q = x.measureText(c), a = p; p += q.width / 1000 - .055; su = Math.max(su, q.actualBoundingBoxAscent / 1000); giu = Math.max(giu, q.actualBoundingBoxDescent / 1000); return [a, a + q.actualBoundingBoxRight / 1000, q.actualBoundingBoxLeft / 1000]; }), da = -m[0][2]; return { t, x: m.map(q => q[0] - da), f: largo / (m[m.length - 1][1] - da), su, giu }; });
  const pieno = righe.reduce((n, r) => n + r.f * (r.su + r.giu), 0), spazio = H - alto - 62 - 2 * aria, k = Math.min(1, spazio / pieno); let y = alto + (spazio - k * pieno) / 2, h = '';
  righe.forEach(r => { const f = r.f * k; y += r.su * f; h += `<text style="font-size:${f}px;letter-spacing:0" y="${y}" x="${r.x.map(v => (W - largo * k) / 2 + v * f).join(' ')}">${r.t}</text>`; y += r.giu * f + aria; });
  s.setAttribute('viewBox', `0 0 ${W} ${H}`); s.innerHTML = `<mask id="m"><rect width="${W}" height="${H}" fill="#fff"/>${h}</mask><rect width="${W}" height="${H}" fill="#4078FF" mask="url(#m)"/>`;
}
function lettere() {
  if (TEL && H > W) return lettereTel();
  const s = $('#lettere'), g = nome.offsetLeft; s.setAttribute('viewBox', `0 0 ${W} ${H}`);
  s.innerHTML = `<mask id="m"><rect width="${W}" height="${H}" fill="#fff"/><text font-size="100">create.</text></mask><rect width="${W}" height="${H}" fill="#4078FF" mask="url(#m)"/>`;
  const t = $('text', s), f = Math.min(100 * (W - 2 * g) / t.getComputedTextLength(), H * .78); t.style.fontSize = f + 'px'; t.setAttribute('x', g - f * .04); t.setAttribute('y', H * .5 + f * .28);
}

/* ---- 2. blender: una scena sola, tre stati nello stesso video (rete, luce, finita), sempre a tempo. ogni stato arriva come una macchia che si allarga ---- */
const bl = $('#blender');
const blender = (() => {
  const c = $('canvas', bl), x = c.getContext('2d'), v = $('video', bl), d = $$('.d', bl); let ultimo = 0, gira = 0;
  const passi = t => Math.round(t * 14) / 14, DA = [0, [.1, .06], [.42, .4]];
  function disegna() {
    if (TEL) return disegnaTel();
    const a = (scrollY - cima(bl)) / H, vw = v.videoWidth, vh = v.videoHeight / 3; if (!vw) return;
    if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
    const s = Math.max(W / vw, H / vh), ox = (W - vw * s) / 2, oy = (H - vh * s) / 2, t = LEO.tempo(), Q = [1, passi(tra(a, .22, .46)), passi(tra(a, .64, .88))], base = Q[2] === 1 ? 2 : Q[1] === 1 ? 1 : 0;
    Q.forEach((q, k) => { if (!q || k < base) return; x.save(); if (q < 1) { const [px, py] = [DA[k][0] * W, DA[k][1] * H], r = 1.25 * q * Math.hypot(Math.max(px, W - px), Math.max(py, H - py)); x.clip(new Path2D(LEO.macchia(px, py, r, r, k + 2, t, .12, 11))); } x.drawImage(v, 0, vh * k + 1, vw, vh - 2, ox, oy, vw * s, vh * s); x.restore(); });
  }
  /* telefono: video/tel/blender.mp4 e' girato in verticale, i tre stati stanno uno accanto all'altro. finche' il video non va si disegna la sua foto */
  const foto = new Image(); if (TEL) { foto.onload = disegna; foto.src = 'video/tel/blender.jpg'; }
  function disegnaTel() {
    const f = v.readyState > 1 ? v : foto, vw = (f.videoWidth || f.naturalWidth) / 3, vh = f.videoHeight || f.naturalHeight; if (!vw) return;
    const D = Math.min(1.5, devicePixelRatio || 1), L = Math.round(W * D), A = Math.round(c.clientHeight * D); if (c.width !== L || c.height !== A) { c.width = L; c.height = A; }
    const a = (scrollY - cima(bl)) / H, s = Math.max(L / vw, A / vh), ox = (L - vw * s) / 2, oy = (A - vh * s) * .36, t = LEO.tempo(), Q = [1, passi(tra(a, .22, .46)), passi(tra(a, .64, .88))], base = Q[2] === 1 ? 2 : Q[1] === 1 ? 1 : 0;
    Q.forEach((q, k) => { if (!q || k < base) return; x.save(); if (q < 1) { const [px, py] = [DA[k][0] * L, DA[k][1] * A], r = 1.25 * q * Math.hypot(Math.max(px, L - px), Math.max(py, A - py)); x.clip(new Path2D(LEO.macchia(px, py, r, r, k + 2, t, .12, 11))); } x.drawImage(f, vw * k + 1, 0, vw - 2, vh, ox, oy, vw * s, vh * s); x.restore(); });
  }
  const passo = t => { if (t - ultimo > 80) { ultimo = t; disegna(); } gira = requestAnimationFrame(passo); };
  new IntersectionObserver(q => q.forEach(o => { cancelAnimationFrame(gira); if (o.isIntersecting) { suona(v); gira = requestAnimationFrame(passo); } else v.pause(); })).observe(bl);
  v.addEventListener('loadeddata', disegna);
  return () => { const a = (scrollY - cima(bl)) / H, q = a < .36 ? 0 : a < .78 ? 1 : 2; d.forEach((e, i) => e.classList.toggle('c', i === q)); bl.toggleAttribute('data-piena', a > .74); };
})();

/* ---- 3. ia: i video vanno da soli, uno dopo l'altro (video/ia.mp4) ---- */
const ia = $('#ia'), iav = $('video', ia), iad = $$('.d', ia);
if (TEL) { iav.preload = 'none'; iav.load(); new IntersectionObserver(([o]) => { if (o.isIntersecting && iav.preload === 'none') iav.preload = 'auto'; }, { rootMargin: '0px 0px -40% 0px' }).observe(bl); } // si scarica solo quando si arriva alla scena prima
new IntersectionObserver(q => q.forEach(o => o.isIntersecting ? suona(iav) : iav.pause())).observe(ia);
function intel() { const a = (scrollY - cima(ia)) / H, q = a < .36 ? 0 : a < .78 ? 1 : 2; iad.forEach((e, i) => e.classList.toggle('c', i === q)); }

/* ---- 4. gli esempi: vanno da soli quando si vedono. un clic accende il suono di uno e spegne gli altri; fuori dallo schermo tace ---- */
const film = $$('.film').map(e => ({ e, v: $('video', e), a: e.parentNode.hasAttribute('data-audio') })), nomi = $$('.fila figcaption');
const voce = chi => film.forEach(f => { if (!f.a) return; f.v.muted = f !== chi; f.b.setAttribute('aria-pressed', f === chi); });
film.forEach(f => {
  if (f.a) { f.e.append($('#cassa').content.cloneNode(true)); f.b = $('.suono', f.e); f.e.addEventListener('click', () => { voce(f.v.muted ? f : null); f.v.play().catch(() => {}); }); }
  if (!TEL) new IntersectionObserver(([o]) => { f.su = o.isIntersecting; if (f.su) return suona(f.v); f.v.pause(); if (f.a && !f.v.muted) voce(null); }).observe(f.e);
});

/* telefono: vanno al massimo tre video insieme, i piu' visibili (chi suona passa davanti); gli altri fermi. chi e' lontano torna alla sua foto e libera la memoria */
if (TEL) {
  const attacca = f => { if (!f.v.firstElementChild) f.v.append(...f.fonti); };
  const suonaF = f => f.a && !f.v.muted, scegli = () => { const su = film.filter(f => f.q > .3).sort((a, b) => suonaF(b) - suonaF(a) || b.q - a.q).slice(0, 3); film.forEach(f => { if (su.includes(f)) { attacca(f); if (f.v.paused) suona(f.v); } else if (!f.v.paused) f.v.pause(); }); };
  let att = 0; const vede = new IntersectionObserver(q => { q.forEach(o => { const f = o.target.film; f.su = o.isIntersecting; f.q = f.su ? o.intersectionRatio : 0; if (suonaF(f) && f.q < .25) voce(null); }); clearTimeout(att); att = setTimeout(scegli, 90); }, { threshold: [0, .15, .3, .5, .7, .9, 1] });
  const lontano = new IntersectionObserver(q => q.forEach(o => { const f = o.target.film, v = f.v; if (!o.isIntersecting && v.readyState) { v.pause(); f.fonti.forEach(e => e.remove()); v.load(); } else if (o.isIntersecting) attacca(f); }), { rootMargin: '200% 0px' });
  film.forEach(f => { f.q = 0; f.fonti = [...f.v.children]; f.e.film = f; f.e.style.background = `url(${f.v.poster}) center/cover`; vede.observe(f.e); lontano.observe(f.e); });
}

/* ---- la testata: nera sul chiaro, carta sullo scuro. sopra un video guarda il fotogramma; prod e' blu finche' si legge ---- */
const px = Object.assign(document.createElement('canvas'), { width: 8, height: 2 }).getContext('2d', { willReadFrequently: true }), NERO = 'rgb(20, 20, 20)', CARTA = 'rgb(245, 243, 238)';
const dentro = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
/* il colore medio del video sotto la scritta; niente se sotto non c'e' un video */
function sotto(q) {
  const v = [iav, ...film.filter(f => f.su).map(f => f.v)].find(v => { const r = v.getBoundingClientRect(); return r.top < 38 && r.bottom > 30 && r.left < q.right && r.right > q.left; }); if (!v) return null; if (v.readyState < 2) return [20, 20, 20];
  const r = v.getBoundingClientRect(), k = Math.max(r.width / v.videoWidth, r.height / v.videoHeight), ox = (v.videoWidth - r.width / k) / 2, oy = (v.videoHeight - r.height / k) / 2;
  px.clearRect(0, 0, 8, 2); px.drawImage(v, ox + (q.left - r.left) / k, oy + (Math.max(12, r.top) - r.top) / k, q.width / k, 32 / k, 0, 0, 8, 2);
  const d = px.getImageData(0, 0, 8, 2).data, s = [0, 0, 0]; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) { n++; for (let j = 0; j < 3; j++) s[j] += d[i + j]; } return s.map(c => c / (n || 1));
}
const luce = c => .3 * c[0] + .59 * c[1] + .11 * c[2];
/* chi e' gia' nero resta nero un po' piu' a lungo: cosi' non lampeggia */
const inchiostro = (c, e) => !c ? '' : luce(c) > (e.style.color === NERO ? 105 : 140) ? NERO : CARTA;
function testata() {
  if (TEL) return testataTel();
  document.body.classList.toggle('rossa', $$('[data-piena]').some(e => (r => r.top <= 34 && r.bottom > 34)(e.getBoundingClientRect()))); LEO.scrivi();
  const qn = nome.getBoundingClientRect(), qr = rigat.getBoundingClientRect(), a = sotto(qn), l = a && luce(a); nome.style.color = inchiostro(a, nome); rigat.style.color = inchiostro(sotto(qr), rigat);
  /* sulle mezze tinte e sul blu prod sparirebbe: prende il colore del nome */
  ini.style.color = a && ((l > 70 && l < 165) || (a[2] - a[0] > 45 && a[2] > 90)) ? nome.style.color : '';
  /* i nomi dei video non passano sotto le scritte fisse */
  const fisse = [qn, qr, $('.contatti').getBoundingClientRect()]; document.body.classList.toggle('sufilm', film.some(f => f.su && dentro(fisse[2], f.e.getBoundingClientRect()))); nomi.forEach(n => { const r = n.getBoundingClientRect(); n.style.visibility = r.bottom > 0 && r.top < H && fisse.some(q => dentro(q, r)) ? 'hidden' : ''; });
}
/* telefono: si guarda il video solo se la testata si vede e non ha il suo fondo; i nomi dei video non si nascondono mai */
const testa = nome.parentNode;
function testataTel() {
  document.body.classList.toggle('rossa', $$('[data-piena]').some(e => (r => r.top <= 34 && r.bottom > 34)(e.getBoundingClientRect()))); LEO.scrivi();
  const qc = $('.contatti').getBoundingClientRect(); document.body.classList.toggle('sufilm', film.some(f => f.su && dentro(qc, f.e.getBoundingClientRect())));
  /* quando una parte fissa si sgancia e sale, la testata le lascia il posto; sopra i filmati contattaci non ha bisogno del suo alone */
  const rb = bl.getBoundingClientRect(), ri = ia.getBoundingClientRect(), qy = qc.top + 24, b = document.body.classList;
  b.toggle('cede', [rb, ri].some(r => r.bottom < H - 24 && r.bottom > 20)); b.toggle('nudo', (rb.top < qy && rb.bottom > qy) || (ri.top < qy && ri.bottom > qy));
  if (testa.classList.contains('via')) return; const libera = !testa.classList.contains('piena'), a = libera && sotto(nome.getBoundingClientRect()), l = a && luce(a);
  nome.style.color = inchiostro(a, nome); rigat.style.color = inchiostro(libera && sotto(rigat.getBoundingClientRect()), rigat); ini.style.color = a && ((l > 70 && l < 165) || (a[2] - a[0] > 45 && a[2] > 90)) ? nome.style.color : '';
  if (W > H && libera && rb.top <= 34 && rb.bottom > 34 && bl.hasAttribute('data-piena')) nome.style.color = rigat.style.color = CARTA; // di lato le lettere nere arrivano fin sotto alla testata
}
setInterval(() => { if (!document.hidden) testata(); }, TEL ? 300 : 110);

function muovi() { blender(); intel(); testata(); }
let chiesto = 0; const muoviTel = () => { if (!chiesto) chiesto = requestAnimationFrame(() => { chiesto = 0; muovi(); }); };
function fai() { misure(); lettere(); muovi(); }
history.scrollRestoration = 'manual'; fai(); document.fonts.load('900 40px Inchiostro').then(fai);
addEventListener('scroll', TEL ? muoviTel : muovi, { passive: true }); addEventListener('resize', fai);
}
