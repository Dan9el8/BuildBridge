import api from './api'

export const submitProposal = (projectId, data) => api.post(`/proposals/project/${projectId}`, data)
export const getIncomingProposals = () => api.get('/proposals/incoming')
export const getMyProposals = () => api.get('/proposals/my')
export const acceptProposal = (proposalId) => api.put(`/proposals/${proposalId}/accept`)
export const rejectProposal = (proposalId) => api.put(`/proposals/${proposalId}/reject`)