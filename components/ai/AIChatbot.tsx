import React, { useState, useRef, useEffect } from 'react'
import { FiSend, FiX, FiRefreshCw, FiFilm, FiStar, FiKey, FiCheck } from 'react-icons/fi'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

const CLEAN_PROMPTS = [
  'Recommend top mind-bending sci-fi movies',
  'Best psychological thrillers of the 90s',
  'Explain the ending of Inception',
  'Mind-blowing Christopher Nolan cinema facts'
]

// Formatter to render clean text with styled headings, bold labels, and bullet points
function FormattedMessage({ text }: { text: string }) {
  const lines = text.split('\n')
  return (
    <div className="space-y-2 text-sm leading-relaxed">
      {lines.map((line, idx) => {
        const clean = line.trim()
        if (!clean) return <div key={idx} className="h-1" />

        // Title / Heading line
        if (clean.startsWith('Cinephile AI Recommendation') || clean.startsWith('Inception Ending') || clean.startsWith('Christopher Nolan Cinema') || clean.startsWith('Welcome to Cinephile AI')) {
          return (
            <h4 key={idx} className="text-base font-extrabold text-cyan-400 border-b border-cyan-500/20 pb-1 mb-2">
              {clean.replace(/^#+\s*/, '')}
            </h4>
          )
        }

        // Numbered movie title
        if (/^[0-9]+\.\s/.test(clean)) {
          return (
            <p key={idx} className="font-bold text-white text-sm pt-2">
              {clean.replace(/\*\*/g, '')}
            </p>
          )
        }

        // Bullet point
        if (clean.startsWith('•') || clean.startsWith('-') || clean.startsWith('*')) {
          return (
            <p key={idx} className="pl-3 text-gray-300 text-xs sm:text-sm border-l border-cyan-500/40">
              {clean.replace(/^[\•\-\*]\s*/, '').replace(/\*\*/g, '')}
            </p>
          )
        }

        return (
          <p key={idx} className="text-gray-200 text-xs sm:text-sm">
            {clean.replace(/\*\*/g, '')}
          </p>
        )
      })}
    </div>
  )
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [showKeyModal, setShowKeyModal] = useState(false)
  const [customKey, setCustomKey] = useState('')
  const [keySaved, setKeySaved] = useState(false)

  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Welcome to Cinephile AI! I am your personal cinematic concierge and film scholar. Ask me for personalized movie recommendations, plot breakdowns, trivia, or director retrospectives!'
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const saved = localStorage.getItem('cinephile_openrouter_key')
    if (saved) setCustomKey(saved)
  }, [])

  const handleSaveKey = () => {
    if (customKey.trim()) {
      localStorage.setItem('cinephile_openrouter_key', customKey.trim())
    } else {
      localStorage.removeItem('cinephile_openrouter_key')
    }
    setKeySaved(true)
    setTimeout(() => {
      setKeySaved(false)
      setShowKeyModal(false)
    }, 1000)
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    if (isOpen) {
      scrollToBottom()
    }
  }, [messages, isOpen])

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || input).trim()
    if (!query || loading) return

    const newMessages: Message[] = [...messages, { role: 'user', content: query }]
    setMessages(newMessages)
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages,
          apiKey: customKey || undefined
        })
      })

      const data = await res.json()
      if (data.success && data.message) {
        setMessages([...newMessages, { role: 'assistant', content: data.message }])
      } else {
        setMessages([...newMessages, {
          role: 'assistant',
          content: 'Sorry, I encountered a brief connection error. Please try asking again!'
        }])
      }
    } catch (err) {
      console.error(err)
      setMessages([...newMessages, {
        role: 'assistant',
        content: 'Network issue detected. Make sure your connection is active and try again!'
      }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full bg-gradient-to-r from-accent via-purple-600 to-cyan-500 text-white shadow-[0_0_30px_rgba(233,69,96,0.6)] hover:shadow-[0_0_45px_rgba(56,189,248,0.8)] hover:scale-110 active:scale-95 transition-all duration-300 flex items-center gap-3 ${isOpen ? 'hidden' : 'flex'}`}
        title="Open Cinephile AI Assistant"
      >
        <div className="relative">
          <FiStar className="w-6 h-6 animate-spin text-yellow-300" style={{ animationDuration: '8s' }} />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-cyan-400 rounded-full animate-ping" />
        </div>
        <span className="font-bold text-sm hidden sm:inline-block pr-1">Ask Cinephile AI</span>
      </button>

      {/* Chat Drawer Modal */}
      {isOpen && (
        <div className="fixed bottom-4 right-4 z-50 w-[95vw] sm:w-[440px] h-[600px] max-h-[90vh] bg-gray-900/98 backdrop-blur-2xl border border-cyan-500/40 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_40px_rgba(56,189,248,0.25)] flex flex-col overflow-hidden animate-fade">
          
          {/* Header */}
          <div className="p-4 border-b border-gray-800 bg-gradient-to-r from-gray-900 via-gray-850 to-gray-900 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-accent to-cyan-400 p-0.5 flex items-center justify-center shadow-[0_0_15px_rgba(233,69,96,0.5)]">
                <div className="w-full h-full bg-gray-900 rounded-[14px] flex items-center justify-center">
                  <FiFilm className="w-5 h-5 text-cyan-400" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-white text-base">Cinephile AI</h3>
                  <span className="px-2 py-0.5 text-[10px] font-bold bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded-full">
                    ACTIVE
                  </span>
                </div>
                <p className="text-xs text-gray-400">Cinematic Concierge & Scholar</p>
              </div>
            </div>

            <div className="flex items-center gap-1 text-gray-400">
              <button
                onClick={() => setShowKeyModal(!showKeyModal)}
                className={`p-2 rounded-lg hover:bg-white/5 transition-colors ${customKey ? 'text-cyan-400' : 'text-gray-400'}`}
                title="Configure OpenRouter API Key"
              >
                <FiKey className="w-4 h-4" />
              </button>
              <button
                onClick={() => setMessages([messages[0]])}
                className="p-2 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
                title="Reset Chat"
              >
                <FiRefreshCw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
                title="Close"
              >
                <FiX className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* API Key Modal Drawer */}
          {showKeyModal && (
            <div className="p-4 bg-gray-950 border-b border-cyan-500/30 animate-fade">
              <p className="text-xs font-bold text-cyan-400 mb-1">Custom OpenRouter API Key (Optional)</p>
              <p className="text-[11px] text-gray-400 mb-3">
                Provide your OpenRouter key for live LLM models. If empty, the built-in cinema reasoning scholar is active.
              </p>
              <div className="flex gap-2">
                <input
                  type="password"
                  value={customKey}
                  onChange={(e) => setCustomKey(e.target.value)}
                  placeholder="sk-or-v1-..."
                  className="flex-1 px-3 py-1.5 rounded-xl bg-gray-900 border border-gray-700 text-white text-xs focus:outline-none focus:border-cyan-400"
                />
                <button
                  onClick={handleSaveKey}
                  className="px-4 py-1.5 rounded-xl bg-cyan-500 text-gray-950 font-bold text-xs flex items-center gap-1"
                >
                  {keySaved ? <FiCheck className="w-3.5 h-3.5" /> : 'Save'}
                </button>
              </div>
            </div>
          )}

          {/* Quick Prompts */}
          {messages.length === 1 && !showKeyModal && (
            <div className="p-3 bg-gray-950/70 border-b border-gray-800 overflow-x-auto scrollbar-none flex gap-2">
              {CLEAN_PROMPTS.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(prompt)}
                  className="whitespace-nowrap text-xs bg-gray-800/90 hover:bg-cyan-900/40 border border-gray-700/70 hover:border-cyan-500/50 text-gray-300 hover:text-white px-3 py-1.5 rounded-full transition-all duration-200 shadow-sm"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 text-sm scrollbar-hide">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[90%] rounded-2xl px-4 py-3.5 ${
                    m.role === 'user'
                      ? 'bg-gradient-to-r from-accent to-pink-600 text-white rounded-br-none shadow-[0_4px_15px_rgba(233,69,96,0.3)]'
                      : 'bg-gray-850/90 border border-gray-700/70 text-gray-200 rounded-bl-none shadow-md'
                  }`}
                >
                  {m.role === 'user' ? (
                    <p className="text-sm font-medium">{m.content}</p>
                  ) : (
                    <FormattedMessage text={m.content} />
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-800/80 border border-gray-700/60 rounded-2xl rounded-bl-none px-4 py-3 flex items-center gap-2 text-cyan-400">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  <span className="text-xs font-medium">Cinephile AI is analyzing cinema archives...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleSend()
            }}
            className="p-3 bg-gray-950 border-t border-gray-800 flex gap-2 items-center"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about movies, directors, trivia..."
              className="flex-1 bg-gray-900 border border-gray-700 focus:border-cyan-400 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="p-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 text-white disabled:opacity-40 disabled:cursor-not-allowed shadow-[0_0_15px_rgba(56,189,248,0.4)] transition-all"
            >
              <FiSend className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  )
}
