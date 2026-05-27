import { useParams } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import StepManager from '../components/steps/StepManager'
import StepTimeline from '../components/steps/StepTimeline'
import { useAuth } from '../hooks/useAuth'

const ProjectStepsPage = () => {
  const { id } = useParams()
  const { user } = useAuth()
  return (
    <div className="ml-72 p-6">
      {user?.role === 'CONTRACTOR' ? <StepManager projectId={id} /> : <StepTimeline projectId={id} />}
    </div>
  )
}
export default ProjectStepsPage