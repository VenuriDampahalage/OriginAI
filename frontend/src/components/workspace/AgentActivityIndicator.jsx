import { CheckCircle2, Loader2 } from 'lucide-react'
import ollieWelcome from '../../assets/ollie/ollie-welcome.png'

const AGENT_STAGES = [
  {
    key: 'researching',
    label: 'Researching',
    detail: 'Research & Retrieval Agent extracting relevant passages...',
  },
  {
    key: 'verifying',
    label: 'Verifying',
    detail: 'Verification & Analysis Agent checking claim support...',
  },
  {
    key: 'synthesizing',
    label: 'Synthesizing',
    detail: 'Provenance & Synthesis Agent building citation graph...',
  },
]

export default function AgentActivityIndicator({ activeStageIndex = 0 }) {
  return (
    <div className="flex items-start gap-3">
      <div className="hidden sm:flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white border border-sage-brand/45 shadow-xs mt-0.5">
        <img
          src={ollieWelcome}
          alt="Ollie"
          className="h-6 w-6 object-contain select-none"
        />
      </div>

      <div className="flex-1 rounded-2xl bg-white/95 border border-sky-brand/25 px-4 py-3.5 shadow-xs space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-display text-xs font-extrabold text-ink-primary">
            Multi-Agent Pipeline Active
          </span>
          <span className="rounded-full bg-sky-brand-tint px-2.5 py-0.5 text-[11px] font-semibold text-sky-brand-dark">
            {AGENT_STAGES[activeStageIndex]?.label || 'Processing'}
          </span>
        </div>

        <div className="space-y-1.5">
          {AGENT_STAGES.map((stage, idx) => {
            const isDone = idx < activeStageIndex
            const isCurrent = idx === activeStageIndex

            return (
              <div
                key={stage.key}
                className={`flex items-center gap-2.5 text-xs transition-opacity ${
                  idx > activeStageIndex ? 'opacity-45' : 'opacity-100'
                }`}
              >
                {isDone ? (
                  <CheckCircle2
                    className="w-4 h-4 text-sage-brand-dark shrink-0"
                    aria-hidden="true"
                  />
                ) : isCurrent ? (
                  <Loader2
                    className="w-4 h-4 text-sky-brand-dark animate-spin shrink-0"
                    aria-hidden="true"
                  />
                ) : (
                  <span className="h-4 w-4 rounded-full border border-sky-brand/30 shrink-0" />
                )}

                <span
                  className={
                    isCurrent
                      ? 'font-semibold text-ink-primary'
                      : 'text-ink-secondary'
                  }
                >
                  {stage.detail}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
