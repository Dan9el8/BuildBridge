import { useState, useEffect } from 'react'
import { getSteps } from '../services/stepService'

export const useSteps = (projectId) => {
  const [steps, setSteps] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!projectId) return
    getSteps(projectId).then(res => { setSteps(res.data); setLoading(false) }).catch(() => setLoading(false))
  }, [projectId])

  return { steps, loading, refetch: () => getSteps(projectId).then(res => setSteps(res.data)) }
}