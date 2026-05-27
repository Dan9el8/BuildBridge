// src/components/common/ToastNotification.jsx
import toast from 'react-hot-toast'
import { FaCheckCircle, FaExclamationCircle, FaInfoCircle, FaTimesCircle } from 'react-icons/fa'

/**
 * Custom ToastNotification component with predefined variants.
 * Use the static methods or call the component directly.
 */
const ToastNotification = {
  /**
   * Show a success toast
   * @param {string} message - The message to display
   * @param {object} options - Additional toast options
   */
  success: (message, options = {}) => {
    toast.custom(
      (t) => (
        <div
          className={`${t.visible ? 'animate-enter' : 'animate-leave'} flex items-center gap-3 bg-green-50 dark:bg-green-900/80 text-green-800 dark:text-green-200 px-4 py-3 rounded-lg shadow-lg border-l-4 border-green-500 max-w-md`}
        >
          <FaCheckCircle className="text-green-500 flex-shrink-0" size={20} />
          <span className="flex-1 text-sm font-medium">{message}</span>
          <button onClick={() => toast.dismiss(t.id)} className="text-green-700 dark:text-green-300 hover:text-green-900">
            <FaTimesCircle size={16} />
          </button>
        </div>
      ),
      { duration: 4000, ...options }
    )
  },

  /**
   * Show an error toast
   * @param {string} message - The message to display
   * @param {object} options - Additional toast options
   */
  error: (message, options = {}) => {
    toast.custom(
      (t) => (
        <div
          className={`${t.visible ? 'animate-enter' : 'animate-leave'} flex items-center gap-3 bg-red-50 dark:bg-red-900/80 text-red-800 dark:text-red-200 px-4 py-3 rounded-lg shadow-lg border-l-4 border-red-500 max-w-md`}
        >
          <FaExclamationCircle className="text-red-500 flex-shrink-0" size={20} />
          <span className="flex-1 text-sm font-medium">{message}</span>
          <button onClick={() => toast.dismiss(t.id)} className="text-red-700 dark:text-red-300 hover:text-red-900">
            <FaTimesCircle size={16} />
          </button>
        </div>
      ),
      { duration: 5000, ...options }
    )
  },

  /**
   * Show an info toast
   * @param {string} message - The message to display
   * @param {object} options - Additional toast options
   */
  info: (message, options = {}) => {
    toast.custom(
      (t) => (
        <div
          className={`${t.visible ? 'animate-enter' : 'animate-leave'} flex items-center gap-3 bg-blue-50 dark:bg-blue-900/80 text-blue-800 dark:text-blue-200 px-4 py-3 rounded-lg shadow-lg border-l-4 border-blue-500 max-w-md`}
        >
          <FaInfoCircle className="text-blue-500 flex-shrink-0" size={20} />
          <span className="flex-1 text-sm font-medium">{message}</span>
          <button onClick={() => toast.dismiss(t.id)} className="text-blue-700 dark:text-blue-300 hover:text-blue-900">
            <FaTimesCircle size={16} />
          </button>
        </div>
      ),
      { duration: 4000, ...options }
    )
  },

  /**
   * Show a warning toast
   * @param {string} message - The message to display
   * @param {object} options - Additional toast options
   */
  warning: (message, options = {}) => {
    toast.custom(
      (t) => (
        <div
          className={`${t.visible ? 'animate-enter' : 'animate-leave'} flex items-center gap-3 bg-yellow-50 dark:bg-yellow-900/80 text-yellow-800 dark:text-yellow-200 px-4 py-3 rounded-lg shadow-lg border-l-4 border-yellow-500 max-w-md`}
        >
          <FaExclamationCircle className="text-yellow-500 flex-shrink-0" size={20} />
          <span className="flex-1 text-sm font-medium">{message}</span>
          <button onClick={() => toast.dismiss(t.id)} className="text-yellow-700 dark:text-yellow-300 hover:text-yellow-900">
            <FaTimesCircle size={16} />
          </button>
        </div>
      ),
      { duration: 4500, ...options }
    )
  },

  /**
   * Show a custom toast with your own component
   * @param {React.ReactNode} component - Custom component to render
   * @param {object} options - Toast options
   */
  custom: (component, options = {}) => {
    toast.custom(component, options)
  },

  /**
   * Dismiss all active toasts
   */
  dismissAll: () => {
    toast.dismiss()
  },
}

// Also export as a React component if you want to render inline (rarely used)
export const ToastNotificationComponent = ({ type, message, onClose }) => {
  const icons = {
    success: <FaCheckCircle className="text-green-500" size={20} />,
    error: <FaExclamationCircle className="text-red-500" size={20} />,
    info: <FaInfoCircle className="text-blue-500" size={20} />,
    warning: <FaExclamationCircle className="text-yellow-500" size={20} />,
  }
  const colors = {
    success: 'bg-green-50 dark:bg-green-900/80 text-green-800 dark:text-green-200 border-green-500',
    error: 'bg-red-50 dark:bg-red-900/80 text-red-800 dark:text-red-200 border-red-500',
    info: 'bg-blue-50 dark:bg-blue-900/80 text-blue-800 dark:text-blue-200 border-blue-500',
    warning: 'bg-yellow-50 dark:bg-yellow-900/80 text-yellow-800 dark:text-yellow-200 border-yellow-500',
  }
  return (
    <div className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-lg border-l-4 max-w-md ${colors[type]}`}>
      {icons[type]}
      <span className="flex-1 text-sm font-medium">{message}</span>
      {onClose && (
        <button onClick={onClose} className="opacity-70 hover:opacity-100">
          <FaTimesCircle size={16} />
        </button>
      )}
    </div>
  )
}

export default ToastNotification