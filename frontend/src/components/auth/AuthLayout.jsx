import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import BrandLogo from '../common/BrandLogo'
import { SmallLeafCluster } from '../home/BackgroundDecor'
import ollieWelcome from '../../assets/ollie/ollie-welcome.png'

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="relative min-h-screen flex flex-col bg-frost-white text-ink-primary overflow-hidden">
      {/* Subtle minimal organic backdrop matching Homepage palette */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden -z-10"
        aria-hidden="true"
      >
        <div className="absolute -left-28 top-12 h-80 w-80 rounded-[52%_48%_58%_42%/46%_54%_46%_54%] bg-sky-brand/14 blur-md" />
        <div className="absolute -right-28 bottom-10 h-96 w-96 rounded-[56%_44%_46%_54%/50%_58%_42%_50%] bg-sage-brand/18 blur-md" />
        <SmallLeafCluster className="hidden md:block absolute left-6 bottom-8 w-20 opacity-65" />
        <SmallLeafCluster
          flip
          className="hidden md:block absolute right-6 top-20 w-20 opacity-65"
        />
      </div>

      {/* Minimal top header */}
      <header className="w-full px-5 sm:px-8 pt-6 pb-2">
        <div className="mx-auto max-w-5xl flex items-center justify-between">
          <BrandLogo />

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium text-ink-secondary transition-colors hover:bg-white/80 hover:text-ink-primary"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      {/* Centered auth card */}
      <main className="flex-1 flex items-center justify-center px-4 py-8 sm:py-10">
        <div className="w-full max-w-[420px]">
          <div className="rounded-3xl bg-white/95 backdrop-blur-md border border-sky-brand/20 shadow-nav px-6 sm:px-8 py-8">
            {/* Subtle Ollie emblem + heading */}
            <div className="text-center">
              <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-frost-white border border-sage-brand/40 shadow-[0_4px_14px_-6px_rgba(31,52,66,0.12)]">
                <img
                  src={ollieWelcome}
                  alt="Ollie the OriginAI study owl"
                  className="h-13 w-13 object-contain select-none"
                />
              </div>

              <h1 className="font-display text-2xl sm:text-[26px] font-extrabold tracking-tight text-ink-primary">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-1.5 text-sm text-ink-secondary">{subtitle}</p>
              )}
            </div>

            <div className="mt-6">{children}</div>

            {footer && (
              <div className="mt-6 pt-5 border-t border-sky-brand/15 text-center text-sm text-ink-secondary">
                {footer}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
