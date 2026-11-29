import Link from 'next/link'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SEOHead from '../components/ui/SEOHead'

export default function Custom404() {
  return (
    <div className="min-h-screen bg-[#09090b] text-[#f5f2eb] flex flex-col justify-between">
      <SEOHead title="Reel Not Found | HighZone" />
      <Header />
      <main className="max-w-2xl mx-auto px-4 py-24 text-center">
        <span className="hz-eyebrow">Error 404</span>
        <h1 className="font-serif text-5xl sm:text-6xl font-bold text-[#f5f2eb] mt-3">
          Missing Reel
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#a3a099]">
          The screening room or film dossier you requested could not be found in the archive.
        </p>
        <div className="mt-8">
          <Link href="/" className="hz-btn-gold">
            Return to Screening Room
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  )
}
