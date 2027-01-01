import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowDownLeft,
  ArrowUpRight,
  Bot,
  ChevronRight,
  Eye,
  EyeOff,
  Plus,
  Wallet,
} from 'lucide-react'

const filters = ['All', 'Payments', 'Deposits', 'Transfers']
const months = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const chartData: Record<string, number[]> = {
  All: [42, 58, 46, 72, 61, 88, 67],
  Payments: [35, 48, 40, 65, 52, 78, 59],
  Deposits: [55, 38, 72, 49, 85, 62, 90],
  Transfers: [25, 42, 32, 58, 44, 70, 51],
}

const transactions = [
  { name: 'AI Agent Payment', detail: 'Agent #001', amount: '-$1,400', incoming: false },
  { name: 'Treasury Deposit', detail: 'Main treasury', amount: '+$2,500', incoming: true },
  { name: 'Agent Allocation', detail: 'Agent #003', amount: '-$1,200', incoming: false },
  { name: 'Treasury Funding', detail: 'External wallet', amount: '+$800', incoming: true },
  { name: 'AI Service Payment', detail: 'Agent #002', amount: '-$350', incoming: false },
]

function DashboardPage() {
  const [filter, setFilter] = useState('All')
  const [selectedBar, setSelectedBar] = useState(5)
  const [visible, setVisible] = useState(true)

  return (
    <div className="mx-auto max-w-[1600px]">
      <div className="grid items-start gap-5 xl:grid-cols-[1.5fr_1fr]">

        {/* LEFT SECTION */}
        <div className="min-w-0 space-y-5">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
              My Dashboard
            </h1>

            <p className="mt-2 text-sm text-white/45">
              Your treasury and AI spending overview.
            </p>
          </div>

          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-full px-5 py-2.5 text-sm transition-all ${
                  filter === item
                    ? 'bg-[#F0B90B] font-semibold text-black'
                    : 'bg-white/[0.06] text-white/65 hover:bg-white/10'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Treasury analytics */}
          <section className="rounded-[24px] border border-white/10 bg-[#17191E] p-5 md:p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-medium">Treasury Flow</h2>

              <Link
                to="/dashboard/payments"
                className="flex items-center gap-1 text-xs text-white/50 hover:text-[#F0B90B]"
              >
                View all <ChevronRight size={15} />
              </Link>
            </div>

            <div className="mt-8 flex h-[260px] gap-3">
              {/* Chart axis */}
              <div className="flex flex-col justify-between pb-7 text-[10px] text-white/35">
                <span>$5k</span>
                <span>$4k</span>
                <span>$3k</span>
                <span>$2k</span>
                <span>$1k</span>
                <span>$0</span>
              </div>

              {/* Animated bars */}
              <div className="flex flex-1 items-end justify-around gap-2">
                {chartData[filter].map((value, index) => (
                  <button
                    key={months[index]}
                    onClick={() => setSelectedBar(index)}
                    className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
                  >
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${value * 0.85}%` }}
                      transition={{ duration: 0.6, delay: index * 0.04 }}
                      className={`relative w-full max-w-[48px] rounded-t-xl rounded-b-md ${
                        selectedBar === index
                          ? 'bg-[#F0B90B] shadow-[0_0_20px_rgba(240,185,11,0.2)]'
                          : 'bg-[#F0B90B]/20 hover:bg-[#F0B90B]/40'
                      }`}
                      style={{
                        backgroundImage:
                          selectedBar === index
                            ? undefined
                            : 'repeating-linear-gradient(135deg, transparent, transparent 3px, rgba(240,185,11,0.15) 3px, rgba(240,185,11,0.15) 4px)',
                      }}
                    >
                      {selectedBar === index && (
                        <span className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#303137] px-2 py-1 text-[10px] text-[#F0B90B]">
                          ${(value * 50).toLocaleString()}
                        </span>
                      )}
                    </motion.div>

                    <span className="text-[10px] text-white/45">
                      {months[index]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Bottom summary */}
          <div className="grid gap-4 md:grid-cols-[1fr_1.5fr]">
            <div className="rounded-[22px] border border-white/10 bg-[#17191E] p-5">
              <h3 className="text-sm text-white/75">
                Budget Utilization
              </h3>

              <div className="mt-5 flex justify-center">
                <div
                  className="flex h-28 w-28 items-center justify-center rounded-full"
                  style={{
                    background:
                      'conic-gradient(#F0B90B 0% 77%, #303137 77% 100%)',
                  }}
                >
                  <div className="flex h-[86px] w-[86px] items-center justify-center rounded-full bg-[#17191E]">
                    <span className="text-xl font-semibold">77%</span>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-center text-xs text-white/40">
                Allocated budget used
              </p>
            </div>

            <div className="space-y-3">
              <div className="rounded-[20px] border border-white/10 bg-[#17191E] p-5">
                <div className="flex items-center gap-2 text-sm text-white/55">
                  <ArrowDownLeft size={16} className="text-[#F0B90B]" />
                  Treasury Income
                </div>

                <p className="mt-2 text-2xl font-semibold">
                  $18,500
                </p>

                <p className="mt-1 text-xs text-white/35">
                  Incoming funds
                </p>
              </div>

              <div className="rounded-[20px] border border-white/10 bg-[#17191E] p-5">
                <div className="flex items-center gap-2 text-sm text-white/55">
                  <ArrowUpRight size={16} className="text-[#F0B90B]" />
                  Agent Expenses
                </div>

                <p className="mt-2 text-2xl font-semibold">
                  $8,450
                </p>

                <p className="mt-1 text-xs text-white/35">
                  Controlled AI spending
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SECTION */}
        <div className="space-y-5 xl:pt-[72px]">
          <section className="rounded-[24px] border border-white/10 bg-[#17191E] p-5">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-medium">My Treasury</h2>

              <Link
                to="/dashboard/treasury"
                className="flex items-center gap-1 text-xs text-white/50 hover:text-[#F0B90B]"
              >
                View all <ChevronRight size={15} />
              </Link>
            </div>

            {/* Gold treasury card */}
            <motion.div
              whileHover={{ y: -3 }}
              className="relative overflow-hidden rounded-[20px] bg-[#F0B90B] p-6 text-[#17130a]"
            >
              <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rotate-45 border-[30px] border-black/15" />

              <div className="relative flex items-center justify-between">
                <span className="text-sm font-medium">
                  Pactora Treasury
                </span>

                <Wallet size={22} />
              </div>

              <div className="relative mt-9">
                <p className="text-xs font-medium text-black/60">
                  Available balance
                </p>

                <div className="mt-1 flex items-center gap-3">
                  <h3 className="text-3xl font-bold tracking-tight">
                    {visible ? '$125,000.00' : '••••••••'}
                  </h3>

                  <button
                    onClick={() => setVisible(!visible)}
                    aria-label={visible ? 'Hide balance' : 'Show balance'}
                  >
                    {visible ? <Eye size={18} /> : <EyeOff size={18} />}
                  </button>
                </div>
              </div>

              <div className="relative mt-6 flex items-center justify-between text-xs font-semibold">
                <span>BNB Chain</span>
                <span>•••• 0042</span>
              </div>
            </motion.div>

            <Link
              to="/dashboard/payments"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-[#F0B90B]/30 bg-[#F0B90B]/10 py-3 text-sm font-medium text-[#F0B90B] transition hover:bg-[#F0B90B]/20"
            >
              <Plus size={17} />
              Payment workspace
            </Link>
          </section>

          {/* Recent transactions */}
          <section className="rounded-[24px] border border-white/10 bg-[#17191E] p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-medium">Transactions</h2>

              <Link
                to="/dashboard/payments"
                className="flex items-center gap-1 text-xs text-white/50 hover:text-[#F0B90B]"
              >
                View all <ChevronRight size={15} />
              </Link>
            </div>

            <div className="divide-y divide-white/5">
              {transactions.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-3 py-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F0B90B]/10 text-[#F0B90B]">
                    {item.incoming ? (
                      <ArrowDownLeft size={20} />
                    ) : (
                      <Bot size={20} />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">
                      {item.name}
                    </p>

                    <p className="mt-1 text-xs text-white/40">
                      {item.detail}
                    </p>
                  </div>

                  <span className="text-sm font-semibold">
                    {item.amount}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      <p className="mt-6 text-xs text-white/30">
        Pactora demo workspace · Illustrative data
      </p>
    </div>
  )
}

export default DashboardPage