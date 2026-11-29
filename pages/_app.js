import { LangProvider } from '../context/LangContext';
import Head from 'next/head';
import CookieBanner from '../components/layout/CookieBanner';
import '../styles/globals.css';

export default function App({ Component, pageProps }) {
  return (
    <LangProvider>
      <Head>
        {/* Google Ads : chargé seulement après accord du visiteur (bandeau cookies) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      window.wdAdsOn = false;
      function wdLoadAds() {
        if (window.wdAdsOn) return;
        window.wdAdsOn = true;
        var s = document.createElement('script');
        s.async = true;
        s.src = 'https://www.googletagmanager.com/gtag/js?id=AW-18353131007';
        document.head.appendChild(s);
        gtag('js', new Date());
        gtag('config', 'AW-18353131007');
      }
      function wdConsent() {
        try {
          var c = JSON.parse(localStorage.getItem('wd-consent') || 'null');
          if (c && c.t && Date.now() - c.t < 15552000000) return c.v;
        } catch (e) {}
        return null;
      }
      if (wdConsent() === 'yes') wdLoadAds();
      function gtag_report_conversion(url) {
        if (!window.wdAdsOn) return false;
        var callback = function () {
          if (typeof(url) != 'undefined') {
            window.location = url;
          }
        };
        gtag('event', 'conversion', {
          'send_to': 'AW-18353131007/UESrCPfT0uocEP-buq9E',
          'event_callback': callback
        });
        return false;
      }
      // Appels : compte le clic sur un bouton « Appeler » (tel:) comme conversion Google Ads.
      // Conversion Google Ads « Appel depuis le site », séparée de la conversion WhatsApp.
      var WD_CALL_LABEL = 'J_w3CNvt68EdEP-buq9E';
      document.addEventListener('click', function (e) {
        var a = e.target && e.target.closest ? e.target.closest('a[href^="tel:"]') : null;
        if (!a || !window.wdAdsOn || !WD_CALL_LABEL) return;
        gtag('event', 'conversion', { 'send_to': 'AW-18353131007/' + WD_CALL_LABEL, 'value': 1.0, 'currency': 'USD' });
      });
    `
          }}
        />
        <meta name="google-site-verification" content="y8EquUsBQN6V0bbxYD33poLSRaK7WYXvWeZslZIh_fg" />  
        {/* SEO de base */}
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0D2137" />
        {/* Icône du site (onglet, raccourci sur téléphone) : le badge Whale Diving, sinon Chrome affiche un « W » */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/images/icon-192.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="preload" href="/fonts/bebas-neue.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />

        {/* Open Graph global */}
        <meta property="og:site_name" content="Whale Diving" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://www.whale-diving.re/images/hero-photo.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="fr_FR" />
        <meta property="og:locale:alternate" content="en_GB" />
        <meta property="og:locale:alternate" content="es_ES" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://www.whale-diving.re/images/hero-photo.jpg" />

        {/* JSON-LD — Données structurées */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Whale Diving",
              "description": "Centre de plongée sous-marine à Saint-Gilles-les-Bains, La Réunion. Baptêmes, formations, exploration et sorties cétacés avec un moniteur diplômé d'État.",
              "url": "https://www.whale-diving.re",
              "telephone": "+262693873336",
              "email": "whalediving.re@gmail.com",
              "image": "https://www.whale-diving.re/images/hero-photo.jpg",
              "logo": "https://www.whale-diving.re/images/logo.png",
              "priceRange": "€€",
              "currenciesAccepted": "EUR",
              "paymentAccepted": "Cash, Bank Transfer",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Port de plaisance",
                "addressLocality": "Saint-Gilles-les-Bains",
                "addressRegion": "La Réunion",
                "postalCode": "97434",
                "addressCountry": "FR"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": -21.0556922,
                "longitude": 55.2235753
              },
              "sameAs": [
                "https://www.instagram.com/whale.diving/"
              ],
              "hasOfferCatalog": {
                "@type": "OfferCatalog",
                "name": "Activités de plongée",
                "itemListElement": [
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Baptême de plongée",
                      "description": "Découverte de la plongée sous-marine dès 8 ans"
                    },
                    "price": "90",
                    "priceCurrency": "EUR"
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Exploration encadrée",
                      "description": "Plongées d'exploration sur les sites de Saint-Gilles-les-Bains"
                    },
                    "price": "65",
                    "priceCurrency": "EUR"
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Formation plongée",
                      "description": "Formations N1, N2, PE40, PA20, Nitrox — certifications ANMP"
                    },
                    "price": "180",
                    "priceCurrency": "EUR"
                  },
                  {
                    "@type": "Offer",
                    "itemOffered": {
                      "@type": "Service",
                      "name": "Sortie cétacés",
                      "description": "Observation des dauphins et baleines à bosse à La Réunion"
                    },
                    "price": "90",
                    "priceCurrency": "EUR"
                  }
                ]
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "5.0",
                "reviewCount": "80",
                "bestRating": "5",
                "worstRating": "1"
              }
            })
          }}
        />
      </Head>
      <Component {...pageProps} />
      <CookieBanner />
    </LangProvider>
  );
}
