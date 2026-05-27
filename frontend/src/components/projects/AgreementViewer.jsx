// src/components/projects/AgreementViewer.jsx
import { useState, useEffect, useRef } from 'react'
import { useParams } from 'react-router-dom'
import { useAuth } from '../../hooks/useAuth'
import SignaturePad from '../common/SignaturePad'
import Button from '../common/Button'
import Modal from '../common/Modal'
import toast from 'react-hot-toast'
import { FaDownload, FaSignature, FaCheckCircle, FaClock, FaEye } from 'react-icons/fa'

const AgreementViewer = () => {
  const { id } = useParams()
  const { user } = useAuth()
  const [project, setProject] = useState(null)
  const [signatureStatus, setSignatureStatus] = useState({ ownerSigned: false, contractorSigned: false, fullySigned: false })
  const [showSignatureModal, setShowSignatureModal] = useState(false)
  const [showPdfModal, setShowPdfModal] = useState(false)
  const [loading, setLoading] = useState(true)
  const [signing, setSigning] = useState(false)
  const iframeRef = useRef()

  const isOwner = user?.role === 'PROJECT_OWNER'
  const currentUserSigned = isOwner ? signatureStatus.ownerSigned : signatureStatus.contractorSigned
  const canSign = !currentUserSigned && !signatureStatus.fullySigned

  useEffect(() => {
    fetchAgreementStatus()
    fetchProjectDetails()
  }, [id])

  const fetchProjectDetails = async () => {
    try {
      const res = await getProjectById(id)
      setProject(res.data)
    } catch (error) {
      console.error('Failed to load project', error)
    }
  }

  const fetchAgreementStatus = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/projects/${id}/agreement/signature-status`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
      if (res.ok) {
        const data = await res.json()
        setSignatureStatus(data)
      }
    } catch (error) {
      console.error('Failed to fetch signature status', error)
    } finally {
      setLoading(false)
    }
  }

  const downloadAgreement = () => {
    window.open(`${import.meta.env.VITE_API_URL}/projects/${id}/agreement/download`, '_blank')
  }

  const handleSignatureSave = async (signatureDataURL) => {
    setSigning(true)
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/projects/${id}/agreement/sign`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          signatureData: signatureDataURL,
          signerName: user?.fullName || user?.email,
          consent: true
        })
      })
      if (response.ok) {
        toast.success('Agreement signed successfully!')
        setShowSignatureModal(false)
        fetchAgreementStatus()
      } else {
        const error = await response.json()
        toast.error(error.message || 'Failed to sign')
      }
    } catch (error) {
      toast.error('Network error. Please try again.')
    } finally {
      setSigning(false)
    }
  }

  if (loading) return <div className="text-center py-10">Loading agreement details...</div>

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b dark:border-gray-700 flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-bold">Project Agreement</h2>
          {project && <p className="text-gray-600 dark:text-gray-300 mt-1">{project.title}</p>}
        </div>
        <div className="flex gap-3">
          <Button onClick={downloadAgreement} variant="outline" className="flex items-center gap-2">
            <FaDownload /> Download PDF
          </Button>
          <Button onClick={() => setShowPdfModal(true)} variant="secondary" className="flex items-center gap-2">
            <FaEye /> View Agreement
          </Button>
          {canSign && (
            <Button onClick={() => setShowSignatureModal(true)} variant="primary" className="flex items-center gap-2">
              <FaSignature /> Sign Agreement
            </Button>
          )}
        </div>
      </div>

      {/* Signature Status */}
      <div className="p-6">
        <h3 className="text-lg font-semibold mb-4">Signature Status</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
            <div>
              <p className="font-medium">Project Owner</p>
              <p className="text-sm text-gray-500">{isOwner ? 'You' : project?.ownerName}</p>
            </div>
            {signatureStatus.ownerSigned ? (
              <div className="flex items-center text-green-600"><FaCheckCircle className="mr-2" /> Signed</div>
            ) : (
              <div className="flex items-center text-yellow-600"><FaClock className="mr-2" /> Pending</div>
            )}
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
            <div>
              <p className="font-medium">Contractor</p>
              <p className="text-sm text-gray-500">{!isOwner ? 'You' : 'Assigned Contractor'}</p>
            </div>
            {signatureStatus.contractorSigned ? (
              <div className="flex items-center text-green-600"><FaCheckCircle className="mr-2" /> Signed</div>
            ) : (
              <div className="flex items-center text-yellow-600"><FaClock className="mr-2" /> Pending</div>
            )}
          </div>
        </div>
        {signatureStatus.fullySigned && (
          <div className="mt-4 p-3 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 rounded-lg text-center">
            ✅ Both parties have signed. The agreement is legally binding.
          </div>
        )}
      </div>

      {/* Signature Modal */}
      <Modal isOpen={showSignatureModal} onClose={() => setShowSignatureModal(false)} title="Sign Agreement">
        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-300">
            By signing below, you agree to the terms and conditions outlined in the agreement.
          </p>
          <SignaturePad onSave={handleSignatureSave} />
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setShowSignatureModal(false)}>Cancel</Button>
          </div>
        </div>
      </Modal>

      {/* PDF Viewer Modal */}
      <Modal isOpen={showPdfModal} onClose={() => setShowPdfModal(false)} title="Agreement Document" size="lg">
        <div className="h-[70vh] w-full">
          <iframe
            ref={iframeRef}
            src={`${import.meta.env.VITE_API_URL}/projects/${id}/agreement/download`}
            className="w-full h-full border-0 rounded"
            title="Agreement PDF"
          />
        </div>
        <div className="mt-4 flex justify-end">
          <Button onClick={downloadAgreement} variant="primary">Download PDF</Button>
        </div>
      </Modal>
    </div>
  )
}

// Helper to fetch project by ID (if not already imported)
const getProjectById = async (id) => {
  const api = (await import('../../services/api')).default
  return api.get(`/projects/${id}`)
}

export default AgreementViewer