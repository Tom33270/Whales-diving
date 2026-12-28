import { useEffect, useState, useCallback } from 'react';
import QRCode from 'qrcode';
import { Cadre, PasPret, Connexion, ChoisirMdp, Injoignable, Deconnexion, Profil, useCompte, s } from '../components/espace/commun';
import {
  sb, espacePret, FORMATIONS, PLONGEES, PRIX, MOYENS, SAVOIR_FAIRE, QUIZ,
  eur, fr, aujourdhui, finCaci, caciOk, age, bilanPaiement, plongeesComptees,
} from '../lib/espace';

export default function Pro() {
  const compte = useCompte();
  if (!espacePret) return <Cadre titre="Espace moniteur" etroit><h1 className={s.title}>Espace moniteur</h1><PasPret /></Cadre>;
  if (compte.charge) return <Cadre titre="Espace moniteur" etroit><p className={s.mut}>Chargement…</p></Cadre>;
  if (!compte.session) {
    return (
      <Cadre titre="Espace moniteur" etroit>
        <h1 className={s.title}>Espace moniteur</h1>
        <Connexion retour="/pro/" />
      </Cadre>
    );
  }
  if (compte.erreur) return <Injoignable titre="Espace moniteur" reessayer={compte.recharger} />;
  if (compte.choisirMdp) return <ChoisirMdp titre="Espace moniteur" compte={compte} />;
  if (!compte.profil || compte.profil.role !== 'moniteur') {
    return (
      <Cadre titre="Espace moniteur" etroit>
        <h1 className={s.title}>Espace moniteur</h1>
        <div className={s.card}><p className={s.mut}>Cet espace est réservé au moniteur.</p></div>
        <Deconnexion />
      </Cadre>
    );
  }
  return <Tableau />;
}

function Tableau() {
  const [d, setD] = useState(null);
  const [choix, setChoix] = useState(null);
  const [qr, setQr] = useState('');
  const [lien, setLien] = useState('');

  const charger = useCallback(async () => {
    const c = sb();
    const [pr, pl, qz, pa, rg] = await Promise.all([
      c.from('profils').select('*').eq('role', 'eleve').order('cree_le', { ascending: false }),
      c.from('plongees').select('*').order('date'),
      c.from('quiz').select('*').order('cree_le', { ascending: false }),
      c.from('paiements').select('*').order('date'),
      c.from('reglages').select('blocage').eq('id', 1).maybeSingle(),
    ]);
    setD({
      eleves: pr.data || [], plongees: pl.data || [], quiz: qz.data || [],
      paiements: pa.data || [], blocage: (rg.data && rg.data.blocage) || 2,
    });
  }, []);

  useEffect(() => {
    charger();
    const url = window.location.origin + '/inscription/';
    setLien(url);
    QRCode.toDataURL(url, { margin: 1, width: 360, color: { dark: '#0D2137', light: '#FFFFFF' } }).then(setQr);
  }, [charger]);

  if (!d) return <Cadre titre="Espace moniteur"><p className={s.mut}>Chargement…</p></Cadre>;

  const de = (id) => ({
    plongees: d.plongees.filter((x) => x.eleve === id),
    quiz: d.quiz.filter((x) => x.eleve === id),
    paiements: d.paiements.filter((x) => x.eleve === id),
  });

  const eleve = choix && d.eleves.find((e) => e.id === choix);
  if (eleve) {
    return (
      <Cadre titre="Espace moniteur">
        <button className={s.btnGhost} onClick={() => { setChoix(null); window.scrollTo(0, 0); }}>← Tous mes élèves</button>
        <FicheEleve e={eleve} {...de(eleve.id)} charger={charger} />
      </Cadre>
    );
  }

  const attente = d.eleves.filter((e) => e.statut === 'attente');
  const actifs = d.eleves.filter((e) => e.statut === 'actif');
  const archives = d.eleves.filter((e) => e.statut === 'archive');

  async function blocage(v) {
    await sb().from('reglages').update({ blocage: Number(v) }).eq('id', 1);
    charger();
  }

  return (
    <Cadre titre="Espace moniteur">
      <h1 className={s.title}>Mon espace moniteur</h1>

      <div className={s.card}>
        <div className={s.qr}>
          {qr && <img src={qr} alt="QR code d'inscription" />}
          <div style={{ flex: 1, minWidth: 220 }}>
            <p className={s.h3}>QR code d&apos;inscription</p>
            <p className={s.mut}>Fais-le scanner à ton élève : il remplit sa fiche, puis tu l&apos;acceptes ici.</p>
            <p className={`${s.small} ${s.mt}`}>{lien}</p>
            <div className={`${s.row} ${s.mt}`}>
              <button className={s.btnSec} onClick={() => navigator.clipboard && navigator.clipboard.writeText(lien)}>Copier le lien</button>
              {qr && <a className={s.btnGhost} href={qr} download="QR-inscription-Whale-Diving.png">Télécharger le QR code</a>}
            </div>
          </div>
        </div>
      </div>

      {attente.length > 0 && (
        <div className={s.card}>
          <p className={s.h3}>Nouvelles inscriptions ({attente.length})</p>
          {attente.map((e) => <Demande key={e.id} e={e} charger={charger} />)}
        </div>
      )}

      <div className={s.card}>
        <p className={s.h3}>Mes élèves ({actifs.length})</p>
        {actifs.length === 0 && <p className={s.mut}>Aucun élève pour l&apos;instant.</p>}
        <div className={s.list}>
          {actifs.map((e) => <LigneEleve key={e.id} e={e} {...de(e.id)} ouvrir={() => { setChoix(e.id); window.scrollTo(0, 0); }} />)}
        </div>
      </div>

      <div className={s.card}>
        <p className={s.h3}>Réglage du carnet</p>
        <p className={s.mut}>Sans certificat déposé, le carnet de l&apos;élève se bloque à partir de la plongée :</p>
        <select className={`${s.select} ${s.mt}`} style={{ maxWidth: 220 }} value={d.blocage} onChange={(e) => blocage(e.target.value)}>
          <option value="1">Plongée 1 (conseillé)</option>
          <option value="2">Plongée 2</option>
          <option value="3">Plongée 3</option>
        </select>
      </div>

      {archives.length > 0 && (
        <div className={s.card}>
          <p className={s.h3}>Anciens élèves ({archives.length})</p>
          <div className={s.list}>
            {archives.map((e) => <LigneEleve key={e.id} e={e} {...de(e.id)} ouvrir={() => { setChoix(e.id); window.scrollTo(0, 0); }} />)}
          </div>
        </div>
      )}

      <Deconnexion />
    </Cadre>
  );
}

