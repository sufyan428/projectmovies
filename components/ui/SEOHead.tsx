import Head from 'next/head'

interface SEOHeadProps {
  title?: string
  description?: string
  image?: string
}

export default function SEOHead({
  title = 'HighZone | 35mm Cinema Archive',
  description = 'An interactive 35mm cinema archive featuring curated top films, hidden gems, widescreen edits, live debates, critic tickets, and print essays.',
  image = 'https://image.tmdb.org/t/p/w1280/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg',
}: SEOHeadProps) {
  const fullTitle = title.toLowerCase().includes('highzone') ? title : `${title} | HighZone`

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  )
}
