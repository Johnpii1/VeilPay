import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import heroSphere from '../../assets/hero-sphere.webp.jpg'
import GlowingSphere from './GlowingSphere'

function Hero() {
  const reducedMotion = useReducedMotion()

  return (
    <section
      id="home"
      className="relative isolate min-h-[calc(100svh-80px)] overflow-hidden bg-[#0B0E11]"
    >
      {/* Cinematic Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">

        {/* Original Background Image */}
        <img
          src={heroSphere}
          alt=""
          className="h-full w-full object-cover object-center"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/20" />

        {/* Bottom Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0E11] via-transparent to-transparent" />

        {/* Left Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0E11]/70 via-transparent to-transparent" />

        {/* Animated Golden Light Sweep */}
        {!reducedMotion && (
          <motion.div
            className="absolute inset-y-0 -left-[60%] w-[55%]"
            style={{
              background: `
                linear-gradient(
                  110deg,
                  transparent 15%,
                  rgba(255, 215, 120, 0.04) 30%,
                  rgba(255, 225, 160, 0.22) 48%,
                  rgba(255, 245, 210, 0.3) 50%,
                  rgba(255, 215, 120, 0.12) 55%,
                  transparent 75%
                )
              `,
              filter: 'blur(25px)',
              mixBlendMode: 'screen',
            }}
            animate={{
              x: ['0%', '320%', '320%'],
              opacity: [0, 1, 0, 0],
            }}
            transition={{
              duration: 5,
              times: [0, 0.35, 0.6, 1],
              ease: 'easeInOut',
              repeat: Infinity,
              repeatType: 'loop',
            }}
          />
        )}

      </div>

      {/* Interactive BNB Particle Logo */}
      <div className="absolute right-6 top-6 z-20 h-[50px] w-[50px] sm:h-[80px] sm:w-[80px] lg:h-[100px] lg:w-[100px]">
        <GlowingSphere />
      </div>

      {/* Hero Content */}
      <div className="mx-auto flex min-h-[calc(100svh-80px)] max-w-[1440px] flex-col justify-end px-6 pb-16 pt-40 sm:px-10 lg:px-20 lg:pb-24">

        <motion.div
          initial={{
            opacity: 0,
            y: reducedMotion ? 0 : 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-[850px]"
        >

          {/* Category */}
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-[#F0B90B]" />

            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F0B90B]">
              Confidential AI Payments
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-[clamp(44px,6.5vw,100px)] font-semibold leading-[1.02] tracking-[-0.065em] text-white">
            Private money.

            <span className="block bg-gradient-to-r from-[#FFE39A] via-[#F0B90B] to-[#B87913] bg-clip-text text-transparent">
              Controlled autonomy.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-[570px] text-base leading-relaxed text-[#B7BDC6] sm:text-lg">
            The confidential treasury platform for autonomous AI agents.
            Control spending, enforce policies, and manage payments
            with confidence.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">

            <Link
              to="/dashboard"
              className="group inline-flex items-center gap-2 rounded-full bg-[#F0B90B] px-6 py-3.5 text-sm font-semibold text-[#0B0E11] transition-all duration-300 hover:-translate-y-1 hover:bg-[#FFD044] hover:shadow-[0_0_35px_rgba(240,185,11,0.3)]"
            >
              Launch App
              <ArrowUpRight size={17} />
            </Link>

            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-6 py-3.5 text-sm font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-[#F0B90B]/50 hover:text-[#F0B90B]"
            >
              How It Works
              <ArrowRight size={16} />
            </a>

          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero