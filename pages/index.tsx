import { useState, useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import HeroCarousel from '../components/HeroCarousel'
import TopMoviesBanner from '../components/TopMoviesBanner'
import VideoEditsBanner from '../components/VideoEditsBanner'
import NewsletterSection from '../components/NewsletterSection'
import AIChatbotPlaceholder from '../components/AIChatbotPlaceholder'
import AIChatbot from '../components/ai/AIChatbot'
import AIVibeSearch from '../components/ai/AIVibeSearch'
import SEOHead from '../components/ui/SEOHead'
import { FiStar, FiPlay, FiFilm, FiTrendingUp, FiTv } from 'react-icons/fi'

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <div className="min-h-screen bg-gray-950 text-white relative overflow-hidden">
      <SEOHead
        title="Cinephile - The Cinematic Universe"
        description="Curated top movies, underrated gems, video retrospectives, debates, auteur director journeys, and AI-powered recommendations."
      />

      {/* Ambient background lighting */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute top-1/3 -left-40 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute -bottom-40 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      </div>

      <Header />

      <main className="relative z-10">
        {/* Hero Carousel */}
        <HeroCarousel />

        {/* AI Vibe Search */}
        <AIVibeSearch />

        {/* Top Movies This Week */}
        <TopMoviesBanner />

        {/* Video Edits */}
        <VideoEditsBanner />

        {/* AI Concierge Feature Card */}
        <AIChatbotPlaceholder />

        {/* Where to Watch / Streaming Section */}
        <section className="py-16 px-4 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold mb-3">
                <FiTv className="w-3.5 h-3.5" />
                <span>OFFICIAL CHANNELS</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Where to <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Stream & Watch</span>
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {[
                { name: 'IMDb', href: 'https://www.imdb.com', desc: 'Ratings & Cast Details', icon: FiStar, gradient: 'from-amber-500 to-yellow-600' },
                { name: 'Netflix', href: 'https://www.netflix.com', desc: 'Global Originals', icon: FiPlay, gradient: 'from-red-600 to-rose-700' },
                { name: 'Prime Video', href: 'https://www.amazon.com/prime-video', desc: '4K HDR Cinema', icon: FiFilm, gradient: 'from-sky-500 to-blue-700' },
                { name: 'Criterion Channel', href: 'https://www.criterionchannel.com', desc: 'Classic & Art House', icon: FiTrendingUp, gradient: 'from-purple-500 to-indigo-700' },
              ].map((site) => (
                <a
                  key={site.name}
                  href={site.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card p-6 text-center group flex flex-col items-center justify-center hover:scale-105 transition-all"
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${site.gradient} p-0.5 mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                    <div className="w-full h-full bg-gray-950 rounded-[14px] flex items-center justify-center">
                      <site.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                    {site.name}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">{site.desc}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <NewsletterSection />
      </main>

      <Footer />

      {/* Floating AI Chatbot */}
      <AIChatbot />
    </div>
  )
}
