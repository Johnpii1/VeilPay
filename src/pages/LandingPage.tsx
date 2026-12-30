import Navbar from '../components/landing/Navbar'
import Hero from '../components/landing/Hero'

function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0B0E11] text-white">
      <Navbar />

      <main id="home">
        {/* Hero section coming next */}
        <Hero />
      </main>
    </div>
  )
}

export default LandingPage