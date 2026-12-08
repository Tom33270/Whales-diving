import { useState } from 'react';
import { waUrl, waTrack } from '../../lib/whatsapp';
import { useLang } from '../../context/LangContext';
import styles from '../../styles/Pricing.module.css';
import { PhoneIcon, WaIcon } from '../BrandIcons';

// Apparence de la section : 'dark' (fond bleu nuit, cartes) ou 'light' (fond clair, cartes)
const LOOK = 'dark';

export default function Pricing() {
  const { t, lang } = useLang();
  const categories = t('pricing.categories');
  const [activeTab, setActiveTab] = useState(0);

  if (!Array.isArray(categories)) return null;

  return (
    <section className={styles.section} id="tarifs" data-look={LOOK}>
      <div className={styles.container}>
        <p className={styles.eyebrow}>{t('pricing.eyebrow')}</p>
        <h2 className={styles.title}>{t('pricing.title')}</h2>
        <p className={styles.subtitle}>{t('pricing.subtitle')}</p>

        {/* Onglets */}
        <div className={styles.tabs}>
          {categories.map((cat, i) => (
            <button
              key={i}
              className={`${styles.tab} ${activeTab === i ? styles.tab__active : ''}`}
              onClick={() => setActiveTab(i)}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Formules de l'onglet actif : nom en gros, détails en pastilles, prix bien visible */}
        <div className={styles.list}>
          {categories[activeTab].rows.map((row, j) => {
            const [name, ...details] = String(row.label).split('·').map((x) => x.trim()).filter(Boolean);
            return (
              <div key={j} className={styles.item}>
                <div className={styles.itemText}>
                  <p className={styles.itemName}>{name}</p>
                  {details.length > 0 && (
                    <ul className={styles.itemDetails}>
                      {details.map((d, k) => <li key={k}>{d}</li>)}
                    </ul>
                  )}
                  {row.star && <p className={styles.itemStar}>{row.star}</p>}
                </div>
                <p className={`${styles.itemPrice} ${/\d/.test(row.price) ? '' : styles.itemPriceText}`}>{row.price}</p>
              </div>
            );
          })}
        </div>
        <p className={styles.note2}>{t('pricing.note1')}</p>
        <p className={styles.note1}>{t('pricing.note2')}</p>

        {/* CTA */}
        <div className={styles.cta}>
        <a href="tel:+262693873336" className={`${styles.ctaBtn} ${styles.btn__primary}`}>
  <PhoneIcon />
  {t('hero.cta_call')}
</a>

<a href={waUrl('general', lang)} target="_blank" rel="noopener noreferrer" className={`${styles.ctaBtn} ${styles.ctaBtn__wa}`}onClick={() => waTrack(waUrl('general', lang))}>
  <WaIcon />
  {t('contact.cta_whatsapp')}
</a>
        </div>
      </div>
    </section>
  );
}