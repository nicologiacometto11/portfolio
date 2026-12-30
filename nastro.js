/* Nastro dei progetti: nessuna libreria. Ogni screenshot è diviso in fette verticali
   messe in 3D dal CSS (matrix3d), così il nastro si piega lungo la curva. */
(function () {
  var sez = document.getElementById('lavori'), scena = sez.querySelector('.scena'), strato = sez.querySelector('.strato');
  var righe = strato.querySelectorAll('.gigante');
  var cards = [].slice.call(sez.querySelectorAll('details.proj'));
  var FETTE = 8, LW = 480, LH = 300;               // fette per card e misura di partenza in px
  var CW, CH, PASSO;                               // card e passo sul nastro, decisi in misura()
  var INIZIO = .02, FINE = .78, VOLO = .16;        // parti dello scorrimento: nastro, poi ogni card vola al suo posto
  var TAN = .3153;
  var attivo = false, W, H, u, percorso, lungo, fermata, p = 0, meta = 0, giro = 0, prima = 0;

  function tra(a, b, t) { return a + (b - a) * t; }
  function parte(x, a, b) { return Math.min(1, Math.max(0, (x - a) / (b - a))); }
  function lerp3(a, b, t) { return [tra(a[0], b[0], t), tra(a[1], b[1], t), tra(a[2], b[2], t)]; }

  // fette, create una volta sola
  var nastro = cards.map(function (card) {
    var src = card.querySelector('.anteprima').getAttribute('src'), f = [];
    for (var j = 0; j < FETTE; j++) { var d = document.createElement('div'); d.className = 'fetta'; strato.appendChild(d); f.push(d); }
    return { card: card, src: src, fette: f, visibile: false, arrivata: false };
  });
  var LF = LW / FETTE;
  function contenuto(d, c) {           // quale colonna dell'immagine mostra la fetta
    if (d._c === c) return; d._c = c;
    d.style.width = (c === FETTE - 1 ? LF : LF + 1) + 'px';   // 1 px in più: niente righe tra le fette
    d.style.backgroundPosition = -c * LF + 'px 0';
    d.style.borderRadius = c === 0 ? '16px 0 0 16px' : c === FETTE - 1 ? '0 16px 16px 0' : '0';
  }

  // La curva: passa lontano, gira, attraversa davanti al titolo e torna in alto. Unità: 8 = piano dello schermo
  function costruisci() {
    var punti = [], i, t, ph, cs, prof, bordo, y, N = 900, larg = TAN * W / H;
    for (i = 0; i <= N; i++) {
      t = i / N; ph = tra(-1.5, Math.PI * 2 + .3, t); cs = Math.cos(ph);
      prof = cs > 0 ? 7.2 + 6 * Math.pow(cs, .9) : 7.2 + 1.7 * cs;
      bordo = .84 + .7 * parte(.12 - t, 0, .12);
      y = tra(-.62, .4, t * t * (3 - 2 * t));
      punti.push([bordo * Math.sin(ph) * prof * larg * u, -y * prof * TAN * u, (8 - prof) * u]);
    }
    percorso = [{ s: 0, p: punti[0] }]; lungo = 0;
    for (i = 1; i <= N; i++) {
      var a = punti[i - 1], b = punti[i];
      lungo += Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / u;
      percorso.push({ s: lungo, p: b });
    }
    fermata = lungo - CW / 2;
  }
  function sul(s) {
    if (s <= 0) return percorso[0].p; if (s >= lungo) return percorso[percorso.length - 1].p;
    var a = 0, b = percorso.length - 1, m;
    while (b - a > 1) { m = (a + b) >> 1; if (percorso[m].s <= s) a = m; else b = m; }
    return lerp3(percorso[a].p, percorso[b].p, (s - percorso[a].s) / (percorso[b].s - percorso[a].s));
  }

  function misura() {
    W = scena.clientWidth; H = scena.clientHeight; var f = H / 2 / TAN; u = f / 8;
    scena.style.perspective = f + 'px';
    // schermi stretti: card più piccole, altrimenti la curva è troppo chiusa
    CW = 2.1 * Math.min(1, Math.max(.6, W / H / 1.35)); CH = CW / 1.6; PASSO = CW * 1.024;
    costruisci();
    var r0 = scena.getBoundingClientRect();
    nastro.forEach(function (n) {
      var r = n.card.querySelector('.anteprima').getBoundingClientRect();
      n.posto = { x: r.left - r0.left - W / 2, y: r.top - r0.top - H / 2, w: r.width, h: r.height };
    });
    leggi();
  }
  function leggi() {
    var r = sez.getBoundingClientRect(); meta = parte(-r.top, 0, r.height - H);
  }

  function mostra(n, si) {
    if (n.visibile === si) return; n.visibile = si;
    n.fette.forEach(function (d) { d.style.visibility = si ? 'visible' : 'hidden'; });
  }
  function disegna() {
    var esce = Math.pow(parte(p, 0, .5), 1.5) * 105;
    righe[0].style.transform = 'translate3d(' + esce + 'vw,0,0)';
    righe[1].style.transform = 'translate3d(' + -esce + 'vw,0,0)';
    var corsa = fermata + CW / 2 + (nastro.length - 1) * PASSO;
    var testa = tra(-CW / 2, corsa - CW / 2, parte(p, INIZIO, FINE)), tutte = true;
    nastro.forEach(function (n, i) {
      var s = testa - i * PASSO, q = 0;
      if (s >= fermata - 1e-6) {
        var via = tra(INIZIO, FINE, (fermata + i * PASSO + CW / 2) / corsa);
        q = parte(p, via, via + VOLO); if (p >= .985) q = 1; s = fermata;
      }
      var e = 1 - Math.pow(1 - q, 3), arrivata = q >= 1;
      if (arrivata !== n.arrivata) { n.arrivata = arrivata; n.card.classList.toggle('arrivata', arrivata); }
      if (!arrivata) tutte = false;
      if (arrivata || s <= -CW / 2) { mostra(n, false); return; }
      mostra(n, true);
      var alto = CH * u, g = n.posto, gobba = Math.sin(Math.PI * e) * u * .9;
      for (var j = 0; j < FETTE; j++) {
        var a = sul(s + (j / FETTE - .5) * CW), b = sul(s + ((j + 1) / FETTE - .5) * CW), h = alto;
        a = [a[0], a[1] - alto / 2, a[2]]; b = [b[0], b[1] - alto / 2, b[2]];
        if (e > 0) {
          a = lerp3(a, [g.x + g.w * j / FETTE, g.y, 0], e); b = lerp3(b, [g.x + g.w * (j + 1) / FETTE, g.y, 0], e);
          a[2] += gobba; b[2] += gobba; h = tra(alto, g.h, e);
        }
        // vista da dietro l'immagine sarebbe a specchio: si scambiano i lati (il verso si legge dalla proiezione)
        var F = 8 * u, retro = b[0] / (F - b[2]) < a[0] / (F - a[2]), d = n.fette[j];
        contenuto(d, retro ? FETTE - 1 - j : j);
        if (retro) { var c = a; a = b; b = c; }
        d.style.transform = 'matrix3d(' + [(b[0] - a[0]) / LF, (b[1] - a[1]) / LF, (b[2] - a[2]) / LF, 0, 0, h / LH, 0, 0, 0, 0, 1, 0, a[0], a[1], a[2], 1]
          .map(function (v) { return +v.toFixed(5); }).join(',') + ')';
      }
    });
    scena.classList.toggle('arrivati', tutte);
  }

  function passo(ora) {
    var dt = Math.min(50, ora - prima || 16); prima = ora;
    p += (meta - p) * (1 - Math.exp(-dt / 110));
    if (Math.abs(meta - p) < .0002) p = meta;
    disegna();
    giro = p === meta ? 0 : requestAnimationFrame(passo);
  }
  function sveglia() { leggi(); if (!giro && p !== meta) { prima = performance.now(); giro = requestAnimationFrame(passo); } }

  var adatto = matchMedia('(min-width: 1000px) and (min-height: 640px) and (prefers-reduced-motion: no-preference), (max-width: 999px) and (min-height: 540px) and (prefers-reduced-motion: no-preference)');
  function cambia() {
    if (adatto.matches === attivo) return; attivo = adatto.matches;
    document.documentElement.classList.toggle('nastro-attivo', attivo);
    if (attivo) {
      cards.forEach(function (c) { c.open = false; c.classList.remove('sale'); });
      nastro.forEach(function (n) { n.fette.forEach(function (d) { d.style.backgroundImage = 'url("' + n.src + '")'; }); });
      misura(); p = meta; disegna();
      addEventListener('scroll', sveglia, { passive: true });
    } else { removeEventListener('scroll', sveglia); scena.style.perspective = ''; }
  }
  addEventListener('resize', function () { // da telefono la barra del browser che sparisce fa scattare resize: conta solo se cambia la scena
    if (attivo && adatto.matches && (scena.clientWidth !== W || scena.clientHeight !== H)) { misura(); p = meta; disegna(); } });
  adatto.addEventListener('change', cambia); cambia();
  if (document.fonts) document.fonts.ready.then(function () { if (attivo) { misura(); disegna(); } });

  sez.querySelector('.salta').addEventListener('click', function () {
    scrollTo({ top: scrollY + sez.getBoundingClientRect().bottom - innerHeight, behavior: 'smooth' });
  });

  // Dettagli: si aprono in una scheda al centro
  var scheda = document.createElement('dialog'); scheda.className = 'scheda'; document.body.appendChild(scheda);
  cards.forEach(function (card) {
    card.querySelector('summary').addEventListener('click', function (e) {
      if (!attivo || e.target.closest('a')) return;
      e.preventDefault();
      var vai = card.querySelector('.vai-top'), nome = card.querySelector('h3').innerHTML;
      scheda.setAttribute('aria-label', card.querySelector('h3').textContent);
      scheda.innerHTML = '<button class="chiudi" aria-label="' + (document.documentElement.lang === 'en' ? 'Close' : 'Chiudi') + '">×</button><div class="dentro"><img src="' + card.querySelector('.anteprima').getAttribute('src') + '" alt=""><div class="testo-scheda"><h3>' + nome + '</h3><span class="tipo">' + card.querySelector('.tipo').innerHTML + '</span><div class="corpo">' + card.querySelector('.corpo').innerHTML + '</div>' + (vai ? vai.outerHTML : '') + '</div></div>';
      scheda.showModal();
    });
  });
  scheda.addEventListener('click', function (e) { if (e.target === scheda || e.target.closest('.chiudi')) scheda.close(); });
})();
