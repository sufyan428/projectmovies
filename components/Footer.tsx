import React from 'react'
import Link from 'next/link'
import { ArrowUpRight, Film } from 'lucide-react'
import BrandLogo from './ui/BrandLogo'

export default function Footer() {
  const replayIntro = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      window.dispatchEvent(new CustomEvent('highzone:replay-intro'))
    }
  }

  return (
    <footer className="relative bg-[#050507] border-t border-[#22242d] overflow-hidden">
      {/* Top 35mm Sprocket Strip */}
      <div className="h-5 border-b border-[#191b22] flex items-center px-6">
        <div className="w-full h-2 hz-sprocket-rail opacity-50" />
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-16">
        {/* End Credits Masthead */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#1d1f28]">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#e6323a] mb-4">
              END OF REEL / PROJECTION ARCHIVE
            </p>
            <BrandLogo />
            <p className="mt-5 text-sm text-[#989aa3] leading-relaxed max-w-md">
              An interactive cinema archive built around the tension between silver-gelatin film
              craft and modern widescreen curation. No algorithms, no clutter, just cinema.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button type="button" onClick={replayIntro} className="hz-btn-ghost">
              <Film className="w-3.5 h-3.5" />
              <span>Replay 35mm Intro</span>
            </button>
            <Link href="/submit" className="hz-btn-scarlet">
              <span>Submit To Archive</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Credits Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-12 border-b border-[#1d1f28]">
          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#616470] mb-4">
              REEL 01 / CATALOG
            </h4>
            <ul className="space-y-2.5 text-sm text-[#989aa3]">
              <li>
                <Link href="/top-movies" className="hover:text-[#f4f2ec] transition-colors">
                  Top Films
                </Link>
              </li>
              <li>
                <Link href="/underrated-movies" className="hover:text-[#f4f2ec] transition-colors">
                  Hidden Gems
                </Link>
              </li>
              <li>
                <Link href="/edits" className="hover:text-[#f4f2ec] transition-colors">
                  Cutting Room Edits
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#616470] mb-4">
              REEL 02 / DISCOURSE
            </h4>
            <ul className="space-y-2.5 text-sm text-[#989aa3]">
              <li>
                <Link href="/debates" className="hover:text-[#f4f2ec] transition-colors">
                  Versus Arena
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="hover:text-[#f4f2ec] transition-colors">
                  Critic Tickets
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#f4f2ec] transition-colors">
                  Print Journal
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#616470] mb-4">
              REEL 03 / ARCHIVE
            </h4>
            <ul className="space-y-2.5 text-sm text-[#989aa3]">
              <li>
                <Link href="/journeys" className="hover:text-[#f4f2ec] transition-colors">
                  Auteur Journeys
                </Link>
              </li>
              <li>
                <Link href="/submit" className="hover:text-[#f4f2ec] transition-colors">
                  Projectionist Desk
                </Link>
              </li>
              <li>
                <Link href="/auth" className="hover:text-[#f4f2ec] transition-colors">
                  Member Screening Pass
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#616470] mb-4">
              TECHNICAL SPECS
            </h4>
            <ul className="space-y-2 font-mono text-[11px] text-[#616470]">
              <li>ASPECT RATIO: 2.39:1 SCOPE</li>
              <li>STOCK: SILVER HALIDE / COLOR</li>
              <li>FRAME RATE: 24 FPS</li>
              <li>SOUND: OPTICAL STEREO</li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#616470]">
          <span>HIGHZONE CINEMA ARCHIVE / ALL RIGHTS RESERVED {new Date().getFullYear()}</span>
          <span>CURATED FOR FILM LOVERS, DIRECTORS &amp; EDITORS</span>
        </div>
      </div>
    </footer>
  )
}
