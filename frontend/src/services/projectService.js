import api from './api'

export const getOpenProjects = () => api.get('/projects/open')
export const getMyProjects = () => api.get('/projects/my')
export const getProjectById = (id) => api.get(`/projects/${id}`)
export const createProject = (data) => api.post('/projects', data)
export const updateProject = (id, data) => api.put(`/projects/${id}`, data)
export const deleteProject = (id) => api.delete(`/projects/${id}`)
export const publishProject = (id) => api.patch(`/projects/${id}/publish`)