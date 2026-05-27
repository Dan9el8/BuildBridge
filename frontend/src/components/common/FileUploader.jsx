import { useDropzone } from 'react-dropzone'
import { FaUpload } from 'react-icons/fa'

const FileUploader = ({ onUpload, accept = 'image/*,video/*', maxSize = 50 * 1024 * 1024 }) => {
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => onUpload(acceptedFiles[0]),
    accept: { 'image/*': [], 'video/*': [] },
    maxSize
  })
  return (
    <div {...getRootProps()} className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 text-center cursor-pointer hover:border-blue-500 transition">
      <input {...getInputProps()} />
      <FaUpload className="mx-auto text-3xl text-gray-400 mb-2" />
      {isDragActive ? <p>Drop the file here...</p> : <p>Drag & drop or click to upload</p>}
      <p className="text-xs text-gray-500 mt-1">Max 50MB (images/videos)</p>
    </div>
  )
}
export default FileUploader