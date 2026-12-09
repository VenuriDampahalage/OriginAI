import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import BrandLogo from './BrandLogo'
import { NAV_LINKS } from '../../data/homeData'

export default function Navbar({ activeSection = 'Home', onSelectNav }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleAnchorClick = (label) => {
    setMobileOpen(false)
    if (onSelectNav) {
      onSelectNav(label)
    }
  }

  return (
    <header className="sticky top-4 z-40 px-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="mx-auto max-w-4xl rounded-full bg-white/95 backdrop-blur-md border border-sky-brand/20 shadow-nav px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4"
      >
        <BrandLogo />

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.label
            const baseClasses = `px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-150 ${
              isActive
                ? 'bg-sage-brand/40 text-ink-primary font-semibold'
                : 'text-ink-secondary hover:text-ink-primary hover:bg-frost-white'
            }`

            return (
              <li key={item.label}>
                {item.type === 'route' ? (
                  <Link
                    to={item.href}
                    onClick={() => handleAnchorClick(item.label)}
                    className={baseClasses}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    onClick={() => handleAnchorClick(item.label)}
                    className={baseClasses}
                  >
                    {item.label}
                  </a>
                )}
              </li>
            )
          })}
        </ul>

        {/* Sign In + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <Link
            to="/login"
            className="hidden sm:inline-flex items-center justify-center rounded-full border-[1.5px] border-ink-primary/65 bg-white px-5 py-1.5 text-sm font-semibold text-ink-primary transition-all duration-150 hover:border-sky-brand-dark hover:bg-sky-brand-tint hover:text-sky-brand-dark"
          >
            Sign in
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center rounded-full p-2 text-ink-primary hover:bg-sage-brand/25 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="md:hidden mx-auto max-w-4xl mt-2 rounded-3xl bg-white/95 backdrop-blur-md border border-sky-brand/20 shadow-nav p-4">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.label
              const classes = `block px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-sage-brand/40 text-ink-primary font-semibold'
                  : 'text-ink-secondary hover:bg-frost-white hover:text-ink-primary'
              }`

              return (
                <li key={item.label}>
                  {item.type === 'route' ? (
                    <Link
                      to={item.href}
                      onClick={() => handleAnchorClick(item.label)}
                      className={classes}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      onClick={() => handleAnchorClick(item.label)}
                      className={classes}
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              )
            })}
          </ul>
          <div className="mt-3 pt-3 border-t border-sky-brand/15">
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center rounded-full border-[1.5px] border-ink-primary/65 bg-white px-5 py-2 text-sm font-semibold text-ink-primary hover:border-sky-brand-dark hover:bg-sky-brand-tint"
            >
              Sign in
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
