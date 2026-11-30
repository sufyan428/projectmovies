import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Flame, MessageSquare, Send } from 'lucide-react'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import SEOHead from '../../components/ui/SEOHead'
import KineticTitle from '../../components/cinema/KineticTitle'
import LiveTimecode from '../../components/cinema/LiveTimecode'
import { useAuth } from '../../contexts/AuthContext'
import { supabase, type Debate, type DebateComment } from '../../lib/supabase'
import { SEED_DEBATES, SEED_DEBATE_COMMENTS } from '../../lib/seedData'

export default function DebatesPage() {
  const { user } = useAuth()
  const [debates, setDebates] = useState<Debate[]>(SEED_DEBATES)
  const [selectedId, setSelectedId] = useState<string>(SEED_DEBATES[0].id)
  const [comments, setComments] = useState<DebateComment[]>(SEED_DEBATE_COMMENTS)
  const [votedMap, setVotedMap] = useState<Record<string, 'movie1' | 'movie2'>>({})
  const [voting, setVoting] = useState(false)
  const [hoveredSide, setHoveredSide] = useState<'none' | 'left' | 'right'>('none')

  const [authorName, setAuthorName] = useState('')
  const [commentText, setCommentText] = useState('')
  const [posting, setPosting] = useState(false)
  const [commentStatus, setCommentStatus] = useState('')

  useEffect(() => {
    try {
      const saved = localStorage.getItem('highzone_debate_votes')
      if (saved) setVotedMap(JSON.parse(saved))
    } catch {
      // ignore storage errors
    }
  }, [])

  useEffect(() => {
    let active = true
    supabase
      .from('debates')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (active && data?.length) {
          setDebates(data)
          setSelectedId(data[0].id)
        }
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (!selectedId) return
    let active = true
    supabase
      .from('debate_comments')
      .select('*')
      .eq('debate_id', selectedId)
      .eq('is_visible', true)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (!active) return
        if (data?.length) {
          setComments(data)
        } else {
          setComments(SEED_DEBATE_COMMENTS.filter((c) => c.debate_id === selectedId))
        }
      })
    return () => {
      active = false
    }
  }, [selectedId])

  const activeDebate = debates.find((d) => d.id === selectedId) || debates[0]
  const currentVote = activeDebate ? votedMap[activeDebate.id] : undefined

  const totalVotes = (activeDebate?.movie1_votes || 0) + (activeDebate?.movie2_votes || 0)
  const pct1 = totalVotes
    ? Math.round(((activeDebate?.movie1_votes || 0) / totalVotes) * 100)
    : 50
  const pct2 = 100 - pct1

  const handleVote = async (side: 'movie1' | 'movie2') => {
    if (!activeDebate || currentVote || voting) return
    setVoting(true)

    const updatedDebates = debates.map((d) =>
      d.id === activeDebate.id
        ? {
            ...d,
            movie1_votes: side === 'movie1' ? (d.movie1_votes || 0) + 1 : d.movie1_votes || 0,
            movie2_votes: side === 'movie2' ? (d.movie2_votes || 0) + 1 : d.movie2_votes || 0,
          }
        : d
    )
    setDebates(updatedDebates)

    const nextMap = { ...votedMap, [activeDebate.id]: side }
    setVotedMap(nextMap)
    try {
      localStorage.setItem('highzone_debate_votes', JSON.stringify(nextMap))
    } catch {
      // ignore storage errors
    }

    try {
      const { data } = await supabase.rpc('vote_debate', {
        p_debate_id: activeDebate.id,
        p_side: side,
      })
      if (data && data.id) {
        setDebates((prev) => prev.map((d) => (d.id === data.id ? { ...d, ...data } : d)))
      }
    } catch {
      // optimistic UI retained
    } finally {
      setVoting(false)
    }
  }

  const handlePostComment = async (e: React.FormEvent) => {
    e.preventDefault()
    const cleanText = commentText.trim()
    const cleanName =
      authorName.trim() || user?.user_metadata?.name || user?.email?.split('@')[0] || 'Cinephile'

    if (!cleanText || !activeDebate) {
      setCommentStatus('Write your take before posting.')
      return
    }

    setPosting(true)
    setCommentStatus('')

    try {
      const { data, error } = await supabase
        .from('debate_comments')
        .insert([
          {
            debate_id: activeDebate.id,
            comment_text: cleanText,
            user_name: cleanName,
            user_id: user?.id || null,
            is_visible: true,
          },
        ])
        .select()
        .single()

      if (error) throw error

      if (data) {
        setComments((prev) => [data, ...prev])
      }
      setCommentText('')
      setCommentStatus('Your argument has been added to the screening ledger.')
    } catch {
      setCommentStatus('Could not post right now. Please try again.')
    } finally {
      setPosting(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#060608] text-[#f4f2ec]">
      <SEOHead
        title="Cinema Debates"
        description="Split-screen cinema arena: cast persistent votes and defend your pick in community film matchups."
      />
      <Header />

      <main className="pt-24 pb-24">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Masthead */}
          <div className="pt-6 pb-8 border-b border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <span className="hz-eyebrow inline-flex items-center gap-2">
                <Flame className="w-3.5 h-3.5" />
                VERSUS ARENA / LIVE COMMUNITY BALLOT
              </span>
              <LiveTimecode prefix="ARENA" />
            </div>

            <KineticTitle
              as="h1"
              className="font-display text-4xl sm:text-6xl font-extrabold text-[#f4f2ec] tracking-tight"
            >
              Cinema{' '}
              <span className="font-serif italic font-normal text-[#d6d3cb]">Debates</span>
            </KineticTitle>
            <p className="mt-3 text-sm sm:text-base text-[#989aa3] max-w-2xl">
              Two iconic films enter one split screen. Cast a live ballot and defend your stance in
              the screening room ledger below.
            </p>
          </div>

          {/* 35mm Matchup Switcher Strip */}
          <div className="py-6 flex items-center gap-2.5 overflow-x-auto scrollbar-none">
            {debates.map((d, idx) => {
              const active = d.id === activeDebate?.id
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setSelectedId(d.id)}
                  className={`relative px-4 py-2.5 border text-left transition-colors shrink-0 ${
                    active
                      ? 'border-[#e6323a] bg-[#14161c] text-[#f4f2ec]'
                      : 'border-[#22242d] bg-[#0d0e12] text-[#989aa3] hover:text-[#f4f2ec] hover:border-[#343746]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeDebateTab"
                      className="absolute top-0 inset-x-0 h-[2px] bg-[#e6323a]"
                    />
                  )}
                  <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-[#e6323a]">
                    MATCHUP 0{idx + 1}
                  </span>
                  <span className="block font-display text-xs sm:text-sm font-bold mt-0.5">
                    {d.movie1_title} vs {d.movie2_title}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Monumental Split-Screen Cinema Clash */}
          {activeDebate && (
            <section className="mt-2 bg-[#0d0e12] border border-[#22242d] overflow-hidden">
              <div className="px-6 py-6 border-b border-[#22242d] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#f4f2ec]">
                  {activeDebate.debate_topic}
                </h2>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#989aa3] shrink-0">
                  {totalVotes.toLocaleString()} TOTAL VOTES
                </span>
              </div>

              <div
                className="relative grid grid-cols-1 md:grid-cols-2"
                onMouseLeave={() => setHoveredSide('none')}
              >
                {/* Contender 1 */}
                <div
                  onMouseEnter={() => setHoveredSide('left')}
                  className="relative flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#22242d] bg-black"
                >
                  <div className="relative aspect-[16/11] w-full overflow-hidden">
                    <ImageWithFallback
                      src={activeDebate.movie1_image}
                      alt={activeDebate.movie1_title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className={`object-cover transition-all duration-700 ${
                        hoveredSide === 'right'
                          ? 'grayscale contrast-125 brightness-75 blur-[2px]'
                          : 'grayscale-0 brightness-100 blur-0'
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/30 to-transparent" />
                    <span className="absolute top-4 left-4 px-2.5 py-1 bg-[#e6323a] font-mono text-[10px] uppercase tracking-[0.2em] text-white">
                      SIDE A / {pct1}%
                    </span>
                  </div>

                  <div className="p-6 sm:p-8 bg-[#0d0e12]">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#f4f2ec]">
                          {activeDebate.movie1_title}
                        </h3>
                        <p className="mt-1 font-mono text-xs text-[#989aa3]">
                          {(activeDebate.movie1_votes || 0).toLocaleString()} votes
                        </p>
                      </div>
                      <span className="font-display text-3xl font-extrabold text-[#e6323a]">
                        {pct1}%
                      </span>
                    </div>

                    <button
                      type="button"
                      disabled={Boolean(currentVote) || voting}
                      onClick={() => handleVote('movie1')}
                      className={`mt-6 w-full ${
                        currentVote === 'movie1' ? 'hz-btn-scarlet' : 'hz-btn-ghost'
                      } disabled:opacity-80`}
                    >
                      {currentVote === 'movie1' ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Voted for {activeDebate.movie1_title}</span>
                        </>
                      ) : (
                        <span>Vote {activeDebate.movie1_title}</span>
                      )}
                    </button>
                  </div>
                </div>

                {/* Contender 2 */}
                <div
                  onMouseEnter={() => setHoveredSide('right')}
                  className="relative flex flex-col justify-between bg-black"
                >
                  <div className="relative aspect-[16/11] w-full overflow-hidden">
                    <ImageWithFallback
                      src={activeDebate.movie2_image}
                      alt={activeDebate.movie2_title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className={`object-cover transition-all duration-700 ${
                        hoveredSide === 'left'
                          ? 'grayscale contrast-125 brightness-75 blur-[2px]'
                          : 'grayscale-0 brightness-100 blur-0'
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/30 to-transparent" />
                    <span className="absolute top-4 right-4 px-2.5 py-1 bg-[#f4f2ec] font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#060608]">
                      SIDE B / {pct2}%
                    </span>
                  </div>

                  <div className="p-6 sm:p-8 bg-[#0d0e12]">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#f4f2ec]">
                          {activeDebate.movie2_title}
                        </h3>
                        <p className="mt-1 font-mono text-xs text-[#989aa3]">
                          {(activeDebate.movie2_votes || 0).toLocaleString()} votes
                        </p>
                      </div>
                      <span className="font-display text-3xl font-extrabold text-[#f4f2ec]">
                        {pct2}%
                      </span>
                    </div>

                    <button
                      type="button"
                      disabled={Boolean(currentVote) || voting}
                      onClick={() => handleVote('movie2')}
                      className={`mt-6 w-full ${
                        currentVote === 'movie2' ? 'hz-btn-silver' : 'hz-btn-ghost'
                      } disabled:opacity-80`}
                    >
                      {currentVote === 'movie2' ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Voted for {activeDebate.movie2_title}</span>
                        </>
                      ) : (
                        <span>Vote {activeDebate.movie2_title}</span>
                      )}
                    </button>
                  </div>
                </div>

                {/* Center VS Emblem */}
                <div className="pointer-events-none hidden md:flex absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-[#060608] border border-white/25 items-center justify-center font-display text-sm font-extrabold tracking-widest text-[#f4f2ec] shadow-[0_0_40px_rgba(0,0,0,0.95)]">
                  VS
                </div>
              </div>

              {/* Animated Split Tension Beam */}
              <div className="h-2.5 w-full bg-[#14161c] flex overflow-hidden">
                <motion.div
                  animate={{ width: `${pct1}%` }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-[#e6323a]"
                />
                <motion.div
                  animate={{ width: `${pct2}%` }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-[#f4f2ec]"
                />
              </div>
            </section>
          )}

          {/* Screening Room Discourse Ledger */}
          <section className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <div className="bg-[#0d0e12] border border-[#22242d] p-6 sm:p-7">
                <span className="hz-eyebrow inline-flex items-center gap-2 mb-2">
                  <MessageSquare className="w-3.5 h-3.5" />
                  STATE YOUR CASE
                </span>
                <h3 className="font-display text-2xl font-bold text-[#f4f2ec]">
                  Add To The Ledger
                </h3>

                <form onSubmit={handlePostComment} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="debate-author"
                      className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#989aa3] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="debate-author"
                      type="text"
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      placeholder="Critic or Cinephile name"
                      className="hz-input"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="debate-comment"
                      className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#989aa3] mb-1.5"
                    >
                      Your Argument
                    </label>
                    <textarea
                      id="debate-comment"
                      rows={4}
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Which film wins on craft, atmosphere, and lasting impact?"
                      required
                      className="hz-input resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={posting}
                    className="hz-btn-scarlet w-full disabled:opacity-60"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{posting ? 'Publishing...' : 'Post Argument'}</span>
                  </button>
                  {commentStatus && (
                    <p role="status" className="font-mono text-xs text-[#f4f2ec]">
                      {commentStatus}
                    </p>
                  )}
                </form>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="flex items-center justify-between pb-4 border-b border-[#22242d] mb-6">
                <h3 className="font-display text-2xl font-bold text-[#f4f2ec]">
                  Screening Room Arguments
                </h3>
                <span className="font-mono text-xs text-[#616470]">
                  {comments.length} {comments.length === 1 ? 'ENTRY' : 'ENTRIES'}
                </span>
              </div>

              {comments.length === 0 ? (
                <div className="p-10 bg-[#0d0e12] border border-[#22242d] text-center text-sm text-[#989aa3]">
                  No arguments recorded for this matchup yet. Be the first voice on the ledger.
                </div>
              ) : (
                <div className="space-y-4">
                  {comments.map((c) => (
                    <article
                      key={c.id}
                      className="p-5 sm:p-6 bg-[#0d0e12] border border-[#22242d] hover:border-[#343746] transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#e6323a]">
                          {c.user_name}
                        </span>
                        <span className="font-mono text-[10px] text-[#616470]">
                          {c.created_at
                            ? new Date(c.created_at).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                              })
                            : 'Archived'}
                        </span>
                      </div>
                      <p className="text-sm sm:text-base text-[#d6d3cb] leading-relaxed">
                        {c.comment_text}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
