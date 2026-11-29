import Head from 'next/head'

interface SEOHeadProps {
  title?: string
  description?: string
  image?: string
}

export default function SEOHead({
  title = 'HighZone | Curated Cinema Archive & Film Criticism',
  description = 'Editorial cinema journal featuring curated top films, hidden gems, montages, live debates, filmmaker journeys, and essays.',
  image = 'https://image.tmdb.org/t/p/w1280/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg',
}: SEOHeadProps) {
  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  )
}
