import React, { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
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
          setMessage('This email is already subscribed.')
        } else {
          throw error
        }
      } else {
        setStatus('success')
        setMessage('Confirmed. You are on the Sunday Dispatch list.')
        setEmail('')
      }
    } catch {
      setStatus('error')
      setMessage('Could not subscribe right now. Please try again.')
    }
  }

  return (
    <section className="relative py-20 bg-[#060608]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="hz-ticket p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="hz-eyebrow block mb-3">Sunday Dispatch</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#f4f2ec] leading-tight">
              One classic, one{' '}
              <span className="font-serif italic font-normal normal-case text-[#d6d3cb]">
                hidden gem
              </span>
              , one essay.
            </h2>
            <p className="mt-3 text-sm text-[#989aa3] max-w-lg">
              Delivered once every Sunday night. No spam, just cinema worth watching.
            </p>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-dashed lg:border-[#2c2f3c] lg:pl-10">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3" noValidate>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                aria-label="Email address"
                required
                className="hz-input flex-1"
              />
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="hz-btn-scarlet shrink-0 disabled:opacity-60"
              >
                {status === 'submitting' ? 'Saving...' : 'Subscribe'}
              </button>
            </form>

            {message && (
              <p
                role="status"
                className={`mt-3 text-xs flex items-center gap-2 ${
                  status === 'error' ? 'text-[#e6323a]' : 'text-[#f4f2ec]'
                }`}
              >
                {status !== 'error' && <CheckCircle2 className="w-4 h-4 text-[#e6323a] shrink-0" />}
                <span>{message}</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
