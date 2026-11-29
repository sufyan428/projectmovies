import { useState, useEffect } from 'react'
import Link from 'next/link'
import { supabase, Edit, getFallbackEdits } from '../lib/supabase'
import ImageWithFallback from './ui/ImageWithFallback'
import VideoModal from './ui/VideoModal'
import { FiPlay, FiArrowRight, FiClock } from 'react-icons/fi'

export default function VideoEditsBanner() {
  const [edits, setEdits] = useState<Edit[]>(getFallbackEdits().slice(0, 3))
  const [activeVideo, setActiveVideo] = useState<Edit | null>(null)

  useEffect(() => {
    const load = async () => {
      try {
        const { data, error } = await supabase
          .from('edits')
          .select('*')
          .eq('is_published', true)
          .order('created_at', { ascending: false })
          .limit(3)
        if (!error && data && data.length > 0) {
          setEdits(data)
        }
      } catch {
        // Fallback already populated
      }
    }
    load()
  }, [])

  return (
    <section className="py-16 sm:py-20 border-b border-[#24242b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="hz-eyebrow">03 / Screening Room</span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#f5f2eb] mt-2">
              Curated Montages &amp; Edits
            </h2>
          </div>
          <Link
            href="/edits"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-[#d4a253] hover:text-[#e4b86b] transition-colors"
          >
            <span>All Video Edits</span>
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {edits.map((edit) => (
            <button
              key={edit.id}
              type="button"
              onClick={() => setActiveVideo(edit)}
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
                  <h3 className="font-serif text-xl font-semibold text-[#f5f2eb] group-hover:text-[#d4a253] transition-colors mt-1 line-clamp-1">
                    {edit.title}
                  </h3>
                  {edit.description && (
                    <p className="mt-2 text-xs text-[#a3a099] leading-relaxed line-clamp-2">
                      {edit.description}
                    </p>
                  )}
                </div>
                <div className="mt-4 pt-3 border-t border-[#24242b] flex items-center justify-between font-mono text-[11px] text-[#6e6b65]">
                  <span>{edit.editor_name}</span>
                  <span className="text-[#f5f2eb] group-hover:text-[#d4a253]">Play Reel</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeVideo && (
        <VideoModal
          isOpen={!!activeVideo}
          onClose={() => setActiveVideo(null)}
          videoUrl={activeVideo.video_url}
          title={activeVideo.title}
          editorName={activeVideo.editor_name}
        />
      )}
    </section>
  )
}
