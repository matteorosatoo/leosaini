/* contattaci: si apre un foglio con whatsapp a un tocco, la mail e chi siamo; per tornare indietro si tocca il logo. senza javascript il link porta dritto a whatsapp */
{
const tasto = document.querySelector('.contatti:not(.lingua)'), WA = tasto.href;
document.body.insertAdjacentHTML('beforeend', `<dialog class="chi" aria-label="contattaci"><div class="foglio"><button type="button" class="nome" aria-label="neetido team, torna indietro">neetido<i>team</i></button>
  <div><h2>raccontaci<br>la tua idea.</h2>
    <div class="vie"><a class="tasto" href="${WA}" target="_blank" rel="noopener">whatsapp</a><p><a href="tel:+393703374793">+39 370 337 4793</a><br><a href="mailto:info@neetido.com">info@neetido.com</a></p></div></div>
  <div class="noi"><h3>chi siamo.</h3>
    <div class="volti"><figure><img src="img/leo.jpg" alt="Leo" loading="lazy"><figcaption><b>leo</b>fondatore</figcaption></figure><figure><img src="img/matteo-colore.jpg" alt="Matteo" loading="lazy"><figcaption><b>matteo</b>co-fondatore</figcaption></figure></div>
    <p>Studiamo design del prodotto al Politecnico di Milano. Uniamo creatività e tecnica, e mettiamo le mani su ogni parte del lavoro.</p></div>
</div></dialog>`);
const d = document.querySelector('.chi'), html = document.documentElement; let y = 0;
LEO.monta(d);
tasto.addEventListener('click', e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); y = scrollY; d.showModal(); d.scrollTop = 0; html.style.overflow = 'hidden'; if (TEL) history.pushState({ chi: 1 }, ''); });
d.querySelector('.nome').addEventListener('click', () => d.close());
d.addEventListener('close', () => { html.style.overflow = ''; if (TEL) { scrollTo(0, y); if (history.state && history.state.chi) history.back(); } });
/* telefono: il tasto indietro chiude il foglio invece di uscire dalla pagina */
if (TEL) { if (history.state && history.state.chi) history.replaceState(null, ''); addEventListener('popstate', () => { if (d.open) d.close(); }); }
}
