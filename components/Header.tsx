import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { FiMenu, FiX, FiLogOut, FiChevronDown, FiPlus } from 'react-icons/fi'
import { useAuth } from '../contexts/AuthContext'
import BrandLogo from './ui/BrandLogo'

const NAV_ITEMS = [
  { href: '/top-movies', label: 'Top Films' },
  { href: '/underrated-movies', label: 'Hidden Gems' },
  { href: '/edits', label: 'Edits' },
  { href: '/debates', label: 'Debates' },
  { href: '/reviews', label: 'Reviews' },
  { href: '/journeys', label: 'Journeys' },
  { href: '/blog', label: 'Journal' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const { user, logout } = useAuth()
  const router = useRouter()

  const isActive = (path: string) => router.pathname === path || router.pathname.startsWith(`${path}/`)

  return (
    <header className="sticky top-0 z-40 bg-[#09090b]/95 backdrop-blur-md border-b border-[#24242b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between gap-4">
          <Link href="/" className="shrink-0" aria-label="HighZone Home">
            <BrandLogo size="md" showText={true} />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-5 text-[12px] font-medium tracking-[0.1em] uppercase transition-colors ${
                    active ? 'text-[#d4a253]' : 'text-[#a3a099] hover:text-[#f5f2eb]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#d4a253]" />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Right Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <Link
              href="/submit"
              data-testid="nav-submit"
              className="px-3.5 py-2 border border-[#d4a253]/60 text-[#d4a253] hover:bg-[#d4a253] hover:text-[#09090b] text-[11px] font-mono font-semibold uppercase tracking-[0.12em] transition-colors inline-flex items-center gap-1.5"
            >
              <FiPlus className="w-3.5 h-3.5" />
              <span>Submit</span>
            </Link>

            {user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((v) => !v)}
                  className="inline-flex items-center gap-2 px-3 py-2 border border-[#24242b] hover:border-[#363640] bg-[#111114] text-xs text-[#f5f2eb]"
                >
                  <span className="w-5 h-5 bg-[#d4a253]/20 text-[#d4a253] font-mono font-bold text-[11px] flex items-center justify-center">
                    {user.email?.[0]?.toUpperCase() || 'U'}
                  </span>
                  <span className="max-w-[96px] truncate">{user.email?.split('@')[0]}</span>
                  <FiChevronDown className="w-3.5 h-3.5 text-[#a3a099]" />
                </button>
                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-[#111114] border border-[#24242b] shadow-2xl py-1.5 z-50">
                    <div className="px-3.5 py-2 border-b border-[#24242b]">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-[#6e6b65]">Account</p>
                      <p className="text-xs font-medium text-[#f5f2eb] truncate">{user.email}</p>
                    </div>
                    <Link
                      href="/admin"
                      onClick={() => setUserMenuOpen(false)}
                      className="block px-3.5 py-2 text-xs text-[#a3a099] hover:text-[#f5f2eb] hover:bg-[#17171c]"
                    >
                      Admin Portal
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        logout()
                        setUserMenuOpen(false)
                      }}
                      className="w-full text-left px-3.5 py-2 text-xs text-[#c43a47] hover:bg-[#17171c] inline-flex items-center gap-2"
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
                data-testid="nav-signin"
                className="px-3.5 py-2 border border-[#24242b] hover:border-[#f5f2eb] text-[#f5f2eb] text-[11px] font-mono font-medium uppercase tracking-[0.12em] transition-colors"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 border border-[#24242b] text-[#f5f2eb] hover:border-[#d4a253]"
          >
            {mobileOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#24242b] bg-[#111114] px-4 py-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2.5 text-xs font-mono uppercase tracking-[0.12em] ${
                isActive(item.href)
                  ? 'text-[#d4a253] bg-[#17171c]'
                  : 'text-[#a3a099] hover:text-[#f5f2eb]'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-3 mt-2 border-t border-[#24242b] flex items-center gap-2">
            <Link
              href="/submit"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-2.5 bg-[#d4a253] text-[#09090b] text-xs font-mono font-semibold uppercase tracking-wider"
            >
              Submit Film
            </Link>
            <Link
              href="/auth"
              onClick={() => setMobileOpen(false)}
              className="flex-1 text-center py-2.5 border border-[#24242b] text-[#f5f2eb] text-xs font-mono uppercase tracking-wider"
            >
              {user ? 'Account' : 'Sign In'}
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
