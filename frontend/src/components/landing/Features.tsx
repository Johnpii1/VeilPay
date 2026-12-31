import { motion, useReducedMotion } from 'framer-motion'
import {
  Wallet,
  Bot,
  ShieldCheck,
  LockKeyhole,
  Activity,
  ScrollText,
  ArrowUpRight,
  Fingerprint,
  Check,
} from 'lucide-react'

import pactoraLogo from '../../assets/pactora-logo.png'

const features = [
  {
    title: 'AI Agent Management',
    description:
      'Connect AI agents and control their spending permissions.',
    icon: Bot,
    label: 'Agent access',
  },
  {
    title: 'Smart Policies',
    description:
      'Set spending limits and approved payment recipients.',
    icon: ShieldCheck,
    label: 'Policy control',
  },
  {
    title: 'FHE Privacy',
    description:
      'Evaluate encrypted financial rules without exposing sensitive data.',
    icon: LockKeyhole,
    label: 'Encrypted computation',
  },
  {
    title: 'Payment Monitoring',
    description:
      'Follow payment requests and their approval status.',
    icon: Activity,
    label: 'Transaction activity',
  },
  {
    title: 'Audit Trail',
    description:
      'Review payment decisions and transaction history.',
    icon: ScrollText,
    label: 'Decision records',
  },
]

