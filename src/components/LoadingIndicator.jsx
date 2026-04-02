const MESSAGES = [
  'Interpreting your vision...',
  'Mixing colors and textures...',
  'Rendering artistic details...',
  'Applying style transfer...',
  'Almost there...',
]

import { useState, useEffect } from 'react'

export default function LoadingIndicator() {
  const [messageIndex, setMessageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % MESSAGES.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="result-section">
      <div className="loading-section">
        <div className="loading-orb">
          <div className="loading-orb-inner" />
          <div className="loading-ring ring-primary" />
          <div className="loading-ring ring-secondary" />
        </div>
        <p className="loading-text">{MESSAGES[messageIndex]}</p>
        <div className="loading-progress">
          <div className="loading-progress-bar" />
        </div>
      </div>
    </div>
  )
}
