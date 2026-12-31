import Navbar from '../components/landing/Navbar'
import Hero from '../components/landing/Hero'
import HowItWorks from '../components/landing/HowItWorks'
import Features from '../components/landing/Features'

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0B0E11] text-white">
      <Navbar />

      <main id="home">
        {/* Hero section coming next */}
        <Hero />
        <HowItWorks />
        <Features />
      </main>
    </div>
  )
}

export default LandingPage