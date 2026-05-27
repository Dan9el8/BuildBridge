import { createContext, useState, useEffect } from 'react'
import { login as loginApi, register as registerApi } from '../services/authService'

export const AuthContext = createContext(null)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    if (token && userData) {
      setUser(JSON.parse(userData))
    }
    setLoading(false)
  }, [])

  const login = async (credentials) => {
    const res = await loginApi(credentials)
    localStorage.setItem('token', res.data.token)
    localStorage.setItem('user', JSON.stringify({ id: res.data.id, email: res.data.email, role: res.data.role }))
    setUser({ id: res.data.id, email: res.data.email, role: res.data.role })
    return res.data
  }

  const register = async (data) => registerApi(data)

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}