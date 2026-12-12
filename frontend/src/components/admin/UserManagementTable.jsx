import { Plus, Search, Trash2, UserCheck, UserX } from 'lucide-react'
import ollieWelcome from '../../assets/ollie/ollie-welcome.png'

function getInitials(name, email) {
  const source = name || email || 'U'
  const parts = source.trim().split(/\s+/)
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('')
}

export default function UserManagementTable({
  users,
  isLoading,
  searchQuery,
  onSearchChange,
  roleFilter,
  onRoleFilterChange,
  statusFilter,
  onStatusFilterChange,
  onOpenAddModal,
  onChangeRole,
  onToggleStatus,
  onDeleteUser,
  onClearFilters,
}) {
  const filteredUsers = users.filter((user) => {
    const q = searchQuery.trim().toLowerCase()
    const matchesSearch =
      !q ||
      (user.name || '').toLowerCase().includes(q) ||
      (user.email || '').toLowerCase().includes(q)

    const matchesRole =
      roleFilter === 'All' ||
      (user.role || '').toLowerCase() === roleFilter.toLowerCase()

    const matchesStatus =
      statusFilter === 'All' ||
      (user.status || '').toLowerCase() === statusFilter.toLowerCase()

    return matchesSearch && matchesRole && matchesStatus
  })

  const hasActiveFilters =
    Boolean(searchQuery.trim()) || roleFilter !== 'All' || statusFilter !== 'All'

  return (
    <section
      aria-label="User management"
      className="rounded-3xl bg-white/95 border border-sky-brand/20 shadow-nav overflow-hidden"
    >
      {/* Toolbar */}
      <div className="p-4 sm:p-5 border-b border-sky-brand/15 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-base sm:text-lg font-extrabold text-ink-primary">
            Users
          </h2>
          <p className="text-xs text-ink-secondary">
            Manage student, researcher, and administrator access.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Search */}
          <div className="relative flex-1 sm:flex-initial min-w-[210px]">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-muted"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search name or email..."
              aria-label="Search users"
              className="w-full rounded-xl bg-frost-white/70 border border-sky-brand/25 pl-9 pr-3 py-2 text-xs sm:text-sm text-ink-primary placeholder:text-ink-muted focus:bg-white focus:border-sky-brand-dark focus:outline-none focus:ring-3 focus:ring-sky-brand/15"
            />
          </div>

          {/* Role Filter */}
          <select
            value={roleFilter}
            onChange={(e) => onRoleFilterChange(e.target.value)}
            aria-label="Filter by role"
            className="rounded-xl bg-frost-white/70 border border-sky-brand/25 px-3 py-2 text-xs sm:text-sm text-ink-primary focus:bg-white focus:border-sky-brand-dark focus:outline-none cursor-pointer"
          >
            <option value="All">All Roles</option>
            <option value="Student">Student</option>
            <option value="Researcher">Researcher</option>
            <option value="Admin">Admin</option>
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
            aria-label="Filter by status"
            className="rounded-xl bg-frost-white/70 border border-sky-brand/25 px-3 py-2 text-xs sm:text-sm text-ink-primary focus:bg-white focus:border-sky-brand-dark focus:outline-none cursor-pointer"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Suspended">Suspended</option>
          </select>

          {/* Add User CTA */}
          <button
            type="button"
            onClick={onOpenAddModal}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-brand-dark px-3.5 py-2 text-xs sm:text-sm font-semibold text-white shadow-xs transition-all hover:bg-sky-brand active:scale-[0.99] cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Add User</span>
          </button>
        </div>
      </div>

      {/* Table or Empty State */}
      {isLoading ? (
        <div className="px-6 py-16 text-center text-sm text-ink-muted">
          Loading user directory...
        </div>
      ) : filteredUsers.length === 0 ? (
        <div className="px-6 py-14 text-center flex flex-col items-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-frost-white border border-sage-brand/45 shadow-xs mb-3">
            <img
              src={ollieWelcome}
              alt="Ollie"
              className="h-11 w-11 object-contain select-none"
            />
          </div>

          <h3 className="font-display text-base font-extrabold text-ink-primary">
            {hasActiveFilters ? 'No matching users' : 'No users available yet'}
          </h3>
          <p className="mt-1 max-w-sm text-xs sm:text-sm text-ink-secondary">
            {hasActiveFilters
              ? 'Try adjusting your search query or role and status filters.'
              : 'User accounts will appear here once connected to the OriginAI backend API.'}
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-4 rounded-full border border-sky-brand/35 bg-sky-brand-tint px-4 py-1.5 text-xs font-semibold text-sky-brand-dark hover:bg-sky-brand/25 transition-colors cursor-pointer"
            >
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-sky-brand/15 bg-frost-white/75 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                <th className="py-3 px-5">User</th>
                <th className="py-3 px-4">Role</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Joined</th>
                <th className="py-3 px-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sky-brand/10 text-sm">
              {filteredUsers.map((user) => {
                const isActive = (user.status || '').toLowerCase() === 'active'
                return (
                  <tr
                    key={user.id}
                    className="hover:bg-frost-white/60 transition-colors"
                  >
                    <td className="py-3.5 px-5">
                      <div className="flex items-center gap-3 min-w-[200px]">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-brand-soft font-display text-xs font-extrabold text-sky-brand-dark">
                          {getInitials(user.name, user.email)}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-ink-primary truncate">
                            {user.name || 'Unnamed User'}
                          </p>
                          <p className="text-xs text-ink-muted truncate">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <select
                        value={user.role || 'Student'}
                        onChange={(e) => onChangeRole(user, e.target.value)}
                        aria-label={`Role for ${user.name || user.email}`}
                        className="rounded-lg bg-frost-white border border-sky-brand/25 px-2.5 py-1 text-xs font-medium text-ink-primary focus:border-sky-brand-dark focus:outline-none cursor-pointer"
                      >
                        <option value="Student">Student</option>
                        <option value="Researcher">Researcher</option>
                        <option value="Admin">Admin</option>
                      </select>
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                          isActive
                            ? 'bg-sage-brand/30 border-sage-brand/60 text-ink-primary'
                            : 'bg-rose-50 border-rose-200 text-rose-700'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isActive ? 'bg-sage-brand-dark' : 'bg-rose-500'
                          }`}
                        />
                        {isActive ? 'Active' : 'Suspended'}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-xs text-ink-secondary whitespace-nowrap">
                      {user.joinedAt || user.created_at || '—'}
                    </td>

                    <td className="py-3.5 px-5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onToggleStatus(user)}
                          title={isActive ? 'Suspend user' : 'Activate user'}
                          aria-label={isActive ? 'Suspend user' : 'Activate user'}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-sky-brand/20 bg-white text-ink-secondary hover:bg-frost-white hover:text-sky-brand-dark transition-colors cursor-pointer"
                        >
                          {isActive ? (
                            <UserX className="w-4 h-4" />
                          ) : (
                            <UserCheck className="w-4 h-4" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => onDeleteUser(user)}
                          title="Remove user"
                          aria-label="Remove user"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-sky-brand/20 bg-white text-ink-secondary hover:bg-rose-50 hover:border-rose-200 hover:text-rose-600 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
