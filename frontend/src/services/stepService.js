import api from './api'

export const defineSteps = (projectId, steps) => api.post(`/projects/${projectId}/steps`, steps)
export const getSteps = (projectId) => api.get(`/projects/${projectId}/steps`)
export const updateStep = (projectId, stepId, data) => api.put(`/projects/${projectId}/steps/${stepId}`, data)
export const markStepReady = (stepId) => api.patch(`/projects/steps/${stepId}/ready`)
export const approveStep = (stepId) => api.patch(`/projects/steps/${stepId}/approve`)
export const rejectStep = (stepId) => api.patch(`/projects/steps/${stepId}/reject`)