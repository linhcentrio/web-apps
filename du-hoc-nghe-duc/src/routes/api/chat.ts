import { Hono } from 'hono'
import type { Bindings } from '../../types'
import {
  callOpenAI,
  getFallbackResponse,
  CHATBOT_SYSTEM_PROMPT
} from '../../helpers/chatbot'
import { createConversationD1, createLeadD1, listMarketplaceJobsD1 } from '../../domain/d1'
import { createConversation, createLead, listMarketplaceJobs } from '../../domain/store'
import type { Job } from '../../domain/models'

const app = new Hono<{ Bindings: Bindings }>()
const phonePattern = /(0|\+84)[0-9\s.-]{8,12}/

const groundedAnswer = (message: string, jobs: Job[]) => {
  const lower = message.toLowerCase()
  const matched = jobs
    .filter((job) => lower.includes(job.destinationCountry) || lower.includes(job.category) || lower.includes(job.destinationCity.toLowerCase()))
    .slice(0, 3)
  const picks = matched.length ? matched : jobs.slice(0, 3)
  const lines = picks.map((job) => `- ${job.title}: ${job.destinationCity}, ${job.salaryRange}, hạn ${job.deadline}`)
  return `Mình đang dựa trên marketplace hiện có của Nghề Đức. Các lựa chọn phù hợp nhất:\n${lines.join('\n')}\n\nBạn gửi SĐT/Zalo, ngành quan tâm và nước mục tiêu để counselor kiểm tra điều kiện chi tiết nhé.`
}

// API: AI Chatbot with OpenAI Integration
app.post('/chat', async (c) => {
  let incomingMessage = ''
  try {
    const { message, history = [] } = await c.req.json()
    incomingMessage = String(message || '')
    const apiKey = c.env?.AGENT_API_KEY || c.env?.ROUTER9_API_KEY || c.env?.OPENAI_API_KEY || ''
    const baseUrl = c.env?.OPENAI_BASE_URL || 'https://apikey.click/v1'
    const model = c.env?.OPENAI_MODEL || 'gpt-5.5'

    if (!apiKey) {
      const response = getFallbackResponse(message)
      return c.json({ success: true, response, ai_powered: false })
    }

    const messages: Array<{ role: string; content: string }> = [
      { role: 'system', content: CHATBOT_SYSTEM_PROMPT },
      ...history.slice(-6).map((h: { role: string; content: string }) => ({
        role: h.role,
        content: h.content
      })),
      { role: 'user', content: message }
    ]

    const aiResponse = await callOpenAI(apiKey, baseUrl, messages, {
      model,
      temperature: 0.7,
      max_tokens: 500,
      retries: 1
    })

    if (!aiResponse || aiResponse.trim() === '') {
      const fallbackResponse = getFallbackResponse(message)
      return c.json({ success: true, response: fallbackResponse, ai_powered: false })
    }

    return c.json({ success: true, response: aiResponse, ai_powered: true })
  } catch (error) {
    console.error('Chat error:', error)
    const fallbackResponse = getFallbackResponse(incomingMessage)
    return c.json({
      success: true,
      response: `${fallbackResponse}\n\nNếu muốn counselor gọi lại, bạn để SĐT/Zalo ngay trong khung chat nhé.`,
      ai_powered: false
    })
  }
})

app.post('/agent/chat', async (c) => {
  const body = await c.req.json().catch(() => ({})) as { message?: string; name?: string; email?: string; history?: Array<{ role: string; content: string }> }
  const message = String(body.message || '').trim()
  const jobs = c.env.DB ? await listMarketplaceJobsD1(c.env.DB) : listMarketplaceJobs()
  const marketplaceContext = jobs.slice(0, 8).map((job) => `${job.title} | ${job.destinationCountry}/${job.destinationCity} | ${job.category} | ${job.salaryRange} | ${job.requirements}`).join('\n')
  const phone = message.match(phonePattern)?.[0]?.replace(/[\s.-]/g, '')
  let lead = null

  if (phone) {
    const leadInput = {
      name: String(body.name || 'Chat prospect'),
      phone,
      email: body.email,
      career: jobs.find((job) => message.toLowerCase().includes(job.category))?.category,
      message: `Agent chat capture: ${message}`,
      source: 'chatbot',
      score: 78
    }
    lead = c.env.DB ? await createLeadD1(c.env.DB, leadInput) : createLead(leadInput)
  }

  const apiKey = c.env?.AGENT_API_KEY || c.env?.ROUTER9_API_KEY || c.env?.OPENAI_API_KEY || ''
  if (!apiKey) {
    const response = groundedAnswer(message, jobs)
    const matchedJobIds = jobs.slice(0, 3).map((job) => job.id)
    const payload = { leadId: lead?.id, agencyId: lead?.agencyId || 'agency-1', userMessage: message, assistantResponse: response, intent: 'marketplace_consultation', matchedJobIds }
    const conversation = c.env.DB ? await createConversationD1(c.env.DB, payload) : createConversation(payload)
    return c.json({ success: true, response, ai_powered: false, lead, conversationId: conversation.id })
  }

  try {
    const response = await callOpenAI(apiKey, c.env?.OPENAI_BASE_URL || 'https://apikey.click/v1', [
      { role: 'system', content: `${CHATBOT_SYSTEM_PROMPT}\n\nChỉ tư vấn dựa trên dữ liệu marketplace sau, không bịa đơn hàng ngoài danh sách:\n${marketplaceContext}` },
      ...(body.history || []).slice(-4),
      { role: 'user', content: message }
    ], { model: c.env?.OPENAI_MODEL || 'gpt-5.5', temperature: 0.2, max_tokens: 450, retries: 1 })
    const finalResponse = response || groundedAnswer(message, jobs)
    const matchedJobIds = jobs.slice(0, 3).map((job) => job.id)
    const payload = { leadId: lead?.id, agencyId: lead?.agencyId || 'agency-1', userMessage: message, assistantResponse: finalResponse, intent: 'marketplace_consultation', matchedJobIds, metadata: JSON.stringify({ aiPowered: Boolean(response) }) }
    const conversation = c.env.DB ? await createConversationD1(c.env.DB, payload) : createConversation(payload)
    return c.json({ success: true, response: finalResponse, ai_powered: Boolean(response), lead, conversationId: conversation.id })
  } catch (error) {
    console.error('Agent chat error:', error)
    const response = groundedAnswer(message, jobs)
    const matchedJobIds = jobs.slice(0, 3).map((job) => job.id)
    const payload = { leadId: lead?.id, agencyId: lead?.agencyId || 'agency-1', userMessage: message, assistantResponse: response, intent: 'marketplace_consultation', matchedJobIds, metadata: JSON.stringify({ aiPowered: false, fallback: true }) }
    const conversation = c.env.DB ? await createConversationD1(c.env.DB, payload) : createConversation(payload)
    return c.json({ success: true, response, ai_powered: false, lead, conversationId: conversation.id })
  }
})

export default app
