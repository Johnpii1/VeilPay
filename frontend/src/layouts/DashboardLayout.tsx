import { Outlet } from 'react-router-dom'
import Sidebar from '../../src/pages/Sidebar'
import DashboardNavbar from '../../src/pages/DashboardNavbar'
import background from '../../src/assets/pactora-background.png'

function DashboardLayout() {
  return (
    <div className="relative min-h-screen bg-[#08090D] text-white">

      {/* Sticky Navbar */}
      <DashboardNavbar />

      {/* Fixed Sidebar */}
      <Sidebar />

      {/* Dashboard Content */}
      <main
        className="relative ml-[76px] min-h-[calc(100vh-72px)] overflow-hidden"
        style={{
          backgroundImage: `url(${background})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed',
        }}
      >
        {/* Dark overlay */}
        <div className="pointer-events-none absolute inset-0 bg-[#08090D]/65" />

        {/* Dashboard pages */}
        <div className="relative z-10">
          <Outlet />
        </div>
      </main>

    </div>
  )
}

export default DashboardLayout