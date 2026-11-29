import { useState, useEffect } from 'react'
import { supabase, Edit, getFallbackEdits } from '../../lib/supabase'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import SEOHead from '../../components/ui/SEOHead'
import ImageWithFallback from '../../components/ui/ImageWithFallback'
import VideoModal from '../../components/ui/VideoModal'
import { FiPlay, FiClock, FiSearch } from 'react-icons/fi'

export default function EditsPage() {
  const [edits, setEdits] = useState<Edit[]>(getFallbackEdits())
  const [searchQuery, setSearchQuery] = useState('')
  const [activeVideo, setActiveVideo] = useState<Edit | null>(null)

  useEffect(() => {
    const fetchEdits = async () => {
      try {
        const { data, error } = await supabase
          .from('edits')
          .select('*')
          .eq('is_published', true)
          .order('created_at', { ascending: false })
        if (!error && data && data.length > 0) {
          setEdits(data)
        }
      } catch {
        // Keep fallback
      }
    }
    fetchEdits()
  }, [])

  const filtered = edits.filter((e) => {
    if (!searchQuery.trim()) return true
    const q = searchQuery.toLowerCase()
    return (
      e.title.toLowerCase().includes(q) ||
      (e.movie_name && e.movie_name.toLowerCase().includes(q)) ||
      e.editor_name.toLowerCase().includes(q)
    )
  })

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f5f2eb]">
      <SEOHead
        title="Video Edits & Montages | HighZone"
        description="Curated cinema montages, visual essays, and tribute reels in widescreen."
      />
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="border-b border-[#24242b] pb-10 mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="hz-eyebrow">Screening Room</span>
            <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#f5f2eb] mt-2">
              Montages &amp; Edits
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#a3a099] leading-relaxed">
              Iconic sequences re-cut around rhythm, cinematography, and musical momentum.
            </p>
          </div>

          <div className="w-full lg:w-80 relative">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6e6b65] w-4 h-4" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search edits by film or editor..."
              aria-label="Search video edits"
              data-testid="search-edits"
              className="hz-input pl-10"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((edit, idx) => (
            <button
              key={edit.id}
              type="button"
              onClick={() => setActiveVideo(edit)}
              data-testid={`edit-card-${idx}`}
              className="group text-left hz-card overflow-hidden flex flex-col"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-black">
                <ImageWithFallback
                  src={edit.thumbnail_url || 'https://image.tmdb.org/t/p/w1280/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg'}
                  alt={edit.title}
                  fill
                  className="object-cover group-hover:scale-[1.04] transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09090b]/80 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-12 h-12 rounded-full border border-[#d4a253] bg-[#09090b]/75 group-hover:bg-[#d4a253] text-[#d4a253] group-hover:text-[#09090b] flex items-center justify-center transition-colors">
                    <FiPlay className="w-5 h-5 ml-0.5 fill-current" />
                  </span>
                </div>
                {edit.duration && (
                  <span className="absolute bottom-3 right-3 px-2 py-0.5 bg-[#09090b]/85 border border-[#24242b] font-mono text-[10px] text-[#f5f2eb] inline-flex items-center gap-1">
                    <FiClock className="w-3 h-3 text-[#d4a253]" />
                    {edit.duration}
                  </span>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  {edit.movie_name && (
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#d4a253]">
                      {edit.movie_name}
                    </span>
                  )}
                  <h2 className="font-serif text-xl font-semibold text-[#f5f2eb] group-hover:text-[#d4a253] transition-colors mt-1 line-clamp-1">
                    {edit.title}
                  </h2>
                  {edit.description && (
                    <p className="mt-2 text-xs text-[#a3a099] leading-relaxed line-clamp-2">
                      {edit.description}
                    </p>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-[#24242b] flex items-center justify-between font-mono text-[11px] text-[#6e6b65]">
                  <span>{edit.editor_name}</span>
                  <span className="text-[#f5f2eb] group-hover:text-[#d4a253]">Watch Reel</span>
                </div>
              </div>
            </button>
          ))}
        </div>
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
