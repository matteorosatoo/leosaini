{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lim = v => Math.max(-1, Math.min(1, v)), film = $('#film');
let H, vt = null;
function misura() {
  if (TEL) ['#apre', '#due'].forEach(e => { e = $(e); e.style.height = ''; e.style.height = e.offsetHeight + 'px'; }); // pixel interi e fermi, anche quando la barra dell'indirizzo se ne va
  H = $('#apre').offsetHeight; vetro(); stato();
}
function stato() {
  document.body.classList.toggle('giu', scrollY > H * .92);
  if (scrollY >= H - 1) film.pause(); else if (film.paused && !calmo) film.play().catch(() => {});
}

/* ---- gli occhi nel nome di vetro guardano il mouse e ogni tanto sbattono ---- */
['pointermove', 'pointerdown'].forEach(n => addEventListener(n, e => vt.verso(e.clientX, e.clientY)));
if (!calmo) (function ogni() { setTimeout(() => { vt.batti(); ogni(); }, 3500 + Math.random() * 3500); })();

/* ---- si scende e si risale da soli ---- */
let corre = false, ultima = 0, scia = false; // scia: la coda di uno scorrimento gia' usato
function vai(y) {
  if (corre) return; const da = scrollY, t0 = performance.now(), ms = 375; /* nove fotogrammi: parte forte e frena */ if (Math.abs(da - y) < 2) return;
  if (calmo) return scrollTo(0, y);
  corre = true;
  const passo = t => { if (!corre) return; const p = Math.min(1, Math.max(0, Math.ceil((t - t0) / ms * 9) / 9)), q = 1 - (1 - p) ** 3; scrollTo(0, da + (y - da) * q); stato(); if (p < 1) requestAnimationFrame(passo); else setTimeout(() => { corre = false; }, 180); };
  requestAnimationFrame(passo);
}
addEventListener('wheel', e => {
  if (e.ctrlKey) return; const quieto = e.timeStamp - ultima > 170; ultima = e.timeStamp;
  if (corre) { scia = true; return e.preventDefault(); } if (quieto) scia = false; if (scia) return e.preventDefault();
  const giu = e.deltaY > 0; if (Math.abs(e.deltaY) < 2) return;
  if (giu && scrollY < H - 1) { e.preventDefault(); vai(H); } else if (!giu && scrollY <= H + 1 && scrollY > 0) { if (!quieto) return e.preventDefault(); e.preventDefault(); vai(0); }
}, { passive: false });
addEventListener('keydown', e => {
  if (e.target.closest && e.target.closest('button,a') && e.key === ' ') return;
  if (['ArrowDown', 'PageDown', ' '].includes(e.key) && scrollY < H - 1) { e.preventDefault(); vai(H); }
  if (['ArrowUp', 'PageUp', 'Home'].includes(e.key) && scrollY > 0 && scrollY <= H + 1) { e.preventDefault(); vai(0); }
});
/* da tastiera il fuoco passa al menu, col mouse si lascia andare: se no la barra spaziatrice riporterebbe qui */
$('#scendi').addEventListener('click', e => { if (e.detail) e.currentTarget.blur(); else $('.scelte a').focus({ preventScroll: true }); if (TEL) setTimeout(vai, 190, H); /* il tempo che gli occhi guardino il dito */ else vai(H); });
$('#su').addEventListener('click', e => { e.preventDefault(); vai(0); });
addEventListener('scroll', () => { if (!corre) stato(); }, { passive: true });

/* ---- da telefono: chi si ferma a meta' tra video e menu va da solo al piu' vicino. il dito comanda sempre ---- */
if (TEL) {
  let dito = false, attesa = 0, inizio = [0, 0], colpo = 0; // colpo: uno swipe secco va dove andava, anche se corto
  const posa = () => { clearTimeout(attesa); if (!dito && !corre) attesa = setTimeout(() => { const y = scrollY; if (!dito && !corre && y > 2 && y < H - 2) vai(colpo ? (colpo > 0 ? H : 0) : y < H / 2 ? 0 : H); colpo = 0; }, 140); };
  addEventListener('touchstart', () => { dito = true; corre = false; colpo = 0; inizio = [scrollY, performance.now()]; clearTimeout(attesa); }, { passive: true });
  ['touchend', 'touchcancel'].forEach(n => addEventListener(n, e => { dito = e.touches.length > 0; const d = scrollY - inizio[0]; colpo = performance.now() - inizio[1] < 450 && Math.abs(d) > 40 ? Math.sign(d) : 0; posa(); }, { passive: true }));
  addEventListener('scroll', posa, { passive: true });
  addEventListener('touchmove', e => { const t = e.touches[0]; if (scrollY < H) vt.verso(t.clientX, t.clientY); }, { passive: true });
  /* senza dita gli occhi si guardano intorno da soli */
  let tocco = -9999; ['touchstart', 'touchmove'].forEach(n => addEventListener(n, () => { tocco = performance.now(); }, { passive: true }));
  if (!calmo) (function giro() { setTimeout(() => { if (performance.now() - tocco > 2200 && scrollY < H) vt.m = [[-1, .1], [1, -.2], [0, 0], [.7, .8], [-.7, -.6], [0, 0]][Math.floor(Math.random() * 6)]; giro(); }, 1100 + Math.random() * 1500); })();
}

/* ---- il menu: i quattro loghi, con gli occhi veri nelle due e. tornando indietro da una sezione si riapre qui ---- */
const E = [1165, 2245], KE = 2.048; // dove stanno le due e nel nome, e quanto sono grandi
const scritto = (NOME.corpo + NOME.punto).replace(/M1701 20[^Z]*Z/, ''); // senza il contorno della vecchia e, che tapperebbe il primo occhio
$$('.logo svg').forEach(s => { s.setAttribute('viewBox', `${NOME.x} ${-NOME.alto} ${NOME.w} ${NOME.alto + NOME.sotto}`); s.innerHTML = `<path d="${scritto}"/>` + OCCHI.sagoma().map((q, i) => `<g transform="translate(${E[i]} 0) scale(${KE})"><path fill-rule="evenodd" d="${q.lettera}"/><path d="${q.pupilla}"/></g>`).join(''); });
$$('.scelte a').forEach(a => a.addEventListener('click', e => { if (a.dataset.s === 'studio') { e.preventDefault(); a.blur(); if (TEL) { setTimeout(vai, 210, H * 2); } else vai(H * 2); } else { history.replaceState(null, '', '#due'); if (TEL && !e.metaKey && !e.ctrlKey) { e.preventDefault(); setTimeout(() => { location.href = a.href; }, 230); /* la macchia finisce di spuntare, poi si entra */ } } }));
if (TEL) $$('.scelte a').forEach(a => { // la macchia spunta appena si appoggia il dito, e se il dito scorre via sparisce
  let t; a.addEventListener('pointerdown', () => { clearTimeout(t); a.classList.add('tocco'); macchie(); });
  ['pointercancel', 'pointerup'].forEach(n => a.addEventListener(n, () => { clearTimeout(t); t = setTimeout(() => a.classList.remove('tocco'), n === 'pointercancel' ? 0 : 900); }));
});
if (TEL) addEventListener('pageshow', () => $$('.tocco').forEach(a => a.classList.remove('tocco')));

/* ---- il nome di vetro: sagoma delle lettere, bordo che piega il video (Chrome), filo di luce ---- */
function vetro() {
  if (TEL && vetroTel()) return;
  const v = $('#vetro'), b = $('#bordo'), W = innerWidth, w = Math.round(W < 800 ? W * .62 : Math.min(W * .2, 410)), s = w / NOME.w, h = Math.ceil((NOME.alto + NOME.sotto) * s), K = KE, X = E, d = TEL ? scritto : NOME.corpo + NOME.punto, tr = `translate(${-NOME.x * s} ${NOME.alto * s}) scale(${s})`;
  [v, b].forEach(e => { e.style.width = w + 'px'; e.style.height = h + 'px'; e.style.left = Math.round((document.documentElement.clientWidth - w) / 2) + 'px'; e.style.top = Math.round((H - h) / 2) + 'px'; });
  b.setAttribute('viewBox', `0 0 ${w} ${h}`);
  /* mappa: quanto e dove spostare il video, dalla pendenza del bordo delle lettere */
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true }), rag = Math.max(3, h * .055);
  x.fillStyle = '#000'; x.fillRect(0, 0, w, h); x.filter = `blur(${rag}px)`; x.save(); x.translate(-NOME.x * s, NOME.alto * s); x.scale(s, s); x.fillStyle = '#fff'; x.fill(new Path2D(d)); OCCHI.sagoma().forEach((q, i) => { x.save(); x.translate(X[i], 0); x.scale(K, K); x.fill(new Path2D(q.lettera), 'evenodd'); x.clip(new Path2D(q.occhio)); x.fill(new Path2D(q.pupilla)); x.restore(); }); x.restore();
  const p = x.getImageData(0, 0, w, h).data, m = x.createImageData(w, h), al = (i, j) => p[(Math.max(0, Math.min(h - 1, j)) * w + Math.max(0, Math.min(w - 1, i))) * 4];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = (j * w + i) * 4, f = rag / 55; m.data[k] = 128 + lim((al(i + 2, j) - al(i - 2, j)) / 4 * f) * 127; m.data[k + 1] = 128 + lim((al(i, j + 2) - al(i, j - 2)) / 4 * f) * 127; m.data[k + 2] = 128; m.data[k + 3] = 255; }
  x.filter = 'none'; x.putImageData(m, 0, 0);
  b.innerHTML = `<defs><clipPath id="sag"><path d="${d}" transform="${tr}"/></clipPath>
    <filter id="piega" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="${c.toDataURL()}" x="0" y="0" width="${w}" height="${h}" result="m" preserveAspectRatio="none"/><feGaussianBlur in="SourceGraphic" stdDeviation="1.600" result="s"/><feDisplacementMap in="s" in2="m" scale="${(h * .5).toFixed(0)}" xChannelSelector="R" yChannelSelector="G"/></filter>
    <linearGradient id="filo" x1="0" y1="0" x2=".25" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".45" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity=".6"/></linearGradient></defs>
    <g fill="#fff" fill-opacity="${TEL ? .34 : .07}" stroke="url(#filo)" stroke-width="${2.600 / s}" transform="${tr}"><path d="${d}"/><g class="ee"></g></g>`;
  /* le due e del vetro: si ridisegna solo la loro sagoma, otto volte al secondo */
  const cp = b.querySelector('#sag'), segui = b.querySelector('.ee');
  vt = { x: 0, y: 0, m: [0, 0], ap: ['a', 'a'], verso(px, py) { const r = b.getBoundingClientRect(); this.m = [lim((px - r.left - r.width * .4) / (innerWidth * .3)), lim((py - r.top - r.height * .4) / (innerHeight * .35))]; },
    batti(quali = [0, 1], ms = 125) { const p = a => { quali.forEach(i => { this.ap[i] = a; }); this.fai(); }; p('m'); setTimeout(() => p('c'), 80); setTimeout(() => p('m'), 80 + ms); setTimeout(() => p('a'), 160 + ms); },
    fai() { this.x += (this.m[0] - this.x) * .6; this.y += (this.m[1] - this.y) * .6; const q = OCCHI.sagoma(this).map((o, i) => ['lettera', 'pupilla'].map(n => `<path fill-rule="evenodd" clip-rule="evenodd" d="${o[n]}" transform="@translate(${X[i]} 0) scale(${K})"/>`).join('')).join('');
      cp.innerHTML = `<path d="${d}" transform="${tr}"/>` + q.replace(/@/g, tr + ' '); segui.innerHTML = q.replace(/@/g, '').replace(/<path/g, (m, i) => `<path stroke-width="${2.6 / s / K}"`).replace(/(<path[^>]*)stroke-width="[^"]*"([^>]*d="M[-\d.]+ [-\d.]+a)/g, '$1stroke="none"$2'); } };
  vt.fai(); clearInterval(vetro.t); vetro.t = setInterval(() => { if (scrollY < H && !document.hidden && Math.hypot(vt.m[0] - vt.x, vt.m[1] - vt.y) > .01) vt.fai(); }, 125);
  if (TEL) { v.style.display = 'none'; return; } // qui il vetro e' solo chiaro col filo di luce: il ritaglio di Safari non e' sicuro
  v.style.clipPath = 'url(#sag)'; v.style.webkitClipPath = 'url(#sag)';
  if (window.chrome || /Chrome\//.test(navigator.userAgent)) v.style.backdropFilter = 'url(#piega) saturate(1.45) brightness(1.22)';
}

