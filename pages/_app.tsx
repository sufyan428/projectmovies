import type { AppProps } from 'next/app'
import Head from 'next/head'
import { useRouter } from 'next/router'
import { AnimatePresence, motion } from 'framer-motion'
import '../styles/globals.css'
import { AuthProvider } from '../contexts/AuthContext'
import CinemaAtmosphere from '../components/cinema/CinemaAtmosphere'

function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter()

  return (
    <AuthProvider>
      <Head>
        <title>HighZone | Cinema Archive</title>
        <meta
          name="description"
          content="An interactive 35mm cinema archive for curated films, hidden gems, video montages, community debates, and critical essays."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="alternate icon" href="/favicon.ico" />
      </Head>
      <CinemaAtmosphere />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={router.asPath.split('?')[0]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          <Component {...pageProps} />
        </motion.div>
      </AnimatePresence>
    </AuthProvider>
  )
}

export default MyApp
