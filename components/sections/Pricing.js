import { useState } from 'react';
import { waUrl, waTrack } from '../../lib/whatsapp';
import { useLang } from '../../context/LangContext';
import styles from '../../styles/Pricing.module.css';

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
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
  </svg>
  {t('hero.cta_call')}
</a>

<a href={waUrl('general', lang)} target="_blank" rel="noopener noreferrer" className={`${styles.ctaBtn} ${styles.ctaBtn__wa}`}onClick={() => waTrack(waUrl('general', lang))}>
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
  {t('contact.cta_whatsapp')}
</a>
        </div>
      </div>
    </section>
  );
}