function Demande({ e, charger }) {
  const [f, setF] = useState(FORMATIONS.includes(e.formation_demandee) ? e.formation_demandee : 'Niveau 1');
  async function accepter() {
    await sb().from('profils').update({
      statut: 'actif', formation: f, formation_debut: aujourdhui(), pay_mode: 'forfait', pay_total: PRIX[f] || 0,
    }).eq('id', e.id);
    charger();
  }
  async function refuser() {
    if (!window.confirm(`Refuser l'inscription de ${e.prenom} ${e.nom} ?`)) return;
    await sb().from('profils').update({ statut: 'refuse' }).eq('id', e.id);
    charger();
  }
  const a = age(e.naissance);
  return (
    <div className={s.dive}>
      <b>{e.prenom} {e.nom}</b>{a !== null && <span className={s.small}> · {a} ans</span>}
      {e.mineur && <span className={`${s.badge} ${e.autorisation_parentale ? s.bInfo : s.bKo}`} style={{ marginLeft: 8 }}>Mineur{e.autorisation_parentale ? ' · autorisation parent OK' : ' · sans autorisation'}</span>}
      <p className={s.small}>{e.tel} · {e.email}</p>
      <p className={s.small}>Demande : {e.formation_demandee || '?'} · niveau : {e.niveau_actuel || '?'} · urgence : {e.urgence || '?'}</p>
      <div className={`${s.row} ${s.mt}`}>
        <select className={s.select} style={{ maxWidth: 180 }} value={f} onChange={(x) => setF(x.target.value)} aria-label="Formation">
          {FORMATIONS.map((x) => <option key={x}>{x}</option>)}
        </select>
        <button className={s.btn} onClick={accepter}>Accepter</button>
        <button className={s.btnRed} onClick={refuser}>Refuser</button>
      </div>
    </div>
  );
}

