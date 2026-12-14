import { Bookmark, FolderKanban, MessageSquare } from 'lucide-react'

export default function ActivityOverview({
  projectsCount,
  conversationsCount,
  savedCount,
}) {
  const cards = [
    {
      id: 'projects',
      label: 'Total Projects',
      value: projectsCount,
      Icon: FolderKanban,
      variant: 'sky',
    },
    {
      id: 'conversations',
      label: 'Total Conversations',
      value: conversationsCount,
      Icon: MessageSquare,
      variant: 'sage',
    },
    {
      id: 'saved',
      label: 'Saved Research Items',
      value: savedCount,
      Icon: Bookmark,
      variant: 'sky',
    },
  ]

  return (
    <section
      aria-label="Activity overview"
      className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4"
    >
      {cards.map((card) => {
        const IconComponent = card.Icon
        const isSage = card.variant === 'sage'

        return (
          <div
            key={card.id}
            className="flex items-center gap-4 rounded-2xl bg-white/95 border border-sky-brand/20 px-5 py-4 shadow-[0_4px_16px_-10px_rgba(31,52,66,0.08)]"
          >
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                isSage
                  ? 'bg-sage-brand-tint border-sage-brand/45 text-sage-brand-dark'
                  : 'bg-sky-brand-tint border-sky-brand/35 text-sky-brand-dark'
              }`}
            >
              <IconComponent className="w-5 h-5" aria-hidden="true" />
            </div>

            <div>
              <p className="text-xs font-medium text-ink-secondary">
                {card.label}
              </p>
              <p className="mt-0.5 font-display text-2xl font-extrabold text-ink-primary leading-none">
                {card.value}
              </p>
            </div>
          </div>
        )
      })}
    </section>
  )
}
