import { ReceiptData } from '../types/receipt'

interface ResultsViewProps {
  data: ReceiptData
  onStartNew: () => void
}

const ResultsView = ({ data, onStartNew }: ResultsViewProps) => {
  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency === 'CAD' ? 'CAD' : 'USD'
    }).format(amount)
  }

  return (
    <div className="results-view">
      <div className="results-container">
        <div className="receipt-image-section">
          <div className="receipt-image-container">
            <img 
              src={`http://localhost:3000${data.image_url}`} 
              alt="Receipt" 
              className="receipt-image"
            />
            <div className="image-label">Receipt Image</div>
          </div>
        </div>
        
        <div className="receipt-details-section">
          <div className="receipt-details">
            <div className="detail-group">
              <h3 className="vendor-name">{data.vendor_name}</h3>
              <p className="receipt-date">{data.date}</p>
              <p className="receipt-currency">{data.currency}</p>
            </div>
            
            <div className="items-section">
              {data.receipt_items.map((item, index) => (
                <div key={index} className="receipt-item">
                  <span className="item-name">{item.item_name}</span>
                  <span className="item-cost">
                    {formatCurrency(item.item_cost, data.currency)}
                  </span>
                </div>
              ))}
              
              {data.receipt_items.length > 4 && (
                <div className="more-items-indicator">
                  <span>⋮</span>
                </div>
              )}
            </div>
            
            <div className="receipt-totals">
              <div className="receipt-item">
                <span className="item-name">GST/Tax</span>
                <span className="item-cost">
                  {formatCurrency(data.tax, data.currency)}
                </span>
              </div>
              
              <div className="receipt-item total-item">
                <span className="item-name">Total</span>
                <span className="item-cost">
                  {formatCurrency(data.total, data.currency)}
                </span>
              </div>
            </div>
          </div>
          
          <div className="scroll-indicator">
            <div className="scroll-bar">
              <div className="scroll-thumb"></div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="results-actions">
        <button className="new-extraction-btn" onClick={onStartNew}>
          Start New Extraction
        </button>
      </div>
    </div>
  )
}

export default ResultsView
