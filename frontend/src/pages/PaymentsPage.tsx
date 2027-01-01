import { useState, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeftRight,
  Plus,
  Wallet,
  CircleCheck,
  Clock,
  X,
  ArrowUpRight,
  Activity,
  ChevronDown,
  ReceiptText,
  Send,
} from 'lucide-react'

type Payment = {
  id: number
  recipient: string
  amount: number
  purpose: string
  status: 'Completed' | 'Pending'
  date: string
}

type PaymentFilter = 'All' | 'Completed' | 'Pending'

const initialPayments: Payment[] = [
  {
    id: 1,
    recipient: 'Cloud Services',
    amount: 1200,
    purpose: 'Infrastructure payment',
    status: 'Completed',
    date: 'Dec 28, 2026',
  },
  {
    id: 2,
    recipient: 'Development Team',
    amount: 3500,
    purpose: 'Monthly compensation',
    status: 'Completed',
    date: 'Dec 27, 2026',
  },
  {
    id: 3,
    recipient: 'Research Partner',
    amount: 850,
    purpose: 'Research allocation',
    status: 'Pending',
    date: 'Dec 26, 2026',
  },
]

const filters: PaymentFilter[] = [
  'All',
  'Completed',
  'Pending',
]

const formatAmount = (amount: number) =>
  amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })

function PaymentsPage() {
  const [payments, setPayments] =
    useState<Payment[]>(initialPayments)

  const [showModal, setShowModal] = useState(false)

  const [filter, setFilter] =
    useState<PaymentFilter>('All')

  const [expandedId, setExpandedId] =
    useState<number | null>(null)

  const [recipient, setRecipient] = useState('')
  const [amount, setAmount] = useState('')
  const [purpose, setPurpose] = useState('')

  const filteredPayments = payments.filter(
    (payment) =>
      filter === 'All' || payment.status === filter
  )

  const completed = payments.filter(
    (payment) => payment.status === 'Completed'
  )

  const pending = payments.filter(
    (payment) => payment.status === 'Pending'
  )

  const totalPaid = completed.reduce(
    (total, payment) => total + payment.amount,
    0
  )

  const pendingAmount = pending.reduce(
    (total, payment) => total + payment.amount,
    0
  )

  const completionRate = payments.length
    ? Math.round(
        (completed.length / payments.length) * 100
      )
    : 0

  const circumference = 2 * Math.PI * 42

  const createPayment = (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault()

    const paymentAmount = Number(amount)

    if (
      !recipient.trim() ||
      !purpose.trim() ||
      !Number.isFinite(paymentAmount) ||
      paymentAmount <= 0
    ) {
      return
    }

    const newPayment: Payment = {
      id: Date.now(),
      recipient: recipient.trim(),
      amount: paymentAmount,
      purpose: purpose.trim(),
      status: 'Pending',
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    }

    setPayments((previous) => [
      newPayment,
      ...previous,
    ])

    setRecipient('')
    setAmount('')
    setPurpose('')
    setFilter('All')
    setExpandedId(null)
    setShowModal(false)
  }

  const stats = [
    {
      label: 'Total Paid',
      value: `$${totalPaid.toLocaleString('en-US')}`,
      icon: Wallet,
    },
    {
      label: 'Completed',
      value: String(completed.length).padStart(2, '0'),
      icon: CircleCheck,
    },
    {
      label: 'Pending',
      value: String(pending.length).padStart(2, '0'),
      icon: Clock,
    },
  ]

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
            <ArrowLeftRight size={18} />

            <span className="text-xs font-medium uppercase tracking-[0.18em]">
              Transactions
            </span>
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Payments
          </h1>

          <p className="mt-2 text-sm text-white/50">
            Monitor and manage treasury payment requests.
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 rounded-xl bg-[#F0B90B] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#ffd24a]"
        >
          <Plus size={18} />
          New Payment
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
              transition={{ delay: index * 0.08 }}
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

              <p className="mt-3 text-3xl font-semibold tracking-tight text-white">
                {stat.value}
              </p>
            </motion.div>
          )
        })}
      </div>

      {/* Payment Activity Overview */}
      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="relative mb-8 overflow-hidden rounded-2xl border border-[#F0B90B]/15 bg-[#111217] p-5 md:p-6"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(240,185,11,0.08),transparent_55%)]" />

        <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">

          {/* Overview Information */}
          <div>
            <div className="mb-3 flex items-center gap-2 text-[#F0B90B]">
              <Activity size={17} />

              <span className="text-xs font-medium uppercase tracking-[0.16em]">
                Payment Overview
              </span>
            </div>

            <h2 className="text-xl font-semibold text-white">
              Payment Activity
            </h2>

            <p className="mt-2 max-w-md text-sm leading-relaxed text-white/50">
              Track completed transactions and monitor
              pending treasury payment requests.
            </p>

            <div className="mt-5 flex flex-wrap gap-6">
              <div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#F0B90B]" />

                  <span className="text-xs text-white/50">
                    Completed
                  </span>
                </div>

                <p className="mt-1 text-lg font-semibold text-white">
                  ${formatAmount(totalPaid)}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-white/30" />

                  <span className="text-xs text-white/50">
                    Pending
                  </span>
                </div>

                <p className="mt-1 text-lg font-semibold text-white">
                  ${formatAmount(pendingAmount)}
                </p>
              </div>
            </div>
          </div>

          {/* Animated Completion Ring */}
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
                initial={{
                  strokeDashoffset: circumference,
                }}
                animate={{
                  strokeDashoffset:
                    circumference *
                    (1 - completionRate / 100),
                }}
                transition={{
                  duration: 0.9,
                  ease: 'easeOut',
                }}
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-semibold text-white">
                {completionRate}%
              </span>

              <span className="text-[10px] uppercase tracking-wider text-white/45">
                Completed
              </span>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Payment History */}
      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="rounded-2xl border border-white/[0.08] bg-[#111217] p-5 md:p-6"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <ReceiptText
                size={20}
                className="text-[#F0B90B]"
              />

              <h2 className="text-xl font-semibold text-white">
                Payment History
              </h2>
            </div>

            <p className="mt-1 text-sm text-white/45">
              View and manage treasury transactions.
            </p>
          </div>

          {/* Filters */}
          <div className="flex gap-1 rounded-xl border border-white/[0.08] bg-[#08090D] p-1">
            {filters.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setFilter(item)
                  setExpandedId(null)
                }}
                className={`rounded-lg px-3 py-2 text-xs transition-all ${
                  filter === item
                    ? 'bg-[#F0B90B] font-semibold text-black'
                    : 'text-white/50 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Payment List */}
        <div className="space-y-3">
          {filteredPayments.length === 0 && (
            <div className="flex flex-col items-center py-10 text-white/40">
              <ReceiptText size={30} />

              <p className="mt-3 text-sm">
                No payments found.
              </p>
            </div>
          )}

          <AnimatePresence mode="popLayout">
            {filteredPayments.map((payment, index) => {
              const isExpanded =
                expandedId === payment.id

              return (
                <motion.div
                  layout
                  key={payment.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: 0.25,
                    delay: index * 0.04,
                  }}
                  className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#15161C] transition-colors hover:border-[#F0B90B]/25"
                >
                  {/* Payment Row */}
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedId(
                        isExpanded ? null : payment.id
                      )
                    }
                    className="flex w-full flex-wrap items-center justify-between gap-4 p-4 text-left md:flex-nowrap"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F0B90B]/15 bg-[#F0B90B]/10 text-[#F0B90B]">
                        <ArrowUpRight size={21} />
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate font-medium text-white">
                          {payment.recipient}
                        </h3>

                        <p className="mt-1 text-xs text-white/45">
                          {payment.purpose}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-semibold text-white">
                          ${formatAmount(payment.amount)}
                        </p>

                        <p className="mt-1 text-xs text-white/40">
                          {payment.date}
                        </p>
                      </div>

                      <span
                        className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs ${
                          payment.status === 'Completed'
                            ? 'border-[#F0B90B]/20 bg-[#F0B90B]/10 text-[#F0B90B]'
                            : 'border-white/10 bg-white/5 text-white/60'
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            payment.status === 'Completed'
                              ? 'bg-[#F0B90B]'
                              : 'bg-white/40'
                          }`}
                        />

                        {payment.status}
                      </span>

                      <motion.div
                        animate={{
                          rotate: isExpanded ? 180 : 0,
                        }}
                        className="text-white/40"
                      >
                        <ChevronDown size={17} />
                      </motion.div>
                    </div>
                  </button>

                  {/* Expandable Details */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: 'auto',
                          opacity: 1,
                        }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="mx-4 border-t border-white/[0.08] pb-4 pt-4">
                          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                            <div>
                              <p className="text-xs text-white/40">
                                Payment ID
                              </p>

                              <p className="mt-1 text-sm text-white/80">
                                PAY-{payment.id}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs text-white/40">
                                Recipient
                              </p>

                              <p className="mt-1 text-sm text-white/80">
                                {payment.recipient}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs text-white/40">
                                Status
                              </p>

                              <p className="mt-1 text-sm text-[#F0B90B]">
                                {payment.status}
                              </p>
                            </div>
                          </div>

                          <div className="mt-4">
                            <p className="text-xs text-white/40">
                              Payment Purpose
                            </p>

                            <p className="mt-1 text-sm text-white/70">
                              {payment.purpose}
                            </p>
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
      </motion.section>

      {/* New Payment Modal */}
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
              aria-labelledby="payment-title"
              initial={{
                opacity: 0,
                scale: 0.96,
                y: 20,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.96,
                y: 20,
              }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-white/10 bg-[#111217] p-6 shadow-2xl"
            >
              {/* Modal Header */}
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl border border-[#F0B90B]/15 bg-[#F0B90B]/10 p-3 text-[#F0B90B]">
                    <Send size={23} />
                  </div>

                  <div>
                    <h2
                      id="payment-title"
                      className="text-xl font-semibold text-white"
                    >
                      New Payment
                    </h2>

                    <p className="mt-1 text-xs text-white/45">
                      Create a treasury payment request
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  aria-label="Close modal"
                  className="rounded-lg p-2 text-white/50 transition hover:bg-white/10 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Payment Form */}
              <form
                onSubmit={createPayment}
                className="space-y-5"
              >
                <div>
                  <label
                    htmlFor="recipient"
                    className="mb-2 block text-sm text-white/70"
                  >
                    Recipient
                  </label>

                  <input
                    id="recipient"
                    required
                    value={recipient}
                    onChange={(e) =>
                      setRecipient(e.target.value)
                    }
                    placeholder="Enter recipient name"
                    className="w-full rounded-xl border border-white/10 bg-[#08090D] px-4 py-3 text-sm text-white outline-none transition focus:border-[#F0B90B]/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="amount"
                    className="mb-2 block text-sm text-white/70"
                  >
                    Amount ($)
                  </label>

                  <input
                    id="amount"
                    type="number"
                    min="0.01"
                    step="0.01"
                    required
                    value={amount}
                    onChange={(e) =>
                      setAmount(e.target.value)
                    }
                    placeholder="Enter payment amount"
                    className="w-full rounded-xl border border-white/10 bg-[#08090D] px-4 py-3 text-sm text-white outline-none transition focus:border-[#F0B90B]/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="purpose"
                    className="mb-2 block text-sm text-white/70"
                  >
                    Payment Purpose
                  </label>

                  <textarea
                    id="purpose"
                    required
                    value={purpose}
                    onChange={(e) =>
                      setPurpose(e.target.value)
                    }
                    placeholder="Describe the payment"
                    rows={3}
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#08090D] px-4 py-3 text-sm text-white outline-none transition focus:border-[#F0B90B]/60"
                  />
                </div>

                {/* Request Notice */}
                <div className="flex items-start gap-2 rounded-xl border border-[#F0B90B]/10 bg-[#F0B90B]/[0.05] p-3">
                  <Clock
                    size={16}
                    className="mt-0.5 shrink-0 text-[#F0B90B]"
                  />

                  <p className="text-xs leading-relaxed text-white/55">
                    New payment requests will be created
                    with a pending status.
                  </p>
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
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#F0B90B] px-4 py-3 text-sm font-semibold text-black transition hover:bg-[#ffd24a]"
                  >
                    <Send size={15} />
                    Request Payment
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

export default PaymentsPage