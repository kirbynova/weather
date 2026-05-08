import { useState } from 'react'

interface Props {
  forecast: any
}

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export default function ChatInterface({ forecast }: Props) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const sendMessage = async (message: string) => {
    setMessages(prev => [...prev, { role: 'user', content: message }])
    setLoading(true)
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, forecast })
      })
      const data = await res.json()
      setMessages(prev => [...prev, { role: 'assistant', content: data.response }])
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I couldn\'t respond.' }])
    }
    setLoading(false)
  }

  const getDailyVibe = () => {
    sendMessage('Summarize this forecast into a friendly daily vibe.')
  }

  const handleSend = () => {
    if (input.trim()) {
      sendMessage(input)
      setInput('')
    }
  }

  return (
    <div className="bg-white/20 p-6 rounded-lg shadow-lg backdrop-blur-sm">
      <h2 className="text-2xl font-bold text-white mb-4">AI Weather Sage</h2>
      <button
        onClick={getDailyVibe}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4 hover:bg-blue-600"
        disabled={!forecast}
      >
        Get Daily Vibe
      </button>
      <div className="h-64 overflow-y-auto mb-4 p-2 bg-white/10 rounded">
        {messages.map((msg, i) => (
          <div key={i} className={`mb-2 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
            <span className={`inline-block p-2 rounded ${msg.role === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-200 text-black'}`}>
              {msg.content}
            </span>
          </div>
        ))}
        {loading && <div className="text-white">Thinking...</div>}
      </div>
      <div className="flex">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          className="flex-1 p-2 rounded-l"
          placeholder="Ask about the weather..."
        />
        <button onClick={handleSend} className="bg-green-500 text-white px-4 py-2 rounded-r hover:bg-green-600">
          Send
        </button>
      </div>
    </div>
  )
}