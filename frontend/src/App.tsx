import { Routes, Route, Navigate } from 'react-router-dom'

import LandingPage from './pages/LandingPage'
import DocsPage from './components/landing/DocsPage'

import DashboardPage from './pages/DashboardPage'
import TreasuryPage from './pages/TreasuryPage'
import AgentsPage from './pages/AgentsPage'
import PoliciesPage from './pages/PoliciesPage'
import PaymentsPage from './pages/PaymentsPage'
import AuditPage from './pages/AuditPage'

import DashboardLayout from './layouts/DashboardLayout'

function App() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/docs" element={<DocsPage />} />

      {/* Dashboard */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<DashboardPage />} />

        <Route path="treasury" element={<TreasuryPage />} />

        <Route path="agents" element={<AgentsPage />} />

        <Route path="policies" element={<PoliciesPage />} />

        <Route path="payments" element={<PaymentsPage />} />

        <Route path="audit" element={<AuditPage />} />

        <Route
          path="*"
          element={<Navigate to="/dashboard" replace />}
        />
      </Route>

      {/* Unknown Routes */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App