function badgeCaci(e) {
  if (e.caci_statut === 'envoye') return [s.bWait, 'Certificat à ranger'];
  if (e.caci_statut === 'valide') return caciOk(e) ? [s.bOk, 'Certificat OK'] : [s.bKo, 'Certificat périmé'];
  if (e.caci_statut === 'refuse') return [s.bKo, 'Certificat refusé'];
  return [s.bKo, 'Pas de certificat'];
}

function LigneEleve({ e, plongees, quiz, paiements, ouvrir }) {
  const need = PLONGEES[e.formation] || 5;
  const faites = plongeesComptees(e, plongees);
  const aSigner = plongees.filter((x) => !x.signee).length;
  const aCorriger = quiz.filter((x) => !x.corrige).length;
  const b = bilanPaiement(e, paiements, faites);
  const [cc, cl] = badgeCaci(e);
  return (
    <button className={s.studentBtn} onClick={ouvrir}>
      <span><b>{e.prenom} {e.nom}</b><br /><span className={s.small}>{e.formation} · {Math.min(faites, need)} / {need} plongées</span></span>
      <span className={s.badges}>
        <span className={`${s.badge} ${cc}`}>{cl}</span>
        {aSigner > 0 && <span className={`${s.badge} ${s.bWait}`}>{aSigner} plongée{aSigner > 1 ? 's' : ''} à signer</span>}
        {aCorriger > 0 && <span className={`${s.badge} ${s.bWait}`}>Quiz à corriger</span>}
        <span className={`${s.badge} ${b.retard ? s.bKo : s.bOk}`}>{b.retard ? `Reste ${eur(b.retard)}` : 'Paiement à jour'}</span>
      </span>
    </button>
  );
}

function FicheEleve({ e, plongees, quiz, paiements, charger }) {
  const maj = async (champs) => { await sb().from('profils').update(champs).eq('id', e.id); charger(); };
  const a = age(e.naissance);
  const need = PLONGEES[e.formation] || 5;
  const faites = plongeesComptees(e, plongees);
  const saut = (id) => { const el = document.getElementById(id); if (el) window.scrollTo({ top: el.offsetTop - 140, behavior: 'smooth' }); };

  return (
    <>
      <h1 className={`${s.title} ${s.mt}`}>{e.prenom} {e.nom}</h1>
      <p className={s.sub}>{e.formation} · {Math.min(faites, need)} / {need} plongées signées</p>

      <div className={s.quick}>
        <button className={s.btnPink} onClick={() => saut('paiements')}>+ Paiement</button>
        <button className={s.btnSec} onClick={() => saut('certificat')}>Certificat</button>
        <button className={s.btnSec} onClick={() => saut('carnet')}>Carnet</button>
        <button className={s.btnSec} onClick={() => saut('photos')}>Photos</button>
      </div>

      <div className={s.grid}>
        <div className={s.card}>
          <p className={s.h3}>Coordonnées</p>
          <p className={s.small}>{a !== null ? `${a} ans · né(e) le ${fr(e.naissance)}` : ''}</p>
          <p className={s.small}><a href={`tel:${e.tel}`}>{e.tel}</a> · <a href={`mailto:${e.email}`}>{e.email}</a></p>
          <p className={s.small}>{e.adresse}</p>
          <p className={s.small}>Urgence : {e.urgence}</p>
          {e.mineur && <p className={`${s.small} ${s.mt}`}><span className={`${s.badge} ${e.autorisation_parentale ? s.bInfo : s.bKo}`}>Mineur · {e.autorisation_parentale ? 'autorisation parent OK' : 'sans autorisation parent'}</span></p>}
        </div>
        <Formation e={e} maj={maj} />
      </div>

      <div id="certificat"><CertificatPro e={e} maj={maj} charger={charger} /></div>
      <div id="carnet"><CarnetPro e={e} plongees={plongees} charger={charger} /></div>
      <ProgressionPro e={e} />
      <QuizPro e={e} quiz={quiz} charger={charger} />
      <div id="paiements"><PaiementsPro e={e} paiements={paiements} faites={faites} maj={maj} charger={charger} /></div>
      <div id="photos"><PhotosPro e={e} maj={maj} /></div>

      <div className={s.row}>
        {e.statut === 'actif'
          ? <button className={s.btnGhost} onClick={() => window.confirm('Ranger cet élève dans les anciens élèves ?') && maj({ statut: 'archive' })}>Formation terminée : ranger dans les anciens élèves</button>
          : <button className={s.btnGhost} onClick={() => maj({ statut: 'actif' })}>Remettre dans mes élèves</button>}
      </div>
    </>
  );
}

function Formation({ e, maj }) {
  async function passerN1() {
    if (!window.confirm(`Passer ${e.prenom} au Niveau 1 ? Ses plongées PE12 (3 au plus) comptent, et ses paiements PE12 sont repris sur les ${PRIX['Niveau 1']} € du Niveau 1.`)) return;
    await maj({ formation: 'Niveau 1', formation_debut: aujourdhui(), pay_total: PRIX['Niveau 1'] });
  }
  return (
    <div className={s.card}>
      <p className={s.h3}>Formation</p>
      <label className={s.label} htmlFor="ff">Formation suivie</label>
      <select id="ff" className={s.select} value={e.formation || ''} onChange={(x) => maj({ formation: x.target.value, pay_total: PRIX[x.target.value] || e.pay_total })}>
        {FORMATIONS.map((x) => <option key={x}>{x}</option>)}
      </select>
      <label className={`${s.label} ${s.mt}`} htmlFor="fd">Début de la formation</label>
      <input id="fd" type="date" className={s.input} value={e.formation_debut || ''} onChange={(x) => maj({ formation_debut: x.target.value || null })} />
      {e.formation === 'PE12' && <button className={`${s.btnPink} ${s.mt}`} onClick={passerN1}>Passer au Niveau 1</button>}
    </div>
  );
}

function CertificatPro({ e, maj, charger }) {
  const [date, setDate] = useState(e.caci_date || aujourdhui());
  const [note, setNote] = useState('');
  const [msg, setMsg] = useState('');
  const ext = e.caci_fichier ? e.caci_fichier.split('.').pop() : 'pdf';
  const nomFichier = `Certificat medical - ${e.prenom} ${e.nom} - ${fr(date).replace(/\//g, '-')}.${ext}`;

  async function ouvrir(telecharger) {
    const { data, error } = await sb().storage.from('certificats').createSignedUrl(e.caci_fichier, 300, telecharger ? { download: nomFichier } : undefined);
    if (error) return setMsg('Fichier introuvable.');
    window.open(data.signedUrl, '_blank', 'noopener');
  }
  async function valider() {
    if (!window.confirm(`As-tu bien rangé le certificat dans ta BeeStation (Élèves/${e.prenom} ${e.nom}/Certificat) ? Il va être effacé du site.`)) return;
    if (e.caci_fichier) await sb().storage.from('certificats').remove([e.caci_fichier]);
    await maj({ caci_statut: 'valide', caci_date: date, caci_fichier: null, caci_note: null });
    setMsg('Certificat rangé et effacé du site.');
  }
  async function refuser() {
    if (e.caci_fichier) await sb().storage.from('certificats').remove([e.caci_fichier]);
    await maj({ caci_statut: 'refuse', caci_fichier: null, caci_note: note.trim() || 'Certificat non valable, merci d\'en déposer un nouveau.' });
    setNote('');
  }
  const [cc, cl] = badgeCaci(e);
  const fin = finCaci(date);

  return (
    <div className={s.card}>
      <div className={s.row} style={{ justifyContent: 'space-between' }}>
        <p className={s.h3}>Certificat médical</p>
        <span className={`${s.badge} ${cc}`}>{cl}</span>
      </div>
      {e.caci_statut === 'valide' && e.caci_date && (
        <p className={caciOk(e) ? s.good : s.note}>Certificat du {fr(e.caci_date)}, valable jusqu&apos;au {fr(finCaci(e.caci_date))}{!caciOk(e) && ' : plus d\'un an au début de la formation, il en faut un nouveau.'}</p>
      )}
      {e.caci_statut === 'envoye' && e.caci_fichier && (
        <>
          <div className={s.row}>
            <button className={s.btnSec} onClick={() => ouvrir(false)}>Ouvrir</button>
            <button className={s.btnSec} onClick={() => ouvrir(true)}>Télécharger pour la BeeStation</button>
          </div>
          <p className={`${s.small} ${s.mt}`}>À ranger dans BeeStation : Élèves / {e.prenom} {e.nom} / Certificat</p>
          <div className={`${s.form} ${s.mt}`}>
            <div><label className={s.label} htmlFor="cd">Date du certificat</label><input id="cd" type="date" className={s.input} value={date} max={aujourdhui()} onChange={(x) => setDate(x.target.value)} /></div>
            <div><span className={s.label}>Valable jusqu&apos;au</span><p style={{ paddingTop: 10 }}><b>{fin ? fr(fin) : '—'}</b></p></div>
          </div>
          <div className={`${s.row} ${s.mt}`}>
            <button className={s.btn} onClick={valider} disabled={!date}>Rangé dans la BeeStation : effacer du site</button>
          </div>
          <div className={`${s.row} ${s.mt}`}>
            <input className={s.input} style={{ flex: 1, minWidth: 200 }} placeholder="Pourquoi un nouveau certificat ? (l'élève le lit)" value={note} onChange={(x) => setNote(x.target.value)} />
            <button className={s.btnRed} onClick={refuser}>Demander un nouveau certificat</button>
          </div>
        </>
      )}
      {e.caci_statut === 'aucun' && <p className={s.mut}>Pas encore déposé. L&apos;élève voit un rappel en rouge à chaque connexion.</p>}
      {e.caci_statut === 'refuse' && <p className={s.mut}>Refusé : l&apos;élève voit ton message et doit en déposer un nouveau.</p>}
      {e.caci_statut === 'valide' && (
        <button className={`${s.btnGhost} ${s.mt}`} onClick={() => maj({ caci_statut: 'aucun', caci_date: null })}>Demander un nouveau certificat</button>
      )}
      {msg && <p className={`${s.good} ${s.mt}`}>{msg}</p>}
    </div>
  );
}

