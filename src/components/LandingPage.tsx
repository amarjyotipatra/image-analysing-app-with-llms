import { useRef } from 'react'

interface LandingPageProps {
  onFileSelect: (file: File) => void
}

const LandingPage = ({ onFileSelect }: LandingPageProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      // Check if file type is valid
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png']
      if (validTypes.includes(file.type)) {
        onFileSelect(file)
      } else {
        alert('Please select a valid image file (.jpg, .jpeg, .png)')
        if (fileInputRef.current) {
          fileInputRef.current.value = ''
        }
      }
    }
  }

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    const files = event.dataTransfer.files
    if (files.length > 0) {
      const file = files[0]
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png']
      if (validTypes.includes(file.type)) {
        onFileSelect(file)
      } else {
        alert('Please select a valid image file (.jpg, .jpeg, .png)')
      }
    }
  }

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
  }

  const handleChooseFile = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="landing-page">
      <div 
        className="upload-area"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <div className="upload-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="14,2 14,8 20,8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="16" y1="13" x2="8" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="16" y1="17" x2="8" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="10,9 9,9 8,9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        
        <button 
          className="choose-file-btn"
          onClick={handleChooseFile}
        >
          Choose file to Upload
        </button>
        
        <p className="upload-text">or</p>
        <p className="drag-text">drag and drop file here</p>
        
        <input
          ref={fileInputRef}
          type="file"
          accept=".jpg,.jpeg,.png"
          onChange={handleFileChange}
          style={{ display: 'none' }}
        />
      </div>
    </div>
  )
}

export default LandingPage
