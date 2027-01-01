import { Link } from 'react-router-dom'
import { ArrowUpRight, ArrowUp } from 'lucide-react'
import pactoraLogo from '../../assets/pactora-logo.png'
import heroSphere from '../../assets/hero-sphere.webp.jpg'

const navigation = [
  { name: 'Home', href: '#home' },
  { name: 'How It Works', href: '#how-it-works' },
  { name: 'Features', href: '#features' },
  { name: 'FAQ', href: '#faq' },
]

function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#0B0E11] text-white">
      {/* Same background image as the Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <img
          src={heroSphere}
          alt=""
          className="h-full w-full object-cover object-center"
        />

        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-[#0B0E11]/75" />

        {/* Blend into the previous section */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0E11] via-transparent to-[#0B0E11]/80" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pt-16 pb-6 lg:px-10">
        {/* Footer content */}
        <div className="grid gap-12 pb-12 md:grid-cols-[2fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Link
              to="/"
              aria-label="Pactora home"
              className="group inline-flex items-center"
            >
              <img
                src={pactoraLogo}
                alt="Pactora logo"
                className="h-14 w-14 scale-125 object-contain transition-transform duration-300 group-hover:scale-130"
              />

              <span className="text-3xl font-bold tracking-[-0.06em]">
                Pactora
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-7 text-[#A5A5AD]">
              Confidential AI treasury infrastructure for
              controlled spending, private budgets, and
              intelligent payment management.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-5 text-sm font-semibold text-white">
              Navigation
            </h3>

            <div className="flex flex-col items-start gap-3">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-[#A5A5AD] transition-colors duration-300 hover:text-[#F0B90B]"
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-5 text-sm font-semibold text-white">
              Resources
            </h3>

            <div className="flex flex-col items-start gap-3">
              <Link
                to="/docs"
                className="inline-flex items-center gap-1 text-sm text-[#A5A5AD] transition-colors duration-300 hover:text-[#F0B90B]"
              >
                Documentation
                <ArrowUpRight size={14} />
              </Link>

              <Link
                to="/dashboard"
                className="inline-flex items-center gap-1 text-sm text-[#A5A5AD] transition-colors duration-300 hover:text-[#F0B90B]"
              >
                Launch App
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#85858F]">
            © {new Date().getFullYear()} Pactora. All rights reserved.
          </p>

          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: 'smooth',
              })
            }
            className="inline-flex items-center gap-2 self-start text-xs text-[#A5A5AD] transition-colors hover:text-[#F0B90B] sm:self-auto"
          >
            Back to top
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default Footer