function CarnetPro({ e, plongees, charger }) {
  async function signer(id, v) {
    await sb().from('plongees').update({ signee: v, signee_le: v ? new Date().toISOString() : null }).eq('id', id);
    charger();
  }
  async function supprimer(id) {
    if (!window.confirm('Supprimer cette plongée du carnet ?')) return;
    await sb().from('plongees').delete().eq('id', id);
    charger();
  }
  return (
    <div className={s.card}>
      <p className={s.h3}>Carnet de plongée</p>
      {plongees.length === 0 && <p className={s.mut}>Aucune plongée notée.</p>}
      {[...plongees].reverse().map((x, i) => (
        <div key={x.id} className={s.dive}>
          <div className={s.row} style={{ justifyContent: 'space-between' }}>
            <b>Plongée {plongees.length - i} · {fr(x.date)} · {x.formation}</b>
            {x.signee
              ? <span className={`${s.badge} ${s.bOk}`}>Signée ✓</span>
              : <button className={s.btn} onClick={() => signer(x.id, true)}>Signer</button>}
          </div>
          <p className={s.small}>{[x.site, x.prof && `${x.prof} m`, x.duree && `${x.duree} min`, x.temp && `${x.temp} °C`].filter(Boolean).join(' · ')}</p>
          <Profil prof={x.prof} duree={x.duree} />
          {x.exercices && x.exercices.length > 0 && <p className={s.small}>Exercices : {x.exercices.map((k) => (SAVOIR_FAIRE[x.formation] || [])[k]).filter(Boolean).join(', ')}</p>}
          {x.remarque && <p className={s.small}>« {x.remarque} »</p>}
          <div className={`${s.row} ${s.mt}`}>
            {x.signee && <button className={s.btnGhost} onClick={() => signer(x.id, false)}>Retirer ma signature</button>}
            <button className={s.btnRed} onClick={() => supprimer(x.id)}>Supprimer</button>
          </div>
        </div>
      ))}
    </div>
  );
}

