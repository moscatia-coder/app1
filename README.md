# Mini App PWA (iPhone-friendly)

Questa è una piccola **Web App installabile (PWA)**: funziona offline, salva i dati in locale e la puoi aggiungere come icona sulla Home dell’iPhone.

## Funzioni incluse
- **Note veloci**
- **To-do**
- **Registro biberon** (ml + data/ora)

## Come metterla sul tuo iPhone
1. Metti online la cartella (qualsiasi hosting statico: GitHub Pages, Netlify, Cloudflare Pages, ecc.).
2. Apri l’URL dall’iPhone con Safari.
3. Tocca **Condividi** → **Aggiungi a Home** → **Aggiungi**.
4. Apri dalla nuova icona a schermo intero.

> Suggerimento: con GitHub Pages è gratis. Crea un repository pubblico, carica i file, attiva Pages dalle impostazioni (branch `main`, cartella `/root`).

## Personalizzazione rapida
- Cambia il nome nel file `manifest.webmanifest` (`name` e `short_name`).
- Aggiorna titolo in `index.html` e l’icona nella cartella `icons/`.
- Aggiungi sezioni o modifica la UI in `index.html` / `styles.css` / `app.js`.

## Offline
Il `service-worker.js` mette in cache i file per l’uso offline. Quando aggiorni i file, incrementa la versione `miniapp-cache-v1` per forzare l’aggiornamento.

Buon divertimento!
