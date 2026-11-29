import Icon, { ico } from '../Icon';
import { waUrl, waTrack } from '../../lib/whatsapp';
import { useLang } from '../../context/LangContext';
import styles from '../../styles/Contact.module.css';
import { IgIcon, PhoneIcon, WaIcon } from '../BrandIcons';

export default function Contact() {
  const { t, lang } = useLang();

  return (
    <section className={styles.section} id="contact">
      <div className={styles.container}>
        {/* Colonne gauche : texte + CTAs */}
        <div className={styles.textCol}>
          <p className={styles.eyebrow}>{t('contact.eyebrow')}</p>
          <h2 className={styles.title}>{t('contact.title')}</h2>
          <p className={styles.subtitle}>{t('contact.subtitle')}</p>

          <div className={styles.ctas}>
            <a href="tel:+262693873336" className={`${styles.btn} ${styles.btn__primary}`}>
  <PhoneIcon />
  {t('hero.cta_call')}
</a>

<a href={waUrl('general', lang)} target="_blank" rel="noopener noreferrer" className={`${styles.btn} ${styles.btn__whatsapp}`}onClick={() => waTrack(waUrl('general', lang))}>

  <WaIcon />
  {t('contact.cta_whatsapp')}
</a>

<a href="https://www.instagram.com/whale.diving/" target="_blank" rel="noopener noreferrer" className={`${styles.btn} ${styles.btn__outline}`}>
  <IgIcon />
  {t('hero.cta_instagram')}
</a>
          </div>

          <div className={styles.info}>
            <a 
              href="https://maps.google.com/?q=Port+de+plaisance+Saint-Gilles-les-Bains+La+Réunion"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.emailLink}
            >
              <Icon name="pin" /> {t('contact.address')}
            </a>
            <p>
              <Icon name="mail" />{' '}
              <a href="mailto:whalediving.re@gmail.com" className={styles.emailLink}>
                {t('contact.email')}
              </a>
            </p>
          </div>
        </div>

        {/* Colonne droite : Google Maps */}
        <div className={styles.mapCol}>
          <iframe
            title="Whale Diving — Saint-Gilles-les-Bains"
            src="https://maps.google.com/maps?q=Port%20de%20plaisance%2C%20Saint-Gilles-les-Bains%2C%20La%20R%C3%A9union&z=15&hl=fr&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}