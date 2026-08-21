import { useState, useEffect } from 'react'
import { supabase, Debate, DebateComment, getFallbackDebates } from '../../lib/supabase'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import SEOHead from '../../components/ui/SEOHead'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import { FiMessageSquare, FiTrendingUp, FiThumbsUp, FiSend, FiClock, FiUser, FiCheckCircle } from 'react-icons/fi'
import { useAuth } from '../../contexts/AuthContext'

export default function DebatesPage() {
  const { user } = useAuth()
  const [debates, setDebates] = useState<Debate[]>([])
  const [activeDebate, setActiveDebate] = useState<Debate | null>(null)
  const [comments, setComments] = useState<DebateComment[]>([])
  const [newComment, setNewComment] = useState('')
  const [userVote, setUserVote] = useState<'movie1' | 'movie2' | null>(null)
  const [votes, setVotes] = useState({ movie1: 68, movie2: 74 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDebates()
  }, [])

  const fetchDebates = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('debates')
        .select('*')
        .order('created_at', { ascending: false })

      if (error || !data || data.length === 0) {
        const fallbacks = getFallbackDebates()
        setDebates(fallbacks)
        setActiveDebate(fallbacks[0])
      } else {
        setDebates(data)
        const active = data.find(d => d.is_active) || data[0]
        setActiveDebate(active)
      }
    } catch (err) {
      const fallbacks = getFallbackDebates()
      setDebates(fallbacks)
      setActiveDebate(fallbacks[0])
    } finally {
      setLoading(false)
    }
  }

  const handleVote = (choice: 'movie1' | 'movie2') => {
    if (userVote === choice) return
    setUserVote(choice)
    setVotes(prev => ({
      movie1: choice === 'movie1' ? prev.movie1 + 1 : (userVote === 'movie1' ? prev.movie1 - 1 : prev.movie1),
      movie2: choice === 'movie2' ? prev.movie2 + 1 : (userVote === 'movie2' ? prev.movie2 - 1 : prev.movie2),
    }))
  }

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim()) return

    const authorName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Cinephile Critic'
    const newEntry: DebateComment = {
      id: `local-${Date.now()}`,
      debate_id: activeDebate?.id || 'deb-1',
      comment_text: newComment.trim(),
      user_name: authorName,
      likes: 1,
      is_visible: true,
      created_at: new Date().toISOString()
    }

    setComments([newEntry, ...comments])
    setNewComment('')
  }

  const totalVotes = votes.movie1 + votes.movie2
  const p1 = Math.round((votes.movie1 / totalVotes) * 100)
  const p2 = 100 - p1

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <SEOHead
        title="Debate Arena - Cinephile"
        description="Head-to-head cinematic faceoffs, community voting, and in-depth film arguments."
      />
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold mb-4">
            <FiTrendingUp className="w-4 h-4" />
            <span>COMMUNITY ARENA</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-4">
            Film <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-accent bg-clip-text text-transparent">Debate Arena</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Vote on legendary cinema rivalries, defend your favorite directors, and participate in intellectual film discourse.
          </p>
        </div>

        {activeDebate && (
          <div className="glass-card p-6 sm:p-10 rounded-3xl mb-12 border border-cyan-500/30">
            <div className="text-center mb-8">
              <span className="px-3 py-1 rounded-full bg-accent/20 border border-accent/40 text-accent text-xs font-bold uppercase tracking-wider">
                FEATURED FACE-OFF
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-3">
                {activeDebate.debate_topic}
              </h2>
            </div>

            {/* Versus Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative">
              {/* Movie 1 */}
              <div
                onClick={() => handleVote('movie1')}
                className={`glass-card p-6 rounded-3xl border cursor-pointer transition-all duration-300 transform hover:scale-[1.02] ${
                  userVote === 'movie1' ? 'border-cyan-400 bg-cyan-950/30 shadow-[0_0_30px_rgba(56,189,248,0.3)]' : 'border-gray-800 hover:border-gray-700'
                }`}
              >
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-4 shadow-lg">
                  <ImageWithFallback
                    src={activeDebate.movie1_image}
                    alt={activeDebate.movie1_title}
                    fill
                    className="object-cover"
                  />
                  {userVote === 'movie1' && (
                    <div className="absolute top-3 right-3 bg-cyan-500 text-gray-950 p-2 rounded-full font-bold shadow-lg">
                      <FiCheckCircle className="w-5 h-5" />
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white">{activeDebate.movie1_title}</h3>
                    <p className="text-xs text-gray-400 mt-1">{votes.movie1} Votes ({p1}%)</p>
                  </div>
                  <button className={`px-5 py-2 rounded-full font-bold text-xs transition-all ${
                    userVote === 'movie1' ? 'bg-cyan-400 text-gray-950' : 'bg-white/10 text-white hover:bg-white/20'
                  }`}>
                    {userVote === 'movie1' ? 'Voted' : 'Vote Option'}
                  </button>
                </div>
              </div>

              {/* Movie 2 */}
              <div
                onClick={() => handleVote('movie2')}
                className={`glass-card p-6 rounded-3xl border cursor-pointer transition-all duration-300 transform hover:scale-[1.02] ${
                  userVote === 'movie2' ? 'border-accent bg-purple-950/30 shadow-[0_0_30px_rgba(233,69,96,0.3)]' : 'border-gray-800 hover:border-gray-700'
                }`}
              >
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden mb-4 shadow-lg">
                  <ImageWithFallback
                    src={activeDebate.movie2_image}
                    alt={activeDebate.movie2_title}
                    fill
                    className="object-cover"
                  />
                  {userVote === 'movie2' && (
                    <div className="absolute top-3 right-3 bg-accent text-white p-2 rounded-full font-bold shadow-lg">
                      <FiCheckCircle className="w-5 h-5" />
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white">{activeDebate.movie2_title}</h3>
                    <p className="text-xs text-gray-400 mt-1">{votes.movie2} Votes ({p2}%)</p>
                  </div>
                  <button className={`px-5 py-2 rounded-full font-bold text-xs transition-all ${
                    userVote === 'movie2' ? 'bg-accent text-white' : 'bg-white/10 text-white hover:bg-white/20'
                  }`}>
                    {userVote === 'movie2' ? 'Voted' : 'Vote Option'}
                  </button>
                </div>
              </div>
            </div>

            {/* Voting Bar */}
            <div className="mt-8">
              <div className="flex justify-between text-xs font-bold text-gray-400 mb-2">
                <span className="text-cyan-400">{activeDebate.movie1_title} ({p1}%)</span>
                <span className="text-accent">{activeDebate.movie2_title} ({p2}%)</span>
              </div>
              <div className="h-3 w-full bg-gray-900 rounded-full overflow-hidden flex p-0.5 border border-gray-800">
                <div style={{ width: `${p1}%` }} className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-500" />
                <div style={{ width: `${p2}%` }} className="h-full bg-gradient-to-r from-purple-500 to-accent rounded-full transition-all duration-500" />
              </div>
            </div>
          </div>
        )}

        {/* Comment Section */}
        <div className="max-w-4xl mx-auto glass-card p-6 sm:p-8 rounded-3xl">
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <FiMessageSquare className="w-6 h-6 text-cyan-400" />
            <span>Community Arguments</span>
          </h3>

          <form onSubmit={handleAddComment} className="mb-8 flex gap-3">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="State your cinematic argument..."
              className="flex-1 px-5 py-3.5 rounded-2xl bg-gray-900/90 border border-gray-700 focus:border-cyan-400 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 text-sm"
            />
            <button
              type="submit"
              disabled={!newComment.trim()}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 text-white font-bold text-sm disabled:opacity-40 transition-all flex items-center gap-2 shadow-lg"
            >
              <FiSend className="w-4 h-4" />
              <span className="hidden sm:inline">Post</span>
            </button>
          </form>

          <div className="space-y-4">
            {comments.map((c) => (
              <div key={c.id} className="p-4 rounded-2xl bg-gray-900/60 border border-gray-800/80">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-white text-sm">{c.user_name}</span>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <FiClock className="w-3 h-3" />
                    {new Date(c.created_at).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">{c.comment_text}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
