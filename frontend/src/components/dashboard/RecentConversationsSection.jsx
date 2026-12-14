import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock, FolderKanban, MessageSquare, Plus } from 'lucide-react'
import ollieWelcome from '../../assets/ollie/ollie-welcome.png'

export default function RecentConversationsSection({ conversations }) {
  const [showAll, setShowAll] = useState(false)

  const visibleConversations = showAll ? conversations : conversations.slice(0, 3)

  return (
    <section
      id="recent-conversations"
      aria-labelledby="recent-conversations-heading"
      className="rounded-3xl bg-white/95 border border-sky-brand/20 shadow-card p-5 sm:p-6 flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-sky-brand/15">
        <div>
          <h2
            id="recent-conversations-heading"
            className="font-display text-lg font-extrabold text-ink-primary"
          >
            Recent Conversations
          </h2>
          <p className="text-xs text-ink-secondary">
            Pick up your latest verified research threads.
          </p>
        </div>

        {conversations.length > 3 && (
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="rounded-full border border-sky-brand/25 bg-frost-white px-3 py-1 text-xs font-semibold text-sky-brand-dark hover:bg-sky-brand-tint transition-colors cursor-pointer"
          >
            {showAll ? 'Show Less' : `View All (${conversations.length})`}
          </button>
        )}
      </div>

      {/* Empty State or List */}
      {conversations.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center py-10 px-4 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-frost-white border border-sage-brand/45 mb-3">
            <img
              src={ollieWelcome}
              alt="Ollie"
              className="h-11 w-11 object-contain select-none"
            />
          </div>
          <h3 className="font-display text-sm font-extrabold text-ink-primary">
            No conversations started yet
          </h3>
          <p className="mt-1 max-w-xs text-xs text-ink-secondary">
            Ask your first research question in the Workspace to explore claims
            and citations.
          </p>
          <Link
            to="/workspace"
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-sky-brand-dark px-4 py-2 text-xs font-semibold text-white hover:bg-sky-brand transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Research Chat</span>
          </Link>
        </div>
      ) : (
        <ul className="mt-3 divide-y divide-sky-brand/10">
          {visibleConversations.map((conv) => (
            <li key={conv.id} className="py-3 first:pt-1 last:pb-1">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-brand-tint text-sky-brand-dark">
                    <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink-primary truncate">
                      {conv.title}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-ink-muted">
                      {conv.projectName && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-sage-brand-tint border border-sage-brand/45 px-2 py-0.5 font-medium text-ink-primary">
                          <FolderKanban className="w-3 h-3 text-sage-brand-dark" aria-hidden="true" />
                          <span className="truncate max-w-[160px]">{conv.projectName}</span>
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" aria-hidden="true" />
                        <span>{conv.lastAccessed}</span>
                      </span>
                    </div>
                  </div>
                </div>

                <Link
                  to="/workspace"
                  className="shrink-0 inline-flex items-center gap-1 rounded-full border border-sky-brand/30 bg-white px-3 py-1.5 text-xs font-semibold text-ink-primary hover:bg-sky-brand-tint hover:text-sky-brand-dark hover:border-sky-brand/50 transition-colors"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
