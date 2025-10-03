import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#1976d2" />
        <meta name="description" content="Kerko - The Balkans' leading marketplace for buying and selling everything" />
        <meta name="keywords" content="marketplace, balkans, classifieds, cars, real estate, jobs, serbia, croatia, bosnia, albania" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://kerko.com/" />
        <meta property="og:title" content="Kerko - The Balkans' Leading Marketplace" />
        <meta property="og:description" content="Buy, sell, and find everything you need in the Balkans. Cars, real estate, jobs, and more." />
        <meta property="og:image" content="/og-image.jpg" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://kerko.com/" />
        <meta property="twitter:title" content="Kerko - The Balkans' Leading Marketplace" />
        <meta property="twitter:description" content="Buy, sell, and find everything you need in the Balkans. Cars, real estate, jobs, and more." />
        <meta property="twitter:image" content="/og-image.jpg" />

        {/* Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        
        {/* Icons */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

