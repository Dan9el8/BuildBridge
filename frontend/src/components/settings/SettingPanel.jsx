// src/components/settings/SettingsPanel.jsx
import { useState, useEffect } from 'react'
import { getSettings, updateSettings, updateSubscription } from '../../services/settingsService'
import { useDarkMode } from '../../hooks/useDarkMode'
import DarkModeToggle from './DarkModeToggle'
import NotificationSettings from './NotificationSettings'
import SubscriptionSettings from './SubscriptionSettings'
import toast from 'react-hot-toast'

const SettingsPanel = () => {
  const [settings, setSettings] = useState({
    darkMode: false,
    emailNotifications: true,
    subscriptionPlan: 'BASIC'
  })
  const [loading, setLoading] = useState(true)
  const { setDarkMode } = useDarkMode()

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    try {
      const res = await getSettings()
      setSettings(res.data)
      setDarkMode(res.data.darkMode)
    } catch (error) {
      toast.error('Failed to load settings')
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateSettings = async (updates) => {
    try {
      const newSettings = { ...settings, ...updates }
      await updateSettings(newSettings)
      setSettings(newSettings)
      if (updates.darkMode !== undefined) setDarkMode(updates.darkMode)
      toast.success('Settings saved')
    } catch (error) {
      toast.error('Failed to save settings')
    }
  }

  const handleChangePlan = async (plan) => {
    try {
      await updateSubscription(plan)
      setSettings({ ...settings, subscriptionPlan: plan })
      toast.success(`Plan changed to ${plan}`)
    } catch (error) {
      toast.error('Failed to change plan')
    }
  }

  if (loading) return <div className="text-center py-10">Loading settings...</div>

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
        <h2 className="text-2xl font-bold mb-4">Preferences</h2>
        <DarkModeToggle darkMode={settings.darkMode} onToggle={(val) => handleUpdateSettings({ darkMode: val })} />
        <NotificationSettings
          emailNotifications={settings.emailNotifications}
          onToggle={(val) => handleUpdateSettings({ emailNotifications: val })}
        />
      </div>
      <SubscriptionSettings currentPlan={settings.subscriptionPlan} onChangePlan={handleChangePlan} />
    </div>
  )
}

export default SettingsPanel