function ProgressionPro({ e }) {
  const [lignes, setLignes] = useState([]);
  const sf = SAVOIR_FAIRE[e.formation] || [];
  const charger = useCallback(async () => {
    const { data } = await sb().from('progression').select('*').eq('eleve', e.id).eq('formation', e.formation);
    setLignes(data || []);
  }, [e.id, e.formation]);
  useEffect(() => { charger(); }, [charger]);
  async function valider(i, v) {
    const l = lignes.find((x) => x.idx === i) || {};
    await sb().from('progression').upsert({ eleve: e.id, formation: e.formation, idx: i, coche_eleve: !!l.coche_eleve, valide: v });
    charger();
  }
  return (
    <div className={s.card}>
      <p className={s.h3}>Fiche de progression · {e.formation}</p>
      {sf.map((n, i) => {
        const l = lignes.find((x) => x.idx === i) || {};
        return (
          <div key={i} className={s.sk}>
            <span>{n}{l.coche_eleve && !l.valide && <span className={`${s.badge} ${s.bWait}`} style={{ marginLeft: 8 }}>coché par l&apos;élève</span>}</span>
            <label className={s.opt} style={{ padding: 0 }}><input type="checkbox" checked={!!l.valide} onChange={(x) => valider(i, x.target.checked)} />Validé</label>
          </div>
        );
      })}
    </div>
  );
}

function QuizPro({ e, quiz, charger }) {
  const [com, setCom] = useState({});
  async function corriger(q) {
    await sb().from('quiz').update({ corrige: true, commentaire: (com[q.id] || '').trim() || null }).eq('id', q.id);
    charger();
  }
  return (
    <div className={s.card}>
      <p className={s.h3}>Quiz</p>
      {quiz.length === 0 && <p className={s.mut}>Aucun quiz envoyé.</p>}
      {quiz.map((q) => {
        const qs = QUIZ[q.formation] || [];
        const faux = qs.map((x, i) => ({ ...x, r: q.reponses[i] })).filter((x) => x.r !== x.a);
        const revoir = [...new Set(faux.map((x) => x.c))].join(', ');
        return (
          <div key={q.id} className={s.dive}>
            <div className={s.row} style={{ justifyContent: 'space-between' }}>
              <b>{fr(q.cree_le)} · {q.formation} · {q.score} / {q.total}</b>
              <span className={`${s.badge} ${q.corrige ? s.bOk : s.bWait}`}>{q.corrige ? 'Corrigé' : 'À corriger'}</span>
            </div>
            {faux.map((x, i) => (
              <p key={i} className={s.small}>✗ {x.t} · a répondu « {x.r === null || x.r === undefined ? '—' : x.o[x.r]} » au lieu de « {x.o[x.a]} »</p>
            ))}
            {q.corrige
              ? q.commentaire && <p className={`${s.note} ${s.mt}`}>Ta correction : {q.commentaire}</p>
              : (
                <div className={`${s.row} ${s.mt}`}>
                  <input className={s.input} style={{ flex: 1, minWidth: 200 }} placeholder={revoir ? `À revoir : ${revoir}` : 'Bravo, rien à revoir !'}
                    value={com[q.id] === undefined ? (revoir ? `Revois : ${revoir}.` : 'Bravo, tout est bon !') : com[q.id]}
                    onChange={(x) => setCom({ ...com, [q.id]: x.target.value })} />
                  <button className={s.btn} onClick={() => corriger(q)}>Envoyer la correction</button>
                </div>
              )}
          </div>
        );
      })}
    </div>
  );
}

