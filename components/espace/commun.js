import { useEffect, useState } from 'react';
import Head from 'next/head';
import Navbar from '../layout/Navbar';
import Footer from '../layout/Footer';
import s from '../../styles/Espace.module.css';
import { sb, espacePret, arrivee } from '../../lib/espace';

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
  const [mdpVu, setMdpVu] = useState(false);

  async function chargerProfil(session) {
    if (!session) return setEtat({ charge: false, session: null, profil: null });
    const { data, error } = await sb().from('profils').select('*').eq('id', session.user.id).maybeSingle();
    // Lecture ratée (réseau) : on garde le profil déjà affiché, jamais un faux « en attente »
    setEtat((av) => ({ charge: false, session, profil: error ? av.profil : data || null, erreur: !!error && !av.profil }));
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

  // Pas encore de mot de passe (inscription, ancien compte), ou mot de passe oublié
  const meta = (etat.session && etat.session.user.user_metadata) || {};
  return {
    ...etat,
    recharger: () => chargerProfil(etat.session),
    choisirMdp: !!etat.session && !mdpVu && (arrivee.mdpOublie || !meta.mdp),
    finMdp: () => setMdpVu(true),
  };
}

// Connexion : e-mail + mot de passe. Le lien par e-mail ne sert qu'à choisir le mot de passe,
// la première fois ou en cas d'oubli.
export function Connexion({ retour }) {
  const [email, setEmail] = useState('');
  const [mdp, setMdp] = useState('');
  const [lien, setLien] = useState(false);
  const [envoye, setEnvoye] = useState(false);
  const [err, setErr] = useState('');
  const [occupe, setOccupe] = useState(false);
  const adresse = email.trim().toLowerCase();

  async function entrer(e) {
    e.preventDefault();
    setErr(''); setOccupe(true);
    const { error } = await sb().auth.signInWithPassword({ email: adresse, password: mdp });
    setOccupe(false);
    if (!error) return; // useCompte ouvre l'espace
    if (/invalid/i.test(error.message)) setErr('E-mail ou mot de passe incorrect. Si tu n\'as pas encore choisi de mot de passe, touche le bouton du bas.');
    else if (/confirm/i.test(error.message)) setErr('Ton adresse n\'est pas encore confirmée. Touche le bouton du bas pour recevoir un lien.');
    else if (/rate|seconds/i.test(error.message)) setErr('Trop d\'essais. Attends quelques minutes, puis réessaie.');
    else setErr('La connexion n\'a pas marché. Réessaie dans un instant.');
  }

  async function envoyer(e) {
    e.preventDefault();
    setErr(''); setOccupe(true);
    const { error } = await sb().auth.signInWithOtp({
      email: adresse,
      options: { shouldCreateUser: false, emailRedirectTo: `${window.location.origin}${retour}?mdp=1` },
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
        <p className={s.mut}>Un lien vient de partir vers <b>{email}</b>. Ouvre le dernier reçu (regarde aussi dans les spams), puis choisis ton mot de passe. Ensuite, tu n&apos;auras plus besoin de tes e-mails pour entrer.</p>
      </div>
    );
  }

  const champEmail = (
    <>
      <label className={s.label} htmlFor="mail">Ton adresse e-mail</label>
      <input id="mail" name="email" className={s.input} type="email" required autoComplete="username"
        value={email} onChange={(e) => setEmail(e.target.value)} placeholder="prenom@exemple.re" />
    </>
  );
  const changer = (v) => { setLien(v); setErr(''); };

  if (lien) {
    return (
      <form key="lien" className={s.card} onSubmit={envoyer}>
        <p className={s.h3}>Choisir mon mot de passe</p>
        <p className={s.mut}>Tu reçois un lien par e-mail, une seule fois, pour choisir ton mot de passe.</p>
        <div className={s.mt}>{champEmail}</div>
        <div className={`${s.row} ${s.mt}`}>
          <button className={s.btn} disabled={occupe}>{occupe ? 'Envoi…' : 'Recevoir le lien'}</button>
          <button type="button" className={s.btnGhost} onClick={() => changer(false)}>Retour</button>
        </div>
        {err && <p className={s.err} role="alert">{err}</p>}
      </form>
    );
  }
  return (
    <form key="mdp" className={s.card} onSubmit={entrer}>
      {arrivee.lienPerime && <p className={s.note} style={{ marginBottom: 12 }}>Ce lien a expiré ou a déjà servi. Entre avec ton mot de passe, ou demande un nouveau lien avec le bouton du bas.</p>}
      {champEmail}
      <div className={s.mt}><ChampMdp id="mdp" label="Ton mot de passe" autoComplete="current-password" value={mdp} onChange={setMdp} /></div>
      <div className={s.mt}><button className={s.btn} disabled={occupe}>{occupe ? 'Connexion…' : 'Me connecter'}</button></div>
      {err && <p className={s.err} role="alert">{err}</p>}
      <p className={`${s.small} ${s.mt}`}>Première connexion, ou mot de passe oublié ?</p>
      <button type="button" className={`${s.btnGhost} ${s.mt}`} onClick={() => changer(true)}>Choisir mon mot de passe</button>
    </form>
  );
}

function ChampMdp({ id, label, value, onChange, autoComplete, minLength }) {
  const [visible, setVisible] = useState(false);
  return (
    <>
      <label className={s.label} htmlFor={id}>{label}</label>
      <input id={id} name="password" className={s.input} type={visible ? 'text' : 'password'} required minLength={minLength}
        autoComplete={autoComplete} autoCapitalize="none" autoCorrect="off" spellCheck={false}
        value={value} onChange={(e) => onChange(e.target.value)} />
      <label className={s.opt}><input type="checkbox" checked={visible} onChange={(e) => setVisible(e.target.checked)} />Afficher le mot de passe</label>
    </>
  );
}

// Après un lien reçu par e-mail : l'élève choisit son mot de passe.
// Le compte reste le même, rien n'est effacé (certificat, carnet, signatures).
export function ChoisirMdp({ titre, compte }) {
  const [mdp, setMdp] = useState('');
  const [err, setErr] = useState('');
  const [occupe, setOccupe] = useState(false);

  async function enregistrer(e) {
    e.preventDefault();
    if (mdp.length < 8) return setErr('Il faut 8 caractères au moins.');
    setErr(''); setOccupe(true);
    let { error } = await sb().auth.updateUser({ password: mdp, data: { mdp: true } });
    // Même mot de passe qu'avant : rien à changer, on note seulement qu'il existe
    if (error && /same_password|different from the old/i.test(error.message)) ({ error } = await sb().auth.updateUser({ data: { mdp: true } }));
    setOccupe(false);
    if (!error) return compte.finMdp();
    if (/weak|at least|characters/i.test(error.message)) setErr('Mot de passe trop simple. Choisis-en un plus long, avec des lettres et des chiffres.');
    else if (/reauth|session/i.test(`${error.code} ${error.message}`)) setErr('Par sécurité, il faut un nouveau lien : touche « Plus tard », déconnecte-toi, puis « Choisir mon mot de passe ».');
    else setErr('Le mot de passe n\'a pas pu être enregistré. Réessaie dans un instant.');
  }

  return (
    <Cadre titre={titre} etroit>
      <h1 className={s.title}>Choisis ton mot de passe</h1>
      <p className={s.sub}>Une seule fois. Ensuite, tu entres avec ton e-mail et ce mot de passe, sans attendre de lien.</p>
      <form className={s.card} onSubmit={enregistrer}>
        <label className={s.label} htmlFor="mail">Ton adresse e-mail</label>
        <input id="mail" name="email" className={s.input} type="email" readOnly autoComplete="username" value={compte.session.user.email} />
        <div className={s.mt}><ChampMdp id="nouveau" label="Ton mot de passe (8 caractères au moins)" autoComplete="new-password" minLength={8} value={mdp} onChange={setMdp} /></div>
        <div className={`${s.row} ${s.mt}`}>
          <button className={s.btn} disabled={occupe}>{occupe ? 'Enregistrement…' : 'Enregistrer'}</button>
          <button type="button" className={s.btnGhost} onClick={compte.finMdp}>Plus tard</button>
        </div>
        {err && <p className={s.err} role="alert">{err}</p>}
      </form>
    </Cadre>
  );
}
// « local » : se déconnecter ici ne ferme pas l'espace sur les autres appareils
export function Injoignable({ titre, reessayer }) {
  return (
    <Cadre titre={titre} etroit>
      <h1 className={s.title}>{titre}</h1>
      <div className={s.card}>
        <p className={s.mut}>Ton espace n&apos;a pas pu se charger. Rien n&apos;est effacé. Vérifie ta connexion internet, puis réessaie.</p>
        <button className={`${s.btn} ${s.mt}`} onClick={reessayer}>Réessayer</button>
      </div>
    </Cadre>
  );
}

export function Deconnexion() {
  return (
    <button className={s.btnGhost} onClick={async () => { await sb().auth.signOut({ scope: 'local' }); window.location.href = '/'; }}>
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
