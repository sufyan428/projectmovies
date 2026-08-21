import { useState } from 'react'
import { useRouter } from 'next/router'
import { supabase } from '../lib/supabase'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SEOHead from '../components/ui/SEOHead'
import { FiMail, FiLock, FiUser, FiFilm } from 'react-icons/fi'

export default function AuthPage() {
  const router = useRouter()
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })
        if (error) throw error
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName },
          },
        })
        if (error) throw error
      }
      router.push('/')
    } catch (err: any) {
      setError(err?.message || 'Authentication error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col justify-between">
      <SEOHead title={isLogin ? 'Sign In - Cinephile' : 'Create Account - Cinephile'} />
      <Header />

      <main className="max-w-md mx-auto w-full px-4 py-16">
        <div className="glass-card p-8 sm:p-10 rounded-3xl border border-cyan-500/30 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-accent to-cyan-400 p-0.5 flex items-center justify-center mx-auto mb-4 shadow-[0_0_20px_rgba(233,69,96,0.4)]">
              <div className="w-full h-full bg-gray-950 rounded-[14px] flex items-center justify-center">
                <FiFilm className="w-6 h-6 text-cyan-400" />
              </div>
            </div>
            <h1 className="text-3xl font-black text-white">
              {isLogin ? 'Welcome Back' : 'Join Cinephile'}
            </h1>
            <p className="text-gray-400 text-xs mt-1">
              {isLogin ? 'Sign in to access your saved lists and voting.' : 'Create an account to join the debate arena.'}
            </p>
          </div>

          {error && (
            <div className="p-3 mb-6 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1.5">Full Name</label>
                <div className="relative">
                  <FiUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-900/80 border border-gray-700 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1.5">Email Address</label>
              <div className="relative">
                <FiMail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="cinephile@example.com"
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-900/80 border border-gray-700 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1.5">Password</label>
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-gray-900/80 border border-gray-700 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-accent to-pink-600 hover:from-accent-hover text-white font-bold text-sm shadow-[0_0_20px_rgba(233,69,96,0.4)] transition-all transform hover:scale-[1.02] active:scale-95 disabled:opacity-50 mt-2"
            >
              {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Free Account')}
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              onClick={() => {
                setIsLogin(!isLogin)
                setError(null)
              }}
              className="text-xs text-cyan-400 hover:underline font-semibold"
            >
              {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
