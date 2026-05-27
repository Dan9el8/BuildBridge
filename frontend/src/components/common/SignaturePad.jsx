import { useRef, useState } from 'react'
import SignatureCanvas from 'react-signature-canvas'
import Button from './Button'

const SignaturePad = ({ onSave }) => {
  const sigRef = useRef()
  const [isEmpty, setIsEmpty] = useState(true)

  const clear = () => { sigRef.current.clear(); setIsEmpty(true) }
  const save = () => {
    if (sigRef.current.isEmpty()) return alert('Please sign first')
    const dataURL = sigRef.current.getTrimmedCanvas().toDataURL('image/png')
    onSave(dataURL)
  }

  return (
    <div className="border rounded p-2 bg-white">
      <SignatureCanvas ref={sigRef} canvasProps={{ width: 500, height: 200, className: 'w-full border rounded' }} onEnd={() => setIsEmpty(sigRef.current.isEmpty())} />
      <div className="flex justify-between mt-2">
        <Button variant="secondary" onClick={clear}>Clear</Button>
        <Button onClick={save}>Save Signature</Button>
      </div>
    </div>
  )
}
export default SignaturePad