import FileUploader from '../common/FileUploader'
import { uploadMedia } from '../../services/mediaService'
import toast from 'react-hot-toast'

const MediaUpload = ({ stepId, onUpload }) => {
  const handleUpload = async (file) => {
    try {
      await uploadMedia(stepId, file)
      toast.success('Media uploaded!')
      onUpload()
    } catch (err) {
      toast.error('Upload failed')
    }
  }
  return <FileUploader onUpload={handleUpload} />
}
export default MediaUpload