import { Sparkles } from 'lucide-react'
import ollieHeroDesk from '../../assets/ollie/ollie-hero-desk.png'

export default function HeroSection() {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-4xl px-4 sm:px-6 pt-7 sm:pt-9 text-center"
    >
      {/* Top pill badge */}
      <div className="inline-flex items-center gap-1.5 rounded-full bg-white/95 border border-sky-brand/25 px-3.5 py-1 text-xs sm:text-[13px] font-medium text-ink-primary shadow-[0_2px_10px_rgba(31,52,66,0.05)]">
        <Sparkles className="w-3.5 h-3.5 text-sky-brand-dark" aria-hidden="true" />
        <span>AI-powered research assistant</span>
      </div>

      {/* Main Headline */}
      <h1 className="mt-4 font-display text-4xl sm:text-5xl md:text-[56px] font-black tracking-tight leading-[1.08] text-ink-primary">
        <span className="relative inline-block">
          Research Smarter
          {/* Warm gold spark lines matching reference */}
          <svg
            viewBox="0 0 32 30"
            fill="none"
            className="hidden sm:block absolute -right-8 -top-2 w-7 h-7 text-spark-gold"
            aria-hidden="true"
          >
            <path
              d="M7 13L11 3M13 17L24 10M15 23L26 22"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </span>

        <span className="block mt-0.5">
          with{' '}
          <span className="relative inline-block text-sky-brand-dark">
            OriginAI
            {/* Hand-drawn gentle curved underline */}
            <svg
              viewBox="0 0 210 14"
              fill="none"
              preserveAspectRatio="none"
              className="absolute -bottom-1.5 left-0 w-full h-3"
              aria-hidden="true"
            >
              <path
                d="M4 9.5C56 3.5 148 2.5 206 8.5"
                stroke="#80B7C9"
                strokeWidth="4.5"
                strokeLinecap="round"
                opacity="0.7"
              />
              <path
                d="M12 11.5C70 6.5 144 6 198 10.5"
                stroke="#B8D2B9"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </span>
      </h1>

      {/* Subtitle */}
      <p className="mt-4 mx-auto max-w-lg text-sm sm:text-[16px] leading-relaxed text-ink-secondary">
        Your multi-agent academic research companion to explore, verify and build
        knowledge from trusted sources.
      </p>

      {/* Ollie Study Desk Illustration resting flush onto the search bar */}
      <div className="relative z-10 mx-auto mt-3 sm:mt-4 max-w-[540px] -mb-2.5 sm:-mb-3.5 select-none pointer-events-none">
        <img
          src={ollieHeroDesk}
          alt="Ollie the OriginAI study owl researching on a laptop surrounded by books, a coffee mug, and a desk lamp"
          className="mx-auto w-full max-w-[500px] h-auto object-contain"
        />
      </div>
    </section>
  )
}
