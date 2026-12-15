const fr = {
  nav: {
    activities: 'Activités',
    pricing: 'Tarifs',
    shop: 'Shop',
    cetaceans: 'Cétacés',
    reviews: 'Avis',
    about: 'Paco',
    contact: 'Contact',
    sub: 'Centre de plongée',
  },

  hero: {
    gift_label: 'BON CADEAU',
    gift_noel: 'à Noël',
    gift_title: 'Offrez une rencontre avec l\'océan.',
    gift_text: 'Prêt en 24 h',
    title: 'Plongez dans\nl\'extraordinaire',
    subtitle:
      `Centre de plongée à Saint-Gilles-les-Bains : baptêmes, formations et sorties cétacés avec un moniteur diplômé d'État.`,
    cta_call: 'Appeler Paco',
    cta_instagram: 'Instagram',
    location: 'Saint-Gilles-les-Bains · La Réunion',
  },

  stats: {
    rating: '5,0',
    rating_label: '+100 avis Google',
    rating_count: '',
    experience: '+20 ans',
    experience_label: "d'expérience internationale",
    languages: '3 langues',
    languages_label: 'Français · English · Español',
    group: 'Petit groupe',
    group_label: 'par sortie, encadrement privé',
  },

  activities: {
    eyebrow: 'Nos activités',
    title: 'Quelle aventure vous ressemble ?',
    subtitle: `Choisissez l'expérience qui vous correspond. Découvrez la plongée, partez à la rencontre des cétacés lors d'une mise à l'eau, formez-vous ou explorez les plus beaux sites de plongée de La Réunion.`,
    items: [
      {
        slug: 'bapteme-initiation',
        emoji: '🤿',
        title: 'Baptême & Initiation',
        description: `Découvrez la plongée grâce à deux expériences adaptées à vos envies, accessibles dès 8 ans.`,
        price: 'À partir de 90€',
      },
      {
        slug: 'formations',
        emoji: '📋',
        title: 'Formations',
        description: ` Du Niveau 1 au Niveau 3, développez vos compétences avec des formations ANMP reconnues à l'international. Nitrox et formations complémentaires sur demande.`,
        price: 'À partir de 180€',
      },
      {
        slug: 'cetaces',
        emoji: '🐋',
        title: 'Sorties cétacés',
        description: `Dauphins toute l'année et Baleines de juillet à septembre Sorties avec mise à l'eau dans le respect des animaux.`,
        price: 'À partir de 90€',
      },
      {
        slug: 'exploration',
        emoji: '🌊',
        title: 'Exploration encadrée',
        description: `Explorez les plus beaux sites de plongée de La Réunion, en petits groupes et encadré par un moniteur diplômé d'État.`,
        price: 'À partir de 65€',
      },
    ],
  },

  pricing: {
    eyebrow: 'Tarifs',
    title: 'Des prix clairs, tout compris',
    subtitle: `Tous les tarifs sont indiqués TTC. Matériel fourni selon l'activité.`,
    note1:'* Pour toutes autres formations ou spécialité - sur demande',
    note2: 'Tarifs en vigueur · Certification incluse dans les formations · Matériel fourni',
    categories: [
      {
        title: 'Baptême & Initiation',
        rows: [
          { label: 'Baptême · 20-30 min · 6m max · seul avec Paco', price: '90€' },
          { label: "Initiation · 40-50 min · 6m max · à 2 ou à plusieurs · compte comme la 1re plongée de votre PE12 ou de votre Niveau 1", price: '120€', star: "* Première immersion : toujours seul avec votre moniteur." },
        ],
      },
      {
        title: 'Formations',
        rows: [
          { label: 'Plongeur Encadré 12m (PE12) · 3 plongées  · certification + cours théoriques inclus', price: '270€', star: "* Première immersion : toujours seul avec votre moniteur." },
          { label: 'Niveau 1 (PE20) / Open Water 20m · 5 plongées · certification + cours théoriques inclus', price: '450€', star: "* Première immersion : toujours seul avec votre moniteur." },
          { label: 'Niveau 2 (PA20 + PE40) · 10 plongées · certification + carnet de plongée inclus', price: '800€' },
          { label: 'Plongeur Autonome 20m (PA20) · 6 plongées  · certification + cours théoriques inclus', price: '480€' }, 
          { label: 'Plongeur Encadré 40m (PE40) · 4 plongées  · certification + cours théoriques inclus', price: '320€' },
          { label: 'Nitrox Simple · 2 plongées · air enrichi  · certification + cours théoriques inclus', price: '180€' },
          { label: "Niveau 3 (PA60) · plongeur autonome 60m · contactez-nous pour plus d'informations", price: 'Sur demande' },
        ],
      },
      {
        title: 'Sorties cétacés',
        rows: [
          { label: 'Basse saison · dauphins · 2h30 · 6 pers. max · par personne', price: '90€' },
          { label: 'Haute saison baleines · juil.–sept. · 3h · 6 pers. max · sortie privée possible', price: '120€', star: 'Plus nombreux ? Groupe sur demande.' },
        ],
      },
      {
        title: 'Exploration encadrée',
        rows: [
          { label: '1 plongée', price: '65€' },
          { label: '3 plongées', price: '180€' },
          { label: '6 plongées', price: '345€' },
          { label: '10 plongées', price: '550€' },
        ],
      },
    ],
  },

  cetacean: {
  eyebrow: 'Haute saison · Juillet à Septembre',
  title: 'La saison des baleines',
  text: `Chaque hiver austral, les baleines à bosse migrent depuis leurs zones d'alimentation de l'Antarctique vers les eaux tropicales de l'océan Indien, notamment autour de La Réunion.



Elles viennent dans nos eaux principalement pour se reproduire et mettre bas. Les femelles qui ont été fécondées lors de la saison précédente reviennent également pour donner naissance à leur baleineau.



Un séjour de 3 à 4 mois sans se nourrir



Pendant leur séjour à La Réunion, qui peut durer 3 à 4 mois, les baleines à bosse ne se nourrissent pas. Elles vivent sur leurs réserves accumulées dans leurs zones d'alimentation australes.



Leur alimentation se fait dans les eaux froides de l'Antarctique, riches en plancton, notamment en krill et autres organismes du zooplancton. Le phytoplancton constitue la base de cette chaîne alimentaire.



Les baleineaux, eux, sont allaités par leur mère pendant leur séjour dans les eaux tropicales.



Après leur séjour dans les eaux chaudes de l'océan Indien, les baleines repartent vers leurs zones d'alimentation australes.`,
  text2: `PROTOCOLE DE MISE À L'EAU C.A.P. :



Comprendre • Approcher • Protéger |



Chez Whale Diving, nous avons choisi de privilégier l'observation et le respect des animaux.



Avant chaque mise à l'eau, un briefing permet de comprendre le comportement des cétacés et les règles d'approche. Nous appliquons le protocole C.A.P. — Comprendre, Approcher, Protéger afin de limiter au maximum le dérangement des animaux et de favoriser une observation respectueuse.



Nous proposons une interaction. Les animaux disposent.



Nous ne cherchons pas à poursuivre les baleines ni à provoquer une interaction. Si elles viennent spontanément vers nous et souhaitent rester à proximité, nous profitons de ce moment exceptionnel.



Si elles s'éloignent, nous les laissons poursuivre leur chemin.



La rencontre se fait à leur rythme, jamais au nôtre.`,
  cta: 'Réserver une sortie',
  },  

  reviews: {
    eyebrow: 'Avis Google',
    title: '5,0 ⭐ +100 avis Google',
    subtitle: 'Ils ont plongé avec Paco, ils racontent.',
    see_all: 'Voir les +100 avis Google →',
    leave: 'Laisser un avis Google',
    items: [
      {
        name: 'Julie Pérez',
        text: "J'ai passé mon PADI niveau 1 avec Paco et ce fut une expérience incroyable. Whale Diving c'est un parfait mix de gentillesse et de professionnalisme, un esprit détente qui met à l'aise et une expertise technique qui met en confiance. Je recommande à fond !",
      },
      {
        name: 'Clément Ogor',
        text: "Paco est un moniteur/guide au top ! Je n'avais pas plongé depuis quelques temps, il a été pédagogue et m'a mis en confiance très rapidement. 2 plongées effectuées et les 2 étaient top ! Superbe ambiance et matériel au top.",
      },
      {
        name: 'Peter Adam',
        text: "Je tiens à remercier Paco pour la patience et votre professionnalisme pour cette sortie qui restera gravée dans nos mémoires. Paco est très respectueux envers les cétacés et nous apporte beaucoup d'explications. Je recommande à 200%.",
      },
      {
        name: 'Antoine Guinot',
        badge: 'Local Guide',
        text: "Superbe expérience pour une initiation à la plongée avec Paco. Même sans expérience on est bien encadrés, en sécurité, et il y a de très beaux endroits à découvrir. Je recommande sans hésiter.",
      },
    ],
  },

  about: {
    eyebrow: 'Le moniteur',
    title: 'Paco',
    photo_alt: 'Paco, moniteur Whale Diving',
    quote: `«Le vrai luxe aujourd'hui, c'est le calme, la qualité de l'expérience et le respect de l'océan.  »`,
    bio: `Je m'appelle François, mais tout le monde m'appelle Paco. Originaire de La Réunion, je suis moniteur de plongée diplômé d'État E3 (DEJEPS) et PADI Master Scuba Diver Trainer (MSDT).

Pendant 15 ans, j'ai construit une carrière internationale en exerçant dans plusieurs destinations parmi les plus belles au monde, notamment au Mexique, aux Philippines et en Thaïlande. Ces expériences m'ont permis d'accompagner des plongeurs de tous horizons et d'acquérir une vision internationale de la plongée.

Aux Philippines, j'ai créé mon propre centre de plongée. Ce projet a ensuite évolué pour devenir Ocean Farmers, une ONG dédiée à la plantation de coraux et à la réhabilitation des récifs coralliens. Cette aventure a renforcé ma conviction que la plongée doit aussi contribuer à la protection du milieu marin.

En 2020, j'ai choisi de revenir sur mon île natale pour créer Whale Diving, avec une philosophie simple : proposer des expériences authentiques, en petits groupes, loin du tourisme de masse, où la qualité, la sécurité et le respect de l'océan sont toujours prioritaires.

Que ce soit pour un baptême, une sortie cétacés, une formation ou une plongée d'exploration, chaque sortie est pensée pour s'adapter à votre niveau, à vos envies et à votre rythme.`,
    credentials: [
      'DEJEPS Plongée sous-marine — Diplôme d\'État E3',
      `PADI Master Scuba Diver Trainer (MSDT)`,
      `Moniteur SDI et TDI`,
      `Moniteur et formateur ANMP – Certifications reconnues à l'international`,
      'Plus de 20 ans d\'expérience — France, Philippines, international',
      `Fondateur d'un centre de plongée aux Philippines, devenu l'ONG Ocean Farmers, spécialisée dans la restauration des récifs coralliens`,
      'Permis bateau côtier',
      'Secourisme PSE1 à jour',
      `Formation à l'observation responsable des cétacés (CEDTM)`,
      'Assurance Responsabilité Civile professionnelle',
    ],
    languages: 'Français · English · Español',
  },

  contact: {
    eyebrow: 'Réserver',
    title: 'Contactez Paco',
    subtitle: 'Pas de formulaire compliqué. Un appel ou un message WhatsApp, et c\'est parti.',
    cta_call: 'Appeler Paco',
    cta_whatsapp: 'WhatsApp',
    cta_instagram: 'Instagram',
    address: 'Port de plaisance, Saint-Gilles-les-Bains · La Réunion',
    email: 'whalediving.re@gmail.com',
  },

  footer: {
    location: 'Saint-Gilles-les-Bains · La Réunion',
    links: [
      { label: 'Mentions légales', href: '/mentions-legales' },
      { label: 'CGV', href: '/cgv' },
      { label: 'Politique de confidentialité', href: '/politique-confidentialite' },
    ],
    review_cta: 'Laisser un avis Google',
    copyright: '© 2026 Whale Diving. Tous droits réservés.',
  },
};

export default fr;
