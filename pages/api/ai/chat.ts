import type { NextApiRequest, NextApiResponse } from 'next'
import { callOpenRouterAI, AIMessage } from '@/lib/ai'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' })
  }

  try {
    const { messages, query, apiKey } = req.body

    let formattedMessages: AIMessage[] = []

    if (Array.isArray(messages) && messages.length > 0) {
      formattedMessages = messages
        .filter(m => m && typeof m.content === 'string')
        .map(m => ({
          role: (m.role === 'user' || m.role === 'assistant') ? m.role : 'user',
          content: String(m.content).slice(0, 2000)
        }))
    } else if (typeof query === 'string' && query.trim()) {
      formattedMessages = [{ role: 'user', content: query.trim().slice(0, 2000) }]
    } else {
      return res.status(400).json({ error: 'Query or messages array is required.' })
    }

    const aiResponse = await callOpenRouterAI(formattedMessages, apiKey)

    return res.status(200).json({
      success: true,
      message: aiResponse,
      model: apiKey ? 'OpenRouter Live Model' : 'Cinephile AI Scholar Engine',
      timestamp: new Date().toISOString()
    })
  } catch (error: any) {
    console.error('API Error /api/ai/chat:', error)
    return res.status(500).json({
      success: false,
      error: error?.message || 'Internal AI Server Error'
    })
  }
}
