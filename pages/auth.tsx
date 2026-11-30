import React, { useState } from 'react'
import { useRouter } from 'next/router'
import { motion } from 'framer-motion'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SEOHead from '../components/ui/SEOHead'
import ImageWithFallback from '../components/ui/ImageWithFallback'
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
        setMessage('Account created. Check your inbox to confirm your email.')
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
      <SEOHead title={mode === 'signin' ? 'Sign In' : 'Sign Up'} />
      <Header />

      <main className="flex-1 pt-20 grid grid-cols-1 lg:grid-cols-12">
        <div className="hidden lg:flex lg:col-span-6 relative overflow-hidden border-r border-[#22242d] flex-col justify-end p-12 bg-black">
          <ImageWithFallback
            src={SEED_CAROUSEL[2].image_url}
            alt="Cinema screening room"
            fill
            sizes="50vw"
            className="object-cover grayscale contrast-125 brightness-[0.42] blur-[4px] hz-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/45 to-[#060608]/75" />

          <div className="relative z-10 max-w-md">
            <h2 className="font-display text-4xl font-bold uppercase text-[#f4f2ec] leading-tight">
              Step inside the{' '}
              <span className="font-serif italic font-normal normal-case text-[#d6d3cb]">
                darkroom
              </span>
              .
            </h2>
            <p className="mt-3 text-sm text-[#c8c5bd] leading-relaxed">
              Sign in to submit reviews, share video edits, and join community debates.
            </p>
          </div>
        </div>

        <div className="lg:col-span-6 flex items-center justify-center px-4 sm:px-8 py-16">
          <div className="w-full max-w-md bg-[#0d0e12] border border-[#22242d] p-7 sm:p-9">
            <span className="hz-eyebrow block mb-2">Member Access</span>
            <h1 className="font-display text-3xl font-bold uppercase text-[#f4f2ec]">
              {mode === 'signin' ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="mt-2 text-sm text-[#989aa3]">
              {mode === 'signin'
                ? 'Sign in to vote, review, and contribute.'
                : 'Create a free HighZone account.'}
            </p>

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
                    className={`relative py-2.5 text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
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
                    className="block text-xs font-medium text-[#989aa3] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="auth-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="hz-input"
                  />
                </div>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="block text-xs font-medium text-[#989aa3] mb-1.5"
                >
                  Email
                </label>
                <input
                  id="auth-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="hz-input"
                />
              </div>

              <div>
                <label
                  htmlFor="auth-password"
                  className="block text-xs font-medium text-[#989aa3] mb-1.5"
                >
                  Password
                </label>
                <input
                  id="auth-password"
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="hz-input"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="hz-btn-scarlet w-full disabled:opacity-60"
              >
                {loading
                  ? 'Please wait...'
                  : mode === 'signin'
                  ? 'Sign In'
                  : 'Create Account'}
              </button>

              {message && (
                <p
                  role="status"
                  className={`text-xs ${isError ? 'text-[#e6323a]' : 'text-[#f4f2ec]'}`}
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
