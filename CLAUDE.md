# Portfolio di Nicolò Silvio Giacometto: contesto del progetto

Sito portfolio personale di Nicolò per proporsi come sviluppatore freelance. Lingua del sito e dei commenti: italiano. Nicolò scrive in italiano, tono informale, preferisce risposte brevi e dirette.

## Stato attuale

Seconda versione, tema "Oro e nero" (dicembre 2026), pagina singola in italiano e inglese. La prima versione (chiara, registro a righe) è stata tolta. Repo: `github.com/nicologiacometto11/portfolio` (SSH, branch `main`). Git si usa con Fork.

## Stack e comandi

Sito statico: `index.html` con HTML e CSS dentro, più `nastro.css` e `nastro.js` per la sezione progetti, nessuna build, nessuna dipendenza. Il resto del JavaScript è in fondo alla pagina, poche righe: comparsa degli elementi allo scorrimento (classe `.sale`), chiusura del menu da telefono (`details.menu`), link interni che scorrono senza aggiungere `#sezione` all'indirizzo e ritorno in cima quando si ricarica. Senza JavaScript tutto resta visibile e usabile. Font in locale nella cartella `fonts/` (Bricolage Grotesque, Source Sans 3, JetBrains Mono, solo subset latin, woff2), niente richieste a Google.

```
python3 -m http.server 8000   # poi http://localhost:8000
```

Hosting: GitHub Pages (repo pubblico), pubblicato dal workflow `.github/workflows/deploy.yml` a ogni push su `main`. URL: `https://nicologiacometto11.github.io/portfolio/`. Il workflow pubblica solo `index.html`, `nastro.css`, `nastro.js`, le cartelle `en/`, `fonts/`, `loghi/` e `anteprime/`, `favicon.png`, `apple-touch-icon.png`, `og-image.png`, `foto.webp`, `logo-ng.webp` (la cartella `varianti/` NON va online): ogni file nuovo (immagini, CSS) va copiato anche nello step "Prepara la cartella da pubblicare".

## Lingue

Versione inglese in `en/index.html`, stessa struttura e stesso CSS (copiato). Ogni modifica a testi o stile va fatta in entrambe le pagine. Asset con `../` nella versione inglese.

## Struttura della pagina

Barra in alto fissa (logo NG di Nicolò in `logo-ng.webp`, su riquadro bianco, link alle sezioni, selettore IT/EN, bottone Contattami, menu a tendina da telefono), hero su due colonne (ruolo, nome, frase, bottoni; foto a destra), fascia con le icone dei contatti (WhatsApp, Telefono, Gmail, GitHub, LinkedIn), poi le sezioni `#chi-sono` (con tre numeri), `#servizi` (card bianche con icone colorate), `#lavori` (card dei progetti con logo che si aprono con `<details>`), `#percorso` (studio e formazione a linea del tempo + strumenti a pillole) e `#contatti` (stesse icone della fascia, in un riquadro). Nessun footer.

Titoli delle sezioni: solo il nome della sezione, in grande, con il colore d'accento (classe `colorato`), senza punto finale e senza etichetta piccola sopra.

Nastro dei progetti (`nastro.css` e `nastro.js`, condivisi dalle due lingue, senza librerie): scorrendo `#lavori` gli screenshot passano su una curva 3D fatta con fette `matrix3d` e atterrano nelle card. 4 colonne da 1000px, 3 a mezza finestra, 2 da telefono; i dettagli si aprono in un `<dialog>`. Senza JavaScript, con animazioni ridotte, telefono in orizzontale o schermi molto bassi restano le card normali con `<details>`. Se si cambia il numero di progetti rivedere `--col` e `--righe`; dopo ogni modifica alzare `?v=N` in entrambe le pagine. `varianti/smeraldo.html` non ha il nastro.

