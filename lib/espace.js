// ============================================================
//  ESPACE ÉLÈVE / ESPACE MONITEUR — réglages et données
// ============================================================
import { createClient } from '@supabase/supabase-js';

// Adresse et clé PUBLIQUE (anon / publishable) du projet Supabase de Paco.
// Ces deux valeurs sont faites pour être visibles : la sécurité vient des règles
// de la base (RLS, fichier supabase/espace-eleve.sql). Ne JAMAIS mettre ici la
// clé « service_role » / « secret ».
export const SUPABASE_URL = 'https://oylsrjngoajzppuziuol.supabase.co';
export const SUPABASE_ANON_KEY = 'sb_publishable_W1tVuqIQ9NlkqUD7NHUOPw_Z0Nl9YKy';

export const espacePret = !SUPABASE_URL.startsWith('REMPLACER');

let client = null;
// Ce que dit le lien reçu par e-mail, lu une seule fois à l'arrivée sur la page
export const arrivee = { lienPerime: false, mdpOublie: false };

function lireArrivee() {
  if (typeof window === 'undefined') return;
  const requete = new URLSearchParams(window.location.search);
  const hash = new URLSearchParams(window.location.hash.slice(1));
  // Lien expiré ou déjà utilisé : l'adresse contient une erreur
  arrivee.lienPerime = ['error', 'error_code', 'error_description'].some((k) => hash.has(k) || requete.has(k));
  // « ?mdp=1 » : lien demandé pour choisir un nouveau mot de passe
  arrivee.mdpOublie = requete.has('mdp') && hash.has('access_token');
}

export function sb() {
  if (!espacePret) return null;
  if (!client) {
    lireArrivee();
    client = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      // Si Supabase lisait un lien périmé, il effacerait la session ouverte sur l'appareil :
      // on ne le lui montre pas, l'élève reste connecté.
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: !arrivee.lienPerime },
    });
  }
  return client;
}

export const AVIS_GOOGLE = 'https://g.page/r/CdSyR55qdAJUEBE/review';

// Formations proposées dans l'espace élève
export const FORMATIONS = ['PE12', 'Niveau 1', 'PE40', 'PA20'];

// Nombre de plongées prévues par formation
export const PLONGEES = { 'Niveau 1': 5, PE12: 3, PE40: 4, PA20: 6 };

// Prix de la formation (grille tarifaire)
export const PRIX = { 'Niveau 1': 450, PE12: 270, PE40: 320, PA20: 480 };

export const MOYENS = ['Espèces', 'Virement', 'Wero', 'Revolut', 'Carte'];

// Livrets de cours : liens de partage BeeStation (à compléter par Paco).
// Laisser '' tant que le lien n'existe pas : l'élève voit « bientôt disponible ».
export const LIVRETS = {
  'Niveau 1': 'http://yhpg1h8vk5xgnlf9ztxfkg62s62553o.quickconnect.to/sharing/xoBJWeaPc',
  PE12: '',
  PE40: '',
  PA20: '',
};

// Fiche de progression : savoir-faire par formation
export const SAVOIR_FAIRE = {
  'Niveau 1': [
    'Mise à l\'eau et sortie',
    'Signes de plongée',
    'Lâcher et reprise d\'embout',
    'Vidage de masque',
    'Palmage',
    'Stabilisation au gilet',
    'Partage d\'air avec le moniteur',
    'Remontée contrôlée et palier',
  ],
  PE12: [
    'Mise à l\'eau (saut droit ou bascule arrière)',
    'Respirer sur le détendeur, ne jamais bloquer',
    'Équilibrer ses oreilles',
    'Lâcher et reprendre l\'embout',
    'Vider son masque',
    'Palmer à plat, jambes tendues',
    'S\'immerger en phoque',
    'Se stabiliser : poumon ballast, puis gilet',
    'Panne d\'air : signe et octopus du moniteur',
    'Connaître et faire les signes',
    'Suivre le guide, montrer son manomètre',
    'Remonter lentement et faire le palier',
    'Gilet gonflé en surface, retour au bateau',
    'Respecter le milieu : ne rien toucher',
  ],
  PA20: [
    'S\'équiper et se mettre à l\'eau',
    'S\'immerger, se propulser, se stabiliser',
    'Respecter le milieu',
    'Planifier la plongée avec le DP',
    'Être attentif au matériel des équipiers',
    'Évoluer en autonomie',
    'Intervenir et porter assistance',
  ],
  // À confirmer par Paco
  PE40: [
    'Descendre dans le bleu jusqu\'à 40 m',
    'Se stabiliser en pleine eau',
    'Reconnaître la narcose et réagir',
    'Gérer son air et sa réserve',
    'Panne d\'air : octopus du guide',
    'Lire son ordinateur et faire ses paliers',
    'Remonter en palanquée',
  ],
};

