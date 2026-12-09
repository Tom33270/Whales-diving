// Page boutique (t-shirts et casquettes), reprise de la démo validée par Paco le 07-08/12/2026.
// Carrousel 3D de produits détourés, fiche produit, commande sur WhatsApp, logo animé avec liseré blanc.
// Le code est volontairement le même que la démo (DOM direct) : tout est démonté en quittant la page.
export const MARKUP = '<section class="wd" aria-label="Boutique">\n  <canvas class="wd-logo" id="lg" role="img" aria-label="Logo Whale Diving"></canvas>\n  <h1 class="wd-t">Diving Shop</h1>\n  <p class="wd-lab">Retrait au club<small>Port de Saint-Gilles-les-Bains</small></p>\n  <div class="wd-stagewrap"><div class="wd-stage" id="stage"></div><div class="hint" id="hint" aria-hidden="true"><img class="tail" src="/boutique/hint-caudale.png" alt=""><i class="ring"></i><i class="drop l"></i><i class="drop r"></i></div></div>\n  <div class="wd-cap" id="cap" aria-live="polite"><div class="wd-br"></div><div class="wd-nm"></div><div class="wd-pr"></div></div>\n  <p class="wd-hint">Fais glisser, touche un produit pour le voir en détail.</p>\n</section>\n<button class="cartbtn" id="cartBtn" type="button" aria-label="Voir le panier"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2.5l2.2 11h10.6l2-8H6.3"/><circle cx="9.5" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/></svg><b id="cartN">0</b></button>\n<div class="sheet" id="cartSheet" role="dialog" aria-modal="true" aria-labelledby="cartT"><div class="card cart">\n  <button class="back" id="cartClose" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>Retour au shop</button>\n  <div><h2 id="cartT">Ton panier</h2><div id="cartList"></div>\n  <div id="cartRest"><h3 class="ct">Retrait ou envoi</h3>\n  <div class="opts" id="sShip"><button data-s="retrait" type="button">Retrait au club · gratuit</button><button data-s="envoi" type="button">Envoi à La Réunion</button></div>\n  <p class="shipnote" id="sShipNote"></p>\n  <div class="tot" id="cartTot"></div>\n  <a class="order" id="sOrder" href="#" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3 1.8.8 2.5.8 3.4.7.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.5-.3z"/></svg>Commander sur WhatsApp</a>\n  <p class="legal">Tu envoies ta commande à Paco sur WhatsApp, il te confirme le paiement et le retrait ou l\'envoi.</p></div></div>\n</div></div>\n<div class="zoom" id="zoom" role="dialog" aria-modal="true" aria-label="Image en grand"><button id="zoomClose" type="button" aria-label="Fermer">×</button><img id="zoomImg" alt=""></div>\n<footer class="foot"><span>Droit de rétractation : 14 jours</span></footer>\n\n<div class="sheet" id="sheet" role="dialog" aria-modal="true" aria-labelledby="sName">\n  <div class="card">\n    <button class="back" id="close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>Retour au shop</button>\n    <div><div class="ph" id="sPh"><img id="sImg" alt="" draggable="false"><div class="dots" id="sDots"></div><span class="zoomhint" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M10.5 7.5v6M7.5 10.5h6"/></svg></span></div><div class="views" id="sViews"></div></div>\n    <div>\n      <h2 id="sName"></h2>\n      <p class="d" id="sDesc"></p>\n      <p class="pr" id="sPrice"></p>\n      <div class="opts" id="sOpts"></div>\n      <p class="shipline">Retrait gratuit au club, ou envoi à La Réunion dès 9 €.</p>\n      <button class="order" id="sAdd" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2.5l2.2 11h10.6l2-8H6.3"/><circle cx="9.5" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/></svg><span>Ajouter au panier</span></button>\n      <p class="legal" id="sLegal"></p>\n      <div class="spec" id="sSpec"></div>\n    </div>\n  </div>\n</div>';

// Textes de la boutique en anglais et en espagnol (08-09/12/2026). Clé = texte français.
export function markupFor(lang) {
  const TR = SHOP_TR[lang];
  if (!TR) return MARKUP;
  let m = MARKUP;
  for (const k of MARKUP_KEYS) if (TR[k]) m = m.split(k).join(TR[k]);
  return m;
}
const MARKUP_KEYS = ['Retrait au club · gratuit', 'Envoi à La Réunion', 'Retrait au club', 'Port de Saint-Gilles-les-Bains', 'Fais glisser, touche un produit pour le voir en détail.', 'Voir le panier', 'Retour au shop', 'Ton panier', 'Retrait ou envoi', 'Commander sur WhatsApp', 'Tu envoies ta commande à Paco sur WhatsApp, il te confirme le paiement et le retrait ou l\'envoi.', 'Image en grand', 'Fermer', 'Droit de rétractation : 14 jours', 'Retrait gratuit au club, ou envoi à La Réunion dès 9 €.', 'Ajouter au panier', 'aria-label="Boutique"'];

export const CSS = '.wdshop{color-scheme:dark;--bg:#061F37;--ink:#fff;--soft:#9fb6cc;--rose:#EE2E60}\n.wdshop,.wdshop *{box-sizing:border-box;margin:0;padding:0;min-width:0}\n.wdshop{background:var(--bg);color:var(--ink);font:16px/1.55 var(--font-body);overflow-x:clip}\n.wdshop .wd{position:relative;max-width:1100px;margin:0 auto;padding:40px 0 34px;overflow:hidden;\n  background:transparent}\n.wdshop .wd-logo{display:block;width:min(520px,88vw);aspect-ratio:1.5/1.32;margin:-10px auto -6px}\n.wdshop .wd-t{text-align:center;font:400 clamp(34px,6vw,48px)/1.05 var(--font-display);letter-spacing:.06em;margin-top:12px}\n.wdshop .wd-lab small{display:block;font-size:11px;opacity:.8;letter-spacing:.04em}\n.wdshop .wd-lab{text-align:center;font-size:14px;color:var(--soft);margin-top:4px}\n.wdshop .wd-stagewrap{position:relative}\n.wdshop .hint{position:absolute;left:50%;top:56%;width:88px;height:88px;margin-left:-44px;pointer-events:none;z-index:200;animation:wdHand 3.6s ease-in-out infinite;transition:opacity .4s}\n.wdshop .hint .tail{position:absolute;left:4px;top:0;width:64px;height:auto;transform-origin:50% 95%;animation:wdSlap 3.6s ease-in-out infinite;filter:drop-shadow(0 6px 8px rgba(0,0,0,.45))}\n.wdshop .hint .ring{position:absolute;left:6px;top:52px;width:60px;height:16px;border-radius:50%;border:2.5px solid #3fd6d6;box-shadow:0 0 0 1px rgba(6,31,55,.35),inset 0 0 0 1px rgba(6,31,55,.35);opacity:0;animation:wdTap 3.6s ease-out infinite}\n.wdshop .hint .drop{position:absolute;top:50px;width:5px;height:7px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:#3fd6d6;box-shadow:0 0 0 1px rgba(6,31,55,.4);opacity:0;animation:wdDropL 3.6s ease-out infinite}\n.wdshop .hint .drop.r{animation-name:wdDropR}\n.wdshop .hint .drop.l{left:20px}\n.wdshop .hint .drop.r{left:46px}\n.wdshop .hint.off{opacity:0}\n@keyframes wdHand{0%,8%{transform:translateX(0)}28%{transform:translateX(-70px)}50%{transform:translateX(70px)}66%,100%{transform:translateX(0)}}\n@keyframes wdSlap{0%{transform:rotate(0)}18%{transform:rotate(-8deg)}28%{transform:rotate(6deg)}39%{transform:rotate(-6deg)}50%{transform:rotate(8deg)}60%{transform:rotate(0)}66%{transform:translateY(0) rotate(0)}72%{transform:translateY(-14px) rotate(-14deg)}77%{transform:translateY(8px) rotate(10deg) scaleY(.92)}82%{transform:translateY(4px) rotate(0)}90%,100%{transform:translateY(0) rotate(0)}}\n@keyframes wdTap{0%,76%{opacity:0;transform:scale(.3)}80%{opacity:.95;transform:scale(.8)}96%,100%{opacity:0;transform:scale(1.7)}}\n@keyframes wdDropL{0%,76%{opacity:0;transform:translate(0,0)}79%{opacity:1;transform:translate(-6px,-16px)}88%{opacity:.8;transform:translate(-14px,-6px)}94%,100%{opacity:0;transform:translate(-18px,8px)}}\n@keyframes wdDropR{0%,76%{opacity:0;transform:translate(0,0)}79%{opacity:1;transform:translate(6px,-18px)}88%{opacity:.8;transform:translate(14px,-8px)}94%,100%{opacity:0;transform:translate(18px,8px)}}\n@media(prefers-reduced-motion:reduce){.wdshop .hint,.wdshop .hint .tail,.wdshop .hint .ring,.wdshop .hint .drop{animation:none}\n}\n.wdshop .wd-stage{position:relative;height:480px;background:radial-gradient(ellipse 55% 60% at 50% 55%,rgba(120,170,215,.22),rgba(120,170,215,0) 70%);perspective:1200px;margin-top:6px;touch-action:pan-y;user-select:none}\n.wdshop .wd-it{position:absolute;left:50%;top:44px;width:305px;height:403px;margin-left:-152px;cursor:url(/boutique/curseur-caudale.png) 16 16,pointer;transform-style:preserve-3d;}\n.wdshop .wd-it img{width:100%;height:100%;object-fit:contain;object-position:50% 100%;display:block;pointer-events:none;filter:drop-shadow(0 16px 18px rgba(0,0,0,.45))}\n.wdshop .wd-it::after{content:"";position:absolute;left:12%;right:12%;bottom:-16px;height:20px;border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.55),rgba(0,0,0,0) 70%);transform:translateZ(-1px)}\n.wdshop .wd-it.cap img{object-position:50% 50%;transform:scale(1.22)}\n.wdshop .wd-it.cap::after{bottom:17%}\n.wdshop .wd-it.pl{width:337px;height:449px;margin-left:-168px;top:15px}\n.wdshop .wd-it.pl.land{width:449px;height:337px;margin-left:-224px;top:70px}\n.wdshop .wd-it.pl img{filter:drop-shadow(0 18px 22px rgba(0,0,0,.55))}\n.wdshop .wd-it .promo{position:absolute;right:8%;top:6%;background:var(--rose);color:#fff;font:700 12px var(--font-body);padding:4px 9px;border-radius:99px}\n.wdshop .wd-cap{text-align:center;min-height:96px;transition:opacity .5s;padding:0 16px}\n.wdshop .wd-br{font-size:13px;color:var(--soft);letter-spacing:.08em}\n.wdshop .wd-nm{font:400 30px/1.1 var(--font-display);letter-spacing:.04em;margin-top:4px}\n.wdshop .wd-pr{font:700 18px var(--font-body);color:var(--rose);margin-top:2px;white-space:nowrap}\n.wdshop .wd-nm s{font:500 15px var(--font-body);color:var(--soft);margin-left:6px}\n.wdshop .wd-hint{text-align:center;font-size:13px;color:var(--soft);margin-top:6px}\n.wdshop .sheet{position:fixed;inset:0;background:rgba(2,12,22,.72);display:none;align-items:center;justify-content:center;z-index:9;padding:16px}\n.wdshop .sheet.on{display:flex}\n.wdshop .card{background:#0a2a47;border:1px solid #1d4a70;color:var(--ink);width:min(760px,100%);max-height:calc(100vh - 32px);overflow:auto;border-radius:20px;padding:26px;display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:26px;box-shadow:0 24px 70px rgba(6,31,55,.35);position:relative}\n.wdshop .ph{background:radial-gradient(ellipse at 50% 45%,#1d5283,#0d3152 75%);border-radius:16px;aspect-ratio:4/5;overflow:hidden}\n.wdshop .ph img{width:100%;height:100%;object-fit:contain;padding:8%;display:block}\n.wdshop .ph img.worn,.wdshop .ph img.wall{object-fit:cover;padding:0}\n.wdshop .card.pl .ph img{padding:3%}\n.wdshop .card.pl .ph img.wall{padding:0}\n@media(min-width:721px){.wdshop .card.pl{grid-template-columns:minmax(0,380px) minmax(0,1fr)}\n}\n.wdshop .zoomhint{position:absolute;right:10px;top:10px;width:34px;height:34px;border-radius:50%;background:rgba(6,31,55,.7);display:grid;place-items:center;pointer-events:none}\n.wdshop .zoomhint svg{width:18px;height:18px}\n.wdshop .zoom{position:fixed;inset:0;z-index:20;background:#020c16;display:none;overflow:auto;touch-action:pinch-zoom pan-x pan-y}\n.wdshop .zoom.on{display:block}\n.wdshop .zoom img{display:block;width:100%;min-height:100%;object-fit:contain}\n.wdshop .zoom button{position:fixed;right:14px;top:14px;width:46px;height:46px;border-radius:50%;border:0;background:#0a2a47;color:#fff;font-size:24px;cursor:pointer;z-index:2}\n.wdshop .ph img.art{padding:7%;filter:drop-shadow(0 10px 18px rgba(0,0,0,.45))}\n.wdshop .ph{position:relative;touch-action:pan-y;cursor:grab;user-select:none}\n.wdshop .ph img.inR{animation:wdInR .35s ease}\n.wdshop .ph img.inL{animation:wdInL .35s ease}\n@keyframes wdInR{from{transform:translateX(40%);opacity:0}}\n@keyframes wdInL{from{transform:translateX(-40%);opacity:0}}\n.wdshop .dots{position:absolute;left:0;right:0;bottom:10px;display:flex;justify-content:center;gap:6px;pointer-events:none}\n.wdshop .dots i{width:8px;height:8px;border-radius:50%;background:#3a6488}\n.wdshop .dots i.on{background:var(--rose)}\n.wdshop .views,.wdshop .opts{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}\n.wdshop .views button,.wdshop .opts button{min-height:40px;padding:0 14px;border-radius:99px;border:1.5px solid #3a6488;background:transparent;color:var(--ink);font:600 14px var(--font-body);cursor:pointer}\n.wdshop .views button[aria-pressed=true],.wdshop .opts button[aria-pressed=true]{border-color:var(--rose);background:#EE2E6033}\n.wdshop .card h2{font:400 36px/1.05 var(--font-display);letter-spacing:.03em;padding-right:44px}\n.wdshop .card .d{color:var(--soft);margin-top:6px}\n.wdshop .card .pr{font:700 24px var(--font-body);margin-top:10px;white-space:nowrap}\n.wdshop .card .pr s{font-weight:500;font-size:16px;color:var(--soft);margin-left:6px}\n.wdshop .ship{margin-top:14px;padding-top:12px;border-top:1px solid #1f4568}\n.wdshop .ship .opts{margin-top:0}\n.wdshop .shipnote{font:500 13px var(--font-body);color:var(--soft);margin:10px 0 0;line-height:1.45}\n.wdshop .shipnote b{color:var(--ink);font-weight:600}\n.wdshop .shipnote .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:8px 0}\n.wdshop .shipnote .grid span{background:#0a2a47;border:1px solid #1f4568;border-radius:10px;padding:7px 4px;text-align:center;color:var(--ink);font:700 16px var(--font-body)}\n.wdshop .shipnote .grid em{display:block;font:500 11.5px var(--font-body);font-style:normal;color:var(--soft);margin-bottom:2px}\n.wdshop .card .pr small{font-size:15px;color:var(--soft);font-weight:500}\n.wdshop .order{display:inline-flex;align-items:center;gap:10px;margin-top:16px;background:var(--rose);color:#fff;text-decoration:none;font:700 16px var(--font-body);min-height:50px;padding:0 22px;border-radius:99px}\n.wdshop .order svg{width:20px;height:20px}\n.wdshop button.order{border:0;cursor:pointer}\n.wdshop .order.added{background:#1f8a6a}\n.wdshop .soon.soon.soon{color:var(--rose);font-weight:600;font-size:inherit}\n.wdshop .shipline{font:500 13px var(--font-body);color:var(--soft);margin:12px 0 0}\n.wdshop .cartbtn{position:fixed;right:16px;bottom:16px;z-index:8;width:58px;height:58px;border-radius:50%;border:0;background:var(--rose);color:#fff;display:none;place-items:center;box-shadow:0 10px 24px rgba(0,0,0,.45);cursor:pointer}\n.wdshop .cartbtn.on{display:grid}\n.wdshop .cartbtn svg{width:26px;height:26px}\n.wdshop .cartbtn b{position:absolute;right:-2px;top:-2px;min-width:22px;height:22px;border-radius:11px;background:#fff;color:#061F37;font:800 13px/22px var(--font-body);padding:0 5px}\n.wdshop .cartbtn.pop{animation:wdPop .4s ease}\n@keyframes wdPop{50%{transform:scale(1.18)}}\n.wdshop .card.cart{grid-template-columns:minmax(0,1fr);width:min(520px,100%)}\n.wdshop .card.cart h2{margin:6px 0 10px}\n.wdshop .ct{font:700 15px var(--font-body);margin:18px 0 8px}\n.wdshop .cl{display:grid;grid-template-columns:56px 1fr auto;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid #1f4568}\n.wdshop .cl img{width:56px;height:56px;object-fit:contain;background:#0d3152;border-radius:10px}\n.wdshop .cl b{display:block;font:700 15px var(--font-body)}\n.wdshop .cl small{color:var(--soft);font:500 13px var(--font-body)}\n.wdshop .cl .rm{background:none;border:0;color:var(--soft);font:600 13px var(--font-body);text-decoration:underline;cursor:pointer;padding:4px 0 0}\n.wdshop .cl .p{font:700 16px var(--font-body)}\n.wdshop .tot{margin-top:14px;font:500 15px var(--font-body);color:var(--soft)}\n.wdshop .tot div{display:flex;justify-content:space-between;padding:3px 0}\n.wdshop .tot .g{color:var(--ink);font:800 20px var(--font-body);border-top:1px solid #1f4568;margin-top:6px;padding-top:8px}\n.wdshop .empty{color:var(--soft);font:500 15px var(--font-body);margin:10px 0}\n.wdshop .legal{margin-top:10px;font-size:12px;line-height:1.5;color:var(--soft)}\n.wdshop .foot{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 10px;padding:8px 16px 30px;font-size:12px;color:var(--soft);text-align:center}\n.wdshop .foot a{color:#fff}\n.wdshop .spec{margin-top:18px;background:#0d3152;border:1px solid #1d4a70;border-radius:14px;padding:14px}\n.wdshop .spec h3{font:400 20px var(--font-display);letter-spacing:.04em;margin-bottom:10px}\n.wdshop .tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:8px}\n.wdshop .tile{background:#123a5e;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:2px}\n.wdshop .tile svg{width:28px;height:28px;color:var(--rose);margin-bottom:4px}\n.wdshop .tile b{font:700 15px/1.15 var(--font-body);color:var(--ink)}\n.wdshop .tile small{font-size:12px;line-height:1.3;color:var(--soft)}\n.wdshop .gauge{background:#123a5e;border-radius:12px;padding:10px 12px;margin-bottom:8px}\n.wdshop .gauge .t{display:flex;justify-content:space-between;font-size:12px;color:var(--soft)}\n.wdshop .gauge .bar{position:relative;height:10px;border-radius:99px;margin:8px 0 22px;background:linear-gradient(90deg,#3a6488,#e8f1f8)}\n.wdshop .gauge .tk{position:absolute;top:-4px;width:2px;height:18px;background:#9fb6cc}\n.wdshop .gauge .tk span{position:absolute;top:20px;left:50%;transform:translateX(-50%);font:600 11px var(--font-body);white-space:nowrap;color:var(--ink)}\n.wdshop .gauge .tk.on{background:var(--rose);width:4px}\n.wdshop .gauge .tk.on span{color:var(--rose)}\n.wdshop .gauge .q{font:700 14px var(--font-body);color:var(--ink)}\n.wdshop .gauge .q em{font-style:normal;color:var(--rose)}\n.wdshop .back{grid-column:1/-1;position:sticky;top:-26px;z-index:3;justify-self:start;display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:0 16px 0 10px;margin:-6px 0 -10px -6px;border:1.5px solid #3a6488;border-radius:99px;background:#0a2a47;color:#fff;font:700 15px var(--font-body);cursor:pointer;box-shadow:0 6px 16px rgba(0,0,0,.35)}\n.wdshop .back svg{width:20px;height:20px}\n.wdshop .brands{display:flex;gap:10px;align-items:center;margin:-2px 0 10px}\n.wdshop .brands img{height:46px;width:auto}\n.wdshop .x{position:absolute;right:12px;top:10px;width:44px;height:44px;border:0;border-radius:50%;background:#123a5e;color:var(--ink);font-size:22px;cursor:pointer}\n.wdshop button:focus-visible,.wdshop a:focus-visible{outline:3px solid var(--rose);outline-offset:3px}\n.wdshop .note{text-align:center;color:var(--soft);font-size:13px;padding:18px 16px 28px}\n@media(max-width:600px){.wdshop .wd-stage{height:390px}\n.wdshop .wd-it{top:39px}\n.wdshop .wd-it{width:232px;height:311px;margin-left:-116px}\n.wdshop .wd-it.pl{width:259px;height:344px;margin-left:-129px;top:13px}\n.wdshop .wd-it.pl.land{width:330px;height:245px;margin-left:-165px;top:62px}\n.wdshop .card{grid-template-columns:minmax(0,1fr);padding:20px}\n.wdshop .ph{max-width:300px;margin:0 auto;width:100%}\n.wdshop .card.pl .ph{max-width:none}\n.wdshop .tiles{grid-template-columns:1fr 1fr}\n.wdshop .back{top:-20px}\n}\n@media(prefers-reduced-motion:reduce){.wdshop .wd-cap{transition:none}\n}\n.wdshop{min-height:100vh;padding-top:84px}\n.wdshop .sheet{z-index:300}\n.wdshop .zoom{z-index:400}\n.wdshop .cartbtn{z-index:150}\n\n/* Planches pas encore en vente : image et nom floutés (Paco, 09/12) */\n.wdshop .wd-it.soon img{filter:blur(14px) drop-shadow(0 18px 22px rgba(0,0,0,.55))}\n.wdshop .flou,.wdshop .card.soon #sName,.wdshop .card.soon #sDesc{filter:blur(7px);user-select:none}\n.wdshop .card.soon #sImg{filter:blur(16px)}\n.wdshop .card.soon .zoomhint{display:none}\n.wdshop .card.soon .ph{cursor:default}\n';

