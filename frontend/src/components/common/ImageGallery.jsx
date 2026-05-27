import { useState } from 'react'
import { FaTimes } from 'react-icons/fa'

const ImageGallery = ({ media, onDelete }) => {
  const [preview, setPreview] = useState(null)
  if (!media.length) return null
  return (
    <div className="grid grid-cols-3 gap-2 mt-2">
      {media.map(m => (
        <div key={m.id} className="relative group">
          {m.fileType.startsWith('image/') ? (
            <img src={`${import.meta.env.VITE_API_URL}/media/${m.id}`} alt="media" className="w-full h-24 object-cover rounded cursor-pointer" onClick={() => setPreview(m.id)} />
          ) : (
            <video src={`${import.meta.env.VITE_API_URL}/media/${m.id}`} className="w-full h-24 object-cover rounded" controls />
          )}
          {onDelete && <button onClick={() => onDelete(m.id)} className="absolute top-1 right-1 bg-black/50 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition"><FaTimes size={12} /></button>}
        </div>
      ))}
      {preview && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center" onClick={() => setPreview(null)}>
          <img src={`${import.meta.env.VITE_API_URL}/media/${preview}`} alt="preview" className="max-w-[90vw] max-h-[90vh]" />
        </div>
      )}
    </div>
  )
}
export default ImageGallery