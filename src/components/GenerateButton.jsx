export default function GenerateButton({ onClick, disabled, isGenerating, text = 'Generate Image' }) {
  return (
    <button
      id="generate-button"
      className="generate-btn"
      onClick={onClick}
      disabled={disabled}
      type="button"
    >
      {isGenerating ? (
        <>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ animation: 'ringRotate 1s linear infinite' }}>
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
          </svg>
          Generating...
        </>
      ) : (
        <>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
          {text}
          <span style={{ opacity: 0.5, fontSize: '0.8rem', marginLeft: 8 }}>⌘↵</span>
        </>
      )}
    </button>
  )
}
