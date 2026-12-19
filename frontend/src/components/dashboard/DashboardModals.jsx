import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Bookmark,
  FileText,
  FolderOpen,
  LogIn,
  MessageSquare,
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
        description.trim() || 'Academic research workspace and document collection.',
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
      aria-labelledby="create-project-title"
    >
      <div className="w-full max-w-md rounded-3xl bg-white border border-sky-brand/25 shadow-nav p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2
              id="create-project-title"
              className="font-display text-lg font-extrabold text-ink-primary"
            >
              Create New Project
            </h2>
            <p className="mt-0.5 text-xs text-ink-secondary">
              Organise papers and verified research threads in one folder.
            </p>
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
              htmlFor="project-name-input"
              className="block text-[13px] font-semibold text-ink-primary"
            >
              Project Name
            </label>
            <input
              id="project-name-input"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                if (error) setError('')
              }}
              placeholder="e.g., Undergraduate Thesis Review"
              className="w-full rounded-xl bg-frost-white/60 border border-sky-brand/30 px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:bg-white focus:border-sky-brand-dark focus:outline-none focus:ring-4 focus:ring-sky-brand/15"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="project-desc-input"
              className="block text-[13px] font-semibold text-ink-primary"
            >
              Short Description
            </label>
            <textarea
              id="project-desc-input"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Briefly describe your research focus..."
              className="w-full resize-none rounded-xl bg-frost-white/60 border border-sky-brand/30 px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:bg-white focus:border-sky-brand-dark focus:outline-none focus:ring-4 focus:ring-sky-brand/15"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5">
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

