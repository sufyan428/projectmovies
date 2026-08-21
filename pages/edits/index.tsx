import { useState, useEffect } from 'react'
import { supabase, Edit, getFallbackEdits } from '../../lib/supabase'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import SEOHead from '../../components/ui/SEOHead'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import VideoModal from '../../components/ui/VideoModal'
import { FiPlay, FiClock, FiUser, FiSearch, FiFilm } from 'react-icons/fi'

export default function EditsPage() {
  const [edits, setEdits] = useState<Edit[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeVideo, setActiveVideo] = useState<Edit | null>(null)

  useEffect(() => {
    fetchEdits()
  }, [])

  const fetchEdits = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('edits')
        .select('*')
        .eq('is_published', true)
        .order('created_at', { ascending: false })

      if (error || !data || data.length === 0) {
        setEdits(getFallbackEdits())
      } else {
        setEdits(data)
      }
    } catch (err) {
      setEdits(getFallbackEdits())
    } finally {
      setLoading(false)
    }
  }

  const filtered = edits.filter(e => {
    if (!searchQuery.trim()) return true
    const q = searchQuery.toLowerCase()
    return (
      e.title.toLowerCase().includes(q) ||
      (e.movie_name && e.movie_name.toLowerCase().includes(q)) ||
      e.editor_name.toLowerCase().includes(q)
    )
  })

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <SEOHead
        title="Video Edits & Tributes - Cinephile"
        description="Watch curated movie edits, auteur retrospectives, and audiovisual tributes from cinema creators worldwide."
      />
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-bold mb-4 shadow-[0_0_15px_rgba(233,69,96,0.2)]">
            <FiFilm className="w-4 h-4" />
            <span>FAN CREATIONS & EDITORIALS</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-4">
            Cinema <span className="bg-gradient-to-r from-accent to-pink-500 bg-clip-text text-transparent">Edits & Montages</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Experience the greatest films re-imagined through rhythm, sound design, and passionate visual editing.
          </p>

          <div className="mt-8 max-w-md mx-auto relative">
            <FiSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search edits by movie, editor, or title..."
              className="w-full pl-12 pr-4 py-3.5 rounded-full bg-gray-900/90 border border-gray-700 focus:border-accent text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent/30 text-sm"
            />
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="glass-card h-80 animate-pulse rounded-2xl bg-gray-900/50" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((edit) => (
              <div
                key={edit.id}
                onClick={() => setActiveVideo(edit)}
                className="group glass-card overflow-hidden cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-video overflow-hidden bg-black">
                    <ImageWithFallback
                      src={edit.thumbnail_url || 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80'}
                      alt={edit.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-black/40" />

                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-14 h-14 rounded-full bg-accent/90 group-hover:bg-accent text-white flex items-center justify-center shadow-[0_0_25px_rgba(233,69,96,0.6)] group-hover:scale-110 active:scale-95 transition-all">
                        <FiPlay className="w-6 h-6 ml-1 fill-current" />
                      </div>
                    </div>

                    <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md text-white text-[11px] font-bold flex items-center gap-1">
                      <FiClock className="w-3 h-3 text-cyan-400" />
                      <span>{edit.duration || '3:45'}</span>
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-bold text-white mb-1 group-hover:text-accent transition-colors line-clamp-1">
                      {edit.title}
                    </h3>
                    {edit.movie_name && (
                      <p className="text-xs font-semibold text-cyan-400 mb-2">{edit.movie_name}</p>
                    )}
                    <p className="text-gray-400 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                      {edit.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-gray-800/80 flex items-center justify-between text-xs text-gray-400">
                  <div className="flex items-center gap-1.5">
                    <FiUser className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{edit.editor_name}</span>
                  </div>
                  <span className="text-accent font-semibold flex items-center gap-1">
                    <span>Watch Full Edit</span>
                    <FiPlay className="w-3 h-3 fill-current" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {activeVideo && (
        <VideoModal
          isOpen={!!activeVideo}
          onClose={() => setActiveVideo(null)}
          videoUrl={activeVideo.video_url}
          title={activeVideo.title}
          editorName={activeVideo.editor_name}
        />
      )}

      <Footer />
    </div>
  )
}
