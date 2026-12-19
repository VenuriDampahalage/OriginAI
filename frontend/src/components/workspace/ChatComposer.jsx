import { useRef, useState } from 'react'
import { FileText, Paperclip, Send, X } from 'lucide-react'

export default function ChatComposer({
  activeSourceCount,
  projectName,
  initialText = '',
  isSubmitting = false,
  onSend,
  onAttachFile,
}) {
  const [input, setInput] = useState(initialText)
  const [pendingFile, setPendingFile] = useState('')
  const fileRef = useRef(null)

  const handleSubmit = (event) => {
    event.preventDefault()
    const trimmed = input.trim()
    if (!trimmed || isSubmitting) return
    onSend(trimmed)
    setInput('')
    setPendingFile('')
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      handleSubmit(event)
    }
  }

  const handleFileChange = (event) => {
    const file = event.target.files?.[0]
    if (file) {
      setPendingFile(file.name)
      onAttachFile?.(file)
    }
    event.target.value = ''
  }

  const placeholder = projectName
    ? `Ask within "${projectName}" across ${activeSourceCount} active source${activeSourceCount === 1 ? '' : 's'}...`
    : activeSourceCount > 0
      ? `Ask a research question across ${activeSourceCount} active source${activeSourceCount === 1 ? '' : 's'}...`
      : 'Ask a research question or upload an academic PDF...'

  return (
    <div className="border-t border-sky-brand/15 bg-frost-white/95 backdrop-blur-md px-4 sm:px-6 py-3.5">
      <div className="mx-auto max-w-3xl">
        {pendingFile && (
          <div className="mb-2 flex items-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-brand-tint border border-sage-brand/45 px-3 py-1 text-xs font-medium text-ink-primary">
              <FileText className="w-3.5 h-3.5 text-sage-brand-dark" />
              <span className="max-w-[240px] truncate">{pendingFile}</span>
              <span className="text-[10.5px] text-ink-muted">· Added to Sources</span>
              <button
                type="button"
                onClick={() => setPendingFile('')}
                aria-label="Dismiss uploaded file badge"
                className="rounded-full p-0.5 hover:bg-sage-brand/35 cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="flex items-end gap-2 rounded-2xl bg-white border border-sky-brand/30 shadow-card pl-3 pr-2 py-2 focus-within:border-sky-brand-dark focus-within:ring-4 focus-within:ring-sky-brand/12 transition-all"
        >
          <input
            ref={fileRef}
            type="file"
            accept=".pdf,.doc,.docx,.txt"
            onChange={handleFileChange}
            className="hidden"
            aria-label="Upload academic PDF"
          />

          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            title="Upload academic PDF"
            aria-label="Upload academic PDF"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-ink-muted hover:bg-frost-white hover:text-sky-brand-dark transition-colors cursor-pointer"
          >
            <Paperclip className="w-[18px] h-[18px]" />
          </button>

          <textarea
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            aria-label="Ask a research question"
            className="max-h-32 flex-1 resize-none bg-transparent py-1.5 text-sm text-ink-primary placeholder:text-ink-muted focus:outline-none"
          />

          <button
            type="submit"
            disabled={!input.trim() || isSubmitting}
            aria-label="Send message"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-brand-dark text-white transition-all hover:bg-sky-brand disabled:opacity-40 disabled:hover:bg-sky-brand-dark cursor-pointer disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4 -translate-x-[0.5px]" />
          </button>
        </form>

        <p className="mt-1.5 text-center text-[11px] text-ink-muted">
          OriginAI verifies claims against your active PDFs. Click citations or open the Provenance Explorer to inspect lineage.
        </p>
      </div>
    </div>
  )
}
