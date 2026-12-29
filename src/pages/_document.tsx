import type { FC, ReactNode } from "react";

import { Html, Head, Main, NextScript } from "next/document";

/* Runs before first paint so a saved day or night choice never flashes the other theme. Without a saved choice the system setting decides. */
const THEME_SCRIPT =
  "try{var t=localStorage.getItem('dxl-theme');if(t==='light'||t==='dark')document.documentElement.setAttribute('data-theme',t)}catch(e){}";

/* Also before first paint: a visitor who has seen the intro this session goes straight to the page. */
const INTRO_SCRIPT =
  "try{if(sessionStorage.getItem('dxl-launch-seen')==='1')document.documentElement.setAttribute('data-intro-seen','')}catch(e){}";

const Document: FC = (): ReactNode => {
  return (
    <Html lang="en" suppressHydrationWarning>
      <Head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link
          rel="icon"
          href="/favicon-180.png"
          type="image/png"
          sizes="180x180"
        />
        <link rel="shortcut icon" href="/favicon-180.png" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link rel="mask-icon" href="/favicon.svg" color="#ff3800" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="msapplication-TileColor" content="#0e0e0e" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        <meta name="apple-mobile-web-app-title" content="DXL Solutions" />
        <meta
          name="theme-color"
          content="#0e0e0e"
          media="(prefers-color-scheme: dark)"
        />
        <meta
          name="theme-color"
          content="#f4eee5"
          media="(prefers-color-scheme: light)"
        />
        <meta name="color-scheme" content="dark light" />
        <meta
          name="google-site-verification"
          content="SH1Mq5DHYEV4TJ7dEeyqxWOZpff-U4zrvnR1ouPIH3Q"
        />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      </Head>

      <body className="min-h-full flex flex-col">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
};

export default Document;
