import Link from 'next/link';
import { useLang } from '../../context/LangContext';
import styles from '../../styles/Activities.module.css';

// Présentation sur téléphone : 'grille' (2 × 2, tout visible d'un coup) ou 'glisser' (cartes à faire défiler du doigt)
const LOOK = 'grille';

export default function Activities() {
  const { t } = useLang();
  const items = t('activities.items');

  return (
    <section className={styles.section} id="activites" data-look={LOOK}>
      <div className={styles.container}>
        <p className={styles.eyebrow}>{t('activities.eyebrow')}</p>
        <h2 className={styles.title}>{t('activities.title')}</h2>
        <p className={styles.subtitle}>{t('activities.subtitle')}</p>

        <div className={styles.grid}>
          {Array.isArray(items) && items.map((item) => (
            <Link key={item.slug} href={`/${item.slug}`}>
              <a className={styles.card}>
                <div className={styles.card__img}>
                  <img src={`/images/${item.slug}.jpg`} alt={item.title} className={styles.card__imgPhoto} />
                </div>      
                <div className={styles.card__body}>
                  <h3 className={styles.card__title}>{item.title}</h3>
                  <p className={styles.card__desc}>{item.description}</p>
                  <span className={styles.card__price}>
                    {(() => {
                      const m = String(item.price).match(/^(\D*?)\s*(€?\d.*)$/);
                      return m ? (
                        <>
                          <span className={styles.card__priceFrom}>{m[1]}</span>
                          <span className={styles.card__priceValue}>{m[2]}</span>
                        </>
                      ) : item.price;
                    })()}
                  </span>
                </div>
                <div className={styles.card__arrow}>→</div>
              </a>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}