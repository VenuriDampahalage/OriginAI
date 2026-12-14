import { useState } from 'react'
import { Bookmark, BookOpen, CheckCircle2, Sparkles, Trash2 } from 'lucide-react'
import ollieWelcome from '../../assets/ollie/ollie-welcome.png'

const CATEGORY_STYLES = {
  'AI Answer': {
    pill: 'bg-sky-brand-tint border-sky-brand/40 text-sky-brand-dark',
    Icon: Sparkles,
  },
  'Key Finding': {
    pill: 'bg-sage-brand-tint border-sage-brand/55 text-ink-primary',
    Icon: CheckCircle2,
  },
  'Academic Source': {
    pill: 'bg-frost-white border-sky-brand/30 text-ink-secondary',
    Icon: BookOpen,
  },
}

export default function SavedResearchSection({
  savedItems,
  onSelectItem,
  onRemoveItem,
}) {
  const [showAll, setShowAll] = useState(false)

  const visibleItems = showAll ? savedItems : savedItems.slice(0, 3)

  return (
    <section
      id="saved-research"
      aria-labelledby="saved-research-heading"
      className="rounded-3xl bg-white/95 border border-sky-brand/20 shadow-card p-5 sm:p-6 flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-sky-brand/15">
        <div>
          <h2
            id="saved-research-heading"
            className="font-display text-lg font-extrabold text-ink-primary"
          >
            Saved Research
          </h2>
          <p className="text-xs text-ink-secondary">
            Bookmarked AI answers, key findings, and academic sources.
          </p>
        </div>

        {savedItems.length > 3 && (
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="rounded-full border border-sky-brand/25 bg-frost-white px-3 py-1 text-xs font-semibold text-sky-brand-dark hover:bg-sky-brand-tint transition-colors cursor-pointer"
          >
            {showAll ? 'Show Less' : `View All (${savedItems.length})`}
          </button>
        )}
      </div>

      {/* Empty State or List */}
      {savedItems.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center py-10 px-4 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-frost-white border border-sage-brand/45 mb-3">
            <img
              src={ollieWelcome}
              alt="Ollie"
              className="h-11 w-11 object-contain select-none"
            />
          </div>
          <h3 className="font-display text-sm font-extrabold text-ink-primary">
            No saved research yet
          </h3>
          <p className="mt-1 max-w-xs text-xs text-ink-secondary">
            Bookmark useful AI answers, verified findings, or key papers while
            working in the Research Workspace.
          </p>
        </div>
      ) : (
        <ul className="mt-3 divide-y divide-sky-brand/10">
          {visibleItems.map((item) => {
            const cat = CATEGORY_STYLES[item.category] || CATEGORY_STYLES['AI Answer']
            const CatIcon = cat.Icon

            return (
              <li key={item.id} className="py-3 first:pt-1 last:pb-1">
                <div className="flex items-start justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="flex items-start gap-3 min-w-0 flex-1 text-left group cursor-pointer"
                  >
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sage-brand-tint text-sage-brand-dark">
                      <Bookmark className="w-4 h-4" aria-hidden="true" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-ink-primary group-hover:text-sky-brand-dark transition-colors truncate">
                        {item.title}
                      </p>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-ink-muted">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-semibold ${cat.pill}`}
                        >
                          <CatIcon className="w-3 h-3" aria-hidden="true" />
                          <span>{item.category}</span>
                        </span>
                        <span>Saved {item.savedAt}</span>
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    title="Remove from saved research"
                    aria-label={`Remove ${item.title}`}
                    className="shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted hover:bg-frost-white hover:text-ink-primary transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
