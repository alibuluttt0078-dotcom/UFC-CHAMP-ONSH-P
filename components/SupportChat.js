import { useState } from 'react'

export default function SupportChat() {
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)

  async function send() {
    if (!text) return
    const userMsg = { from: 'user', text }
    setMessages(m => [...m, userMsg])
    setText('')
    setLoading(true)
    try {
      const res = await fetch('/api/support', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: text }) })
      const data = await res.json()
      setMessages(m => [...m, { from: 'bot', text: data.reply }])
    } catch (err) {
      setMessages(m => [...m, { from: 'bot', text: 'Hata: cevap alınamadı.' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-xl border rounded p-4 bg-white">
      <div className="space-y-3 h-64 overflow-y-auto mb-4">
        {messages.map((m, i) => (
          <div key={i} className={m.from === 'user' ? 'text-right' : 'text-left'}>
            <div className={`inline-block px-3 py-2 rounded ${m.from === 'user' ? 'bg-gray-200' : 'bg-gray-100'}`}>{m.text}</div>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <input value={text} onChange={e => setText(e.target.value)} className="flex-1 border px-3 py-2 rounded" placeholder="Mesaj yazın..." />
        <button onClick={send} disabled={loading} className="bg-black text-white px-4 py-2 rounded">{loading ? 'Gönderiliyor...' : 'Gönder'}</button>
      </div>
    </div>
  )
}
