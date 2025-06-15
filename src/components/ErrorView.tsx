interface ErrorViewProps {
  error: string
  onStartNew: () => void
}

const ErrorView = ({ error, onStartNew }: ErrorViewProps) => {
  return (
    <div className="error-view">
      <div className="error-content">
        <div className="error-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
            <line x1="15" y1="9" x2="9" y2="15" stroke="currentColor" strokeWidth="2"/>
            <line x1="9" y1="9" x2="15" y2="15" stroke="currentColor" strokeWidth="2"/>
          </svg>
        </div>
        <h3 className="error-title">Extraction Failed</h3>
        <p className="error-message">{error}</p>
        <button className="retry-btn" onClick={onStartNew}>
          Try Again
        </button>
      </div>
    </div>
  )
}

export default ErrorView
