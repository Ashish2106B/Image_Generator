export default function StudioSwitcher({ activeTab, onTabChange, disabled }) {
  return (
    <div className="studio-switcher">
      <button
        className={`studio-tab ${activeTab === 'image' ? 'active' : ''}`}
        onClick={() => onTabChange('image')}
        disabled={disabled}
        type="button"
        aria-pressed={activeTab === 'image'}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
        Image Studio
      </button>
      <button
        className={`studio-tab ${activeTab === 'text' ? 'active' : ''}`}
        onClick={() => onTabChange('text')}
        disabled={disabled}
        type="button"
        aria-pressed={activeTab === 'text'}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
        Text Studio
      </button>
      <div 
        className="studio-indicator" 
        style={{ 
          transform: `translateX(${activeTab === 'image' ? '0' : '100%'})` 
        }} 
      />
    </div>
  )
}
