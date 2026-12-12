import { useState } from 'react'
import { Loader2, Mail, Shield, User, X } from 'lucide-react'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function AddUserModal({ isOpen, onClose, onSubmit, isSubmitting }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('Student')
  const [error, setError] = useState('')

  if (!isOpen) return null

  const handleClose = () => {
    setError('')
    onClose()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const trimmedName = name.trim()
    const trimmedEmail = email.trim()

    if (!trimmedName) {
      setError('Please enter the user’s full name.')
      return
    }
    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      setError('Please enter a valid academic email address.')
      return
    }

    setError('')
    const ok = await onSubmit({ name: trimmedName, email: trimmedEmail, role })
    if (ok) {
      setName('')
      setEmail('')
      setRole('Student')
      onClose()
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-primary/25 backdrop-blur-xs px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-user-title"
    >
      <div className="w-full max-w-md rounded-3xl bg-white border border-sky-brand/25 shadow-nav p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2
              id="add-user-title"
              className="font-display text-lg font-extrabold text-ink-primary"
            >
              Add User
            </h2>
            <p className="mt-0.5 text-xs text-ink-secondary">
              Invite a student, researcher, or administrator to OriginAI.
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted hover:bg-frost-white hover:text-ink-primary cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          {error && (
            <p className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs text-rose-700">
              {error}
            </p>
          )}

          <div className="space-y-1.5">
            <label
              htmlFor="admin-add-name"
              className="block text-[13px] font-semibold text-ink-primary"
            >
              Full Name
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted" />
              <input
                id="admin-add-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
                className="w-full rounded-xl bg-frost-white/60 border border-sky-brand/30 pl-10 pr-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:bg-white focus:border-sky-brand-dark focus:outline-none focus:ring-4 focus:ring-sky-brand/15"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="admin-add-email"
              className="block text-[13px] font-semibold text-ink-primary"
            >
              Academic Email
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted" />
              <input
                id="admin-add-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@university.edu"
                className="w-full rounded-xl bg-frost-white/60 border border-sky-brand/30 pl-10 pr-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:bg-white focus:border-sky-brand-dark focus:outline-none focus:ring-4 focus:ring-sky-brand/15"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="admin-add-role"
              className="block text-[13px] font-semibold text-ink-primary"
            >
              Role
            </label>
            <div className="relative">
              <Shield className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted" />
              <select
                id="admin-add-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full rounded-xl bg-frost-white/60 border border-sky-brand/30 pl-10 pr-3.5 py-2.5 text-sm text-ink-primary focus:bg-white focus:border-sky-brand-dark focus:outline-none focus:ring-4 focus:ring-sky-brand/15"
              >
                <option value="Student">Student</option>
                <option value="Researcher">Researcher</option>
                <option value="Admin">Admin</option>
              </select>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={handleClose}
              className="rounded-xl border border-sky-brand/30 bg-white px-4 py-2 text-xs font-semibold text-ink-secondary hover:bg-frost-white hover:text-ink-primary cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-brand-dark px-4 py-2 text-xs font-semibold text-white hover:bg-sky-brand disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>{isSubmitting ? 'Creating...' : 'Create User'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
