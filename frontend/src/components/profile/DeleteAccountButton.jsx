import { useState } from 'react'
import { deleteAccount } from '../../services/userService'
import { useAuth } from '../../hooks/useAuth'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import Button from '../common/Button'
import Modal from '../common/Modal'

const DeleteAccountButton = () => {
  const [showConfirm, setShowConfirm] = useState(false)
  const { logout } = useAuth()
  const navigate = useNavigate()
  const handleDelete = async () => {
    try { await deleteAccount(); logout(); toast.success('Account deleted'); navigate('/') } catch (err) { toast.error('Deletion failed') }
  }
  return (
    <>
      <Button variant="danger" onClick={() => setShowConfirm(true)}>Delete Account</Button>
      <Modal isOpen={showConfirm} onClose={() => setShowConfirm(false)} title="Confirm Deletion">
        <p>Are you sure? This action is permanent.</p>
        <div className="flex justify-end space-x-2 mt-4"><Button variant="secondary" onClick={() => setShowConfirm(false)}>Cancel</Button><Button variant="danger" onClick={handleDelete}>Delete</Button></div>
      </Modal>
    </>
  )
}
export default DeleteAccountButton