// Quiz (non sanctionnant). c = chapitre à revoir si erreur.
export const QUIZ = {
  'Niveau 1': [
    { t: 'Pression absolue à 20 m ?', o: ['2 bars', '3 bars', '4 bars'], a: 1, c: 'Les pressions' },
    { t: 'Un ballon de 10 L emmené à 10 m fait…', o: ['10 L', '5 L', '20 L'], a: 1, c: 'Pressions et volumes' },
    { t: 'Pour passer juste au-dessus d\'un rocher…', o: ['J\'inspire un peu plus', 'Je palme fort vers le haut', 'Je gonfle beaucoup mon gilet'], a: 0, c: 'La flottabilité' },
    { t: 'Bloquer sa respiration à la remontée peut causer…', o: ['Une narcose', 'Une surpression pulmonaire', 'Un essoufflement'], a: 1, c: 'Les accidents' },
    { t: 'Mes oreilles à la remontée ?', o: ['Je fais Valsalva', 'Rien, elles s\'équilibrent seules', 'Je redescends un peu'], a: 1, c: 'Les oreilles' },
    { t: 'Palier de sécurité du Niveau 1 ?', o: ['3 min entre 3 et 5 m', '1 min à 10 m', '5 min à 6 m'], a: 0, c: 'La remontée et le palier' },
    { t: 'Je suis essoufflé, je…', o: ['Palme plus vite', 'Arrête l\'effort et expire à fond', 'Remonte vite'], a: 1, c: 'L\'essoufflement' },
    { t: 'Monter au Maïdo après la plongée ?', o: ['Après 2 h', 'Après 12 h', 'Après 24 h'], a: 2, c: 'Après la plongée' },
  ],
};

// Correction automatique : les questions ratées d'un quiz envoyé
export function erreursQuiz(quiz) {
  const reponses = quiz.reponses || [];
  return (QUIZ[quiz.formation] || [])
    .map((q, i) => ({ ...q, r: reponses[i] }))
    .filter((q) => q.r !== q.a);
}

// ---------- petites aides ----------
export const eur = (n) => Number(n || 0).toLocaleString('fr-FR') + ' €';

export function aujourdhui() {
  const d = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function fr(iso) {
  if (!iso) return '';
  const [y, m, d] = String(iso).slice(0, 10).split('-');
  return `${d}/${m}/${y}`;
}

// Certificat médical valable 1 an à partir de sa date
export function finCaci(iso) {
  if (!iso) return null;
  const [y, m, d] = iso.split('-').map(Number);
  const f = new Date(y + 1, m - 1, d);
  const p = (x) => String(x).padStart(2, '0');
  return `${f.getFullYear()}-${p(f.getMonth() + 1)}-${p(f.getDate())}`;
}

// Le certificat couvre-t-il le début de la formation (moins d'un an à cette date) ?
export function caciOk(profil) {
  if (!profil || profil.caci_statut !== 'valide' || !profil.caci_date) return false;
  const debut = profil.formation_debut || aujourdhui();
  return finCaci(profil.caci_date) > debut;
}

// Carnet ouvert dès que le certificat est déposé (Paco, 28/12/2026), sans attendre Paco.
// Même règle dans la base : fonction carnet_ouvert (supabase/espace-eleve.sql).
export function certificatRecu(profil) {
  return !!profil && (profil.caci_statut === 'envoye' || caciOk(profil));
}

export function age(iso) {
  if (!iso) return null;
  const b = new Date(iso);
  const n = new Date();
  let a = n.getFullYear() - b.getFullYear();
  if (n.getMonth() < b.getMonth() || (n.getMonth() === b.getMonth() && n.getDate() < b.getDate())) a--;
  return a;
}

// Paiements : total payé, dû à ce jour, reste
export function bilanPaiement(profil, paiements, nbPlongees) {
  const total = Number(profil.pay_total || 0);
  const paye = paiements.reduce((s, p) => s + Number(p.montant || 0), 0);
  const parSeance = Math.round(total / (PLONGEES[profil.formation] || 5));
  const du = profil.pay_mode === 'seance' ? Math.min(total, parSeance * nbPlongees) : total;
  return { total, paye, reste: Math.max(0, total - paye), retard: Math.max(0, du - paye), parSeance };
}

// Plongées qui comptent pour la formation en cours.
// Règle de Paco : les plongées du PE12 (3 au plus) comptent pour le Niveau 1.
// Le baptême ne compte jamais (il n'est pas noté dans le carnet).
export function plongeesComptees(profil, plongees) {
  const f = profil.formation;
  const ok = plongees.filter((p) => p.signee);
  if (f === 'Niveau 1') {
    const pe12 = ok.filter((p) => p.formation === 'PE12').length;
    return Math.min(3, pe12) + ok.filter((p) => p.formation === 'Niveau 1').length;
  }
  return ok.filter((p) => p.formation === f).length;
}
