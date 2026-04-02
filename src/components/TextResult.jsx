import { useState } from 'react'

export default function TextResult({ result, onNewGeneration }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(result.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="result-section">
      <div className="result-card text-result-card">
        <div className="text-result-header">
          <div className="result-badge">
            <span className="result-badge-dot" />
            AI Intelligence
          </div>
          <button 
            className={`action-btn copy-btn ${copied ? 'success' : ''}`} 
            onClick={handleCopy}
            type="button"
          >
            {copied ? (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Copied!
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
                Copy
              </>
            )}
          </button>
        </div>
        
        <div className="text-result-content">
          <p className="result-prompt-label">Inquiry</p>
          <p className="text-result-prompt">{result.prompt}</p>
          
          <div className="divider" />
          
          <p className="result-prompt-label">Response</p>
          <div className="text-result-body">
            {result.content.split('\n').map((line, i) => (
              <p key={i}>{line || '\u00A0'}</p>
            ))}
          </div>
        </div>

        <div className="result-footer">
          <button className="action-btn new" onClick={onNewGeneration} type="button">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="23 4 23 10 17 10" />
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
            </svg>
            New Inquiry
          </button>
        </div>
      </div>
    </div>
  )
}
