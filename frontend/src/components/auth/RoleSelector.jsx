// src/components/auth/RoleSelector.jsx
import { motion } from 'framer-motion'
import { FaHardHat, FaBuilding } from 'react-icons/fa'

const RoleSelector = ({ value, onChange, disabled = false }) => {
  return (
    <div className="flex gap-3">
      <motion.button
        type="button"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => !disabled && onChange('CONTRACTOR')}
        className={`flex-1 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
          value === 'CONTRACTOR'
            ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
            : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <FaHardHat /> Contractor
      </motion.button>
      <motion.button
        type="button"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => !disabled && onChange('PROJECT_OWNER')}
        className={`flex-1 py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
          value === 'PROJECT_OWNER'
            ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
            : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <FaBuilding /> Project Owner
      </motion.button>
    </div>
  )
}

export default RoleSelector