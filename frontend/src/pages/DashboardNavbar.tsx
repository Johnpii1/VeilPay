
import { Link } from 'react-router-dom'
import { Bell, Wallet } from 'lucide-react'
import logo from '../../src/assets/pactora-logo.png'

function DashboardNavbar() {
  return (
    <header className="sticky top-0 z-50 flex h-[72px] items-center justify-between border-b border-white/10 bg-[#08090D]/95 px-5 text-white backdrop-blur-xl md:px-8">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-3">
        <img
          src={logo}
          alt="Pactora"
          className="h-10 w-10 object-contain"
        />

        <span className="text-xl font-semibold tracking-tight">
          Pactora
        </span>
      </Link>

      {/* Dashboard actions */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/70 transition hover:border-[#F0B90B]/40 hover:text-[#F0B90B]"
        >
          <Bell size={18} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#F0B90B]" />
        </button>

        <Link
          to="/dashboard/treasury"
          className="flex h-10 items-center gap-2 rounded-xl border border-[#F0B90B]/25 bg-[#F0B90B]/10 px-4 text-sm font-medium text-[#F0B90B] transition hover:bg-[#F0B90B]/20"
        >
          <Wallet size={17} />
          <span className="hidden sm:inline">Treasury</span>
        </Link>
      </div>
    </header>
  )
}

export default DashboardNavbar
