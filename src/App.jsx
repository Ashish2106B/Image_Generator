import { useState, useCallback, useRef, useEffect } from 'react'
import PromptInput from './components/PromptInput'
import StyleSelector from './components/StyleSelector'
import GenerateButton from './components/GenerateButton'
import LoadingIndicator from './components/LoadingIndicator'
import ResultDisplay from './components/ResultDisplay'
import EmptyState from './components/EmptyState'
import HistoryGrid from './components/HistoryGrid'
import ErrorBanner from './components/ErrorBanner'
import StudioSwitcher from './components/StudioSwitcher'
import TextResult from './components/TextResult'

const HF_IMG_URL = 'https://router.huggingface.co/nscale/v1/images/generations'
const HF_TEXT_URL = 'https://router.huggingface.co/v1/chat/completions'
const HF_IMG_MODEL = 'stabilityai/stable-diffusion-xl-base-1.0'
const HF_TEXT_MODEL = 'meta-llama/Llama-3.1-8B-Instruct:fastest'
const HF_TOKEN = import.meta.env.VITE_HF_TOKEN

/**
 * Calls the Hugging Face image generation API.
 */
async function queryHuggingFace(promptText) {
  const response = await fetch(HF_IMG_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${HF_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      prompt: promptText,
      model: HF_IMG_MODEL,
      response_format: 'b64_json',
    }),
  })

  if (!response.ok) {
    const errorBody = await response.text().catch(() => '')
    throw new Error(`Image API error (${response.status}): ${errorBody || 'Unknown error'}`)
  }

  const result = await response.json()
  const b64 = result?.data?.[0]?.b64_json
  if (!b64) throw new Error('No image data returned.')

  const byteChars = atob(b64)
  const byteNumbers = new Uint8Array(byteChars.length)
  for (let i = 0; i < byteChars.length; i++) {
    byteNumbers[i] = byteChars.charCodeAt(i)
  }
  const blob = new Blob([byteNumbers], { type: 'image/png' })
  return URL.createObjectURL(blob)
}

/**
 * Calls the Hugging Face text generation API via the new Router.
 */
async function queryTextHF(promptText) {
  const response = await fetch(HF_TEXT_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${HF_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: HF_TEXT_MODEL,
      messages: [
        { role: 'user', content: promptText }
      ],
      max_tokens: 500,
    }),
  })

  if (!response.ok) {
    const errorBody = await response.text().catch(() => '')
    throw new Error(`Text API error (${response.status}): ${errorBody || 'Unknown error'}`)
  }

  const result = await response.json()
  return result.choices[0]?.message?.content || 'No response generated.'
}

function App() {
  const [activeTab, setActiveTab] = useState('image')
  const [prompt, setPrompt] = useState('')
  const [selectedStyle, setSelectedStyle] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  
  // States for Image Studio
  const [currentResult, setCurrentResult] = useState(null)
  const [imgHistory, setImgHistory] = useState([])
  
  // States for Text Studio
  const [currentTextResult, setCurrentTextResult] = useState(null)
  const [textHistory, setTextHistory] = useState([])
  
  const [error, setError] = useState(null)
  const blobUrlsRef = useRef([])

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim() || isGenerating) return
    if (!HF_TOKEN) {
      setError('AI Service is not configured. Please set VITE_HF_TOKEN in your .env file (local) or your deployment environment variables (production).')
      return
    }

    setIsGenerating(true)
    setError(null)

    try {
      if (activeTab === 'image') {
        setCurrentResult(null)
        const fullPrompt = selectedStyle ? `${prompt.trim()}, ${selectedStyle} style` : prompt.trim()
        const imageUrl = await queryHuggingFace(fullPrompt)
        blobUrlsRef.current.push(imageUrl)
        const result = { id: Date.now(), imageUrl, prompt: prompt.trim(), style: selectedStyle }
        setCurrentResult(result)
        setImgHistory(prev => [result, ...prev].slice(0, 9))
      } else {
        setCurrentTextResult(null)
        const textResult = await queryTextHF(prompt.trim())
        const result = { id: Date.now(), content: textResult, prompt: prompt.trim() }
        setCurrentTextResult(result)
        setTextHistory(prev => [result, ...prev].slice(0, 6))
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setIsGenerating(false)
    }
  }, [activeTab, prompt, selectedStyle, isGenerating])

  const handleKeyDown = useCallback(e => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') handleGenerate()
  }, [handleGenerate])

  const handleHistoryClick = useCallback(item => {
    if (activeTab === 'image') {
      setCurrentResult(item)
      setPrompt(item.prompt)
      setSelectedStyle(item.style || '')
    } else {
      setCurrentTextResult(item)
      setPrompt(item.prompt)
    }
  }, [activeTab])

  return (
    <>
      <div className="app-background">
        <div className="ambient-blob blob-1" />
        <div className="ambient-blob blob-2" />
        <div className="ambient-blob blob-3" />
      </div>
      <div className="grid-overlay" />

      <div className="app-container">
        <header className="app-header">
          <div className="app-logo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <h1 className="app-title">ImagineX</h1>
          <p className="app-subtitle">The next generation of creative intelligence. High-fidelity art and text at your command.</p>
        </header>

        <div className="generator-card">
          <StudioSwitcher 
            activeTab={activeTab} 
            onTabChange={(tab) => {
              setActiveTab(tab)
              setError(null)
            }}
            disabled={isGenerating}
          />
          
          <PromptInput
            value={prompt}
            onChange={setPrompt}
            onKeyDown={handleKeyDown}
            disabled={isGenerating}
            placeholder={activeTab === 'image' ? "Describe your vision..." : "Ask me anything..."}
          />
          
          {activeTab === 'image' && (
            <StyleSelector selected={selectedStyle} onSelect={setSelectedStyle} disabled={isGenerating} />
          )}
          
          <GenerateButton 
            onClick={handleGenerate} 
            disabled={!prompt.trim() || isGenerating} 
            isGenerating={isGenerating}
            text={activeTab === 'image' ? 'Generate Concept' : 'Generate Response'}
          />
        </div>

        {error && <ErrorBanner message={error} onDismiss={() => setError(null)} />}

        {isGenerating ? (
          <LoadingIndicator />
        ) : activeTab === 'image' ? (
          currentResult ? (
            <ResultDisplay result={currentResult} onNewGeneration={() => { setCurrentResult(null); setPrompt(''); }} />
          ) : <EmptyState />
        ) : (
          currentTextResult ? (
            <TextResult result={currentTextResult} onNewGeneration={() => { setCurrentTextResult(null); setPrompt(''); }} />
          ) : <EmptyState />
        )}

        <HistoryGrid 
          items={activeTab === 'image' ? imgHistory : textHistory} 
          onItemClick={handleHistoryClick} 
          isText={activeTab === 'text'}
        />

        <footer className="app-footer">
          <p className="footer-text">Built with React · Powered by Mistral & SDXL · ImagineX &copy; {new Date().getFullYear()}</p>
        </footer>
      </div>
    </>
  )
}

export default App
