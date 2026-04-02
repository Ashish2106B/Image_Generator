export default function EmptyState() {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M12 18V6" />
          <path d="M6 12h12" />
        </svg>
      </div>
      <h3 className="empty-state-title">The Studio is Ready</h3>
      <p className="empty-state-text">
        Begin by defining your creative vision above. Choose a style,<br />
        and witness the power of Generative AI.
      </p>
    </div>
  )
}
