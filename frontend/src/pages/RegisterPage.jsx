import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useNavigate, Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import Button from '../components/common/Button'
import RoleSelector from '../components/auth/RoleSelector'

const RegisterPage = () => {
  const [searchParams] = useSearchParams()
  const defaultRole = searchParams.get('role') || ''
  const [form, setForm] = useState({ email: '', password: '', fullName: '', companyName: '', phone: '', role: defaultRole })
  const { register } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await register(form)
      toast.success('Account created! Please login.')
      navigate('/login')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-900 to-blue-900 p-4">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="glass w-full max-w-md p-8 rounded-2xl shadow-2xl backdrop-blur-md">
        <h2 className="text-3xl font-bold text-center text-white">Create Account</h2>
        <form onSubmit={handleSubmit} className="mt-6 space-y-3">
          <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-300" required />
          <input type="password" placeholder="Password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-300" required />
          <input type="text" placeholder="Full Name" value={form.fullName} onChange={e => setForm({...form, fullName: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white" required />
          <input type="text" placeholder="Company Name" value={form.companyName} onChange={e => setForm({...form, companyName: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white" />
          <input type="tel" placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white" />
          <RoleSelector value={form.role} onChange={(role) => setForm({...form, role})} />
          <Button type="submit" variant="primary" className="w-full">Register</Button>
        </form>
        <p className="mt-4 text-center text-gray-200">Already have an account? <Link to="/login" className="text-blue-300 hover:underline">Sign In</Link></p>
      </motion.div>
    </div>
  )
}
export default RegisterPage