import type { AppProps } from 'next/app'
import Head from 'next/head'
import '../styles/globals.css'
import { AuthProvider } from '../contexts/AuthContext'

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <AuthProvider>
      <Head>
        <title>Cinephile - Movie Lover Platform</title>
        <meta name="description" content="Discover, review, and debate your favorite movies" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Component {...pageProps} />
    </AuthProvider>
  )
}

export default MyApp

