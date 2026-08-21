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
import BrandLogo from './ui/BrandLogo'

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
            
            {/* Logo Icon Only (Space-optimized for clean navbar) */}
            <Link href="/" className="group flex items-center p-1 rounded-2xl hover:bg-white/5 transition-colors" title="Cinephile Home">
              <BrandLogo size="md" showText={false} />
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
                    <item.icon className={`w-3.5 h-3.5 ${active ? 'text-cyan-400' : 'text-gray-400'}`} />
                    <span>{item.label}</span>
                    {active && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-cyan-400 rounded-full shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
                    )}
                  </Link>
                )
              })}
            </nav>

            {/* Right Action Cluster */}
            <div className="hidden sm:flex items-center gap-3">
              {/* Submit CTA */}
              <Link
                href="/submit"
                className="px-4 py-2 rounded-full bg-gradient-to-r from-accent to-pink-600 hover:from-accent-hover text-white text-xs font-bold tracking-wider flex items-center gap-1.5 shadow-[0_0_20px_rgba(233,69,96,0.4)] hover:shadow-[0_0_25px_rgba(233,69,96,0.6)] transition-all transform hover:scale-105 active:scale-95"
              >
                <FiPlusCircle className="w-3.5 h-3.5" />
                <span>SUBMIT FILM</span>
              </Link>

              {/* User Dropdown / Auth */}
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-medium transition-all"
                  >
                    <div className="w-6 h-6 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold text-xs">
                      {user.email?.[0].toUpperCase()}
                    </div>
                    <span className="max-w-[100px] truncate">{user.email?.split('@')[0]}</span>
                    <FiChevronDown className="w-3.5 h-3.5 text-gray-400" />
                  </button>

                  {isDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-gray-900 border border-white/10 rounded-2xl shadow-2xl py-2 z-50 animate-fade">
                      <div className="px-4 py-2 border-b border-white/5">
                        <p className="text-[10px] uppercase tracking-wider text-gray-400">Signed in as</p>
                        <p className="text-xs font-bold text-white truncate">{user.email}</p>
                      </div>
                      <Link
                        href="/admin"
                        onClick={() => setIsDropdownOpen(false)}
                        className="block px-4 py-2 text-xs text-gray-300 hover:text-white hover:bg-white/5"
                      >
                        Admin Portal
                      </Link>
                      <button
                        onClick={() => {
                          logout()
                          setIsDropdownOpen(false)
                        }}
                        className="w-full text-left px-4 py-2 text-xs text-accent hover:bg-white/5 flex items-center gap-2"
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
                  className="px-4 py-2 rounded-full border border-white/20 hover:border-cyan-400/50 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold tracking-wider transition-all"
                >
                  SIGN IN
                </Link>
              )}
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex items-center gap-2 sm:hidden">
              <Link
                href="/submit"
                className="p-2 rounded-full bg-accent text-white shadow-[0_0_15px_rgba(233,69,96,0.5)]"
                title="Submit Film"
              >
                <FiPlusCircle className="w-4 h-4" />
              </Link>
              <button
                onClick={() => setIsSideNavOpen(true)}
                className="p-2 rounded-xl text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                aria-label="Open Menu"
              >
                <FiMenu className="w-6 h-6" />
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {isSideNavOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
            onClick={() => setIsSideNavOpen(false)}
          />

          <div className="relative ml-auto w-4/5 max-w-sm bg-gray-950 h-full border-l border-white/10 p-6 flex flex-col justify-between shadow-2xl z-10">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <BrandLogo size="sm" />
                <button
                  onClick={() => setIsSideNavOpen(false)}
                  className="p-2 rounded-xl text-gray-400 hover:text-white bg-white/5"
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
                      className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                        active
                          ? 'bg-gradient-to-r from-accent/20 to-cyan-500/20 text-white border border-cyan-500/30'
                          : 'text-gray-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <item.icon className={`w-5 h-5 ${active ? 'text-cyan-400' : 'text-gray-400'}`} />
                      <span>{item.label}</span>
                    </Link>
                  )
                })}
              </nav>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-3">
              <Link
                href="/submit"
                onClick={() => setIsSideNavOpen(false)}
                className="w-full py-3 rounded-2xl bg-accent text-white font-bold text-center block shadow-[0_0_20px_rgba(233,69,96,0.5)]"
              >
                Submit Content
              </Link>
              {user ? (
                <button
                  onClick={() => {
                    logout()
                    setIsSideNavOpen(false)
                  }}
                  className="w-full py-2.5 rounded-2xl border border-white/10 text-gray-400 hover:text-white text-xs font-semibold text-center block"
                >
                  Sign Out
                </button>
              ) : (
                <Link
                  href="/auth"
                  onClick={() => setIsSideNavOpen(false)}
                  className="w-full py-2.5 rounded-2xl border border-white/10 text-gray-300 hover:text-white text-xs font-semibold text-center block"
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
