import React from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import SEOHead from '../components/ui/SEOHead'

const SMPTE_BARS = [
  '#d4d4d4',
  '#d4c43b',
  '#45c4c4',
  '#48b848',
  '#b848b8',
  '#e6323a',
  '#3854c4',
]

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#060608] text-[#f4f2ec] flex flex-col">
      <SEOHead title="Frame Missing" />
      <Header />

      <main className="flex-1 flex items-center justify-center px-4 pt-24 pb-20">
        <div className="max-w-lg w-full bg-[#0d0e12] border border-[#22242d] overflow-hidden text-center">
          {/* Authentic SMPTE Broadcast Test Bars */}
          <div className="grid grid-cols-7 h-4">
            {SMPTE_BARS.map((color) => (
              <div key={color} style={{ backgroundColor: color }} />
            ))}
          </div>

          <div className="p-10 sm:p-12">
            <span className="hz-eyebrow block mb-3">REEL UNTHREADED / FRAME 404</span>
            <h1 className="font-display text-5xl sm:text-6xl font-extrabold text-[#f4f2ec] tracking-tight">
              Missing Print
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#989aa3] leading-relaxed">
              The cinema reel you requested is not in our projection booth. Return to the main
              archive to select another title.
            </p>
            <div className="mt-8 flex justify-center">
              <Link href="/" className="hz-btn-scarlet">
                <ArrowLeft className="w-4 h-4" />
                <span>Return to Projection Room</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
