{
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const tra = (v, a, b) => Math.max(0, Math.min(1, (v - a) / (b - a))), mix = (a, b, t) => a + (b - a) * t, dolce = t => t * t * (3 - 2 * t);
/* i nomi delle lingue come li scrive chi le parla */
const NOMI = {"it":"italiano","ja":"日本語","en":"english","ar":"العربية","es":"español","ko":"한국어","tr":"türkçe","fr":"français","hi":"हिन्दी","ru":"русский","de":"deutsch","zh":"中文","pl":"polski","pt":"português","th":"ไทย","el":"ελληνικά","nl":"nederlands","vi":"tiếng việt","he":"עברית","uk":"українська","sv":"svenska","sw":"kiswahili","ro":"română","id":"bahasa indonesia"};
const dir = l => ['ar', 'he'].includes(l) ? 'rtl' : 'ltr';
const VOCI = { nig: ['it', 'es', 'pt', 'fr', 'de'], vn: ['it', 'en', 'es'], lon: ['en', 'it', 'es', 'fr', 'de', 'pt'], tex: ['en', 'it', 'es', 'fr', 'de', 'pt'] };
let W, H;

/* una sagoma dal bordo tondo e irregolare dentro il riquadro w x h: giro = quanto e' tondo l'angolo (.5 = del tutto), amp = quanto si muove il bordo */
function sagoma(x, y, w, h, giro, seme, amp) {
  const r = Math.min(w, h) * giro, a = w - 2 * r, b = h - 2 * r, q = Math.PI * r / 2, L = 2 * (a + b) + 4 * q, n = Math.max(12, Math.round(L / Math.max(16, r * .42))), p = [], t = LEO.tempo();
  const lati = [[a, 0, -1, r, 0, 1, 0], [b, 1, 0, w, r, 0, 1], [a, 0, 1, w - r, h, -1, 0], [b, -1, 0, 0, h - r, 0, -1]], c = [[w - r, r, -1], [w - r, h - r, 0], [r, h - r, 1], [r, r, 2]];
  for (let i = 0; i < n; i++) {
    let s = i / n * L, px, py, nx, ny; const k = i / n * 6.2832, o = -amp * (1 + .55 * Math.sin(k * 2 + seme * 2.3 + t) + .45 * Math.sin(k * 3 - seme * 1.7 - t * 1.3));
    for (let j = 0; j < 4; j++) { const l = lati[j]; if (s < l[0]) { px = l[3] + l[5] * s; py = l[4] + l[6] * s; nx = l[1]; ny = l[2]; break; } s -= l[0]; if (s < q || j === 3) { const g = c[j][2] * Math.PI / 2 + s / r; nx = Math.cos(g); ny = Math.sin(g); px = c[j][0] + r * nx; py = c[j][1] + r * ny; break; } s -= q; }
    p.push([x + px + nx * o, y + py + ny * o]);
  }
  const m = p.length; let d = `M${p[0].map(v => v.toFixed(1))}`; for (let i = 0; i < m; i++) { const [A, B, C, E] = [-1, 0, 1, 2].map(j => p[(i + j + m) % m]); d += `C${(B[0] + (C[0] - A[0]) / 6).toFixed(1)} ${(B[1] + (C[1] - A[1]) / 6).toFixed(1)} ${(C[0] - (E[0] - B[0]) / 6).toFixed(1)} ${(C[1] - (E[1] - B[1]) / 6).toFixed(1)} ${C[0].toFixed(1)} ${C[1].toFixed(1)}`; } return d + 'Z';
}
/* ---- i dati: gli stessi della pagina doppiaggi di oggi ---- */
const CASI = [
  /* in ordine di uscita del video, dal piu' recente (a sinistra): londra 6/12/2026, texas 15/11, nigeria 18/10, marocco fine settembre */
  /* londra: su youtube c'e' solo il confronto col solito del canale (primi 16 giorni, 6-22 dicembre 2026), non un prima e dopo il doppiaggio. per questo "di solito" e non "prima" */
  { k: 'lon', nome: 'e-bike, londra', chi: 'canale mv18 global', piu: '+39%', prima: 72, cresce: 39, fuori: 67, poi: '67%', cosa: 'del pubblico è fuori dal regno unito', casa: 'regno unito', fuoriDa: 'pubblico fuori dal regno unito', barre: ['di solito', 'londra'], vis: 'visualizzazioni, più del solito', visLunga: 'visualizzazioni in più del solito', resta: ['+19%', 'tempo medio di visione, più del solito'], paesi: [['francia', '14,7%'], ['spagna', '7,3%'], ['germania', '7%'], ['italia', '5,7%'], ['regno unito', '33,4%']], link: 'https://youtu.be/jNkkERc2JH4',
    storia: [['+39%', 'visualizzazioni in più del solito, nei primi 16 giorni.'], ['67%', 'del pubblico è fuori dal regno unito. in francia, spagna, germania e italia c’è il 35%.'], ['+19%', 'tempo medio di visione, più del solito.']] },
  /* texas: primi 37 giorni (15 novembre - 22 dicembre 2026), anche qui il confronto e' col solito del canale: 708,8 mila contro 231 mila */
  { k: 'tex', dove: '36%', elenco: 'dx', nome: 'armi, texas', chi: 'canale mv18 global', piu: '+207%', prima: 33, cresce: 207, fuori: 88, poi: '88%', cosa: 'del pubblico è fuori dagli stati uniti', casa: 'stati uniti', fuoriDa: 'pubblico fuori dagli stati uniti', barre: ['di solito', 'texas'], vis: 'visualizzazioni, più del solito', visLunga: 'visualizzazioni in più del solito', paesi: [['francia', '17,9%'], ['brasile', '9,3%'], ['italia', '7,3%'], ['germania', '6,9%'], ['stati uniti', '12,3%']], link: 'https://youtu.be/0x5qBjve5r4',
    storia: [['+207%', 'visualizzazioni in più del solito, nei primi 37 giorni.'], ['88%', 'del pubblico è fuori dagli stati uniti, dove il video è girato.'], ['41%', 'guarda da francia (17,9%), brasile (9,3%), italia (7,3%) e germania (6,9%).']] },
  { k: 'nig', nome: 'uomini iena, nigeria', chi: 'canale mv18 global', piu: '+900%', prima: 10, cresce: 900, fuori: 89, poi: '89%', cosa: 'del pubblico è fuori dall’italia', paesi: [['stati uniti', '15,8%'], ['germania', '7,1%'], ['regno unito', '7%'], ['brasile', '5,4%'], ['italia', '10,7%']], link: 'https://youtu.be/mYTeaxgX_sE',
    storia: [['+900%', 'visualizzazioni al giorno, dopo il doppiaggio.'], ['89%', 'del pubblico è fuori dall’italia. in italia c’è il 10,7%.'], ['30%', 'guarda da stati uniti (15,8%), germania (7,1%) e regno unito (7%), dove la pubblicità paga dal 100% al 200% in più.']] },
  { k: 'vn', nome: 'federico simionato, marocco', titolo: 'numeri del video sul marocco, immagini dai tunnel dei vietcong', guarda: 'guarda il video dei tunnel', chi: 'canale federico simionato', piu: '+340%', prima: 23, cresce: 340, fuori: 42, voce: 1, poi: '42%', cosa: 'del pubblico è fuori dall’italia', paesi: [['spagna', '4,8%'], ['marocco', '4,7%'], ['regno unito', '3%'], ['francia', '2,2%']], link: 'https://youtu.be/r9SepzPsJhk',
    storia: [['+340%', 'visualizzazioni al giorno, dal doppiaggio in poi.'], ['+48%', 'visualizzazioni totali, in 8 giorni.'], ['42%', 'del pubblico è fuori dall’italia.']] }];
/* quello che vale per tutti, se il caso non dice altro */
const paeseDi = c => c.casa || 'italia', barre = c => c.barre || ['prima', 'dopo'];
const VALE = [['italia', 1, 'base'], ['spagna', 1, ''], ['germania', 2, '+100%'], ['regno unito', 2.2, '+120%'], ['stati uniti', 3, '+200%']];

const film = k => `<video muted loop playsinline preload="${TEL ? 'none' : 'metadata'}" poster="img/${k}.jpg" src="video/${TEL ? 'tel/' : ''}${k}.mp4"></video>`;
/* il dettaglio: il video a tutto schermo, i dati si posano sopra mentre scorre */
const LATO = TEL ? '--v' : 'height'; // sul telefono le due colonne del confronto sono sdraiate
const num = p => parseFloat(p.replace(',', '.'));
$('.girati').innerHTML = CASI.map(c => { const max = Math.max(...c.paesi.filter(p => p[0] !== paeseDi(c)).map(p => num(p[1])));
  const T = c.resta ? [['quanto', 'quanto cresce', TEL ? 0 : .03, .29], ['fuori', 'chi lo guarda', .29, .53], ['dove', 'da dove', .53, .78], ['resta', 'quanto restano', .78, 1]] : [...(c.voce ? [['voce', 'la voce', 0, .24]] : []), ['quanto', 'quanto cresce', c.voce ? .24 : TEL ? 0 : .03, c.voce ? .5 : .38], ['fuori', 'chi lo guarda', c.voce ? .5 : .38, c.voce ? .74 : .66], ['dove', 'da dove', c.voce ? .74 : .66, 1]];
  return `<div class="caso1" data-caso="${c.k}" hidden><section class="s girato" data-let="${c.k}" data-scura data-cresce="${c.cresce}"${c.dove ? ` style="--dove:${c.dove}"` : ''}>${film(c.k)}
  <a class="bl titolo" href="${c.link}" target="_blank" rel="noopener">${c.titolo || c.nome}</a>
  ${c.voce ? '<div class="d" data-d="voce"><p class="bl r enorme" style="--i:0">la voce</p><p class="bl r enorme" style="--i:1">resta la sua.</p><p class="bl mano" style="--i:3">(clonata, solo col suo consenso)</p></div>' : ''}
  <div class="d" data-d="quanto"><p class="bl r enorme conta" style="--i:0">${c.piu}</p><p class="bl" style="--i:2">${c.visLunga || 'visualizzazioni al giorno, dopo il doppiaggio'}</p></div>
  <div class="d col2" data-d="quanto"><div style="${LATO}:${c.prima}%"><b>${barre(c)[0]}</b></div><div class="r" style="${LATO}:100%"><b>${barre(c)[1]}</b></div></div>
  <div class="d" data-d="fuori"><p class="bl r enorme" style="--i:0">${c.poi}</p><p class="bl" style="--i:2">${c.cosa}${c.era ? `, in altri suoi video il ${c.era}%` : ''}</p></div>
  <div class="d fascia" data-d="fuori"><div class="r" style="width:${c.fuori}%"><b>resto del mondo</b></div><div><b>${paeseDi(c)}</b></div>${c.era ? `<em style="left:${c.era}%">altri video</em>` : ''}</div>
  <div class="d elenco2${c.elenco ? ' ' + c.elenco : ''}" data-d="dove">${c.paesi.map((p, i) => `<p class="bl ${p[0] === paeseDi(c) ? '' : 'r'}" style="--i:${i * 2};--k:${(.5 + .5 * Math.min(1, num(p[1]) / max)).toFixed(2)}">${p[0]} ${p[1]}</p>`).join('')}</div>
  ${c.resta ? `<div class="d" data-d="resta"><p class="bl r enorme" style="--i:0">${c.resta[0]}</p><p class="bl" style="--i:2">${c.resta[1]}</p></div>` : ''}
  <div class="tappe" role="group" aria-label="dati">${T.map(t => `<button type="button" data-t="${t[0]}" data-da="${t[2]}" data-a="${t[3]}" aria-pressed="false">${t[1]}<i></i></button>`).join('')}</div>
  <div class="ling" role="group" aria-label="lingua"></div></section>
  <section class="storia">${c.storia.map(([n, t]) => `<p><b class="bl r enorme">${n}</b><span>${t}</span></p>`).join('')}<a class="tasto" href="${c.link}" target="_blank" rel="noopener">${c.guarda || 'guarda il video intero'}</a></section></div>`; }).join('');

/* i riquadri, uno per caso: il grafico e i dati principali si leggono subito */
$('.duo').innerHTML = CASI.map(c => `<button type="button" class="caso" data-k="${c.k}" aria-label="${c.nome}: ${c.piu} ${c.vis || 'visualizzazioni al giorno'}, ${c.poi} ${c.cosa}. apri"><img src="img/${c.k}.jpg" alt=""${TEL ? ' loading="lazy"' : ''}${c.dove ? ` style="object-position:${c.dove} 50%"` : ''}>
  <span class="gra"><i style="height:${c.prima}%"><b>${barre(c)[0]}</b></i><i class="r"><b>${barre(c)[1]}</b></i></span>
  <span class="bl nom">${c.nome}</span><span class="dat"><span class="bl r enorme">${c.piu}</span><span class="bl">${c.vis || 'visualizzazioni al giorno'}</span><span class="bl r mez">${c.poi}</span><span class="bl">${c.fuoriDa || 'pubblico fuori dall’italia'}</span></span><span class="tasto">apri</span></button>`).join('');
/* ---- i commenti: uno vero per video, copiati da youtube come sono scritti. v = il video dove sta il commento, video = il suo titolo esatto (in italiano come lo mostra youtube in italia, in inglese quello originale: inglese.json), di = il canale ---- */
const DICONO = [
  { l: 'fr', righe: ['Merci pour ', 'le français...', 'j\'adore vos vidéo ', 'from belgium \u2764\uFE0E'], it: 'grazie per il francese, adoro i vostri video. dal belgio.', video: 'Dentro il Caos Fuori Controllo delle E-Bike a Londra: Tottenham 🇬🇧', di: 'MV18 GLOBAL', v: 'jNkkERc2JH4', id: 'UgxNSR3wtdjpf1Sx87F4AaABAg' },
  { l: 'it', righe: ['Siete il futuro. Vi seguo da ', 'quando siete andati in Marocco. ', 'Farete la storia di YouTube'], tel: ['Siete il futuro. ', 'Vi seguo da ', 'quando siete ', 'andati in Marocco. ', 'Farete la storia ', 'di YouTube'], video: 'Dentro lo Stato Più Armato d’America: Un Giorno in Texas 🇺🇸', di: 'MV18 GLOBAL', v: '0x5qBjve5r4', id: 'UgxLYPlrK7VylWOkpHt4AaABAg' },
  { l: 'es', righe: ['Excelente reportaje ', 'de Nigeria 😊😊.'], tel: ['Excelente ', 'reportaje de ', 'Nigeria 😊😊.'], it: 'eccellente reportage sulla nigeria.', video: 'ABBIAMO INCONTRATO GLI UOMINI IENA CON NABI KICHTA E LIL CR 🇳🇬', di: 'MV18 GLOBAL', v: 'mYTeaxgX_sE', id: 'UgzSoqIdYCMOFqsR30N4AaABAg' },
  { l: 'es', righe: ['Enhorabuena'], it: 'complimenti.', video: 'Il business NASCOSTO della PRO$TITUZIONE in Marocco 🇲🇦', di: 'Federico Simionato', v: 'G_K_3bZ5hjk', id: 'UgwaBtmPQ7CIc2xVp414AaABAg' }];
if (TEL) DICONO.forEach(d => { if (d.tel) d.righe = d.tel; }); // stesse parole, a capo per lo schermo stretto
$('.voci').innerHTML = DICONO.map((d, i) => `<a class="voce${i ? '' : ' prima'}" href="https://www.youtube.com/watch?v=${d.v}&lc=${d.id}" target="_blank" rel="noopener"><span class="dice" lang="${d.l}" data-nuvola>${d.righe.map((r, j) => `<span class="bl${i ? '' : ' r'}" style="--i:${TEL ? j : i * 2 + j}">${r}</span>`).join('')}</span><small>${d.it ? `<i>(${d.it})</i>` : ''}<b>${d.video}</b><span>by ${d.di}</span></small></a>`).join('');
if (TEL) { const q = new IntersectionObserver(v => v.forEach(o => { if (o.isIntersecting) { o.target.classList.add('vista'); q.unobserve(o.target); } }), { threshold: .2 }); $$('.voce').forEach(e => q.observe(e)); } // uno alla volta, quando arriva
else new IntersectionObserver(q => q.forEach(o => o.target.classList.toggle('vista', o.isIntersecting)), { threshold: .3 }).observe($('.dicono'));
const dett = $('#dett');
$$('.caso').forEach(b => b.addEventListener('click', () => { $$('.caso1').forEach(e => { e.hidden = e.dataset.caso !== b.dataset.k; }); dett.showModal(); dett.scrollTop = 0; document.documentElement.style.overflow = 'hidden'; const v = $(`[data-caso=${b.dataset.k}] video`); v.currentTime = 0; if (!calmo) v.play().catch(() => {}); }));
$('.chiudi').addEventListener('click', () => dett.close());
/* telefono: la pagina dietro resta ferma dov'era, e il tasto indietro chiude il dettaglio invece di uscire */
if (TEL) {
  let y = 0; const b = document.body.style; if (history.state && history.state.dett) history.replaceState(null, '');
  $$('.caso').forEach(e => e.addEventListener('click', () => { y = scrollY; b.cssText = `position:fixed;left:0;right:0;top:${-y}px`; history.pushState({ dett: e.dataset.k }, ''); }));
  dett.addEventListener('close', () => { b.cssText = ''; document.documentElement.style.overflow = ''; scrollTo(0, y); if (history.state && history.state.dett) history.back(); });
  addEventListener('popstate', () => { if (dett.open) dett.close(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) lettori.forEach(L => L.spegni()); else if (dett.open && !calmo) lettori.forEach(L => { if (L.v.offsetWidth && dett.scrollTop < innerHeight * .8) L.v.play().catch(() => {}); }); });
}
dett.addEventListener('close', () => { document.documentElement.style.overflow = ''; lettori.forEach(L => { L.spegni(); L.v.pause(); }); });
new IntersectionObserver(q => q.forEach(o => o.target.classList.toggle('vista', o.isIntersecting)), { threshold: .35 }).observe($('.casi'));

/* ---- un lettore per blocco: immagine muta, una traccia per lingua, stesso secondo ---- */
const lettori = $$('.girato').map(e => {
  const k = e.dataset.let, v = $('video', e), box = $('.ling', e), L = { e, v, ora: null, suoni: {} };
  box.innerHTML = VOCI[k].map(l => `<button type="button" lang="${l}" data-l="${l}" aria-pressed="false">${NOMI[l].slice(0, 3)}</button>`).join('');
  const tasti = $$('button', box), segna = () => tasti.forEach(b => b.setAttribute('aria-pressed', b.dataset.l === L.ora));
  L.spegni = () => { if (L.ora) { L.suoni[L.ora].pause(); L.ora = null; segna(); } };
  /* telefono: comanda l'audio, che non deve mai saltare. il video e' muto: se e' un filo avanti o indietro corre o rallenta appena; solo se sono lontani si risalta, al massimo una volta al secondo */
  const D = () => v.duration || 20, scarto = a => { const d = D(), s = a.currentTime - v.currentTime; return s - d * Math.round(s / d); }; let saltato = 0;
  const insegue = () => {
    const a = L.ora && L.suoni[L.ora]; if (!a || a.paused || a.seeking || v.seeking || a.readyState < 3 || v.readyState < 3) { v.playbackRate = 1; return; }
    const s = scarto(a), m = Math.abs(s); if (m > .45) { if (performance.now() - saltato > 1000) { saltato = performance.now(); v.playbackRate = 1; a.currentTime = Math.min(v.currentTime + .08, D() - .1); } }
    else v.playbackRate = m < .04 ? 1 : 1 + Math.max(-.12, Math.min(.12, s * .8));
  };
  if (TEL) L.parla = l => {
    if (L.ora === l) return; lettori.forEach(o => o !== L && o.spegni()); if (L.ora) L.suoni[L.ora].pause();
    const a = L.suoni[l] ||= new Audio(`audio/${k}_${l}.mp3`); a.loop = true; a.preload = 'auto'; L.ora = l; saltato = 0;
    a.play().catch(() => {}); v.play().catch(() => {}); // tutti e due dentro al tocco: su iphone altrimenti non partono
    const a0 = () => { if (L.ora === l) { saltato = performance.now(); a.currentTime = Math.min(v.currentTime + .08, D() - .1); } }; if (a.readyState > 0) a0(); else a.addEventListener('loadedmetadata', a0, { once: true }); segna();
  }; else L.parla = l => {
    if (L.ora === l) return; lettori.forEach(o => o !== L && o.spegni()); if (L.ora) L.suoni[L.ora].pause();
    VOCI[k].forEach(x => { if (!L.suoni[x]) { const a = L.suoni[x] = new Audio(`audio/${k}_${x}.mp3`); a.loop = true; a.preload = 'auto'; } });
    const a = L.suoni[L.ora = l]; try { a.currentTime = v.currentTime + .1; } catch (_) {} a.play().catch(() => {}); v.play().catch(() => {}); segna();
  };
  if (TEL) v.addEventListener('timeupdate', insegue); else v.addEventListener('timeupdate', () => { const a = L.ora && L.suoni[L.ora]; if (a && !a.seeking && Math.abs(a.currentTime - v.currentTime) > .18 && v.currentTime < v.duration - .4) a.currentTime = v.currentTime; });
  tasti.forEach(b => b.addEventListener('click', () => L.ora === b.dataset.l ? L.spegni() : L.parla(b.dataset.l)));
  return L;
});
const vede = new IntersectionObserver(q => q.forEach(o => { const L = lettori.find(l => l.v === o.target); if (o.isIntersecting) { if (!calmo) L.v.play().catch(() => {}); } else { L.v.pause(); L.spegni(); } }), { threshold: .05 });
lettori.forEach(L => vede.observe(L.v));
$$('.girato').forEach(e => {
  const L = lettori.find(l => l.e === e), v = L.v, tappe = $$('.tappe button', e).map(b => ({ b, k: b.dataset.t, da: +b.dataset.da, a: +b.dataset.a, i: $('i', b) })), dati = $$('.d', e), conta = $('.conta', e), tot = +e.dataset.cresce; let gira = 0, entra = 0;
  const passo = () => {
    const D = v.duration || 20, p = v.currentTime / D, ora = tappe.find(t => p >= t.da && p < t.a);
    tappe.forEach(t => { t.b.setAttribute('aria-pressed', t === ora); t.i.style.transform = `scaleX(${tra(p, t.da, t.a).toFixed(3)})`; });
    dati.forEach(d => d.classList.toggle('c', !!ora && ora.k === d.dataset.d));
    if (ora && ora.k === 'quanto') { if (TEL) entra ||= performance.now(); /* telefono: il numero sale da solo, anche se il video sta ancora arrivando */ const q = calmo || (TEL && v.paused) ? 1 : 1 - (1 - (TEL ? tra(performance.now() - entra, 100, 1500) : tra((p - ora.da) * D, .1, 1.5))) ** 3; conta.textContent = '+' + (tot < 100 ? Math.round(tot * q) : q === 1 ? tot : Math.round(tot * q / 10) * 10) + '%'; } else entra = 0;
    gira = v.paused ? 0 : requestAnimationFrame(passo);
  };
  ['play', 'seeked', 'loadedmetadata'].forEach(n => v.addEventListener(n, () => { if (!gira) passo(); }));
  tappe.forEach(t => t.b.addEventListener('click', () => { v.currentTime = t.da * (v.duration || 20) + .05; const a = L.ora && L.suoni[L.ora]; if (a) a.currentTime = v.currentTime; if (!calmo) v.play().catch(() => {}); }));
  if (calmo) v.addEventListener('loadedmetadata', () => { v.currentTime = tappe.find(t => t.k === 'quanto').da * v.duration + .05; });
});

/* ---- apertura: la frase cambia lingua, col tempo o col mouse ---- */
const FRASI = {"it":"la stessa|storia, in|tutte le lingue.","ja":"同じ物語を、|すべての|言語で。","en":"the same|story, in every|language.","ar":"نفس القصة،|بكل|اللغات.","es":"la misma|historia, en|todos los idiomas.","ko":"같은 이야기를|모든|언어로.","fr":"la même|histoire, dans|toutes les langues.","hi":"वही कहानी,|हर|भाषा में।","de":"dieselbe|geschichte, in|jeder sprache.","zh":"同一个故事，|用每一种|语言。","pt":"a mesma|história, em todas|as línguas.","ru":"та же|история, на|всех языках.","tr":"aynı|hikâye, her|dilde.","he":"אותו סיפור,|בכל|שפה.","pl":"ta sama|historia, w|każdym języku.","th":"เรื่องเดียวกัน|ในทุก|ภาษา","el":"η ίδια|ιστορία, σε|κάθε γλώσσα.","nl":"hetzelfde|verhaal, in|elke taal.","vi":"cùng một|câu chuyện, bằng|mọi ngôn ngữ.","uk":"та сама|історія, усіма|мовами.","sv":"samma|berättelse, på|alla språk.","sw":"hadithi|ile ile, kwa|kila lugha.","ro":"aceeași|poveste, în|toate limbile.","id":"cerita yang|sama, dalam|setiap bahasa."};
const RESTO = {"it":"e tutte le altre lingue del mondo","en":"and every other language in the world","es":"y todos los demás idiomas del mundo","fr":"et toutes les autres langues du monde","de":"und alle anderen sprachen der welt","zh":"以及世界上所有其他语言","ja":"そして世界中のすべての言語","ar":"وكل لغات العالم الأخرى","ko":"그리고 세계의 모든 언어","hi":"और दुनिया की बाकी सभी भाषाएँ","pt":"e todas as outras línguas do mundo","ru":"и все остальные языки мира","tr":"ve dünyadaki tüm diğer diller","he":"וכל שאר שפות העולם","pl":"i wszystkie inne języki świata","th":"และภาษาอื่น ๆ ทั่วโลก","el":"και όλες οι άλλες γλώσσες του κόσμου","nl":"en alle andere talen van de wereld","vi":"và mọi ngôn ngữ khác trên thế giới","uk":"і всі інші мови світу","sv":"och alla andra språk i världen","sw":"na lugha nyingine zote duniani","ro":"și toate celelalte limbi ale lumii","id":"dan semua bahasa lain di dunia"}, AMANO = ["it","en","es","fr","de","pt","nl","sw","id"];
/* la lingua di casa: da dove si guarda (fuso orario), altrimenti quella del browser, altrimenti inglese */
const LUOGHI = { it: 'Europe/Rome Europe/Vatican Europe/San_Marino', es: 'Europe/Madrid Atlantic/Canary America/Mexico_City America/Bogota America/Lima America/Santiago America/Caracas America/Argentina America/Buenos_Aires America/Cordoba America/Montevideo America/Guayaquil', fr: 'Europe/Paris Europe/Monaco', de: 'Europe/Berlin Europe/Vienna', en: 'Europe/London Europe/Dublin America/New_York America/Chicago America/Denver America/Los_Angeles America/Phoenix America/Detroit America/Toronto America/Vancouver Australia', pt: 'Europe/Lisbon America/Sao_Paulo', zh: 'Asia/Shanghai Asia/Taipei Asia/Hong_Kong', ja: 'Asia/Tokyo', ko: 'Asia/Seoul', hi: 'Asia/Kolkata Asia/Calcutta', ar: 'Asia/Dubai Asia/Riyadh Asia/Qatar Asia/Kuwait Africa/Cairo Africa/Casablanca', ru: 'Europe/Moscow', tr: 'Europe/Istanbul', he: 'Asia/Jerusalem', pl: 'Europe/Warsaw', th: 'Asia/Bangkok', el: 'Europe/Athens', nl: 'Europe/Amsterdam', vi: 'Asia/Ho_Chi_Minh Asia/Saigon', uk: 'Europe/Kyiv Europe/Kiev', sv: 'Europe/Stockholm', sw: 'Africa/Nairobi', ro: 'Europe/Bucharest', id: 'Asia/Jakarta' };
const fuso = Intl.DateTimeFormat().resolvedOptions().timeZone || '', browser = (navigator.language || '').slice(0, 2);
const SITO = Object.keys(LUOGHI).find(l => LUOGHI[l].split(' ').some(z => fuso === z || fuso.startsWith(z + '/'))) || (FRASI[browser] ? browser : 'en');
const PRIME = ['en', 'it', 'es', 'fr', 'de', 'zh']; // prima le principali, poi le altre
const KF = [...PRIME, ...Object.keys(FRASI).filter(l => !PRIME.includes(l))].filter(l => l !== SITO);
const gig = $('#gig'), scritta = $('#scritta'), nota = $('#nota'); let qf = SITO, passi = -1, strada = 0, dove = null, torna = 0, giro = 0;
function frase(l) {
  qf = l; gig.lang = l; gig.dir = dir(l); gig.innerHTML = FRASI[l].replace(/\|/g, '<br>'); scritta.textContent = NOMI[l]; scritta.lang = l;
  nota.textContent = RESTO[l]; nota.lang = l; nota.dir = dir(l); nota.className = AMANO.includes(l) ? '' : 'stampa';
  if (TEL) return riempie(l);
  gig.style.fontSize = '100px'; gig.style.fontSize = Math.min(100 * (W - 2 * parseFloat(getComputedStyle(nota.parentNode).left)) / gig.offsetWidth, 100 * (H - 226) / gig.offsetHeight) + 'px';
}
/* telefono: la frase va a capo dove viene piu' grande possibile. chi non separa le parole ha i suoi punti di stacco */
const STACCHI = { ja: '同じ|物語を、|すべての|言語で。', zh: '同一个|故事，|用每一种|语言。', th: 'เรื่อง|เดียวกัน|ในทุก|ภาษา' };
const UNITE = { vi: 'cùng một|câu chuyện,|bằng mọi|ngôn ngữ.', pl: 'ta sama|historia,|w każdym|języku.' }; // parole che non si separano
function riempie(l) {
  const senza = STACCHI[l], w = senza || UNITE[l] ? (senza || UNITE[l]).split('|') : FRASI[l].replace(/\|/g, ' ').split(' '), n = w.length; gig.style.fontSize = '100px';
  gig.innerHTML = [...w, '&nbsp;'].map(p => `<span style="display:inline-block">${p}</span>`).join('<br>'); const L = $$('span', gig).map(e => e.offsetWidth), sp = senza ? 0 : L[n];
  const alta = parseFloat(getComputedStyle(gig).lineHeight) / 100, largo = W - 40, spazio = H - 76 - 158; let meglio = 0, corpo = 50, righe = [];
  for (let m = 1; m < 1 << (n - 1); m++) {
    const R = [[0]]; for (let i = 1; i < n; i++) m >> (i - 1) & 1 ? R.push([i]) : R[R.length - 1].push(i);
    const c = Math.min(largo / Math.max(...R.map(r => r.reduce((s, i) => s + L[i], sp * (r.length - 1)))), spazio / (R.length * 100 * alta)) * 100;
    /* una parolina lasciata in fondo alla riga, o peggio da sola, stacca male: conta meno */
    const v = senza ? c : R.reduce((t, r, i) => t * (i < R.length - 1 && w[r[r.length - 1]].length < 4 ? r.length > 1 ? .92 : .82 : 1), c); if (v > meglio) { meglio = v; corpo = c; righe = R; }
  }
  gig.innerHTML = righe.map(r => r.map(i => w[i]).join(senza ? '' : ' ')).join('<br>'); gig.style.fontSize = corpo + 'px';
}
const avanti = () => { passi++; if (passi >= KF.length) { passi = -1; frase(SITO); } else frase(KF[passi]); };
const daSola = () => { clearInterval(giro); if (!calmo) giro = setInterval(() => { if (scrollY < H * .8 && !document.hidden) avanti(); }, 1000); }; // gira da sola, una lingua al secondo
const casa = () => { clearTimeout(torna); passi = -1; strada = 0; dove = null; if (qf !== SITO) frase(SITO); daSola(); }; // toccata e lasciata: torna alla lingua di casa e riparte
const tocca = ms => { clearInterval(giro); clearTimeout(torna); torna = setTimeout(casa, ms); };
$('.cambia').addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return; if (dove) strada += Math.hypot(e.clientX - dove[0], e.clientY - dove[1]); dove = [e.clientX, e.clientY];
  if (strada > (passi < PRIME.length - 1 ? 150 : 95)) { strada = 0; avanti(); } tocca(1400);
});
$('.cambia').addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') casa(); });
$('.cambia').addEventListener('click', () => { avanti(); tocca(2500); });
daSola();

