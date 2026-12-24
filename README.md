# neetido.com

Il sito sta nella cartella `neetido/`: HTML, CSS e JavaScript, senza niente da compilare. Vercel lo mette online da questo ramo (`neetido`): ogni push qui va online da solo in circa un minuto, quindi le prove si fanno su altri rami. L'app interna aggiunge i video in cima alla griglia di `prod.html`: prima di modificarla fare `git pull`. Il ramo `main` è il vecchio sito nitidovision.com e non c'entra.

- `index.html` prima schermata, menu e studio (`apertura.css`, `studio.css`, `apertura.js`, `studio.js`)
- `dub.html`, `web.html`, `prod.html` le tre sezioni, ognuna col suo css e js
- `segni.js` i segni disegnati (occhio, mondo, rotella, cinepresa), `occhi.js` e `nome.js` il logo, `leo.css` e `leo.js` le regole comuni
- `telefono.css`, `telefono.js` e `tel-*.css` la versione da telefono: il computer non li usa
- `video/tel/` i video leggeri per il telefono

Per vederlo sul proprio computer: `npx serve neetido`
