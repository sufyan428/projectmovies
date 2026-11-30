import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en" className="dark">
      <Head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="alternate icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Oswald:wght@500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;1,400;1,500&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#060608" />
      </Head>
      <body className="bg-[#060608] text-[#f4f2ec] antialiased selection:bg-[#e6323a] selection:text-[#f4f2ec]">
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