function Features() {
  const reducedMotion = useReducedMotion()

  return (
    <section
      id="features"
      className="relative isolate overflow-hidden bg-[#08090B] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32"
    >
      {/* Background lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-0 top-20 h-[500px] w-[500px] rounded-full bg-[#F0B90B]/[0.05] blur-[160px]" />

        <div className="absolute bottom-0 left-0 h-[350px] w-[350px] rounded-full bg-[#F0B90B]/[0.025] blur-[140px]" />
      </div>

      <div className="mx-auto max-w-[1400px]">
        {/* Section heading */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 max-w-3xl"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-[#F0B90B]" />

            <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#F0B90B]">
              Features
            </span>
          </div>

          <h2 className="text-4xl font-medium leading-[1.1] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
            Built for privacy.
            <br />
            <span className="text-[#F0B90B]">
              Designed for control.
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-7 text-white/50">
            Everything you need to manage confidential treasuries,
            govern AI agents, and execute controlled payments.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">

          {/* Private treasury */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative overflow-hidden rounded-[26px] border border-white/10 bg-[#111214] p-6 sm:p-8"
          >
            <div className="mb-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F0B90B]/25 bg-[#F0B90B]/10 text-[#F0B90B]">
              <Wallet size={27} strokeWidth={1.5} />
            </div>

            <span className="text-[10px] uppercase tracking-[0.2em] text-[#F0B90B]">
              Treasury
            </span>

            <h3 className="mt-3 text-2xl font-medium">
              Private Treasury
            </h3>

            <p className="mt-3 text-sm leading-6 text-white/50">
              Manage your treasury with confidential balances
              and controlled access.
            </p>

            <div className="mt-8 flex items-center gap-2 text-xs text-white/35">
              <LockKeyhole size={14} />
              Confidential by design
            </div>
          </motion.div>

          {/* Animated treasury card */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative flex min-h-[340px] flex-col overflow-hidden rounded-[26px] border border-[#F0B90B]/20 bg-[#14120C] p-6 sm:p-8 md:col-span-1 lg:col-span-2"
          >
            {/* Gold lighting */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_65%_40%,rgba(240,185,11,0.18),transparent_65%)]" />

            <div className="relative z-10">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#F0B90B]">
                Pactora treasury
              </span>

              <h3 className="mt-2 text-2xl font-medium sm:text-3xl">
                Your capital, protected.
              </h3>
            </div>

            {/* Floating card */}
            <div className="relative flex flex-1 items-center justify-center py-10">
              <motion.div
                animate={
                  reducedMotion
                    ? {}
                    : { y: [0, -10, 0], rotate: [-5, -3, -5] }
                }
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative w-full max-w-[370px] overflow-hidden rounded-[22px] border border-[#F0B90B]/50 bg-gradient-to-br from-[#39301A] via-[#17160F] to-[#090A0C] p-6 shadow-[0_20px_70px_rgba(240,185,11,0.15)]"
              >
                <div className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-[#F0B90B]/20 blur-[65px]" />

                <div className="relative flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src={pactoraLogo}
                      alt="Pactora"
                      className="h-9 w-9 object-contain"
                    />

                    <span className="text-lg font-semibold tracking-wide">
                      Pactora
                    </span>
                  </div>

                  <Fingerprint
                    size={26}
                    strokeWidth={1.3}
                    className="text-[#F0B90B]"
                  />
                </div>

                <div className="relative mt-8">
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/45">
                    Confidential balance
                  </p>

                  <div className="mt-2 flex items-center gap-3">
                    <span className="text-2xl tracking-[0.25em] text-[#F0B90B]">
                      ••••••
                    </span>

                    <LockKeyhole size={15} className="text-white/40" />
                  </div>
                </div>

                <div className="relative mt-7 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                    Private treasury
                  </span>

                  <span className="rounded-full border border-[#F0B90B]/25 bg-[#F0B90B]/10 px-3 py-1 text-[10px] text-[#F0B90B]">
                    Protected
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Feature cards */}
          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <motion.div
                key={feature.title}
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0, y: 25 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                }}
                whileHover={reducedMotion ? {} : { y: -5 }}
                className="group relative overflow-hidden rounded-[26px] border border-white/10 bg-[#111214] p-6 transition-colors duration-300 hover:border-[#F0B90B]/35 sm:p-8"
              >
                {/* Hover glow */}
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(240,185,11,0.09),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative">
                  <div className="mb-8 flex items-center justify-between">
                    <motion.div
                      whileHover={reducedMotion ? {} : { rotate: -8, scale: 1.08 }}
                      className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F0B90B]/20 bg-[#F0B90B]/[0.07] text-[#F0B90B]"
                    >
                      <Icon size={27} strokeWidth={1.5} />
                    </motion.div>

                    <ArrowUpRight
                      size={18}
                      className="text-white/20 transition-colors group-hover:text-[#F0B90B]"
                    />
                  </div>

                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#F0B90B]/80">
                    {feature.label}
                  </span>

                  <h3 className="mt-3 text-xl font-medium sm:text-2xl">
                    {feature.title}
                  </h3>

                  <p className="mt-3 max-w-md text-sm leading-6 text-white/50">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            )
          })}

          {/* Live verification demo */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-[26px] border border-[#F0B90B]/20 bg-[#14120C] p-6 sm:p-8"
          >
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(240,185,11,0.12),transparent_70%)]" />

            <div className="relative">
              <div className="mb-6 flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  {!reducedMotion && (
                    <span className="absolute h-full w-full animate-ping rounded-full bg-[#F0B90B] opacity-50" />
                  )}

                  <span className="relative h-2.5 w-2.5 rounded-full bg-[#F0B90B]" />
                </span>

                <span className="text-[10px] uppercase tracking-[0.2em] text-[#F0B90B]">
                  Verification demo
                </span>
              </div>

              <h3 className="text-xl font-medium">
                Payment verified
              </h3>

              <p className="mt-2 text-sm leading-6 text-white/50">
                A sample payment passes its spending policy.
              </p>

              <div className="mt-6 flex items-center justify-between rounded-xl border border-[#F0B90B]/20 bg-black/25 p-4">
                <div>
                  <p className="text-xs text-white/40">
                    Policy result
                  </p>

                  <p className="mt-1 text-sm font-medium text-[#F0B90B]">
                    Approved
                  </p>
                </div>

                <motion.div
                  animate={
                    reducedMotion
                      ? {}
                      : { scale: [1, 1.1, 1] }
                  }
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F0B90B]/15 text-[#F0B90B]"
                >
                  <Check size={21} />
                </motion.div>
              </div>

              <p className="mt-3 text-[10px] text-white/30">
                Illustrative simulation
              </p>
            </div>
          </motion.div>
        </div>

        {/* Bottom branding */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="text-xs uppercase tracking-[0.18em] text-white/35">
            Privacy. Intelligence. Control.
          </p>

          <span className="text-xs uppercase tracking-[0.2em] text-[#F0B90B]">
            Pactora
          </span>
        </div>
      </div>
    </section>
  )
}

export default Features