// src/components/settings/DarkModeToggle.jsx
import { FaSun, FaMoon } from 'react-icons/fa'

const DarkModeToggle = ({ darkMode, onToggle }) => {
  return (
    <div className="flex items-center justify-between py-4 border-b border-gray-200 dark:border-gray-700">
      <div>
        <p className="font-semibold">Dark Mode</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">Switch between light and dark theme</p>
      </div>
      <button
        onClick={() => onToggle(!darkMode)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
          darkMode ? 'bg-blue-600' : 'bg-gray-300'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            darkMode ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
        <span className="sr-only">Toggle dark mode</span>
      </button>
    </div>
  )
}

export default DarkModeToggle