Loghi dei progetti in `loghi/` (webp 160 px): Equipe Sport è la scritta del sito su nero (l'emblema quadrato online è solo 32 px), gli altri vengono dalle cartelle dei progetti.

Anteprime dei progetti in `anteprime/` (webp 1100x688), sempre visibili sopra la riga della card. Quelle di Equipe Sport e La Dea Ranch hanno le decorazioni di Natale: da rifare a gennaio 2027. Psychart è stato tolto dal sito per ora (dicembre 2026) ma va tenuto: card nelle due lingue, logo e anteprima sono in `da-parte/psychart/`, che NON va online. Per rimetterlo: immagini di nuovo in `loghi/` e `anteprime/` come `psychart.webp`, card incollata dopo Slotto.

## Design

- Tema "Oro e nero": fondo quasi nero con riflessi dorati (gradienti radiali sul `body`), testo bianco, accento oro (`--giallo`, `--arancio`), card bianche arrotondate.
- Colori e font sono token CSS in `:root`. I colori dei servizi esterni (WhatsApp, Gmail, LinkedIn, Telefono come l'app di iPhone) restano i loro.
- Variante verde salvata: `varianti/smeraldo.html` (stessa pagina, solo colori diversi; si vede con `python3 -m http.server` aprendo `/varianti/smeraldo.html`). Le altre varianti provate e scartate: originale blu/granata, Oceano, Antracite, Aurora, Tramonto, Foresta.
- Layout responsive: sotto 900px tutto su una colonna e centrato, la barra mostra logo, IT/EN, Contattami e il menu a tre lineette; sotto 560px sparisce il nome accanto al logo.
- Evitare: emoji come marcatori, gradienti viola-blu.

## Contenuti: regole

- Usare solo fatti veri su Nicolò e sui progetti. Niente prezzi, anni di esperienza, testimonianze o tecnologie inventate.
- Le tecnologie si indicano solo dove sono note (oggi: quelle trovate nelle cartelle dei progetti, vedi sotto).
- Testi semplici e diretti, senza trattini lunghi a metà frase e senza giri di parole.

## CV

La sezione `#percorso` viene dal CV (`~/Desktop/CV_Nicolo_Silvio_Giacometto.pdf`). Nel sito NON vanno data di nascita, indirizzo di casa e patente. La foto del CV è usata nell'hero su richiesta di Nicolò (è piccola, 250 px: non ingrandirla). Il PDF non è pubblicato.

## Progetti mostrati

Ordine scelto da Nicolò: Slotto, Puccio Collodoro, Equipe Sport, La Dea Ranch, itstracker, Countdown Esami, Stars & Dungeons.

Descritti guardando le cartelle in `~/Sviluppo` (3 novembre 2026):

- Equipe Sport: redesign Shopify di Grugliasco (tema con sezioni Liquid su misura, app con Shopify Function di sconto) (in corso)
- Slotto: SaaS multi-tenant di prenotazioni per piccole attività (Next.js, TypeScript, Supabase, Drizzle, PWA), `slotto.eu`, cartella `~/Sviluppo/slotto`
- Puccio Collodoro: sito di uno studio di architetti di Palermo e Gela riprogettato da zero, presentato come nuovo sito ufficiale su indicazione di Nicolò (lo mantiene online e lo aggiorna a ogni progetto), HTML/CSS/JS senza framework, `nicologiacometto11.github.io/pucciocollodoro-concept`
- Psychart (tolto per ora, vedi `da-parte/psychart/`): app Flutter + FastAPI + PostgreSQL per psicologi e medici, cifratura E2EE, `psychart.it`, gratis, fatta da solo
- La Dea Ranch: sito vetrina React/Vite su GitHub Pages, centro ippico di Val della Torre (in corso)
- itstracker: tracker serie TV e film, PWA con Firebase e TMDB (fatto con un socio, repo sotto l'org `itsurri`), `itsurri.github.io/itstracker`
- Stars & Dungeons: companion web per un GDR, React/Vite/Supabase
- Countdown Esami: PWA per un gruppo di amici (esami, studio, classifica), React/TypeScript/Vite/Supabase, cartella `~/Sviluppo/countdown-esami`. Nel sito è senza link: è un'app privata del gruppo

Tennis Manager e Stream Utility sono stati tolti dal sito.

## Da fare

- Valutare la partita IVA e rivedere di conseguenza i testi ("freelance", "nuovi progetti"). Quando c'è, metterla nel footer.
- Aggiungere screenshot dei progetti (quelli dei siti online si possono fare da browser; per le app mobile servono quelli di Nicolò).
- Controllare le descrizioni dei progetti (scritte guardando le cartelle) e la frase in "Chi sono" ("ultimo anno", "part-time").
- Con un dominio personale aggiornare gli URL assoluti nei meta tag (`og:url`, `og:image`, `canonical`, `hreflang`).

## Proposte non ancora fatte

- Foto più grande e meno da documento per l'hero (quella del CV è 250 px).
- Cache: quando si cambia un'immagine aggiungere `?v=N` al suo indirizzo nella pagina (GitHub Pages fa tenere i file in cache 10 minuti).

- Recensioni vere dei clienti (Dea Ranch, Equipe Sport), con permesso a pubblicarle.
- Mini casi di studio per i lavori per clienti: com'era prima, cosa ho fatto, com'è adesso (solo fatti veri).
- Google Search Console, per far indicizzare il sito (non tocca il codice).
- Controllo con Lighthouse (velocità, accessibilità, SEO) e correzioni.
- Link al sito nel CV e nel campo "Website" del profilo GitHub (lo fa Nicolò).
- Dominio personale (es. `nicologiacometto.it`): record A e CNAME verso GitHub Pages, Settings → Pages → Custom domain.
- Bottone WhatsApp piccolo e fisso in basso da telefono.
- Contatore di visite senza cookie (GoatCounter o Plausible), facoltativo.
- CV scaricabile in PDF senza dati personali (niente indirizzo né data di nascita), con bottone "Scarica il CV".

## Convenzioni

- Un solo file HTML finché la pagina resta semplice. Se cresce, dividere CSS e immagini in file separati senza introdurre una build.
- Nuove sezioni: stessa struttura delle esistenti (`section` con `h2` a sinistra e contenuto in `.body`).
- Commit in italiano, messaggi brevi.
