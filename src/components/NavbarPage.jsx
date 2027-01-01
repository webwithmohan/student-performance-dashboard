import { NavLink } from 'react-router-dom'

const primaryLinks = [
  { label: 'Dashboard', to: '/admin/dashboard' },
  { label: 'Students', to: '/admin/students' },
  { label: 'Attendance', to: '/admin/attendance' },
  { label: 'Subjects & Courses', to: '/admin/subjects' },
  { label: 'Examinations', to: '/admin/exams' },
  { label: 'Marks & Results', to: '/admin/results' },
  { label: 'Performance Analytics', to: '/admin/analytics' },
  { label: 'Top Performers', to: '/admin/top-performers' },
  { label: 'Reports', to: '/admin/reports' },
]

const systemLinks = [
  { label: 'Notifications', to: '/admin/notifications' },
  { label: 'Settings', to: '/admin/settings' },
]

const NavbarPage = () => {
  const linkClass =
    'group flex min-h-11 items-center justify-center gap-3 rounded-xl px-0 text-sm font-medium transition-colors sm:justify-start sm:px-3'

  return (
    <aside className="flex min-h-screen w-[72px] shrink-0 flex-col border-r border-slate-200 bg-white p-2 text-slate-700 sm:w-64 sm:p-5">
      <NavLink
        className="flex items-center justify-center gap-3 rounded-lg sm:justify-start"
        to="/admin/dashboard"
        aria-label="Student Portal dashboard"
      >
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-teal-700 text-sm font-bold text-white">
          SP
        </span>
        <span className="hidden min-w-0 sm:block">
          <span className="block truncate text-sm font-bold text-slate-900">
            Student Portal
          </span>
          <span className="mt-0.5 block text-xs text-slate-500">
            Performance Dashboard
          </span>
        </span>
      </NavLink>

      <p className="mb-3 mt-10 hidden px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400 sm:block">
        Main menu
      </p>
      <nav className="flex-1" aria-label="Main navigation">
        <ul className="space-y-1">
          {primaryLinks.map((item) => (
              <li key={item.label}>
                <NavLink
                  className={({ isActive }) =>
                    `${linkClass} ${
                      isActive
                        ? 'bg-teal-50 text-teal-800'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`
                  }
                  to={item.to}
                  aria-label={item.label}
                >
                  <span
                    className="grid size-7 shrink-0 place-items-center rounded-lg bg-slate-100 text-xs font-semibold text-slate-500 group-hover:bg-white"
                    aria-hidden="true"
                  >
                    {item.label.charAt(0)}
                  </span>
                  <span className="hidden truncate sm:inline">{item.label}</span>
                </NavLink>
              </li>
          ))}
        </ul>

        <p className="mb-3 mt-8 hidden px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400 sm:block">
          System
        </p>
        <ul className="space-y-1">
          {systemLinks.map((item) => (
            <li key={item.label}>
              <NavLink
                className={`${linkClass} text-slate-600 hover:bg-slate-50 hover:text-slate-900`}
                to={item.to}
                aria-label={item.label}
              >
                <span
                  className="grid size-7 shrink-0 place-items-center rounded-lg bg-slate-100 text-xs font-semibold text-slate-500 group-hover:bg-white"
                  aria-hidden="true"
                >
                  {item.label.charAt(0)}
                </span>
                <span className="hidden truncate sm:inline">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <NavLink
        className={`${linkClass} mt-5 border-t border-slate-100 pt-4 text-rose-700 hover:bg-rose-50`}
        to="/logout"
        aria-label="Logout"
      >
        <span
          className="grid size-7 shrink-0 place-items-center rounded-lg bg-rose-50 text-xs font-semibold text-rose-700"
          aria-hidden="true"
        >
          L
        </span>
        <span className="hidden sm:inline">Logout</span>
      </NavLink>
    </aside>
  )
}

export default NavbarPage
