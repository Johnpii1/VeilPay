import { useState } from 'react'
import type { FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Bot,
  Plus,
  Activity,
  ShieldCheck,
  Wallet,
  Zap,
  CircleCheck,
  X,
  ArrowUpRight,
  Cpu,
  Sparkles,
  Layers3,
  Pause,
  Play,
  BarChart3,
} from 'lucide-react'

const agentTypes = {
  Treasury: Wallet,
  Payment: Zap,
  Policy: ShieldCheck,
}

type AgentType = keyof typeof agentTypes

type Agent = {
  id: string
  name: string
  description: string
  type: AgentType
  status: 'Active' | 'Paused'
  transactions: number
}

const initialAgents: Agent[] = [
  {
    id: 'treasury-agent',
    name: 'Treasury Agent',
    description: 'Manages treasury allocation and fund distribution.',
    type: 'Treasury',
    status: 'Active',
    transactions: 24,
  },
  {
    id: 'payment-agent',
    name: 'Payment Agent',
    description: 'Processes payments within approved policies.',
    type: 'Payment',
    status: 'Active',
    transactions: 18,
  },
  {
    id: 'policy-agent',
    name: 'Policy Agent',
    description: 'Validates transactions against treasury rules.',
    type: 'Policy',
    status: 'Active',
    transactions: 12,
  },
]

const typeColors: Record<AgentType, string> = {
  Treasury: '#F0B90B',
  Payment: '#B47D25',
  Policy: '#E9D79A',
}

const agentTypeList: AgentType[] = [
  'Treasury',
  'Payment',
  'Policy',
]

