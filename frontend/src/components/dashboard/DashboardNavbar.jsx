import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Bookmark,
  FolderKanban,
  LayoutDashboard,
  Menu,
  MessageSquare,
  Settings,
  X,
} from 'lucide-react'
import BrandLogo from '../common/BrandLogo'

function getInitials(name) {
  if (!name) return 'S'
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('')
}

export default function DashboardNavbar({
  profile,
  activeTab,
  onSelectTab,
  onOpenSettings,
  previewEmpty,
  onTogglePreviewEmpty,
}) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', href: '#dashboard-top', icon: LayoutDashboard, type: 'anchor' },
    { id: 'workspace', label: 'Research Workspace', href: '/workspace', icon: MessageSquare, type: 'route' },
    { id: 'projects', label: 'My Projects', href: '#projects', icon: FolderKanban, type: 'anchor' },
    { id: 'saved', label: 'Saved Research', href: '#saved-research', icon: Bookmark, type: 'anchor' },
  ]

  const handleAnchor = (id) => {
    setMobileOpen(false)
    onSelectTab?.(id)
  }

  return (
    <header className="sticky top-0 z-30 bg-white/88 backdrop-blur-md border-b border-sky-brand/15">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
        <BrandLogo size="sm" />

        {/* Desktop Links */}
        <nav aria-label="Student dashboard navigation" className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = activeTab === item.id
            const baseClass = `inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs sm:text-[13px] font-medium transition-colors ${
              isActive
                ? 'bg-sage-brand/35 text-ink-primary font-semibold'
                : 'text-ink-secondary hover:bg-frost-white hover:text-ink-primary'
            }`

            return item.type === 'route' ? (
              <Link key={item.id} to={item.href} className={baseClass}>
                <Icon className="w-3.5 h-3.5 text-sky-brand-dark" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            ) : (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleAnchor(item.id)}
                className={baseClass}
              >
                <Icon className="w-3.5 h-3.5 text-ink-muted" aria-hidden="true" />
                <span>{item.label}</span>
              </a>
            )
          })}

          <button
            type="button"
            onClick={onOpenSettings}
            className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs sm:text-[13px] font-medium text-ink-secondary hover:bg-frost-white hover:text-ink-primary transition-colors cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5 text-ink-muted" aria-hidden="true" />
            <span>Settings / My Profile</span>
          </button>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Subtle toggle to inspect populated mock state vs. Ollie empty states */}
          <button
            type="button"
            onClick={onTogglePreviewEmpty}
            title="Switch between sample research data and empty state preview"
            className={`hidden sm:inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
              previewEmpty
                ? 'bg-sky-brand-tint border-sky-brand/45 text-sky-brand-dark'
                : 'bg-frost-white border-sky-brand/20 text-ink-secondary hover:border-sky-brand/40'
            }`}
          >
            {previewEmpty ? 'Show sample data' : 'Preview empty state'}
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            title={`${profile.name} — Profile & Settings`}
            aria-label="Open profile and settings"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-sage-brand/40 border border-sage-brand/60 font-display text-xs font-extrabold text-ink-primary hover:bg-sage-brand/60 transition-colors cursor-pointer"
          >
            {getInitials(profile.name)}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-primary hover:bg-frost-white cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-sky-brand/15 bg-white px-4 py-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const classes =
              'flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-ink-secondary hover:bg-frost-white hover:text-ink-primary'

            return item.type === 'route' ? (
              <Link
                key={item.id}
                to={item.href}
                onClick={() => setMobileOpen(false)}
                className={classes}
              >
                <Icon className="w-4 h-4 text-sky-brand-dark" />
                <span>{item.label}</span>
              </Link>
            ) : (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleAnchor(item.id)}
                className={classes}
              >
                <Icon className="w-4 h-4 text-ink-muted" />
                <span>{item.label}</span>
              </a>
            )
          })}

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false)
              onOpenSettings()
            }}
            className="w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-ink-secondary hover:bg-frost-white hover:text-ink-primary cursor-pointer"
          >
            <Settings className="w-4 h-4 text-ink-muted" />
            <span>Settings / My Profile</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onTogglePreviewEmpty()
              setMobileOpen(false)
            }}
            className="w-full mt-1 rounded-xl border border-sky-brand/25 bg-frost-white px-3 py-2 text-xs font-semibold text-sky-brand-dark text-left cursor-pointer"
          >
            {previewEmpty ? 'Show sample data' : 'Preview empty state'}
          </button>
        </div>
      )}
    </header>
  )
}
