import { useState, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ShieldCheck,
  Plus,
  Shield,
  CircleCheck,
  CirclePause,
  X,
  Wallet,
  ArrowLeftRight,
  Lock,
  SlidersHorizontal,
  Activity,
  Fingerprint,
  Check,
  Power,
} from 'lucide-react'

type Policy = {
  id: number
  name: string
  description: string
  limit: number
  active: boolean
}

const initialPolicies: Policy[] = [
  {
    id: 1,
    name: 'Payment Limit',
    description: 'Controls the maximum amount per payment.',
    limit: 5000,
    active: true,
  },
  {
    id: 2,
    name: 'Treasury Allocation',
    description: 'Limits how much agents can allocate from the treasury.',
    limit: 10000,
    active: true,
  },
  {
    id: 3,
    name: 'Approval Threshold',
    description: 'Defines the amount above which approval is required.',
    limit: 2500,
    active: true,
  },
]

const policyIcons = [ArrowLeftRight, Wallet, Lock]

function PoliciesPage() {
  const [policies, setPolicies] = useState<Policy[]>(initialPolicies)
  const [showModal, setShowModal] = useState(false)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [limit, setLimit] = useState('')

  const activeCount = policies.filter((policy) => policy.active).length
  const pausedCount = policies.length - activeCount

  const enforcement = policies.length
    ? Math.round((activeCount / policies.length) * 100)
    : 0

  const createPolicy = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (
      !name.trim() ||
      !description.trim() ||
      !Number.isFinite(Number(limit)) ||
      Number(limit) <= 0
    ) {
      return
    }

    const newPolicy: Policy = {
      id: Date.now(),
      name: name.trim(),
      description: description.trim(),
      limit: Number(limit),
      active: true,
    }

    setPolicies((previous) => [...previous, newPolicy])
    setName('')
    setDescription('')
    setLimit('')
    setShowModal(false)
  }

  const togglePolicy = (id: number) => {
    setPolicies((previous) =>
      previous.map((policy) =>
        policy.id === id
          ? { ...policy, active: !policy.active }
          : policy
      )
    )
  }

  const stats = [
    {
      label: 'Total Policies',
      value: policies.length,
      icon: Shield,
    },
    {
      label: 'Active Policies',
      value: activeCount,
      icon: CircleCheck,
    },
    {
      label: 'Paused Policies',
      value: pausedCount,
      icon: CirclePause,
    },
  ]

  const circumference = 2 * Math.PI * 42

  return (
    <div className="min-h-screen px-5 py-7 md:px-8 lg:px-10">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 flex flex-wrap items-center justify-between gap-5"
      >
        <div>
          <div className="mb-3 flex items-center gap-2 text-[#F0B90B]">
            <ShieldCheck size={18} />

            <span className="text-xs font-medium uppercase tracking-[0.18em]">
              Governance
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Policies
          </h1>

          <p className="mt-2 text-sm text-white/50">
            Manage treasury rules and control agent spending.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 rounded-xl bg-[#F0B90B] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#ffd24a] active:scale-95"
        >
          <Plus size={18} />
          Create Policy
        </button>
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
              transition={{ delay: index * 0.08 }}
              className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-[#111217] p-5"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#F0B90B]/[0.04] blur-2xl" />

              <div className="relative flex items-center justify-between">
                <span className="text-sm text-white/50">
                  {stat.label}
                </span>

                <div className="rounded-xl border border-[#F0B90B]/10 bg-[#F0B90B]/10 p-2.5 text-[#F0B90B]">
                  <Icon size={20} />
                </div>
              </div>

              <p className="mt-3 text-3xl font-semibold text-white">
                {String(stat.value).padStart(2, '0')}
              </p>
            </motion.div>
          )
        })}
      </div>

      {/* Governance overview */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="relative mb-9 overflow-hidden rounded-2xl border border-[#F0B90B]/15 bg-[#111217] p-5 md:p-6"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(240,185,11,0.08),transparent_55%)]" />

        <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#F0B90B]/20 bg-[#F0B90B]/10 text-[#F0B90B]">
              <Fingerprint size={26} />
            </div>

            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="text-xs font-medium uppercase tracking-widest text-[#F0B90B]">
                  Governance status
                </span>
              </div>

              <h2 className="text-xl font-semibold text-white">
                Policy Enforcement
              </h2>

              <p className="mt-1 max-w-md text-sm leading-relaxed text-white/50">
                {pausedCount === 0
                  ? 'All configured policies are active and ready to govern treasury operations.'
                  : `${pausedCount} ${pausedCount === 1 ? 'policy is' : 'policies are'} currently paused.`}
              </p>

              <div className="mt-3 flex items-center gap-2 text-xs text-white/60">
                <Activity size={14} className="text-[#F0B90B]" />
                {activeCount} of {policies.length} policies active
              </div>
            </div>
          </div>

          {/* Animated circular indicator */}
          <div className="relative mx-auto h-28 w-28 shrink-0 sm:mx-0">
            <svg
              viewBox="0 0 100 100"
              className="h-full w-full -rotate-90"
            >
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="6"
              />

              <motion.circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="#F0B90B"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{
                  strokeDashoffset:
                    circumference * (1 - enforcement / 100),
                }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-semibold text-white">
                {enforcement}%
              </span>

              <span className="text-[10px] uppercase tracking-wider text-white/45">
                Active
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Policy section */}
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold text-white">
            Treasury Policies
          </h2>

          <p className="mt-1 text-sm text-white/45">
            Configure and manage your spending rules.
          </p>
        </div>

        <div className="hidden items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-white/50 sm:flex">
          <SlidersHorizontal size={14} />
          {policies.length} policies
        </div>
      </div>

      {/* Policy cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {policies.map((policy, index) => {
          const Icon = policyIcons[index % policyIcons.length]

          return (
            <motion.div
              layout
              key={policy.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#111217] p-5 transition-colors hover:border-[#F0B90B]/30"
            >
              {/* Card header */}
              <div className="mb-5 flex items-center justify-between gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#F0B90B]/15 bg-[#F0B90B]/10 text-[#F0B90B]">
                  <Icon size={23} />
                </div>

                <span
                  className={`flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium ${
                    policy.active
                      ? 'border-[#F0B90B]/20 bg-[#F0B90B]/10 text-[#F0B90B]'
                      : 'border-white/10 bg-white/5 text-white/45'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      policy.active
                        ? 'bg-[#F0B90B]'
                        : 'bg-white/40'
                    }`}
                  />

                  {policy.active ? 'Active' : 'Paused'}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-white">
                {policy.name}
              </h3>

              <p className="mb-5 mt-2 min-h-[42px] text-sm leading-relaxed text-white/50">
                {policy.description}
              </p>

              {/* Limit */}
              <div className="mt-auto rounded-xl border border-white/[0.06] bg-[#08090D]/60 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/45">
                    Amount limit
                  </span>

                  <Wallet size={15} className="text-white/35" />
                </div>

                <p className="mt-1 text-xl font-semibold tracking-tight text-[#F0B90B]">
                  ${policy.limit.toLocaleString('en-US', {
                    maximumFractionDigits: 2,
                  })}
                </p>
              </div>

              {/* Toggle action */}
              <button
                onClick={() => togglePolicy(policy.id)}
                className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm transition ${
                  policy.active
                    ? 'border-white/10 bg-white/[0.03] text-white/65 hover:border-[#F0B90B]/30 hover:text-[#F0B90B]'
                    : 'border-[#F0B90B]/20 bg-[#F0B90B]/10 text-[#F0B90B] hover:bg-[#F0B90B]/20'
                }`}
              >
                {policy.active ? (
                  <CirclePause size={16} />
                ) : (
                  <Power size={16} />
                )}

                {policy.active ? 'Pause Policy' : 'Activate Policy'}
              </button>
            </motion.div>
          )
        })}
      </div>

      {/* Create Policy Modal */}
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
              aria-labelledby="create-policy-title"
              initial={{ opacity: 0, scale: 0.96, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-white/10 bg-[#111217] p-6 shadow-2xl"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl border border-[#F0B90B]/15 bg-[#F0B90B]/10 p-3 text-[#F0B90B]">
                    <ShieldCheck size={23} />
                  </div>

                  <div>
                    <h2
                      id="create-policy-title"
                      className="text-xl font-semibold text-white"
                    >
                      Create Policy
                    </h2>

                    <p className="mt-1 text-xs text-white/45">
                      Add a new treasury rule
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setShowModal(false)}
                  aria-label="Close modal"
                  className="rounded-lg p-2 text-white/50 transition hover:bg-white/10 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={createPolicy} className="space-y-5">
                <div>
                  <label
                    htmlFor="policy-name"
                    className="mb-2 block text-sm text-white/70"
                  >
                    Policy Name
                  </label>

                  <input
                    id="policy-name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter policy name"
                    className="w-full rounded-xl border border-white/10 bg-[#08090D] px-4 py-3 text-sm text-white outline-none transition focus:border-[#F0B90B]/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="policy-description"
                    className="mb-2 block text-sm text-white/70"
                  >
                    Description
                  </label>

                  <textarea
                    id="policy-description"
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the policy"
                    rows={3}
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#08090D] px-4 py-3 text-sm text-white outline-none transition focus:border-[#F0B90B]/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="policy-limit"
                    className="mb-2 block text-sm text-white/70"
                  >
                    Amount Limit ($)
                  </label>

                  <input
                    id="policy-limit"
                    type="number"
                    min="0.01"
                    step="0.01"
                    required
                    value={limit}
                    onChange={(e) => setLimit(e.target.value)}
                    placeholder="Enter amount limit"
                    className="w-full rounded-xl border border-white/10 bg-[#08090D] px-4 py-3 text-sm text-white outline-none transition focus:border-[#F0B90B]/60"
                  />
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-[#F0B90B]/10 bg-[#F0B90B]/[0.05] px-3 py-3 text-xs text-white/55">
                  <Check size={16} className="shrink-0 text-[#F0B90B]" />
                  New policies will be created as active.
                </div>

                <div className="flex gap-3 pt-1">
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
                    Create Policy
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

export default PoliciesPage