import { useSteps } from '../../hooks/useSteps'
import { FaCheckCircle, FaClock, FaHourglassHalf } from 'react-icons/fa'
import MediaUpload from './MediaUpload'
import ApprovalButton from './ApprovalButton'
import ImageGallery from '../common/ImageGallery'

const StepTimeline = ({ projectId }) => {
  const { steps, loading, refetch } = useSteps(projectId)
  if (loading) return <div>Loading...</div>
  return (
    <div className="space-y-4">
      {steps.map(step => (
        <div key={step.id} className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
          <div className="flex justify-between items-center">
            <div><h3 className="text-xl font-bold">Step {step.stepOrder}: {step.title}</h3><p className="text-gray-600">{step.description}</p></div>
            <div className="flex items-center space-x-2">
              {step.status === 'APPROVED' && <FaCheckCircle className="text-green-500" />}
              {step.status === 'IN_PROGRESS' && <FaHourglassHalf className="text-yellow-500" />}
              {step.status === 'AWAITING_APPROVAL' && <FaClock className="text-blue-500" />}
              <span className="text-sm font-semibold">{step.status}</span>
            </div>
          </div>
          <ImageGallery media={step.media} />
          {step.status !== 'APPROVED' && step.type === 'WORK' && <MediaUpload stepId={step.id} onUpload={refetch} />}
          {step.status === 'AWAITING_APPROVAL' && <ApprovalButton stepId={step.id} onApprove={refetch} />}
        </div>
      ))}
    </div>
  )
}
export default StepTimeline