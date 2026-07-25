import { useState, useRef, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FiMessageCircle, FiX, FiSend } from 'react-icons/fi'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi! Ask me about the menu — I can suggest something based on what you're in the mood for." },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, isOpen])

  async function sendMessage(e) {
    e.preventDefault()
    const text = input.trim()
    if (!text || loading) return

    const nextMessages = [...messages, { role: 'user', content: text }]
    setMessages(nextMessages)
    setInput('')
    setLoading(true)

    try {
      const res = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages }),
      })
      if (!res.ok) throw new Error('Chat request failed')
      const data = await res.json()
      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }])
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: "Sorry, I couldn't reach the kitchen — try again in a moment." },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <button
        onClick={() => setIsOpen((v) => !v)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-ink text-cream flex items-center justify-center shadow-lg hover:bg-sage-dark transition-colors"
        aria-label="Open menu assistant"
      >
        {isOpen ? <FiX size={22} /> : <FiMessageCircle size={22} />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 w-[90vw] max-w-sm h-[480px] bg-surface border border-line rounded-2xl shadow-xl flex flex-col overflow-hidden"
          >
            <div className="bg-ink text-cream px-5 py-4">
              <p className="font-mono text-xs uppercase tracking-widest text-cream/60">Menu Assistant</p>
              <h3 className="font-display text-lg mt-0.5">Ask Wren</h3>
            </div>

            <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-thin px-4 py-4 space-y-3">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] text-sm font-body px-3 py-2 rounded-xl ${
                    m.role === 'user'
                      ? 'bg-sage text-cream ml-auto rounded-br-sm'
                      : 'bg-sage-light text-ink rounded-bl-sm'
                  }`}
                >
                  {m.content}
                </div>
              ))}
              {loading && (
                <div className="bg-sage-light text-muted text-sm px-3 py-2 rounded-xl rounded-bl-sm w-fit">
                  Thinking…
                </div>
              )}
            </div>

            <form onSubmit={sendMessage} className="border-t border-line p-3 flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Something warm and not too sweet?"
                className="flex-1 bg-cream rounded-full px-4 py-2 text-sm font-body outline-none focus:ring-2 focus:ring-sage"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="w-9 h-9 rounded-full bg-ink text-cream flex items-center justify-center disabled:opacity-30"
                aria-label="Send message"
              >
                <FiSend size={14} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
