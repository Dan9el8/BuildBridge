import { useState, useEffect } from 'react'
import * as projectService from '../services/projectService'

export const useProjects = (openOnly = false) => {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = openOnly ? await projectService.getOpenProjects() : await projectService.getMyProjects()
        setProjects(res.data)
      } catch (err) {
        setError(err)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [openOnly])

  return { projects, loading, error, refetch: () => fetch() }
}