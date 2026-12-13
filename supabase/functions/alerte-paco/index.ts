// Alerte e-mail à Paco : nouvelle inscription élève, ou certificat médical déposé.
// Appelée par la base (déclencheur public.alerte_paco). Le code secret ci-dessous
// doit être le même que dans supabase/alerte-paco.sql (la vraie valeur est seulement dans Supabase, jamais dans ce dépôt).
// Le mot de passe d'application Gmail est dans les secrets Supabase : GMAIL_APP_PASSWORD.
import nodemailer from "npm:nodemailer@6.9.16";

const SECRET = "A_REMPLACER_PAR_LE_CODE_SECRET";
const PACO = "whalediving.re@gmail.com";
const PRO = "https://www.whale-diving.re/pro/";
const VALIDER = "https://www.whale-diving.re/valider/?j=";

Deno.serve(async (req) => {
  if (req.method !== "POST" || req.headers.get("x-alerte") !== SECRET) {
    return new Response("non", { status: 401 });
  }
  const d = await req.json().catch(() => ({}));
  const t = (v: unknown, n = 80) => String(v ?? "").replace(/[\r\n]+/g, " ").slice(0, n);
  const qui = [t(d.prenom), t(d.nom)].filter(Boolean).join(" ") || t(d.email);
  const formation = t(d.formation, 40) || "formation non précisée";

  const jeton = /^[0-9a-f]{64}$/.test(String(d.jeton ?? "")) ? String(d.jeton) : "";
  const h = (v: string) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  let sujet: string, texte: string, html: string | undefined;
  if (d.quoi === "inscription") {
    sujet = `Nouvelle inscription : ${qui} (${formation})`;
    const lien = jeton ? VALIDER + jeton : PRO;
    texte = `Nouvelle demande d'inscription sur l'espace élève.\n\n` +
      `Élève : ${qui}\nFormation demandée : ${formation}\nE-mail : ${t(d.email)}\nTéléphone : ${t(d.tel, 40)}\n\n` +
      `Pour l'accepter ou la refuser, sans te reconnecter :\n${lien}`;
    html = `<div style="font-family:Arial,sans-serif;font-size:16px;color:#0D2137">` +
      `<p>Nouvelle demande d'inscription sur l'espace élève.</p>` +
      `<p><b>${h(qui)}</b><br>Formation demandée : ${h(formation)}<br>E-mail : ${h(t(d.email))}<br>Téléphone : ${h(t(d.tel, 40))}</p>` +
      `<p style="margin:28px 0"><a href="${lien}" style="background:#452B67;color:#fff;text-decoration:none;` +
      `padding:16px 28px;border-radius:12px;font-weight:bold;display:inline-block">✅ Valider ${h(t(d.prenom) || "l'élève")}</a></p>` +
      `<p style="font-size:13px;color:#667">Le bouton ouvre une page où tu confirmes (ou changes la formation, ou refuses). ` +
      `Pas besoin de te reconnecter. Lien valable 30 jours, une seule fois.</p></div>`;
  } else if (d.quoi === "certificat") {
    sujet = `Certificat médical déposé : ${qui}`;
    texte = `${qui} vient de déposer son certificat médical.\n\n` +
      `Ouvre ton espace moniteur pour le vérifier, le ranger dans la BeeStation, puis le valider :\n${PRO}`;
  } else {
    return new Response("ignoré");
  }

  const smtp = nodemailer.createTransport({
    host: "smtp.gmail.com", port: 465, secure: true,
    auth: { user: PACO, pass: Deno.env.get("GMAIL_APP_PASSWORD") },
  });
  await smtp.sendMail({ from: `"Espace élève Whale Diving" <${PACO}>`, to: PACO, subject: sujet, text: texte, ...(html ? { html } : {}) });
  return new Response("ok");
});
