import Sidebar from '../components/layout/Sidebar'
import ProfileView from '../components/profile/ProfileView'
import ProfileEditForm from '../components/profile/ProfileEditForm'
import DeleteAccountButton from '../components/profile/DeleteAccountButton'
import { useState } from 'react'

const ProfilePage = () => {
  const [editMode, setEditMode] = useState(false)
  return (
    <div className="ml-72 p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        {editMode ? <ProfileEditForm onCancel={() => setEditMode(false)} onSuccess={() => setEditMode(false)} /> : <ProfileView onEdit={() => setEditMode(true)} />}
        <DeleteAccountButton />
      </div>
    </div>
  )
}
export default ProfilePage