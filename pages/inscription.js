import { useState } from 'react';
import Link from 'next/link';
import { Cadre, PasPret, s } from '../components/espace/commun';
import { sb, espacePret, FORMATIONS, age } from '../lib/espace';

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const NIVEAUX = ['Jamais plongé', 'Baptême déjà fait', 'Initiation déjà faite', 'PE12', 'Niveau 1', 'Autre niveau'];

export default function Inscription() {
  const [f, setF] = useState({
    prenom: '', nom: '', j: '', m: '', a: '', tel: '', email: '', adresse: '',
    formation: 'Niveau 1', niveau: 'Jamais plongé', urgence: '', parent: false, rgpd: false, caci: false,
  });
  const [err, setErr] = useState('');
  const [fini, setFini] = useState(false);
  const [occupe, setOccupe] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const annee = new Date().getFullYear();
  const naissance = f.a && f.m && f.j ? `${f.a}-${String(f.m).padStart(2, '0')}-${String(f.j).padStart(2, '0')}` : '';
  const ag = naissance ? age(naissance) : null;
  const mineur = ag !== null && ag < 18;

  async function envoyer(e) {
    e.preventDefault();
    setErr('');
    if (!naissance) return setErr('Indique ta date de naissance.');
    if (mineur && !f.parent) return setErr('Pour un mineur, il faut l\'autorisation d\'un parent.');
    if (!f.rgpd || !f.caci) return setErr('Coche les deux cases du bas pour continuer.');
    setOccupe(true);
    const { error } = await sb().auth.signInWithOtp({
      email: f.email.trim().toLowerCase(),
      options: {
        shouldCreateUser: true,
        emailRedirectTo: window.location.origin + '/espace/',
        data: {
          prenom: f.prenom.trim(), nom: f.nom.trim(), naissance, tel: f.tel.trim(),
          adresse: f.adresse.trim(), formation: f.formation, niveau: f.niveau,
          urgence: f.urgence.trim(), mineur, parent: mineur ? f.parent : false, rgpd: true,
        },
      },
    });
    setOccupe(false);
    if (error) {
      if (/rate|seconds/i.test(error.message)) return setErr('Attends une minute, puis réessaie.');
      return setErr('L\'inscription n\'a pas pu partir. Vérifie ton e-mail et réessaie.');
    }
    setFini(true);
  }

  if (!espacePret) return <Cadre titre="Inscription" etroit><h1 className={s.title}>Inscription</h1><PasPret /></Cadre>;

  if (fini) {
    return (
      <Cadre titre="Inscription" etroit>
        <h1 className={s.title}>C&apos;est presque fini !</h1>
        <div className={s.card}>
          <p className={s.h3}>1. Ouvre tes e-mails 📩</p>
          <p className={s.mut}>Clique sur le lien envoyé à <b>{f.email}</b> (regarde aussi dans les spams), puis choisis ton mot de passe.</p>
          <p className={`${s.h3} ${s.mt}`}>2. Paco valide ton inscription</p>
          <p className={s.mut}>Ton espace s&apos;ouvre dès que Paco a accepté ta demande.</p>
          <p className={`${s.h3} ${s.mt}`}>3. Dépose ton certificat médical</p>
          <p className={s.mut}>Dans ton espace, onglet « Certificat ».</p>
        </div>
      </Cadre>
    );
  }

  return (
    <Cadre titre="Inscription" etroit>
      <h1 className={s.title}>Je m&apos;inscris</h1>
      <p className={s.sub}>Crée ton espace élève Whale Diving. Déjà inscrit ? <Link href="/espace/"><a>Je me connecte</a></Link></p>
      <form className={s.card} onSubmit={envoyer}>
        <div className={s.form}>
          <div><label className={s.label} htmlFor="pr">Prénom</label><input id="pr" className={s.input} required value={f.prenom} onChange={set('prenom')} autoComplete="given-name" /></div>
          <div><label className={s.label} htmlFor="no">Nom</label><input id="no" className={s.input} required value={f.nom} onChange={set('nom')} autoComplete="family-name" /></div>
          <div className={s.full}>
            <span className={s.label}>Date de naissance</span>
            <div className={s.dob}>
              <select aria-label="Jour" className={s.select} required value={f.j} onChange={set('j')}>
                <option value="">Jour</option>
                {Array.from({ length: 31 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
              </select>
              <select aria-label="Mois" className={s.select} required value={f.m} onChange={set('m')}>
                <option value="">Mois</option>
                {MOIS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
              </select>
              <select aria-label="Année" className={s.select} required value={f.a} onChange={set('a')}>
                <option value="">Année</option>
                {Array.from({ length: 85 }, (_, i) => annee - 8 - i).map((y) => <option key={y} value={y}>{y}</option>)}
              </select>
            </div>
          </div>
          <div><label className={s.label} htmlFor="te">Téléphone</label><input id="te" className={s.input} type="tel" required value={f.tel} onChange={set('tel')} autoComplete="tel" /></div>
          <div><label className={s.label} htmlFor="em">E-mail</label><input id="em" className={s.input} type="email" required value={f.email} onChange={set('email')} autoComplete="email" /></div>
          <div className={s.full}><label className={s.label} htmlFor="ad">Adresse</label><input id="ad" className={s.input} required value={f.adresse} onChange={set('adresse')} autoComplete="street-address" /></div>
          <div>
            <label className={s.label} htmlFor="fo">Formation</label>
            <select id="fo" className={s.select} value={f.formation} onChange={set('formation')}>
              {FORMATIONS.map((x) => <option key={x}>{x}</option>)}
            </select>
          </div>
          <div>
            <label className={s.label} htmlFor="ni">Mon niveau aujourd&apos;hui</label>
            <select id="ni" className={s.select} value={f.niveau} onChange={set('niveau')}>
              {NIVEAUX.map((x) => <option key={x}>{x}</option>)}
            </select>
          </div>
          <div className={s.full}><label className={s.label} htmlFor="ur">Personne à prévenir en cas d&apos;urgence (nom et téléphone)</label><input id="ur" className={s.input} required value={f.urgence} onChange={set('urgence')} /></div>
          {mineur && (
            <label className={`${s.check} ${s.full}`}>
              <input type="checkbox" checked={f.parent} onChange={set('parent')} />
              <span>Je suis le parent (ou le responsable légal) et j&apos;autorise mon enfant à suivre la formation.</span>
            </label>
          )}
          <label className={`${s.check} ${s.full}`}>
            <input type="checkbox" checked={f.rgpd} onChange={set('rgpd')} />
            <span>J&apos;accepte que Whale Diving garde ces informations pour suivre ma formation (voir la <Link href="/politique-confidentialite/"><a>politique de confidentialité</a></Link>).</span>
          </label>
          <label className={`${s.check} ${s.full}`}>
            <input type="checkbox" checked={f.caci} onChange={set('caci')} />
            <span>J&apos;accepte de déposer mon certificat médical dans mon espace. Seul Paco le voit, il le range ensuite dans le dossier privé du club et l&apos;efface du site.</span>
          </label>
        </div>
        <div className={s.mt}><button className={s.btnPink} disabled={occupe}>{occupe ? 'Envoi…' : 'Créer mon espace'}</button></div>
        {err && <p className={s.err}>{err}</p>}
      </form>
    </Cadre>
  );
}
