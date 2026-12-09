import { BookOpen, Heart, Users, Zap } from 'lucide-react'
import { PLATFORM_STATS } from '../../data/homeData'
import booksStack from '../../assets/ollie/books-stack.png'
import ollieSleepy from '../../assets/ollie/ollie-sleepy.png'
import { SmallLeafCluster } from './BackgroundDecor'

const STAT_ICONS = {
  book: BookOpen,
  users: Users,
  zap: Zap,
  heart: Heart,
}

export default function BottomStatsBanner() {
  return (
    <footer className="relative mt-10 sm:mt-12 pt-10 pb-8 overflow-hidden">
      {/* Layered soft Frost White / Soft Sage / Fresh Sky Blue waves */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 top-0 -z-10"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 220"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          {/* Back wave — Soft Sage whisper */}
          <path
            d="M0 78C190 22 390 128 650 76C910 24 1180 112 1440 58V220H0V78Z"
            fill="#B8D2B9"
            fillOpacity="0.22"
          />
          {/* Mid wave — Fresh Sky Blue soft wash */}
          <path
            d="M0 118C260 66 520 156 840 108C1080 72 1280 122 1440 94V220H0V118Z"
            fill="#80B7C9"
            fillOpacity="0.22"
          />
          {/* Foreground wave — richer Fresh Sky Blue base */}
          <path
            d="M0 162C320 124 620 194 980 154C1180 132 1330 148 1440 136V220H0V162Z"
            fill="#80B7C9"
            fillOpacity="0.32"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 flex items-end justify-center gap-4 lg:gap-6">
        {/* Bottom-left books + leaves */}
        <div className="hidden lg:flex items-end relative shrink-0 w-36 xl:w-44 -mb-1 select-none pointer-events-none">
          <SmallLeafCluster className="w-16 -mr-6 mb-2 opacity-90" />
          <img
            src={booksStack}
            alt=""
            aria-hidden="true"
            className="w-28 xl:w-32 h-auto object-contain relative z-10"
          />
        </div>

        {/* Centered 4-metric stats strip */}
        <div className="w-full max-w-3xl rounded-3xl bg-white/82 backdrop-blur-md border border-white/90 shadow-card px-4 sm:px-6 py-4 sm:py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 md:gap-y-0 md:divide-x divide-sky-brand/20">
            {PLATFORM_STATS.map((stat) => {
              const IconComponent = STAT_ICONS[stat.icon]
              return (
                <div
                  key={stat.id}
                  className="flex flex-col items-center text-center px-3"
                >
                  <IconComponent
                    className="w-5 h-5 text-sky-brand-dark mb-1.5"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                  <span className="font-display text-sm sm:text-[15px] font-extrabold text-ink-primary leading-tight">
                    {stat.title}
                  </span>
                  <span className="mt-0.5 text-[11px] sm:text-xs text-ink-secondary leading-tight">
                    {stat.subtitle}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Bottom-right Sleepy Ollie + leaves */}
        <div className="hidden lg:flex items-end relative shrink-0 w-36 xl:w-44 -mb-1 select-none pointer-events-none">
          <img
            src={ollieSleepy}
            alt="Sleepy Ollie resting peacefully on a book"
            className="w-28 xl:w-36 h-auto object-contain relative z-10"
          />
          <SmallLeafCluster flip className="w-16 -ml-5 mb-2 opacity-90" />
        </div>
      </div>
    </footer>
  )
}
