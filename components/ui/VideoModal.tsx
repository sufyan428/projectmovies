import React, { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink } from 'lucide-react'
import LiveTimecode from '../cinema/LiveTimecode'

interface VideoModalProps {
  isOpen: boolean
  onClose: () => void
  videoUrl: string
  title?: string
}

export function extractYouTubeId(url: string): string | null {
  if (!url) return null
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  )
  return match ? match[1] : null
}

export default function VideoModal({ isOpen, onClose, videoUrl, title }: VideoModalProps) {
  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [isOpen, onClose])

  const ytId = extractYouTubeId(videoUrl)
  const embedSrc = ytId
    ? `https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0&modestbranding=1`
    : videoUrl

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title || 'Cinema screening player'}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-[#030305]/95 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-5xl bg-[#0a0b0e] border border-[#2a2d3a] shadow-[0_32px_100px_rgba(0,0,0,0.85)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Anamorphic Lens Bar */}
            <div className="h-[2px] w-full hz-anamorphic-streak" />

            {/* Screening Header */}
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#22242d] bg-[#07080a]">
              <div className="min-w-0 flex items-center gap-4">
                <LiveTimecode prefix="SCREENING" />
                {title && (
                  <h3 className="font-display text-sm sm:text-base font-bold text-[#f4f2ec] truncate">
                    {title}
                  </h3>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {videoUrl && (
                  <a
                    href={videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#22242d] text-[#989aa3] hover:text-[#f4f2ec] hover:border-[#f4f2ec]/40 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors"
                  >
                    <span>YouTube</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close video modal"
                  className="p-2 bg-[#14151a] border border-[#2c2f3a] text-[#f4f2ec] hover:border-[#e6323a] hover:bg-[#e6323a] hover:text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 16:9 Theater Projection Screen */}
            <div className="relative aspect-video w-full bg-black">
              {embedSrc ? (
                <iframe
                  src={embedSrc}
                  title={title || 'Cinema screening'}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="flex items-center justify-center h-full text-sm text-[#989aa3] font-mono">
                  No trailer print is attached to this title.
                </div>
              )}
            </div>

            {/* Bottom Sprocket Strip */}
            <div className="h-4 bg-[#060608] border-t border-[#1c1e26] flex items-center px-4">
              <div className="w-full h-1.5 hz-sprocket-rail opacity-60" />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
