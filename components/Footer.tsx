import React from 'react'
import Link from 'next/link'
import BrandLogo from './ui/BrandLogo'

export default function Footer() {
  return (
    <footer className="relative bg-[#050507] border-t border-[#22242d]">
      <div className="h-4 border-b border-[#191b22] flex items-center px-6">
        <div className="w-full h-1.5 hz-sprocket-rail opacity-45" />
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#1d1f28]">
          <div className="md:col-span-5">
            <BrandLogo />
            <p className="mt-4 text-sm text-[#989aa3] leading-relaxed max-w-sm">
              Curated films, hidden gems, widescreen edits, debates, and film criticism.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-3 gap-6">
            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#616470] mb-3.5">
                Watch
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
                    Edits
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#616470] mb-3.5">
                Read
              </h4>
              <ul className="space-y-2.5 text-sm text-[#989aa3]">
                <li>
                  <Link href="/debates" className="hover:text-[#f4f2ec] transition-colors">
                    Debates
                  </Link>
                </li>
                <li>
                  <Link href="/reviews" className="hover:text-[#f4f2ec] transition-colors">
                    Reviews
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-[#f4f2ec] transition-colors">
                    Journal
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#616470] mb-3.5">
                Community
              </h4>
              <ul className="space-y-2.5 text-sm text-[#989aa3]">
                <li>
                  <Link href="/journeys" className="hover:text-[#f4f2ec] transition-colors">
                    Journeys
                  </Link>
                </li>
                <li>
                  <Link href="/submit" className="hover:text-[#f4f2ec] transition-colors">
                    Submit
                  </Link>
                </li>
                <li>
                  <Link href="/auth" className="hover:text-[#f4f2ec] transition-colors">
                    Sign In
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#616470]">
          <span>HighZone Cinema Archive {new Date().getFullYear()}</span>
          <span>Built for film lovers</span>
        </div>
      </div>
    </footer>
  )
}
