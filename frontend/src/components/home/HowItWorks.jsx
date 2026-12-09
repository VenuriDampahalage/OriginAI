import { ArrowRight, FileCheck2, Layers, Search } from 'lucide-react'
import { WORKFLOW_STEPS } from '../../data/homeData'

const STEP_ICONS = {
  search: Search,
  layers: Layers,
  fileCheck: FileCheck2,
}

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="mx-auto max-w-4xl px-4 sm:px-6 mt-10 sm:mt-12"
    >
      {/* Centered heading with delicate side hairlines & gold spark ticks */}
      <div className="flex items-center justify-center gap-4">
        <span className="hidden sm:block h-px w-24 bg-gradient-to-r from-transparent to-sky-brand/35" />
        <div className="relative inline-flex items-center">
          <h2
            id="how-it-works-heading"
            className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-ink-primary"
          >
            How OriginAI Works
          </h2>
          {/* Small warm gold spark accents matching reference */}
          <svg
            viewBox="0 0 24 22"
            fill="none"
            className="w-5 h-5 -mt-4 ml-1 text-spark-gold"
            aria-hidden="true"
          >
            <path
              d="M5 12L9 4M11 15L19 10M12 19L20 18"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <span className="hidden sm:block h-px w-24 bg-gradient-to-l from-transparent to-sky-brand/35" />
      </div>

      {/* 3-step horizontal workflow */}
      <div className="mt-6 flex flex-col md:flex-row items-center justify-center gap-5 md:gap-4 lg:gap-7">
        {WORKFLOW_STEPS.map((step, index) => {
          const IconComponent = STEP_ICONS[step.icon]
          const isSage = step.variant === 'sage'

          return (
            <div key={step.id} className="flex flex-col md:flex-row items-center gap-4 lg:gap-6">
              <div className="flex items-center gap-3.5 max-w-[230px]">
                <div
                  className={`shrink-0 flex h-14 w-14 items-center justify-center rounded-full border ${
                    isSage
                      ? 'bg-sage-brand-soft border-sage-brand/45 text-sage-brand-dark'
                      : 'bg-sky-brand-soft border-sky-brand/35 text-sky-brand-dark'
                  }`}
                >
                  <IconComponent className="w-6 h-6" strokeWidth={2} aria-hidden="true" />
                </div>

                <div>
                  <h3 className="font-display text-base font-extrabold text-ink-primary leading-tight">
                    {step.title}
                  </h3>
                  <p className="mt-0.5 text-xs sm:text-[13px] leading-snug text-ink-secondary">
                    {step.description}
                  </p>
                </div>
              </div>

              {index < WORKFLOW_STEPS.length - 1 && (
                <ArrowRight
                  className="w-5 h-5 text-sky-brand/75 shrink-0 rotate-90 md:rotate-0"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
