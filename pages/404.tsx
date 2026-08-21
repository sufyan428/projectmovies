import Link from 'next/link'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SEOHead from '../components/ui/SEOHead'
import { FiFilm, FiHome } from 'react-icons/fi'

export default function Custom404() {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col justify-between">
      <SEOHead title="404 - Lost in the Multiverse | Cinephile" />
      <Header />

      <main className="max-w-xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-gradient-to-tr from-accent to-cyan-400 p-0.5 flex items-center justify-center shadow-[0_0_30px_rgba(233,69,96,0.4)]">
          <div className="w-full h-full bg-gray-950 rounded-[22px] flex items-center justify-center">
            <FiFilm className="w-10 h-10 text-cyan-400" />
          </div>
        </div>

        <span className="text-xs font-bold text-cyan-400 tracking-widest uppercase">SCENE NOT FOUND</span>
        <h1 className="text-6xl font-black text-white mt-2 mb-4">404</h1>
        <p className="text-gray-400 text-base mb-8">
          You have wandered into an unreleased director's cut. The reel you are looking for does not exist in this timeline.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 to-accent text-white font-bold text-sm shadow-[0_0_25px_rgba(56,189,248,0.4)] hover:scale-105 transition-transform"
        >
          <FiHome className="w-4 h-4" />
          <span>Return to Homepage</span>
        </Link>
      </main>

      <Footer />
    </div>
  )
}
