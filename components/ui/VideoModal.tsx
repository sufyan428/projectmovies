import React, { useEffect } from 'react'
import { FiX } from 'react-icons/fi'

interface VideoModalProps {
  isOpen: boolean
  onClose: () => void
  videoUrl: string
  title?: string
  editorName?: string
}

export default function VideoModal({
  isOpen,
  onClose,
  videoUrl,
  title,
  editorName,
}: VideoModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  let embedSrc = videoUrl
  if (videoUrl.includes('youtube.com/watch?v=')) {
    const videoId = videoUrl.split('watch?v=')[1]?.split('&')[0]
    embedSrc = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`
  } else if (videoUrl.includes('youtu.be/')) {
    const videoId = videoUrl.split('youtu.be/')[1]?.split('?')[0]
    embedSrc = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`
  } else if (videoUrl.includes('youtube.com/embed/') && !videoUrl.includes('autoplay=')) {
    embedSrc = `${videoUrl}?autoplay=1&rel=0`
  }

  const isIframe = embedSrc.includes('youtube.com') || embedSrc.includes('vimeo.com')

  return (
    <div
      data-testid="video-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 animate-fade"
    >
      <div
        className="fixed inset-0 bg-black/90 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-5xl bg-[#111114] border border-[#2a2a33] rounded-sm shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#24242b]">
          <div className="min-w-0 pr-4">
            <span className="hz-eyebrow block text-[10px]">Screening Room</span>
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#f5f2eb] truncate">
              {title || 'Cinema Player'}
            </h3>
            {editorName && (
              <p className="text-xs font-mono text-[#a3a099] mt-0.5">Curated by {editorName}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            data-testid="btn-close-video-modal"
            aria-label="Close video player"
            className="p-2 text-[#a3a099] hover:text-[#f5f2eb] border border-[#24242b] hover:border-[#d4a253] transition-colors"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>
        <div className="relative aspect-video w-full bg-black">
          {isIframe ? (
            <iframe
              src={embedSrc}
              title={title || 'HighZone Screening Room'}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <video
              src={videoUrl}
              controls
              autoPlay
              className="w-full h-full object-contain"
            />
          )}
        </div>
      </div>
    </div>
  )
}
