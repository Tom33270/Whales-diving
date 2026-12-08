import Icon, { ico } from '../Icon';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLang } from '../../context/LangContext';
import styles from '../../styles/Navbar.module.css';
import { PhoneIcon } from '../BrandIcons';

const ESPACE = { fr: 'Espace élève', en: 'Student area', es: 'Área alumno' };

function PersonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
    </svg>
  );
}

export default function Navbar() {
  const { t, lang, setLang } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: t('nav.activities'), href: '/#activites' },
    { label: t('nav.pricing'),    href: '/#tarifs' },
    { label: t('nav.shop'),       href: '/boutique' },
    { label: t('nav.cetaceans'),  href: '/#cetaces' },
    { label: t('nav.reviews'),    href: '/#avis' },
    { label: t('nav.about'),      href: '/#paco' },
    { label: t('nav.contact'),    href: '/#contact' },
  ];

  const LANGS = [
    { code: 'fr', flag: 'https://flagcdn.com/w40/fr.png', label: 'Français' },
    { code: 'en', flag: 'https://flagcdn.com/w40/gb.png', label: 'English' },
    { code: 'es', flag: 'https://flagcdn.com/w40/es.png', label: 'Español' },
  ];

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        {/* Logo */}
        <Link href="/">
          <a className={styles.logo}>
            <img src="/images/logo.png" alt="Whale Diving" className={styles.logo__img} />
            <div className={styles.logo__textWrap}>
              <span className={styles.logo__text}>Whale Diving</span>
              <span className={styles.logo__sub}>{t('nav.sub')}</span>
            </div>
          </a>
        </Link> 

        {/* Nav desktop */}
        <nav className={styles.nav}>
          {links.map((l) => (
            <a key={l.href} href={l.href} className={styles.navLink}>
              {l.label}
            </a>
          ))}
        </nav>

        {/* Langue : toujours visible, sur ordinateur comme sur téléphone */}
        <div className={styles.langTop} role="group" aria-label="Langue / Language / Idioma">
          {LANGS.map((l) => (
            <button
              key={l.code}
              onClick={() => setLang(l.code)}
              className={`${styles.langPill} ${lang === l.code ? styles.langPill__active : ''}`}
              title={l.label}
              aria-pressed={lang === l.code}
            >
              {l.code.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Espace élève : bouton avec bonhomme (texte caché sur téléphone) */}
        <a href="/espace/" className={styles.espaceBtn} aria-label={ESPACE[lang] || ESPACE.fr} title={ESPACE[lang] || ESPACE.fr}>
          <PersonIcon />
          <span className={styles.espaceTxt}>{ESPACE[lang] || ESPACE.fr}</span>
        </a>

        {/* Droite : CTA */}
        <div className={styles.right}>
          <a href="tel:+262693873336" className={styles.ctaBtn}>
            <PhoneIcon size={15} />{t('nav.contact')}
          </a>
        </div>

        {/* Burger mobile */}
        <button
          className={styles.burger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span className={`${styles.burgerLine} ${menuOpen ? styles.open : ''}`} />
          <span className={`${styles.burgerLine} ${menuOpen ? styles.open : ''}`} />
          <span className={`${styles.burgerLine} ${menuOpen ? styles.open : ''}`} />
        </button>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={styles.mobileLink}
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a href="/espace/" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>
            <PersonIcon /> {ESPACE[lang] || ESPACE.fr}
          </a>
          <a href="tel:+262693873336" className={styles.mobileCta}>
            <PhoneIcon /> Appeler Paco
          </a>
        </div>
      )}
    </header>
  );
}