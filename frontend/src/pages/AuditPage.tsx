import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ScrollText,
  Search,
  ShieldCheck,
  Wallet,
  Bot,
  ArrowLeftRight,
  Clock,
  Download,
  CircleCheck,
  CircleAlert,
  Activity,
  ChevronDown,
  Fingerprint,
  FileSearch,
} from 'lucide-react'

type AuditStatus = 'Success' | 'Pending' | 'Warning'

type AuditCategory = 'Payment' | 'Treasury' | 'Policy' | 'Agent'

type AuditFilter = 'All' | AuditCategory

type AuditEvent = {
  id: number
  title: string
  description: string
  category: AuditCategory
  status: AuditStatus
  actor: string
  date: string
  time: string
}

const initialEvents: AuditEvent[] = [
  {
    id: 1,
    title: 'Payment request created',
    description: 'A payment request was submitted for Cloud Services.',
    category: 'Payment',
    status: 'Success',
    actor: 'Payment Agent',
    date: 'Jan 01, 2027',
    time: '10:42 AM',
  },
  {
    id: 2,
    title: 'Treasury allocation updated',
    description: 'Treasury allocation settings were updated.',
    category: 'Treasury',
    status: 'Success',
    actor: 'Treasury Agent',
    date: 'Jan 01, 2027',
    time: '10:18 AM',
  },
  {
    id: 3,
    title: 'Policy validation completed',
    description: 'A transaction passed the configured policy checks.',
    category: 'Policy',
    status: 'Success',
    actor: 'Policy Agent',
    date: 'Dec 31, 2026',
    time: '04:35 PM',
  },
  {
    id: 4,
    title: 'Payment awaiting approval',
    description: 'A payment request is waiting for manual review.',
    category: 'Payment',
    status: 'Pending',
    actor: 'Payment Agent',
    date: 'Dec 31, 2026',
    time: '02:20 PM',
  },
  {
    id: 5,
    title: 'Agent configuration changed',
    description: 'Treasury agent configuration was modified.',
    category: 'Agent',
    status: 'Warning',
    actor: 'Workspace Admin',
    date: 'Dec 30, 2026',
    time: '11:15 AM',
  },
]

const filters: AuditFilter[] = [
  'All',
  'Payment',
  'Treasury',
  'Policy',
  'Agent',
]

const getIcon = (category: AuditCategory) => {
  switch (category) {
    case 'Payment':
      return ArrowLeftRight
    case 'Treasury':
      return Wallet
    case 'Policy':
      return ShieldCheck
    case 'Agent':
      return Bot
  }
}

const statusStyles: Record<AuditStatus, string> = {
  Success: 'border-[#F0B90B]/20 bg-[#F0B90B]/10 text-[#F0B90B]',
  Pending: 'border-white/10 bg-white/5 text-white/60',
  Warning: 'border-red-500/20 bg-red-500/10 text-red-400',
}

const statusDots: Record<AuditStatus, string> = {
  Success: 'bg-[#F0B90B]',
  Pending: 'bg-white/40',
  Warning: 'bg-red-400',
}

