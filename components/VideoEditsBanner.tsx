import { useState, useEffect } from 'react'
import { supabase, Edit, getFallbackEdits } from '../lib/supabase'
import ImageWithFallback from './ui/ImageWithFallback'
import VideoModal from './ui/VideoModal'
import Link from 'next/link'
import { FiPlay, FiClock, FiUser, FiFilm, FiArrowRight } from 'react-icons/fi'

export default function VideoEditsBanner() {
  const [edits, setEdits] = useState<Edit[]>([])
  const [loading, setLoading] = useState(true)
  const [activeVideo, setActiveVideo] = useState<Edit | null>(null)

  useEffect(() => {
    fetchEdits()
  }, [])

  const fetchEdits = async () => {
    try {
      const { data, error } = await supabase
        .from('edits')
        .select('*')
        .eq('is_published', true)
        .order('created_at', { ascending: false })
        .limit(6)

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

  return (
    <section className="py-16 px-4 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-bold mb-3">
              <FiFilm className="w-3.5 h-3.5" />
              <span>FAN ART & RETROSPECTIVES</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Trending <span className="bg-gradient-to-r from-accent to-pink-500 bg-clip-text text-transparent">Video Edits</span>
            </h2>
          </div>
          <Link
            href="/edits"
            className="inline-flex items-center gap-2 text-sm font-bold text-accent hover:text-pink-400 group"
          >
            <span>Browse All Edits</span>
            <FiArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {edits.map((edit) => (
            <div
              key={edit.id}
              onClick={() => setActiveVideo(edit)}
              className="group glass-card overflow-hidden cursor-pointer flex flex-col justify-between"
            >
              <div>
                {/* Thumbnail Screen */}
                <div className="relative aspect-video overflow-hidden bg-black">
                  <ImageWithFallback
                    src={edit.thumbnail_url || 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=80'}
                    alt={edit.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-black/40" />

                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-accent/90 group-hover:bg-accent text-white flex items-center justify-center shadow-[0_0_25px_rgba(233,69,96,0.6)] group-hover:scale-110 active:scale-95 transition-all">
                      <FiPlay className="w-6 h-6 ml-1 fill-current" />
                    </div>
                  </div>

                  {/* Duration Badge */}
                  <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md text-white text-[11px] font-bold flex items-center gap-1">
                    <FiClock className="w-3 h-3 text-cyan-400" />
                    <span>{edit.duration || '3:45'}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-white mb-1.5 group-hover:text-accent transition-colors line-clamp-1">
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

              {/* Card Footer */}
              <div className="px-5 pb-5 pt-3 border-t border-gray-800/80 flex items-center justify-between text-xs text-gray-400">
                <div className="flex items-center gap-1.5">
                  <FiUser className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="truncate max-w-[140px]">{edit.editor_name}</span>
                </div>
                <span className="text-accent font-semibold flex items-center gap-1">
                  <span>Play</span>
                  <FiPlay className="w-3 h-3 fill-current" />
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Video Playback Modal */}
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