export function ProjectDetailModal({ project, onClose }) {
  if (!project) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-primary/25 backdrop-blur-xs px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-detail-title"
    >
      <div className="w-full max-w-lg rounded-3xl bg-white border border-sky-brand/25 shadow-nav p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-brand-tint border border-sky-brand/35 text-sky-brand-dark">
              <FolderOpen className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="project-detail-title"
                className="font-display text-lg font-extrabold text-ink-primary"
              >
                {project.name}
              </h2>
              <p className="text-xs text-ink-muted">
                Last updated {project.updatedAt}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted hover:bg-frost-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
          {project.description}
        </p>

        <div className="mt-4 flex items-center gap-4 text-xs text-ink-primary font-medium">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-brand-tint px-3 py-1">
            <MessageSquare className="w-3.5 h-3.5 text-sky-brand-dark" />
            <span>{project.conversationsCount} conversations</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-brand-tint px-3 py-1">
            <FileText className="w-3.5 h-3.5 text-sage-brand-dark" />
            <span>{project.documentsCount} documents</span>
          </span>
        </div>

        <div className="mt-5 pt-4 border-t border-sky-brand/15">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2">
            Uploaded Sources
          </p>
          {project.documents && project.documents.length > 0 ? (
            <ul className="space-y-1.5">
              {project.documents.map((doc) => (
                <li
                  key={doc}
                  className="flex items-center gap-2 rounded-xl bg-frost-white px-3 py-2 text-xs text-ink-primary"
                >
                  <FileText className="w-3.5 h-3.5 text-sky-brand-dark shrink-0" />
                  <span className="truncate">{doc}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-ink-muted">
              No documents uploaded to this project yet.
            </p>
          )}
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-sky-brand/30 bg-white px-4 py-2 text-xs font-semibold text-ink-secondary hover:bg-frost-white cursor-pointer"
          >
            Close
          </button>
          <Link
            to="/workspace"
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-brand-dark px-4 py-2 text-xs font-semibold text-white hover:bg-sky-brand transition-colors"
          >
            <span>Open in Workspace</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export function SavedItemModal({ item, onClose }) {
  if (!item) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-primary/25 backdrop-blur-xs px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="saved-item-title"
    >
      <div className="w-full max-w-md rounded-3xl bg-white border border-sky-brand/25 shadow-nav p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-sage-brand-tint text-sage-brand-dark">
              <Bookmark className="w-4 h-4" />
            </span>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-sky-brand-dark">
                {item.category}
              </span>
              <p className="text-[11px] text-ink-muted">Saved {item.savedAt}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved item"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted hover:bg-frost-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <h2
          id="saved-item-title"
          className="mt-3 font-display text-base font-extrabold text-ink-primary"
        >
          {item.title}
        </h2>

        <p className="mt-2.5 rounded-2xl bg-frost-white border border-sky-brand/15 p-3.5 text-xs sm:text-sm leading-relaxed text-ink-secondary">
          {item.excerpt}
        </p>

        <p className="mt-3 text-xs font-medium text-ink-muted">
          Reference: <span className="text-ink-primary">{item.source}</span>
        </p>

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-sky-brand/30 bg-white px-4 py-2 text-xs font-semibold text-ink-secondary hover:bg-frost-white cursor-pointer"
          >
            Close
          </button>
          <Link
            to="/workspace"
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-brand-dark px-4 py-2 text-xs font-semibold text-white hover:bg-sky-brand"
          >
            <span>Open in Workspace</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export function ProfileSettingsModal({
  isOpen,
  profile,
  onSave,
  onClose,
}) {
  const [name, setName] = useState(profile?.name || '')
  const [department, setDepartment] = useState(profile?.department || '')
  const [citationStyle, setCitationStyle] = useState(
    profile?.citationStyle || 'APA 7th'
  )

  if (!isOpen) return null

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!profile) return
    onSave({
      ...profile,
      name: name.trim() || profile.name,
      department: department.trim() || profile.department,
      citationStyle,
    })
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-primary/25 backdrop-blur-xs px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-settings-title"
    >
      <div className="w-full max-w-md rounded-3xl bg-white border border-sky-brand/25 shadow-nav p-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sage-brand-tint text-sage-brand-dark">
              <User className="w-4 h-4" />
            </span>
            <div>
              <h2
                id="profile-settings-title"
                className="font-display text-lg font-extrabold text-ink-primary"
              >
                Settings &amp; My Profile
              </h2>
              <p className="text-xs text-ink-secondary">
                {profile?.email || 'Not signed in yet'}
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

        {profile ? (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="profile-name"
                className="block text-[13px] font-semibold text-ink-primary"
              >
                Display Name
              </label>
              <input
                id="profile-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl bg-frost-white/60 border border-sky-brand/30 px-3.5 py-2.5 text-sm text-ink-primary focus:bg-white focus:border-sky-brand-dark focus:outline-none focus:ring-4 focus:ring-sky-brand/15"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="profile-dept"
                className="block text-[13px] font-semibold text-ink-primary"
              >
                Program / Department
              </label>
              <input
                id="profile-dept"
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full rounded-xl bg-frost-white/60 border border-sky-brand/30 px-3.5 py-2.5 text-sm text-ink-primary focus:bg-white focus:border-sky-brand-dark focus:outline-none focus:ring-4 focus:ring-sky-brand/15"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="profile-citation"
                className="block text-[13px] font-semibold text-ink-primary"
              >
                Preferred Citation Style
              </label>
              <select
                id="profile-citation"
                value={citationStyle}
                onChange={(e) => setCitationStyle(e.target.value)}
                className="w-full rounded-xl bg-frost-white/60 border border-sky-brand/30 px-3.5 py-2.5 text-sm text-ink-primary focus:bg-white focus:border-sky-brand-dark focus:outline-none focus:ring-4 focus:ring-sky-brand/15"
              >
                <option value="APA 7th">APA 7th</option>
                <option value="IEEE">IEEE</option>
                <option value="MLA 9th">MLA 9th</option>
                <option value="Chicago">Chicago</option>
              </select>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2.5">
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
                Save Changes
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-5 space-y-4">
            <p className="rounded-2xl bg-frost-white border border-sky-brand/20 p-3.5 text-xs leading-relaxed text-ink-secondary">
              Sign in with your university account to view and manage your
              profile, citation preferences, and saved research.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-sky-brand/30 bg-white px-4 py-2 text-xs font-semibold text-ink-secondary hover:bg-frost-white cursor-pointer"
              >
                Close
              </button>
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
