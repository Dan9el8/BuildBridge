import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { submitProposal } from '../../services/proposalService'
import toast from 'react-hot-toast'
import Button from '../common/Button'

const ProposalForm = () => {
  const { id } = useParams()
  const [coverLetter, setCoverLetter] = useState('')
  const [bidAmount, setBidAmount] = useState('')
  const [estimatedDays, setEstimatedDays] = useState('')
  const navigate = useNavigate()
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await submitProposal(id, { coverLetter, bidAmount: parseFloat(bidAmount), estimatedDays: parseInt(estimatedDays) })
      toast.success('Proposal submitted!')
      navigate('/dashboard')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed')
    }
  }
  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-xl p-6 shadow">
      <h2 className="text-2xl font-bold mb-4">Submit Proposal</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea placeholder="Cover letter" rows="5" value={coverLetter} onChange={e => setCoverLetter(e.target.value)} className="w-full p-2 border rounded" required />
        <input type="number" step="0.01" placeholder="Bid amount ($)" value={bidAmount} onChange={e => setBidAmount(e.target.value)} className="w-full p-2 border rounded" required />
        <input type="number" placeholder="Estimated days" value={estimatedDays} onChange={e => setEstimatedDays(e.target.value)} className="w-full p-2 border rounded" required />
        <Button type="submit">Submit</Button>
      </form>
    </div>
  )
}
export default ProposalForm