/* ---- quanto vale ---- */
$('.barre .righe').innerHTML = VALE.map(([p, q, t]) => `<div class="riga ${q > 1 ? 'r' : 'it'}" style="--w:${q / 3 * 100}%"><u data-sagoma=".5"></u><b>${p}</b><em>${t}</em></div>`).join('');
new IntersectionObserver(q => q.forEach(o => (TEL ? $('.barre') : o.target).classList.toggle('vista', o.isIntersecting || (TEL && $('.barre').classList.contains('vista')))), { threshold: TEL ? .12 : .5 }).observe($(TEL ? '.barre .righe' : '.barre'));
const cima = e => e.getBoundingClientRect().top + scrollY;

/* ---- come lavoriamo: una traccia si apre in tre, la voce cambia, poi tornano insieme ---- */
const on = $('#onde'), NB = TEL ? 44 : 84, caso = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const forma = [i => Math.max(.06, Math.sin(i * .42) * .5 + .42) * (.55 + .45 * caso(i, 1)), i => .3 + .28 * Math.sin(i * .16) + .16 * caso(i, 2), i => caso(i, 3) > .82 ? .95 : .08 + .1 * caso(i, 4)];
const nuova = i => Math.max(.06, Math.sin(i * .5 + 1.2) * .5 + .42) * (.55 + .45 * caso(i, 7));
function onde() {
  const e = $('.tracce'), a = (scrollY - cima(e)) / (e.offsetHeight - H), h = TEL ? on.clientHeight : H * .4, w = W, g = $('.testa').firstElementChild.offsetLeft, passo = (w - 2 * g) / NB;
  const apre = dolce(tra(a, .02, .2)) - dolce(tra(a, .7, .88)), dop = tra(a, .36, .6), passoN = a < .33 ? 0 : a < .67 ? 1 : 2;
  $$('.verbi p').forEach((p, i) => p.classList.toggle('ora', i === passoN));
  const y = [mix(.5, .2, apre) * h, .5 * h, mix(.5, .8, apre) * h], alt = [mix(.8, .3, apre) * h, mix(.55, .3, apre) * h, mix(.7, .3, apre) * h];
  /* telefono: ogni traccia ha il nome sopra e la sua fascia intera sotto */
  const R = h / 3, NOME = 46, largo = TEL && H < W; if (TEL && !largo) [0, 1, 2].forEach(k => { y[k] = mix(.5 * h, k * R + NOME + (R - NOME - 10) / 2, apre); alt[k] = mix([.98, .7, .9][k] * h, (R - NOME - 10) * [1, 1.35, 1][k], apre); });
  const yn = k => TEL && !largo ? k * R + 22 : y[k], ALTO = TEL ? 42 : 52; if (largo) [0, 1, 2].forEach(k => { y[k] = mix(.5 * h, (k + .5) * R, apre); alt[k] = mix([.98, .7, .9][k] * h, R * .8, apre); }); // di lato il nome sta in fila con la sua traccia
  const lin = ['voce', 'voice', 'голос', 'voz', 'stimme', 'voix'][Math.min(5, Math.floor(dop * 5.99))], eti = [lin, 'musica', 'rumori'], lungo = eti.map(t => t.length * 14 + 46);
  let s = '';
  [2, 1, 0].forEach(k => { for (let i = 0; i < NB; i++) { if ((!TEL || largo) && apre > .9 && i * passo < lungo[k] + 8) continue; const d = k === 0 && i / NB < dop, v = (d ? nuova : forma[k])(i) * alt[k]; s += `<rect x="${(g + i * passo).toFixed(1)}" y="${(y[k] - v / 2).toFixed(1)}" width="${(passo * .62).toFixed(1)}" height="${v.toFixed(1)}" rx="${(passo * .31).toFixed(1)}" fill="${d ? '#FF3B2F' : '#141414'}"/>`; } });
  if (apre > .9) s += eti.map((T, k) => `<path d="${sagoma(g - 4, yn(k) - ALTO / 2, lungo[k], ALTO, .5, k + 3, 2.5)}" fill="${k || !dop ? '#141414' : '#FF3B2F'}"/><text x="${g + 17}" y="${yn(k) + 8}" fill="${k || !dop ? '#F5F3EE' : '#141414'}">${T}</text>`).join('');
  on.setAttribute('viewBox', `0 0 ${w} ${h}`); on.innerHTML = s;
}

