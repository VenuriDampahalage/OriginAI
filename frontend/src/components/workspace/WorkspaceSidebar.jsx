import { useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  Check,
  FileText,
  Home,
  LogIn,
  MessageSquare,
  PanelLeftClose,
  Plus,
  Upload,
  X,
} from 'lucide-react'
import BrandLogo from '../common/BrandLogo'

function getInitials(name) {
  if (!name) return 'G'
  const parts = name.trim().split(/\s+/)
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('')
}

export default function WorkspaceSidebar({
  user,
  conversations,
  activeConvId,
  onSelectConversation,
  onNewChat,
  documents,
  onToggleDocument,
  onUploadDocument,
  isUploading,
  isLoading,
  isOpen,
  onCloseMobile,
  onCollapseDesktop,
}) {
  const fileInputRef = useRef(null)

  const grouped = conversations.reduce((acc, conv) => {
    const key = conv.group || 'Recent'
    if (!acc[key]) acc[key] = []
    acc[key].push(conv)
    return acc
  }, {})

  const handleFileChange = (event) => {
    const file = event.target.files?.[0]
    if (file && onUploadDocument) {
      onUploadDocument(file)
    }
    event.target.value = ''
  }

  return (
    <>
      {isOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-30 bg-ink-primary/20 backdrop-blur-[1px] lg:hidden"
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Workspace sidebar"
        className={`fixed lg:static inset-y-0 left-0 z-40 flex w-[272px] shrink-0 flex-col bg-white/95 lg:bg-white/85 backdrop-blur-md border-r border-sky-brand/20 transition-transform duration-200 ease-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:hidden'
        }`}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 py-3.5 border-b border-sky-brand/15">
          <BrandLogo size="sm" />

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onCollapseDesktop}
              title="Collapse sidebar"
              aria-label="Collapse sidebar"
              className="hidden lg:inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted hover:bg-frost-white hover:text-ink-primary transition-colors cursor-pointer"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close sidebar"
              className="lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted hover:bg-frost-white hover:text-ink-primary cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* New Research Chat CTA */}
        <div className="p-3.5">
          <button
            type="button"
            onClick={() => {
              onNewChat()
              onCloseMobile()
            }}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-sky-brand-dark px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-sky-brand active:scale-[0.99] cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>New research chat</span>
          </button>
        </div>

        {/* Scrollable History + Sources */}
        <div className="flex-1 overflow-y-auto px-3 pb-4 space-y-5">
          {/* Chat History */}
          <div>
            <p className="px-2.5 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
              Conversations
            </p>

            {isLoading ? (
              <p className="px-2.5 py-2 text-xs text-ink-muted">
                Loading conversations...
              </p>
            ) : conversations.length === 0 ? (
              <div className="rounded-xl border border-dashed border-sky-brand/25 bg-frost-white/70 px-3 py-3 text-xs text-ink-muted">
                No research conversations yet. Start a new chat below.
              </div>
            ) : (
              Object.entries(grouped).map(([groupLabel, items]) => (
                <div key={groupLabel} className="mb-3 last:mb-0">
                  <p className="px-2.5 mb-1 text-[10px] font-semibold uppercase tracking-wider text-ink-muted/80">
                    {groupLabel}
                  </p>
                  <ul className="space-y-1">
                    {items.map((conv) => {
                      const isActive = conv.id === activeConvId
                      return (
                        <li key={conv.id}>
                          <button
                            type="button"
                            onClick={() => {
                              onSelectConversation(conv.id)
                              onCloseMobile()
                            }}
                            className={`w-full flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                              isActive
                                ? 'bg-sky-brand/18 text-ink-primary font-semibold'
                                : 'text-ink-secondary hover:bg-frost-white hover:text-ink-primary'
                            }`}
                          >
                            <MessageSquare
                              className={`w-4 h-4 shrink-0 ${
                                isActive ? 'text-sky-brand-dark' : 'text-ink-muted'
                              }`}
                              aria-hidden="true"
                            />
                            <span className="truncate flex-1">{conv.title}</span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))
            )}
          </div>

          {/* Academic Sources Scope */}
          <div className="pt-3 border-t border-sky-brand/15">
            <div className="flex items-center justify-between px-2.5 mb-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                Sources ({documents.filter((d) => d.active).length}/{documents.length})
              </p>
              <button
                type="button"
                disabled={isUploading}
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-semibold text-sky-brand-dark hover:bg-sky-brand-tint disabled:opacity-50 transition-colors cursor-pointer"
              >
                <Upload className="w-3 h-3" aria-hidden="true" />
                <span>{isUploading ? 'Uploading...' : 'Add PDF'}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                onChange={handleFileChange}
                className="hidden"
                aria-label="Upload academic document"
              />
            </div>

            {isLoading ? (
              <p className="px-2.5 py-2 text-xs text-ink-muted">
                Loading sources...
              </p>
            ) : documents.length === 0 ? (
              <div className="rounded-xl border border-dashed border-sage-brand/45 bg-frost-white/70 px-3 py-3 text-xs text-ink-muted">
                No documents uploaded yet. Upload a PDF to ground answers.
              </div>
            ) : (
              <ul className="space-y-1.5">
                {documents.map((doc) => (
                  <li key={doc.id}>
                    <button
                      type="button"
                      onClick={() => onToggleDocument(doc.id)}
                      title={doc.title}
                      className={`w-full flex items-start gap-2.5 rounded-xl border px-2.5 py-2 text-left transition-all cursor-pointer ${
                        doc.active
                          ? 'bg-sage-brand-tint/90 border-sage-brand/45 text-ink-primary'
                          : 'bg-frost-white/60 border-transparent text-ink-muted hover:border-sky-brand/20 hover:text-ink-secondary'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                          doc.active
                            ? 'bg-sage-brand-dark border-sage-brand-dark text-white'
                            : 'border-ink-muted/40 bg-white'
                        }`}
                      >
                        {doc.active && <Check className="w-3 h-3" strokeWidth={2.5} />}
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium leading-snug truncate">
                          {doc.title}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1 text-[11px] text-ink-muted truncate">
                          <FileText className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span>
                            {doc.authors || 'Academic Document'}
                            {doc.pages ? ` · ${doc.pages}p` : ''}
                          </span>
                        </p>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Footer account bar */}
        <div className="border-t border-sky-brand/15 px-3.5 py-3 flex items-center justify-between gap-2 bg-frost-white/50">
          {user ? (
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage-brand/45 font-display text-xs font-extrabold text-ink-primary">
                {getInitials(user.name || user.email)}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-ink-primary truncate">
                  {user.name || user.email}
                </p>
                <p className="text-[11px] text-ink-muted truncate">
                  {user.role || 'Researcher'}
                </p>
              </div>
            </div>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-xs font-semibold text-sky-brand-dark hover:text-ink-primary transition-colors"
            >
              <LogIn className="w-4 h-4" aria-hidden="true" />
              <span>Sign in to save work</span>
            </Link>
          )}

          <Link
            to="/"
            title="Back to Homepage"
            aria-label="Back to Homepage"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-secondary hover:bg-white hover:text-sky-brand-dark transition-colors"
          >
            <Home className="w-4 h-4" />
          </Link>
        </div>
      </aside>
    </>
  )
}
