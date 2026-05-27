// src/components/auth/RegisterForm.jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import Button from '../common/Button'
import RoleSelector from './RoleSelector'
import { validatePassword, isValidEmail } from '../../utils/validators'
import { FaUser, FaEnvelope, FaLock, FaBuilding, FaPhone } from 'react-icons/fa'

const RegisterForm = () => {
  const [form, setForm] = useState({
    email: '',
    password: '',
    fullName: '',
    companyName: '',
    phone: '',
    role: 'CONTRACTOR',
  })
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Validation
    if (!isValidEmail(form.email)) {
      toast.error('Please enter a valid email address')
      return
    }
    const passwordValidation = validatePassword(form.password)
    if (!passwordValidation.valid) {
      toast.error(passwordValidation.errors[0])
      return
    }
    if (!form.fullName.trim()) {
      toast.error('Full name is required')
      return
    }
    if (!form.role) {
      toast.error('Please select a role')
      return
    }

    setLoading(true)
    try {
      await register(form)
      toast.success('Account created! Please login.')
      navigate('/login')
    } catch (err) {
      const message = err.response?.data?.message || 'Registration failed'
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <div className="relative">
        <FaUser className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={form.fullName}
          onChange={handleChange}
          className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>
      <div className="relative">
        <FaEnvelope className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>
      <div className="relative">
        <FaLock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="password"
          name="password"
          placeholder="Password (8+ chars, uppercase, lowercase, number, special)"
          value={form.password}
          onChange={handleChange}
          className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>
      <div className="relative">
        <FaBuilding className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          name="companyName"
          placeholder="Company Name (optional)"
          value={form.companyName}
          onChange={handleChange}
          className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className="relative">
        <FaPhone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number (optional)"
          value={form.phone}
          onChange={handleChange}
          className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <RoleSelector
        value={form.role}
        onChange={(role) => setForm({ ...form, role })}
      />
      <Button
        type="submit"
        variant="primary"
        className="w-full py-3 text-lg"
        disabled={loading}
      >
        {loading ? 'Creating account...' : 'Create Account'}
      </Button>
    </motion.form>
  )
}

export default RegisterForm