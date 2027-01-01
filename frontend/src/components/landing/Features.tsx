import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  Landmark,
  Bot,
  ShieldCheck,
  LockKeyhole,
  Activity,
  ScrollText,
  Wallet,
  Check,
  CircleDollarSign,
  Play,
  Pause,
  RotateCcw,
  ArrowRight,
  Zap,
  Radio,
} from 'lucide-react'

import pactoraLogo from '../../assets/pactora-logo.png'

const features = [
  {
    title: 'AI Agent Management',
    description:
      'Register AI agents and control their access to treasury funds.',
    icon: Bot,
  },
  {
    title: 'Smart Spending Policies',
    description:
      'Define spending limits, approved recipients, and payment rules.',
    icon: ShieldCheck,
  },
  {
    title: 'Confidential Computation',
    description:
      'Evaluate encrypted financial policies using FHE.',
    icon: LockKeyhole,
  },
  {
    title: 'Payment Monitoring',
    description:
      'Track agent requests and their approval status.',
    icon: Activity,
  },
  {
    title: 'Treasury Audit Trail',
    description:
      'Review payment decisions and treasury transaction history.',
    icon: ScrollText,
  },
]

const transactions = [
  {
    agent: 'Research Agent',
    amount: 250,
    recipient: 'Data API',
  },
  {
    agent: 'Finance Agent',
    amount: 180,
    recipient: 'Cloud Services',
  },
  {
    agent: 'Operations Agent',
    amount: 320,
    recipient: 'Compute Provider',
  },
  {
    agent: 'Research Agent',
    amount: 150,
    recipient: 'Analytics API',
  },
]

const INITIAL_BALANCE = 125480
const STEP_DURATION = 3000

const formatMoney = (value: number) =>
  value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })

function TreasuryDashboard() {
  const reducedMotion = useReducedMotion()

  const [running, setRunning] = useState(false)
  const [started, setStarted] = useState(false)
  const [step, setStep] = useState(0)

  const completed = Math.floor(step / 3)
  const phase = step % 3

  const transaction =
    transactions[completed % transactions.length]

  const cycleTotal = transactions.reduce(
    (total, item) => total + item.amount,
    0
  )

  const totalSpent =
    Math.floor(completed / transactions.length) * cycleTotal +
    transactions
      .slice(0, completed % transactions.length)
      .reduce((total, item) => total + item.amount, 0)

  const balance = Math.max(0, INITIAL_BALANCE - totalSpent)

  const status = [
    'Request received',
    'Verifying policy',
    'Payment approved',
  ][phase]

  useEffect(() => {
    if (!running) return

    const timer = window.setInterval(() => {
      setStep((previous) => previous + 1)
    }, STEP_DURATION)

    return () => window.clearInterval(timer)
  }, [running])

  const resetSimulation = () => {
    setRunning(false)
    setStarted(false)
    setStep(0)
  }

  return (
    <div className="relative overflow-hidden rounded-[24px] border border-[#F0B90B]/25 bg-[#101113] shadow-[0_0_60px_rgba(240,185,11,0.08)]">

      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(240,185,11,0.12),transparent_60%)]" />

      <div className="relative p-4 sm:p-5">

        {/* Dashboard header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F0B90B]/20 bg-[#F0B90B]/10">
              <Landmark
                size={21}
                className="text-[#F0B90B]"
              />
            </div>

            <div>
              <h3 className="text-base font-semibold text-white">
                Pactora Treasury
              </h3>

              <p className="text-[11px] text-white/45">
                Treasury workspace
              </p>
            </div>

          </div>

          {/* Live indicator */}
          <div className="flex items-center gap-2 rounded-full border border-[#F0B90B]/20 bg-[#F0B90B]/5 px-3 py-1.5">

            <span className="relative flex h-2 w-2">

              {running && !reducedMotion && (
                <span className="absolute h-full w-full animate-ping rounded-full bg-[#F0B90B] opacity-60" />
              )}

              <span
                className={`relative h-2 w-2 rounded-full ${
                  running
                    ? 'bg-[#F0B90B]'
                    : 'bg-white/30'
                }`}
              />

            </span>

            <span className="text-[10px] font-medium uppercase tracking-wider text-[#F0B90B]">
              {running ? 'Live' : started ? 'Paused' : 'Ready'}
            </span>

          </div>

        </div>

        {/* Treasury balance */}
        <div className="py-5">

          <div className="flex items-center gap-2 text-xs text-white/50">

            <Wallet size={15} />

            Treasury balance

            <LockKeyhole
              size={12}
              className="text-[#F0B90B]"
            />

          </div>

          <motion.div
            key={balance}
            initial={
              reducedMotion
                ? false
                : { opacity: 0.6 }
            }
            animate={{ opacity: 1 }}
            className="mt-1 flex items-baseline gap-2"
          >

            <span className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              ${formatMoney(balance)}
            </span>

            <span className="text-xs text-[#F0B90B]">
              USDT
            </span>

          </motion.div>

        </div>

        {/* Fund allocation */}
        <div className="rounded-xl border border-white/10 bg-black/20 p-3">

          <div className="mb-3 flex items-center justify-between">

            <span className="text-xs font-medium text-white">
              Fund allocation
            </span>

            <CircleDollarSign
              size={16}
              className="text-[#F0B90B]"
            />

          </div>

          <div className="flex h-2 overflow-hidden rounded-full bg-white/5">

            <div className="w-[65%] bg-[#F0B90B]" />

            <div className="w-[25%] bg-[#A67C16]" />

            <div className="w-[10%] bg-[#514321]" />

          </div>

          <div className="mt-3 flex flex-wrap justify-between gap-2 text-[10px] text-white/50">

            <span>65% Available</span>

            <span>25% Allocated</span>

            <span>10% Reserved</span>

          </div>

        </div>

        {/* Simulation controls */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#F0B90B]/20 bg-[#F0B90B]/[0.05] p-3">

          <div className="flex items-center gap-2">

            <Radio
              size={18}
              className="text-[#F0B90B]"
            />

            <div>

              <p className="text-xs font-semibold text-white">

                {running
                  ? 'Simulation running'
                  : started
                    ? 'Simulation paused'
                    : 'Live treasury demo'}

              </p>

              <p className="text-[10px] text-white/45">

                {running
                  ? 'Processing agent requests'
                  : 'Explore payment flow'}

              </p>

            </div>

          </div>

          <div className="flex items-center gap-2">

            <button
              type="button"
              onClick={() => {
                setStarted(true)
                setRunning(!running)
              }}
              className="flex items-center gap-1.5 rounded-lg bg-[#F0B90B] px-3 py-2 text-xs font-semibold text-black transition hover:bg-[#FFD34D]"
            >

              {running ? (
                <Pause size={13} />
              ) : (
                <Play size={13} />
              )}

              {running
                ? 'Pause'
                : started
                  ? 'Resume'
                  : 'Start'}

            </button>

            {started && (

              <button
                type="button"
                aria-label="Reset simulation"
                onClick={resetSimulation}
                className="rounded-lg border border-white/10 p-2 text-white/60 transition hover:text-white"
              >
                <RotateCcw size={14} />
              </button>

            )}

          </div>

        </div>

        {/* Agent payment activity */}
        <div className="mt-4 rounded-xl border border-white/10 bg-black/20 p-3">

          <div className="mb-3 flex items-center justify-between">

            <span className="text-xs font-medium text-white">
              Agent payment activity
            </span>

            <Activity
              size={15}
              className="text-[#F0B90B]"
            />

          </div>

          {!started ? (

            <div className="flex items-center gap-3 rounded-lg border border-dashed border-white/15 p-3">

              <Bot
                size={22}
                className="text-[#F0B90B]"
              />

              <p className="text-xs text-white/45">
                Start the demo to see agent payments.
              </p>

            </div>

          ) : (

            <motion.div
              key={completed}
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, y: 5 }
              }
              animate={{ opacity: 1, y: 0 }}
            >

              <div className="flex items-center justify-between gap-2">

                <div className="flex items-center gap-2">

                  <div className="rounded-lg bg-[#F0B90B]/10 p-2 text-[#F0B90B]">
                    <Bot size={20} />
                  </div>

                  <div>

                    <p className="text-xs font-medium text-white">
                      {transaction.agent}
                    </p>

                    <p className="text-[10px] text-white/45">
                      {transaction.recipient}
                    </p>

                  </div>

                </div>

                <span className="text-sm font-semibold text-white">
                  ${formatMoney(transaction.amount)}
                </span>

              </div>

              {/* Verification status */}
              <div className="mt-3 flex items-center gap-2 text-[11px] text-[#F0B90B]">

                {phase === 2 ? (
                  <Check size={14} />
                ) : (
                  <ShieldCheck size={14} />
                )}

                {status}

              </div>

              {/* Verification progress */}
              <div className="mt-2 flex gap-1">

                {[0, 1, 2].map((index) => (

                  <div
                    key={index}
                    className={`h-1 flex-1 rounded-full transition-colors duration-500 ${
                      index <= phase
                        ? 'bg-[#F0B90B]'
                        : 'bg-white/10'
                    }`}
                  />

                ))}

              </div>

            </motion.div>

          )}

        </div>

        {/* Compact statistics */}
        <div className="mt-4 grid grid-cols-2 gap-3">

          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">

            <p className="text-[10px] text-white/45">
              Payments processed
            </p>

            <p className="mt-1 text-lg font-semibold text-white">
              {completed}
            </p>

          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">

            <p className="text-[10px] text-white/45">
              Total spent
            </p>

            <p className="mt-1 text-lg font-semibold text-[#F0B90B]">
              ${formatMoney(totalSpent)}
            </p>

          </div>

        </div>

        {/* Disclaimer */}
        <div className="mt-3 flex items-center gap-2 text-[10px] text-white/35">

          <LockKeyhole size={11} />

          Frontend simulation · No real funds transferred

        </div>

      </div>

    </div>
  )
}

