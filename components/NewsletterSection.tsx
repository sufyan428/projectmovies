import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { FiCheck, FiArrowRight, FiAlertCircle } from 'react-icons/fi'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'duplicate' | 'error'>('idle')
  const [errorText, setErrorText] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const clean = email.trim().toLowerCase()
    if (!clean || status === 'loading') return

    setStatus('loading')
    setErrorText('')

    try {
      const { error } = await supabase
        .from('newsletter_subscribers')
        .insert([{ email: clean }])

      if (error) {
        if (error.code === '23505') {
          setStatus('duplicate')
          setEmail('')
          return
        }
        throw error
      }

      setStatus('success')
      setEmail('')
    } catch (err: unknown) {
      setStatus('error')
      setErrorText(err instanceof Error ? err.message : 'Unable to subscribe right now. Please try again.')
    }
  }

  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#111114] border border-[#24242b] p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <span className="hz-eyebrow">The Sunday Dispatch</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#f5f2eb] mt-2 leading-tight">
              One thoughtful film letter every Sunday.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#a3a099] leading-relaxed max-w-xl">
              Weekly 70mm retrospectives, overlooked international cinema, cinematography breakdowns, and community debate verdicts. Zero noise.
            </p>
          </div>

          <div className="lg:col-span-5">
            {status === 'success' || status === 'duplicate' ? (
              <div
                data-testid="newsletter-confirmation"
                className="p-5 border border-[#d4a253]/50 bg-[#17171c] flex items-start gap-3"
              >
                <FiCheck className="w-5 h-5 text-[#d4a253] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#f5f2eb]">
                    {status === 'duplicate'
                      ? 'Already on the Sunday Dispatch list.'
                      : 'Subscribed to the Sunday Dispatch.'}
                  </p>
                  <p className="text-xs text-[#a3a099] mt-1">
                    Your seat in the screening room is reserved.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@cinema.com"
                    aria-label="Email address for newsletter"
                    data-testid="newsletter-email-input"
                    className="hz-input flex-1"
                  />
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    data-testid="newsletter-submit-btn"
                    className="hz-btn-gold shrink-0 disabled:opacity-50"
                  >
                    <span>{status === 'loading' ? 'Saving...' : 'Subscribe'}</span>
                    <FiArrowRight className="w-4 h-4" />
                  </button>
                </div>
                {status === 'error' && (
                  <p className="text-xs text-[#c43a47] flex items-center gap-1.5">
                    <FiAlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errorText}</span>
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
