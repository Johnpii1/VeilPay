import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Landmark,
  Bot,
  ShieldCheck,
  ArrowLeftRight,
  ScrollText,
  LogOut,
} from 'lucide-react'

const navigation = [
  {
    name: 'Overview',
    path: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    name: 'Treasury',
    path: '/dashboard/treasury',
    icon: Landmark,
  },
  {
    name: 'AI Agents',
    path: '/dashboard/agents',
    icon: Bot,
  },
  {
    name: 'Policies',
    path: '/dashboard/policies',
    icon: ShieldCheck,
  },
  {
    name: 'Payments',
    path: '/dashboard/payments',
    icon: ArrowLeftRight,
  },
  {
    name: 'Audit Logs',
    path: '/dashboard/audit',
    icon: ScrollText,
  },
]

function Sidebar() {
  return (
    <aside
      className="
        fixed left-0 top-[72px] bottom-0 z-40
        flex w-[76px] flex-col items-center
        border-r border-white/[0.06]
        bg-[#08090D] py-4
      "
    >
      {/* Navigation */}
      <nav className="flex flex-col items-center gap-3">
        {navigation.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === '/dashboard'}
              aria-label={item.name}
              className={({ isActive }) => `
                group relative flex h-12 w-12
                items-center justify-center rounded-2xl
                border transition-all duration-200
                ${
                  isActive
                    ? 'border-[#F0B90B]/25 bg-[#F0B90B]/10 text-[#F0B90B]'
                    : 'border-transparent bg-white/[0.035] text-white/50 hover:bg-white/[0.07] hover:text-white'
                }
              `}
            >
              <Icon size={19} strokeWidth={1.7} />

              {/* Tooltip */}
              <span
                className="
                  pointer-events-none absolute left-[58px]
                  whitespace-nowrap rounded-lg
                  border border-white/10 bg-[#18191F]
                  px-3 py-2 text-xs text-white
                  opacity-0 transition-opacity
                  group-hover:opacity-100
                  group-focus-visible:opacity-100
                "
              >
                {item.name}
              </span>
            </NavLink>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="mt-auto pb-1">
        <NavLink
          to="/"
          aria-label="Back to home"
          className="
            group relative flex h-12 w-12
            items-center justify-center rounded-2xl
            border border-white/[0.04]
            bg-white/[0.035] text-white/50
            transition-all duration-200
            hover:bg-red-500/10 hover:text-red-400
          "
        >
          <LogOut size={19} strokeWidth={1.7} />

          <span
            className="
              pointer-events-none absolute left-[58px]
              whitespace-nowrap rounded-lg
              border border-white/10 bg-[#18191F]
              px-3 py-2 text-xs text-white
              opacity-0 transition-opacity
              group-hover:opacity-100
              group-focus-visible:opacity-100
            "
          >
            Back to Home
          </span>
        </NavLink>
      </div>
    </aside>
  )
}

export default Sidebar