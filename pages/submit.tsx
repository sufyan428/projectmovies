import { useState } from 'react'
import Link from 'next/link'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SEOHead from '../components/ui/SEOHead'
import { FiCheck, FiAlertCircle, FiArrowRight } from 'react-icons/fi'

type SubmissionType = 'top-movie' | 'underrated-movie' | 'edit' | 'review'

export default function SubmitPage() {
  const [submissionType, setSubmissionType] = useState<SubmissionType>('top-movie')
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
    if (!title.trim() || !description.trim()) return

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
          userName: userName || 'HighZone Reader',
        }),
      })

      const data = await res.json()
      if (res.ok && data.success) {
        setSubmittedTitle(title.trim())
        setSubmitted(true)
      } else {
        setErrorMsg(data.error || 'Unable to save submission. Please verify your inputs.')
      }
    } catch {
      setErrorMsg('Network error while publishing. Please try again.')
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
    <div className="min-h-screen bg-[#09090b] text-[#f5f2eb]">
      <SEOHead title="Submit to Archive | HighZone" />
      <Header />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="border-b border-[#24242b] pb-8 mb-10">
          <span className="hz-eyebrow">Community Curation</span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#f5f2eb] mt-2">
            Submit to the Archive
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#a3a099]">
            Add a standout film, hidden gem, video montage, or honest review directly to HighZone.
          </p>
        </div>

        <div className="hz-card p-6 sm:p-10">
          {errorMsg && (
            <div className="p-4 mb-6 border border-[#c43a47]/60 bg-[#c43a47]/10 text-[#f5f2eb] text-xs flex items-center gap-2">
              <FiAlertCircle className="w-4 h-4 text-[#c43a47] shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {submitted ? (
            <div data-testid="submit-success" className="text-center py-10 space-y-5 animate-fade">
              <div className="w-12 h-12 mx-auto border border-[#d4a253] bg-[#d4a253]/15 text-[#d4a253] flex items-center justify-center">
                <FiCheck className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-3xl font-bold text-[#f5f2eb]">
                Published to HighZone
              </h2>
              <p className="text-sm text-[#a3a099] max-w-md mx-auto">
                &ldquo;<span className="text-[#d4a253] font-medium">{submittedTitle}</span>&rdquo; has been added to the live archive.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
                <Link href={getTargetLink()} className="hz-btn-gold">
                  <span>View in Archive</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false)
                    setTitle('')
                    setDescription('')
                    setWhyNote('')
                    setVideoOrImageUrl('')
                  }}
                  className="hz-btn-ghost"
                >
                  Submit Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#a3a099] mb-2">
                  Category
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(
                    [
                      { id: 'top-movie', label: 'Top Film' },
                      { id: 'underrated-movie', label: 'Hidden Gem' },
                      { id: 'edit', label: 'Video Edit' },
                      { id: 'review', label: 'Review' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSubmissionType(item.id)}
                      data-testid={`submit-type-${item.id}`}
                      className={`py-2.5 px-3 font-mono text-[11px] uppercase tracking-wider border transition-colors ${
                        submissionType === item.id
                          ? 'bg-[#d4a253] text-[#09090b] border-[#d4a253] font-semibold'
                          : 'bg-[#17171c] text-[#a3a099] border-[#24242b] hover:text-[#f5f2eb]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#a3a099] mb-2">
                  {submissionType === 'edit' ? 'Edit Title' : 'Film Title'}
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Blade Runner 2049"
                  data-testid="submit-title-input"
                  className="hz-input"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#a3a099] mb-2">
                  {submissionType === 'review' ? 'Your Critique' : 'Synopsis / Description'}
                </label>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Share why this film or edit stands out..."
                  data-testid="submit-description-input"
                  className="hz-input resize-none"
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#a3a099] mb-2">
                  {submissionType === 'review' ? 'Verdict (good or bad)' : 'Editorial Note (Optional)'}
                </label>
                <input
                  type="text"
                  value={whyNote}
                  onChange={(e) => setWhyNote(e.target.value)}
                  placeholder={submissionType === 'review' ? 'good or bad' : 'Standout cinematography, score, or performance'}
                  className="hz-input"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#a3a099] mb-2">
                    {submissionType === 'edit' ? 'YouTube URL (Optional)' : 'Poster URL (Optional)'}
                  </label>
                  <input
                    type="text"
                    value={videoOrImageUrl}
                    onChange={(e) => setVideoOrImageUrl(e.target.value)}
                    placeholder="https://image.tmdb.org/..."
                    className="hz-input"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#a3a099] mb-2">
                    Your Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="e.g. Sufyan A."
                    data-testid="submit-author-input"
                    className="hz-input"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                data-testid="btn-submit-form"
                className="w-full hz-btn-gold disabled:opacity-50"
              >
                {loading ? 'Publishing...' : 'Publish to Archive'}
              </button>
            </form>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
