import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaPlus, FaEdit, FaTrash, FaEye, FaShareAlt } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import { useProjects } from '../hooks/useProjects'
import Loader from '../components/common/Loader'
import Button from '../components/common/Button'
import Modal from '../components/common/Modal'
import ProjectForm from '../components/projects/ProjectForm'
import { deleteProject, publishProject } from '../services/projectService'
import toast from 'react-hot-toast'

const OwnerDashboard = () => {
  const { projects, loading, error, refetch } = useProjects(false)
  const [showCreateModal, setShowCreateModal] = useState(false)

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await deleteProject(id)
        toast.success('Project deleted')
        refetch()
      } catch (err) {
        toast.error('Failed to delete project')
      }
    }
  }

  const handlePublish = async (id) => {
    try {
      await publishProject(id)
      toast.success('Project published! Contractors can now see it.')
      refetch()
    } catch (err) {
      toast.error('Failed to publish project')
    }
  }

  if (loading) return <Loader />
  if (error) return <div className="ml-72 p-6 text-red-500">Error loading projects</div>

  return (
    <>
      <Sidebar />
      <div className="ml-72 min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="p-6 md:p-8">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8 flex flex-wrap justify-between items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                My Projects
              </h1>
              <p className="text-gray-600 dark:text-gray-300 mt-1">Manage your projects, track proposals, and monitor progress</p>
            </div>
            <Button onClick={() => setShowCreateModal(true)} variant="primary" className="flex items-center gap-2">
              <FaPlus /> New Project
            </Button>
          </motion.div>

          {/* Projects Grid */}
          {projects.length === 0 ? (
            <div className="text-center py-16 bg-white/50 dark:bg-gray-800/50 rounded-2xl backdrop-blur-sm">
              <FaPlus className="text-5xl text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300">No projects yet</h3>
              <p className="text-gray-500 dark:text-gray-400 mt-2">Create your first project to start receiving proposals.</p>
              <Button onClick={() => setShowCreateModal(true)} variant="primary" className="mt-4">Create Project</Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
                >
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold text-gray-800 dark:text-white line-clamp-1">
                        {project.title}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        project.status === 'OPEN' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                        project.status === 'DRAFT' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                        'bg-gray-100 text-gray-800 dark:bg-gray-700'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2 mb-3">
                      {project.description}
                    </p>
                    <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                      <span>Budget: ${project.budget}</span>
                      <span className="mx-2">•</span>
                      <span>{project.location}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Link to={`/projects/${project.id}`} className="flex-1">
                        <Button variant="outline" className="w-full flex items-center justify-center gap-1 text-sm">
                          <FaEye /> Details
                        </Button>
                      </Link>
                      {project.status === 'DRAFT' && (
                        <>
                          <Link to={`/projects/${project.id}/edit`} className="flex-1">
                            <Button variant="secondary" className="w-full flex items-center justify-center gap-1 text-sm">
                              <FaEdit /> Edit
                            </Button>
                          </Link>
                          <Button onClick={() => handlePublish(project.id)} variant="primary" className="flex-1 flex items-center justify-center gap-1 text-sm">
                            <FaShareAlt /> Publish
                          </Button>
                        </>
                      )}
                      {project.status !== 'IN_PROGRESS' && (
                        <Button onClick={() => handleDelete(project.id)} variant="danger" className="flex items-center justify-center gap-1 text-sm px-3">
                          <FaTrash />
                        </Button>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Create Project Modal */}
      <Modal isOpen={showCreateModal} onClose={() => setShowCreateModal(false)} title="Create New Project">
        <ProjectForm onSuccess={() => { setShowCreateModal(false); refetch(); }} />
      </Modal>
    </>
  )
}

export default OwnerDashboard