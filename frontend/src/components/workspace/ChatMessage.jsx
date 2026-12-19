import { useState } from 'react'
import {
  AlertCircle,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  HelpCircle,
  Info,
  Network,
} from 'lucide-react'
import ollieWelcome from '../../assets/ollie/ollie-welcome.png'

const VERDICT_STYLES = {
  supported: {
    label: 'Supported',
    pill: 'bg-sage-brand/35 text-ink-primary border-sage-brand/70',
    iconColor: 'text-sage-brand-dark',
    Icon: CheckCircle2,
  },
  contradicted: {
    label: 'Contradicted',
    pill: 'bg-ollie-cream text-ollie-outline border-ollie-outline/30',
    iconColor: 'text-ollie-outline',
    Icon: AlertCircle,
  },
  insufficient: {
    label: 'Insufficient Evidence',
    pill: 'bg-frost-white text-ink-secondary border-sky-brand/45',
    iconColor: 'text-sky-brand-dark',
    Icon: HelpCircle,
  },
}

export default function ChatMessage({
  message,
  isGraphActive,
  isSaved,
  onInspectProvenance,
  onSelectCitationNode,
  onToggleSaveAnswer,
}) {
  const [traceExpanded, setTraceExpanded] = useState(false)
  const [copied, setCopied] = useState(false)

  if (message.role === 'user') {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] sm:max-w-[75%] rounded-2xl rounded-tr-sm bg-sky-brand/22 border border-sky-brand/35 px-4 py-3 text-sm leading-relaxed text-ink-primary">
          <p>{message.content}</p>
        </div>
      </div>
    )
  }

  const handleCopy = async () => {
    const bodyText =
      message.paragraphs?.map((p) => p.text).join('\n\n') || message.content || ''
    try {
      await navigator.clipboard?.writeText(bodyText)
    } catch {
      // Clipboard API may be restricted in non-HTTPS contexts; still show feedback
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="flex items-start gap-3">
      {/* Ollie assistant avatar */}
      <div className="hidden sm:flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white border border-sage-brand/45 shadow-xs mt-0.5">
        <img
          src={ollieWelcome}
          alt="Ollie"
          className="h-6 w-6 object-contain select-none"
        />
      </div>

      <div className="min-w-0 flex-1 space-y-3">
        {/* Multi-agent trace toggle */}
        {message.agentTrace?.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setTraceExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white border border-sky-brand/25 px-3 py-1 text-xs font-medium text-ink-secondary hover:border-sky-brand/50 hover:text-ink-primary transition-colors cursor-pointer"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-sage-brand-dark" />
              <span>{message.agentTrace.length} agents verified</span>
              {traceExpanded ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>

            {message.timestamp && (
              <span className="text-[11px] text-ink-muted">{message.timestamp}</span>
            )}
          </div>
        )}

        {/* Collapsible 3-agent trace */}
        {traceExpanded && message.agentTrace && (
          <div className="rounded-2xl bg-white/95 border border-sky-brand/20 p-3.5 space-y-2">
            {message.agentTrace.map((step, index) => (
              <div key={step.agent} className="flex items-start gap-2.5 text-xs">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-sky-brand-soft text-[10px] font-bold text-sky-brand-dark">
                  {index + 1}
                </span>
                <div>
                  <span className="font-semibold text-ink-primary">
                    {step.agent}:{' '}
                  </span>
                  <span className="text-ink-secondary">{step.summary}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Synthesized answer body or clean unavailable state */}
        <div className="rounded-2xl bg-white/95 border border-sky-brand/20 px-4 sm:px-5 py-4 space-y-3.5 text-sm leading-relaxed text-ink-primary shadow-[0_2px_12px_-6px_rgba(31,52,66,0.06)]">
          {message.status === 'unavailable' ? (
            <div className="flex items-start gap-2.5 text-xs sm:text-sm text-ink-secondary">
              <Info
                className="w-4 h-4 text-sky-brand-dark shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p>{message.content}</p>
            </div>
          ) : message.paragraphs?.length > 0 ? (
            <div className="space-y-3">
              {message.paragraphs.map((para, idx) => (
                <p key={idx} className="text-[14.5px] leading-[1.68] text-ink-primary/95">
                  {para.text}{' '}
                  {para.citationIds?.map((cid) => {
                    const citation = message.citations?.find((c) => c.id === cid)
                    if (!citation) return null
                    return (
                      <button
                        key={cid}
                        type="button"
                        onClick={() => onSelectCitationNode(message, citation.nodeId)}
                        title={citation.title}
                        className="inline-flex items-center rounded-md bg-sky-brand-soft px-1.5 py-0.5 text-[11px] font-bold text-sky-brand-dark hover:bg-sky-brand/35 transition-colors ml-1 align-baseline cursor-pointer"
                      >
                        [{citation.num}]
                      </button>
                    )
                  })}
                </p>
              ))}
            </div>
          ) : (
            <p className="text-[14.5px] leading-[1.68] text-ink-primary/95">
              {message.content}
            </p>
          )}

          {/* Claim-level verification indicators */}
          {message.claims && message.claims.length > 0 && (
            <div className="pt-3 border-t border-sky-brand/15 space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                Claim Verification
              </p>
              <div className="space-y-1.5">
                {message.claims.map((claim) => {
                  const style = VERDICT_STYLES[claim.verdict] || VERDICT_STYLES.supported
                  const VerdictIcon = style.Icon

                  return (
                    <button
                      key={claim.id}
                      type="button"
                      onClick={() => onSelectCitationNode(message, claim.nodeId)}
                      className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl bg-frost-white/85 hover:bg-frost-white border border-sky-brand/15 px-3 py-2 text-left transition-colors cursor-pointer"
                    >
                      <div className="flex items-start gap-2 min-w-0">
                        <span className="mt-0.5 text-[11px] font-bold text-sky-brand-dark shrink-0">
                          {claim.label}
                        </span>
                        <span className="text-xs text-ink-primary leading-snug">
                          {claim.text}
                        </span>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 self-start sm:self-center shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${style.pill}`}
                      >
                        <VerdictIcon className={`w-3 h-3 ${style.iconColor}`} />
                        <span>{style.label}</span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Sources row */}
          {message.citations && message.citations.length > 0 && (
            <div className="pt-1 flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-muted mr-1">
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Sources:</span>
              </span>
              {message.citations.map((cite) => (
                <button
                  key={cite.id}
                  type="button"
                  onClick={() => onSelectCitationNode(message, cite.nodeId)}
                  className="inline-flex items-center gap-1 rounded-full bg-frost-white border border-sky-brand/25 px-2.5 py-0.5 text-[11px] font-medium text-ink-secondary hover:border-sky-brand hover:text-ink-primary transition-colors cursor-pointer"
                >
                  <span className="font-bold text-sky-brand-dark">[{cite.num}]</span>
                  <span className="max-w-[180px] truncate">{cite.meta}</span>
                </button>
              ))}
            </div>
          )}

          {/* Message Action Bar: Copy, Save, View Provenance */}
          {message.status !== 'unavailable' && (
            <div className="pt-3 border-t border-sky-brand/15 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-full border border-sky-brand/25 bg-frost-white/80 px-3 py-1 text-xs font-medium text-ink-secondary hover:bg-white hover:text-ink-primary transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-sage-brand-dark" />
                    <span className="text-ink-primary font-semibold">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy answer</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onToggleSaveAnswer(message)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  isSaved
                    ? 'bg-sage-brand-tint border-sage-brand/60 text-ink-primary font-semibold'
                    : 'bg-frost-white/80 border-sky-brand/25 text-ink-secondary hover:bg-white hover:text-ink-primary'
                }`}
              >
                <Bookmark
                  className={`w-3.5 h-3.5 ${
                    isSaved ? 'fill-sage-brand-dark text-sage-brand-dark' : ''
                  }`}
                />
                <span>{isSaved ? 'Saved' : 'Save answer'}</span>
              </button>
            </div>

              {message.provenanceGraph && (
                <button
                  type="button"
                  onClick={() => onInspectProvenance(message)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold border transition-all cursor-pointer ${
                    isGraphActive
                      ? 'bg-sky-brand-dark border-sky-brand-dark text-white shadow-xs'
                      : 'bg-sky-brand-tint border-sky-brand/35 text-sky-brand-dark hover:bg-sky-brand/25'
                  }`}
                >
                  <Network className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {isGraphActive ? 'Viewing Provenance' : 'View Provenance'}
                  </span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
