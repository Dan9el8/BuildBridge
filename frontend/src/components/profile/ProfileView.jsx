import { useState, useEffect } from 'react'
import { getProfile } from '../../services/userService'
import { FaUserCircle } from 'react-icons/fa'
import Button from '../common/Button'

const ProfileView = ({ onEdit }) => {
  const [profile, setProfile] = useState(null)
  useEffect(() => { getProfile().then(res => setProfile(res.data)) }, [])
  if (!profile) return <div>Loading...</div>
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6 flex items-center space-x-6">
      {profile.avatarUrl ? <img src={profile.avatarUrl} className="w-24 h-24 rounded-full object-cover" /> : <FaUserCircle size={96} className="text-gray-400" />}
      <div className="flex-1">
        <h2 className="text-2xl font-bold">{profile.fullName}</h2>
        <p className="text-gray-600">{profile.email}</p>
        <p className="text-sm">{profile.companyName} • {profile.role}</p>
        <Button onClick={onEdit} variant="secondary" className="mt-3">Edit Profile</Button>
      </div>
    </div>
  )
}
export default ProfileView