/* ---- il vetro da telefono. Safari non sa piegare quello che sta dietro: qui le lettere si dipingono, prendendo il fotogramma del video e curvandolo sui bordi (webgl) ---- */
function vetroTel() {
  if (vetroTel.no) return false;
  const W = document.documentElement.clientWidth, dpr = Math.min(3, devicePixelRatio || 1), w = Math.min(Math.round(W * .64), Math.round(H * .8)), s = w / NOME.w, h = (NOME.alto + NOME.sotto) * s, bordo = 16, cw = Math.round((w + bordo * 2) * dpr), ch = Math.round((h + bordo * 2) * dpr), top = Math.round((H - h) / 2), left = Math.round((W - w) / 2);
  let c = $('.lente'); if (!c) { c = document.createElement('canvas'); c.className = 'lente'; c.setAttribute('aria-hidden', 'true'); $('#bordo').after(c); }
  const g = vetroTel.g || (vetroTel.g = c.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' })); if (!g) { vetroTel.no = true; c.remove(); return false; }
  c.width = cw; c.height = ch; c.style.cssText = `width:${w + bordo * 2}px;height:${h + bordo * 2}px;left:${left - bordo}px;top:${top - bordo}px`; ['#vetro', '#bordo'].forEach(e => { $(e).style.display = 'none'; });
  if (!vetroTel.p) {
    const p = vetroTel.p = g.createProgram(), sh = (t, x) => { const q = g.createShader(t); g.shaderSource(q, x); g.compileShader(q); g.attachShader(p, q); };
    sh(g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}');
    /* M = tre strisce: lettere nitide, sfumate poco (filo di luce), sfumate molto (la curva del vetro). V = il video */
    sh(g.FRAGMENT_SHADER, `precision highp float;uniform sampler2D M,V;uniform vec2 C,P,S,T;uniform float D;
      float q(vec2 p,float r){return texture2D(M,vec2(p.x/C.x,(clamp(p.y,1.,C.y-1.)+r*C.y)/(3.*C.y))).r;}
      vec2 dove(vec2 p){vec2 k=T*max(S.x/T.x,S.y/T.y);return (P+p-S*.5)/k+.5;}
      vec3 v(vec2 p){vec2 o=vec2(1.2,.6)*D;return (texture2D(V,dove(p+o)).rgb+texture2D(V,dove(p-o)).rgb+texture2D(V,dove(p+o.yx*vec2(-1.,1.))).rgb+texture2D(V,dove(p-o.yx*vec2(-1.,1.))).rgb)*.25;}
      void main(){vec2 p=vec2(gl_FragCoord.x,C.y-gl_FragCoord.y);float m=q(p,0.),a=q(p,1.),e=D*1.2;
        vec2 n=vec2(q(p+vec2(e,0.),2.)-q(p-vec2(e,0.),2.),q(p+vec2(0.,e),2.)-q(p-vec2(0.,e),2.))*2.2;
        vec2 f=n*D*17.;vec3 c=vec3(v(p-f*1.12).r,v(p-f).g,v(p-f*.88).b);
        c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.3)*1.06;c=mix(c,vec3(1.),.24);
        float su=max(0.,dot(n,vec2(.35,.94))),giu=max(0.,-dot(n,vec2(.35,.94))),filo=smoothstep(.97,.52,a);
        c*=1.-.42*giu;c+=su*.22;c=mix(c,vec3(1.),filo*(.42+.5*su+.18*giu));
        float o=q(p-vec2(0.,1.5*D),2.)*.5*(1.-m);gl_FragColor=vec4(min(c,1.)*m,m+o);}`);
    g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) { vetroTel.no = true; c.remove(); return false; } g.useProgram(p);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.bindAttribLocation(p, 0, 'a'); g.vertexAttribPointer(g.getAttribLocation(p, 'a'), 2, g.FLOAT, false, 0, 0);
    [0, 1].forEach(i => { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, g.createTexture()); [[g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE], [g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR]].forEach(q => g.texParameteri(g.TEXTURE_2D, ...q)); g.uniform1i(g.getUniformLocation(p, 'MV'[i]), i); });
    c.addEventListener('webglcontextlost', () => { vetroTel.no = true; c.remove(); $('#bordo').style.display = ''; vetro(); });
  }
  const u = (n, ...v) => g['uniform' + v.length + 'f'](g.getUniformLocation(vetroTel.p, n), ...v); g.viewport(0, 0, cw, ch); u('C', cw, ch); u('P', (left - bordo) * dpr, (top - bordo) * dpr); u('S', W * dpr, H * dpr); u('D', dpr * w / 250);
  /* le lettere: si ridisegnano solo quando gli occhi si muovono */
  const A = document.createElement('canvas'), B = document.createElement('canvas'), a = A.getContext('2d'), b = B.getContext('2d'); A.width = B.width = cw; A.height = ch; B.height = ch * 3; const nome = new Path2D(scritto);
  const lettere = () => {
    a.setTransform(1, 0, 0, 1, 0, 0); a.clearRect(0, 0, cw, ch); a.fillStyle = '#fff'; a.setTransform(s * dpr, 0, 0, s * dpr, (bordo - NOME.x * s) * dpr, (bordo + NOME.alto * s) * dpr); a.fill(nome);
    OCCHI.sagoma(vt).forEach((o, i) => { a.save(); a.translate(E[i], 0); a.scale(KE, KE); a.fill(new Path2D(o.lettera), 'evenodd'); a.clip(new Path2D(o.occhio)); if (o.pupilla) a.fill(new Path2D(o.pupilla)); a.restore(); });
    b.shadowColor = 'transparent'; b.fillStyle = '#000'; b.fillRect(0, 0, cw, ch * 3); b.drawImage(A, 0, 0); b.shadowColor = '#fff'; b.shadowOffsetX = cw * 2;
    [1, 2].forEach(i => { b.save(); b.beginPath(); b.rect(0, ch * i, cw, ch); b.clip(); b.shadowBlur = [0, 2.6, 8][i] * dpr * w / 250; b.drawImage(A, -cw * 2, ch * i); b.restore(); });
    g.activeTexture(g.TEXTURE0); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, B); vetroTel.sporco = true;
  };
  vt = { x: 0, y: 0, m: [0, 0], ap: ['a', 'a'], verso(px, py) { const r = c.getBoundingClientRect(); this.m = [lim((px - r.left - r.width * .4) / (innerWidth * .3)), lim((py - r.top - r.height * .45) / (innerHeight * .3))]; },
    batti(quali = [0, 1], ms = 125) { const p = q => { quali.forEach(i => { this.ap[i] = q; }); this.fai(); }; p('m'); setTimeout(() => p('c'), 80); setTimeout(() => p('m'), 80 + ms); setTimeout(() => p('a'), 160 + ms); },
    fai() { if (vetroTel.no) return; this.x += (this.m[0] - this.x) * .6; this.y += (this.m[1] - this.y) * .6; lettere(); } };
  vt.fai(); clearInterval(vetro.t); vetro.t = setInterval(() => { if (scrollY < H && !document.hidden && Math.hypot(vt.m[0] - vt.x, vt.m[1] - vt.y) > .01) vt.fai(); }, 125);
  /* finche' il video non parte (risparmio energetico) dentro al vetro c'e' la sua copertina */
  if (!vetroTel.via) {
    const foto = new Image(); let ultimo = -1, preso = 0; foto.src = film.poster;
    const giro = ms => {
      if (vetroTel.no) return; requestAnimationFrame(giro); if (scrollY >= H || document.hidden || ms - preso < 30) return;
      const v = film.readyState > 1 && film.videoWidth && (film.currentTime > 0 || !film.paused), t = v ? film.currentTime : -2; if (t === ultimo && !vetroTel.sporco || !v && !foto.naturalWidth) return;
      try { if (t !== ultimo) { const o = v ? film : foto; g.activeTexture(g.TEXTURE1); g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, o); g.uniform2f(g.getUniformLocation(vetroTel.p, 'T'), v ? film.videoWidth : foto.naturalWidth, v ? film.videoHeight : foto.naturalHeight); } } catch { }
      ultimo = t; preso = ms; vetroTel.sporco = false; g.drawArrays(g.TRIANGLES, 0, 3);
    }; vetroTel.via = true; requestAnimationFrame(giro);
  }
  return true;
}

