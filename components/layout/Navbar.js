import Icon, { ico } from '../Icon';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLang } from '../../context/LangContext';
import styles from '../../styles/Navbar.module.css';
import { PhoneIcon } from '../BrandIcons';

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
    { label: t('nav.activities'), href: '/#activites', icon: 'mask' },
    { label: t('nav.pricing'),    href: '/#tarifs', icon: 'tag' },
    { label: t('nav.shop'),       href: '/boutique', icon: 'shirt' },
    { label: t('nav.cetaceans'),  href: '/#cetaces', icon: 'whale' },
    { label: t('nav.reviews'),    href: '/#avis', icon: 'star' },
    { label: t('nav.about'),      href: '/#paco', icon: 'smile' },
    { label: t('nav.contact'),    href: '/#contact', icon: 'chat' },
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
              <span className={styles.logo__sub}>Centre de plongée</span>
            </div>
          </a>
        </Link> 

        {/* Nav desktop */}
        <nav className={styles.nav}>
          {links.map((l) => (
            <a key={l.href} href={l.href} className={styles.navLink}>
              <Icon name={l.icon} className={styles.navIcon} />{l.label}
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
              <Icon name={l.icon} className={styles.navIcon} />{l.label}
            </a>
          ))}
          <a href="tel:+262693873336" className={styles.mobileCta}>
            <PhoneIcon /> Appeler Paco
          </a>
        </div>
      )}
    </header>
  );
}