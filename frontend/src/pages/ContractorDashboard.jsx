import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaBriefcase, FaSearch, FaFilter, FaMapMarkerAlt, FaMoneyBillWave, FaEye, FaPaperPlane, FaUserCircle } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import Sidebar from '../components/layout/Sidebar'
import { useProjects } from '../hooks/useProjects'
import Loader from '../components/common/Loader'
import Button from '../components/common/Button'

const ContractorDashboard = () => {
  const [activeTab, setActiveTab] = useState('available') // 'available' or 'my'
  const { projects: availableProjects, loading: loadingAvailable, error: errorAvailable, refetch: refetchAvailable } = useProjects(true)   // open projects
  const { projects: myProjects, loading: loadingMy, error: errorMy, refetch: refetchMy } = useProjects(false)                           // projects I'm part of (owner's projects if also owner, else empty)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterLocation, setFilterLocation] = useState('')

  const projects = activeTab === 'available' ? availableProjects : myProjects
  const loading = activeTab === 'available' ? loadingAvailable : loadingMy
  const error = activeTab === 'available' ? errorAvailable : errorMy

  const filteredProjects = projects.filter(p => {
    const matchSearch = searchTerm === '' || 
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchLocation = filterLocation === '' || 
      p.location.toLowerCase().includes(filterLocation.toLowerCase())
    return matchSearch && matchLocation
  })

  if (loading) return <Loader />
  if (error) return <div className="ml-72 p-6 text-red-500">Error loading projects</div>

  return (
    <>
      <Sidebar />
      <div className="ml-72 min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="p-6 md:p-8">
          {/* Header with Tabs */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Contractor Dashboard
            </h1>
            <div className="flex gap-4 mt-4 border-b border-gray-200 dark:border-gray-700">
              <button
                onClick={() => setActiveTab('available')}
                className={`pb-2 px-4 font-semibold transition-colors ${
                  activeTab === 'available'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
                }`}
              >
                Available Projects
              </button>
              <button
                onClick={() => setActiveTab('my')}
                className={`pb-2 px-4 font-semibold transition-colors ${
                  activeTab === 'my'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
                }`}
              >
                My Projects
              </button>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mt-2">
              {activeTab === 'available'
                ? 'Find and bid on projects that match your skills'
                : 'Projects you have created or are part of (via proposals)'}
            </p>
          </motion.div>

          {/* Search & Filter Bar */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-lg p-4 mb-8 flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by title or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="w-full md:w-64 relative">
              <FaFilter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Filter by location..."
                value={filterLocation}
                onChange={(e) => setFilterLocation(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <Button
              variant="secondary"
              onClick={activeTab === 'available' ? refetchAvailable : refetchMy}
              className="whitespace-nowrap"
            >
              Refresh
            </Button>
          </div>

          {/* Projects Grid */}
          {filteredProjects.length === 0 ? (
            <div className="text-center py-16 bg-white/50 dark:bg-gray-800/50 rounded-2xl backdrop-blur-sm">
              <FaBriefcase className="text-5xl text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300">No projects found</h3>
              <p className="text-gray-500 dark:text-gray-400 mt-2">
                {projects.length === 0
                  ? activeTab === 'available'
                    ? 'No open projects at the moment.'
                    : 'You are not yet part of any projects.'
                  : 'Try adjusting your search or filter.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -4 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
                >
                  <div className="p-5">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2 line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2 mb-3">
                      {project.description}
                    </p>
                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                      <span className="flex items-center gap-1"><FaMapMarkerAlt /> {project.location}</span>
                      <span className="flex items-center gap-1"><FaMoneyBillWave /> ${project.budget}</span>
                    </div>
                    <div className="flex gap-2">
                      <Link to={`/projects/${project.id}`} className="flex-1">
                        <Button variant="outline" className="w-full flex items-center justify-center gap-1">
                          <FaEye /> Details
                        </Button>
                      </Link>
                      {activeTab === 'available' && (
                        <Link to={`/projects/${project.id}/propose`} className="flex-1">
                          <Button variant="primary" className="w-full flex items-center justify-center gap-1">
                            <FaPaperPlane /> Propose
                          </Button>
                        </Link>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default ContractorDashboard