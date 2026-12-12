import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Home, Info, MessageSquare, RefreshCw, Shield, X } from 'lucide-react'
import BrandLogo from '../components/common/BrandLogo'
import { SmallLeafCluster } from '../components/home/BackgroundDecor'
import AdminStatsRow from '../components/admin/AdminStatsRow'
import UserManagementTable from '../components/admin/UserManagementTable'
import AddUserModal from '../components/admin/AddUserModal'
import {
  createAdminUser,
  deleteAdminUser,
  fetchAdminUsers,
  updateAdminUser,
} from '../services/adminApi'

export default function AdminDashboardPage() {
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [statusBanner, setStatusBanner] = useState('')

  const loadUsers = async () => {
    setIsLoading(true)
    const data = await fetchAdminUsers()
    setUsers(data)
    setIsLoading(false)
  }

  useEffect(() => {
    let active = true
    async function init() {
      const data = await fetchAdminUsers()
      if (!active) return
      setUsers(data)
      setIsLoading(false)
    }
    init()
    return () => {
      active = false
    }
  }, [])

  const handleCreateUser = async (payload) => {
    setIsSubmitting(true)
    setStatusBanner('')
    try {
      const created = await createAdminUser(payload)
      if (created) {
        setUsers((prev) => [created, ...prev])
      }
      return true
    } catch {
      setStatusBanner(
        `Could not create "${payload.email}" because the OriginAI backend API is not connected yet.`
      )
      return false
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChangeRole = async (user, nextRole) => {
    setStatusBanner('')
    try {
      const updated = await updateAdminUser(user.id, { role: nextRole })
      setUsers((prev) =>
        prev.map((u) =>
          u.id === user.id ? { ...u, ...(updated || { role: nextRole }) } : u
        )
      )
    } catch {
      setStatusBanner(
        'Role update could not be saved — backend API is not connected yet.'
      )
    }
  }

  const handleToggleStatus = async (user) => {
    const nextStatus =
      (user.status || '').toLowerCase() === 'active' ? 'Suspended' : 'Active'
    setStatusBanner('')
    try {
      const updated = await updateAdminUser(user.id, { status: nextStatus })
      setUsers((prev) =>
        prev.map((u) =>
          u.id === user.id ? { ...u, ...(updated || { status: nextStatus }) } : u
        )
      )
    } catch {
      setStatusBanner(
        'Account status could not be updated — backend API is not connected yet.'
      )
    }
  }

  const handleDeleteUser = async (user) => {
    setStatusBanner('')
    try {
      await deleteAdminUser(user.id)
      setUsers((prev) => prev.filter((u) => u.id !== user.id))
    } catch {
      setStatusBanner(
        `Could not remove "${user.email}" — backend API is not connected yet.`
      )
    }
  }

  const handleClearFilters = () => {
    setSearchQuery('')
    setRoleFilter('All')
    setStatusFilter('All')
  }

  return (
    <div className="relative min-h-screen bg-frost-white text-ink-primary overflow-x-hidden">
      {/* Subtle minimal organic backdrop matching OriginAI theme */}
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden -z-10"
        aria-hidden="true"
      >
        <div className="absolute -left-24 top-10 h-80 w-80 rounded-[52%_48%_58%_42%/46%_54%_46%_54%] bg-sky-brand/12 blur-md" />
        <div className="absolute -right-24 bottom-8 h-96 w-96 rounded-[56%_44%_46%_54%/50%_58%_42%_50%] bg-sage-brand/16 blur-md" />
        <SmallLeafCluster className="hidden xl:block absolute left-6 bottom-6 w-20 opacity-60" />
        <SmallLeafCluster
          flip
          className="hidden xl:block absolute right-6 top-24 w-20 opacity-60"
        />
      </div>

      {/* Minimal Top Bar */}
      <header className="sticky top-0 z-30 bg-white/85 backdrop-blur-md border-b border-sky-brand/15">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <BrandLogo size="sm" />
            <span className="inline-flex items-center gap-1 rounded-full bg-sage-brand/35 border border-sage-brand/60 px-2.5 py-0.5 text-[11px] font-bold text-ink-primary">
              <Shield className="w-3 h-3 text-sage-brand-dark" />
              <span>Admin</span>
            </span>
          </div>

          <nav aria-label="Admin navigation" className="flex items-center gap-2">
            <Link
              to="/workspace"
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium text-ink-secondary hover:bg-frost-white hover:text-ink-primary transition-colors"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Workspace</span>
            </Link>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-sky-brand/25 bg-white px-3.5 py-1.5 text-xs sm:text-sm font-medium text-ink-primary hover:bg-sky-brand-tint hover:border-sky-brand/50 transition-colors"
            >
              <Home className="w-4 h-4 text-sky-brand-dark" aria-hidden="true" />
              <span className="hidden sm:inline">Home</span>
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-7 sm:py-9 space-y-6">
        {/* Page Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-black tracking-tight text-ink-primary">
              User Management
            </h1>
            <p className="mt-1 text-sm text-ink-secondary">
              Overview of registered OriginAI students, researchers, and roles.
            </p>
          </div>

          <button
            type="button"
            onClick={loadUsers}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-sky-brand/30 bg-white px-3.5 py-1.5 text-xs font-semibold text-ink-primary hover:bg-sky-brand-tint disabled:opacity-50 transition-colors cursor-pointer"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 text-sky-brand-dark ${
                isLoading ? 'animate-spin' : ''
              }`}
              aria-hidden="true"
            />
            <span>Refresh</span>
          </button>
        </div>

        {/* Non-breaking API status notice */}
        {statusBanner && (
          <div
            role="status"
            className="flex items-center justify-between gap-3 rounded-2xl bg-white border border-sky-brand/30 px-4 py-2.5 text-xs sm:text-sm text-ink-secondary shadow-xs"
          >
            <div className="flex items-center gap-2.5">
              <Info className="w-4 h-4 text-sky-brand-dark shrink-0" />
              <span>{statusBanner}</span>
            </div>
            <button
              type="button"
              onClick={() => setStatusBanner('')}
              aria-label="Dismiss notice"
              className="rounded-lg p-1 text-ink-muted hover:bg-frost-white hover:text-ink-primary cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* 4 Summary Metric Cards */}
        <AdminStatsRow users={users} />

        {/* Users Table Card */}
        <UserManagementTable
          users={users}
          isLoading={isLoading}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          roleFilter={roleFilter}
          onRoleFilterChange={setRoleFilter}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          onOpenAddModal={() => setIsAddModalOpen(true)}
          onChangeRole={handleChangeRole}
          onToggleStatus={handleToggleStatus}
          onDeleteUser={handleDeleteUser}
          onClearFilters={handleClearFilters}
        />
      </main>

      <AddUserModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={handleCreateUser}
        isSubmitting={isSubmitting}
      />
    </div>
  )
}
