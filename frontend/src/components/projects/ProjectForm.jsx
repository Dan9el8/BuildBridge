import { useState } from 'react'
import { createProject } from '../../services/projectService'
import toast from 'react-hot-toast'
import Button from '../common/Button'

const ProjectForm = ({ onSuccess }) => {
  const [form, setForm] = useState({ title: '', description: '', budget: '', location: '' })
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await createProject({ ...form, budget: parseFloat(form.budget) })
      toast.success('Project created!')
      onSuccess()
    } catch (err) {
      toast.error('Failed to create project')
    }
  }
  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input placeholder="Title" value={form.title} onChange={e => setForm({...form, title: e.target.value})} className="w-full p-2 border rounded" required />
      <textarea placeholder="Description" rows="3" value={form.description} onChange={e => setForm({...form, description: e.target.value})} className="w-full p-2 border rounded" required />
      <input type="number" step="0.01" placeholder="Budget ($)" value={form.budget} onChange={e => setForm({...form, budget: e.target.value})} className="w-full p-2 border rounded" required />
      <input placeholder="Location" value={form.location} onChange={e => setForm({...form, location: e.target.value})} className="w-full p-2 border rounded" required />
      <Button type="submit">Create</Button>
    </form>
  )
}
export default ProjectForm