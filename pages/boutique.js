import { useEffect } from 'react';
import Head from 'next/head';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { MARKUP, CSS, initShop } from '../components/boutique/shop';

// Page boutique « Diving Shop » : t-shirts et casquettes, retrait au club, commande sur WhatsApp.
export default function Boutique() {
  useEffect(() => initShop(), []);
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
      <main className="wdshop" dangerouslySetInnerHTML={{ __html: MARKUP }} />
      <Footer />
      <style jsx global>{CSS}</style>
    </>
  );
}
