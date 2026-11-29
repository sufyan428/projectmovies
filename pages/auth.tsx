import { useState } from 'react'
import { useRouter } from 'next/router'
import { supabase } from '../lib/supabase'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SEOHead from '../components/ui/SEOHead'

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
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName } },
        })
        if (error) throw error
      }
      router.push('/')
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Authentication failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f5f2eb] flex flex-col justify-between">
      <SEOHead title={isLogin ? 'Sign In | HighZone' : 'Create Account | HighZone'} />
      <Header />

      <main className="max-w-md mx-auto w-full px-4 py-16">
        <div className="hz-card p-8 sm:p-10">
          <span className="hz-eyebrow block text-center">Member Access</span>
          <h1
            data-testid="auth-heading"
            className="font-serif text-3xl sm:text-4xl font-bold text-center text-[#f5f2eb] mt-2"
          >
            {isLogin ? 'Sign In to HighZone' : 'Join HighZone'}
          </h1>
          <p className="text-xs text-[#a3a099] text-center mt-2 mb-8">
            {isLogin
              ? 'Access your member profile and archival tools.'
              : 'Create an account to contribute reviews and participate in debates.'}
          </p>

          {error && (
            <div className="p-3 mb-6 border border-[#c43a47]/60 bg-[#c43a47]/10 text-xs text-[#f5f2eb] text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#a3a099] mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your name"
                  data-testid="auth-fullname-input"
                  className="hz-input"
                />
              </div>
            )}

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#a3a099] mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="reader@highzone.film"
                data-testid="auth-email-input"
                className="hz-input"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#a3a099] mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                data-testid="auth-password-input"
                className="hz-input"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              data-testid="btn-auth-submit"
              className="w-full hz-btn-gold mt-2 disabled:opacity-50"
            >
              {loading ? 'Processing...' : isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#24242b] text-center">
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin)
                setError(null)
              }}
              data-testid="btn-auth-toggle"
              className="font-mono text-xs text-[#d4a253] hover:text-[#e4b86b]"
            >
              {isLogin ? 'Need an account? Sign up' : 'Already a member? Sign in'}
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
