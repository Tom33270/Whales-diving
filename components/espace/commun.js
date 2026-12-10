import { useEffect, useState } from 'react';
import Head from 'next/head';
import Navbar from '../layout/Navbar';
import Footer from '../layout/Footer';
import s from '../../styles/Espace.module.css';
import { sb, espacePret } from '../../lib/espace';

export function Cadre({ titre, children, etroit }) {
  return (
    <>
      <Head>
        <title>{titre} — Whale Diving</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <Navbar />
      <main className={s.page}>
        <div className={etroit ? s.wrapS : s.wrap}>{children}</div>
      </main>
      <Footer />
    </>
  );
}

export function PasPret() {
  return (
    <div className={s.card}>
      <p className={s.h3}>Bientôt disponible</p>
      <p className={s.mut}>L&apos;espace élève ouvre très bientôt. En attendant, écris à Paco sur WhatsApp.</p>
    </div>
  );
}

// Session + profil de la personne connectée
export function useCompte() {
  const [etat, setEtat] = useState({ charge: true, session: null, profil: null });

  async function chargerProfil(session) {
    if (!session) return setEtat({ charge: false, session: null, profil: null });
    const { data } = await sb().from('profils').select('*').eq('id', session.user.id).maybeSingle();
    setEtat({ charge: false, session, profil: data || null });
  }

  useEffect(() => {
    if (!espacePret) return setEtat({ charge: false, session: null, profil: null });
    let actif = true;
    sb().auth.getSession().then(({ data }) => actif && chargerProfil(data.session));
    // Ne jamais appeler Supabase directement dans ce rappel : il tourne pendant que
    // Supabase garde son verrou de session, et la page resterait en « Chargement… ».
    const { data: sub } = sb().auth.onAuthStateChange((_e, session) => {
      setTimeout(() => actif && chargerProfil(session), 0);
    });
    return () => { actif = false; sub.subscription.unsubscribe(); };
  }, []);

  return { ...etat, recharger: () => chargerProfil(etat.session) };
}

// Connexion par lien envoyé par e-mail (pas de mot de passe)
export function Connexion({ retour }) {
  const [email, setEmail] = useState('');
  const [envoye, setEnvoye] = useState(false);
  const [err, setErr] = useState('');
  const [occupe, setOccupe] = useState(false);

  async function envoyer(e) {
    e.preventDefault();
    setErr(''); setOccupe(true);
    const { error } = await sb().auth.signInWithOtp({
      email: email.trim().toLowerCase(),
      options: { shouldCreateUser: false, emailRedirectTo: window.location.origin + retour },
    });
    setOccupe(false);
    if (error) {
      if (/signup|not allowed|not found/i.test(error.message)) setErr('Cette adresse n\'est pas encore inscrite. Inscris-toi d\'abord.');
      else if (/rate|seconds/i.test(error.message)) setErr('Attends une minute avant de redemander un lien.');
      else setErr('Le lien n\'a pas pu partir. Réessaie dans un instant.');
      return;
    }
    setEnvoye(true);
  }

  if (envoye) {
    return (
      <div className={s.card}>
        <p className={s.h3}>Regarde tes e-mails 📩</p>
        <p className={s.mut}>Un lien de connexion vient de partir vers <b>{email}</b>. Clique dessus depuis ce téléphone ou cet ordinateur. Pense à regarder dans les spams.</p>
      </div>
    );
  }
  return (
    <form className={s.card} onSubmit={envoyer}>
      <label className={s.label} htmlFor="mail">Ton adresse e-mail</label>
      <input id="mail" className={s.input} type="email" required autoComplete="email"
        value={email} onChange={(e) => setEmail(e.target.value)} placeholder="prenom@exemple.re" />
      <p className={`${s.small} ${s.mt}`}>Pas de mot de passe : tu reçois un lien de connexion par e-mail.</p>
      <div className={s.mt}><button className={s.btn} disabled={occupe}>{occupe ? 'Envoi…' : 'Recevoir mon lien'}</button></div>
      {err && <p className={s.err}>{err}</p>}
    </form>
  );
}

export function Deconnexion() {
  return (
    <button className={s.btnGhost} onClick={async () => { await sb().auth.signOut(); window.location.href = '/'; }}>
      Me déconnecter
    </button>
  );
}

// Petit dessin du profil de plongée (descente, fond, palier, remontée)
export function Profil({ prof, duree }) {
  const p = Number(prof) || 0;
  const d = Number(duree) || 0;
  if (!p || !d) return null;
  const y = (v) => 6 + (v / Math.max(20, p)) * 56;
  const x = (t) => 4 + (t / d) * 212;
  const desc = Math.min(d * 0.15, 4);
  const pal = Math.min(3, d * 0.1);
  const pts = [
    [0, 0], [desc, p], [d * 0.55, p], [d * 0.7, p * 0.6],
    [d - pal - 1, Math.min(4, p)], [d - 1, Math.min(4, p)], [d, 0],
  ];
  return (
    <svg viewBox="0 0 220 70" preserveAspectRatio="none" aria-label={`Profil : ${p} m, ${d} min`}>
      <line x1="0" y1="6" x2="220" y2="6" stroke="#8fb3d1" strokeWidth="1.5" />
      <polyline fill="none" stroke="#452B67" strokeWidth="2.5" strokeLinejoin="round"
        points={pts.map(([t, v]) => `${x(t)},${y(v)}`).join(' ')} />
      <text x="216" y={y(p) - 3} textAnchor="end" fontSize="9" fill="#5A6878">{p} m</text>
    </svg>
  );
}

export { s };
