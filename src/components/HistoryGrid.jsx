export default function HistoryGrid({ items, onItemClick, isText = false }) {
  return (
    <div className="history-section">
      <h3 className="history-title">Vault · Recent {isText ? 'Inquiries' : 'Generations'}</h3>
      <div className={`history-grid ${isText ? 'text-grid' : ''}`}>
        {items.map((item) => (
          <div
            key={item.id}
            className={`history-item ${isText ? 'text-item' : ''}`}
            onClick={() => onItemClick(item)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onItemClick(item)}
            aria-label={`View: ${item.prompt}`}
          >
            {isText ? (
              <div className="history-text-preview">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                <div className="history-text-prompt">{item.prompt}</div>
              </div>
            ) : (
              <>
                <img src={item.imageUrl} alt={item.prompt} loading="lazy" />
                <div className="history-item-overlay">
                  <div className="history-item-content">
                    <span className="history-item-prompt">{item.prompt}</span>
                    {item.style && <span className="history-item-style">{item.style}</span>}
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
