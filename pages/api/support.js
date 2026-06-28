// pages/api/support.js

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ message: 'Method not allowed' })

  const { message } = req.body
  // This is a stub — it echoes and simulates a short bot reply.
  // Replace with Vertex/Gemini or OpenAI call on server-side and keep API keys in env vars.

  const reply = `Bot: Mesajınızı aldım — "${message}". (Bu bir stub cevaptır.)`
  res.status(200).json({ reply })
}
