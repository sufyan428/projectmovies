import Link from 'next/link'
import BrandLogo from './ui/BrandLogo'

export default function Footer() {
  return (
    <footer className="border-t border-[#24242b] bg-[#09090b] text-[#a3a099] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#24242b]">
          <div className="md:col-span-5 space-y-4">
            <BrandLogo size="md" showText={true} />
            <p className="text-sm text-[#a3a099] leading-relaxed max-w-sm">
              An editorial archive for film lovers. Curated weekly selections, overlooked gems, montage craft, community debates, and long-form criticism.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="hz-eyebrow">Archive</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/top-movies" className="hover:text-[#f5f2eb] transition-colors">Top Films</Link></li>
              <li><Link href="/underrated-movies" className="hover:text-[#f5f2eb] transition-colors">Hidden Gems</Link></li>
              <li><Link href="/edits" className="hover:text-[#f5f2eb] transition-colors">Video Edits</Link></li>
              <li><Link href="/journeys" className="hover:text-[#f5f2eb] transition-colors">Auteur Journeys</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="hz-eyebrow">Community</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/debates" className="hover:text-[#f5f2eb] transition-colors">Debate Arena</Link></li>
              <li><Link href="/reviews" className="hover:text-[#f5f2eb] transition-colors">Film Reviews</Link></li>
              <li><Link href="/blog" className="hover:text-[#f5f2eb] transition-colors">Editorial Journal</Link></li>
              <li><Link href="/submit" className="hover:text-[#d4a253] transition-colors">Submit a Recommendation</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#6e6b65]">
          <p>© {new Date().getFullYear()} HighZone Cinema Archive. Curated by Sufyan Ahmed.</p>
          <p className="uppercase tracking-[0.14em]">24fps · 70mm · Archival Edition</p>
        </div>
      </div>
    </footer>
  )
}
