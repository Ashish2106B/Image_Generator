export default function ResultDisplay({ result, onDownload, onNewGeneration }) {
  return (
    <div className="result-section">
      <div className="result-card">
        <div className="result-image-container">
          <img
            className="result-image"
            src={result.imageUrl}
            alt={result.prompt}
            loading="lazy"
          />
          <div className="result-badge">
            <span className="result-badge-dot" />
            AI Masterpiece
            {result.style && <span className="style-tag">{result.style}</span>}
          </div>
        </div>
        <div className="result-footer">
          <div className="result-info">
            <p className="result-prompt-label">Prompt</p>
            <p className="result-prompt-text" title={result.prompt}>
              {result.prompt}
            </p>
          </div>
          <div className="result-actions">
            <button className="action-btn download" onClick={onDownload} type="button" aria-label="Download image">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Save
            </button>
            <button className="action-btn new" onClick={onNewGeneration} type="button" aria-label="Generate new image">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="23 4 23 10 17 10" />
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
              </svg>
              New
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
