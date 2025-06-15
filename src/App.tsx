import { useState } from 'react'
import LandingPage from './components/LandingPage'
import FilePreview from './components/FilePreview'
import LoadingView from './components/LoadingView'
import ResultsView from './components/ResultsView'
import ErrorView from './components/ErrorView'
import { ReceiptData } from './types/receipt'

type ViewState = 'landing' | 'preview' | 'loading' | 'results' | 'error'

function App() {
  const [currentView, setCurrentView] = useState<ViewState>('landing')
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [receiptData, setReceiptData] = useState<ReceiptData | null>(null)
  const [error, setError] = useState<string>('')

  const handleFileSelect = (file: File) => {
    setSelectedFile(file)
    setCurrentView('preview')
  }

  const handleCancel = () => {
    setSelectedFile(null)
    setCurrentView('landing')
    setError('')
  }

  const handleExtract = async () => {
    if (!selectedFile) return

    setCurrentView('loading')
    
    try {
      const formData = new FormData()
      formData.append('file', selectedFile)

      const response = await fetch('http://localhost:3000/receipt/extract-receipt-details', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error(`Failed to extract receipt: ${response.statusText}`)
      }

      const data = await response.json()
      setReceiptData(data)
      setCurrentView('results')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while extracting the receipt')
      setCurrentView('error')
    }
  }

  const handleStartNew = () => {
    setSelectedFile(null)
    setReceiptData(null)
    setError('')
    setCurrentView('landing')
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Receipt Extractor</h1>
      </header>
      
      <main className="app-main">
        {currentView === 'landing' && (
          <LandingPage onFileSelect={handleFileSelect} />
        )}
        
        {currentView === 'preview' && selectedFile && (
          <FilePreview 
            file={selectedFile} 
            onCancel={handleCancel}
            onExtract={handleExtract}
          />
        )}
        
        {currentView === 'loading' && (
          <LoadingView />
        )}
        
        {currentView === 'results' && receiptData && (
          <ResultsView 
            data={receiptData}
            onStartNew={handleStartNew}
          />
        )}
        
        {currentView === 'error' && (
          <ErrorView 
            error={error}
            onStartNew={handleStartNew}
          />
        )}
      </main>
    </div>
  )
}

export default App