function PaiementsPro({ e, paiements, faites, maj, charger }) {
  const [f, setF] = useState({ date: aujourdhui(), montant: '', moyen: 'Espèces', note: '' });
  const [total, setTotal] = useState(e.pay_total);
  useEffect(() => setTotal(e.pay_total), [e.pay_total]);
  const b = bilanPaiement(e, paiements, faites);

  async function ajouter(x) {
    x.preventDefault();
    if (!(Number(f.montant) > 0)) return;
    await sb().from('paiements').insert({ eleve: e.id, date: f.date, montant: Number(f.montant), moyen: f.moyen, note: f.note.trim() || null });
    setF({ date: aujourdhui(), montant: '', moyen: f.moyen, note: '' });
    charger();
  }
  async function supprimer(id) {
    if (!window.confirm('Supprimer ce paiement ?')) return;
    await sb().from('paiements').delete().eq('id', id);
    charger();
  }
  return (
    <div className={s.card}>
      <p className={s.h3}>Paiements</p>
      <div className={s.nums}>
        <span><b>{eur(b.total)}</b> la formation</span>
        <span><b>{eur(b.paye)}</b> payés</span>
        <span><b>{eur(b.reste)}</b> restants</span>
      </div>
      <div className={b.retard ? s.note : s.good}>{b.retard ? `${eur(b.retard)} à régler aujourd'hui` : 'À jour'}</div>

      <div className={`${s.form} ${s.mt}`}>
        <div>
          <label className={s.label} htmlFor="pm">Mode de paiement</label>
          <select id="pm" className={s.select} value={e.pay_mode} onChange={(x) => maj({ pay_mode: x.target.value })}>
            <option value="forfait">Forfait complet</option>
            <option value="seance">À la séance ({eur(b.parSeance)} la plongée)</option>
          </select>
        </div>
        <div>
          <label className={s.label} htmlFor="pt">Prix de la formation (€)</label>
          <input id="pt" type="number" inputMode="decimal" min="0" className={s.input} value={total} onChange={(x) => setTotal(x.target.value)} onBlur={() => Number(total) !== Number(e.pay_total) && maj({ pay_total: Number(total) || 0 })} />
        </div>
      </div>

      {paiements.map((x) => (
        <div key={x.id} className={s.sk}>
          <span>{fr(x.date)} · {x.moyen}{x.note ? ` · ${x.note}` : ''}</span>
          <span className={s.row}><b>{eur(x.montant)}</b><button className={s.btnRed} style={{ minHeight: 34, padding: '4px 12px' }} onClick={() => supprimer(x.id)}>✕</button></span>
        </div>
      ))}

      <form onSubmit={ajouter} className={s.mt}>
        <p className={s.h3}>+ Noter un paiement</p>
        <div className={s.form}>
          <div><label className={s.label} htmlFor="ad">Date</label><input id="ad" type="date" className={s.input} required value={f.date} onChange={(x) => setF({ ...f, date: x.target.value })} /></div>
          <div><label className={s.label} htmlFor="am">Montant (€)</label><input id="am" type="number" inputMode="decimal" min="1" step="0.01" required className={s.input} value={f.montant} onChange={(x) => setF({ ...f, montant: x.target.value })} /></div>
          <div>
            <label className={s.label} htmlFor="ao">Moyen</label>
            <select id="ao" className={s.select} value={f.moyen} onChange={(x) => setF({ ...f, moyen: x.target.value })}>
              {MOYENS.map((m) => <option key={m}>{m}</option>)}
            </select>
          </div>
          <div><label className={s.label} htmlFor="an">Note (facultatif)</label><input id="an" className={s.input} value={f.note} onChange={(x) => setF({ ...f, note: x.target.value })} /></div>
        </div>
        <button className={`${s.btnPink} ${s.mt}`}>Enregistrer le paiement</button>
      </form>
    </div>
  );
}

function PhotosPro({ e, maj }) {
  const [lien, setLien] = useState(e.photos_lien || '');
  const [mdp, setMdp] = useState(e.photos_mdp || '');
  const [ok, setOk] = useState(false);
  async function enregistrer() {
    const l = lien.trim();
    if (l && !/^https?:\/\//i.test(l)) return;
    await maj({ photos_lien: l || null, photos_mdp: mdp.trim() || null });
    setOk(true);
  }
  return (
    <div className={s.card}>
      <p className={s.h3}>Photos et vidéos</p>
      <p className={s.small}>Dans la BeeStation, partage SEULEMENT le dossier Élèves / {e.prenom} {e.nom} / Photos-vidéos, avec un mot de passe et une date d&apos;expiration. Jamais le dossier entier de l&apos;élève.</p>
      <div className={`${s.form} ${s.mt}`}>
        <div className={s.full}><label className={s.label} htmlFor="pl">Lien de partage BeeStation</label><input id="pl" className={s.input} value={lien} onChange={(x) => { setLien(x.target.value); setOk(false); }} placeholder="https://…quickconnect.to/sharing/…" /></div>
        <div><label className={s.label} htmlFor="pw">Mot de passe du lien</label><input id="pw" className={s.input} value={mdp} onChange={(x) => { setMdp(x.target.value); setOk(false); }} /></div>
      </div>
      <button className={`${s.btn} ${s.mt}`} onClick={enregistrer}>Enregistrer</button>
      {ok && <p className={`${s.good} ${s.mt}`}>Enregistré : l&apos;élève voit le lien dans son espace.</p>}
    </div>
  );
}
