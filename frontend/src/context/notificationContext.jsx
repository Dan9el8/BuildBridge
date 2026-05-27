// src/context/NotificationContext.jsx
import { createContext, useState, useEffect, useContext, useCallback } from 'react'
import { useAuth } from '../hooks/useAuth'
import toast from 'react-hot-toast'
import { FaBell } from 'react-icons/fa'

const NotificationContext = createContext()

export const useNotifications = () => useContext(NotificationContext)

export const NotificationProvider = ({ children }) => {
  const { user } = useAuth()
  const [notifications, setNotifications] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [socket, setSocket] = useState(null)
  const [isConnected, setIsConnected] = useState(false)

  // Load existing notifications from backend (REST)
  const fetchNotifications = useCallback(async () => {
    if (!user) return
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/notifications`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
      if (response.ok) {
        const data = await response.json()
        setNotifications(data)
        setUnreadCount(data.filter(n => !n.read).length)
      }
    } catch (error) {
      console.error('Failed to fetch notifications:', error)
    }
  }, [user])

  // Mark a single notification as read
  const markAsRead = async (notificationId) => {
    try {
      await fetch(`${import.meta.env.VITE_API_URL}/notifications/${notificationId}/read`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
      setNotifications(prev =>
        prev.map(n => n.id === notificationId ? { ...n, read: true } : n)
      )
      setUnreadCount(prev => Math.max(0, prev - 1))
    } catch (error) {
      console.error('Failed to mark as read:', error)
    }
  }

  // Mark all as read
  const markAllAsRead = async () => {
    try {
      await fetch(`${import.meta.env.VITE_API_URL}/notifications/read-all`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
      setNotifications(prev => prev.map(n => ({ ...n, read: true })))
      setUnreadCount(0)
    } catch (error) {
      console.error('Failed to mark all as read:', error)
    }
  }

  // Delete a notification
  const deleteNotification = async (notificationId) => {
    try {
      await fetch(`${import.meta.env.VITE_API_URL}/notifications/${notificationId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
      const removed = notifications.find(n => n.id === notificationId)
      setNotifications(prev => prev.filter(n => n.id !== notificationId))
      if (removed && !removed.read) setUnreadCount(prev => Math.max(0, prev - 1))
    } catch (error) {
      console.error('Failed to delete notification:', error)
    }
  }

  // Show toast for new real‑time notification
  const showToast = (notification) => {
    toast.custom((t) => (
      <div className={`${t.visible ? 'animate-enter' : 'animate-leave'} max-w-md w-full bg-white dark:bg-gray-800 shadow-lg rounded-lg pointer-events-auto flex ring-1 ring-black ring-opacity-5`}>
        <div className="flex-1 w-0 p-4">
          <div className="flex items-start">
            <div className="flex-shrink-0 pt-0.5">
              <FaBell className="h-6 w-6 text-blue-500" />
            </div>
            <div className="ml-3 flex-1">
              <p className="text-sm font-medium text-gray-900 dark:text-white">{notification.title}</p>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{notification.message}</p>
            </div>
          </div>
        </div>
        <div className="flex border-l border-gray-200 dark:border-gray-700">
          <button onClick={() => { markAsRead(notification.id); toast.dismiss(t.id) }} className="w-full border border-transparent rounded-none rounded-r-lg p-4 flex items-center justify-center text-sm font-medium text-blue-600 hover:text-blue-500 focus:outline-none">
            Mark read
          </button>
        </div>
      </div>
    ), { duration: 5000 })
  }

  // WebSocket connection
  useEffect(() => {
    if (!user) return

    // Attempt to connect to WebSocket endpoint (adjust URL as needed)
    const wsUrl = `${import.meta.env.VITE_WS_URL || 'ws://localhost:8080'}/ws/notifications?token=${localStorage.getItem('token')}`
    const ws = new WebSocket(wsUrl)

    ws.onopen = () => {
      console.log('WebSocket connected')
      setIsConnected(true)
    }

    ws.onmessage = (event) => {
      const newNotification = JSON.parse(event.data)
      setNotifications(prev => [newNotification, ...prev])
      if (!newNotification.read) {
        setUnreadCount(prev => prev + 1)
        showToast(newNotification)
      }
    }

    ws.onerror = (error) => {
      console.error('WebSocket error:', error)
      setIsConnected(false)
    }

    ws.onclose = () => {
      console.log('WebSocket disconnected')
      setIsConnected(false)
    }

    setSocket(ws)

    return () => {
      if (ws) ws.close()
    }
  }, [user])

  // Fallback: poll every 30 seconds if WebSocket fails
  useEffect(() => {
    if (!user) return

    // Initial fetch
    fetchNotifications()

    // If WebSocket is not connected after 5 seconds, start polling
    const pollInterval = setInterval(() => {
      if (!isConnected) {
        fetchNotifications()
      }
    }, 30000) // every 30 seconds

    return () => clearInterval(pollInterval)
  }, [user, isConnected, fetchNotifications])

  const value = {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    isConnected,
    refetch: fetchNotifications
  }

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  )
}