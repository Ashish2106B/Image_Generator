const MAX_CHARS = 500

export default function PromptInput({ value, onChange, onKeyDown, disabled, placeholder = "Describe your image..." }) {
  const charCount = value.length
  const isNearLimit = charCount > MAX_CHARS * 0.85

  return (
    <div className="prompt-section">
      <label className="prompt-label" htmlFor="prompt-input">
        Creative Instruction
      </label>
      <div className="prompt-input-wrapper">
        <textarea
          id="prompt-input"
          className="prompt-input"
          placeholder={placeholder}
          value={value}
          onChange={(e) => {
            if (e.target.value.length <= MAX_CHARS) {
              onChange(e.target.value)
            }
          }}
          onKeyDown={onKeyDown}
          disabled={disabled}
          maxLength={MAX_CHARS}
          aria-label="Generation prompt"
        />
        <span className={`char-count ${isNearLimit ? 'near-limit' : ''}`}>
          {charCount}/{MAX_CHARS}
        </span>
      </div>
    </div>
  )
}
