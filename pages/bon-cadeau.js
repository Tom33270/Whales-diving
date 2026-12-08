import Icon from '../components/Icon';
import Head from 'next/head';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import content from '../content.config';
import { useLang } from '../context/LangContext';
import activites from '../locales/activites';
import { ActivityHero, ActivityIntro, BackLink, WhatsappBtn } from '../components/activity/ActivityParts';
import styles from '../styles/ActivityDetail.module.css';

// Page bon cadeau (exemple du 29/11/2026, en français pour l'instant).
// Règles de Paco : « offrir une rencontre avec l'océan », prêt en 24 h, valable 12 mois, report sans frais,
// paiement par virement bancaire ou Wero, baptême puis initiation (Paco, 29/11).
const c = {
  eyebrow: 'Bon cadeau',
  title: "Offrez une rencontre avec l'océan",
  subtitle: 'Prêt en 24 h · Valable 12 mois · Report sans frais si la météo est mauvaise',
  introTitle: 'Comment ça marche',
  lead: 'Pour Noël, un anniversaire ou sans raison. Trois étapes, tout se fait sur WhatsApp.',
  points: [
    ['💬', '1. Vous écrivez à Paco', 'sur WhatsApp'],
    ['🧭', '2. Paco vous conseille la bonne activité', 'et vous dit comment payer (virement ou Wero)'],
    ['✉', '3. Vous recevez le bon en 24 h,', 'à imprimer ou à envoyer'],
  ],
  highlights: [
    ['📅', 'Valable 12 mois', 'La personne choisit sa date'],
    ['🌊', 'Report sans frais', 'Si la météo est mauvaise'],
    ['⏱️', 'Prêt en 24 h', 'À son nom, de votre part'],
    ['👶', 'Dès 8 ans', 'Pour le baptême et l\'initiation'],
  ],
  cardsTitle: 'Ce que vous pouvez offrir',
  badge: 'Le conseil de Paco',
  cta: 'Offrir ce bon',
  heroCta: 'Demander un bon cadeau',
  modelTitle: 'Le bon que vous recevez',
  modelText: 'Paco le remplit avec le prénom de la personne, le vôtre et l\'activité choisie.',
  faqTitle: 'Vos questions',
  faq: [
    ['Je suis pressé, c\'est pour bientôt', 'Le bon est prêt en 24 h après le paiement. Vous le recevez sur WhatsApp, à imprimer ou à transférer.'],
    ['Comment je paie ?', 'Par virement bancaire ou par Wero.'],
    ['Combien de temps est-il valable ?', '12 mois. La personne choisit sa date avec Paco.'],
    ["Et s'il fait mauvais le jour prévu ?", 'On reporte, sans frais.'],
  ],
};

export default function BonCadeau() {
  const { tarifs } = content;
  const { lang } = useLang();
  const common = (activites[lang] || activites.fr).common;
  const cards = [
    { name: 'Baptême', price: `${tarifs.bapteme}€`, features: ['Seul avec Paco', '20 à 30 minutes, 6 m max', 'Dès 8 ans'] },
    { name: 'Initiation', price: `${tarifs.initiation}€`, featured: true, features: ['Pour plonger à 2 ou à plusieurs', '40 à 50 minutes, 6 m max', 'Sans aucune expérience'], star: "* Première immersion : toujours seul avec votre moniteur." },
    { name: 'Sortie cétacés', price: `${tarifs.cetaces_hors_saison}€`, note: `* ${tarifs.cetaces_haute_saison}€ en haute saison, de juillet à septembre`, features: ["Dauphins toute l'année", 'Baleines de juillet à septembre', "Avec mise à l'eau"] },
    { name: 'Niveau 1', price: `${tarifs.niveau_1}€`, features: ["5 plongées, jusqu'à 20 m", 'Certification internationale', 'Cours théorique et matériel inclus'], star: "* Première immersion : toujours seul avec votre moniteur." },
  ];

  return (
    <>
      <Head>
        <title>Bon cadeau plongée et cétacés — Whale Diving La Réunion</title>
        <meta name="description" content="Offrez une rencontre avec l'océan à La Réunion : initiation, baptême, sortie cétacés ou Niveau 1. Bon cadeau prêt en 24 h, valable 12 mois." />
        <meta property="og:title" content="Bon cadeau — Whale Diving La Réunion" />
        <meta property="og:description" content="Offrez une rencontre avec l'océan. Prêt en 24 h, valable 12 mois." />
        <meta property="og:url" content="https://www.whale-diving.re/bon-cadeau" />
        <meta property="og:image" content="https://www.whale-diving.re/images/bon-cadeau-modele.jpg" />
        <link rel="canonical" href="https://www.whale-diving.re/bon-cadeau" />
      </Head>

      <Navbar />

      <ActivityHero image="/images/bon-cadeau-hero.jpg" c={c} common={{ ...common, whatsapp: c.heroCta }} />

      <main>
        <ActivityIntro c={c} />

        <section className={`${styles.pricing} ${styles.section__alt}`} style={{ paddingBottom: '2.5rem' }}>
          <div className={styles.container}>
            <p className={styles.eyebrow}>{c.eyebrow}</p>
            <h2 className={styles.section__title}>{c.cardsTitle}</h2>
            <div className={styles.pricing__grid} style={{ marginBottom: 0 }}>
              {cards.map((card, i) => (
                <div key={i} className={`${styles.pricing__card} ${card.featured ? styles.pricing__card__featured : ''}`}>
                  {card.featured && <div className={styles.pricing__badge}>{c.badge}</div>}
                  <div className={styles.pricing__header}>
                    <h3>{card.name}</h3>
                    <span className={styles.pricing__price}>{card.price}{card.note ? '*' : ''}</span>
                  </div>
                  {card.note && <p style={{ fontSize: '0.8rem', opacity: 0.75, margin: '-0.4rem 0 0.9rem' }}>{card.note}</p>}
                  <ul className={styles.pricing__features}>
                    {card.features.map((f, j) => <li key={j}><Icon name="check" /> {f}</li>)}
                  </ul>
                  {card.star && <p className={styles.warning} style={{ margin: '-0.5rem 0 1rem' }}>{card.star}</p>}
                  <WhatsappBtn className={styles.btn__primary}>{c.cta}</WhatsappBtn>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.faq} style={{ paddingTop: '2.5rem' }}>
          <div className={styles.container}>
            <h2 className={styles.section__title}>{c.modelTitle}</h2>
            <p className={styles.lead}>{c.modelText}</p>
            <img src="/images/bon-cadeau-modele.jpg" alt="Modèle du bon cadeau Whale Diving" loading="lazy" style={{ width: '100%', maxWidth: 560, borderRadius: 14, boxShadow: '0 10px 30px rgba(13,33,55,.18)', display: 'block' }} />
          </div>
        </section>

        <section className={styles.faq}>
          <div className={styles.container}>
            <h2 className={styles.section__title}>{c.faqTitle}</h2>
            <div className={styles.faq__list}>
              {c.faq.map(([q, r], i) => (
                <details key={i} className={styles.faq__item} open={i === 0}>
                  <summary>{q}</summary>
                  <p>{r}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <BackLink common={common} />
      </main>

      <Footer />
    </>
  );
}
