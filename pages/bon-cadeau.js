import Icon from '../components/Icon';
import Head from 'next/head';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import content from '../content.config';
import { useLang } from '../context/LangContext';
import activites from '../locales/activites';
import { ActivityHero, ActivityIntro, BackLink, WhatsappBtn } from '../components/activity/ActivityParts';
import styles from '../styles/ActivityDetail.module.css';

// Page bon cadeau (29/11/2026), traduite en anglais et espagnol le 08/12/2026.
// Règles de Paco : « offrir une rencontre avec l'océan », prêt en 24 h, valable 12 mois, report sans frais,
// paiement par virement bancaire uniquement (Paco, 17/12/2026), baptême puis initiation (Paco, 29/11).
const TXT = {
  fr: {
    eyebrow: 'Bon cadeau',
    title: "Offrez une rencontre avec l'océan",
    subtitle: 'Prêt en 24 h · Valable 12 mois · Report sans frais si la météo est mauvaise',
    introTitle: 'Comment ça marche',
    lead: 'Pour Noël, un anniversaire ou sans raison. Trois étapes, tout se fait sur WhatsApp.',
    points: [
      ['💬', '1. Vous écrivez à Paco', 'sur WhatsApp'],
      ['🧭', '2. Paco vous conseille la bonne activité', 'et vous envoie le RIB (virement uniquement)'],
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
    modelAlt: 'Modèle du bon cadeau Whale Diving',
    faqTitle: 'Vos questions',
    faq: [
      ['Je suis pressé, c\'est pour bientôt', 'Le bon est prêt en 24 h après le paiement. Vous le recevez sur WhatsApp, à imprimer ou à transférer.'],
      ['Comment je paie ?', 'Par virement bancaire uniquement. Paco vous envoie le RIB.'],
      ['Combien de temps est-il valable ?', '12 mois. La personne choisit sa date avec Paco.'],
      ["Et s'il fait mauvais le jour prévu ?", 'On reporte, sans frais.'],
    ],
    star: '* Première immersion : toujours seul avec votre moniteur.',
    cards: (t) => [
      { name: 'Baptême', price: `${t.bapteme}€`, wa: `Bonjour Paco, je voudrais offrir un bon cadeau Baptême (${t.bapteme} €).`, features: ['Seul avec Paco', '20 à 30 minutes, 6 m max', 'Dès 8 ans'] },
      { name: 'Initiation', price: `${t.initiation}€`, wa: `Bonjour Paco, je voudrais offrir un bon cadeau Initiation (${t.initiation} €).`, featured: true, features: ['Pour plonger à 2 ou à plusieurs', '40 à 50 minutes, 6 m max', 'Sans aucune expérience'], star: true },
      { name: 'Sortie cétacés', price: `${t.cetaces_hors_saison}€`, wa: `Bonjour Paco, je voudrais offrir un bon cadeau Sortie cétacés (${t.cetaces_hors_saison} €, ${t.cetaces_haute_saison} € de juillet à septembre).`, note: `* ${t.cetaces_haute_saison}€ en haute saison, de juillet à septembre`, features: ["Dauphins toute l'année", 'Baleines de juillet à septembre', "Avec mise à l'eau"] },
      { name: 'Niveau 1', price: `${t.niveau_1}€`, wa: `Bonjour Paco, je voudrais offrir un bon cadeau Niveau 1 (${t.niveau_1} €).`, features: ["5 plongées, jusqu'à 20 m", 'Certification internationale', 'Cours théorique et matériel inclus'], star: true },
    ],
  },
  en: {
    eyebrow: 'Gift voucher',
    title: 'Give an encounter with the ocean',
    subtitle: 'Ready within 24 hours · Valid for 12 months · Free rescheduling in bad weather',
    introTitle: 'How it works',
    lead: 'For Christmas, a birthday or just because. Three steps, all on WhatsApp.',
    points: [
      ['💬', '1. You message Paco', 'on WhatsApp'],
      ['🧭', '2. Paco suggests the right activity', 'and sends you the bank details (bank transfer only)'],
      ['✉', '3. You receive the voucher within 24 hours,', 'to print or to send'],
    ],
    highlights: [
      ['📅', 'Valid for 12 months', 'They choose their date'],
      ['🌊', 'Free rescheduling', 'If the weather is bad'],
      ['⏱️', 'Ready within 24 hours', 'In their name, from you'],
      ['👶', 'From age 8', 'For the discovery dive and the initiation'],
    ],
    cardsTitle: 'What you can give',
    badge: "Paco's tip",
    cta: 'Give this voucher',
    heroCta: 'Ask for a gift voucher',
    modelTitle: 'The voucher you receive',
    modelText: "Paco fills it in with the person's first name, yours and the chosen activity.",
    modelAlt: 'Whale Diving gift voucher sample',
    faqTitle: 'Your questions',
    faq: [
      ["I'm in a hurry, it's for soon", 'The voucher is ready within 24 hours of payment. You receive it on WhatsApp, to print or to forward.'],
      ['How do I pay?', 'By bank transfer only. Paco sends you the bank details.'],
      ['How long is it valid?', '12 months. The person chooses their date with Paco.'],
      ["What if the weather is bad on the day?", 'We reschedule, at no cost.'],
    ],
    star: '* First immersion: always one-to-one with your instructor.',
    cards: (t) => [
      { name: 'Discovery dive', price: `€${t.bapteme}`, wa: `Hello Paco, I'd like to give a Discovery dive gift voucher (€${t.bapteme}).`, features: ['One-to-one with Paco', '20 to 30 minutes, 6 m max', 'From age 8'] },
      { name: 'Initiation', price: `€${t.initiation}`, wa: `Hello Paco, I'd like to give an Initiation dive gift voucher (€${t.initiation}).`, featured: true, features: ['To dive as two or more', '40 to 50 minutes, 6 m max', 'No experience needed'], star: true },
      { name: 'Whale & dolphin trip', price: `€${t.cetaces_hors_saison}`, wa: `Hello Paco, I'd like to give a Whale & dolphin trip gift voucher (€${t.cetaces_hors_saison}, €${t.cetaces_haute_saison} July to September).`, note: `* €${t.cetaces_haute_saison} in high season, July to September`, features: ['Dolphins all year round', 'Whales from July to September', 'With an in-water encounter'] },
      { name: 'Level 1', price: `€${t.niveau_1}`, wa: `Hello Paco, I'd like to give a Level 1 gift voucher (€${t.niveau_1}).`, features: ['5 dives, down to 20 m', 'International certification', 'Theory lessons and equipment included'], star: true },
    ],
  },
  es: {
    eyebrow: 'Bono regalo',
    title: 'Regala un encuentro con el océano',
    subtitle: 'Listo en 24 h · Válido 12 meses · Cambio de fecha gratis si hace mal tiempo',
    introTitle: 'Cómo funciona',
    lead: 'Para Navidad, un cumpleaños o porque sí. Tres pasos, todo por WhatsApp.',
    points: [
      ['💬', '1. Escribes a Paco', 'por WhatsApp'],
      ['🧭', '2. Paco te aconseja la actividad adecuada', 'y te envía los datos bancarios (solo transferencia)'],
      ['✉', '3. Recibes el bono en 24 h,', 'para imprimir o enviar'],
    ],
    highlights: [
      ['📅', 'Válido 12 meses', 'La persona elige su fecha'],
      ['🌊', 'Cambio de fecha gratis', 'Si hace mal tiempo'],
      ['⏱️', 'Listo en 24 h', 'A su nombre, de tu parte'],
      ['👶', 'Desde 8 años', 'Para el bautismo y la iniciación'],
    ],
    cardsTitle: 'Lo que puedes regalar',
    badge: 'El consejo de Paco',
    cta: 'Regalar este bono',
    heroCta: 'Pedir un bono regalo',
    modelTitle: 'El bono que recibes',
    modelText: 'Paco lo rellena con el nombre de la persona, el tuyo y la actividad elegida.',
    modelAlt: 'Modelo del bono regalo Whale Diving',
    faqTitle: 'Tus preguntas',
    faq: [
      ['Tengo prisa, es para pronto', 'El bono está listo 24 h después del pago. Lo recibes por WhatsApp, para imprimir o reenviar.'],
      ['¿Cómo pago?', 'Solo por transferencia bancaria. Paco te envía los datos bancarios.'],
      ['¿Cuánto tiempo es válido?', '12 meses. La persona elige su fecha con Paco.'],
      ['¿Y si hace mal tiempo el día previsto?', 'Se aplaza, sin coste.'],
    ],
    star: '* Primera inmersión: siempre a solas con tu monitor.',
    cards: (t) => [
      { name: 'Bautismo', price: `${t.bapteme}€`, wa: `Hola Paco, me gustaría regalar un bono regalo Bautismo (${t.bapteme} €).`, features: ['A solas con Paco', '20 a 30 minutos, 6 m máx.', 'Desde 8 años'] },
      { name: 'Iniciación', price: `${t.initiation}€`, wa: `Hola Paco, me gustaría regalar un bono regalo Iniciación (${t.initiation} €).`, featured: true, features: ['Para bucear dos o más', '40 a 50 minutos, 6 m máx.', 'Sin ninguna experiencia'], star: true },
      { name: 'Salida con cetáceos', price: `${t.cetaces_hors_saison}€`, wa: `Hola Paco, me gustaría regalar un bono regalo Salida con cetáceos (${t.cetaces_hors_saison} €, ${t.cetaces_haute_saison} € de julio a septiembre).`, note: `* ${t.cetaces_haute_saison}€ en temporada alta, de julio a septiembre`, features: ['Delfines todo el año', 'Ballenas de julio a septiembre', 'Con entrada al agua'] },
      { name: 'Nivel 1', price: `${t.niveau_1}€`, wa: `Hola Paco, me gustaría regalar un bono regalo Nivel 1 (${t.niveau_1} €).`, features: ['5 inmersiones, hasta 20 m', 'Certificación internacional', 'Clases teóricas y material incluidos'], star: true },
    ],
  },
};

export default function BonCadeau() {
  const { tarifs } = content;
  const { lang } = useLang();
  const common = (activites[lang] || activites.fr).common;
  const c = TXT[lang] || TXT.fr;
  const cards = c.cards(tarifs).map((card) => ({ ...card, star: card.star ? c.star : undefined }));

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
                  <WhatsappBtn className={styles.btn__primary} message={card.wa}>{c.cta}</WhatsappBtn>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.faq} style={{ paddingTop: '2.5rem' }}>
          <div className={styles.container}>
            <h2 className={styles.section__title}>{c.modelTitle}</h2>
            <p className={styles.lead}>{c.modelText}</p>
            <img src="/images/bon-cadeau-modele.jpg" alt={c.modelAlt} loading="lazy" style={{ width: '100%', maxWidth: 560, borderRadius: 14, boxShadow: '0 10px 30px rgba(13,33,55,.18)', display: 'block' }} />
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
