import { useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

import Navbar from '../components/landing/Navbar'
import Hero from '../components/landing/Hero'
import HowItWorks from '../components/landing/HowItWorks'
import Features from '../components/landing/Features'
import FAQ from '../components/landing/FAQ'
import Footer from '../components/landing/Footer'

import background from '../assets/pactora-background.png'

function LandingPage() {
  const lenisRef = useRef<Lenis | null>(null)
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500)
    }

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    handleScroll()

    if (prefersReducedMotion) {
      return () => {
        window.removeEventListener('scroll', handleScroll)
      }
    }

    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      anchors: true,
      easing: (t: number) =>
        Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    lenisRef.current = lenis

    let animationId: number

    const raf = (time: number) => {
      lenis.raf(time)
      animationId = requestAnimationFrame(raf)
    }

    animationId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(animationId)
      lenis.destroy()
      lenisRef.current = null

      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, {
        duration: 1.5,
      })
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'auto',
      })
    }
  }

  return (
    <div
      className="relative min-h-screen bg-[#08090D] bg-cover bg-center bg-fixed bg-no-repeat text-white"
      style={{
        backgroundImage: `url(${background})`,
      }}
    >
      <Navbar />

      <main id="home">
        <Hero />
        <HowItWorks />
        <Features />
        <FAQ />
      </main>

      <Footer />

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            aria-label="Back to top"
            title="Back to top"
            onClick={scrollToTop}
            initial={{
              opacity: 0,
              y: 20,
              scale: 0.85,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 20,
              scale: 0.85,
            }}
            whileHover={{
              scale: 1.1,
              y: -4,
            }}
            whileTap={{
              scale: 0.92,
            }}
            transition={{
              duration: 0.25,
              ease: 'easeOut',
            }}
            className="
              fixed bottom-6 right-6
              z-[100]
              flex h-12 w-12
              items-center justify-center
              rounded-full
              border border-[#F0B90B]/40
              bg-[#11100B]/90
              text-[#F0B90B]
              shadow-[0_0_20px_rgba(240,185,11,0.15)]
              backdrop-blur-xl
              transition-colors duration-300
              hover:border-[#F0B90B]
              hover:bg-[#F0B90B]
              hover:text-[#08090D]
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-[#F0B90B]
              md:bottom-8 md:right-8
              md:h-14 md:w-14
            "
          >
            <ArrowUp
              size={22}
              strokeWidth={2}
            />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}

export default LandingPage