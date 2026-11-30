import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { motion, AnimatePresence } from 'framer-motion'
import { LogOut, Menu, X } from 'lucide-react'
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

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#060608] border-b border-[#22242d]'
          : 'bg-gradient-to-b from-[#060608]/95 via-[#060608]/65 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <Link href="/" aria-label="HighZone Home" className="shrink-0">
          <BrandLogo />
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const active = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3.5 py-2 text-xs font-medium uppercase tracking-[0.09em] transition-colors ${
                  active ? 'text-[#f4f2ec]' : 'text-[#989aa3] hover:text-[#f4f2ec]'
                }`}
              >
                <span className="relative z-10">{item.label}</span>
                {active && (
                  <motion.span
                    layoutId="activeNavBeam"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-x-3.5 -bottom-0.5 h-[2px] bg-[#e6323a]"
                  />
                )}
              </Link>
            )
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <Link
            href="/submit"
            className="px-4 py-2 rounded-[2px] bg-[#e6323a] text-white text-xs font-semibold uppercase tracking-[0.08em] hover:bg-[#c9232b] transition-colors"
          >
            Submit
          </Link>

          {user ? (
            <div className="flex items-center gap-2">
              <span className="px-3 py-2 bg-[#14151a] border border-[#2c2f3a] text-xs text-[#f4f2ec] font-medium">
                {user.user_metadata?.name || user.email?.split('@')[0] || 'Member'}
              </span>
              <button
                type="button"
                onClick={() => logout()}
                title="Sign out"
                aria-label="Sign out"
                className="p-2 bg-[#14151a] border border-[#2c2f3a] text-[#989aa3] hover:text-[#f4f2ec] hover:border-[#f4f2ec] transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Link
              href="/auth"
              className="px-4 py-2 rounded-[2px] bg-[#f4f2ec] text-[#060608] text-xs font-semibold uppercase tracking-[0.08em] hover:bg-white transition-colors"
            >
              Sign In
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden p-2 border border-[#2c2f3a] bg-[#14151a] text-[#f4f2ec]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-[#060608] border-b border-[#22242d]"
          >
            <div className="px-4 py-5 space-y-1">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href)
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block px-3 py-3 text-xs font-medium uppercase tracking-[0.12em] border-l-2 ${
                      active
                        ? 'border-[#e6323a] text-[#f4f2ec] bg-[#0d0e12]'
                        : 'border-transparent text-[#989aa3] hover:text-[#f4f2ec]'
                    }`}
                  >
                    {item.label}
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
