import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  FolderPlus,
  LayoutDashboard,
  LogIn,
  Settings,
  Trash2,
  User,
  X,
} from 'lucide-react'

export function CreateProjectModal({ isOpen, onClose, onCreate }) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')

  if (!isOpen) return null

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!name.trim()) {
      setError('Please enter a project name.')
      return
    }
    onCreate({
      name: name.trim(),
      description:
        description.trim() || 'Academic research project and source collection.',
    })
    setName('')
    setDescription('')
    setError('')
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-primary/25 backdrop-blur-xs px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ws-create-project-title"
    >
      <div className="w-full max-w-md rounded-3xl bg-white border border-sky-brand/25 shadow-nav p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-brand-tint text-sky-brand-dark">
              <FolderPlus className="w-4 h-4" />
            </span>
            <div>
              <h2
                id="ws-create-project-title"
                className="font-display text-base sm:text-lg font-extrabold text-ink-primary"
              >
                New Research Project
              </h2>
              <p className="text-xs text-ink-secondary">
                Group related chats and PDF sources together.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted hover:bg-frost-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {error && (
            <p className="rounded-xl bg-sky-brand-tint border border-sky-brand/40 px-3 py-2 text-xs font-medium text-ink-primary">
              {error}
            </p>
          )}

          <div className="space-y-1.5">
            <label
              htmlFor="ws-project-name"
              className="block text-[13px] font-semibold text-ink-primary"
            >
              Project Name
            </label>
            <input
              id="ws-project-name"
              type="text"
              autoFocus
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                if (error) setError('')
              }}
              placeholder="e.g., Literature Review Ch. 2"
              className="w-full rounded-xl bg-frost-white/60 border border-sky-brand/30 px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:bg-white focus:border-sky-brand-dark focus:outline-none focus:ring-4 focus:ring-sky-brand/15"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="ws-project-desc"
              className="block text-[13px] font-semibold text-ink-primary"
            >
              Description <span className="font-normal text-ink-muted">(optional)</span>
            </label>
            <textarea
              id="ws-project-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Research scope or focus area..."
              className="w-full resize-none rounded-xl bg-frost-white/60 border border-sky-brand/30 px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:bg-white focus:border-sky-brand-dark focus:outline-none focus:ring-4 focus:ring-sky-brand/15"
            />
          </div>

          <div className="pt-1 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-sky-brand/30 bg-white px-4 py-2 text-xs font-semibold text-ink-secondary hover:bg-frost-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-sky-brand-dark px-4 py-2 text-xs font-semibold text-white hover:bg-sky-brand transition-colors cursor-pointer"
            >
              Create Project
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export function DeleteProjectModal({
  project,
  conversationCount,
  onClose,
  onConfirm,
}) {
  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-primary/25 backdrop-blur-xs px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ws-delete-project-title"
    >
      <div className="w-full max-w-md rounded-3xl bg-white border border-sky-brand/25 shadow-nav p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-frost-white border border-sky-brand/35 text-ink-primary">
            <AlertTriangle className="w-5 h-5 text-sky-brand-dark" />
          </div>
          <div className="flex-1 min-w-0">
            <h2
              id="ws-delete-project-title"
              className="font-display text-base font-extrabold text-ink-primary"
            >
              Delete &ldquo;{project.name}&rdquo;?
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
              {conversationCount > 0
                ? `This project contains ${conversationCount} conversation${conversationCount === 1 ? '' : 's'}. Deleting the project will move those conversations to Standalone Chats and unlink project documents.`
                : 'This empty project will be permanently removed from your workspace.'}
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-sky-brand/30 bg-white px-4 py-2 text-xs font-semibold text-ink-secondary hover:bg-frost-white cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirm(project.id)}
            className="rounded-xl bg-ink-primary px-4 py-2 text-xs font-semibold text-white hover:bg-ink-secondary transition-colors cursor-pointer"
          >
            Delete Project
          </button>
        </div>
      </div>
    </div>
  )
}

