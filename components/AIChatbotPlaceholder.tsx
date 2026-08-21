import React from 'react'
import { FiStar, FiFilm, FiCompass, FiMessageSquare } from 'react-icons/fi'

export default function AIChatbotPlaceholder() {
  return (
    <section className="py-12 px-4 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-3xl p-8 sm:p-12 overflow-hidden bg-gradient-to-r from-purple-950/40 via-surface/60 to-cyan-950/40 border border-cyan-500/30 backdrop-blur-xl shadow-[0_15px_40px_rgba(0,0,0,0.5)]">
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 border border-accent/40 text-accent text-xs font-bold mb-4">
              <FiStar className="w-3.5 h-3.5" />
              <span>AI CONCIERGE ACTIVE</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              Meet Your Personal <span className="bg-gradient-to-r from-cyan-400 via-purple-300 to-accent bg-clip-text text-transparent">Cinema Scholar</span>
            </h2>
            <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-6">
              Need a 90s psychological thriller, an explanation of Nolan's timelines, or movie recommendations tailored to your exact mood? Our AI Assistant connects directly to intelligent film archives.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-gray-300">
              <div className="flex items-center gap-2 bg-gray-900/60 border border-gray-800 p-3 rounded-xl">
                <FiFilm className="w-4 h-4 text-cyan-400" />
                <span>Mood-Based Discovery</span>
              </div>
              <div className="flex items-center gap-2 bg-gray-900/60 border border-gray-800 p-3 rounded-xl">
                <FiCompass className="w-4 h-4 text-accent" />
                <span>Auteur Retrospectives</span>
              </div>
              <div className="flex items-center gap-2 bg-gray-900/60 border border-gray-800 p-3 rounded-xl">
                <FiMessageSquare className="w-4 h-4 text-purple-400" />
                <span>Plot & Trivia Insights</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
