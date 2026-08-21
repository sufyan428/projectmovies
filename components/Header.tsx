import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import {
  FiMenu,
  FiX,
  FiLogOut,
  FiHome,
  FiFilm,
  FiStar,
  FiMessageSquare,
  FiUser,
  FiTrendingUp,
  FiPlusCircle,
  FiChevronDown
} from 'react-icons/fi'

import { useAuth } from '../contexts/AuthContext'

export default function Header() {
  const [isSideNavOpen, setIsSideNavOpen] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const { user, logout } = useAuth()
  const router = useRouter()

  const navItems = [
    { href: '/', label: 'Home', icon: FiHome },
    { href: '/top-movies', label: 'Top Movies', icon: FiTrendingUp },
    { href: '/underrated-movies', label: 'Underrated', icon: FiStar },
    { href: '/edits', label: 'Edits', icon: FiFilm },
    { href: '/debates', label: 'Debates', icon: FiMessageSquare },
    { href: '/reviews', label: 'Reviews', icon: FiStar },
    { href: '/journeys', label: 'Journeys', icon: FiUser },
    { href: '/blog', label: 'Blog', icon: FiFilm },
  ]

  const isActive = (path: string) => {
    if (path === '/' && router.pathname === '/') return true
    if (path !== '/' && router.pathname.startsWith(path)) return true
    return false
  }

  return (
    <>
      <header className="sticky top-0 z-40 bg-gray-950/80 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
        {/* Top subtle glow bar */}
        <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-cyan-400 to-accent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo */}
            <Link href="/" className="group flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-accent to-cyan-400 p-0.5 flex items-center justify-center shadow-[0_0_15px_rgba(233,69,96,0.4)] group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-gray-950 rounded-[10px] flex items-center justify-center">
                  <FiFilm className="w-5 h-5 text-cyan-400" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-wider bg-gradient-to-r from-white via-cyan-300 to-accent bg-clip-text text-transparent">
                  CINEPHILE
                </span>
                <span className="text-[9px] uppercase tracking-widest text-gray-400 font-semibold -mt-1">
                  Cinema Universe
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1.5">
              {navItems.map((item) => {
                const active = isActive(item.href)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-200 flex items-center gap-1.5 ${
                      active
                        ? 'text-white bg-white/10 shadow-[0_0_15px_rgba(56,189,248,0.2)] border border-white/15'
                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <item.icon className={`w-3.5 h-3.5 ${active ? 'text-cyan-400' : 'opacity-70'}`} />
                    <span>{item.label}</span>
                    {active && (
                      <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-4 h-0.5 bg-gradient-to-r from-cyan-400 to-accent rounded-full shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
                    )}
                  </Link>
                )
              })}
            </nav>

            {/* Right Action Buttons */}
            <div className="flex items-center gap-3">
              {/* Submit CTA */}
              <Link
                href="/submit"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold shadow-[0_0_15px_rgba(56,189,248,0.35)] transition-all transform hover:scale-105 active:scale-95"
              >
                <FiPlusCircle className="w-3.5 h-3.5" />
                <span>Submit</span>
              </Link>

              {/* User / Sign In */}
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-900 border border-gray-800 text-gray-200 hover:text-white hover:border-gray-700 transition-all text-xs"
                  >
                    <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-accent to-purple-600 flex items-center justify-center text-[10px] font-bold text-white">
                      {(user.user_metadata?.full_name || user.email || 'U')[0].toUpperCase()}
                    </div>
                    <span className="max-w-[100px] truncate font-medium">
                      {user.user_metadata?.full_name || user.email?.split('@')[0]}
                    </span>
                    <FiChevronDown className={`w-3 h-3 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {isDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-gray-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-800 py-1 z-50 animate-fade">
                      <div className="px-4 py-2 border-b border-gray-800 text-xs">
                        <p className="font-semibold text-white truncate">{user.user_metadata?.full_name || 'Cinephile Member'}</p>
                        <p className="text-gray-400 truncate text-[11px]">{user.email}</p>
                      </div>

                      {user.user_metadata?.is_admin && (
                        <Link
                          href="/admin"
                          onClick={() => setIsDropdownOpen(false)}
                          className="w-full px-4 py-2 text-left text-xs text-cyan-400 hover:bg-gray-800 flex items-center gap-2 transition-colors"
                        >
                          <FiStar className="w-3.5 h-3.5" />
                          <span>Admin Dashboard</span>
                        </Link>
                      )}

                      <Link
                        href="/submit"
                        onClick={() => setIsDropdownOpen(false)}
                        className="w-full px-4 py-2 text-left text-xs text-gray-300 hover:bg-gray-800 flex items-center gap-2 transition-colors"
                      >
                        <FiPlusCircle className="w-3.5 h-3.5" />
                        <span>Submit Content</span>
                      </Link>

                      <button
                        onClick={() => {
                          logout()
                          setIsDropdownOpen(false)
                        }}
                        className="w-full px-4 py-2 text-left text-xs text-red-400 hover:bg-gray-800 flex items-center gap-2 transition-colors"
                      >
                        <FiLogOut className="w-3.5 h-3.5" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href="/auth"
                  className="px-4 py-1.5 rounded-full bg-gradient-to-r from-accent to-pink-600 hover:from-accent-hover hover:to-pink-500 text-white text-xs font-bold shadow-[0_0_15px_rgba(233,69,96,0.35)] transition-all transform hover:scale-105 active:scale-95"
                >
                  Sign In
                </Link>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsSideNavOpen(true)}
                className="lg:hidden p-2 rounded-xl text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Open mobile menu"
              >
                <FiMenu className="w-6 h-6" />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {isSideNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
            onClick={() => setIsSideNavOpen(false)}
          />

          <div className="fixed top-0 right-0 h-full w-4/5 max-w-xs bg-gray-950/95 border-l border-gray-800 shadow-2xl p-6 flex flex-col justify-between z-10 animate-fade">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-gray-800">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-accent to-cyan-400 p-0.5 flex items-center justify-center">
                    <div className="w-full h-full bg-gray-950 rounded-[6px] flex items-center justify-center">
                      <FiFilm className="w-4 h-4 text-cyan-400" />
                    </div>
                  </div>
                  <span className="font-extrabold text-white tracking-wider text-base">CINEPHILE</span>
                </div>
                <button
                  onClick={() => setIsSideNavOpen(false)}
                  className="p-2 text-gray-400 hover:text-white rounded-lg"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-6 space-y-1">
                {navItems.map((item) => {
                  const active = isActive(item.href)
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsSideNavOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                        active
                          ? 'bg-gradient-to-r from-cyan-500/20 to-accent/20 text-white border border-cyan-500/30'
                          : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <item.icon className={`w-4 h-4 ${active ? 'text-cyan-400' : ''}`} />
                      <span>{item.label}</span>
                    </Link>
                  )
                })}
              </nav>
            </div>

            <div className="pt-6 border-t border-gray-800 space-y-3">
              <Link
                href="/submit"
                onClick={() => setIsSideNavOpen(false)}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-sm text-center flex items-center justify-center gap-2 shadow-lg"
              >
                <FiPlusCircle className="w-4 h-4" />
                <span>Submit Content</span>
              </Link>

              {user ? (
                <button
                  onClick={() => {
                    logout()
                    setIsSideNavOpen(false)
                  }}
                  className="w-full py-2.5 rounded-xl bg-gray-900 border border-gray-800 text-gray-300 hover:text-white font-medium text-xs text-center flex items-center justify-center gap-2"
                >
                  <FiLogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </button>
              ) : (
                <Link
                  href="/auth"
                  onClick={() => setIsSideNavOpen(false)}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-accent to-pink-600 text-white font-bold text-xs text-center block"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
