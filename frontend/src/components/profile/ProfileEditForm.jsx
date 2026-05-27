import { useState, useEffect } from 'react'
import { getProfile, updateProfile } from '../../services/userService'
import toast from 'react-hot-toast'
import Button from '../common/Button'

const ProfileEditForm = ({ onCancel, onSuccess }) => {
  const [form, setForm] = useState({ fullName: '', companyName: '', phone: '' })
  useEffect(() => { getProfile().then(res => setForm(res.data)) }, [])
  const handleSubmit = async (e) => {
    e.preventDefault()
    try { await updateProfile(form); toast.success('Profile updated'); onSuccess() } catch (err) { toast.error('Update failed') }
  }
  return (
    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 space-y-4">
      <input placeholder="Full Name" value={form.fullName} onChange={e => setForm({...form, fullName: e.target.value})} className="w-full p-2 border rounded" />
      <input placeholder="Company" value={form.companyName} onChange={e => setForm({...form, companyName: e.target.value})} className="w-full p-2 border rounded" />
      <input placeholder="Phone" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="w-full p-2 border rounded" />
      <div className="flex space-x-2"><Button type="submit">Save</Button><Button variant="secondary" onClick={onCancel}>Cancel</Button></div>
    </form>
  )
}
export default ProfileEditForm