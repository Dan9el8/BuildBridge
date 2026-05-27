// src/components/projects/ProjectDetail.jsx
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import { getProjectById } from '../../services/projectService'
import { getMyProposals, submitProposal } from '../../services/proposalService'
import { getSteps } from '../../services/stepService'
import Button from '../common/Button'
import Loader from '../common/Loader'
import Modal from '../common/Modal'
import ProposalForm from './ProposalForm'
import StepTimeline from '../steps/StepTimeline'
import toast from 'react-hot-toast'
import { FaDownload, FaFileAlt, FaCheckCircle, FaClock, FaMapMarkerAlt, FaMoneyBillWave } from 'react-icons/fa'

const ProjectDetail = () => {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [project, setProject] = useState(null)
  const [loading, setLoading] = useState(true)
  const [myProposal, setMyProposal] = useState(null)
  const [steps, setSteps] = useState([])
  const [showProposalModal, setShowProposalModal] = useState(false)

  const isOwner = user?.role === 'PROJECT_OWNER' && project?.ownerId === user?.id
  const isContractor = user?.role === 'CONTRACTOR'
  const canPropose = isContractor && project?.status === 'OPEN' && !myProposal
  const isInProgress = project?.status === 'IN_PROGRESS'

  useEffect(() => {
    fetchData()
  }, [id])

  const fetchData = async () => {
    setLoading(true)
    try {
      const [projectRes, stepsRes] = await Promise.all([
        getProjectById(id),
        getSteps(id).catch(() => ({ data: [] }))
      ])
      setProject(projectRes.data)
      setSteps(stepsRes.data)

      if (isContractor) {
        const proposalsRes = await getMyProposals()
        const existing = proposalsRes.data.find(p => p.projectId === parseInt(id))
        setMyProposal(existing)
      }
    } catch (error) {
      toast.error('Failed to load project details')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const downloadAgreement = () => {
    window.open(`${import.meta.env.VITE_API_URL}/projects/${id}/agreement/download`, '_blank')
  }

  const handleProposalSuccess = () => {
    setShowProposalModal(false)
    fetchData() // refresh to hide propose button
    toast.success('Proposal submitted successfully!')
  }

  if (loading) return <Loader />
  if (!project) return <div className="text-center py-10">Project not found</div>

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header card */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
        <div className="p-6 border-b dark:border-gray-700">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{project.title}</h1>
          <div className="flex flex-wrap gap-4 mt-3 text-gray-600 dark:text-gray-300">
            <span className="flex items-center gap-1"><FaMapMarkerAlt /> {project.location}</span>
            <span className="flex items-center gap-1"><FaMoneyBillWave /> ${project.budget}</span>
            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
              project.status === 'OPEN' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
              project.status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
              'bg-gray-100 text-gray-800'
            }`}>{project.status}</span>
          </div>
        </div>
        <div className="p-6">
          <h2 className="text-xl font-semibold mb-2">Description</h2>
          <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{project.description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button onClick={downloadAgreement} variant="outline" className="flex items-center gap-2">
              <FaDownload /> Download Agreement
            </Button>
            {canPropose && (
              <Button onClick={() => setShowProposalModal(true)} variant="primary">
                Submit Proposal
              </Button>
            )}
            {isInProgress && (
              <Button onClick={() => navigate(`/projects/${id}/steps`)} variant="secondary">
                View Steps
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Proposals section (only visible to owner) */}
      {isOwner && project.status === 'OPEN' && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
          <h2 className="text-xl font-semibold mb-4">Proposals</h2>
          <ProposalList projectId={id} onProposalAccepted={fetchData} />
        </div>
      )}

      {/* Steps timeline (if project in progress) */}
      {isInProgress && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
          <h2 className="text-xl font-semibold mb-4">Project Progress</h2>
          <StepTimeline projectId={id} />
        </div>
      )}

      {/* My proposal status (contractor) */}
      {myProposal && !canPropose && (
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
          <h2 className="text-xl font-semibold mb-2">Your Proposal</h2>
          <div className="flex items-center gap-2">
            {myProposal.status === 'PENDING' && <FaClock className="text-yellow-500" />}
            {myProposal.status === 'ACCEPTED' && <FaCheckCircle className="text-green-500" />}
            <span className="font-medium">Status: {myProposal.status}</span>
          </div>
          <p className="mt-2 text-gray-600 dark:text-gray-300">Bid: ${myProposal.bidAmount} | Est. days: {myProposal.estimatedDays}</p>
        </div>
      )}

      {/* Proposal Modal */}
      <Modal isOpen={showProposalModal} onClose={() => setShowProposalModal(false)} title="Submit Proposal">
        <ProposalForm projectId={id} onSuccess={handleProposalSuccess} onCancel={() => setShowProposalModal(false)} />
      </Modal>
    </div>
  )
}

// Internal component: ProposalList (for owner)
const ProposalList = ({ projectId, onProposalAccepted }) => {
  const [proposals, setProposals] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProposals = async () => {
      try {
        const res = await getMyProposals() // get all incoming proposals for owner
        const filtered = res.data.filter(p => p.projectId === parseInt(projectId))
        setProposals(filtered)
      } catch (error) {
        toast.error('Failed to load proposals')
      } finally {
        setLoading(false)
      }
    }
    fetchProposals()
  }, [projectId])

  const handleAccept = async (proposalId) => {
    try {
      await acceptProposal(proposalId)
      toast.success('Proposal accepted!')
      onProposalAccepted()
    } catch (error) {
      toast.error('Failed to accept proposal')
    }
  }

  const handleReject = async (proposalId) => {
    try {
      await rejectProposal(proposalId)
      toast.success('Proposal rejected')
      onProposalAccepted()
    } catch (error) {
      toast.error('Failed to reject proposal')
    }
  }

  if (loading) return <Loader />
  if (proposals.length === 0) return <p className="text-gray-500">No proposals yet.</p>

  return (
    <div className="space-y-4">
      {proposals.map(p => (
        <div key={p.id} className="border rounded-lg p-4 dark:border-gray-700">
          <div className="flex justify-between items-start">
            <div>
              <p className="font-semibold">{p.contractorName}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Bid: ${p.bidAmount} | Est. days: {p.estimatedDays}</p>
              <p className="text-sm mt-1">{p.coverLetter}</p>
            </div>
            {p.status === 'PENDING' && (
              <div className="flex gap-2">
                <Button variant="primary" onClick={() => handleAccept(p.id)}>Accept</Button>
                <Button variant="danger" onClick={() => handleReject(p.id)}>Reject</Button>
              </div>
            )}
            {p.status !== 'PENDING' && (
              <span className={`px-2 py-1 rounded text-xs font-semibold ${
                p.status === 'ACCEPTED' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>{p.status}</span>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default ProjectDetail