/* contattaci: sempre in basso al centro. prende un tono dal colore che ha sotto */
document.querySelectorAll('.contatti').forEach(e => { // contattaci e la lingua, ognuno col suo tono
let ult = '', att = 0;
const num = c => (c.match(/[\d.]+/g) || []).map(Number);
/* sopra un video: si guarda un pezzetto del fotogramma, senza uscire dal bordo; chiaro = scritta scura, scuro = scritta chiara */
const pic = document.createElement('canvas'), px = pic.getContext('2d', { willReadFrequently: true }); pic.width = 8; pic.height = 2;
function luce(o, x, y) {
  try {
    const r = o.getBoundingClientRect(), w = o.videoWidth || o.width, h = o.videoHeight || o.height, k = Math.max(r.width / w, r.height / h);
    px.drawImage(o, w / 2 + (Math.max(r.left + 60, Math.min(r.right - 60, x)) - r.left - r.width / 2 - 60) / k, h / 2 + (y - r.top - r.height / 2 - 12) / k, 120 / k, 24 / k, 0, 0, 8, 2);
    const d = px.getImageData(0, 0, 8, 2).data; let s = 0; for (let i = 0; i < d.length; i += 4) s += .3 * d[i] + .59 * d[i + 1] + .11 * d[i + 2];
    return s / 16 > 165 ? [245, 243, 238] : null;
  } catch { return null; }
}
function sotto() {
  const q = e.getBoundingClientRect(), x = q.left + q.width / 2, y = q.top + q.height / 2;
  for (const o of document.elementsFromPoint(x, y)) {
    if (e.contains(o)) continue; const n = o.tagName.toLowerCase(), s = getComputedStyle(o);
    if (n === 'video' || n === 'canvas') return luce(o, x, y); if (n === 'img' || o.classList.contains('foto')) return null;
    if (o instanceof SVGElement) { if (/^(rect|circle|path)$/.test(n)) { const c = num(s.fill); if (c.length === 3) return c; } continue; }
    const c = num(s.backgroundColor); if (c.length === 3 || c[3] > .9) return c;
  }
  return [245, 243, 238];
}
/* ---- da telefono: l'alone ha i colori di quello che c'e' sotto, tagliato dove finiscono, cosi' sul bordo tra due sezioni o tra due video non sembra una macchia ----
   ogni punto dice il colore del fondo e fin dove arriva; un video, una foto o un disegno non hanno alone (c = null), solo se sono chiari o scuri */
function punto(x, y) {
  for (const o of document.elementsFromPoint(x, y)) {
    if (e.contains(o)) continue; const n = o.tagName, s = getComputedStyle(o); if (/text/.test(s.webkitBackgroundClip + s.backgroundClip)) continue; // Safari ne scrive uno per ogni strato
    if (n === 'VIDEO' || n === 'CANVAS') return { o, chiaro: !!luce(o, x, y) }; if (n === 'IMG' || o.closest('.gra') || o.matches('.suono,.suono *')) return { o };
    if (o instanceof SVGElement) { if (n === 'rect' && o.hasAttribute('mask')) return { o, c: num(s.fill) }; continue; }
    if (o.matches('.dice .bl')) return { o, c: [20, 20, 20], gonfio: 7 };
    const c = num(s.backgroundColor); if (c.length === 3 || c[3] > .9) return { o, c };
  }
  return { o: document.body, c: [245, 243, 238] };
}
const rgb = c => c ? `rgb(${c.slice(0, 3).join()})` : 'transparent', uguali = (a, b) => rgb(a.c) === rgb(b.c);
function tonoTel() {
  att = 0; const q = e.getBoundingClientRect(), x = q.left + q.width / 2, y = q.top + q.height / 2; let su = punto(x, q.top + 3), giu = punto(x, q.bottom - 3), m = punto(x, y);
  if (m.c && document.body.classList.contains('prod')) { const a = punto(x - 48, y), b = punto(Math.min(x + 48, innerWidth - 2), y); if (!a.c && !b.c) m = su = giu = a; } // la fessura tra due video vicini
  /* dove cambia il colore: il bordo di uno dei due che cade dentro al tasto */
  const taglio = (a, b) => { for (const p of [a, b]) { const r = p.o.getBoundingClientRect(), g = p.gonfio || 0; for (const v of [r.top - g, r.bottom + g]) if (v > q.top && v < q.bottom) return Math.round(v - q.top - 3); } return 0; };
  const pezzi = [], a = uguali(su, m) ? 0 : taglio(m, su), b = uguali(giu, m) ? 60 : taglio(m, giu) || 60; if (a) pezzi.push(`${rgb(su.c)} ${a}px`); pezzi.push(`${rgb(m.c)} ${a}px ${b}px`); if (b < 60) pezzi.push(`${rgb(giu.c)} ${b}px`);
  const k = pezzi.join() + m.chiaro; if (k === ult) return; ult = k;
  const c = m.c || (m.chiaro ? [245, 243, 238] : null); e.classList.toggle('sopra', !c); e.style.setProperty('--alone', `linear-gradient(${pezzi.length > 1 ? pezzi.join() : rgb(m.c) + ' 0 100%'})`); if (!c) { e.style.removeProperty('--tono'); return; }
  const chiaro = .3 * c[0] + .59 * c[1] + .11 * c[2] > 75; e.style.setProperty('--vela', rgb(c));
  e.style.setProperty('--tono', `rgb(${c.slice(0, 3).map((v, i) => Math.round(chiaro ? v * .36 : v + ([245, 243, 238][i] - v) * .52)).join()})`); e.style.setProperty('--su', chiaro ? '#141414' : '#F5F3EE');
}
function tono() {
  if (TEL) return tonoTel();
  att = 0; const c = sotto(), k = c ? c.map(Math.round).join() : 'video'; if (k === ult) return; ult = k;
  e.classList.toggle('sopra', !c); if (!c) return e.style.removeProperty('--tono');
  e.style.setProperty('--alone', `rgb(${c.slice(0, 3).join()})`);
  const chiaro = .3 * c[0] + .59 * c[1] + .11 * c[2] > 75;
  e.style.setProperty('--tono', `rgb(${c.slice(0, 3).map((v, i) => Math.round(chiaro ? v * .36 : v + ([245, 243, 238][i] - v) * .52)).join()})`);
  e.style.setProperty('--su', chiaro ? '#141414' : '#F5F3EE');
}
const chiedi = () => { if (!att) att = requestAnimationFrame(tono); };
addEventListener('scroll', chiedi, { passive: true }); addEventListener('resize', chiedi); setInterval(() => { if (!document.hidden) chiedi(); }, 400); chiedi();
});
