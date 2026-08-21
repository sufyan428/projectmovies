import React from 'react'
import Head from 'next/head'

interface SEOHeadProps {
  title?: string
  description?: string
  image?: string
  url?: string
}

export default function SEOHead({
  title = 'Cinephile - The Cinematic Universe for Film Enthusiasts',
  description = 'Explore top movies, underrated cinema gems, video edits, debates, auteur career journeys, and AI-powered recommendations.',
  image = 'https://image.tmdb.org/t/p/original/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg',
  url = 'https://cinephile.portfolio'
}: SEOHeadProps) {
  const fullTitle = title.includes('Cinephile') ? title : `${title} | Cinephile`

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      <link rel="icon" href="/favicon.ico" />
    </Head>
  )
}
