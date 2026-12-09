import { useRef, useState } from 'react'
import {
  GraduationCap,
  Layers,
  Paperclip,
  Search,
  Send,
  Sparkles,
  Sprout,
  X,
} from 'lucide-react'
import {
  SPARKLE_SAMPLE_PROMPTS,
  TRY_ASKING_SUGGESTIONS,
} from '../../data/homeData'

const CHIP_ICONS = {
  graduation: GraduationCap,
  layers: Layers,
  sprout: Sprout,
}

export default function ResearchPromptBar() {
  const [query, setQuery] = useState('')
  const [attachedFile, setAttachedFile] = useState(null)
  const [sparkleIndex, setSparkleIndex] = useState(0)
  const [submittedNotice, setSubmittedNotice] = useState('')
  const inputRef = useRef(null)
  const fileInputRef = useRef(null)

  const handleSuggestionClick = (samplePrompt) => {
    setQuery(samplePrompt)
    setSubmittedNotice('')
    inputRef.current?.focus()
  }

  const handleSparkleClick = () => {
    const nextPrompt = SPARKLE_SAMPLE_PROMPTS[sparkleIndex]
    setQuery(nextPrompt)
    setSparkleIndex((prev) => (prev + 1) % SPARKLE_SAMPLE_PROMPTS.length)
    setSubmittedNotice('')
    inputRef.current?.focus()
  }

  const handleFileChange = (event) => {
    const file = event.target.files?.[0]
    if (file) {
      setAttachedFile(file.name)
    }
    event.target.value = ''
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) {
      inputRef.current?.focus()
      return
    }
    setSubmittedNotice(
      `Ready to research: "${trimmed}" — interactive Student Workspace will open here in Phase 4.`
    )
  }

  return (
    <section id="prompt-bar" className="relative z-20 mx-auto max-w-3xl px-4">
      <form
        onSubmit={handleSubmit}
        className="group flex items-center gap-2 sm:gap-3 rounded-full bg-white border border-sky-brand/30 shadow-prompt pl-4 sm:pl-5 pr-2 py-2 transition-all duration-200 focus-within:border-sky-brand focus-within:ring-4 focus-within:ring-sky-brand/15"
      >
        <Search className="w-5 h-5 text-ink-muted shrink-0" aria-hidden="true" />

        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            if (submittedNotice) setSubmittedNotice('')
          }}
          placeholder="Ask a research question..."
          aria-label="Ask a research question"
          className="w-full bg-transparent text-sm sm:text-base text-ink-primary placeholder:text-ink-muted focus:outline-none"
        />

        {/* Hidden mock file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx,.txt"
          onChange={handleFileChange}
          className="hidden"
          aria-label="Attach academic document"
        />

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="Attach an academic document"
            aria-label="Attach an academic document"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-muted hover:bg-sky-brand-tint hover:text-sky-brand-dark transition-colors"
          >
            <Paperclip className="w-[18px] h-[18px]" />
          </button>

          <button
            type="button"
            onClick={handleSparkleClick}
            title="Try a sample research question"
            aria-label="Insert a sample research question"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-ink-muted hover:bg-sage-brand-tint hover:text-sage-brand-dark transition-colors"
          >
            <Sparkles className="w-[18px] h-[18px]" />
          </button>

          <button
            type="submit"
            aria-label="Submit research question"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-sky-brand-dark text-white shadow-sm transition-all duration-150 hover:bg-sky-brand hover:scale-105 active:scale-95 cursor-pointer"
          >
            <Send className="w-[18px] h-[18px] -translate-x-[1px] translate-y-[0.5px]" />
          </button>
        </div>
      </form>

      {/* Optional mock attached file pill */}
      {attachedFile && (
        <div className="mt-2.5 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-sage-brand-tint border border-sage-brand/45 px-3.5 py-1 text-xs font-medium text-ink-primary">
            <Paperclip className="w-3.5 h-3.5 text-sage-brand-dark" />
            <span className="max-w-[240px] truncate">{attachedFile}</span>
            <button
              type="button"
              onClick={() => setAttachedFile(null)}
              aria-label="Remove attached document"
              className="rounded-full p-0.5 hover:bg-sage-brand/40 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </span>
        </div>
      )}

      {/* Frontend-only submit feedback */}
      {submittedNotice && (
        <div
          role="status"
          className="mt-3 mx-auto max-w-2xl flex items-center justify-between gap-3 rounded-2xl bg-white/95 border border-sky-brand/35 px-4 py-2.5 text-xs sm:text-sm text-ink-primary shadow-card"
        >
          <span>{submittedNotice}</span>
          <button
            type="button"
            onClick={() => setSubmittedNotice('')}
            aria-label="Dismiss message"
            className="shrink-0 rounded-full p-1 text-ink-muted hover:bg-frost-white hover:text-ink-primary"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Try asking suggestion chips */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
        <span className="text-xs sm:text-sm font-semibold text-ink-primary mr-0.5">
          Try asking:
        </span>

        {TRY_ASKING_SUGGESTIONS.map((item) => {
          const IconComponent = CHIP_ICONS[item.icon]
          const isSage = item.variant === 'sage'
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSuggestionClick(item.samplePrompt)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs sm:text-[13px] font-medium text-ink-primary border transition-all duration-150 hover:-translate-y-0.5 cursor-pointer ${
                isSage
                  ? 'bg-sage-brand/28 border-sage-brand/45 hover:bg-sage-brand/45'
                  : 'bg-sky-brand/18 border-sky-brand/30 hover:bg-sky-brand/30'
              }`}
            >
              <IconComponent
                className={`w-3.5 h-3.5 shrink-0 ${
                  isSage ? 'text-sage-brand-dark' : 'text-sky-brand-dark'
                }`}
                aria-hidden="true"
              />
              <span>{item.label}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
