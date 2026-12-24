/* telefono, le parti comuni. TEL dice agli altri script se la pagina e' quella stretta: si carica prima di tutti, sul computer non fa niente */
/* vale anche per il telefono girato di lato, che e' largo piu' di 800px ma basso: li' l'impaginazione del computer non ci sta */
const TELQ = matchMedia('(max-width:799px),(pointer:coarse) and (max-height:500px)'), TEL = TELQ.matches;
if (TEL) {
  /* la barra dell'indirizzo che entra ed esce cambia solo l'altezza: le pagine non si rimisurano, se no saltano */
  let largo = innerWidth, posto = null, gira = 0;
  /* girando il telefono si resta nella parte che si stava guardando */
  const pezzi = [...document.querySelectorAll('.apre,.due,main [data-riga],.s')], segna = () => { if (gira || innerWidth !== largo) return; const e = pezzi.find(q => { const r = q.getBoundingClientRect(); return r.top <= 60 && r.bottom > 60; }); if (e) { const r = e.getBoundingClientRect(); posto = [e, Math.max(0, -r.top / r.height)]; } };
  addEventListener('scroll', segna, { passive: true });
  addEventListener('resize', e => { if (innerWidth === largo) return e.stopImmediatePropagation(); largo = innerWidth; clearTimeout(gira); gira = setTimeout(() => { gira = 0; if (posto && !document.querySelector('dialog[open]')) scrollTo(0, posto[0].getBoundingClientRect().top + scrollY + posto[1] * posto[0].offsetHeight); }, 120); });
  /* col risparmio energetico i video non partono da soli: partono al primo tocco */
  addEventListener('touchend', () => document.querySelectorAll('video[autoplay],video[data-va]').forEach(v => { const r = v.getBoundingClientRect(); if (v.paused && r.bottom > 0 && r.top < innerHeight) v.play().catch(() => {}); }), { passive: true });
  /* la testata: ferma all'inizio di ogni sezione e nelle parti fisse; scendendo se ne va, risalendo torna sul colore della pagina, cosi' non copre mai le scritte */
  const testa = document.querySelector('.testa'), parti = [...document.querySelectorAll('[data-riga]')], html = document.documentElement; let y0 = scrollY, risale = false;
  const tinta = e => { for (; e; e = e.parentElement) { const c = getComputedStyle(e).backgroundColor; if (!/, 0\)$|transparent/.test(c)) return c; } return '#F5F3EE'; };
  const guarda = () => {
    const y = scrollY, e = parti.find(q => { const r = q.getBoundingClientRect(); return r.top <= 40 && r.bottom > 40; }); if (Math.abs(y - y0) > 6) { risale = y < y0; y0 = y; }
    const f = e && e.querySelector('.fermo'), sale = f && f.getBoundingClientRect().top < -12, alta = !sale && (!e || !!f || e.getBoundingClientRect().top > -20); // sale = la parte fissa si e' sganciata
    testa.classList.toggle('via', !alta && (!risale || !!sale)); testa.classList.toggle('piena', !alta && risale); if (!alta) html.style.setProperty('--fondo-testa', tinta(e));
  };
  addEventListener('scroll', guarda, { passive: true }); guarda();
}
/* dal telefono alla larghezza del computer (o al contrario) si riparte con l'altra impaginazione */
TELQ.addEventListener('change', () => location.reload());