function Features() {
  const reducedMotion = useReducedMotion()

  return (
    <section
      id="features"
      className="relative isolate overflow-hidden bg-[#08090D] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-24"
    >

      {/* Background lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10">

        <div className="absolute right-0 top-20 h-[500px] w-[500px] rounded-full bg-[#F0B90B]/[0.06] blur-[160px]" />

        <div className="absolute bottom-0 left-0 h-[350px] w-[350px] rounded-full bg-[#F0B90B]/[0.03] blur-[140px]" />

      </div>

      <div className="mx-auto max-w-[1400px]">

        {/* Section heading */}
        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 25 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-3xl"
        >

          <div className="mb-5 flex items-center gap-3">

            <span className="h-px w-8 bg-[#F0B90B]" />

            <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#F0B90B]">
              Treasury infrastructure
            </span>

          </div>

          <h2 className="text-4xl font-medium leading-[1.1] tracking-[-0.045em] sm:text-5xl lg:text-6xl">

            Your treasury.

            <br />

            <span className="text-[#F0B90B]">
              Under intelligent control.
            </span>

          </h2>

          <p className="mt-5 max-w-xl text-base leading-7 text-white/50">

            Manage treasury funds, govern AI agents, and
            authorize confidential payments from one
            intelligent workspace.

          </p>

        </motion.div>

        {/* Main showcase */}
        <div className="grid items-start gap-6 lg:grid-cols-[1.2fr_0.8fr]">

          {/* Treasury dashboard */}
          <motion.div
            initial={
              reducedMotion
                ? false
                : { opacity: 0, y: 25 }
            }
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >

            <TreasuryDashboard />

          </motion.div>

          {/* Feature cards */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">

            {features.map((feature, index) => {
              const Icon = feature.icon

              return (
                <motion.div
                  key={feature.title}
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, y: 20 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.07,
                  }}
                  whileHover={
                    reducedMotion ? {} : { x: 5 }
                  }
                  className="group relative overflow-hidden rounded-[20px] border border-white/10 bg-[#111214] p-4 transition-colors duration-300 hover:border-[#F0B90B]/35 sm:p-5"
                >

                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(240,185,11,0.08),transparent_65%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="relative flex items-start gap-3">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F0B90B]/20 bg-[#F0B90B]/[0.07] text-[#F0B90B]">

                      <Icon
                        size={21}
                        strokeWidth={1.5}
                      />

                    </div>

                    <div className="flex-1">

                      <h3 className="text-base font-medium text-white">
                        {feature.title}
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-white/50">
                        {feature.description}
                      </p>

                    </div>

                  </div>

                </motion.div>
              )
            })}

            {/* Interactive demo guide */}
            <motion.div
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, y: 20 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-[20px] border border-[#F0B90B]/25 bg-[#17140C] p-5"
            >

              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0B90B]/10 text-[#F0B90B]">

                <Zap size={21} />

              </div>

              <h3 className="text-lg font-medium text-white">
                See Pactora in action
              </h3>

              <p className="mt-2 text-sm leading-6 text-white/50">

                Start the live simulation in the treasury
                workspace to experience the payment
                approval lifecycle.

              </p>

              <div className="mt-3 flex items-center gap-2 text-xs font-medium text-[#F0B90B]">

                Interactive treasury demo

                <ArrowRight size={15} />

              </div>

            </motion.div>

          </div>

        </div>

        {/* Branding footer */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">

          <div className="flex items-center gap-3">

            <img
              src={pactoraLogo}
              alt="Pactora"
              className="h-8 w-8 object-contain"
            />

            <span className="text-sm font-medium text-white/60">
              Pactora
            </span>

          </div>

          <p className="text-xs uppercase tracking-[0.18em] text-white/35">
            Privacy. Intelligence. Control.
          </p>

        </div>

      </div>

    </section>
  )
}

export default Features