import { BookOpen, MessagesSquare, Share2, ShieldCheck } from 'lucide-react'
import { FEATURE_CARDS } from '../../data/homeData'

const FEATURE_ICONS = {
  messages: MessagesSquare,
  shield: ShieldCheck,
  book: BookOpen,
  provenance: Share2,
}

export default function FeaturesGrid() {
  return (
    <section
      id="features"
      aria-label="Core capabilities"
      className="mx-auto max-w-5xl px-4 sm:px-6 mt-9 sm:mt-11"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
        {FEATURE_CARDS.map((card) => {
          const IconComponent = FEATURE_ICONS[card.icon]
          const isSage = card.variant === 'sage'

          return (
            <article
              key={card.id}
              className={`flex items-start gap-3.5 rounded-2xl p-4 sm:p-[18px] border transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card ${
                isSage
                  ? 'bg-sage-brand-tint/90 border-sage-brand/35'
                  : 'bg-sky-brand-tint/90 border-sky-brand/25'
              }`}
            >
              <div
                className={`mt-0.5 shrink-0 flex h-9 w-9 items-center justify-center rounded-xl ${
                  isSage
                    ? 'bg-sage-brand/30 text-sage-brand-dark'
                    : 'bg-sky-brand/20 text-sky-brand-dark'
                }`}
              >
                <IconComponent className="w-5 h-5" strokeWidth={2} aria-hidden="true" />
              </div>

              <div className="min-w-0">
                <h3 className="font-display text-[15px] font-extrabold leading-snug text-ink-primary">
                  {card.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                  {card.description}
                </p>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