export function SavedResearchModal({
  isOpen,
  savedItems,
  onClose,
  onRemove,
  onOpenMessage,
}) {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-primary/25 backdrop-blur-xs px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ws-saved-title"
    >
      <div className="w-full max-w-lg rounded-3xl bg-white border border-sky-brand/25 shadow-nav p-6 max-h-[82vh] flex flex-col">
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-sky-brand/15">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sage-brand-tint text-sage-brand-dark">
              <Bookmark className="w-4 h-4" />
            </span>
            <div>
              <h2
                id="ws-saved-title"
                className="font-display text-base sm:text-lg font-extrabold text-ink-primary"
              >
                Saved Research
              </h2>
              <p className="text-xs text-ink-secondary">
                {savedItems.length} bookmarked answer
                {savedItems.length === 1 ? '' : 's'} in this workspace.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved research"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted hover:bg-frost-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 flex-1 overflow-y-auto space-y-2.5 pr-1">
          {savedItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-sage-brand/50 bg-frost-white/75 p-8 text-center">
              <p className="font-display text-sm font-bold text-ink-primary">
                No saved answers yet
              </p>
              <p className="mt-1 text-xs text-ink-secondary">
                Click &ldquo;Save answer&rdquo; on any verified response in the
                chat to bookmark it here.
              </p>
            </div>
          ) : (
            savedItems.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-sky-brand/20 bg-frost-white/75 p-3.5 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-display text-sm font-extrabold text-ink-primary truncate">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-ink-muted">
                      {item.projectName ? `${item.projectName} · ` : ''}
                      Saved {item.savedAt}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    title="Remove saved answer"
                    aria-label={`Remove ${item.title}`}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-ink-muted hover:bg-white hover:text-ink-primary cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="text-xs leading-relaxed text-ink-secondary line-clamp-3">
                  {item.summary}
                </p>

                {item.conversationId && (
                  <button
                    type="button"
                    onClick={() => {
                      onOpenMessage(item.conversationId, item.messageId)
                      onClose()
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-sky-brand-dark hover:text-ink-primary cursor-pointer"
                  >
                    <span>Jump to conversation</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export function WorkspaceSettingsModal({
  isOpen,
  settings,
  onSave,
  onClose,
}) {
  const [autoOpenProvenance, setAutoOpenProvenance] = useState(
    settings.autoOpenProvenance
  )
  const [showAgentSteps, setShowAgentSteps] = useState(settings.showAgentSteps)
  const [citationFormat, setCitationFormat] = useState(settings.citationFormat)

  if (!isOpen) return null

  const handleSubmit = (event) => {
    event.preventDefault()
    onSave({ autoOpenProvenance, showAgentSteps, citationFormat })
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-primary/25 backdrop-blur-xs px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ws-settings-title"
    >
      <div className="w-full max-w-md rounded-3xl bg-white border border-sky-brand/25 shadow-nav p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-brand-tint text-sky-brand-dark">
              <Settings className="w-4 h-4" />
            </span>
            <div>
              <h2
                id="ws-settings-title"
                className="font-display text-base sm:text-lg font-extrabold text-ink-primary"
              >
                Workspace Settings
              </h2>
              <p className="text-xs text-ink-secondary">
                Customise verification and provenance preferences.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted hover:bg-frost-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <label className="flex items-center justify-between gap-3 rounded-2xl border border-sky-brand/20 bg-frost-white/70 px-3.5 py-3 cursor-pointer">
            <div>
              <p className="text-xs font-semibold text-ink-primary">
                Auto-open Provenance Explorer
              </p>
              <p className="text-[11px] text-ink-secondary">
                Open the graph panel automatically after new replies.
              </p>
            </div>
            <input
              type="checkbox"
              checked={autoOpenProvenance}
              onChange={(e) => setAutoOpenProvenance(e.target.checked)}
              className="h-4 w-4 accent-sky-brand-dark cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between gap-3 rounded-2xl border border-sky-brand/20 bg-frost-white/70 px-3.5 py-3 cursor-pointer">
            <div>
              <p className="text-xs font-semibold text-ink-primary">
                Show multi-agent progress
              </p>
              <p className="text-[11px] text-ink-secondary">
                Display Researching, Verifying &amp; Synthesizing states.
              </p>
            </div>
            <input
              type="checkbox"
              checked={showAgentSteps}
              onChange={(e) => setShowAgentSteps(e.target.checked)}
              className="h-4 w-4 accent-sky-brand-dark cursor-pointer"
            />
          </label>

          <div className="space-y-1.5">
            <label
              htmlFor="ws-citation-format"
              className="block text-[13px] font-semibold text-ink-primary"
            >
              Default Citation Style
            </label>
            <select
              id="ws-citation-format"
              value={citationFormat}
              onChange={(e) => setCitationFormat(e.target.value)}
              className="w-full rounded-xl bg-frost-white/60 border border-sky-brand/30 px-3.5 py-2 text-sm text-ink-primary focus:bg-white focus:border-sky-brand-dark focus:outline-none"
            >
              <option value="APA 7th">APA 7th</option>
              <option value="IEEE">IEEE</option>
              <option value="MLA 9th">MLA 9th</option>
              <option value="Chicago">Chicago</option>
            </select>
          </div>

          <div className="pt-1 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-sky-brand/30 bg-white px-4 py-2 text-xs font-semibold text-ink-secondary hover:bg-frost-white cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-sky-brand-dark px-4 py-2 text-xs font-semibold text-white hover:bg-sky-brand cursor-pointer"
            >
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export function ProfileModal({ isOpen, user, onSave, onClose }) {
  const [name, setName] = useState(user?.name || '')
  const [role, setRole] = useState(user?.role || '')

  if (!isOpen) return null

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!user) return
    onSave({
      ...user,
      name: name.trim() || user.name,
      role: role.trim() || user.role,
    })
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-primary/25 backdrop-blur-xs px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ws-profile-title"
    >
      <div className="w-full max-w-md rounded-3xl bg-white border border-sky-brand/25 shadow-nav p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sage-brand-tint text-sage-brand-dark">
              <User className="w-4 h-4" />
            </span>
            <div>
              <h2
                id="ws-profile-title"
                className="font-display text-base sm:text-lg font-extrabold text-ink-primary"
              >
                My Profile
              </h2>
              <p className="text-xs text-ink-secondary">
                {user ? user.email : 'Not signed in yet'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted hover:bg-frost-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {user ? (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="ws-profile-name"
                className="block text-[13px] font-semibold text-ink-primary"
              >
                Display Name
              </label>
              <input
                id="ws-profile-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl bg-frost-white/60 border border-sky-brand/30 px-3.5 py-2 text-sm text-ink-primary focus:bg-white focus:border-sky-brand-dark focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="ws-profile-role"
                className="block text-[13px] font-semibold text-ink-primary"
              >
                Academic Role
              </label>
              <input
                id="ws-profile-role"
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-xl bg-frost-white/60 border border-sky-brand/30 px-3.5 py-2 text-sm text-ink-primary focus:bg-white focus:border-sky-brand-dark focus:outline-none"
              />
            </div>

            <div className="pt-1 flex items-center justify-between gap-2">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-brand-dark hover:text-ink-primary"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>Student Dashboard</span>
              </Link>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-sky-brand/30 bg-white px-4 py-2 text-xs font-semibold text-ink-secondary hover:bg-frost-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-sky-brand-dark px-4 py-2 text-xs font-semibold text-white hover:bg-sky-brand cursor-pointer"
                >
                  Save
                </button>
              </div>
            </div>
          </form>
        ) : (
          <div className="mt-5 space-y-4">
            <p className="rounded-2xl bg-frost-white border border-sky-brand/20 p-3.5 text-xs leading-relaxed text-ink-secondary">
              Sign in with your university account to sync projects, uploaded
              PDFs, and saved research across sessions.
            </p>
            <div className="flex items-center justify-between gap-2">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-brand-dark hover:text-ink-primary"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>Student Dashboard</span>
              </Link>

              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 rounded-xl bg-sky-brand-dark px-4 py-2 text-xs font-semibold text-white hover:bg-sky-brand"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign in</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
