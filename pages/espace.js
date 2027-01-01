import { useEffect, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import { Cadre, PasPret, Connexion, ChoisirMdp, Injoignable, Deconnexion, Profil, useCompte, s } from '../components/espace/commun';
import {
  sb, espacePret, PLONGEES, LIVRETS, SAVOIR_FAIRE, QUIZ, AVIS_GOOGLE,
  eur, fr, aujourdhui, finCaci, caciOk, certificatRecu, bilanPaiement, plongeesComptees, erreursQuiz,
} from '../lib/espace';

const ONGLETS = [
  ['accueil', 'Accueil'], ['cours', 'Cours et quiz'], ['carnet', 'Mon carnet'],
  ['progression', 'Ma progression'], ['certificat', 'Certificat'], ['photos', 'Photos'],
];

export default function Espace() {
  const compte = useCompte();
  if (!espacePret) return <Cadre titre="Espace élève" etroit><h1 className={s.title}>Espace élève</h1><PasPret /></Cadre>;
  if (compte.charge) return <Cadre titre="Espace élève" etroit><p className={s.mut}>Chargement…</p></Cadre>;

  if (!compte.session) {
    return (
      <Cadre titre="Espace élève" etroit>
        <h1 className={s.title}>Espace élève</h1>
        <p className={s.sub}>Tes cours, ton carnet de plongée et ta progression. Pas encore inscrit ? <Link href="/inscription/"><a>Je m&apos;inscris</a></Link></p>
        <Connexion retour="/espace/" />
      </Cadre>
    );
  }

  if (compte.erreur) return <Injoignable titre="Espace élève" reessayer={compte.recharger} />;
  if (compte.choisirMdp) return <ChoisirMdp titre="Espace élève" compte={compte} />;

  const p = compte.profil;
  if (p && p.role === 'moniteur') {
    return (
      <Cadre titre="Espace élève" etroit>
        <h1 className={s.title}>Bonjour Paco</h1>
        <div className={s.card}><Link href="/pro/"><a className={s.btn}>Ouvrir mon espace moniteur</a></Link></div>
      </Cadre>
    );
  }
  if (!p || p.statut !== 'actif') {
    return (
      <Cadre titre="Espace élève" etroit>
        <h1 className={s.title}>Bonjour{p && p.prenom ? ` ${p.prenom}` : ''} !</h1>
        <div className={s.card}>
          {p && p.statut === 'refuse'
            ? <p className={s.mut}>Ton inscription n&apos;a pas été retenue. Écris à Paco sur WhatsApp si besoin.</p>
            : <p className={s.mut}>Ta demande est bien arrivée. Ton espace s&apos;ouvre dès que Paco l&apos;a acceptée.</p>}
        </div>
        <Deconnexion />
      </Cadre>
    );
  }
  return <EspaceEleve profil={p} recharger={compte.recharger} />;
}

function EspaceEleve({ profil: p, recharger }) {
  const [onglet, setOnglet] = useState('accueil');
  const [d, setD] = useState({ plongees: [], progression: [], quiz: [], paiements: [], blocage: 2 });
  const [modal, setModal] = useState(p.caci_statut === 'aucun' || p.caci_statut === 'refuse');

  const [etat, setEtat] = useState('charge'); // charge | ok | erreur
  const [pret, setPret] = useState(false); // données lues au moins une fois
  const numero = useRef(0);

  const charger = useCallback(async () => {
    numero.current += 1;
    const n = numero.current;
    const c = sb();
    const [pl, pr, qz, pa, rg] = await Promise.all([
      c.from('plongees').select('*').eq('eleve', p.id).order('date'),
      c.from('progression').select('*').eq('eleve', p.id).eq('formation', p.formation),
      c.from('quiz').select('*').eq('eleve', p.id).order('cree_le', { ascending: false }),
      c.from('paiements').select('*').eq('eleve', p.id).order('date'),
      c.from('reglages').select('blocage').eq('id', 1).maybeSingle(),
    ]);
    if (n !== numero.current) return; // une lecture plus récente est partie
    // Lecture ratée : on garde ce qui est affiché et on le dit, jamais des cases vides
    if (pl.error || pr.error || qz.error || pa.error) return setEtat('erreur');
    setEtat('ok');
    setPret(true);
    setD({
      plongees: pl.data || [], progression: pr.data || [], quiz: qz.data || [],
      paiements: pa.data || [], blocage: (rg.data && rg.data.blocage) || 2,
    });
  }, [p.id, p.formation]);
  useEffect(() => { charger(); }, [charger]);

  const caciManque = p.caci_statut === 'aucun' || p.caci_statut === 'refuse';
  const aller = (o) => { setOnglet(o); window.scrollTo(0, 0); };

  return (
    <Cadre titre="Mon espace">
      <h1 className={s.title}>Bonjour {p.prenom} !</h1>
      <p className={s.sub}>Ta formation : <b>{p.formation}</b></p>

      {caciManque && (
        <div className={s.alertRed} role="alert">
          {p.caci_statut === 'refuse' ? 'Paco te demande un nouveau certificat médical.' : 'Ton certificat médical n\'est pas encore déposé.'}
          {' '}<button className={s.btnPink} style={{ marginLeft: 8, minHeight: 36, padding: '6px 14px' }} onClick={() => aller('certificat')}>Le déposer</button>
        </div>
      )}

      <div className={s.tabs} role="tablist">
        {ONGLETS.map(([k, l]) => (
          <button key={k} role="tab" aria-selected={onglet === k} className={`${s.tab} ${onglet === k ? s.tabOn : ''}`} onClick={() => aller(k)}>{l}</button>
        ))}
      </div>

      {etat === 'erreur' && (
        <div className={s.alertRed} role="alert">
          Tes données n&apos;ont pas pu se charger. Rien n&apos;est effacé.
          {' '}<button className={s.btnPink} style={{ marginLeft: 8, minHeight: 36, padding: '6px 14px' }} onClick={charger}>Réessayer</button>
        </div>
      )}
      {etat === 'charge' && <p className={s.mut}>Chargement…</p>}
      {pret && onglet === 'accueil' && <Accueil p={p} d={d} aller={aller} />}
      {pret && onglet === 'cours' && <Cours p={p} d={d} charger={charger} />}
      {pret && onglet === 'carnet' && <Carnet p={p} d={d} charger={charger} />}
      {pret && onglet === 'progression' && <Progression p={p} d={d} charger={charger} />}
      {onglet === 'certificat' && <Certificat p={p} recharger={recharger} />}
      {onglet === 'photos' && <Photos p={p} />}

      <div className={s.mt}><Deconnexion /></div>

      {modal && (
        <div className={s.modalBg} role="dialog" aria-modal="true">
          <div className={s.modal}>
            <p className={s.h3} style={{ color: '#B0102F' }}>Ton certificat médical n&apos;est pas encore déposé</p>
            <p className={s.mut}>Sans certificat, Paco ne peut pas te certifier, et ton carnet se bloque.</p>
            <div className={`${s.row} ${s.mt}`}>
              <button className={s.btnPink} onClick={() => { setModal(false); aller('certificat'); }}>Déposer</button>
              <button className={s.btnGhost} onClick={() => setModal(false)}>Plus tard</button>
            </div>
          </div>
        </div>
      )}
    </Cadre>
  );
}

function Accueil({ p, d, aller }) {
  const need = PLONGEES[p.formation] || 5;
  const faites = plongeesComptees(p, d.plongees);
  const b = bilanPaiement(p, d.paiements, faites);
  const sf = SAVOIR_FAIRE[p.formation] || [];
  const valides = d.progression.filter((x) => x.valide).length;
  return (
    <div className={s.grid}>
      <div className={s.card}>
        <p className={s.h3}>Mes plongées</p>
        <div className={s.counter}>{Math.min(faites, need)} / {need}</div>
        <div className={s.bar}><div className={s.barIn} style={{ width: `${Math.min(100, (faites / need) * 100)}%` }} /></div>
        <p className={`${s.small} ${s.mt}`}>Plongées de ma formation.</p>
        <button className={`${s.btnSec} ${s.mt}`} onClick={() => aller('carnet')}>Mon carnet</button>
      </div>
      <div className={s.card}>
        <p className={s.h3}>Ma progression</p>
        <div className={s.counter}>{valides} / {sf.length}</div>
        <div className={s.bar}><div className={s.barIn} style={{ width: `${sf.length ? (valides / sf.length) * 100 : 0}%` }} /></div>
        <p className={`${s.small} ${s.mt}`}>Savoir-faire validés.</p>
        <button className={`${s.btnSec} ${s.mt}`} onClick={() => aller('progression')}>Voir la fiche</button>
      </div>
      <div className={s.card}>
        <p className={s.h3}>Mes paiements</p>
        <div className={s.nums}>
          <span><b>{eur(b.total)}</b> la formation</span>
          <span><b>{eur(b.paye)}</b> payés</span>
          <span><b>{eur(b.reste)}</b> restants</span>
        </div>
        <div className={b.retard ? s.note : s.good}>
          {b.retard ? `${eur(b.retard)} à régler` : 'À jour'}
          {p.pay_mode === 'seance' ? ` · à la séance (${eur(b.parSeance)} la plongée)` : ''}
        </div>
      </div>
    </div>
  );
}

function Cours({ p, d, charger }) {
  const lien = LIVRETS[p.formation];
  const questions = QUIZ[p.formation];
  const [rep, setRep] = useState({});
  const [res, setRes] = useState(null);
  const [err, setErr] = useState('');
  const [occupe, setOccupe] = useState(false);
  // Le quiz qu'on vient de finir est déjà affiché juste au-dessus
  const anciens = d.quiz.slice(res ? 1 : 0);

  async function envoyer() {
    const reponses = questions.map((_, i) => (rep[i] === undefined ? null : rep[i]));
    const score = questions.filter((q, i) => reponses[i] === q.a).length;
    setOccupe(true);
    setErr('');
    const { error } = await sb().from('quiz').insert({ eleve: p.id, formation: p.formation, reponses, score, total: questions.length });
    setOccupe(false);
    if (error) return setErr('Ton quiz n\'a pas pu partir. Tes réponses sont toujours là : réessaie.');
    setRes({ score, reponses, formation: p.formation });
    charger();
  }

  return (
    <>
      <div className={s.card}>
        <p className={s.h3}>Le livret de cours {p.formation}</p>
        <p className={s.mut}>Tout le cours théorique, à lire avant chaque plongée.</p>
        {lien
          ? <a className={`${s.btn} ${s.mt}`} href={lien} target="_blank" rel="noopener noreferrer">Ouvrir le livret</a>
          : <p className={`${s.note} ${s.mt}`}>Le livret arrive bientôt ici. Paco te le donne en attendant.</p>}
      </div>

      <div className={s.card}>
        <p className={s.h3}>Quiz {p.formation}</p>
        {!questions && <p className={s.mut}>Le quiz de cette formation arrive bientôt.</p>}
        {questions && !res && (
          <>
            <p className={s.mut}>Ce n&apos;est pas un examen : ta correction s&apos;affiche dès que tu as fini.</p>
            {questions.map((q, i) => (
              <fieldset key={i} className={`${s.q} ${s.mt}`} style={{ border: 0 }}>
                <legend style={{ fontWeight: 600 }}>{i + 1}. {q.t}</legend>
                {q.o.map((o, j) => (
                  <label key={j} className={s.opt}>
                    <input type="radio" name={`q${i}`} checked={rep[i] === j} onChange={() => setRep({ ...rep, [i]: j })} />{o}
                  </label>
                ))}
              </fieldset>
            ))}
            <button className={s.btnPink} disabled={occupe || Object.keys(rep).length < questions.length} onClick={envoyer}>
              {Object.keys(rep).length < questions.length ? `Réponds aux ${questions.length} questions` : 'Voir ma correction'}
            </button>
            {err && <p className={s.err} role="alert">{err}</p>}
          </>
        )}
        {questions && res && (
          <>
            <p className={s.good}>Tu as {res.score} / {questions.length}.</p>
            <Correction quiz={res} />
            <button className={`${s.btnGhost} ${s.mt}`} onClick={() => { setRes(null); setRep({}); }}>Refaire le quiz</button>
          </>
        )}
      </div>

      {anciens.length > 0 && (
        <div className={s.card}>
          <p className={s.h3}>Mes quiz corrigés</p>
          {anciens.map((q) => (
            <div key={q.id} className={s.sk} style={{ display: 'block' }}>
              <div className={s.row} style={{ justifyContent: 'space-between' }}>
                <span>{fr(q.cree_le)} · {q.formation} · <b>{q.score} / {q.total}</b></span>
                <span className={`${s.badge} ${s.bOk}`}>Corrigé ✓</span>
              </div>
              <Correction quiz={q} />
              {q.commentaire && <p className={`${s.note} ${s.mt}`}>Paco : {q.commentaire}</p>}
            </div>
          ))}
        </div>
      )}
    </>
  );
}

// Correction affichée tout de suite : la réponse donnée, la bonne, et le chapitre à relire
function Correction({ quiz }) {
  const faux = erreursQuiz(quiz);
  if (!faux.length) return <p className={`${s.small} ${s.mt}`}>Bravo, tout est bon !</p>;
  return (
    <div className={s.mt}>
      {faux.map((q, i) => (
        <div key={i} className={s.mt}>
          <p style={{ fontWeight: 600 }}>{q.t}</p>
          <p className={s.small}>Ta réponse : {q.o[q.r] === undefined ? '—' : q.o[q.r]}</p>
          <p className={s.small}>Bonne réponse : <b>{q.o[q.a]}</b></p>
          <p className={s.small}>À revoir dans ton livret : {q.c}</p>
        </div>
      ))}
    </div>
  );
}

function Carnet({ p, d, charger }) {
  const sf = SAVOIR_FAIRE[p.formation] || [];
  const vide = { date: aujourdhui(), site: '', prof: '', duree: '', temp: '', exercices: [], remarque: '' };
  const [f, setF] = useState(vide);
  const [ouvert, setOuvert] = useState(false);
  const [err, setErr] = useState('');
  const mesPlongees = d.plongees.filter((x) => x.formation === p.formation);
  const ok = certificatRecu(p);
  const bloque = !ok && mesPlongees.length >= d.blocage - 1;
  const need = PLONGEES[p.formation] || 5;
  const faites = plongeesComptees(p, d.plongees);

  async function ajouter(e) {
    e.preventDefault();
    setErr('');
    const ligne = {
      eleve: p.id, formation: p.formation, date: f.date, site: f.site.trim() || null,
      prof: f.prof || null, duree: f.duree || null, temp: f.temp || null,
      exercices: f.exercices, remarque: f.remarque.trim() || null,
    };
    const { error } = await sb().from('plongees').insert(ligne);
    if (error) return setErr('La plongée n\'a pas pu être enregistrée. As-tu déposé ton certificat ?');
    // Les exercices cochés cochent aussi la fiche de progression
    const dejaValides = new Set(d.progression.filter((x) => x.valide).map((x) => x.idx));
    const lignes = f.exercices.filter((i) => !dejaValides.has(i))
      .map((idx) => ({ eleve: p.id, formation: p.formation, idx, coche_eleve: true }));
    const pr = lignes.length ? await sb().from('progression').upsert(lignes) : {};
    if (pr.error) setErr('Ta plongée est enregistrée, mais pas les exercices dans « Ma progression ». Coche-les là-bas.');
    setF(vide); setOuvert(false); charger();
  }

  async function supprimer(id) {
    if (!window.confirm('Supprimer cette plongée ?')) return;
    setErr('');
    const { error } = await sb().from('plongees').delete().eq('id', id);
    if (error) return setErr('La plongée n\'a pas pu être supprimée. Réessaie.');
    charger();
  }

  const toggle = (i) => setF({ ...f, exercices: f.exercices.includes(i) ? f.exercices.filter((x) => x !== i) : [...f.exercices, i].sort((a, b) => a - b) });

  return (
    <>
      <div className={s.card}>
        <div className={s.row} style={{ justifyContent: 'space-between' }}>
          <div><p className={s.h3}>Mon carnet de plongée</p><p className={s.small}>{faites} / {need} plongées{p.formation === 'Niveau 1' ? ' (les plongées du PE12 comptent, 3 au plus)' : ''}</p></div>
          {!bloque && !ouvert && <button className={s.btnPink} onClick={() => setOuvert(true)}>+ Ajouter une plongée</button>}
        </div>
        {bloque && <p className={`${s.alertRed} ${s.mt}`}>Carnet bloqué : dépose ton certificat médical pour continuer.</p>}
        {ouvert && (
          <form onSubmit={ajouter} className={s.mt}>
            <div className={s.form}>
              <div><label className={s.label} htmlFor="dd">Date</label><input id="dd" type="date" className={s.input} required value={f.date} max={aujourdhui()} onChange={(e) => setF({ ...f, date: e.target.value })} /></div>
              <div><label className={s.label} htmlFor="ds">Site</label><input id="ds" className={s.input} value={f.site} onChange={(e) => setF({ ...f, site: e.target.value })} placeholder="Cap La Houssaye" /></div>
              <div><label className={s.label} htmlFor="dp">Profondeur max (m)</label><input id="dp" type="number" inputMode="decimal" min="0" max="60" step="0.1" className={s.input} value={f.prof} onChange={(e) => setF({ ...f, prof: e.target.value })} /></div>
              <div><label className={s.label} htmlFor="du">Durée (min)</label><input id="du" type="number" inputMode="numeric" min="0" max="180" className={s.input} value={f.duree} onChange={(e) => setF({ ...f, duree: e.target.value })} /></div>
              <div><label className={s.label} htmlFor="dt">Température de l&apos;eau (°C)</label><input id="dt" type="number" inputMode="decimal" min="10" max="35" step="0.5" className={s.input} value={f.temp} onChange={(e) => setF({ ...f, temp: e.target.value })} /></div>
              <div className={s.full}>
                <span className={s.label}>Exercices faits</span>
                {sf.map((n, i) => (
                  <label key={i} className={s.opt}><input type="checkbox" checked={f.exercices.includes(i)} onChange={() => toggle(i)} />{n}</label>
                ))}
              </div>
              <div className={s.full}><label className={s.label} htmlFor="dr">Ce que j&apos;ai vu, ce que j&apos;ai ressenti</label><textarea id="dr" className={s.textarea} value={f.remarque} onChange={(e) => setF({ ...f, remarque: e.target.value })} /></div>
            </div>
            <div className={`${s.row} ${s.mt}`}>
              <button className={s.btnPink}>Enregistrer</button>
              <button type="button" className={s.btnGhost} onClick={() => setOuvert(false)}>Annuler</button>
            </div>
          </form>
        )}
        {err && <p className={s.err} role="alert">{err}</p>}
      </div>

      {[...d.plongees].reverse().map((x, i) => (
        <div key={x.id} className={s.dive} style={{ background: '#fff' }}>
          <div className={s.row} style={{ justifyContent: 'space-between' }}>
            <b>Plongée {d.plongees.length - i} · {fr(x.date)}{x.formation !== p.formation ? ` · ${x.formation}` : ''}</b>
            <span className={`${s.badge} ${x.signee ? s.bOk : s.bWait}`}>{x.signee ? 'Validée ✓' : 'Retirée par Paco'}</span>
          </div>
          <p className={s.small}>{[x.site, x.prof && `${x.prof} m`, x.duree && `${x.duree} min`, x.temp && `${x.temp} °C`].filter(Boolean).join(' · ')}</p>
          <Profil prof={x.prof} duree={x.duree} />
          {x.exercices && x.exercices.length > 0 && <p className={s.small}>Exercices : {x.exercices.map((k) => (SAVOIR_FAIRE[x.formation] || [])[k]).filter(Boolean).join(', ')}</p>}
          {x.remarque && <p className={s.small}>« {x.remarque} »</p>}
          <button className={`${s.btnRed} ${s.mt}`} onClick={() => supprimer(x.id)}>Supprimer</button>
        </div>
      ))}
    </>
  );
}

function Progression({ p, d, charger }) {
  const sf = SAVOIR_FAIRE[p.formation] || [];
  const ligne = (i) => d.progression.find((x) => x.idx === i) || {};
  const [enCours, setEnCours] = useState({}); // cases en train de s'enregistrer
  const [err, setErr] = useState('');
  async function cocher(i, v) {
    setErr('');
    setEnCours((x) => ({ ...x, [i]: v }));
    const { error } = await sb().from('progression').upsert({ eleve: p.id, formation: p.formation, idx: i, coche_eleve: v });
    if (error) setErr(`« ${sf[i]} » n'a pas pu être enregistré. Vérifie ta connexion internet, puis réessaie.`);
    else await charger();
    setEnCours((x) => { const y = { ...x }; delete y[i]; return y; });
  }
  return (
    <div className={s.card}>
      <p className={s.h3}>Ma fiche de progression · {p.formation}</p>
      <p className={s.small}>Coche ce que tu sais faire : c&apos;est validé tout de suite.</p>
      {err && <p className={s.err} role="alert">{err}</p>}
      {sf.map((n, i) => {
        const l = ligne(i);
        const coche = i in enCours ? enCours[i] : !!l.valide;
        return (
          <div key={i} className={s.sk}>
            <label className={s.opt} style={{ padding: 0 }}>
              <input type="checkbox" checked={coche} disabled={i in enCours} onChange={(e) => cocher(i, e.target.checked)} />{n}
            </label>
            {l.valide && <span className={`${s.badge} ${s.bOk}`}>Validé ✓</span>}
          </div>
        );
      })}
    </div>
  );
}

function Certificat({ p, recharger }) {
  const [err, setErr] = useState('');
  const [occupe, setOccupe] = useState(false);

  async function deposer(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    setErr('');
    if (file.size > 10 * 1024 * 1024) return setErr('Fichier trop lourd (10 Mo au plus). Prends une photo plus légère.');
    setOccupe(true);
    const ext = (file.name.split('.').pop() || 'pdf').toLowerCase().replace(/[^a-z0-9]/g, '');
    const chemin = `${p.id}/${Date.now()}.${ext}`;
    const up = await sb().storage.from('certificats').upload(chemin, file, { contentType: file.type || undefined });
    if (up.error) { setOccupe(false); return setErr('Le dépôt n\'a pas marché. Envoie un PDF ou une photo (JPG, PNG).'); }
    const r = await sb().rpc('deposer_caci', { chemin });
    setOccupe(false);
    if (r.error) return setErr('Le dépôt n\'a pas marché. Réessaie.');
    recharger();
  }

  const etat = {
    aucun: ['Pas encore déposé', s.bKo],
    envoye: ['Déposé ✓', s.bOk],
    valide: caciOk(p) ? ['Déposé ✓', s.bOk] : ['À refaire', s.bKo],
    refuse: ['À refaire', s.bKo],
  }[p.caci_statut];

  return (
    <>
      <div className={s.card}>
        <div className={s.row} style={{ justifyContent: 'space-between' }}>
          <p className={s.h3}>Mon certificat médical</p>
          <span className={`${s.badge} ${etat[1]}`}>{etat[0]}</span>
        </div>
        {p.caci_statut === 'valide' && p.caci_date && (
          <p className={caciOk(p) ? s.good : s.note}>
            Certificat du {fr(p.caci_date)}, valable jusqu&apos;au {fr(finCaci(p.caci_date))}.
            {!caciOk(p) && ' Il faut un certificat de moins d\'un an au début de ta formation : demande un nouveau certificat.'}
          </p>
        )}
        {p.caci_statut === 'refuse' && p.caci_note && <p className={s.note}>Paco : {p.caci_note}</p>}
        <p className={`${s.mut} ${s.mt}`}>Il faut un certificat médical de moins d&apos;un an au début de chaque formation. Sans certificat, pas de certification.</p>
        <ol className={s.mut} style={{ paddingLeft: 20, marginTop: 10 }}>
          <li>Télécharge le modèle et apporte-le à ton médecin.</li>
          <li>Prends-le en photo ou scanne-le une fois signé.</li>
          <li>Dépose-le ici. Seul Paco le voit.</li>
        </ol>
        <div className={`${s.row} ${s.mt}`}>
          <a className={s.btnSec} href="/docs/modele-certificat-medical.pdf" download>Télécharger le modèle</a>
          {!caciOk(p) && (
            <label className={s.btnPink} style={{ cursor: occupe ? 'default' : 'pointer' }}>
              {occupe ? 'Envoi…' : p.caci_statut === 'envoye' ? 'Remplacer mon certificat' : 'Déposer mon certificat'}
              <input type="file" accept="application/pdf,image/*" onChange={deposer} disabled={occupe} style={{ display: 'none' }} />
            </label>
          )}
        </div>
        {err && <p className={s.err}>{err}</p>}
      </div>
    </>
  );
}

function Photos({ p }) {
  return (
    <div className={s.grid}>
      <div className={s.card}>
        <p className={s.h3}>Mes photos et vidéos</p>
        {p.photos_lien ? (
          <>
            <p className={s.mut}>Paco a déposé tes photos. Le lien s&apos;ouvre avec ce mot de passe :</p>
            {p.photos_mdp && <p className={s.mt}><b style={{ fontSize: '1.2rem', letterSpacing: '.05em' }}>{p.photos_mdp}</b></p>}
            <a className={`${s.btn} ${s.mt}`} href={p.photos_lien} target="_blank" rel="noopener noreferrer">Voir et télécharger</a>
          </>
        ) : <p className={s.mut}>Tes photos et vidéos arrivent ici après tes plongées.</p>}
      </div>
      <div className={s.card}>
        <p className={s.h3}>Tu as aimé ta formation ?</p>
        <p className={s.mut}>Si tu veux, laisse un avis à Paco sur Google. C&apos;est libre et ça l&apos;aide beaucoup.</p>
        <a className={`${s.btnSec} ${s.mt}`} href={AVIS_GOOGLE} target="_blank" rel="noopener noreferrer">⭐ Laisser un avis Google</a>
      </div>
    </div>
  );
}
