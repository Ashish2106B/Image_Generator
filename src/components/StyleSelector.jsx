const STYLES = [
  { id: 'photorealistic', label: '📷 Photorealistic' },
  { id: 'anime', label: '🎌 Anime' },
  { id: 'watercolor', label: '🎨 Watercolor' },
  { id: 'oil-painting', label: '🖼️ Oil Painting' },
  { id: '3d-render', label: '💎 3D Render' },
  { id: 'pixel-art', label: '👾 Pixel Art' },
  { id: 'cyberpunk', label: '🌆 Cyberpunk' },
  { id: 'fantasy', label: '🐉 Fantasy' },
]

export default function StyleSelector({ selected, onSelect, disabled }) {
  return (
    <div className="style-section">
      <label className="prompt-label">Style (optional)</label>
      <div className="style-chips">
        {STYLES.map((style) => (
          <button
            key={style.id}
            className={`style-chip ${selected === style.id ? 'active' : ''}`}
            onClick={() => onSelect(selected === style.id ? '' : style.id)}
            disabled={disabled}
            type="button"
            aria-pressed={selected === style.id}
          >
            {style.label}
          </button>
        ))}
      </div>
    </div>
  )
}
