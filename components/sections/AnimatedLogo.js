import { useEffect, useRef } from 'react';
import styles from '../../styles/AnimatedLogo.module.css';

/**
 * Logo Whale Diving animé (version du 29/11/2026, validée par Paco) :
 * - le logo reste entier et net, en violet et rose ;
 * - de toutes petites bulles partent du haut de la queue, grossissent en montant et s'aplatissent ;
 * - trois petits bateaux (La Réunion, Saint-Gilles, Cap La Houssaye) se déplacent comme sur un GPS,
 *   reliés par un triangle fin, avec leurs coordonnées et un sillage qui s'efface.
 * Image utilisée : /public/images/logo-animation.png (fond transparent).
 * showHud={false} : version compacte (pied de page), sans les bateaux.
 */
export default function AnimatedLogo({ className = '', showHud = true }) {
  const hostRef = useRef(null);
  const logoRef = useRef(null);
  const fxRef = useRef(null);

  useEffect(() => {
    if (!hostRef.current || !logoRef.current || !fxRef.current) return;
    /* ================= RÉGLAGES ================= */
    const CFG = {
      logo: '/images/logo-animation.png',
      logoWidth: 0.80,       // largeur du logo dans le cadre (le reste sert aux bulles et aux textes)
      logoBottom: 0.03,      // marge sous le logo
      bubbleRate: 4,         // bulles par seconde, en filet régulier
      puff: [11, 4, 5.5],    // une « expiration » : nombre de bulles, puis pause mini / maxi (s)
      period: 22,            // durée d'un aller-retour des bateaux (s) : la même pour les trois, ils ne se rejoignent jamais
      wake: 5,               // durée de vie du sillage (s)
      // trajets sur le logo (départ x, y → arrivée x, y, en part du logo) + décalage dans le cycle.
      // La Réunion part à l'opposé des deux autres : ils restent écartés d'au moins la moitié du logo.
      places: [
        { name: 'La Réunion',      lat: -21.1151, lon: 55.5364, path: [0.21, 0.57, 0.80, 0.96], ph: 0 },
        { name: 'Saint-Gilles',    lat: -21.0547, lon: 55.2219, path: [0.14, 0.47, 0.24, 0.07], ph: 0.5 },
        { name: 'Cap La Houssaye', lat: -21.0186, lon: 55.2369, path: [0.66, 0.03, 0.89, 0.45], ph: 0.5 },
      ],
    };
    /* ============================================ */

    const host = hostRef.current;
    const cl = logoRef.current, xl = cl.getContext('2d');
    const cb = fxRef.current, xb = cb.getContext('2d');
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
    const rnd = (a, b) => a + Math.random() * (b - a);
    let W, H, S, box, emit = [], B = [], lastT = 0, nextPuff = 1.2;
    let running = true, visible = true, cancelled = false;
    const t0 = performance.now();

    const img = new Image();
    img.onload = () => { if (cancelled) return; build(); requestAnimationFrame(frame); };
    img.src = CFG.logo;

    function scale() { xl.setTransform(DPR, 0, 0, DPR, 0, 0); xb.setTransform(DPR, 0, 0, DPR, 0, 0); }

    function build() {
      const r = host.getBoundingClientRect(); W = r.width; H = r.height;
      if (!W || !H) return;
      S = Math.max(0.6, W / 360);   // échelle des traits, bulles, bateaux et textes
      for (const c of [cl, cb]) { c.width = Math.round(W * DPR); c.height = Math.round(H * DPR); }
      scale();
      let lw = W * CFG.logoWidth, lh = lw * img.height / img.width;
      const maxH = H * (showHud ? 0.74 : 0.8);
      if (lh > maxH) { lh = maxH; lw = lh * img.width / img.height; }
      box = { x: (W - lw) / 2, y: H - lh - H * CFG.logoBottom, w: lw, h: lh };
      drawLogo();

      // haut de la queue : c'est de là que partent les bulles
      const ow = Math.ceil(W), oh = Math.ceil(H);
      const off = document.createElement('canvas'); off.width = ow; off.height = oh;
      const o = off.getContext('2d', { willReadFrequently: true }); o.drawImage(img, box.x, box.y, lw, lh);
      const d = o.getImageData(0, 0, ow, oh).data;
      emit = [];
      for (let x = Math.ceil(box.x + lw * 0.2); x < box.x + lw * 0.72; x++) {
        for (let y = Math.ceil(box.y); y < box.y + lh * 0.3; y++) { if (d[(y * ow + x) * 4 + 3] > 140) { emit.push([x, y]); break; } }
      }
    }

    function drawLogo() { xl.clearRect(0, 0, W, H); xl.drawImage(img, box.x, box.y, box.w, box.h); }

    /* ---------- bulles : minuscules au départ, elles grossissent en montant (la pression baisse)
       et s'aplatissent en grossissant, comme de vraies bulles d'expiration ---------- */
    function spawn(t, n) {
      if (!emit.length) return;
      for (let i = 0; i < n; i++) {
        const [x, y] = emit[(Math.random() * emit.length) | 0];
        B.push({ x0: x + rnd(-2, 2), y0: y - 1, t0: t + rnd(0, 0.5), life: rnd(4.5, 7.5),
          big: Math.random() < 0.45 ? rnd(0.12, 0.3) : rnd(0.5, 1), w: rnd(0, 6.28), f: rnd(1.5, 3), dr: rnd(-1, 1) });
      }
    }
    function bubble(b, t) {
      const u = (t - b.t0) / b.life; if (u < 0 || u > 1) return u <= 1;
      const rise = box.y * 0.85 + box.h * 0.05;
      const y = b.y0 - rise * Math.pow(u, 1.25);
      const r = (0.4 + 5.6 * b.big * Math.pow(u, 1.35)) * S;             // 0,4 px au départ, jusqu'à ~6 px
      const flat = sm(1.6 * S, 5.5 * S, r);                                // 0 = ronde, 1 = aplatie en chapeau
      const x = b.x0 + b.dr * 14 * S * u + Math.sin(t * b.f + b.w) * (0.6 + 3.5 * flat) * S;
      const wob = 1 + Math.sin(t * 9 + b.w) * 0.07 * flat;                 // la grosse bulle « respire »
      const a = sm(0, 0.06, u) * (1 - sm(0.72, 1, u));
      if (a < 0.02) return true;
      if (r < 1.3 * S) {                                                   // toute petite : un simple point brillant
        xb.fillStyle = `rgba(235,240,255,${0.75 * a})`; xb.beginPath(); xb.arc(x, y, r, 0, 6.283); xb.fill(); return true;
      }
      const rx = r * wob * (1 + 0.18 * flat), top = r * (1 - 0.4 * flat) / wob, bot = r * (1 - 0.85 * flat) / wob;
      xb.save(); xb.translate(x, y); xb.rotate(Math.sin(t * b.f * 0.7 + b.w) * 0.15 * flat);
      xb.beginPath(); xb.ellipse(0, 0, rx, top, 0, Math.PI, 2 * Math.PI);   // dôme, puis dessous presque plat
      xb.bezierCurveTo(rx * 0.95, bot * 0.9, rx * 0.35, bot * (1 - 1.6 * flat), 0, bot * (1 - 1.7 * flat));
      xb.bezierCurveTo(-rx * 0.35, bot * (1 - 1.6 * flat), -rx * 0.95, bot * 0.9, -rx, 0); xb.closePath();
      // intérieur presque transparent, bord lumineux en haut et plus discret en bas
      const g = xb.createLinearGradient(0, -top, 0, bot);
      g.addColorStop(0, `rgba(255,255,255,${0.85 * a})`); g.addColorStop(0.55, `rgba(220,235,255,${0.35 * a})`); g.addColorStop(1, `rgba(190,215,255,${0.55 * a})`);
      xb.fillStyle = `rgba(170,200,240,${0.07 * a})`; xb.fill();
      xb.strokeStyle = g; xb.lineWidth = Math.max(0.5, 0.45 * S); xb.stroke();
      xb.beginPath(); xb.ellipse(-rx * 0.32, -top * 0.52, rx * 0.22, top * 0.12, -0.45, 0, 6.283);   // petit reflet
      xb.fillStyle = `rgba(255,255,255,${0.7 * a})`; xb.fill();
      xb.restore();
      return true;
    }

    /* ---------- les trois bateaux GPS ---------- */
    function at(f, tt) {
      const [x0, y0, x1, y1] = f.path, th = (tt / CFG.period + f.ph) * 6.283;
      const u = (1 - Math.cos(th)) / 2, v = Math.sin(th);
      const X0 = box.x + box.w * x0, Y0 = box.y + box.h * y0, X1 = box.x + box.w * x1, Y1 = box.y + box.h * y1;
      const base = Math.atan2(Y1 - Y0, X1 - X0);
      // le bateau fait demi-tour en douceur à chaque bout de son trajet
      return { f, u, x: X0 + (X1 - X0) * u, y: Y0 + (Y1 - Y0) * u, base, ang: base + Math.PI * (1 - sm(-0.3, 0.3, v)) };
    }
    function fleet(t) {
      const F = CFG.places, pts = F.map(f => at(f, t));
      xb.lineCap = 'round';
      // sillage : la trace reste sur l'eau là où le bateau est passé, s'élargit et s'efface
      if (!reduce) F.forEach(f => {
        const N = 44, tr = [];
        for (let k = 0; k <= N; k++) { const age = k / N * CFG.wake, q = at(f, t - age); tr.push([q.x, q.y, age, q.base]); }
        for (let k = 0; k < N; k++) {
          const [xa, ya, age, base] = tr[k], [xc, yc, age2] = tr[k + 1], fade = Math.pow(1 - age / CFG.wake, 1.6);
          const nx = -Math.sin(base), ny = Math.cos(base), oa = (1.6 + age * 1.5) * S, oc = (1.6 + age2 * 1.5) * S;
          xb.strokeStyle = `rgba(90,225,225,${0.8 * fade})`; xb.lineWidth = 1.1;
          for (const sg of [-1, 1]) { xb.beginPath(); xb.moveTo(xa + nx * oa * sg, ya + ny * oa * sg); xb.lineTo(xc + nx * oc * sg, yc + ny * oc * sg); xb.stroke(); }
          if (age < CFG.wake * 0.45) {   // écume blanche juste derrière le bateau
            xb.strokeStyle = `rgba(255,255,255,${0.65 * Math.pow(1 - age / (CFG.wake * 0.45), 1.3)})`; xb.lineWidth = 1.5;
            xb.beginPath(); xb.moveTo(xa, ya); xb.lineTo(xc, yc); xb.stroke();
          }
        }
      });
      // triangle fin et plein entre les trois bateaux, comme une route tirée au crayon sur une carte marine
      xb.strokeStyle = 'rgba(255,255,255,.3)'; xb.lineWidth = 0.75;
      xb.beginPath(); pts.forEach((q, k) => (k ? xb.lineTo(q.x, q.y) : xb.moveTo(q.x, q.y))); xb.closePath(); xb.stroke();
      const fs = Math.max(7, 7.5 * S), font = '"IBM Plex Mono", ui-monospace, Menlo, monospace';
      pts.forEach(q => {
        // petite coque blanche vue de dessus, comme le curseur d'un GPS
        const L = 6.5 * S, wd = 2.8 * S;
        xb.save(); xb.translate(q.x, q.y); xb.rotate(q.ang);
        xb.beginPath(); xb.moveTo(L, 0); xb.quadraticCurveTo(L * 0.2, -wd * 1.15, -L * 0.75, -wd * 0.8);
        xb.lineTo(-L * 0.75, wd * 0.8); xb.quadraticCurveTo(L * 0.2, wd * 1.15, L, 0); xb.closePath();
        xb.shadowColor = 'rgba(13,33,55,.95)'; xb.shadowBlur = 5; xb.fillStyle = 'rgba(255,255,255,.97)'; xb.fill(); xb.shadowBlur = 0;
        xb.restore();
        // coordonnées qui bougent un peu avec le bateau, autour du vrai lieu, et nom du lieu dessous
        const [x0, y0, x1, y1] = q.f.path, lat = q.f.lat - (y1 - y0) * q.u * 0.004, lon = q.f.lon + (x1 - x0) * q.u * 0.004;
        const coords = `${Math.abs(lat).toFixed(4)}°S  ${lon.toFixed(4)}°E`;
        xb.font = `${fs}px ${font}`; xb.textAlign = 'left'; xb.textBaseline = 'alphabetic';
        const w1 = xb.measureText(coords).width, fits = q.x + 11 * S + w1 <= W - 4;
        // près du bord droit, le texte passe au-dessus du bateau au lieu de déborder ou de toucher un autre texte
        const tx = fits ? q.x + 11 * S : W - 4 - w1, ty = fits ? q.y : q.y - 17 * S;
        xb.shadowColor = 'rgba(13,33,55,1)'; xb.shadowBlur = 5;
        for (let k = 0; k < 2; k++) {   // deux passes : ombre plus dense, lisible même sur le rose
          xb.font = `${fs}px ${font}`; xb.fillStyle = 'rgba(255,255,255,.72)'; xb.fillText(coords, tx, ty - fs * 0.35);
          xb.font = `500 ${fs}px ${font}`; xb.fillStyle = 'rgba(255,255,255,.96)'; xb.fillText(q.f.name.toUpperCase(), tx, ty + fs * 0.95);
        }
        xb.shadowBlur = 0;
      });
    }

    function frame(now) {
      if (cancelled || !(running && visible)) return;
      if (!reduce) requestAnimationFrame(frame);
      if (!box) return;
      const t = (now - t0) / 1000;
      // Sur téléphone, le navigateur peut vider le dessin quand la page passe en arrière-plan : on repose l'échelle
      // et on redessine le logo à chaque image, sinon il réapparaissait tout petit, décalé à gauche.
      scale(); drawLogo();
      xb.clearRect(0, 0, W, H);
      if (!reduce) {
        // un filet régulier de bulles + une expiration (un bouquet de bulles) toutes les 4 à 5 s
        const dt = Math.min(0.1, t - (lastT || t)); lastT = t;
        const k = showHud ? 1 : 0.5;
        if (Math.random() < dt * CFG.bubbleRate * k) spawn(t, 1);
        if (t > nextPuff) { spawn(t, Math.round(CFG.puff[0] * k)); nextPuff = t + rnd(CFG.puff[1], CFG.puff[2]); }
        B = B.filter(b => bubble(b, t));
      }
      if (showHud) fleet(reduce ? 0 : t);
    }

    function resume() { if (running && visible && box) requestAnimationFrame(frame); }
    const io = new IntersectionObserver(([e]) => { const w = visible; visible = e.isIntersecting; if (visible && !w) resume(); });
    io.observe(host);
    const onVis = () => { const w = running; running = !document.hidden; if (running && !w) resume(); };
    document.addEventListener('visibilitychange', onVis);
    let rt;
    const onResize = () => { clearTimeout(rt); rt = setTimeout(() => { if (img.complete) { build(); if (reduce) resume(); } }, 150); };
    window.addEventListener('resize', onResize);
    const onRestore = () => { if (img.complete) { build(); resume(); } };
    cl.addEventListener('contextrestored', onRestore);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!cancelled && reduce) resume(); });
    return () => {
      cancelled = true; running = false;
      io.disconnect(); clearTimeout(rt);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('resize', onResize);
      cl.removeEventListener('contextrestored', onRestore);
    };
  }, []);

  return (
    <div className={`${styles.wrap} ${showHud ? '' : styles.compact} ${className}`} ref={hostRef} role="img" aria-label="Whale Diving">
      <canvas ref={logoRef} className={styles.canvas} aria-hidden="true" />
      <canvas ref={fxRef} className={styles.canvas} aria-hidden="true" />
    </div>
  );
}
