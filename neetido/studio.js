{
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const mix = (a, b, t) => a + (b - a) * t;
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, corpo = document.body.classList;
const lim = $('.lim'), studio = $('#studio');
const metti = (e, x, y, r) => { e.style.width = e.style.height = 2 * r + 'px'; e.style.transform = `translate(${x - r}px,${y - r}px)`; };

const pay = $('.payoff'); document.fonts.load('900 40px Inchiostro', 'ideas to see.').then(() => OCCHI.payoff(pay));

/* ---- la frase: tre luci seguono il mouse, ognuna col suo ritardo ---- */
const luci = $$('.luce', lim), pos = luci.map((_, i) => ({ x: innerWidth * (.3 + i * .2), y: innerHeight * .6 }));
let topoLim = null;
lim.addEventListener('pointermove', e => { topoLim = [e.clientX, e.clientY]; });
lim.addEventListener('pointerleave', () => { topoLim = null; });
if (TEL) { addEventListener('touchmove', e => { const t = e.touches[0]; topoLim = lim.contains(t.target) ? [t.clientX, t.clientY] : null; }, { passive: true }); ['touchend', 'touchcancel'].forEach(n => addEventListener(n, () => { topoLim = null; }, { passive: true })); }
/* da telefono le luci sono tre cerchi dipinti direttamente dentro le lettere (niente fusioni di livelli): piu' leggero e uguale in Safari */
const scritta = $('.fioca');
let tl = 0;
function fraseTel(alto, s) {
  if (Math.abs(s - tl) < .03 && tl) return; tl = s; // trenta disegni al secondo bastano
  const x0 = scritta.offsetLeft, y0 = scritta.offsetTop, w = scritta.offsetWidth, h = scritta.offsetHeight, r = Math.min(w * .5, h * .46);
  const bx = [], n = ['#FF3B2F', '#19FF75', '#4078FF']; pos.forEach((p, i) => {
    const a = i * 2.1 + s * .5, x = topoLim ? topoLim[0] - x0 + Math.cos(a) * r * .62 : w * (.5 + .4 * Math.sin(s * .55 + i * 2.1)), y = topoLim ? topoLim[1] - alto - y0 + Math.sin(a) * r * .62 : h * (.5 + .36 * Math.cos(s * .42 + i * 2.1));
    p.x = mix(p.x, x, .2 - i * .04); p.y = mix(p.y, y, .2 - i * .04); bx.push(`radial-gradient(circle ${r.toFixed(0)}px at ${p.x.toFixed(1)}px ${p.y.toFixed(1)}px,${n[i]} 99.4%,transparent)`); });
  scritta.style.backgroundImage = bx.join();
}
function frase(alto, W, H, s) {
  luci.forEach((e, i) => {
    const x = topoLim ? topoLim[0] + Math.cos(i * 2.1) * H * .17 : W * (.45 + .3 * Math.sin(s * .5 + i * 1.5));
    const y = topoLim ? topoLim[1] - alto + Math.sin(i * 2.1) * H * .17 : H * (.58 + .2 * Math.cos(s * .63 + i * 1.9));
    pos[i].x = mix(pos[i].x, x, .09 - i * .018); pos[i].y = mix(pos[i].y, y, .09 - i * .018); metti(e, pos[i].x, pos[i].y, H * .42);
  });
}

/* ---- l'occhio delle quattro parti: lo stesso del menu, fermo ---- */
const oc = $('[data-occhio]'), ox = oc.getContext('2d');
new ResizeObserver(() => { const w = oc.clientWidth, d = Math.min(3, devicePixelRatio || 1), a = w * .46; oc.width = Math.round(w * d); oc.height = Math.round(w * .78 * d); ox.setTransform(d, 0, 0, d, 0, 0); SEGNI.occhio(ox, w / 2, w * .78 - a * .66, a, { guarda: [0, 0] }); }).observe(oc);

function giro(ms) {
  requestAnimationFrame(giro); const s = calmo ? 4 : ms / 1000, l = lim.getBoundingClientRect();
  corpo.toggle('instudio', studio.getBoundingClientRect().top < 40);
  if (l.top < innerHeight && l.bottom > 0) TEL ? fraseTel(l.top, s) : frase(l.top, document.documentElement.clientWidth, lim.offsetHeight, s);
}
requestAnimationFrame(giro);
}