function AgentsPage() {
  const [agents, setAgents] = useState<Agent[]>(initialAgents)
  const [showModal, setShowModal] = useState(false)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [type, setType] = useState<AgentType>('Treasury')

  const activeAgents = agents.filter(
    (agent) => agent.status === 'Active'
  ).length

  const pausedAgents = agents.filter(
    (agent) => agent.status === 'Paused'
  ).length

  const totalTransactions = agents.reduce(
    (total, agent) => total + agent.transactions,
    0
  )

  const activePercentage = agents.length
    ? Math.round((activeAgents / agents.length) * 100)
    : 0

  const distribution = agentTypeList.map((agentType) => ({
    type: agentType,
    count: agents.filter((agent) => agent.type === agentType).length,
    color: typeColors[agentType],
  }))

  const circumference = 2 * Math.PI * 78

  let accumulatedOffset = 0

  const chartSegments = distribution.map((item) => {
    const fraction = agents.length
      ? item.count / agents.length
      : 0

    const length = fraction * circumference
    const offset = accumulatedOffset

    accumulatedOffset += length

    return {
      ...item,
      length,
      offset,
    }
  })

  const createAgent = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!name.trim() || !description.trim()) return

    const newAgent: Agent = {
      id: crypto.randomUUID(),
      name: name.trim(),
      description: description.trim(),
      type,
      status: 'Active',
      transactions: 0,
    }

    setAgents((previous) => [...previous, newAgent])

    setName('')
    setDescription('')
    setType('Treasury')
    setShowModal(false)
  }

  const toggleAgent = (id: string) => {
    setAgents((previous) =>
      previous.map((agent) =>
        agent.id === id
          ? {
              ...agent,
              status: agent.status === 'Active' ? 'Paused' : 'Active',
            }
          : agent
      )
    )
  }

  return (
    <div className="box-border min-h-screen w-full min-w-0 max-w-full px-4 pb-20 pt-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1600px] space-y-8 text-white">

        {/* Page Header */}
        <motion.header
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap items-center justify-between gap-5"
        >
          <div>
            <div className="mb-3 flex items-center gap-2 text-[#F0B90B]">
              <Bot size={18} />
              <span className="text-sm font-medium">
                Agent workspace
              </span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
              AI Agents
            </h1>

            <p className="mt-2 text-sm text-zinc-400">
              Manage and monitor your autonomous treasury agents.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowModal(true)}
            className="group flex items-center justify-center gap-2 rounded-xl bg-[#F0B90B] px-5 py-3 text-sm font-semibold text-black shadow-[0_0_25px_rgba(240,185,11,0.15)] transition hover:bg-[#ffd24a]"
          >
            <Plus
              size={19}
              className="transition-transform duration-300 group-hover:rotate-90"
            />
            Create Agent
          </button>
        </motion.header>

        {/* Main Agent Analytics */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative overflow-hidden rounded-3xl border border-[#F0B90B]/20 bg-gradient-to-br from-[#211C0E] via-[#121318] to-[#0D0E12]"
        >
          {/* Background lighting */}
          <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-[#F0B90B]/10 blur-[100px]" />

          <div className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-[#F0B90B]/5 blur-[90px]" />

          {/* Section Heading */}
          <div className="relative flex flex-wrap items-center justify-between gap-4 border-b border-white/5 p-5 sm:p-6">
            <div>
              <div className="mb-2 flex items-center gap-2 text-[#F0B90B]">
                <Sparkles size={15} />
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
                  Pactora Intelligence
                </span>
              </div>

              <h2 className="text-xl font-semibold md:text-2xl">
                Agent Network
              </h2>

              <p className="mt-1 text-sm text-zinc-400">
                Monitor your agent ecosystem in real time.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-[#F0B90B]/20 bg-[#F0B90B]/10 px-4 py-2 text-xs font-medium text-[#F0B90B]">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F0B90B] opacity-40" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#F0B90B]" />
              </span>

              {activeAgents} agents active
            </div>
          </div>

          {/* Circular Chart and Analytics */}
          <div className="relative grid grid-cols-1 items-center gap-6 p-5 sm:p-6 xl:grid-cols-[1fr_1fr]">

            {/* Circular Chart */}
            <div className="flex flex-col items-center justify-center">
              <div className="relative flex aspect-square w-full max-w-[280px] items-center justify-center">

                {/* Outer ambient glow */}
                <div className="pointer-events-none absolute inset-8 rounded-full bg-[#F0B90B]/10 blur-3xl" />

                <svg
                  viewBox="0 0 200 200"
                  className="relative h-full w-full"
                  role="img"
                  aria-label="Agent distribution by type"
                >
                  <defs>
                    <filter
                      id="agent-ring-glow"
                      x="-30%"
                      y="-30%"
                      width="160%"
                      height="160%"
                    >
                      <feGaussianBlur stdDeviation="3" />
                    </filter>

                    <radialGradient id="agent-ring-center">
                      <stop
                        offset="0%"
                        stopColor="#F0B90B"
                        stopOpacity="0.12"
                      />
                      <stop
                        offset="100%"
                        stopColor="#F0B90B"
                        stopOpacity="0"
                      />
                    </radialGradient>
                  </defs>

                  {/* Decorative outer orbit */}
                  <circle
                    cx="100"
                    cy="100"
                    r="96"
                    fill="none"
                    stroke="#F0B90B"
                    strokeOpacity="0.2"
                    strokeWidth="0.7"
                    strokeDasharray="2 5"
                  />

                  {/* Background ring */}
                  <circle
                    cx="100"
                    cy="100"
                    r="78"
                    fill="none"
                    stroke="#26262D"
                    strokeWidth="16"
                  />

                  {/* Animated distribution segments */}
                  {chartSegments.map((segment, index) => {
                    if (segment.count === 0) return null

                    const gap = agents.length > 1 ? 4 : 0

                    return (
                      <motion.circle
                        key={segment.type}
                        cx="100"
                        cy="100"
                        r="78"
                        fill="none"
                        stroke={segment.color}
                        strokeWidth="16"
                        strokeLinecap="round"
                        strokeDasharray={`${Math.max(
                          0,
                          segment.length - gap
                        )} ${circumference}`}
                        strokeDashoffset={-segment.offset}
                        transform="rotate(-90 100 100)"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{
                          duration: 0.7,
                          delay: index * 0.15,
                        }}
                        style={{
                          filter: `drop-shadow(0 0 5px ${segment.color}55)`,
                        }}
                      />
                    )
                  })}

                  {/* Inner circular detail */}
                  <circle
                    cx="100"
                    cy="100"
                    r="62"
                    fill="url(#agent-ring-center)"
                  />

                  <circle
                    cx="100"
                    cy="100"
                    r="59"
                    fill="none"
                    stroke="#F0B90B"
                    strokeOpacity="0.12"
                    strokeWidth="1"
                  />
                </svg>

                {/* Chart Center */}
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <Bot
                    size={23}
                    className="mb-1 text-[#F0B90B]"
                  />

                  <motion.span
                    key={agents.length}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-5xl font-semibold tracking-tight text-white"
                  >
                    {String(agents.length).padStart(2, '0')}
                  </motion.span>

                  <span className="mt-1 text-xs text-zinc-400">
                    Total Agents
                  </span>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2 text-xs text-zinc-400">
                <BarChart3 size={15} className="text-[#F0B90B]" />
                Agent type distribution
              </div>
            </div>

            {/* Right Analytics */}
            <div className="min-w-0 space-y-5">

              {/* Distribution Legend */}
              <div>
                <h3 className="mb-4 text-sm font-semibold text-zinc-200">
                  Agent Distribution
                </h3>

                <div className="space-y-3">
                  {distribution.map((item) => {
                    const Icon = agentTypes[item.type]

                    const percentage = agents.length
                      ? Math.round((item.count / agents.length) * 100)
                      : 0

                    return (
                      <div key={item.type}>
                        <div className="mb-2 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <div
                              className="flex h-8 w-8 items-center justify-center rounded-lg"
                              style={{
                                backgroundColor: `${item.color}18`,
                                color: item.color,
                              }}
                            >
                              <Icon size={16} />
                            </div>

                            <span className="text-sm text-zinc-300">
                              {item.type}
                            </span>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="text-sm font-semibold">
                              {item.count}
                            </span>

                            <span className="w-10 text-right text-xs text-zinc-500">
                              {percentage}%
                            </span>
                          </div>
                        </div>

                        <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${percentage}%` }}
                            transition={{ duration: 0.6 }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: item.color }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Status Summary */}
              <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
                <div className="rounded-xl border border-[#F0B90B]/15 bg-[#F0B90B]/5 p-4">
                  <div className="mb-2 flex items-center gap-2 text-[#F0B90B]">
                    <Activity size={17} />
                    <span className="text-xs">Active</span>
                  </div>

                  <p className="text-2xl font-semibold">
                    {String(activeAgents).padStart(2, '0')}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="mb-2 flex items-center gap-2 text-zinc-400">
                    <Pause size={16} />
                    <span className="text-xs">Paused</span>
                  </div>

                  <p className="text-2xl font-semibold">
                    {String(pausedAgents).padStart(2, '0')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Compact Circular Metrics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

          {/* Network Activity */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-5 rounded-2xl border border-white/10 bg-[#111217] p-5"
          >
            <div className="relative h-24 w-24 shrink-0">
              <svg
                viewBox="0 0 100 100"
                className="h-full w-full"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="39"
                  fill="none"
                  stroke="#29292F"
                  strokeWidth="8"
                />

                <motion.circle
                  cx="50"
                  cy="50"
                  r="39"
                  fill="none"
                  stroke="#F0B90B"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 39}
                  initial={{ strokeDashoffset: 2 * Math.PI * 39 }}
                  animate={{
                    strokeDashoffset:
                      2 * Math.PI * 39 * (1 - activePercentage / 100),
                  }}
                  transition={{ duration: 0.8 }}
                  transform="rotate(-90 50 50)"
                  style={{
                    filter: 'drop-shadow(0 0 4px #F0B90B55)',
                  }}
                />
              </svg>

              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-semibold text-[#F0B90B]">
                  {activePercentage}%
                </span>
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center gap-2 text-[#F0B90B]">
                <Activity size={17} />
                <span className="text-xs uppercase tracking-wider">
                  Network
                </span>
              </div>

              <h3 className="text-lg font-semibold">
                Agent Activity
              </h3>

              <p className="mt-1 text-sm text-zinc-400">
                {activeAgents} of {agents.length} agents active
              </p>
            </div>
          </motion.div>

          {/* Transaction Metric */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-5 rounded-2xl border border-white/10 bg-[#111217] p-5"
          >
            <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
              <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 h-full w-full"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="42"
                  fill="none"
                  stroke="#F0B90B"
                  strokeOpacity="0.25"
                  strokeWidth="1"
                  strokeDasharray="3 4"
                />

                <circle
                  cx="50"
                  cy="50"
                  r="33"
                  fill="#F0B90B"
                  fillOpacity="0.08"
                  stroke="#F0B90B"
                  strokeOpacity="0.35"
                  strokeWidth="5"
                />
              </svg>

              <CircleCheck
                size={28}
                className="text-[#F0B90B]"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center gap-2 text-[#F0B90B]">
                <CircleCheck size={17} />
                <span className="text-xs uppercase tracking-wider">
                  Processing
                </span>
              </div>

              <h3 className="text-3xl font-semibold">
                {totalTransactions}
              </h3>

              <p className="mt-1 text-sm text-zinc-400">
                Total transactions processed
              </p>
            </div>
          </motion.div>
        </div>

        {/* Agent Management */}
        <section className="min-w-0">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <Layers3 size={20} className="text-[#F0B90B]" />
                <h2 className="text-xl font-semibold">
                  Your Agents
                </h2>
              </div>

              <p className="mt-1 text-sm text-zinc-400">
                Manage your configured AI agents.
              </p>
            </div>

            <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-zinc-400">
              {agents.length} agents
            </span>
          </div>

          {/* Agent Cards */}
          <div className="grid min-w-0 grid-cols-1 gap-5 lg:grid-cols-2 2xl:grid-cols-3">
            <AnimatePresence>
              {agents.map((agent, index) => {
                const Icon = agentTypes[agent.type]

                return (
                  <motion.div
                    key={agent.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: index * 0.05,
                    }}
                    className="group relative min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-[#111217] p-5 transition-all duration-300 hover:border-[#F0B90B]/35"
                  >
                    <div className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-[#F0B90B]/5 blur-3xl" />

                    <div className="relative">
                      <div className="mb-5 flex items-center justify-between gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#F0B90B]/20 bg-[#F0B90B]/10 text-[#F0B90B]">
                          <Icon size={24} />
                        </div>

                        <span
                          className={`flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${
                            agent.status === 'Active'
                              ? 'border-[#F0B90B]/20 bg-[#F0B90B]/10 text-[#F0B90B]'
                              : 'border-white/10 bg-white/5 text-zinc-400'
                          }`}
                        >
                          <span
                            className={`h-2 w-2 rounded-full ${
                              agent.status === 'Active'
                                ? 'bg-[#F0B90B] shadow-[0_0_8px_#F0B90B]'
                                : 'bg-zinc-500'
                            }`}
                          />
                          {agent.status}
                        </span>
                      </div>

                      <h3 className="break-words text-lg font-semibold">
                        {agent.name}
                      </h3>

                      <p className="mt-2 min-h-[44px] break-words text-sm leading-relaxed text-zinc-400">
                        {agent.description}
                      </p>

                      <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-white/5 bg-black/20 p-3">
                        <div>
                          <p className="text-xs text-zinc-500">
                            Agent type
                          </p>
                          <p className="mt-1 text-sm font-medium">
                            {agent.type}
                          </p>
                        </div>

                        <div className="border-l border-white/10 pl-3">
                          <p className="text-xs text-zinc-500">
                            Transactions
                          </p>
                          <p className="mt-1 text-sm font-medium">
                            {agent.transactions}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleAgent(agent.id)}
                        className="mt-4 flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-zinc-300 transition hover:border-[#F0B90B]/30 hover:bg-[#F0B90B]/10 hover:text-[#F0B90B]"
                      >
                        <span className="flex items-center gap-2">
                          {agent.status === 'Active' ? (
                            <Pause size={15} />
                          ) : (
                            <Play size={15} />
                          )}

                          {agent.status === 'Active'
                            ? 'Pause agent'
                            : 'Activate agent'}
                        </span>

                        <ArrowUpRight size={16} />
                      </button>
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        </section>
      </div>

      {/* Create Agent Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowModal(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="create-agent-title"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-[#F0B90B]/20 bg-[#111217] p-6 shadow-[0_0_60px_rgba(0,0,0,0.5)]"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl border border-[#F0B90B]/20 bg-[#F0B90B]/10 p-3 text-[#F0B90B]">
                    <Cpu size={24} />
                  </div>

                  <div>
                    <h2
                      id="create-agent-title"
                      className="text-xl font-semibold text-white"
                    >
                      Create Agent
                    </h2>

                    <p className="text-xs text-zinc-400">
                      Configure a new AI agent
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  aria-label="Close modal"
                  className="rounded-lg p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={createAgent} className="space-y-5">
                <div>
                  <label
                    htmlFor="agent-name"
                    className="mb-2 block text-sm text-zinc-300"
                  >
                    Agent Name
                  </label>

                  <input
                    id="agent-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter agent name"
                    className="w-full rounded-xl border border-white/10 bg-[#08090D] px-4 py-3 text-white outline-none transition focus:border-[#F0B90B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="agent-description"
                    className="mb-2 block text-sm text-zinc-300"
                  >
                    Agent Description
                  </label>

                  <textarea
                    id="agent-description"
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the agent's purpose"
                    rows={3}
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#08090D] px-4 py-3 text-white outline-none transition focus:border-[#F0B90B]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="agent-type"
                    className="mb-2 block text-sm text-zinc-300"
                  >
                    Agent Type
                  </label>

                  <select
                    id="agent-type"
                    value={type}
                    onChange={(e) =>
                      setType(e.target.value as AgentType)
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#08090D] px-4 py-3 text-white outline-none transition focus:border-[#F0B90B]"
                  >
                    <option value="Treasury">Treasury Agent</option>
                    <option value="Payment">Payment Agent</option>
                    <option value="Policy">Policy Agent</option>
                  </select>
                </div>

                <div className="flex gap-3 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 rounded-xl border border-white/10 px-4 py-3 text-sm text-white transition hover:bg-white/5"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="flex-1 rounded-xl bg-[#F0B90B] px-4 py-3 text-sm font-semibold text-black transition hover:bg-[#ffd24a]"
                  >
                    Create Agent
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default AgentsPage