function AuditPage() {
  const [events] = useState<AuditEvent[]>(initialEvents)
  const [filter, setFilter] = useState<AuditFilter>('All')
  const [search, setSearch] = useState('')
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const filteredEvents = events.filter((event) => {
    const matchesFilter =
      filter === 'All' || event.category === filter

    const query = search.trim().toLowerCase()

    const matchesSearch = [
      event.title,
      event.description,
      event.actor,
      event.category,
      event.status,
    ].some((value) => value.toLowerCase().includes(query))

    return matchesFilter && matchesSearch
  })

  const successCount = events.filter(
    (event) => event.status === 'Success'
  ).length

  const pendingCount = events.filter(
    (event) => event.status === 'Pending'
  ).length

  const warningCount = events.filter(
    (event) => event.status === 'Warning'
  ).length

  const successRate = events.length
    ? Math.round((successCount / events.length) * 100)
    : 0

  const circumference = 2 * Math.PI * 42

  const stats = [
    {
      label: 'Successful Events',
      value: successCount,
      icon: CircleCheck,
    },
    {
      label: 'Pending Events',
      value: pendingCount,
      icon: Clock,
    },
    {
      label: 'Warnings',
      value: warningCount,
      icon: CircleAlert,
    },
  ]

  const exportLogs = () => {
    const headers = [
      'Event ID',
      'Event',
      'Description',
      'Category',
      'Status',
      'Actor',
      'Date',
      'Time',
    ]

    const rows = filteredEvents.map((event) => [
      `AUD-${event.id}`,
      event.title,
      event.description,
      event.category,
      event.status,
      event.actor,
      event.date,
      event.time,
    ])

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(',')
      )
      .join('\n')

    const blob = new Blob([csv], {
      type: 'text/csv;charset=utf-8;',
    })

    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')

    link.href = url
    link.download = 'pactora-audit-logs.csv'

    document.body.appendChild(link)
    link.click()
    link.remove()

    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  return (
    <div className="min-h-screen px-5 py-7 md:px-8 lg:px-10">

      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex flex-wrap items-center justify-between gap-5"
      >
        <div>
          <div className="mb-3 flex items-center gap-2 text-[#F0B90B]">
            <ScrollText size={18} />

            <span className="text-xs font-medium uppercase tracking-[0.18em]">
              Activity Monitoring
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Audit Logs
          </h1>

          <p className="mt-2 text-sm text-white/50">
            Monitor treasury activity and agent operations.
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={exportLogs}
          disabled={filteredEvents.length === 0}
          className="flex items-center gap-2 rounded-xl border border-[#F0B90B]/25 bg-[#F0B90B]/10 px-5 py-3 text-sm font-medium text-[#F0B90B] transition hover:bg-[#F0B90B]/20 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Download size={17} />
          Export Logs
        </motion.button>
      </motion.div>

      {/* Statistics */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((stat, index) => {
          const Icon = stat.icon

          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.07 }}
              className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111217] p-5"
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#F0B90B]/[0.05] blur-2xl" />

              <div className="relative flex items-center justify-between">
                <span className="text-sm text-white/50">
                  {stat.label}
                </span>

                <div className="rounded-xl border border-[#F0B90B]/10 bg-[#F0B90B]/10 p-2.5 text-[#F0B90B]">
                  <Icon size={20} />
                </div>
              </div>

              <p className="relative mt-3 text-3xl font-semibold text-white">
                {String(stat.value).padStart(2, '0')}
              </p>
            </motion.div>
          )
        })}
      </div>

      {/* Audit Overview */}
      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="relative mb-8 overflow-hidden rounded-2xl border border-[#F0B90B]/15 bg-[#111217] p-5 md:p-6"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(240,185,11,0.08),transparent_55%)]" />

        <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="mb-3 flex items-center gap-2 text-[#F0B90B]">
              <Activity size={17} />

              <span className="text-xs font-medium uppercase tracking-[0.16em]">
                Audit Overview
              </span>
            </div>

            <h2 className="text-xl font-semibold text-white">
              Workspace Activity
            </h2>

            <p className="mt-2 max-w-md text-sm leading-relaxed text-white/50">
              Review recorded treasury operations, policy checks,
              payment requests and agent activity.
            </p>

            <div className="mt-5 flex flex-wrap gap-7">
              <div>
                <p className="text-xs text-white/45">
                  Total Events
                </p>

                <p className="mt-1 text-xl font-semibold text-white">
                  {String(events.length).padStart(2, '0')}
                </p>
              </div>

              <div>
                <p className="text-xs text-white/45">
                  Successful
                </p>

                <p className="mt-1 text-xl font-semibold text-[#F0B90B]">
                  {String(successCount).padStart(2, '0')}
                </p>
              </div>

              <div>
                <p className="text-xs text-white/45">
                  Needs Attention
                </p>

                <p className="mt-1 text-xl font-semibold text-white">
                  {String(pendingCount + warningCount).padStart(2, '0')}
                </p>
              </div>
            </div>
          </div>

          {/* Animated Success Ring */}
          <div className="relative mx-auto h-32 w-32 shrink-0 sm:mx-0">
            <svg
              viewBox="0 0 100 100"
              className="h-full w-full -rotate-90"
            >
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="rgba(255,255,255,0.07)"
                strokeWidth="7"
              />

              <motion.circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="#F0B90B"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{
                  strokeDashoffset:
                    circumference * (1 - successRate / 100),
                }}
                transition={{ duration: 1, ease: 'easeOut' }}
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-semibold text-white">
                {successRate}%
              </span>

              <span className="text-[10px] uppercase tracking-wider text-white/45">
                Success
              </span>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Activity History */}
      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-2xl border border-white/[0.08] bg-[#111217] p-5 md:p-6"
      >
        {/* Section Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <ScrollText size={20} className="text-[#F0B90B]" />

              <h2 className="text-xl font-semibold text-white">
                Activity History
              </h2>
            </div>

            <p className="mt-1 text-sm text-white/45">
              Recorded events across your treasury workspace.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-white/50">
            <Activity size={14} className="text-[#F0B90B]" />
            {events.length} records
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/35"
          />

          <input
            type="search"
            aria-label="Search audit logs"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setExpandedId(null)
            }}
            placeholder="Search events, agents or status..."
            className="w-full rounded-xl border border-white/10 bg-[#08090D] py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-[#F0B90B]/50"
          />
        </div>

        {/* Category Filters */}
        <div className="mb-7 flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => {
                setFilter(item)
                setExpandedId(null)
              }}
              className={`rounded-lg px-4 py-2 text-xs transition ${
                filter === item
                  ? 'bg-[#F0B90B] font-semibold text-black'
                  : 'border border-white/10 bg-white/[0.02] text-white/55 hover:border-[#F0B90B]/30 hover:text-white'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Empty State */}
        {filteredEvents.length === 0 && (
          <div className="flex flex-col items-center py-12 text-center">
            <FileSearch size={34} className="text-white/25" />

            <p className="mt-3 font-medium text-white/70">
              No matching activity
            </p>

            <p className="mt-1 text-sm text-white/40">
              Try another search or category.
            </p>

            <button
              onClick={() => {
                setSearch('')
                setFilter('All')
              }}
              className="mt-4 rounded-lg border border-white/10 px-4 py-2 text-sm text-[#F0B90B] transition hover:bg-white/5"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Activity Timeline */}
        <div className="space-y-3">
          <AnimatePresence initial={false}>
            {filteredEvents.map((event, index) => {
              const Icon = getIcon(event.category)
              const isExpanded = expandedId === event.id

              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 0.25,
                    delay: index * 0.04,
                  }}
                  className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#15161C] transition-colors hover:border-[#F0B90B]/25"
                >
                  {/* Event Row */}
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedId(isExpanded ? null : event.id)
                    }
                    className="flex w-full flex-col gap-4 p-4 text-left md:flex-row md:items-center md:justify-between"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F0B90B]/15 bg-[#F0B90B]/10 text-[#F0B90B]">
                        <Icon size={21} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-medium text-white">
                          {event.title}
                        </h3>

                        <p className="mt-1 text-sm leading-relaxed text-white/45">
                          {event.description}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-white/40">
                          <Bot size={13} />

                          <span>{event.actor}</span>

                          <span className="text-white/20">•</span>

                          <span>{event.category}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-4">
                      <div className="md:text-right">
                        <p className="text-sm text-white/70">
                          {event.date}
                        </p>

                        <p className="mt-1 text-xs text-white/40">
                          {event.time}
                        </p>
                      </div>

                      <span
                        className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs ${statusStyles[event.status]}`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${statusDots[event.status]}`}
                        />

                        {event.status}
                      </span>

                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        className="text-white/40"
                      >
                        <ChevronDown size={17} />
                      </motion.div>
                    </div>
                  </button>

                  {/* Expanded Event Details */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="mx-4 border-t border-white/[0.08] pb-4 pt-4">
                          <div className="mb-4 flex items-center gap-2 text-xs font-medium text-[#F0B90B]">
                            <Fingerprint size={15} />
                            Event Details
                          </div>

                          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                            <div>
                              <p className="text-xs text-white/40">
                                Event ID
                              </p>

                              <p className="mt-1 text-sm text-white/80">
                                AUD-{String(event.id).padStart(4, '0')}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs text-white/40">
                                Actor
                              </p>

                              <p className="mt-1 text-sm text-white/80">
                                {event.actor}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs text-white/40">
                                Category
                              </p>

                              <p className="mt-1 text-sm text-white/80">
                                {event.category}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs text-white/40">
                                Status
                              </p>

                              <p className="mt-1 text-sm text-white/80">
                                {event.status}
                              </p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
          <p className="text-xs text-white/40">
            Showing {filteredEvents.length} of {events.length} events
          </p>

          <span className="flex items-center gap-2 text-xs text-white/45">
            <ShieldCheck size={15} className="text-[#F0B90B]" />
            Activity Records
          </span>
        </div>
      </motion.section>
    </div>
  )
}

export default AuditPage