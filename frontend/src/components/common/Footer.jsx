import { Link } from 'react-router-dom'
import { SproutMark } from './BrandLogo'
import { FOOTER_LEGAL_LINKS, FOOTER_PAGE_LINKS } from '../../data/homeData'

export default function Footer() {
  return (
    <footer className="relative z-10 mt-14 sm:mt-16 bg-[#152936] text-frost-white">
      {/* Top 3-column navigation & brand area */}
      <div className="mx-auto max-w-5xl px-6 sm:px-8 pt-12 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Brand & description */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="inline-flex items-center gap-2 group focus:outline-none"
              aria-label="OriginAI Home"
            >
              <SproutMark className="w-6 h-6 transition-transform duration-200 group-hover:scale-105" />
              <span className="font-display text-xl font-extrabold tracking-tight text-frost-white">
                Origin<span className="text-sky-brand">AI</span>
              </span>
            </Link>

            <p className="mt-3.5 max-w-xs text-sm leading-relaxed text-frost-white/75">
              Your multi-agent academic research assistant for exploring,
              verifying, and tracing claims back to trusted sources.
            </p>
          </div>

          {/* Pages column */}
          <div className="md:col-span-3 md:col-start-7">
            <h3 className="font-display text-sm font-bold tracking-wide text-frost-white">
              Pages
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_PAGE_LINKS.map((item) => (
                <li key={item.label}>
                  {item.type === 'route' ? (
                    <Link
                      to={item.href}
                      className="text-sm text-frost-white/75 transition-colors hover:text-sky-brand"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      className="text-sm text-frost-white/75 transition-colors hover:text-sky-brand"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Legal column */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-wide text-frost-white">
              Legal
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LEGAL_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-frost-white/75 transition-colors hover:text-sage-brand"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Subtle horizontal divider */}
      <div className="border-t border-frost-white/10">
        <div className="mx-auto max-w-5xl px-6 sm:px-8 py-6">
          <p className="text-xs leading-relaxed text-frost-white/60">
            OriginAI provides AI-assisted academic research insights and
            claim-level citation verification, not a substitute for independent
            scholarly review.
          </p>

          <div className="mt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-frost-white/60">
            <span>© 2026 OriginAI</span>
            <span>Designed &amp; Developed by Kumuditha Venuri Dampahalage</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
