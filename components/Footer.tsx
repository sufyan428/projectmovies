import Link from 'next/link'
import BrandLogo from './ui/BrandLogo'
import { FiHeart } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-white/10 text-gray-400 py-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="md:col-span-2 space-y-4">
            <BrandLogo size="md" />
            <p className="text-sm text-gray-400 max-w-md leading-relaxed">
              Cinephile is a curated sanctuary celebrating cinema history, visual poetry, auteur journeys, video edits, and speculative film discourse.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold text-xs tracking-wider uppercase mb-4">Discover</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/top-movies" className="hover:text-cyan-400 transition-colors">Top Movies</Link></li>
              <li><Link href="/underrated-movies" className="hover:text-cyan-400 transition-colors">Underrated Gems</Link></li>
              <li><Link href="/edits" className="hover:text-cyan-400 transition-colors">Cinema Edits</Link></li>
              <li><Link href="/debates" className="hover:text-cyan-400 transition-colors">Community Debates</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-xs tracking-wider uppercase mb-4">Community</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/submit" className="hover:text-cyan-400 transition-colors">Submit a Film</Link></li>
              <li><Link href="/journeys" className="hover:text-cyan-400 transition-colors">Director Journeys</Link></li>
              <li><Link href="/blog" className="hover:text-cyan-400 transition-colors">Editorial Journal</Link></li>
              <li><Link href="/admin" className="hover:text-cyan-400 transition-colors">Admin Portal</Link></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} Cinephile Universe. Curated with devotion for cinema enthusiasts.</p>
          <div className="flex items-center gap-1 text-gray-400">
            <span>Crafted for true film lovers</span>
            <FiHeart className="w-3.5 h-3.5 text-accent fill-current" />
          </div>
        </div>
      </div>
    </footer>
  )
}
