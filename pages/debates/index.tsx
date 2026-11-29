import { useState, useEffect, useCallback } from 'react'
import {
  supabase,
  Debate,
  DebateComment,
  getFallbackDebates,
  getFallbackDebateComments,
} from '../../lib/supabase'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import SEOHead from '../../components/ui/SEOHead'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import { FiCheck, FiSend, FiMessageSquare } from 'react-icons/fi'
import { useAuth } from '../../contexts/AuthContext'

export default function DebatesPage() {
  const { user } = useAuth()
  const [debates, setDebates] = useState<Debate[]>(getFallbackDebates())
  const [activeIndex, setActiveIndex] = useState(0)
  const [comments, setComments] = useState<DebateComment[]>([])
  const [newComment, setNewComment] = useState('')
  const [authorInput, setAuthorInput] = useState('')
  const [votedMap, setVotedMap] = useState<Record<string, 'movie1' | 'movie2'>>({})
  const [voting, setVoting] = useState(false)
  const [posting, setPosting] = useState(false)

  const activeDebate = debates[activeIndex] || debates[0] || null

  useEffect(() => {
    try {
      const saved = localStorage.getItem('highzone_debate_votes')
      if (saved) setVotedMap(JSON.parse(saved))
    } catch {
      // ignore
    }
  }, [])

  useEffect(() => {
    const fetchDebates = async () => {
      try {
        const { data, error } = await supabase
          .from('debates')
          .select('*')
          .eq('is_active', true)
          .order('created_at', { ascending: false })
        if (!error && data && data.length > 0) {
          setDebates(data)
        }
      } catch {
        // Fallback already set
      }
    }
    fetchDebates()
  }, [])

  const fetchComments = useCallback(async (debateId: string) => {
    try {
      const { data, error } = await supabase
        .from('debate_comments')
        .select('*')
        .eq('debate_id', debateId)
        .eq('is_visible', true)
        .order('created_at', { ascending: false })
      if (!error && data) {
        setComments(data)
      } else {
        setComments(getFallbackDebateComments(debateId))
      }
    } catch {
      setComments(getFallbackDebateComments(debateId))
    }
  }, [])

  useEffect(() => {
    if (activeDebate?.id) {
      fetchComments(activeDebate.id)
    }
  }, [activeDebate?.id, fetchComments])

  const handleVote = async (side: 'movie1' | 'movie2') => {
    if (!activeDebate || voting) return
    if (votedMap[activeDebate.id]) return

    setVoting(true)
    const nextVoted = { ...votedMap, [activeDebate.id]: side }
    setVotedMap(nextVoted)
    try {
      localStorage.setItem('highzone_debate_votes', JSON.stringify(nextVoted))
    } catch {
      // ignore
    }

    // Optimistic increment
    setDebates((prev) =>
      prev.map((d) =>
        d.id === activeDebate.id
          ? {
              ...d,
              movie1_votes: (d.movie1_votes || 0) + (side === 'movie1' ? 1 : 0),
              movie2_votes: (d.movie2_votes || 0) + (side === 'movie2' ? 1 : 0),
            }
          : d
      )
    )

    try {
      const { data, error } = await supabase.rpc('vote_debate', {
        p_debate_id: activeDebate.id,
        p_side: side,
      })
      if (!error && Array.isArray(data) && data[0]) {
        setDebates((prev) =>
          prev.map((d) =>
            d.id === activeDebate.id
              ? {
                  ...d,
                  movie1_votes: data[0].movie1_votes,
                  movie2_votes: data[0].movie2_votes,
                }
              : d
          )
        )
      }
    } catch {
      // Keep optimistic count
    } finally {
      setVoting(false)
    }
  }

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!activeDebate || !newComment.trim() || posting) return

    setPosting(true)
    const cleanText = newComment.trim()
    const cleanAuthor =
      authorInput.trim() ||
      user?.user_metadata?.full_name ||
      user?.email?.split('@')[0] ||
      'Film Reader'

    try {
      const { data, error } = await supabase
        .from('debate_comments')
        .insert([
          {
            debate_id: activeDebate.id,
            comment_text: cleanText,
            user_name: cleanAuthor,
            is_visible: true,
          },
        ])
        .select()
        .single()

      if (!error && data) {
        setComments((prev) => [data, ...prev])
      } else {
        setComments((prev) => [
          {
            id: `local-${Date.now()}`,
            debate_id: activeDebate.id,
            comment_text: cleanText,
            user_name: cleanAuthor,
            is_visible: true,
            created_at: new Date().toISOString(),
          },
          ...prev,
        ])
      }
      setNewComment('')
    } catch {
      setComments((prev) => [
        {
          id: `local-${Date.now()}`,
          debate_id: activeDebate.id,
          comment_text: cleanText,
          user_name: cleanAuthor,
          is_visible: true,
          created_at: new Date().toISOString(),
        },
        ...prev,
      ])
      setNewComment('')
    } finally {
      setPosting(false)
    }
  }

  const v1 = activeDebate?.movie1_votes || 0
  const v2 = activeDebate?.movie2_votes || 0
  const total = v1 + v2
  const p1 = total > 0 ? Math.round((v1 / total) * 100) : 50
  const p2 = 100 - p1
  const currentVote = activeDebate ? votedMap[activeDebate.id] : undefined

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f5f2eb]">
      <SEOHead
        title="Debate Arena | HighZone Cinema Archive"
        description="Vote on cinema rivalries and defend your favorite filmmakers in the HighZone Debate Arena."
      />
      <Header />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="border-b border-[#24242b] pb-10 mb-10">
          <span className="hz-eyebrow">Community Verdict</span>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#f5f2eb] mt-2">
            Debate Arena
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#a3a099] max-w-2xl leading-relaxed">
            Head-to-head cinema matchups with live community tallies and reader arguments.
          </p>

          {/* Debate Switcher */}
          {debates.length > 1 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {debates.map((d, idx) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  data-testid={`debate-tab-${idx}`}
                  className={`px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.08em] border transition-colors ${
                    idx === activeIndex
                      ? 'bg-[#d4a253] text-[#09090b] border-[#d4a253] font-semibold'
                      : 'bg-[#111114] text-[#a3a099] border-[#24242b] hover:border-[#363640] hover:text-[#f5f2eb]'
                  }`}
                >
                  0{idx + 1} · {d.movie1_title} vs {d.movie2_title}
                </button>
              ))}
            </div>
          )}
        </div>

        {activeDebate && (
          <section className="hz-card p-6 sm:p-10 mb-12">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <span className="hz-eyebrow">Matchup 0{activeIndex + 1}</span>
              <h2
                data-testid="active-debate-topic"
                className="font-serif text-3xl sm:text-4xl font-bold text-[#f5f2eb] mt-2"
              >
                {activeDebate.debate_topic}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Contender 1 */}
              <div
                className={`border p-5 sm:p-6 bg-[#17171c] flex flex-col sm:flex-row gap-5 items-center transition-colors ${
                  currentVote === 'movie1' ? 'border-[#d4a253]' : 'border-[#24242b]'
                }`}
              >
                <div className="relative w-28 sm:w-32 aspect-[2/3] shrink-0 overflow-hidden bg-black border border-[#24242b]">
                  <ImageWithFallback
                    src={activeDebate.movie1_image}
                    alt={activeDebate.movie1_title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#d4a253]">
                    Contender A
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#f5f2eb] mt-1">
                    {activeDebate.movie1_title}
                  </h3>
                  <p
                    data-testid="debate-votes-1"
                    className="font-mono text-xs text-[#a3a099] mt-2"
                  >
                    {v1} votes ({p1}%)
                  </p>
                  <button
                    type="button"
                    onClick={() => handleVote('movie1')}
                    disabled={!!currentVote || voting}
                    data-testid="btn-vote-movie1"
                    className={`mt-4 w-full sm:w-auto ${
                      currentVote === 'movie1' ? 'hz-btn-gold' : 'hz-btn-ghost'
                    } disabled:opacity-70`}
                  >
                    {currentVote === 'movie1' && <FiCheck className="w-4 h-4" />}
                    <span>
                      {currentVote === 'movie1'
                        ? 'Voted'
                        : currentVote
                        ? 'Vote Recorded'
                        : `Vote ${activeDebate.movie1_title}`}
                    </span>
                  </button>
                </div>
              </div>

              {/* Contender 2 */}
              <div
                className={`border p-5 sm:p-6 bg-[#17171c] flex flex-col sm:flex-row gap-5 items-center transition-colors ${
                  currentVote === 'movie2' ? 'border-[#d4a253]' : 'border-[#24242b]'
                }`}
              >
                <div className="relative w-28 sm:w-32 aspect-[2/3] shrink-0 overflow-hidden bg-black border border-[#24242b]">
                  <ImageWithFallback
                    src={activeDebate.movie2_image}
                    alt={activeDebate.movie2_title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#a3a099]">
                    Contender B
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#f5f2eb] mt-1">
                    {activeDebate.movie2_title}
                  </h3>
                  <p
                    data-testid="debate-votes-2"
                    className="font-mono text-xs text-[#a3a099] mt-2"
                  >
                    {v2} votes ({p2}%)
                  </p>
                  <button
                    type="button"
                    onClick={() => handleVote('movie2')}
                    disabled={!!currentVote || voting}
                    data-testid="btn-vote-movie2"
                    className={`mt-4 w-full sm:w-auto ${
                      currentVote === 'movie2' ? 'hz-btn-gold' : 'hz-btn-ghost'
                    } disabled:opacity-70`}
                  >
                    {currentVote === 'movie2' && <FiCheck className="w-4 h-4" />}
                    <span>
                      {currentVote === 'movie2'
                        ? 'Voted'
                        : currentVote
                        ? 'Vote Recorded'
                        : `Vote ${activeDebate.movie2_title}`}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Live Tally Bar */}
            <div className="mt-8">
              <div className="flex justify-between font-mono text-[11px] text-[#a3a099] mb-2">
                <span>
                  {activeDebate.movie1_title} · {p1}%
                </span>
                <span>{total} total votes</span>
                <span>
                  {p2}% · {activeDebate.movie2_title}
                </span>
              </div>
              <div className="h-2 w-full bg-[#24242b] flex overflow-hidden">
                <div className="h-full bg-[#d4a253] transition-all duration-300" style={{ width: `${p1}%` }} />
                <div className="h-full bg-[#6e6b65] transition-all duration-300" style={{ width: `${p2}%` }} />
              </div>
            </div>
          </section>
        )}

        {/* Discussion Thread */}
        <section className="hz-card p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-[#24242b] pb-4 mb-6">
            <h3 className="font-serif text-2xl font-bold text-[#f5f2eb] inline-flex items-center gap-2.5">
              <FiMessageSquare className="w-5 h-5 text-[#d4a253]" />
              <span>Reader Arguments</span>
            </h3>
            <span className="font-mono text-xs text-[#6e6b65]">{comments.length} comments</span>
          </div>

          <form onSubmit={handleAddComment} className="space-y-3 mb-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={authorInput}
                onChange={(e) => setAuthorInput(e.target.value)}
                placeholder="Your name (optional)"
                aria-label="Your display name"
                data-testid="debate-author-input"
                className="hz-input"
              />
              <input
                type="text"
                required
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Make your case for either film..."
                aria-label="Your debate argument"
                data-testid="debate-comment-input"
                className="hz-input sm:col-span-2"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={posting || !newComment.trim()}
                data-testid="btn-post-comment"
                className="hz-btn-gold disabled:opacity-50"
              >
                <FiSend className="w-3.5 h-3.5" />
                <span>{posting ? 'Posting...' : 'Post Argument'}</span>
              </button>
            </div>
          </form>

          <div data-testid="debate-comments-list" className="space-y-4">
            {comments.length === 0 ? (
              <p className="text-sm text-[#6e6b65] py-6 text-center">
                No arguments posted yet. Be the first to weigh in.
              </p>
            ) : (
              comments.map((c) => (
                <article key={c.id} className="p-4 bg-[#17171c] border border-[#24242b]">
                  <div className="flex items-center justify-between font-mono text-[11px] text-[#a3a099] mb-2">
                    <span className="text-[#d4a253] font-semibold">{c.user_name}</span>
                    <span>{new Date(c.created_at).toLocaleDateString()}</span>
                  </div>
                  <p className="text-sm text-[#e4e1d9] leading-relaxed">{c.comment_text}</p>
                </article>
              ))
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
