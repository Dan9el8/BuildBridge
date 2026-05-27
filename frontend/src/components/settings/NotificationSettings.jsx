// src/components/settings/NotificationSettings.jsx
const NotificationSettings = ({ emailNotifications, onToggle }) => {
  return (
    <div className="flex items-center justify-between py-4 border-b border-gray-200 dark:border-gray-700">
      <div>
        <p className="font-semibold">Email Notifications</p>
        <p className="text-sm text-gray-500 dark:text-gray-400">Receive updates about projects and proposals</p>
      </div>
      <button
        onClick={() => onToggle(!emailNotifications)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
          emailNotifications ? 'bg-blue-600' : 'bg-gray-300'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            emailNotifications ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  )
}

export default NotificationSettings