import { useState, useEffect } from 'react'
import { defineSteps, getSteps } from '../../services/stepService'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import Button from '../common/Button'
import toast from 'react-hot-toast'

const StepManager = ({ projectId }) => {
  const [steps, setSteps] = useState([])
  useEffect(() => { loadSteps() }, [])
  const loadSteps = async () => { const res = await getSteps(projectId); setSteps(res.data) }
  const addStep = () => setSteps([...steps, { stepOrder: steps.length + 1, title: '', description: '', type: 'WORK' }])
  const updateStep = (idx, field, val) => { const s = [...steps]; s[idx][field] = val; setSteps(s) }
  const onDragEnd = (result) => {
    if (!result.destination) return
    const items = Array.from(steps)
    const [removed] = items.splice(result.source.index, 1)
    items.splice(result.destination.index, 0, removed)
    items.forEach((s, i) => s.stepOrder = i + 1)
    setSteps(items)
  }
  const save = async () => {
    try { await defineSteps(projectId, steps); toast.success('Steps saved!') } catch (err) { toast.error('Save failed') }
  }
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl">
      <h2 className="text-2xl font-bold mb-4">Define Project Steps</h2>
      <DragDropContext onDragEnd={onDragEnd}>
        <Droppable droppableId="steps">
          {(provided) => (
            <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-3">
              {steps.map((s, idx) => (
                <Draggable key={idx} draggableId={`step-${idx}`} index={idx}>
                  {(provided) => (
                    <div ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps} className="border p-3 rounded bg-gray-50 dark:bg-gray-700">
                      <div className="grid grid-cols-2 gap-2">
                        <input placeholder="Title" value={s.title} onChange={e => updateStep(idx, 'title', e.target.value)} className="p-1 border rounded" />
                        <select value={s.type} onChange={e => updateStep(idx, 'type', e.target.value)} className="p-1 border rounded"><option value="WORK">Work</option><option value="PAYMENT">Payment</option></select>
                        <textarea placeholder="Description" value={s.description} onChange={e => updateStep(idx, 'description', e.target.value)} className="col-span-2 p-1 border rounded" rows="2" />
                      </div>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
      <div className="mt-4 space-x-2"><Button onClick={addStep}>Add Step</Button><Button onClick={save}>Save Steps</Button></div>
    </div>
  )
}
export default StepManager