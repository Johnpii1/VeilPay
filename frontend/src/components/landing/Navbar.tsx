import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Wallet, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import pactoraLogo from '../../assets/pactora-logo.png'

const navigation = [
  { name: 'Home', href: '#home' },
  { name: 'How It Works', href: '#how-it-works' },
  { name: 'Features', href: '#features' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Docs', href: '/docs' },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('#home')
  const [hoveredLink, setHoveredLink] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)

      let current = '#home'

      navigation.forEach((item) => {
        const section = document.getElementById(item.href.slice(1))

        if (section && section.getBoundingClientRect().top <= 120) {
          current = item.href
        }
      })

      setActiveLink(current)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      window.removeEventListener('keydown', handleEscape)
    }
  }, [])

  return (
    <header className="fixed top-0 left-0 z-50 w-full bg-transparent px-4 pt-3 sm:px-6">
      <nav
        aria-label="Main navigation"
        className={`mx-auto flex h-[60px] w-full max-w-[1600px] items-center justify-between rounded-2xl border px-4 transition-all duration-500 sm:px-6 ${
          scrolled || menuOpen
            ? 'border-[#F0B90B]/25 bg-[#101216]/95 shadow-[0_8px_35px_rgba(0,0,0,0.45)] backdrop-blur-2xl'
            : 'border-transparent bg-transparent shadow-none'
        }`}
      >
        {/* Pactora Logo */}
        <Link
          to="/"
          onClick={() => {
            setMenuOpen(false)
            setActiveLink('#home')

            window.scrollTo({
              top: 0,
              behavior: 'smooth',
            })
          }}
          className="group flex shrink-0 items-center"
          aria-label="Pactora home"
        >
          <img
            src={pactoraLogo}
            alt="Pactora logo"
            className="size-10 scale-125 object-contain transition-transform duration-300 group-hover:scale-135 sm:h-[50px] sm:w-[50px]"
          />

          <span className="text-[26px] font-bold tracking-[-0.06em] text-white">
            Pactora
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div
          className="hidden items-center gap-1 md:flex"
          onMouseLeave={() => setHoveredLink(null)}
        >
          {navigation.map((item) => {
            const highlighted =
              (hoveredLink ?? activeLink) === item.href

            return (
              <a
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHoveredLink(item.href)}
                onFocus={() => setHoveredLink(item.href)}
                onBlur={() => setHoveredLink(null)}
                onClick={() => setActiveLink(item.href)}
                aria-current={
                  activeLink === item.href ? 'location' : undefined
                }
                className={`relative isolate rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300 ${
                  highlighted
                    ? 'text-[#FFD45A]'
                    : 'text-[#B7BDC6] hover:text-white'
                }`}
              >
                {highlighted && (
                  <motion.span
                    layoutId="pactora-navbar-pill"
                    className="absolute inset-0 -z-10 rounded-full border border-[#F0B90B]/20 bg-[#F0B90B]/10"
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}

                {item.name}
              </a>
            )
          })}
        </div>

        {/* Launch App */}
        <Link
          to="/dashboard"
          className="group relative hidden items-center justify-center gap-2 overflow-hidden rounded-full bg-[#F0B90B] px-5 py-2.5 text-[13px] font-semibold text-[#0B0E11] shadow-[0_0_20px_rgba(240,185,11,0.15)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFD044] hover:shadow-[0_0_28px_rgba(240,185,11,0.3)] md:inline-flex"
        >
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

          <Wallet
            size={15}
            strokeWidth={2}
            className="relative"
          />

          <span className="relative">Launch App</span>
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-transparent text-white transition-colors hover:text-[#F0B90B] md:hidden"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-[1100px] rounded-2xl border border-[#F0B90B]/15 bg-[#101216]/95 p-3 shadow-xl backdrop-blur-2xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveLink(item.href)
                    setMenuOpen(false)
                  }}
                  className={`rounded-xl px-4 py-3 text-[13px] font-medium transition-colors ${
                    activeLink === item.href
                      ? 'bg-[#F0B90B]/10 text-[#F0B90B]'
                      : 'text-[#B7BDC6] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.name}
                </a>
              ))}

              <Link
                to="/dashboard"
                onClick={() => setMenuOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#F0B90B] px-4 py-3 text-[13px] font-semibold text-[#0B0E11]"
              >
                <Wallet size={15} />
                Launch App
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar