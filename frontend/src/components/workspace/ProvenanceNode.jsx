import { Handle, Position } from '@xyflow/react'
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  FileSearch,
  HelpCircle,
  Sparkles,
} from 'lucide-react'

const KIND_STYLES = {
  source: {
    card: 'bg-sky-brand-tint border-sky-brand/55 text-ink-primary',
    badge: 'bg-sky-brand/25 text-sky-brand-dark',
    Icon: BookOpen,
    iconColor: 'text-sky-brand-dark',
  },
  evidence: {
    card: 'bg-white border-sky-brand/30 text-ink-primary',
    badge: 'bg-frost-white text-ink-secondary border border-sky-brand/20',
    Icon: FileSearch,
    iconColor: 'text-sky-brand-dark',
  },
  claim: {
    card: 'bg-sage-brand-tint border-sage-brand/70 text-ink-primary',
    badge: 'bg-sage-brand/35 text-sage-brand-dark',
    Icon: CheckCircle2,
    iconColor: 'text-sage-brand-dark',
  },
  answer: {
    card: 'bg-[#1F3442] border-[#1F3442] text-white',
    badge: 'bg-white/15 text-sky-brand',
    Icon: Sparkles,
    iconColor: 'text-sky-brand',
  },
}

export default function ProvenanceNode({ data, selected }) {
  let style = KIND_STYLES[data.kind] || KIND_STYLES.evidence
  let StatusIcon = style.Icon

  if (data.kind === 'claim' && data.verdict === 'contradicted') {
    style = {
      ...style,
      card: 'bg-rose-50/90 border-rose-300 text-ink-primary',
      badge: 'bg-rose-100 text-rose-700',
      iconColor: 'text-rose-600',
    }
    StatusIcon = AlertTriangle
  } else if (data.kind === 'claim' && data.verdict === 'insufficient') {
    style = {
      ...style,
      card: 'bg-amber-50/90 border-amber-300 text-ink-primary',
      badge: 'bg-amber-100 text-amber-800',
      iconColor: 'text-amber-600',
    }
    StatusIcon = HelpCircle
  }

  const isAnswer = data.kind === 'answer'

  return (
    <div
      className={`w-[196px] rounded-2xl border px-3 py-2.5 shadow-xs transition-all ${style.card} ${
        selected
          ? 'ring-2 ring-sky-brand-dark ring-offset-2 ring-offset-frost-white shadow-card'
          : 'hover:shadow-card'
      }`}
    >
      {data.kind !== 'source' && (
        <Handle
          type="target"
          position={Position.Top}
          className="!h-2 !w-2 !border-white !bg-sky-brand-dark"
        />
      )}

      <div className="flex items-center justify-between gap-1.5">
        <span
          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${style.badge}`}
        >
          <StatusIcon className={`w-3 h-3 ${style.iconColor}`} />
          <span className="truncate max-w-[130px]">{data.badge}</span>
        </span>
      </div>

      <p
        className={`mt-1.5 font-display text-xs font-extrabold leading-snug truncate ${
          isAnswer ? 'text-white' : 'text-ink-primary'
        }`}
      >
        {data.title}
      </p>

      {data.subtitle && (
        <p
          className={`mt-0.5 text-[11px] truncate ${
            isAnswer ? 'text-frost-white/75' : 'text-ink-muted'
          }`}
        >
          {data.subtitle}
        </p>
      )}

      {data.kind !== 'answer' && (
        <Handle
          type="source"
          position={Position.Bottom}
          className="!h-2 !w-2 !border-white !bg-sage-brand-dark"
        />
      )}
    </div>
  )
}
