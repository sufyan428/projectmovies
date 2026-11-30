import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Star } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SEOHead from '../components/ui/SEOHead'
import KineticTitle from '../components/cinema/KineticTitle'
import { useAuth } from '../contexts/AuthContext'

type SubmissionType = 'review' | 'edit' | 'underrated'

export default function SubmitPage() {
  const { user } = useAuth()
  const [type, setType] = useState<SubmissionType>('review')
  const [title, setTitle] = useState('')
  const [movieTitle, setMovieTitle] = useState('')
  const [authorName, setAuthorName] = useState('')
  const [rating, setRating] = useState('9.0')
  const [verdict, setVerdict] = useState<'good' | 'bad'>('good')
  const [videoUrl, setVideoUrl] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [year, setYear] = useState('2024')
  const [genre, setGenre] = useState('Thriller')
  const [body, setBody] = useState('')

  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setStatus('idle')
    setMessage('')

    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          submissionType: type === 'underrated' ? 'underrated-movie' : type,
          title: title.trim(),
          description: body.trim(),
          whyNote: type === 'review' ? verdict : body.trim(),
          videoOrImageUrl: type === 'edit' ? videoUrl.trim() : imageUrl.trim(),
          userName:
            authorName.trim() ||
            user?.user_metadata?.name ||
            user?.email?.split('@')[0] ||
            'Community Member',
          rating: Number(rating) || 8.5,
          genre: genre.trim(),
        }),
      })

      const data = await res.json()
      if (!res.ok) {
        throw new Error(data.error || 'Submission failed')
      }

      setStatus('success')
      setMessage(data.message || 'Published to HighZone.')
      setTitle('')
      setMovieTitle('')
      setVideoUrl('')
      setImageUrl('')
      setBody('')
    } catch (err: any) {
      setStatus('error')
      setMessage(err?.message || 'Could not submit right now. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#060608] text-[#f4f2ec]">
      <SEOHead
        title="Submit"
        description="Contribute a film review, video edit, or hidden gem to HighZone."
      />
      <Header />

      <main className="pt-24 pb-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="pt-6 pb-8 border-b border-white/10">
            <span className="hz-eyebrow block mb-2">Community</span>
            <KineticTitle
              as="h1"
              className="font-display text-4xl sm:text-5xl font-bold uppercase text-[#f4f2ec]"
            >
              Submit to <span className="font-serif italic font-normal normal-case text-[#d6d3cb]">HighZone</span>
            </KineticTitle>
            <p className="mt-2.5 text-sm text-[#989aa3] max-w-lg">
              Share a review, video edit, or hidden gem with the community.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <div className="grid grid-cols-3 gap-2 mb-6">
                {(
                  [
                    { id: 'review', label: 'Film Review' },
                    { id: 'edit', label: 'Video Edit' },
                    { id: 'underrated', label: 'Hidden Gem' },
                  ] as const
                ).map((tab) => {
                  const active = type === tab.id
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setType(tab.id)
                        setStatus('idle')
                        setMessage('')
                      }}
                      className={`relative py-3 px-3 border text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${
                        active
                          ? 'border-[#e6323a] text-white'
                          : 'border-[#22242d] bg-[#0d0e12] text-[#989aa3] hover:text-[#f4f2ec]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="submitTypeTab"
                          className="absolute inset-0 bg-[#e6323a]"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  )
                })}
              </div>

              <form
                onSubmit={handleSubmit}
                className="bg-[#0d0e12] border border-[#22242d] p-6 sm:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="submit-title"
                      className="block text-xs font-medium text-[#989aa3] mb-1.5"
                    >
                      {type === 'edit' ? 'Edit Title' : 'Film Title'}
                    </label>
                    <input
                      id="submit-title"
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder={type === 'edit' ? 'Arrival | Language of Time' : 'Prisoners'}
                      className="hz-input"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="submit-author"
                      className="block text-xs font-medium text-[#989aa3] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="submit-author"
                      type="text"
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      placeholder="Your name"
                      className="hz-input"
                    />
                  </div>
                </div>

                {type === 'review' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="submit-rating"
                        className="block text-xs font-medium text-[#989aa3] mb-1.5"
                      >
                        Rating (1 to 10)
                      </label>
                      <input
                        id="submit-rating"
                        type="number"
                        min="1"
                        max="10"
                        step="0.1"
                        value={rating}
                        onChange={(e) => setRating(e.target.value)}
                        className="hz-input"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="submit-verdict"
                        className="block text-xs font-medium text-[#989aa3] mb-1.5"
                      >
                        Verdict
                      </label>
                      <select
                        id="submit-verdict"
                        value={verdict}
                        onChange={(e) => setVerdict(e.target.value as 'good' | 'bad')}
                        className="hz-input"
                      >
                        <option value="good">Recommended</option>
                        <option value="bad">Flawed</option>
                      </select>
                    </div>
                  </div>
                )}

                {type === 'edit' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="submit-movie-ref"
                        className="block text-xs font-medium text-[#989aa3] mb-1.5"
                      >
                        Film
                      </label>
                      <input
                        id="submit-movie-ref"
                        type="text"
                        value={movieTitle}
                        onChange={(e) => setMovieTitle(e.target.value)}
                        placeholder="Blade Runner 2049"
                        className="hz-input"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="submit-video-url"
                        className="block text-xs font-medium text-[#989aa3] mb-1.5"
                      >
                        YouTube URL
                      </label>
                      <input
                        id="submit-video-url"
                        type="url"
                        required
                        value={videoUrl}
                        onChange={(e) => setVideoUrl(e.target.value)}
                        placeholder="https://www.youtube.com/watch?v=..."
                        className="hz-input"
                      />
                    </div>
                  </div>
                )}

                {type === 'underrated' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="submit-year"
                        className="block text-xs font-medium text-[#989aa3] mb-1.5"
                      >
                        Release Year
                      </label>
                      <input
                        id="submit-year"
                        type="number"
                        min="1920"
                        max="2030"
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                        className="hz-input"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="submit-genre"
                        className="block text-xs font-medium text-[#989aa3] mb-1.5"
                      >
                        Genre
                      </label>
                      <input
                        id="submit-genre"
                        type="text"
                        value={genre}
                        onChange={(e) => setGenre(e.target.value)}
                        placeholder="Thriller"
                        className="hz-input"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="submit-image"
                    className="block text-xs font-medium text-[#989aa3] mb-1.5"
                  >
                    Image URL (optional)
                  </label>
                  <input
                    id="submit-image"
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://image.tmdb.org/..."
                    className="hz-input"
                  />
                </div>

                <div>
                  <label
                    htmlFor="submit-body"
                    className="block text-xs font-medium text-[#989aa3] mb-1.5"
                  >
                    {type === 'review'
                      ? 'Review'
                      : type === 'edit'
                      ? 'Notes'
                      : 'Why It Deserves a Watch'}
                  </label>
                  <textarea
                    id="submit-body"
                    rows={5}
                    required
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Write your notes here..."
                    className="hz-input resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="hz-btn-scarlet w-full disabled:opacity-60"
                >
                  {submitting ? 'Submitting...' : 'Submit Contribution'}
                </button>

                {message && (
                  <p
                    role="status"
                    className={`text-xs flex items-center gap-2 ${
                      status === 'error' ? 'text-[#e6323a]' : 'text-[#f4f2ec]'
                    }`}
                  >
                    {status === 'success' && (
                      <CheckCircle2 className="w-4 h-4 text-[#e6323a] shrink-0" />
                    )}
                    <span>{message}</span>
                  </p>
                )}
              </form>
            </div>

            <div className="lg:col-span-5 sticky top-24">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#616470]">
                Live Preview
              </p>

              <div className="hz-ticket p-6 sm:p-8">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-dashed border-[#2c2f3c]">
                  <span
                    className={`px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${
                      type === 'review' && verdict === 'bad'
                        ? 'bg-[#e6323a] text-white'
                        : 'bg-[#f4f2ec] text-[#060608]'
                    }`}
                  >
                    {type === 'review'
                      ? verdict === 'bad'
                        ? 'Flawed'
                        : 'Recommended'
                      : type === 'edit'
                      ? 'Video Edit'
                      : 'Hidden Gem'}
                  </span>
                  {type === 'review' && (
                    <span className="inline-flex items-center gap-1 font-mono text-xs text-[#f4f2ec]">
                      <Star className="w-3.5 h-3.5 fill-[#e6323a] text-[#e6323a]" />
                      {rating || '9.0'}
                    </span>
                  )}
                </div>

                <div className="py-6">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#f4f2ec] leading-tight break-words">
                    {title || 'Your Title'}
                  </h2>
                  <p className="mt-3 text-sm text-[#989aa3] leading-relaxed min-h-[72px] break-words">
                    {body || 'Your review or notes will appear here as you type.'}
                  </p>
                </div>

                <div className="pt-4 border-t border-dashed border-[#2c2f3c] flex items-center justify-between text-xs text-[#616470]">
                  <span>{authorName || 'Community Member'}</span>
                  <span>HighZone</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