export function initShop(lang = 'fr') {
  const TR = SHOP_TR[lang] || {}; const tr = s => (TR[s] !== undefined ? TR[s] : s);
  let dead = false; const offs = [];
  const on = (t, e, f, o) => { t.addEventListener(e, f, o); offs.push(() => t.removeEventListener(e, f, o)); };
  const raf = f => { if (!dead) requestAnimationFrame(f); };

// images du zoom (avec filigrane) : pl1-zoom-v1.webp pl2-zoom-v1.webp pl3-zoom-v1.webp pl4-zoom-v1.webp pl5-zoom-v1.webp pl6-zoom-v1.webp pl7-zoom-v1.webp

{
const WA = '262693873336';
const I = {
 kg:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 7a3 3 0 1 1 6 0"/><path d="M6.5 9h11l1.8 11H4.7z"/><path d="M10 15h4"/></svg>',
 coton:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8" r="3.2"/><circle cx="8" cy="12" r="3.2"/><circle cx="16" cy="12" r="3.2"/><path d="M12 15.5V21M9 21h6"/></svg>',
 fil:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 6c4 0 4 4 8 4s4-4 8-4"/><path d="M4 12c4 0 4 4 8 4s4-4 8-4"/><path d="M4 18c4 0 4 2 8 2"/></svg>',
 tee:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M9 3c.5 1.6 1.6 2.4 3 2.4S14.5 4.6 15 3l5 2.6-1.8 4-2.2-.9V21H8V8.7l-2.2.9L4 5.6z"/></svg>',
 print:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s5 5.6 5 9.5a5 5 0 0 1-10 0C7 8.6 12 3 12 3z"/><path d="M10 13.5a2 2 0 0 0 2 2"/></svg>',
 wash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6l2 13h14l2-13"/><path d="M3 9c1.5 1 3 1 4.5 0s3-1 4.5 0 3 1 4.5 0 3-1 4.5 0"/><text x="12" y="17.5" text-anchor="middle" font-size="6.5" font-family="Inter,sans-serif" font-weight="700" fill="currentColor" stroke="none">30</text></svg>',
 regle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="8" width="19" height="8" rx="1.5"/><path d="M6 8v3M9.5 8v4M13 8v3M16.5 8v4"/></svg>',
 snap:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16"/><path d="M7 9l-3 3 3 3M17 9l3 3-3 3"/></svg>',
 filet:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="8.5"/><path d="M5 8.5l14 7M5 15.5l14-7M12 3.5v17"/></svg>',
 badge:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5" stroke-dasharray="2.2 1.8"/><path d="M8 13.5c1.6-.3 2.8-1.6 4-4 1.2 2.4 2.4 3.7 4 4M12 9.5V16"/></svg>',
 cap:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 15a8 8 0 0 1 16 0z"/><path d="M4 15h11c3 0 5.5.8 6 2H6"/></svg>'
};
const CAP = {legal:'Composition : 74 % polyester, 26 % coton. Entretien : à la main, eau tiède, ne pas passer en machine ni au sèche-linge.', title:'La casquette', logos:[['/boutique/flexfit-original.png','Flexfit, the original'],['/boutique/flexfit-110.png','Flexfit Tech 110']], tiles:[
 ['cap','Flexfit 110®','Trucker, devant rigide'],
 ['snap','Taille unique','Réglable, 52 à 62 cm'],
 ['filet','Filet arrière','Aéré au soleil'],
 ['badge','Écusson brodé','Whale Diving']]};
const TEE = {legal:'Composition : 100 % coton semi-peigné Ringspun, jersey 190 g/m². Entretien : 30 °C à l\'envers, pas de sèche-linge, repassage sur l\'envers.', title:'Le t-shirt · SOL\'S Imperial', gauge:{value:190, ticks:[[150,'Regent 150'],[190,'Imperial 190']]}, tiles:[
 ['coton','100 % coton','Doux et respirant'],
 ['fil','Fil Ringspun','Semi-peigné : plus lisse, plus solide'],
 ['tee','Col rond','Jersey, coupe classique'],
 ['print','Imprimé','Logo côté cœur + grand visuel dos'],
 ['regle','S à XL','Tailles à confirmer'],
 ['wash','30 °C','À l\'envers, sans sèche-linge']]};
const PL = {legal:'Affiche imprimée à la demande, vendue sans cadre. Papier et délai d\'impression à confirmer.', title:'La planche', tiles:[
 ['regle','A4 · A3 · A2','Formats prévus'],
 ['print','Imprimée à la demande','Rien en stock, zéro gâchis'],
 ['badge','Création Whale Diving','Annotée et mise en page par Paco'],
 ['fil','Planche ancienne','Gravure retravaillée et annotée']]};
const PL7 = {legal:'Affiche imprimée à la demande, vendue sans cadre. Papier et délai d\'impression à confirmer.', title:'La planche', tiles:[
 ['regle','A4 · A3 · A2','Formats prévus'],
 ['print','Imprimée à la demande','Rien en stock, zéro gâchis'],
 ['badge','Création Whale Diving','Annotée et mise en page par Paco'],
 ['fil','Le dessin du club','Celui du t-shirt Caudale Encyclopédie']]};
const P = [
  {brand:'T-shirt', name:'Caudale Encyclopédie', desc:'Blanc, logo côté cœur, planche baleine au dos', price:'29 €', img:'/boutique/t1-back.webp', photos:{Dos:'/boutique/t1-back.webp', Devant:'/boutique/t1-front.webp', Dessin:'/boutique/dessin-planche.webp'}, opts:['S','M','L','XL'], spec:TEE},
  {brand:'Casquette trucker', name:'Caudale rose', desc:'Noire, filet à l\'arrière, écusson brodé', price:'39 €', img:'/boutique/cq-rose.webp', photos:{Face:'/boutique/cq-rose.webp', 'Porté':'/boutique/porte-cq-rose.webp'}, opts:[], spec:CAP},
  {brand:'T-shirt', name:'Megaptera', desc:'Blanc, logo côté cœur, Megaptera « Île de la Réunion » au dos', price:'29 €', img:'/boutique/t2-back.webp', photos:{Dos:'/boutique/t2-back.webp', Devant:'/boutique/t2-front.webp', Dessin:'/boutique/dessin-megaptera.webp'}, opts:['S','M','L','XL'], spec:TEE},
  {brand:'Casquette trucker', name:'Caudale bleue', desc:'Noire, filet à l\'arrière, écusson brodé', price:'39 €', img:'/boutique/cq-jaune.webp', photos:{Face:'/boutique/cq-jaune.webp', 'Porté':'/boutique/porte-cq-jaune.webp'}, opts:[], spec:CAP},
  {brand:'Planche', name:'Megaptera novaeangliae', desc:'La baleine à bosse du t-shirt Caudale Encyclopédie, blanc sur fond noir', soon:true, price:'dès 19 €', prices:{A4:'19 €',A3:'35 €',A2:'69 €'}, img:'/boutique/pl7-cadre-v4.webp', photos:{'Encadré':'/boutique/pl7-cadre-v4.webp', 'Au mur':'/boutique/pl7-mur-v4.webp', 'Affiche':'/boutique/pl7-affiche-v6.webp'}, opts:['A4','A3','A2'], optLabel:'format', spec:PL7},
  {brand:'Planche', name:'Exocoetus volitans', desc:'Le poisson volant, blanc sur fond noir', soon:true, price:'dès 15 €', prices:{A4:'15 €',A3:'25 €',A2:'49 €'}, img:'/boutique/pl1-cadre-v3.webp', photos:{'Encadré':'/boutique/pl1-cadre-v3.webp', 'Au mur':'/boutique/pl1-mur-v3.webp', 'Affiche':'/boutique/pl1-affiche-v6.webp'}, opts:['A4','A3','A2'], optLabel:'format', spec:PL},
  {brand:'Planche', name:'Antennarius commerson', desc:'L\'antennaire géant, en couleurs sur fond crème', soon:true, price:'dès 15 €', prices:{A4:'15 €',A3:'25 €',A2:'49 €'}, img:'/boutique/pl2-cadre-v3.webp', photos:{'Encadré':'/boutique/pl2-cadre-v3.webp', 'Au mur':'/boutique/pl2-mur-v3.webp', 'Affiche':'/boutique/pl2-affiche-v6.webp'}, opts:['A4','A3','A2'], optLabel:'format', spec:PL},
  {brand:'Planche', name:'Nautilus pompilius', desc:'Le nautile, sépia sur papier ancien', soon:true, price:'dès 15 €', prices:{A4:'15 €',A3:'25 €',A2:'49 €'}, img:'/boutique/pl3-cadre-v3.webp', photos:{'Encadré':'/boutique/pl3-cadre-v3.webp', 'Au mur':'/boutique/pl3-mur-v3.webp', 'Affiche':'/boutique/pl3-affiche-v6.webp'}, opts:['A4','A3','A2'], optLabel:'format', spec:PL},
  {brand:'Planche', name:'Rhizoprionodon acutus', desc:'Le requin à museau pointu, planche en largeur, blanc sur fond noir', soon:true, land:true, price:'dès 15 €', prices:{A4:'15 €',A3:'25 €',A2:'49 €'}, img:'/boutique/pl4-cadre-v3.webp', photos:{'Encadré':'/boutique/pl4-cadre-v3.webp', 'Au mur':'/boutique/pl4-mur-v3.webp', 'Affiche':'/boutique/pl4-affiche-v6.webp'}, opts:['A4','A3','A2'], optLabel:'format', spec:PL},
  {brand:'Planche', name:'Physalia physalis', desc:'La galère portugaise, bleu sur fond crème', soon:true, price:'dès 15 €', prices:{A4:'15 €',A3:'25 €',A2:'49 €'}, img:'/boutique/pl5-cadre-v3.webp', photos:{'Encadré':'/boutique/pl5-cadre-v3.webp', 'Au mur':'/boutique/pl5-mur-v3.webp', 'Affiche':'/boutique/pl5-affiche-v6.webp'}, opts:['A4','A3','A2'], optLabel:'format', spec:PL},
  {brand:'Planche', name:'Lysiosquilla maculata', desc:'La squille tigrée, en couleurs sur fond crème', soon:true, price:'dès 15 €', prices:{A4:'15 €',A3:'25 €',A2:'49 €'}, img:'/boutique/pl6-cadre-v3.webp', photos:{'Encadré':'/boutique/pl6-cadre-v3.webp', 'Au mur':'/boutique/pl6-mur-v3.webp', 'Affiche':'/boutique/pl6-affiche-v6.webp'}, opts:['A4','A3','A2'], optLabel:'format', spec:PL}
];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const stage = document.getElementById('stage'), cap = document.getElementById('cap');
const L = P.concat(P), N = L.length; // liste doublée pour un tour continu
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let drag = false, moved = false, sx = 0, sp0 = 0;
const els = L.map(p => {
  const d = document.createElement('div'); d.className = 'wd-it' + (p.brand.startsWith('Casquette') ? ' cap' : '') + (p.brand === 'Planche' ? ' pl' : '') + (p.land ? ' land' : '') + (p.soon ? ' soon' : ''); d.tabIndex = -1;
  d.innerHTML = `<img alt="${esc(tr(p.brand)+' '+p.name)}" src="${esc(p.img)}">${p.promo?'<span class="promo">Promo</span>':''}`;
  d.addEventListener('click', () => { if (!moved) open(p); });
  stage.appendChild(d); return d;
});
let pos = 0, target = 0, paused = false, last = performance.now(), timer = 0;
const STEP = 3200; // ms entre deux produits
const wrap = x => { x = ((x % N) + N) % N; return x > N/2 ? x - N : x; };
const priceHtml = p => p.soon ? `<small class="soon">${tr('Bientôt disponible')}</small>` : p.price ? `${esc(tr(p.price))}${p.old?` <s>${esc(p.old)}</s>`:''}` : `<small>${tr('prix à confirmer')}</small>`;
let shown = -1;
function render(){
  const w = stage.clientWidth, sp = Math.min(260, w * 0.3);
  els.forEach((e,i) => {
    const o = wrap(i - pos), a = Math.abs(o);
    const x = o*sp, z = -a*220, ry = Math.max(-1, Math.min(1, o)) * -38, s = (1 + 0.22*Math.max(0, 1-a) - Math.min(a,2)*0.07) / 1.22;
    e.style.transform = `translateX(${x}px) translateZ(${z}px) rotateY(${ry}deg) scale(${s})`;
    e.style.opacity = Math.max(0, 1 - Math.max(0, a-1)*1.1).toFixed(3);
    e.style.zIndex = 100 - Math.round(a*10);
    e.style.pointerEvents = a < 1.6 ? 'auto' : 'none';
  });
  const k = ((Math.round(pos) % N) + N) % N;
  cap.style.opacity = Math.max(0, 1 - Math.abs(pos - Math.round(pos))*4);
  if (k !== shown){ shown = k; const c = L[k];
    cap.children[0].textContent = tr(c.brand);
    cap.children[1].textContent = c.name; cap.children[1].classList.toggle('flou', !!c.soon); cap.children[2].innerHTML = priceHtml(c); }
}
function tick(t){
  const dt = t - last; last = t;
  if (!paused && !drag && !reduce){ timer += dt; if (timer > STEP){ timer = 0; target += 1; } }
  if (!drag) pos += (target - pos) * Math.min(1, dt/260); // glissement doux
  render(); raf(tick);
}
// petite main qui montre le geste ; elle disparaît au premier toucher et ne revient plus ensuite
(() => { const h = document.getElementById('hint'); let seen = false; try { seen = localStorage.getItem('wd-shop-hint') === '1'; } catch (e) {}
  if (seen) { h.remove(); return; }
  const gone = () => { h.classList.add('off'); setTimeout(() => h.remove(), 450); try { localStorage.setItem('wd-shop-hint', '1'); } catch (e) {} };
  stage.addEventListener('pointerdown', gone, { once: true }); })();
stage.addEventListener('mouseenter', () => paused = true);
stage.addEventListener('mouseleave', () => paused = false);
stage.addEventListener('pointerdown', e => { drag = true; moved = false; sx = e.clientX; sp0 = pos; });
on(window,'pointermove', e => { if (!drag) return; const d = (e.clientX - sx) / Math.min(260, stage.clientWidth*.3); if (Math.abs(d) > .05) moved = true; pos = sp0 - d; });
on(window,'pointerup', () => { if (!drag) return; drag = false; target = Math.round(pos); timer = 0; });
on(document,'keydown', e => {
  if (sheet.classList.contains('on')){ if (e.key === 'Escape') shut(); if (e.key === 'ArrowRight') stepView(1); if (e.key === 'ArrowLeft') stepView(-1); return; }
  if (e.key === 'ArrowRight'){ target = Math.round(target) + 1; timer = 0; }
  if (e.key === 'ArrowLeft'){ target = Math.round(target) - 1; timer = 0; }
  if (e.key === 'Enter'){ open(L[shown]); }
});
// fiche produit
const sheet = document.getElementById('sheet'), sImg = document.getElementById('sImg');
let cur = null, view = '', size = '';
function setView(v, dir){ view = v; sImg.src = cur.photos[v]; sImg.alt = tr(cur.brand)+' '+cur.name+', '+tr(v); sImg.classList.toggle('worn', v === 'Porté'); sImg.classList.toggle('art', v === 'Dessin' || v === 'Affiche'); sImg.classList.toggle('wall', v === 'Au mur');
  sImg.classList.remove('inR','inL'); if (dir){ void sImg.offsetWidth; sImg.classList.add(dir > 0 ? 'inR' : 'inL'); }
  const keys = Object.keys(cur.photos);
  document.getElementById('sDots').innerHTML = keys.length > 1 ? keys.map(k => `<i class="${k===v?'on':''}"></i>`).join('') : '';
  document.querySelectorAll('#sViews button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); }
function stepView(d){ const keys = Object.keys(cur.photos); if (keys.length < 2) return;
  const i = (keys.indexOf(view) + d + keys.length) % keys.length; setView(keys[i], d); }
(() => { const ph = document.getElementById('sPh'); let x0 = null;
  ph.addEventListener('pointerdown', e => { x0 = e.clientX; });
  ph.addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 35) stepView(dx < 0 ? 1 : -1); else if (Math.abs(dx) < 8) openZoom(); });
  ph.addEventListener('pointercancel', () => x0 = null); })();
let ship = 'retrait';
const eur = t => parseFloat(String(t).replace(',', '.').replace(/[^0-9.]/g, '')) || 0;
const fmt = n => (Number.isInteger(n) ? n : n.toFixed(2).replace('.', ',')) + ' €';
const shipFee = n => n <= 0 ? 0 : n === 1 ? 9 : n <= 3 ? 11 : 13;
let cart = []; try { cart = JSON.parse(localStorage.getItem('wd-shop-cart') || '[]'); } catch (e) {}
const saveCart = () => { try { localStorage.setItem('wd-shop-cart', JSON.stringify(cart)); } catch (e) {} };
function setSize(v){ size = v; document.querySelectorAll('#sOpts button').forEach(b => b.setAttribute('aria-pressed', b.dataset.o === v));
  document.getElementById('sPrice').innerHTML = cur.soon ? `<small class="soon">${tr('Bientôt disponible')}</small>` : esc(tr((cur.prices && cur.prices[size]) || cur.price)); }
function setShip(v){ ship = v; document.querySelectorAll('#sShip button').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === v)); renderCart(); }
function addToCart(){
  if (cur.soon){ const t = lang === 'en' ? `Hello Paco, I'm interested in the ${tr(cur.brand).toLowerCase()} ${cur.name}${size ? ' in ' + size : ''}. Can you let me know when it's available?`
    : lang === 'es' ? `Hola Paco, me interesa la ${tr(cur.brand).toLowerCase()} ${cur.name}${size ? ' en ' + size : ''}. ¿Me avisas cuando esté disponible?`
    : `Bonjour Paco, la ${cur.brand.toLowerCase()} ${cur.name}${size ? ' en ' + size : ''} m'intéresse. Tu peux me prévenir quand elle sera disponible ?`; window.open(`https://wa.me/${WA}?text=${encodeURIComponent(t)}`, '_blank'); return; }
  const price = eur((cur.prices && cur.prices[size]) || cur.price);
  const key = cur.brand + '|' + cur.name + '|' + size, ex = cart.find(c => c.key === key);
  if (ex) ex.q += 1; else cart.push({key, brand: cur.brand, name: cur.name, opt: size ? `${tr(cur.optLabel || 'taille')} ${size}` : '', price, img: cur.img, q: 1});
  saveCart(); renderCart();
  const b = document.getElementById('sAdd'); b.classList.add('added'); b.querySelector('span').textContent = tr('Ajouté au panier ✓');
  setTimeout(() => { b.classList.remove('added'); b.querySelector('span').textContent = cur && cur.soon ? tr('Préviens-moi sur WhatsApp') : tr('Ajouter au panier'); }, 1600);
  const cb = document.getElementById('cartBtn'); cb.classList.remove('pop'); void cb.offsetWidth; cb.classList.add('pop'); }
