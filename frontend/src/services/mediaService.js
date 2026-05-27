import api from './api'

export const uploadMedia = (stepId, file) => {
  const formData = new FormData()
  formData.append('file', file)
  return api.post(`/steps/${stepId}/media`, formData, { headers: { 'Content-Type': 'multipart/form-data' } })
}
export const deleteMedia = (mediaId) => api.delete(`/media/${mediaId}`)