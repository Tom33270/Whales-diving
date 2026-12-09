import { useEffect } from 'react';
import Head from 'next/head';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { markupFor, CSS, initShop } from '../components/boutique/shop';
import { useLang } from '../context/LangContext';

// Page boutique « Diving Shop » : t-shirts et casquettes, retrait au club, commande sur WhatsApp.
export default function Boutique() {
  const { lang } = useLang();
  // La boutique est refaite dans la bonne langue à chaque changement FR / EN / ES.
  useEffect(() => initShop(lang), [lang]);
  return (
    <>
      <Head>
        <title>Diving Shop — T-shirts et casquettes Whale Diving</title>
        <meta name="description" content="T-shirts et casquettes Whale Diving à 29 €. Commande sur WhatsApp, retrait au club." />
        <meta property="og:title" content="Diving Shop — Whale Diving" />
        <meta property="og:description" content="T-shirts et casquettes Whale Diving à 29 €. Retrait au club." />
        <meta property="og:url" content="https://www.whale-diving.re/boutique" />
        <meta property="og:image" content="https://www.whale-diving.re/boutique/t1-back.webp" />
        <link rel="canonical" href="https://www.whale-diving.re/boutique" />
      </Head>
      <Navbar />
      <main key={lang} className="wdshop" dangerouslySetInnerHTML={{ __html: markupFor(lang) }} />
      <Footer />
      <style jsx global>{CSS}</style>
    </>
  );
}
