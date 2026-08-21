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
  editorName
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 animate-fade">
      <div
        className="fixed inset-0 bg-black/90 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-4xl bg-gray-900/95 border border-cyan-500/30 rounded-2xl shadow-[0_0_50px_rgba(56,189,248,0.25)] overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-800 bg-gray-900/80">
          <div>
            <h3 className="text-lg font-bold text-white line-clamp-1">{title || 'Cinema Player'}</h3>
            {editorName && (
              <p className="text-xs text-cyan-400">Edited by {editorName}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-white rounded-full hover:bg-white/10 transition-colors"
          >
            <FiX className="w-6 h-6" />
          </button>
        </div>
        <div className="relative aspect-video w-full bg-black">
          {isIframe ? (
            <iframe
              src={embedSrc}
              title={title || 'Movie Video Player'}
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
