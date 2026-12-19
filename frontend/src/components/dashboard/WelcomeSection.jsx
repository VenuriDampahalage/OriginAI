import { Link } from 'react-router-dom'
import {
  ArrowRight,
  FileText,
  Layers,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import ollieWelcome from '../../assets/ollie/ollie-welcome.png'
import { QUICK_RESEARCH_ACTIONS } from '../../data/dashboardData'

const ACTION_ICONS = {
  search: Search,
  fileText: FileText,
  layers: Layers,
  shieldCheck: ShieldCheck,
}

export default function WelcomeSection({ profile }) {
  const firstName = profile?.name?.trim().split(/\s+/)[0] || null

  return (
    <section id="dashboard-top" className="space-y-4">
      {/* Welcome Card */}
      <div className="rounded-3xl bg-white/95 border border-sky-brand/20 shadow-nav px-6 sm:px-8 py-6 sm:py-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-4 sm:gap-5">
          {/* Small Ollie Mascot */}
          <div className="shrink-0 flex h-16 w-16 sm:h-[72px] sm:w-[72px] items-center justify-center rounded-2xl bg-frost-white border border-sage-brand/45 shadow-xs">
            <img
              src={ollieWelcome}
              alt="Ollie the OriginAI study owl"
              className="h-13 w-13 sm:h-14 sm:w-14 object-contain select-none"
            />
          </div>

          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-brand-tint border border-sage-brand/45 px-2.5 py-0.5 text-[11px] font-semibold text-ink-primary">
              <Sparkles className="w-3 h-3 text-sage-brand-dark" aria-hidden="true" />
              <span>{profile?.department || profile?.role || 'Personal Research Overview'}</span>
            </span>

            <h1 className="mt-2 font-display text-2xl sm:text-3xl font-black tracking-tight text-ink-primary">
              {firstName ? (
                <>
                  Welcome back, <span className="text-sky-brand-dark">{firstName}</span>
                </>
              ) : (
                <>
                  Welcome to <span className="text-sky-brand-dark">OriginAI</span>
                </>
              )}
            </h1>

            <p className="mt-1 max-w-xl text-sm text-ink-secondary leading-relaxed">
              Continue exploring verified academic sources, manage your research
              projects, or start a new multi-agent investigation.
            </p>
          </div>
        </div>

        {/* Prominent New Research Chat CTA */}
        <div className="shrink-0">
          <Link
            to="/workspace"
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-sky-brand-dark px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-sky-brand hover:-translate-y-0.5 active:scale-[0.99]"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>New Research Chat</span>
          </Link>
        </div>
      </div>

      {/* Quick Research Actions */}
      <div
        aria-label="Quick research actions"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
      >
        {QUICK_RESEARCH_ACTIONS.map((action) => {
          const IconComponent = ACTION_ICONS[action.icon]
          const isSage = action.variant === 'sage'

          return (
            <Link
              key={action.id}
              to="/workspace"
              className={`group flex items-start gap-3 rounded-2xl border p-4 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-card ${
                isSage
                  ? 'bg-sage-brand-tint/90 border-sage-brand/40 hover:border-sage-brand-dark/50'
                  : 'bg-sky-brand-tint/90 border-sky-brand/30 hover:border-sky-brand-dark/50'
              }`}
            >
              <div
                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                  isSage
                    ? 'bg-sage-brand/35 text-sage-brand-dark'
                    : 'bg-sky-brand/25 text-sky-brand-dark'
                }`}
              >
                <IconComponent className="w-4 h-4" aria-hidden="true" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <p className="font-display text-[13px] font-extrabold text-ink-primary leading-snug">
                    {action.label}
                  </p>
                  <ArrowRight className="w-3.5 h-3.5 text-ink-muted opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0 shrink-0" />
                </div>
                <p className="mt-0.5 text-xs text-ink-secondary leading-snug">
                  {action.description}
                </p>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