/* ---- le nuvole: le righe di una scritta stanno su una macchia sola, che si scioglie da una riga all'altra e trema otto volte al secondo ----
   [data-nuvola] = il gruppo, dentro ogni .bl e' una riga. la macchia sta sotto a tutte le righe, cosi' non copre mai un testo */
const SVG = 'http://www.w3.org/2000/svg', crea = (n, a = {}) => { const e = document.createElementNS(SVG, n); Object.entries(a).forEach(([k, v]) => e.setAttribute(k, v)); return e; };
document.body.insertAdjacentHTML('beforeend', '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="fonde" x="-15%" y="-25%" width="130%" height="150%"><feGaussianBlur stdDeviation="7"/><feColorMatrix values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 22 -9.5"/></filter></svg>');
const nuvole = $$('[data-nuvola]').map((e, n) => {
  const righe = $$('.bl', e), s = crea('svg', { class: 'nuvola', 'aria-hidden': 'true' }), g = crea('g', { filter: 'url(#fonde)' }), p = righe.map(r => { const q = crea('path'); q.style.setProperty('--i', r.style.getPropertyValue('--i') || 0); g.append(q); return q; }); s.append(g); e.prepend(s);
  const N = { su: false, fa() { righe.forEach((r, i) => { const w = r.offsetWidth, h = r.offsetHeight, v = h * .05 + 3; if (!w) return; let x = 0, y = 0; for (let o = r; o && o !== e; o = o.offsetParent) { x += o.offsetLeft; y += o.offsetTop; } p[i].setAttribute('d', sagoma(x - v, y - v, w + 2 * v, h + 2 * v, .5, n * 3 + i, h * .055)); }); } }; e.nuvola = N; return N;
});
$$('[data-sagoma]').forEach((e, i) => { const N = { su: false, fa() { const w = e.offsetWidth, h = e.offsetHeight, m = Math.min(w, h); if (m) e.style.clipPath = `path("${sagoma(0, 0, w, h, +e.dataset.sagoma, i + 1, Math.min(3.5, m * .04))}")`; } }; e.nuvola = N; nuvole.push(N); });
const spiaN = new IntersectionObserver(q => q.forEach(o => { const N = o.target.nuvola; N.su = o.isIntersecting; if (N.su) N.fa(); }), { rootMargin: '60px' }); $$('[data-nuvola],[data-sagoma]').forEach(e => spiaN.observe(e));
const soffia = () => { nuvole.forEach(N => N.su && N.fa()); if (visibile($('.tracce'))) onde(); }, visibile = e => { const r = e.getBoundingClientRect(); return r.top < H && r.bottom > 0; };
if (!calmo) setInterval(() => { if (!document.hidden) soffia(); }, 125);
$$('.bl').forEach(b => { b.leo ||= { fa() {} }; }); LEO.monta();
function muovi() {
  if (!TEL || visibile($('.tracce'))) onde(); document.body.classList.toggle('rossa', ['.cambia', '.fine'].some(s => { const r = $(s).getBoundingClientRect(); return r.top <= 34 && r.bottom > 34; }));
}
function fai() {
  W = document.documentElement.clientWidth; H = innerHeight; frase(qf);
  if (TEL) $('.fine .fit').innerHTML = H > W ? 'non<br>limitarti,<br>parla al<br>mondo<br>intero.' : 'non limitarti,<br>parla al<br>mondo intero.'; // stesse parole, cinque righe: cosi' riempiono lo schermo alto
  if (TEL) $$('.verbi b').forEach(b => { b.style.fontSize = '100px'; b.style.fontSize = Math.min(100 * (W - 40) / b.offsetWidth, H * .2) + 'px'; });
  $$('.fit').forEach(e => { const s = e.closest('section'), g = parseFloat(getComputedStyle(s).paddingLeft); e.style.cssText = 'font-size:100px;width:max-content'; const f = Math.min(100 * (W - 2 * g) / e.offsetWidth, H * .62 / (.8 * (e.innerHTML.split("<br>").length))); e.style.cssText = `font-size:${f}px;width:max-content;margin-left:-.04em`; });
  /* il mondo prende quello che resta sotto alla frase; se non resta niente sta piccolo a destra dell'ultima riga */
  if (TEL && H > W) { const f = $('.fine .fit'); $('.fine .fondale').style.setProperty('--m', Math.max(W * .23, Math.min(W * .52, H - 80 - f.offsetHeight - 78)) + 'px'); }
}
history.scrollRestoration = 'manual'; fai(); muovi();
Promise.all([['900 40px Inchiostro'], ['900 40px Testo'], ['900 40px Mondo', Object.values(NOMI).join('')], ['500 40px Nota', Object.values(RESTO).join('')]].map(f => document.fonts.load(...f))).then(() => { fai(); muovi(); });
addEventListener('scroll', muovi, { passive: true }); addEventListener('resize', () => { fai(); muovi(); });
if (!location.hash) LEO.entra('mondo', '#FF3B2F');
}
