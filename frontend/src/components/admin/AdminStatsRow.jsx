import { GraduationCap, Shield, UserCheck, Users } from 'lucide-react'

export default function AdminStatsRow({ users }) {
  const total = users.length
  const activeCount = users.filter(
    (u) => (u.status || '').toLowerCase() === 'active'
  ).length
  const studentCount = users.filter((u) => {
    const role = (u.role || '').toLowerCase()
    return role === 'student' || role === 'researcher'
  }).length
  const adminCount = users.filter(
    (u) => (u.role || '').toLowerCase() === 'admin'
  ).length

  const stats = [
    {
      id: 'total',
      label: 'Total Users',
      value: total,
      Icon: Users,
      variant: 'sky',
    },
    {
      id: 'active',
      label: 'Active Accounts',
      value: activeCount,
      Icon: UserCheck,
      variant: 'sage',
    },
    {
      id: 'students',
      label: 'Students & Researchers',
      value: studentCount,
      Icon: GraduationCap,
      variant: 'sky',
    },
    {
      id: 'admins',
      label: 'Administrators',
      value: adminCount,
      Icon: Shield,
      variant: 'sage',
    },
  ]

  return (
    <section
      aria-label="User summary metrics"
      className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4"
    >
      {stats.map((item) => {
        const IconComponent = item.Icon
        const isSage = item.variant === 'sage'
        return (
          <div
            key={item.id}
            className="flex items-center gap-3.5 rounded-2xl bg-white/95 border border-sky-brand/20 px-4 py-4 shadow-[0_4px_16px_-10px_rgba(31,52,66,0.08)]"
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                isSage
                  ? 'bg-sage-brand-tint text-sage-brand-dark border border-sage-brand/40'
                  : 'bg-sky-brand-tint text-sky-brand-dark border border-sky-brand/30'
              }`}
            >
              <IconComponent className="w-5 h-5" aria-hidden="true" />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-medium text-ink-secondary truncate">
                {item.label}
              </p>
              <p className="mt-0.5 font-display text-2xl font-extrabold text-ink-primary leading-none">
                {item.value}
              </p>
            </div>
          </div>
        )
      })}
    </section>
  )
}
