import React, { useState } from 'react'
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react'
import { supabase } from '../lib/supabase'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'duplicate' | 'error'>(
    'idle'
  )
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const clean = email.trim().toLowerCase()
    if (!clean || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      setStatus('error')
      setMessage('Enter a valid email address.')
      return
    }

    setStatus('submitting')
    setMessage('')

    try {
      const { error } = await supabase.from('newsletter_subscribers').insert([{ email: clean }])
      if (error) {
        if (error.code === '23505') {
          setStatus('duplicate')
          setMessage('This email is already on the Sunday Projection Dispatch list.')
        } else {
          throw error
        }
      } else {
        setStatus('success')
        setMessage('Confirmed. Your Sunday Screening Pass is active.')
        setEmail('')
      }
    } catch {
      setStatus('error')
      setMessage('Could not subscribe right now. Please try again in a moment.')
    }
  }

  return (
    <section className="relative py-24 bg-[#060608] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Perforated VIP Cinema Screening Pass Card */}
        <div className="hz-ticket p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#e6323a] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#e6323a]" />
              <span>ADMIT ONE / SUNDAY PROJECTION DISPATCH</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#f4f2ec] leading-[1.04] tracking-tight">
              One restored classic, one{' '}
              <span className="font-serif italic font-normal text-[#d6d3cb]">hidden gem</span>, one
              essay.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#989aa3] leading-relaxed max-w-xl">
              Delivered once every Sunday night from the HighZone projection room. Zero spam, zero
              algorithmic noise, strictly cinema worth watching in the dark.
            </p>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-dashed lg:border-[#2c2f3c] lg:pl-10">
            <form onSubmit={handleSubmit} className="space-y-3" noValidate>
              <label
                htmlFor="newsletter-email"
                className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#616470]"
              >
                ISSUED TO EMAIL ADDRESS
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Mail className="w-4 h-4 text-[#616470] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    required
                    className="hz-input pl-10"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="hz-btn-scarlet shrink-0 disabled:opacity-60"
                >
                  <span>{status === 'submitting' ? 'Issuing...' : 'Subscribe'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>

            {message && (
              <p
                role="status"
                className={`mt-3 text-xs font-mono flex items-center gap-2 ${
                  status === 'error' ? 'text-[#e6323a]' : 'text-[#f4f2ec]'
                }`}
              >
                {status !== 'error' && <CheckCircle2 className="w-4 h-4 text-[#e6323a] shrink-0" />}
                <span>{message}</span>
              </p>
            )}

            <div className="mt-6 pt-4 border-t border-[#1e2029] flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#616470]">
              <span>ISSUE FREQ: WEEKLY</span>
              <span>ROW A / SEAT 01</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
