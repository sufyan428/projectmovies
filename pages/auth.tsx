import React, { useState } from 'react'
import { useRouter } from 'next/router'
import { motion } from 'framer-motion'
import { Lock, Mail, User } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SEOHead from '../components/ui/SEOHead'
import ImageWithFallback from '../components/ui/ImageWithFallback'
import LiveTimecode from '../components/cinema/LiveTimecode'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import { SEED_CAROUSEL } from '../lib/seedData'

export default function AuthPage() {
  const router = useRouter()
  const { refreshUser } = useAuth()
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    setIsError(false)

    try {
      if (mode === 'signin') {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        })
        if (error) throw error
        await refreshUser()
        router.push('/')
      } else {
        const { error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { data: { name: name.trim(), full_name: name.trim() } },
        })
        if (error) throw error
        setMessage('Account created. Check your inbox to confirm your Screening Pass.')
      }
    } catch (err: any) {
      setIsError(true)
      setMessage(err?.message || 'Authentication failed. Check your credentials and try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#060608] text-[#f4f2ec] flex flex-col">
      <SEOHead title={mode === 'signin' ? 'Sign In' : 'Create Screening Pass'} />
      <Header />

      <main className="flex-1 pt-20 grid grid-cols-1 lg:grid-cols-12">
        {/* Left Atmospheric Blurred B&W Projection Booth */}
        <div className="hidden lg:flex lg:col-span-6 relative overflow-hidden border-r border-[#22242d] flex-col justify-between p-12 bg-black">
          <ImageWithFallback
            src={SEED_CAROUSEL[2].image_url}
            alt="Cinema atmospheric projection"
            fill
            sizes="50vw"
            className="object-cover grayscale contrast-125 brightness-[0.42] blur-[4px] hz-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/45 to-[#060608]/75" />

          <div className="relative z-10 flex items-center justify-between">
            <span className="hz-eyebrow">HIGHZONE PROJECTION ROOM</span>
            <LiveTimecode prefix="PASS" />
          </div>

          <div className="relative z-10 max-w-md">
            <h2 className="font-display text-4xl font-extrabold text-[#f4f2ec] leading-tight">
              Step inside the{' '}
              <span className="font-serif italic font-normal text-[#d6d3cb]">darkroom</span>.
            </h2>
            <p className="mt-4 text-sm text-[#c8c5bd] leading-relaxed">
              Sign in with your Member Screening Pass to publish critic tickets, submit montages to
              the Cutting Room, and record your voice in the Versus Arena.
            </p>
          </div>
        </div>

        {/* Right VIP Screening Pass Form */}
        <div className="lg:col-span-6 flex items-center justify-center px-4 sm:px-8 py-16">
          <div className="w-full max-w-md bg-[#0d0e12] border border-[#22242d] p-7 sm:p-9">
            <span className="hz-eyebrow block mb-2">ADMIT ONE / MEMBER PASS</span>
            <h1 className="font-display text-3xl font-extrabold text-[#f4f2ec]">
              {mode === 'signin' ? 'Welcome Back' : 'Issue Screening Pass'}
            </h1>
            <p className="mt-2 text-sm text-[#989aa3]">
              {mode === 'signin'
                ? 'Sign in to cast ballots, file reviews, and archive hidden gems.'
                : 'Create a free HighZone pass to join the cinema community.'}
            </p>

            {/* Animated Mode Switcher */}
            <div className="mt-6 grid grid-cols-2 gap-2 p-1 bg-[#060608] border border-[#22242d]">
              {(['signin', 'signup'] as const).map((tab) => {
                const active = mode === tab
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => {
                      setMode(tab)
                      setMessage('')
                      setIsError(false)
                    }}
                    className={`relative py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                      active ? 'text-white' : 'text-[#989aa3] hover:text-[#f4f2ec]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="authModePill"
                        className="absolute inset-0 bg-[#e6323a]"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">
                      {tab === 'signin' ? 'Sign In' : 'Sign Up'}
                    </span>
                  </button>
                )
              })}
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {mode === 'signup' && (
                <div>
                  <label
                    htmlFor="auth-name"
                    className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#989aa3] mb-1.5"
                  >
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#616470] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="auth-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="hz-input pl-10"
                    />
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#989aa3] mb-1.5"
                >
                  Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#616470] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="auth-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="hz-input pl-10"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="auth-password"
                  className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#989aa3] mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#616470] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="auth-password"
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="hz-input pl-10"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="hz-btn-scarlet w-full disabled:opacity-60"
              >
                {loading
                  ? 'Verifying Pass...'
                  : mode === 'signin'
                  ? 'Enter Screening Room'
                  : 'Issue Member Pass'}
              </button>

              {message && (
                <p
                  role="status"
                  className={`font-mono text-xs ${isError ? 'text-[#e6323a]' : 'text-[#f4f2ec]'}`}
                >
                  {message}
                </p>
              )}
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
