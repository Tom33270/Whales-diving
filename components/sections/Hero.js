import { useEffect, useState } from 'react';
import Icon, { ico } from '../Icon';
import { waUrl, waTrack } from '../../lib/whatsapp';
import { useLang } from '../../context/LangContext';
import styles from '../../styles/Hero.module.css';
import AnimatedLogo from './AnimatedLogo';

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
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
  </svg>
  {t('hero.cta_call')}
</a>

<a href={waUrl('general', lang)} target="_blank" rel="noopener noreferrer" className={`${styles.btn} ${styles.btn__whatsapp}`}onClick={() => waTrack(waUrl('general', lang))}>
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
  {t('contact.cta_whatsapp')}
</a>

<a href="https://www.instagram.com/whale.diving/" target="_blank" rel="noopener noreferrer" className={`${styles.btn} ${styles.btn__outline}`}>
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
  </svg>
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