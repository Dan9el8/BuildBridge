// src/components/layout/Header.jsx
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useDarkMode } from '../../hooks/useDarkMode'
import NotificationBell from '../common/NotificationBell' // optional, create if needed
import { FaUserCircle, FaSun, FaMoon } from 'react-icons/fa'

const Header = () => {
  const { user, logout } = useAuth()
  const { darkMode, setDarkMode } = useDarkMode()
  const navigate = useNavigate()

  return (
    <header className="fixed top-0 right-0 left-72 h-16 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800 z-20 px-6 flex items-center justify-between">
      <div className="text-lg font-semibold text-gray-700 dark:text-gray-200">
        Welcome, {user?.fullName || user?.email?.split('@')[0] || 'User'}
      </div>
      <div className="flex items-center space-x-4">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          {darkMode ? <FaSun size={18} /> : <FaMoon size={18} />}
        </button>
        {/* Uncomment if you have NotificationBell */}
        {/* <NotificationBell /> */}
        <button
          onClick={() => navigate('/profile')}
          className="flex items-center space-x-2 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          <FaUserCircle size={24} />
        </button>
      </div>
    </header>
  )
}

export default Header