if (TEL) $$('.scelte [data-s=dub] canvas, .scelte [data-s=prod] canvas').forEach(c => { c.dataset.peso = c.dataset.segno === 'mondo' ? 1.25 : 1.5; }); // piccoli, col tratto dello stesso peso degli altri

/* la macchia dietro ai segni trema come il resto */
const mac = $$('.gesto path').map((p, i) => ({ p, i })), macchie = () => mac.forEach(({ p, i }) => { const g = p.closest('.gesto'), w = g.offsetWidth, h = g.offsetHeight; p.setAttribute('d', LEO.macchia(w / 2, h / 2, w * .56, h * .58, i + 2, LEO.tempo(), .07)); });
macchie(); addEventListener('resize', macchie); setInterval(() => { if (!document.hidden && $(TEL ? '.scelte .tocco' : '.scelte a:hover, .scelte a:focus-visible')) macchie(); }, 125);

history.scrollRestoration = 'manual'; scrollTo(0, 0); misura(); addEventListener('resize', () => { const giu = scrollY > H * .5; misura(); if (giu) scrollTo(0, H); stato(); });
if (location.hash === '#due') { scrollTo(0, H); stato(); }
if (location.hash === '#studio') { scrollTo(0, H * 2); stato(); }
if (calmo) film.pause();
}
