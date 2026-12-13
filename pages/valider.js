// Page ouverte depuis l'e-mail « Nouvelle inscription » : Paco accepte ou refuse
// l'élève sans se reconnecter. Le lien contient un jeton à usage unique (30 jours),
// qui ne permet QUE d'accepter ou de refuser cet élève (supabase/valider-par-email.sql).
// Rien ne change à l'ouverture de la page : il faut appuyer sur un bouton.
import { useEffect, useState } from 'react';
import { Cadre, PasPret, s } from '../components/espace/commun';
import { sb, espacePret, FORMATIONS, PRIX, eur, age } from '../lib/espace';

export default function Valider() {
  const [jeton, setJeton] = useState('');
  const [e, setE] = useState(null);
  const [etat, setEtat] = useState('charge'); // charge | pret | introuvable | fini | erreur
  const [f, setF] = useState('Niveau 1');
  const [fin, setFin] = useState('');
  const [envoi, setEnvoi] = useState(false);

  useEffect(() => {
    if (!espacePret) return;
    const j = new URLSearchParams(window.location.search).get('j') || '';
    setJeton(j);
    if (!/^[0-9a-f]{64}$/.test(j)) return setEtat('introuvable');
    sb().rpc('voir_jeton_validation', { p_jeton: j }).then(({ data, error }) => {
      if (error) return setEtat('erreur');
      const x = data && data[0];
      if (!x) return setEtat('introuvable');
      setE(x);
      if (FORMATIONS.includes(x.formation_demandee)) setF(x.formation_demandee);
      if (x.statut !== 'attente') { setFin(x.statut === 'actif' ? 'deja_accepte' : 'deja_traite'); return setEtat('fini'); }
      setEtat(x.jeton_ok ? 'pret' : 'introuvable');
    });
  }, []);

  async function decider(accepter) {
    if (!accepter && !window.confirm(`Refuser l'inscription de ${e.prenom} ${e.nom} ?`)) return;
    setEnvoi(true);
    const { data, error } = await sb().rpc('valider_par_jeton', { p_jeton: jeton, p_formation: f, p_accepter: accepter });
    setEnvoi(false);
    if (error) return setEtat('erreur');
    setFin(data);
    setEtat('fini');
  }

  const titre = 'Valider un élève';
  if (!espacePret) return <Cadre titre={titre} etroit><PasPret /></Cadre>;
  const a = e ? age(e.naissance) : null;
  const qui = e ? `${e.prenom || ''} ${e.nom || ''}`.trim() : '';

  return (
    <Cadre titre={titre} etroit>
      <h1 className={s.title}>Nouvelle inscription</h1>
      {etat === 'charge' && <p className={s.mut}>Chargement…</p>}

      {etat === 'introuvable' && (
        <div className={s.card}>
          <p className={s.h3}>Lien expiré ou déjà utilisé</p>
          <p className={s.mut}>Ce lien ne marche qu&apos;une fois et pendant 30 jours. Tu peux toujours accepter l&apos;élève dans ton espace moniteur.</p>
          <a className={`${s.btn} ${s.mt}`} href="/pro/">Ouvrir mon espace moniteur</a>
        </div>
      )}

      {etat === 'erreur' && (
        <div className={s.card}>
          <p className={s.h3}>Ça n&apos;a pas marché</p>
          <p className={s.mut}>Vérifie ta connexion internet et réessaie, ou passe par ton espace moniteur.</p>
          <a className={`${s.btn} ${s.mt}`} href="/pro/">Ouvrir mon espace moniteur</a>
        </div>
      )}

      {etat === 'pret' && e && (
        <div className={s.card}>
          <p className={s.h3}>{qui}{a !== null && <span className={s.small}> · {a} ans</span>}</p>
          {e.mineur && (
            <p><span className={`${s.badge} ${e.autorisation_parentale ? s.bInfo : s.bKo}`}>
              Mineur{e.autorisation_parentale ? ' · autorisation parent OK' : ' · sans autorisation'}
            </span></p>
          )}
          <p className={s.small}>{e.tel}</p>
          <p className={s.small}>Demande : {e.formation_demandee || '?'} · niveau : {e.niveau_actuel || '?'}</p>
          <label className={`${s.small} ${s.mt}`} style={{ display: 'block' }} htmlFor="formation">Formation</label>
          <select id="formation" className={s.select} value={f} onChange={(x) => setF(x.target.value)}>
            {FORMATIONS.map((x) => <option key={x}>{x}</option>)}
          </select>
          <p className={s.small}>Prix : {eur(PRIX[f] || 0)} (modifiable ensuite dans ton espace moniteur)</p>
          <div className={`${s.row} ${s.mt}`}>
            <button className={s.btn} disabled={envoi} onClick={() => decider(true)}>✅ Valider {e.prenom}</button>
            <button className={s.btnRed} disabled={envoi} onClick={() => decider(false)}>Refuser</button>
          </div>
        </div>
      )}

      {etat === 'fini' && (
        <div className={s.card}>
          {fin === 'accepte' && <><p className={s.h3}>C&apos;est fait ✅</p><p className={s.mut}>{qui} est accepté(e) en {f}. Il ou elle a accès à son espace élève.</p></>}
          {fin === 'refuse' && <><p className={s.h3}>Inscription refusée</p><p className={s.mut}>{qui} n&apos;a pas accès à l&apos;espace élève.</p></>}
          {fin === 'deja_accepte' && <><p className={s.h3}>Déjà accepté(e)</p><p className={s.mut}>{qui} a déjà été accepté(e), rien à faire.</p></>}
          {(fin === 'deja_traite' || fin === 'jeton_invalide' || fin === 'formation_inconnue') && (
            <><p className={s.h3}>Rien à faire</p><p className={s.mut}>Cette inscription a déjà été traitée, ou le lien n&apos;est plus valable.</p></>
          )}
          <a className={`${s.btnGhost} ${s.mt}`} href="/pro/">Ouvrir mon espace moniteur</a>
        </div>
      )}
    </Cadre>
  );
}
