# Portfolio

Sito portfolio personale di Nicolò Silvio Giacometto, sviluppatore freelance a Torino.

Pagina statica: `index.html` con HTML e CSS dentro, più `nastro.css` e `nastro.js` per l'animazione dei progetti (un nastro 3D di screenshot che diventa la griglia delle card), nessuna dipendenza da installare. I font sono in locale nella cartella `fonts/`, nessuna richiesta a servizi esterni.

## Provarlo in locale

Apri `index.html` nel browser, oppure:

```
python3 -m http.server 8000
```

e vai su http://localhost:8000.

## Pubblicarlo

Il sito è su GitHub Pages: https://nicologiacometto11.github.io/portfolio/

Il workflow `.github/workflows/deploy.yml` lo pubblica a ogni push su `main`, oppure a mano da Actions → "Run workflow". Non c'è build: vengono pubblicati solo `index.html`, `nastro.css`, `nastro.js`, `en/`, `fonts/`, `loghi/`, `anteprime/`, `favicon.png`, `apple-touch-icon.png`, `og-image.png`, `foto.webp` e `logo-ng.webp`. La cartella `varianti/` resta solo nel repo. Un file nuovo va aggiunto anche allo step "Prepara la cartella da pubblicare" del workflow.

Impostazione da fare una volta sola: Settings → Pages → Source = GitHub Actions.

## Contenuto

Tema "Oro e nero". Barra in alto, hero con foto, icone dei contatti, poi Chi sono, Cosa faccio, Progetti (Slotto, Puccio Collodoro, Equipe Sport, La Dea Ranch, itstracker, Countdown Esami, Stars & Dungeons, con i loro loghi), Studio e formazione, Strumenti e Contatti.

Versione inglese in `en/index.html` (`/portfolio/en/`). Ogni modifica ai testi va fatta in tutte e due le pagine.

Variante verde salvata in `varianti/smeraldo.html` (non pubblicata).

Nel sito non ci sono data di nascita e indirizzo di casa.

## Da fare

- Aggiungere screenshot dei progetti.
- Controllare le descrizioni dei progetti.
- Valutare la partita IVA e rivedere di conseguenza i testi ("freelance", "nuovi progetti").
