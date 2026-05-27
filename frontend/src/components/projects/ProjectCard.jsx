import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaMoneyBillWave } from 'react-icons/fa'

const ProjectCard = ({ project, showProposeButton = false }) => (
  <motion.div whileHover={{ y: -5 }} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
    <div className="p-5">
      <h3 className="text-xl font-bold">{project.title}</h3>
      <p className="text-gray-600 dark:text-gray-300 mt-1 line-clamp-2">{project.description}</p>
      <div className="flex items-center space-x-4 mt-3 text-sm text-gray-500">
        <span className="flex items-center"><FaMapMarkerAlt className="mr-1" /> {project.location}</span>
        <span className="flex items-center"><FaMoneyBillWave className="mr-1" /> ${project.budget}</span>
      </div>
      <div className="mt-4 flex justify-between items-center">
        <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">{project.status}</span>
        {showProposeButton ? <Link to={`/projects/${project.id}/propose`} className="text-blue-600 hover:underline">Submit Proposal →</Link> : <Link to={`/projects/${project.id}`} className="text-blue-600 hover:underline">View Details</Link>}
      </div>
    </div>
  </motion.div>
)
export default ProjectCard