import { useState } from 'react'
import { FiMail, FiCheck, FiStar } from 'react-icons/fi'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || loading) return
    setLoading(true)
    setTimeout(() => {
      setSubscribed(true)
      setLoading(false)
      setEmail('')
    }, 600)
  }

  return (
    <section className="py-16 px-4 relative z-10">
      <div className="max-w-5xl mx-auto">
        <div className="relative rounded-3xl p-8 sm:p-12 overflow-hidden bg-gradient-to-r from-gray-900 via-surface to-gray-900 border border-cyan-500/30 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-xl">
          
          <div className="relative z-10 max-w-2xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold mb-4">
              <FiStar className="w-3.5 h-3.5" />
              <span>THE SUNDAY 70MM DISPATCH</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              Never Miss a <span className="bg-gradient-to-r from-cyan-400 via-purple-300 to-accent bg-clip-text text-transparent">Cinematic Gem</span>
            </h2>

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-8">
              Join thousands of film scholars, directors, and cinephiles receiving our weekly deep-dives on auteur cinematography, streaming gems, and debate results.
            </p>

            {subscribed ? (
              <div className="p-4 rounded-2xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 flex items-center justify-center gap-3 animate-fade">
                <FiCheck className="w-6 h-6 text-cyan-400" />
                <span className="font-bold">Welcome aboard! Check your inbox this Sunday.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <div className="relative flex-1">
                  <FiMail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email..."
                    className="w-full pl-12 pr-4 py-3.5 rounded-full bg-gray-950/80 border border-gray-700 focus:border-cyan-400 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-6 py-3.5 rounded-full bg-gradient-to-r from-accent to-pink-600 hover:from-accent-hover hover:to-pink-500 text-white font-bold text-sm shadow-[0_0_20px_rgba(233,69,96,0.4)] transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50"
                >
                  {loading ? 'Subscribing...' : 'Subscribe'}
                </button>
              </form>
            )}

          </div>
        </div>
      </div>
    </section>
  )
}
