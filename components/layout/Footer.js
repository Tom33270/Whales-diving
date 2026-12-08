import Icon, { ico } from '../Icon';
import { waUrl, waTrack } from '../../lib/whatsapp';
import Link from 'next/link';
import { useLang } from '../../context/LangContext';
import AnimatedLogo from '../sections/AnimatedLogo';
import styles from '../../styles/Footer.module.css';
import { IgIcon, PhoneIcon, WaIcon } from '../BrandIcons';

export default function Footer() {
  const { t, lang } = useLang();
  const links = t('footer.links');

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <div className={styles.badge} aria-label="Whale Diving"><AnimatedLogo showHud={false} /></div>
          <p className={styles.location}><Icon name="pin" /> {t('footer.location')}</p>
          <a
            href="https://g.page/r/CdSyR55qdAJUEBE/review"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.reviewBtn}
          >
            <Icon name="star" /> {t('footer.review_cta')}
          </a>
        </div>

        <div className={styles.social}>
          <div className={styles.phoneRow}>
            <a href="tel:+262693873336" className={styles.socialLink}>
              <PhoneIcon />
              +262 6 93 87 33 36
            </a>
            <a
              href={waUrl('general', lang)}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.waChip}
              aria-label="WhatsApp"
              onClick={() => waTrack(waUrl('general', lang))}
            >
              <WaIcon />
              WhatsApp
            </a>
          </div>

          <a href="mailto:whalediving.re@gmail.com" className={styles.socialLink}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>
            whalediving.re@gmail.com
          </a>

          <a href="https://www.instagram.com/whale.diving/" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
            <IgIcon />
            @whale.diving
          </a>
        </div>

        <div className={styles.legal}>
          {Array.isArray(links) && links.map((l) => (
            <Link key={l.href} href={l.href}>
              <a className={styles.legalLink}>{l.label}</a>
            </Link>
          ))}
          <a href="/espace/" className={styles.legalLink}>
            {lang === 'en' ? 'Student area' : lang === 'es' ? 'Área alumno' : 'Espace élève'}
          </a>
          <button
            type="button"
            className={styles.legalLink}
            style={{ background: 'none', border: 0, padding: 0, textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit' }}
            onClick={() => window.dispatchEvent(new Event('wd-cookies-open'))}
          >
            Cookies
          </button>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>{t('footer.copyright')}</p>
      </div>
    </footer>
  );
}