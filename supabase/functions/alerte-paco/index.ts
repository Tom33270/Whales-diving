// Alerte e-mail à Paco : nouvelle inscription élève, ou certificat médical déposé.
// Appelée par la base (déclencheur public.alerte_paco). Le code secret ci-dessous
// doit être le même que dans supabase/alerte-paco.sql (la vraie valeur est seulement dans Supabase, jamais dans ce dépôt).
// Le mot de passe d'application Gmail est dans les secrets Supabase : GMAIL_APP_PASSWORD.
import nodemailer from "npm:nodemailer@6.9.16";

const SECRET = "A_REMPLACER_PAR_LE_CODE_SECRET";
const PACO = "whalediving.re@gmail.com";
const PRO = "https://www.whale-diving.re/pro/";

Deno.serve(async (req) => {
  if (req.method !== "POST" || req.headers.get("x-alerte") !== SECRET) {
    return new Response("non", { status: 401 });
  }
  const d = await req.json().catch(() => ({}));
  const t = (v: unknown, n = 80) => String(v ?? "").replace(/[\r\n]+/g, " ").slice(0, n);
  const qui = [t(d.prenom), t(d.nom)].filter(Boolean).join(" ") || t(d.email);
  const formation = t(d.formation, 40) || "formation non précisée";

  let sujet: string, texte: string;
  if (d.quoi === "inscription") {
    sujet = `Nouvelle inscription : ${qui} (${formation})`;
    texte = `Nouvelle demande d'inscription sur l'espace élève.\n\n` +
      `Élève : ${qui}\nFormation demandée : ${formation}\nE-mail : ${t(d.email)}\nTéléphone : ${t(d.tel, 40)}\n\n` +
      `Pour l'accepter (et choisir sa formation), ouvre ton espace moniteur :\n${PRO}`;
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
  await smtp.sendMail({ from: `"Espace élève Whale Diving" <${PACO}>`, to: PACO, subject: sujet, text: texte });
  return new Response("ok");
});
