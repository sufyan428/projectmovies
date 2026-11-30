import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { motion, AnimatePresence } from 'framer-motion'
import { Film, LogOut, Menu, Plus, User, X } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import BrandLogo from './ui/BrandLogo'

const NAV_LINKS = [
  { href: '/top-movies', label: 'Top Films' },
  { href: '/underrated-movies', label: 'Hidden Gems' },
  { href: '/edits', label: 'Edits' },
  { href: '/debates', label: 'Debates' },
  { href: '/reviews', label: 'Reviews' },
  { href: '/journeys', label: 'Journeys' },
  { href: '/blog', label: 'Journal' },
]

export default function Header() {
  const router = useRouter()
  const { user, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [router.asPath])

  const isActive = (href: string) =>
    router.pathname === href || router.pathname.startsWith(`${href}/`)

  const replayIntro = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('highzone:replay-intro'))
    }
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#060608]/88 backdrop-blur-xl border-b border-[#22242d]'
          : 'bg-gradient-to-b from-[#060608]/92 via-[#060608]/55 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-[74px] flex items-center justify-between gap-4">
        <div className="flex items-center gap-5 shrink-0">
          <Link href="/" aria-label="HighZone Home">
            <BrandLogo />
          </Link>
          <span className="hidden 2xl:inline-flex items-center gap-1.5 px-2 py-0.5 border border-[#22242d] bg-[#0d0e12]/80 font-mono text-[9px] uppercase tracking-[0.2em] text-[#989aa3]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#e6323a] animate-pulse" />
            24 FPS
          </span>
        </div>

        {/* Desktop Projection HUD Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  active ? 'text-[#f4f2ec]' : 'text-[#989aa3] hover:text-[#f4f2ec]'
                }`}
              >
                <span className="relative z-10">{item.label}</span>
                {active && (
                  <motion.span
                    layoutId="activeNavBeam"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-x-3 -bottom-0.5 h-[2px] bg-[#e6323a]"
                  />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Right Utility Controls */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={replayIntro}
            title="Replay 35mm Projector Intro"
            aria-label="Replay 35mm Projector Intro"
            className="w-9 h-9 flex items-center justify-center border border-[#22242d] text-[#989aa3] hover:text-[#f4f2ec] hover:border-[#f4f2ec]/40 transition-colors"
          >
            <Film className="w-3.5 h-3.5" />
          </button>

          <Link
            href="/submit"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[2px] border border-[#e6323a]/60 bg-[#e6323a]/10 text-[#f4f2ec] font-mono text-[11px] uppercase tracking-[0.14em] hover:bg-[#e6323a] transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Submit</span>
          </Link>

          {user ? (
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#0d0e12] border border-[#22242d] text-xs text-[#f4f2ec] font-mono">
                <User className="w-3.5 h-3.5 text-[#e6323a]" />
                {user.user_metadata?.name || user.email?.split('@')[0] || 'Member'}
              </span>
              <button
                type="button"
                onClick={() => logout()}
                title="Sign out"
                aria-label="Sign out"
                className="p-2 border border-[#22242d] text-[#989aa3] hover:text-[#f4f2ec] hover:border-[#343746] transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Link
              href="/auth"
              className="px-4 py-2 rounded-[2px] bg-[#f4f2ec] text-[#060608] font-mono text-[11px] font-semibold uppercase tracking-[0.14em] hover:bg-white transition-colors"
            >
              Sign In
            </Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden p-2 border border-[#22242d] bg-[#0d0e12]/80 text-[#f4f2ec]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-[#060608]/98 backdrop-blur-xl border-b border-[#22242d]"
          >
            <div className="px-4 py-5 space-y-1">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between px-3 py-3 font-mono text-xs uppercase tracking-[0.16em] border-l-2 ${
                      active
                        ? 'border-[#e6323a] text-[#f4f2ec] bg-[#0d0e12]'
                        : 'border-transparent text-[#989aa3] hover:text-[#f4f2ec]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] text-[#616470]">35MM</span>
                  </Link>
                )
              })}
              <div className="pt-4 mt-4 border-t border-[#22242d] grid grid-cols-2 gap-2.5">
                <Link href="/submit" className="hz-btn-scarlet text-center">
                  Submit
                </Link>
                {user ? (
                  <button type="button" onClick={() => logout()} className="hz-btn-ghost">
                    Sign Out
                  </button>
                ) : (
                  <Link href="/auth" className="hz-btn-silver text-center">
                    Sign In
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