function renderCart(){
  const n = cart.reduce((t, c) => t + c.q, 0), sub = cart.reduce((t, c) => t + c.q * c.price, 0), fee = ship === 'envoi' ? shipFee(n) : 0;
  document.getElementById('cartN').textContent = n; document.getElementById('cartBtn').classList.toggle('on', n > 0);
  document.getElementById('cartList').innerHTML = n ? cart.map((c, i) => `<div class="cl"><img src="${esc(c.img)}" alt=""><div><b>${esc(tr(c.brand) + ' ' + c.name)}</b><small>${esc(c.opt)}${c.q > 1 ? ' · ×' + c.q : ''}</small><br><button class="rm" data-i="${i}" type="button">${tr('Retirer')}</button></div><span class="p">${esc(fmt(c.q * c.price))}</span></div>`).join('') : `<p class="empty">${tr('Ton panier est vide.')}</p>`;
  document.getElementById('cartRest').style.display = n ? '' : 'none';
  document.querySelector('#sShip [data-s=envoi]').textContent = `${tr('Envoi à La Réunion')} · ${fmt(shipFee(Math.max(n, 1)))}`;
  document.getElementById('sShipNote').innerHTML = ship === 'envoi'
    ? `<b>${tr('Livré chez toi par La Poste, partout à La Réunion.')}</b><span class="grid"><span><em>${tr('1 article')}</em>9 €</span><span><em>${tr('2 ou 3 articles')}</em>11 €</span><span><em>${tr('4 à 6 articles')}</em>13 €</span></span>${tr('Un seul envoi pour toute la commande.')}${n > 6 ? ' ' + tr('Au-delà de 6 articles, Paco te confirme le prix.') : ''}`
    : tr('Au club, port de Saint-Gilles-les-Bains. Paco te dit quand c\'est prêt.');
  document.getElementById('cartTot').innerHTML = `<div><span>${tr('Articles')} (${n})</span><span>${esc(fmt(sub))}</span></div><div><span>${ship === 'envoi' ? tr('Envoi La Poste') : tr('Retrait au club')}</span><span>${fee ? esc(fmt(fee)) : tr('gratuit')}</span></div><div class="g"><span>Total</span><span>${esc(fmt(sub + fee))}</span></div>`;
  const lines = cart.map(c => `- ${c.q > 1 ? c.q + ' × ' : ''}${tr(c.brand)} ${c.name}${c.opt ? ' (' + c.opt + ')' : ''} : ${fmt(c.q * c.price)}`).join('\n');
  const msg = `${tr('Bonjour Paco, je voudrais commander :')}\n${lines}\n` + (ship === 'envoi' ? `${tr('Envoi à La Réunion')} : ${fmt(fee)}\nTotal : ${fmt(sub + fee)}\n${tr('Mon nom et mon adresse de livraison :')} ` : `${tr('Retrait au club')}\nTotal : ${fmt(sub)}\n${tr('Merci !')}`);
  document.getElementById('sOrder').href = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`; }
document.getElementById('sOrder').addEventListener('click', () => { if (window.gtag_report_conversion) window.gtag_report_conversion(); });
const cartSheet = document.getElementById('cartSheet');
function openCart(){ renderCart(); if (sheet.classList.contains('on')) close_(); cartSheet.classList.add('on'); paused = true; }
function closeCart(){ cartSheet.classList.remove('on'); paused = false; }
function openZoom(){ if (cur && cur.soon) return; const z = document.getElementById('zoom'), v = cur.photos['Affiche'] ? (view === 'Au mur' ? cur.photos['Au mur'] : cur.photos['Affiche']) : cur.photos[view];
  document.getElementById('zoomImg').src = v.replace('-affiche-v6', '-zoom-v1'); z.classList.add('on'); z.scrollTop = 0; }
function specHtml(sp){
  let g='';
  if (sp.gauge){ const lo=120, hi=220, v=sp.gauge.value;
    g=`<div class="gauge"><div class="q">${tr('Grammage :')} <em>${v?v+' g/m² · '+tr('épais, tient dans le temps'):'? g/m²'}</em></div><div class="t"><span>${tr('léger')}</span><span>${tr('épais')}</span></div><div class="bar">${sp.gauge.ticks.map(([n,l])=>`<i class="tk${v===n?' on':''}" style="left:${(n-lo)/(hi-lo)*100}%"><span>${esc(l)}</span></i>`).join('')}</div></div>`; }
  const lg = sp.logos ? `<div class="brands">${sp.logos.map(([f,a])=>`<img src="${f}" alt="${esc(a)}">`).join('')}</div>` : '';
  return `<h3>${esc(tr(sp.title))}</h3>${lg}${g}<div class="tiles">${sp.tiles.map(([i,b,t])=>`<div class="tile">${I[i]}<b>${esc(tr(b))}</b><small>${esc(tr(t))}</small></div>`).join('')}</div>`;
}
function open(p){
  cur = p; paused = true; document.querySelector('#sheet .card').classList.toggle('pl', p.brand === 'Planche'); document.querySelector('#sheet .card').classList.toggle('soon', !!p.soon);
  document.getElementById('sName').textContent = tr(p.brand) + ' ' + p.name;
  document.getElementById('sDesc').textContent = tr(p.desc);
  document.getElementById('sPrice').innerHTML = priceHtml(p);
  const keys = Object.keys(p.photos);
  document.getElementById('sViews').innerHTML = keys.length > 1 ? keys.map(k => `<button data-v="${esc(k)}">${esc(tr(k))}</button>`).join('') : '';
  document.getElementById('sOpts').innerHTML = p.opts.length ? p.opts.map(o => `<button data-o="${esc(o)}">${esc(o)}</button>`).join('') : `<span class="d">${tr('Taille unique réglable')}</span>`;
  document.getElementById('sSpec').innerHTML = specHtml(p.spec);
  document.getElementById('sLegal').innerHTML = `${esc(tr(p.spec.legal))}<br>${tr('Retrait gratuit au club, ou envoi Colissimo dans La Réunion.')}`;
  setView(keys[0]); setSize(p.opts[0] || '');
  document.querySelector('#sAdd span').textContent = p.soon ? tr('Préviens-moi sur WhatsApp') : tr('Ajouter au panier');
  document.querySelector('.shipline').textContent = p.soon ? tr('Bientôt disponible : choisis ton format et Paco te prévient dès que l\'impression est prête.') : tr('Retrait gratuit au club, ou envoi à La Réunion dès 9 €.');
  sheet.classList.add('on'); document.getElementById('close').focus(); document.querySelector('.card').scrollTop = 0;
  if (!(history.state && history.state.fiche)) history.pushState({fiche: 1}, '');
}
function close_(){ sheet.classList.remove('on'); paused = false; }
function shut(){ if (history.state && history.state.fiche) history.back(); else close_(); }
on(window,'popstate', () => { if (sheet.classList.contains('on')) close_(); });
document.getElementById('sViews').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setView(b.dataset.v); });
document.getElementById('sOpts').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setSize(b.dataset.o); });
document.getElementById('sShip').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setShip(b.dataset.s); });
document.getElementById('sAdd').addEventListener('click', addToCart);
document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
cartSheet.addEventListener('click', e => { if (e.target === cartSheet) closeCart(); });
document.getElementById('cartList').addEventListener('click', e => { const b = e.target.closest('.rm'); if (!b) return; const c = cart[+b.dataset.i]; if (c.q > 1) c.q -= 1; else cart.splice(+b.dataset.i, 1); saveCart(); renderCart(); });
document.getElementById('zoomClose').addEventListener('click', () => document.getElementById('zoom').classList.remove('on'));
setShip('retrait');
document.getElementById('close').onclick = shut;
sheet.addEventListener('click', e => { if (e.target === sheet) shut(); });
raf(tick);
}

/* logo animé du site : logo avec liseré blanc, bulles, 3 bateaux GPS + triangle (version fond bleu nuit) */
(() => {
  const cv = document.getElementById('lg'), x = cv.getContext('2d'), img = new Image(); img.src = '/boutique/logo-contour-v2.webp';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let CW, CH, LW, S, box, emit = [], pre = null, d = 1;
  const cl = v => Math.max(0, Math.min(1, v)), sm = (a, b, v) => { const t = cl((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  let seed = 7; const rnd = (a, b) => { seed = (seed * 16807) % 2147483647; return a + (seed / 2147483647) * (b - a); };
  const B = []; for (let i = 0; i < 40; i++) B.push({ e: rnd(0, 1), t0: rnd(-5, 5), life: rnd(3.4, 5.4), big: Math.random() < 0.45 ? rnd(0.12, 0.3) : rnd(0.5, 1), w: rnd(0, 6.28), f: rnd(1.5, 3), dr: rnd(-1, 1) });
  const FLEET = [
    { name: 'LA RÉUNION', lat: -21.1151, lon: 55.5364, p: [0.21, 0.57, 0.80, 0.96, 22, 0.0] },
    { name: 'SAINT-GILLES', lat: -21.0547, lon: 55.2219, p: [0.14, 0.47, 0.24, 0.07, 22, 0.5] },
    { name: 'CAP LA HOUSSAYE', lat: -21.0186, lon: 55.2369, p: [0.66, 0.03, 0.89, 0.45, 22, 0.5] }];
  function size(){
    const r = cv.getBoundingClientRect(); d = Math.min(3, devicePixelRatio || 1);
    CW = r.width; CH = r.height; cv.width = Math.round(CW * d); cv.height = Math.round(CH * d); x.setTransform(d, 0, 0, d, 0, 0);
    LW = CW / 1.5; S = LW / 288; box = { x: (CW - LW) / 2, y: CH - LW * 1.05, w: LW, h: LW * 901 / 900 };
    if (!img.complete) return;
    // logo réduit par paliers (qualité haute) pour un liseré net, sans escalier
    let src = img, sw = img.width, sh = img.height; const tw = Math.round(box.w * d), th = Math.round(box.h * d);
    while (tw > 0 && sw / 2 >= tw) { const c = document.createElement('canvas'); c.width = Math.round(sw / 2); c.height = Math.round(sh / 2); const cx = c.getContext('2d'); cx.imageSmoothingQuality = 'high'; cx.drawImage(src, 0, 0, c.width, c.height); src = c; sw = c.width; sh = c.height; }
    pre = document.createElement('canvas'); pre.width = tw; pre.height = th; const px2 = pre.getContext('2d'); px2.imageSmoothingQuality = 'high'; px2.drawImage(src, 0, 0, tw, th);
    const o = document.createElement('canvas'); o.width = Math.ceil(CW); o.height = Math.ceil(CH); const ox = o.getContext('2d'); ox.drawImage(img, box.x, box.y, box.w, box.h);
    const dd = ox.getImageData(0, 0, o.width, o.height).data; emit = [];
    for (let px = Math.ceil(box.x + box.w * 0.2); px < box.x + box.w * 0.72; px++)
      for (let py = Math.ceil(box.y); py < box.y + box.h * 0.3; py++) if (dd[(py * o.width + px) * 4 + 3] > 140) { emit.push([px, py + 2]); break; }
  }
  function bubble(b, t){
    const u = (t - b.t0) / b.life; if (u < 0 || u > 1 || !emit.length) return;
    const [x0, y0] = emit[Math.floor(b.e * emit.length)];
    const y = y0 - (box.y + 4) * Math.pow(u, 1.25), r = (0.5 + 5.6 * b.big * Math.pow(u, 1.35)) * S, flat = sm(1.6 * S, 5.5 * S, r);
    const bx = x0 + b.dr * 14 * S * u + Math.sin(t * b.f + b.w) * (0.6 + 3.5 * flat) * S, a = sm(0, 0.06, u) * (1 - sm(0.72, 1, u));
    if (a < 0.02) return;
    if (r < 1.3 * S) { x.fillStyle = `rgba(160,235,240,${0.7 * a})`; x.beginPath(); x.arc(bx, y, r, 0, 6.283); x.fill(); return; }
    const rx = r * (1 + 0.18 * flat), top = r * (1 - 0.4 * flat), bot = r * (1 - 0.85 * flat);
    x.save(); x.translate(bx, y); x.rotate(Math.sin(t * b.f * 0.7 + b.w) * 0.15 * flat);
    x.beginPath(); x.ellipse(0, 0, rx, top, 0, Math.PI, 2 * Math.PI);
    x.bezierCurveTo(rx * 0.95, bot * 0.9, rx * 0.35, bot * (1 - 1.6 * flat), 0, bot * (1 - 1.7 * flat));
    x.bezierCurveTo(-rx * 0.35, bot * (1 - 1.6 * flat), -rx * 0.95, bot * 0.9, -rx, 0); x.closePath();
    x.fillStyle = `rgba(160,235,240,${0.1 * a})`; x.fill(); x.strokeStyle = `rgba(170,235,240,${0.8 * a})`; x.lineWidth = 1; x.stroke();
    x.restore();
  }
  function at(f, tt){ const [x0, y0, x1, y1, per, ph] = f.p, th = (tt / per + ph) * 6.283, u = (1 - Math.cos(th)) / 2, v = Math.sin(th);
    const X0 = box.x + box.w * x0, Y0 = box.y + box.h * y0, X1 = box.x + box.w * x1, Y1 = box.y + box.h * y1;
    return { f, u, x: X0 + (X1 - X0) * u, y: Y0 + (Y1 - Y0) * u, base: Math.atan2(Y1 - Y0, X1 - X0), ang: Math.atan2(Y1 - Y0, X1 - X0) + Math.PI * (1 - sm(-0.3, 0.3, v)) }; }
  function fleet(t){
    const pts = FLEET.map(f => at(f, t)), LIFE = 5, N = 40; x.lineCap = 'round';
    FLEET.forEach(f => { for (let k = 0; k < N; k++) {
      const a1 = k / N * LIFE, a2 = (k + 1) / N * LIFE, P = at(f, t - a1), R = at(f, t - a2), fade = Math.pow(1 - a1 / LIFE, 1.6);
      const nx = -Math.sin(P.base), ny = Math.cos(P.base), oa = (1.6 + a1 * 1.4) * S, ob = (1.6 + a2 * 1.4) * S;
      x.strokeStyle = `rgba(90,215,215,${0.75 * fade})`; x.lineWidth = 1.1;
      for (const sg of [-1, 1]) { x.beginPath(); x.moveTo(P.x + nx * oa * sg, P.y + ny * oa * sg); x.lineTo(R.x + nx * ob * sg, R.y + ny * ob * sg); x.stroke(); } } });
    x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 0.8; x.beginPath(); pts.forEach((q, k) => k ? x.lineTo(q.x, q.y) : x.moveTo(q.x, q.y)); x.closePath(); x.stroke();
    const fs = Math.max(7.5, 8.6 * S);
    pts.forEach(q => {
      const L = 6.5 * S, wd = 2.8 * S;
      x.save(); x.translate(q.x, q.y); x.rotate(q.ang);
      x.beginPath(); x.moveTo(L, 0); x.quadraticCurveTo(L * 0.2, -wd * 1.15, -L * 0.75, -wd * 0.8); x.lineTo(-L * 0.75, wd * 0.8); x.quadraticCurveTo(L * 0.2, wd * 1.15, L, 0); x.closePath();
      x.fillStyle = '#fff'; x.fill(); x.restore();
      const [x0, y0, x1, y1] = q.f.p, lat = q.f.lat - (y1 - y0) * q.u * 0.004, lon = q.f.lon + (x1 - x0) * q.u * 0.004;
      const co = `${Math.abs(lat).toFixed(4)}°S ${lon.toFixed(4)}°E`;
      x.font = `500 ${fs}px ui-monospace,Menlo,Consolas,monospace`; x.textAlign = 'left';
      const w1 = Math.max(x.measureText(co).width, x.measureText(q.f.name).width), fits = q.x + 10 * S + w1 <= CW - 4;
      const tx = fits ? q.x + 10 * S : CW - 4 - w1, ty = fits ? q.y : q.y - 16 * S;
      x.lineJoin = 'round'; x.strokeStyle = 'rgba(6,31,55,.85)'; x.lineWidth = 3;
      x.strokeText(co, tx, ty - fs * 0.3); x.fillStyle = 'rgba(200,220,236,.85)'; x.fillText(co, tx, ty - fs * 0.3);
      x.font = `700 ${fs}px ui-monospace,Menlo,Consolas,monospace`; x.strokeText(q.f.name, tx, ty + fs * 0.95); x.fillStyle = '#fff'; x.fillText(q.f.name, tx, ty + fs * 0.95);
    });
  }
  function draw(t){ x.clearRect(0, 0, CW, CH); x.imageSmoothingQuality = 'high'; x.drawImage(pre || img, box.x, box.y, box.w, box.h); B.forEach(b => bubble(b, t)); fleet(t); }
  img.onload = () => { if (dead) return; size(); const t0 = performance.now();
    if (still) { draw(6); return; }
    (function loop(m){ draw((m - t0) / 1000 + 6); raf(loop); })(t0); };
  on(window,'resize', () => { size(); if (still && img.complete) draw(6); });
})();

  return () => { dead = true; offs.forEach(f => f()); document.getElementById('stage').innerHTML = ''; };
}

// Traductions de la boutique (clé = texte français affiché). Les noms des produits ne changent pas.
const SHOP_TR = {
  en: {
    'aria-label="Boutique"': 'aria-label="Shop"',
    'Retrait au club · gratuit': 'Pick up at the club · free',
    'Envoi à La Réunion': 'Delivery in Réunion',
    'Retrait au club': 'Pick up at the club',
    'Port de Saint-Gilles-les-Bains': 'Saint-Gilles-les-Bains harbour',
    'Fais glisser, touche un produit pour le voir en détail.': 'Swipe, then tap a product to see the details.',
    'Voir le panier': 'View cart',
    'Retour au shop': 'Back to the shop',
    'Ton panier': 'Your cart',
    'Retrait ou envoi': 'Pick-up or delivery',
    'Commander sur WhatsApp': 'Order on WhatsApp',
    "Tu envoies ta commande à Paco sur WhatsApp, il te confirme le paiement et le retrait ou l'envoi.": 'You send your order to Paco on WhatsApp, he confirms payment and pick-up or delivery.',
    'Image en grand': 'Large image',
    'Fermer': 'Close',
    'Droit de rétractation : 14 jours': '14-day right of withdrawal',
    'Retrait gratuit au club, ou envoi à La Réunion dès 9 €.': 'Free pick-up at the club, or delivery in Réunion from 9 €.',
    'Ajouter au panier': 'Add to cart',
    'Ajouté au panier ✓': 'Added to cart ✓',
    'Préviens-moi sur WhatsApp': 'Let me know on WhatsApp',
    'Bientôt disponible': 'Coming soon',
    'Bientôt disponible : choisis ton format et Paco te prévient dès que l\'impression est prête.': 'Coming soon: choose your size and Paco will let you know as soon as the print is ready.',
    'prix à confirmer': 'price to be confirmed',
    'taille': 'size',
    'format': 'size',
    'Retirer': 'Remove',
    'Ton panier est vide.': 'Your cart is empty.',
    'Livré chez toi par La Poste, partout à La Réunion.': 'Delivered to your door by La Poste, anywhere in Réunion.',
    '1 article': '1 item',
    '2 ou 3 articles': '2 or 3 items',
    '4 à 6 articles': '4 to 6 items',
    'Un seul envoi pour toute la commande.': 'One parcel for the whole order.',
    'Au-delà de 6 articles, Paco te confirme le prix.': 'Above 6 items, Paco will confirm the price.',
    "Au club, port de Saint-Gilles-les-Bains. Paco te dit quand c'est prêt.": "At the club, Saint-Gilles-les-Bains harbour. Paco tells you when it's ready.",
    'Articles': 'Items',
    'Envoi La Poste': 'La Poste delivery',
    'gratuit': 'free',
    'Bonjour Paco, je voudrais commander :': "Hello Paco, I'd like to order:",
    'Mon nom et mon adresse de livraison :': 'My name and delivery address:',
    'Merci !': 'Thank you!',
    'Grammage :': 'Fabric weight:',
    'épais, tient dans le temps': 'thick, long-lasting',
    'léger': 'light',
    'épais': 'thick',
    'Taille unique réglable': 'One size, adjustable',
    'Retrait gratuit au club, ou envoi Colissimo dans La Réunion.': 'Free pick-up at the club, or Colissimo delivery in Réunion.',
    // produits
    'T-shirt': 'T-shirt',
    'Casquette trucker': 'Trucker cap',
    'Planche': 'Print',
    'dès 19 €': 'from 19 €',
    'dès 15 €': 'from 15 €',
    'Blanc, logo côté cœur, planche baleine au dos': 'White, logo on the chest, whale print on the back',
    "Noire, filet à l'arrière, écusson brodé": 'Black, mesh back, embroidered patch',
    'Blanc, logo côté cœur, Megaptera « Île de la Réunion » au dos': 'White, logo on the chest, Megaptera "Île de la Réunion" on the back',
    'La baleine à bosse du t-shirt Caudale Encyclopédie, blanc sur fond noir': 'The humpback whale from the Caudale Encyclopédie t-shirt, white on black',
    'Le poisson volant, blanc sur fond noir': 'The flying fish, white on black',
    "L'antennaire géant, en couleurs sur fond crème": 'The giant frogfish, in colour on cream',
    'Le nautile, sépia sur papier ancien': 'The nautilus, sepia on vintage paper',
    'Le requin à museau pointu, planche en largeur, blanc sur fond noir': 'The milk shark, landscape print, white on black',
    'La galère portugaise, bleu sur fond crème': "The Portuguese man o' war, blue on cream",
    'La squille tigrée, en couleurs sur fond crème': 'The zebra mantis shrimp, in colour on cream',
    // vues
    'Dos': 'Back', 'Devant': 'Front', 'Dessin': 'Artwork', 'Face': 'Front', 'Porté': 'Worn', 'Encadré': 'Framed', 'Au mur': 'On the wall', 'Affiche': 'Print',
    // fiches
    'La casquette': 'The cap',
    "Le t-shirt · SOL'S Imperial": "The t-shirt · SOL'S Imperial",
    'La planche': 'The print',
    'Composition : 74 % polyester, 26 % coton. Entretien : à la main, eau tiède, ne pas passer en machine ni au sèche-linge.': 'Composition: 74% polyester, 26% cotton. Care: hand wash in lukewarm water, no washing machine or tumble dryer.',
    "Composition : 100 % coton semi-peigné Ringspun, jersey 190 g/m². Entretien : 30 °C à l'envers, pas de sèche-linge, repassage sur l'envers.": 'Composition: 100% semi-combed Ringspun cotton, 190 g/m² jersey. Care: 30 °C inside out, no tumble dryer, iron inside out.',
    "Affiche imprimée à la demande, vendue sans cadre. Papier et délai d'impression à confirmer.": 'Printed on demand, sold without frame. Paper and printing time to be confirmed.',
    'Trucker, devant rigide': 'Trucker, structured front',
    'Taille unique': 'One size',
    'Réglable, 52 à 62 cm': 'Adjustable, 52 to 62 cm',
    'Filet arrière': 'Mesh back',
    'Aéré au soleil': 'Breathable in the sun',
    'Écusson brodé': 'Embroidered patch',
    '100 % coton': '100% cotton',
    'Doux et respirant': 'Soft and breathable',
    'Fil Ringspun': 'Ringspun yarn',
    'Semi-peigné : plus lisse, plus solide': 'Semi-combed: smoother, stronger',
    'Col rond': 'Crew neck',
    'Jersey, coupe classique': 'Jersey, classic fit',
    'Imprimé': 'Printed',
    'Logo côté cœur + grand visuel dos': 'Logo on the chest + large back print',
    'S à XL': 'S to XL',
    'Tailles à confirmer': 'Sizes to be confirmed',
    "À l'envers, sans sèche-linge": 'Inside out, no tumble dryer',
    'Formats prévus': 'Planned sizes',
    'Imprimée à la demande': 'Printed on demand',
    'Rien en stock, zéro gâchis': 'No stock, zero waste',
    'Annotée et mise en page par Paco': 'Annotated and laid out by Paco',
    'Planche ancienne': 'Vintage plate',
    'Gravure retravaillée et annotée': 'Reworked and annotated engraving',
    'Le dessin du club': "The club's artwork",
    'Celui du t-shirt Caudale Encyclopédie': 'The one on the Caudale Encyclopédie t-shirt',
  },
  es: {
    'aria-label="Boutique"': 'aria-label="Tienda"',
    'Retrait au club · gratuit': 'Recogida en el club · gratis',
    'Envoi à La Réunion': 'Envío en La Reunión',
    'Retrait au club': 'Recogida en el club',
    'Port de Saint-Gilles-les-Bains': 'Puerto de Saint-Gilles-les-Bains',
    'Fais glisser, touche un produit pour le voir en détail.': 'Desliza y toca un producto para verlo en detalle.',
    'Voir le panier': 'Ver la cesta',
    'Retour au shop': 'Volver a la tienda',
    'Ton panier': 'Tu cesta',
    'Retrait ou envoi': 'Recogida o envío',
    'Commander sur WhatsApp': 'Pedir por WhatsApp',
    "Tu envoies ta commande à Paco sur WhatsApp, il te confirme le paiement et le retrait ou l'envoi.": 'Envías tu pedido a Paco por WhatsApp y él te confirma el pago y la recogida o el envío.',
    'Image en grand': 'Imagen grande',
    'Fermer': 'Cerrar',
    'Droit de rétractation : 14 jours': 'Derecho de desistimiento: 14 días',
    'Retrait gratuit au club, ou envoi à La Réunion dès 9 €.': 'Recogida gratis en el club, o envío en La Reunión desde 9 €.',
    'Ajouter au panier': 'Añadir a la cesta',
    'Ajouté au panier ✓': 'Añadido a la cesta ✓',
    'Préviens-moi sur WhatsApp': 'Avísame por WhatsApp',
    'Bientôt disponible': 'Próximamente',
    'Bientôt disponible : choisis ton format et Paco te prévient dès que l\'impression est prête.': 'Próximamente: elige tu formato y Paco te avisa en cuanto esté impresa.',
    'prix à confirmer': 'precio por confirmar',
    'taille': 'talla',
    'format': 'formato',
    'Retirer': 'Quitar',
    'Ton panier est vide.': 'Tu cesta está vacía.',
    'Livré chez toi par La Poste, partout à La Réunion.': 'Entregado en tu casa por La Poste, en toda La Reunión.',
    '1 article': '1 artículo',
    '2 ou 3 articles': '2 o 3 artículos',
    '4 à 6 articles': '4 a 6 artículos',
    'Un seul envoi pour toute la commande.': 'Un solo envío para todo el pedido.',
    'Au-delà de 6 articles, Paco te confirme le prix.': 'A partir de 6 artículos, Paco te confirma el precio.',
    "Au club, port de Saint-Gilles-les-Bains. Paco te dit quand c'est prêt.": 'En el club, puerto de Saint-Gilles-les-Bains. Paco te avisa cuando esté listo.',
    'Articles': 'Artículos',
    'Envoi La Poste': 'Envío La Poste',
    'gratuit': 'gratis',
    'Bonjour Paco, je voudrais commander :': 'Hola Paco, me gustaría pedir:',
    'Mon nom et mon adresse de livraison :': 'Mi nombre y mi dirección de entrega:',
    'Merci !': '¡Gracias!',
    'Grammage :': 'Gramaje:',
    'épais, tient dans le temps': 'grueso, dura mucho',
    'léger': 'ligero',
    'épais': 'grueso',
    'Taille unique réglable': 'Talla única ajustable',
    'Retrait gratuit au club, ou envoi Colissimo dans La Réunion.': 'Recogida gratis en el club, o envío Colissimo en La Reunión.',
    // productos
    'T-shirt': 'Camiseta',
    'Casquette trucker': 'Gorra trucker',
    'Planche': 'Lámina',
    'dès 19 €': 'desde 19 €',
    'dès 15 €': 'desde 15 €',
    'Blanc, logo côté cœur, planche baleine au dos': 'Blanca, logo en el pecho, lámina de ballena en la espalda',
    "Noire, filet à l'arrière, écusson brodé": 'Negra, rejilla trasera, parche bordado',
    'Blanc, logo côté cœur, Megaptera « Île de la Réunion » au dos': 'Blanca, logo en el pecho, Megaptera «Île de la Réunion» en la espalda',
    'La baleine à bosse du t-shirt Caudale Encyclopédie, blanc sur fond noir': 'La ballena jorobada de la camiseta Caudale Encyclopédie, blanco sobre negro',
    'Le poisson volant, blanc sur fond noir': 'El pez volador, blanco sobre negro',
    "L'antennaire géant, en couleurs sur fond crème": 'El pez sapo gigante, en color sobre fondo crema',
    'Le nautile, sépia sur papier ancien': 'El nautilo, sepia sobre papel antiguo',
    'Le requin à museau pointu, planche en largeur, blanc sur fond noir': 'El tiburón de hocico puntiagudo, lámina horizontal, blanco sobre negro',
    'La galère portugaise, bleu sur fond crème': 'La carabela portuguesa, azul sobre fondo crema',
    'La squille tigrée, en couleurs sur fond crème': 'La galera cebra, en color sobre fondo crema',
    // vistas
    'Dos': 'Espalda', 'Devant': 'Delante', 'Dessin': 'Dibujo', 'Face': 'Frente', 'Porté': 'Puesta', 'Encadré': 'Enmarcada', 'Au mur': 'En la pared', 'Affiche': 'Póster',
    // fichas
    'La casquette': 'La gorra',
    "Le t-shirt · SOL'S Imperial": "La camiseta · SOL'S Imperial",
    'La planche': 'La lámina',
    'Composition : 74 % polyester, 26 % coton. Entretien : à la main, eau tiède, ne pas passer en machine ni au sèche-linge.': 'Composición: 74 % poliéster, 26 % algodón. Cuidado: a mano, agua tibia, sin lavadora ni secadora.',
    "Composition : 100 % coton semi-peigné Ringspun, jersey 190 g/m². Entretien : 30 °C à l'envers, pas de sèche-linge, repassage sur l'envers.": 'Composición: 100 % algodón semipeinado Ringspun, punto 190 g/m². Cuidado: 30 °C del revés, sin secadora, planchar del revés.',
    "Affiche imprimée à la demande, vendue sans cadre. Papier et délai d'impression à confirmer.": 'Póster impreso bajo pedido, se vende sin marco. Papel y plazo de impresión por confirmar.',
    'Trucker, devant rigide': 'Trucker, frontal rígido',
    'Taille unique': 'Talla única',
    'Réglable, 52 à 62 cm': 'Ajustable, de 52 a 62 cm',
    'Filet arrière': 'Rejilla trasera',
    'Aéré au soleil': 'Transpirable al sol',
    'Écusson brodé': 'Parche bordado',
    '100 % coton': '100 % algodón',
    'Doux et respirant': 'Suave y transpirable',
    'Fil Ringspun': 'Hilo Ringspun',
    'Semi-peigné : plus lisse, plus solide': 'Semipeinado: más liso, más resistente',
    'Col rond': 'Cuello redondo',
    'Jersey, coupe classique': 'Punto, corte clásico',
    'Imprimé': 'Estampado',
    'Logo côté cœur + grand visuel dos': 'Logo en el pecho + gran diseño en la espalda',
    'S à XL': 'S a XL',
    'Tailles à confirmer': 'Tallas por confirmar',
    "À l'envers, sans sèche-linge": 'Del revés, sin secadora',
    'Formats prévus': 'Formatos previstos',
    'Imprimée à la demande': 'Impresa bajo pedido',
    'Rien en stock, zéro gâchis': 'Sin stock, cero desperdicio',
    'Annotée et mise en page par Paco': 'Anotada y maquetada por Paco',
    'Planche ancienne': 'Lámina antigua',
    'Gravure retravaillée et annotée': 'Grabado retocado y anotado',
    'Le dessin du club': 'El dibujo del club',
    'Celui du t-shirt Caudale Encyclopédie': 'El de la camiseta Caudale Encyclopédie',
  },
};
