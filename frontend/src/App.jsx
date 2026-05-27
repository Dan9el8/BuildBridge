import { Routes, Route } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ContractorDashboard from './pages/ContractorDashboard'
import OwnerDashboard from './pages/OwnerDashBoard'
import ProtectedRoute from './components/layout/ProtectedRoute'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  const { user } = useAuth()
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            {user?.role === 'CONTRACTOR' ? <ContractorDashboard /> : <OwnerDashboard />}
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
export default App