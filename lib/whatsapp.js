// Messages préremplis des boutons WhatsApp (28-29/11/2026).
// Accueil : phrase à finir par le client. Pages activités : phrase déjà finie.
// Paco répond ensuite avec sa réponse rapide (baptême/initiation, Niveau 1, cétacés, exploration).
const BASE = 'https://wa.me/262693873336';

const MESSAGES = {
  fr: {
    general: "Bonjour Paco, je viens de votre site. J'aimerais des infos sur : ",
    bapteme: "Bonjour Paco, je viens de votre site. J'aimerais des infos sur le baptême ou l'initiation.",
    formations: "Bonjour Paco, je viens de votre site. J'aimerais des infos sur les formations (Niveau 1…).",
    cetaces: "Bonjour Paco, je viens de votre site. J'aimerais des infos sur une sortie cétacés.",
    exploration: "Bonjour Paco, je viens de votre site. J'aimerais des infos sur les plongées d'exploration.",
    cadeau: 'Bonjour Paco, je voudrais offrir un bon cadeau.',
  },
  en: {
    general: "Hello Paco, I found your website. I'd like some information about: ",
    bapteme: "Hello Paco, I found your website. I'd like some information about the discovery dive or the initiation.",
    formations: "Hello Paco, I found your website. I'd like some information about the courses (Level 1…).",
    cetaces: "Hello Paco, I found your website. I'd like some information about a dolphin or whale trip.",
    exploration: "Hello Paco, I found your website. I'd like some information about guided dives.",
    cadeau: "Hello Paco, I'd like to buy a gift voucher.",
  },
  es: {
    general: 'Hola Paco, vengo de tu web. Me gustaría información sobre: ',
    bapteme: 'Hola Paco, vengo de tu web. Me gustaría información sobre el bautismo o la iniciación.',
    formations: 'Hola Paco, vengo de tu web. Me gustaría información sobre las formaciones (Nivel 1…).',
    cetaces: 'Hola Paco, vengo de tu web. Me gustaría información sobre una salida de cetáceos.',
    exploration: 'Hola Paco, vengo de tu web. Me gustaría información sobre las inmersiones de exploración.',
    cadeau: 'Hola Paco, me gustaría comprar un bono regalo.',
  },
};

const BY_PATH = {
  '/bapteme-initiation': 'bapteme',
  '/bon-cadeau': 'cadeau',
  '/formations': 'formations',
  '/cetaces': 'cetaces',
  '/exploration': 'exploration',
};

export function waTopic(pathname) {
  return BY_PATH[pathname] || 'general';
}

export function waUrl(topic = 'general', lang = 'fr') {
  const m = (MESSAGES[lang] || MESSAGES.fr)[topic] || MESSAGES.fr.general;
  return `${BASE}?text=${encodeURIComponent(m)}`;
}

// Lien WhatsApp avec un texte précis
export function waText(text) {
  return `${BASE}?text=${encodeURIComponent(text)}`;
}

// Suivi de conversion Google Ads (seulement si le visiteur a accepté les cookies), avec le même lien
export function waTrack(url) {
  if (typeof window !== 'undefined' && window.gtag_report_conversion) window.gtag_report_conversion(url);
}
