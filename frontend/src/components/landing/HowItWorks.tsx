import { useEffect, useState } from 'react'
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from 'framer-motion'
import {
  Wallet,
  Bot,
  ShieldCheck,
  LockKeyhole,
  ArrowUpRight,
  Check,
  Activity,
  RotateCcw,
} from 'lucide-react'

import NeonRings from './NeonRings'

const stages = [
  {
    number: '01',
    title: 'Treasury',
    description: 'Fund your private treasury',
    icon: Wallet,
    status: 'Treasury funded',
    tags: [
      'Deposit Funds',
      'Private Balance',
      'Asset Management',
    ],
  },
  {
    number: '02',
    title: 'AI Agents',
    description: 'Connect your AI agents',
    icon: Bot,
    status: 'Agent connected',
    tags: [
      'Agent Registration',
      'Permissions',
      'Agent Access',
    ],
  },
  {
    number: '03',
    title: 'Policies',
    description: 'Define spending rules',
    icon: ShieldCheck,
    status: 'Policy verified',
    tags: [
      'Spending Limits',
      'Approved Recipients',
      'Policy Enforcement',
    ],
  },
  {
    number: '04',
    title: 'Payments',
    description: 'Execute authorized payments',
    icon: LockKeyhole,
    status: 'Payment approved',
    tags: [
      'Secure Execution',
      'Transaction Records',
      'Audit Trail',
    ],
  },
]

function HowItWorks() {
  const reducedMotion = useReducedMotion()

  const [activeStep, setActiveStep] = useState(0)
  const [playing, setPlaying] = useState(true)

  const currentStage = stages[activeStep]
  const ActiveIcon = currentStage.icon

  useEffect(() => {
    if (!playing || reducedMotion) return

    const timer = window.setInterval(() => {
      setActiveStep((current) => (current + 1) % stages.length)
    }, 3500)

    return () => window.clearInterval(timer)
  }, [playing, reducedMotion])

  const selectStep = (index: number) => {
    setActiveStep(index)
    setPlaying(false)
  }

  const replay = () => {
    setActiveStep(0)
    setPlaying(true)
  }

  return (
    <section
      id="how-it-works"
      className="relative isolate overflow-hidden bg-[#08090B] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32"
    >
      {/* Background lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-0 top-1/4 h-[500px] w-[500px] rounded-full bg-[#F0B90B]/[0.05] blur-[150px]" />
      </div>

      <div className="mx-auto max-w-[1400px]">

        {/* Main layout */}
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">

          {/* LEFT SIDE */}
          <div className="relative">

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
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-[#F0B90B]" />

                <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#F0B90B]">
                  How it works
                </span>
              </div>

              <h2 className="text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                Financial autonomy,
                <br />

                <span className="text-[#F0B90B]">
                  with boundaries.
                </span>
              </h2>

              <p className="mt-5 max-w-lg text-base leading-7 text-white/50">
                Fund your treasury, connect AI agents, define
                spending rules, and approve payments with confidence.
              </p>
            </motion.div>

            {/* Interactive steps */}
            <div className="mt-10 space-y-3">
              {stages.map((stage, index) => {
                const Icon = stage.icon
                const isActive = activeStep === index

                return (
                  <motion.button
                    key={stage.number}
                    type="button"
                    onClick={() => selectStep(index)}
                    aria-pressed={isActive}
                    initial={
                      reducedMotion
                        ? false
                        : { opacity: 0, x: -20 }
                    }
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                    }}
                    className={`group relative flex w-full items-center gap-4 overflow-hidden rounded-xl border p-4 text-left transition-all duration-300 ${
                      isActive
                        ? 'border-[#F0B90B]/50 bg-[#F0B90B]/[0.06]'
                        : 'border-white/10 bg-white/[0.02] hover:border-[#F0B90B]/30'
                    }`}
                  >
                    {/* Active gold indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="active-step-indicator"
                        className="absolute bottom-3 left-0 top-3 w-[3px] rounded-full bg-[#F0B90B]"
                      />
                    )}

                    {/* Step icon */}
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                        isActive
                          ? 'border-[#F0B90B]/30 bg-[#F0B90B]/10 text-[#F0B90B]'
                          : 'border-white/10 bg-white/5 text-white/40'
                      }`}
                    >
                      <Icon size={23} strokeWidth={1.5} />
                    </div>

                    {/* Step text */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3
                          className={`text-lg font-medium ${
                            isActive
                              ? 'text-[#F0B90B]'
                              : 'text-white'
                          }`}
                        >
                          {stage.title}
                        </h3>

                        <span className="text-[10px] tracking-widest text-white/30">
                          {stage.number}
                        </span>
                      </div>

                      <p className="mt-1 text-sm text-white/45">
                        {stage.description}
                      </p>
                    </div>

                    {/* Active status */}
                    {isActive && (
                      <Check
                        size={18}
                        className="shrink-0 text-[#F0B90B]"
                      />
                    )}
                  </motion.button>
                )
              })}
            </div>

            {/* Replay button */}
            <button
              type="button"
              onClick={replay}
              className="mt-5 inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-[#F0B90B]"
            >
              <RotateCcw size={15} />
              Replay simulation
            </button>
          </div>

          {/* RIGHT SIDE */}
          <div className="relative flex min-h-[450px] items-center justify-center lg:min-h-[650px]">

            {/* Visual background */}
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F0B90B]/10 blur-[100px]" />
            </div>

            {/* Neon rings visualization */}
            <div className="relative w-full">
              <NeonRings />
            </div>

            {/* Floating activity panel */}
            <div className="absolute bottom-0 left-0 right-0 mx-auto max-w-[420px] rounded-2xl border border-[#F0B90B]/20 bg-[#101113]/90 p-5 shadow-[0_0_40px_rgba(240,185,11,0.08)] backdrop-blur-xl">

              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity
                    size={16}
                    className="text-[#F0B90B]"
                  />

                  <span className="text-[10px] uppercase tracking-[0.2em] text-white/45">
                    Live simulation
                  </span>
                </div>

                <span className="h-2 w-2 rounded-full bg-[#F0B90B]" />
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, y: 10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0B90B]/10 text-[#F0B90B]">
                      <ActiveIcon size={22} />
                    </div>

                    <div>
                      <p className="text-xs text-white/40">
                        Step {currentStage.number}
                      </p>

                      <h3 className="text-lg font-medium text-[#F0B90B]">
                        {currentStage.status}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {currentStage.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[10px] text-white/55"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Progress */}
              <div className="mt-5 flex gap-1.5">
                {stages.map((stage, index) => (
                  <div
                    key={stage.number}
                    className="h-1 flex-1 overflow-hidden rounded-full bg-white/10"
                  >
                    <motion.div
                      initial={false}
                      animate={{
                        width:
                          index <= activeStep
                            ? '100%'
                            : '0%',
                      }}
                      transition={{ duration: 0.4 }}
                      className="h-full rounded-full bg-[#F0B90B]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="text-xs uppercase tracking-[0.15em] text-white/35">
            Your capital. Your rules. Your control.
          </p>

          <div className="flex items-center gap-2 text-[#F0B90B]">
            <span className="text-xs uppercase tracking-[0.15em]">
              Pactora
            </span>

            <ArrowUpRight size={14} />
          </div>
        </div>

      </div>
    </section>
  )
}

export default HowItWorks