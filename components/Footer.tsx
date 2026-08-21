import Link from 'next/link'
import { FiFilm, FiStar, FiTrendingUp, FiMessageSquare, FiUser, FiHeart, FiGithub, FiTwitter, FiLinkedin } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-gray-800/80 bg-gray-950 text-gray-400 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b border-gray-800">
          
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-accent to-cyan-400 p-0.5 flex items-center justify-center shadow-[0_0_15px_rgba(233,69,96,0.4)]">
                <div className="w-full h-full bg-gray-950 rounded-[10px] flex items-center justify-center">
                  <FiFilm className="w-5 h-5 text-cyan-400" />
                </div>
              </div>
              <span className="text-2xl font-extrabold tracking-wider bg-gradient-to-r from-white via-cyan-300 to-accent bg-clip-text text-transparent">
                CINEPHILE
              </span>
            </Link>
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              The definitive universe for cinema enthusiasts, celebrating auteur filmmaking, video retrospectives, debates, and AI-powered film discovery.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a href="#" className="p-2.5 rounded-full bg-gray-900 hover:bg-gray-800 text-gray-300 hover:text-white border border-gray-800 transition-colors">
                <FiGithub className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-full bg-gray-900 hover:bg-gray-800 text-gray-300 hover:text-white border border-gray-800 transition-colors">
                <FiTwitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-full bg-gray-900 hover:bg-gray-800 text-gray-300 hover:text-white border border-gray-800 transition-colors">
                <FiLinkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4">Discover</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/top-movies" className="hover:text-cyan-400 transition-colors">Top Movies</Link>
              </li>
              <li>
                <Link href="/underrated-movies" className="hover:text-cyan-400 transition-colors">Underrated Gems</Link>
              </li>
              <li>
                <Link href="/edits" className="hover:text-cyan-400 transition-colors">Video Edits</Link>
              </li>
              <li>
                <Link href="/debates" className="hover:text-cyan-400 transition-colors">Debate Arena</Link>
              </li>
            </ul>
          </div>

          {/* Editorial */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4">Editorial</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/reviews" className="hover:text-cyan-400 transition-colors">Critic Reviews</Link>
              </li>
              <li>
                <Link href="/journeys" className="hover:text-cyan-400 transition-colors">Director Journeys</Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-cyan-400 transition-colors">Cinema Essays</Link>
              </li>
              <li>
                <Link href="/submit" className="hover:text-cyan-400 transition-colors">Submit Content</Link>
              </li>
            </ul>
          </div>

          {/* Where to Watch */}
          <div>
            <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-4">Streaming</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="https://www.imdb.com" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">IMDb Ratings</a>
              </li>
              <li>
                <a href="https://www.netflix.com" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">Netflix</a>
              </li>
              <li>
                <a href="https://www.primevideo.com" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">Prime Video</a>
              </li>
              <li>
                <a href="https://www.criterionchannel.com" target="_blank" rel="noreferrer" className="hover:text-cyan-400 transition-colors">Criterion Channel</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} Cinephile Movie Platform. Crafted for portfolio showcase.</p>
          <div className="flex items-center gap-1 text-gray-400">
            <span>Built with passion for modern cinema</span>
            <FiHeart className="w-3.5 h-3.5 text-accent fill-current" />
          </div>
        </div>

      </div>
    </footer>
  )
}
