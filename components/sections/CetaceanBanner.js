import Icon, { ico } from '../Icon';
import { waUrl, waTrack } from '../../lib/whatsapp';
import { useLang } from '../../context/LangContext';
import sections from '../../locales/sections';
import styles from '../../styles/CetaceanBanner.module.css';
import { WaIcon } from '../BrandIcons';

export default function CetaceanBanner() {
  const { t, lang } = useLang();
  const w = (sections[lang] || sections.fr).whales;

  return (
    <section className={styles.banner} id="cetaces">
      <div className={styles.overlay} />
      <div className={styles.content}>
        <p className={styles.eyebrow}>{w.eyebrow}</p>
        <h2 className={styles.title}>{w.title}</h2>

        <div className={styles.facts}>
          {w.facts.map(([icon, title, text]) => (
            <div key={title} className={styles.fact}>
              <span className={styles.fact__icon}><Icon e={icon} /></span>
              <strong>{title}</strong>
              <span>{text}</span>
            </div>
          ))}
        </div>

        <div className={styles.schemaRow}>
          {/* Schéma de migration */}
          <div className={styles.migration}>
            <div className={`${styles.place} ${styles.place__north}`}>
              <span className={styles.place__dot} />
              <div><strong>{w.north}</strong><span>{w.northSub}</span></div>
            </div>
            <div className={styles.route}>
              <span className={styles.route__whale}><Icon name="whale" /></span>
              <span className={styles.route__label}>{w.arrow}</span>
            </div>
            <div className={`${styles.place} ${styles.place__south}`}>
              <span className={styles.place__dot} />
              <div><strong>{w.south}</strong><span>{w.southSub}</span></div>
            </div>
          </div>

          {/* Calendrier */}
          <div className={styles.calendar}>
            <p className={styles.calendar__label}>{w.seasonLabel}</p>
            <div className={styles.months}>
              {w.months.map((m, i) => (
                <span key={i} className={`${styles.month} ${i >= 6 && i <= 8 ? styles.month__on : ''}`}>{m}</span>
              ))}
            </div>

            <div className={styles.cap}>
              <p className={styles.cap__title}>{w.capTitle}</p>
              <div className={styles.cap__row}>
                {w.cap.map(([icon, word]) => (
                  <span key={word} className={styles.cap__item}>
                    <span className={styles.cap__icon}><Icon name={icon} /></span>
                    <span className={styles.cap__word}><b>{word[0]}</b>{word.slice(1)}</span>
                  </span>
                ))}
              </div>
              <p className={styles.cap__note}>{w.capNote}</p>
            </div>
          </div>
        </div>

        <div className={styles.rules}>
          <p className={styles.rules__title}><Icon name="scale" /> {w.rulesTitle}</p>
          <p className={styles.rules__sub}>{w.rulesSub}</p>
          <div className={styles.rules__grid}>
            {w.rules.map(([icon, title, text]) => (
              <div key={title} className={styles.rule}>
                <span className={styles.rule__icon}><Icon e={icon} /></span>
                <div><strong>{title}</strong><span>{text}</span></div>
              </div>
            ))}
          </div>
        </div>

        <a
          href={waUrl('cetaces', lang)}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.btn} ${styles.cta}`}
          onClick={() => waTrack(waUrl('cetaces', lang))}
        >
          <WaIcon />
          {t('cetacean.cta')}
        </a>
      </div>
    </section>
  );
}
