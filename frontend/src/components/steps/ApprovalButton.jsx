import { approveStep, rejectStep } from '../../services/stepService'
import toast from 'react-hot-toast'
import Button from '../common/Button'

const ApprovalButton = ({ stepId, onApprove }) => {
  const handleApprove = async () => { await approveStep(stepId); toast.success('Approved!'); onApprove() }
  const handleReject = async () => { await rejectStep(stepId); toast.success('Rejected'); onApprove() }
  return (
    <div className="flex space-x-2 mt-2">
      <Button variant="primary" onClick={handleApprove}>Approve</Button>
      <Button variant="danger" onClick={handleReject}>Reject</Button>
    </div>
  )
}
export default ApprovalButton