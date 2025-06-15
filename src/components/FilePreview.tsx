interface FilePreviewProps {
  file: File
  onCancel: () => void
  onExtract: () => void
}

const FilePreview = ({ file, onCancel, onExtract }: FilePreviewProps) => {
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="file-preview">
      <div className="file-info">
        <div className="file-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="14,2 14,8 20,8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div className="file-details">
          <h3 className="file-name">{file.name}</h3>
          <p className="file-meta">Uploaded by User</p>
          <p className="file-meta">Uploaded on {formatDate(new Date())}</p>
          <p className="file-size">{formatFileSize(file.size)}</p>
        </div>
      </div>
      
      <div className="file-actions">
        <button className="cancel-btn" onClick={onCancel}>
          Cancel
        </button>
        <button className="extract-btn" onClick={onExtract}>
          Extract Receipt Contents
        </button>
      </div>
    </div>
  )
}

export default FilePreview
