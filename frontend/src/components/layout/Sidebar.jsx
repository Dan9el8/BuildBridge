import { NavLink } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { useDarkMode } from '../../hooks/useDarkMode'
import { FaHome, FaUser, FaCog, FaFileAlt, FaSignOutAlt, FaBriefcase, FaClipboardList, FaSun, FaMoon, FaBuilding } from 'react-icons/fa'

const Sidebar = () => {
  const { user, logout } = useAuth()
  const { darkMode, setDarkMode } = useDarkMode()
  const isContractor = user?.role === 'CONTRACTOR'
  const navLinkClass = ({ isActive }) => `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'}`

  return (
    <aside className="fixed left-0 top-0 h-full w-72 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-r border-gray-200 dark:border-gray-800 shadow-xl z-30">
      <div className="flex flex-col h-full">
        <div className="p-6 text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">BuildBridge</div>
        <nav className="flex-1 px-4 space-y-1">
          <NavLink to="/dashboard" className={navLinkClass}><FaHome /><span>Dashboard</span></NavLink>
          {isContractor && (
            <>
              <NavLink to="/projects/open" className={navLinkClass}><FaBriefcase /><span>Browse Projects</span></NavLink>
              <NavLink to="/proposals/my" className={navLinkClass}><FaClipboardList /><span>My Proposals</span></NavLink>
            </>
          )}
          {!isContractor && (
            <NavLink to="/projects/my" className={navLinkClass}><FaBuilding /><span>My Projects</span></NavLink>
          )}
          <NavLink to="/profile" className={navLinkClass}><FaUser /><span>Profile</span></NavLink>
          <NavLink to="/settings" className={navLinkClass}><FaCog /><span>Settings</span></NavLink>
        </nav>
        <div className="p-4 border-t dark:border-gray-800 space-y-2">
          <button onClick={() => setDarkMode(!darkMode)} className="flex items-center space-x-3 px-4 py-2 w-full rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800">
            {darkMode ? <FaSun /> : <FaMoon />}<span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
          </button>
          <button onClick={logout} className="flex items-center space-x-3 px-4 py-2 w-full rounded-xl text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30"><FaSignOutAlt /><span>Logout</span></button>
        </div>
      </div>
    </aside>
  )
}
export default Sidebar