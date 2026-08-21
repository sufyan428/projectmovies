import { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SEOHead from '../components/ui/SEOHead'
import { FiCheck, FiFilm, FiStar, FiZap, FiPlusCircle, FiAlertCircle, FiArrowRight } from 'react-icons/fi'
import Link from 'next/link'

export default function SubmitPage() {
  const [submissionType, setSubmissionType] = useState<'top-movie' | 'underrated-movie' | 'edit' | 'review'>('top-movie')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [whyNote, setWhyNote] = useState('')
  const [videoOrImageUrl, setVideoOrImageUrl] = useState('')
  const [userName, setUserName] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [submittedTitle, setSubmittedTitle] = useState('')
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title || !description) return

    setLoading(true)
    setErrorMsg(null)

    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          submissionType,
          title,
          description,
          whyNote,
          videoOrImageUrl,
          userName: userName || 'Community Cinephile'
        })
      })

      const data = await res.json()
      if (res.ok && data.success) {
        setSubmittedTitle(title)
        setSubmitted(true)
      } else {
        setErrorMsg(data.error || 'Failed to submit. Please try again.')
      }
    } catch (err: any) {
      console.error(err)
      setErrorMsg('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const getTargetLink = () => {
    if (submissionType === 'top-movie') return '/top-movies'
    if (submissionType === 'underrated-movie') return '/underrated-movies'
    if (submissionType === 'edit') return '/edits'
    return '/reviews'
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <SEOHead title="Submit Content - Cinephile Community" />
      <Header />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold mb-4">
            <FiPlusCircle className="w-4 h-4" />
            <span>COMMUNITY CURATION</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-3">
            Submit Your <span className="bg-gradient-to-r from-cyan-400 to-accent bg-clip-text text-transparent">Recommendation</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base">
            Share movie edits, underrated gems, and critical reviews directly into the Cinephile database.
          </p>
        </div>

        <div className="glass-card p-6 sm:p-10 rounded-3xl border border-cyan-500/20 shadow-2xl">
          {errorMsg && (
            <div className="p-4 mb-6 rounded-2xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
              <FiAlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {submitted ? (
            <div className="text-center py-12 space-y-5 animate-fade">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                <FiCheck className="w-8 h-8" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Submission Published!</h2>
              <p className="text-gray-300 text-sm max-w-md mx-auto">
                "<span className="text-cyan-400 font-semibold">{submittedTitle}</span>" has been successfully processed and added to the platform.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                <Link
                  href={getTargetLink()}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-sm flex items-center gap-2 shadow-lg hover:scale-105 transition-transform"
                >
                  <span>View in {submissionType.replace('-', ' ').toUpperCase()}</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>

                <button
                  onClick={() => {
                    setSubmitted(false)
                    setTitle('')
                    setDescription('')
                    setWhyNote('')
                    setVideoOrImageUrl('')
                  }}
                  className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-all"
                >
                  Submit Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Type Switcher */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'top-movie', label: 'Top Movie' },
                  { id: 'underrated-movie', label: 'Underrated' },
                  { id: 'edit', label: 'Video Edit' },
                  { id: 'review', label: 'Review' },
                ].map((type) => (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setSubmissionType(type.id as any)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all ${
                      submissionType === type.id
                        ? 'bg-gradient-to-r from-cyan-500 to-accent text-white shadow-md'
                        : 'bg-gray-900 text-gray-400 hover:text-white border border-gray-800'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>

              {/* Title */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                  {submissionType === 'edit' ? 'Edit Title / Movie Name' : 'Film Title'}
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Blade Runner 2049 or Oppenheimer"
                  className="input-field"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                  {submissionType === 'review' ? 'Review & Analysis' : 'Description / Concept'}
                </label>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Explain why this film is extraordinary, its themes, sound design, or plot vibe..."
                  className="input-field resize-none"
                />
              </div>

              {/* Why Special */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                  {submissionType === 'underrated-movie' ? 'Why It Is Underrated' : 'Why It Deserves Top Spot'}
                </label>
                <input
                  type="text"
                  value={whyNote}
                  onChange={(e) => setWhyNote(e.target.value)}
                  placeholder="e.g. Masterclass in Roger Deakins cinematography and atmospheric sound design"
                  className="input-field"
                />
              </div>

              {/* Media URL */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">
                  {submissionType === 'edit' ? 'YouTube Embed / Video URL' : 'Poster / Backdrop Image URL (Optional)'}
                </label>
                <input
                  type="url"
                  value={videoOrImageUrl}
                  onChange={(e) => setVideoOrImageUrl(e.target.value)}
                  placeholder={submissionType === 'edit' ? 'https://www.youtube.com/watch?v=...' : 'https://images.unsplash.com/...'}
                  className="input-field"
                />
              </div>

              {/* Submitter Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Your Curator Name</label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="e.g. Sufyan (Film Scholar)"
                  className="input-field"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 via-purple-600 to-accent hover:from-cyan-400 text-white font-bold text-base shadow-[0_0_25px_rgba(56,189,248,0.4)] transition-all transform hover:scale-[1.01] active:scale-95 disabled:opacity-50"
              >
                {loading ? 'Publishing to Cinephile...' : 'Submit Now'}
              </button>
            </form>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
