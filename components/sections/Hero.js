import { useEffect, useState } from 'react';
import Icon, { ico } from '../Icon';
import { waUrl, waTrack } from '../../lib/whatsapp';
import { useLang } from '../../context/LangContext';
import styles from '../../styles/Hero.module.css';
import AnimatedLogo from './AnimatedLogo';
import { IgIcon, PhoneIcon, WaIcon } from '../BrandIcons';

export default function Hero() {
  const { t, lang } = useLang();
  // Bouton bon cadeau : permanent. Jusqu'au 24 décembre inclus il parle de Noël, ensuite le texte change tout seul.
  const [noel, setNoel] = useState(false);
  useEffect(() => { setNoel(new Date() < new Date('2026-12-25T00:00:00+04:00')); }, []);

  return (
    <section className={styles.hero} id="hero">
      <div className={styles.overlay} />
      <div className={styles.bg} />
      <div className={styles.content}>
        <h1 className={styles.title}>
          {t('hero.title').split('\n').map((line, i) => (
            <span key={i}>{line}<br /></span>
          ))}
        </h1>
        <p className={styles.subtitle}>{t('hero.subtitle')}</p>
        <a href={waUrl('cadeau', lang)} target="_blank" rel="noopener noreferrer" className={styles.noel}>
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><g stroke="#452B67"><rect x="3.5" y="8" width="17" height="4" rx="1" /><path d="M5 12v8.500h14V12" /></g><path stroke="#EE2E60" d="M12 8v12.500M12 8c-1.500-3.500-5-4-5-1.800C7 7.500 9.500 8 12 8zM12 8c1.500-3.500 5-4 5-1.800C17 7.500 14.500 8 12 8z" /></svg>
          <span className={styles.noel__txt}><strong>{t('hero.gift_label')}{noel && <em> - {t('hero.gift_noel')}</em>}</strong><span>{t('hero.gift_title')}</span><small>* {t('hero.gift_text')}</small></span>
        </a>
        <div className={styles.ctas}>
          <a href="tel:+262693873336"  className={`${styles.btn} ${styles.btn__primary}`}>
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
        <p className={styles.location}><Icon name="pin" /> {t('hero.location')}</p>
      </div>
      <div className={styles.logoAnime}>
        <AnimatedLogo />
      </div>
      <div className={styles.scrollIndicator}>
        <div className={styles.scrollDot} />
      </div>
    </section>
  );
}