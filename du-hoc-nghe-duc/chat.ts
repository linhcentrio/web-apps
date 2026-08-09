import { Hono } from 'hono'
import type { Bindings } from '../../types'
import { siteConfig } from '../../data/site'
import {
    callOpenAI,
    getFallbackResponse,
    CHATBOT_SYSTEM_PROMPT
} from '../../helpers/chatbot'

const app = new Hono<{ Bindings: Bindings }>()

// API: AI Chatbot with OpenAI Integration
app.post('/chat', async (c) => {
    try {
        const { message, history = [] } = await c.req.json()
        const apiKey = c.env?.OPENAI_API_KEY || ''
        const baseUrl = c.env?.OPENAI_BASE_URL || 'https://www.genspark.ai/api/llm_proxy/v1'
        const model = c.env?.OPENAI_MODEL || 'gpt-4'

        // Check if OpenAI is configured
        if (!apiKey) {
            // Fallback to rule-based responses if no API key
            const response = getFallbackResponse(message)
            return c.json({ success: true, response, ai_powered: false })
        }

        // Build conversation messages
        const messages: Array<{ role: string; content: string }> = [
            { role: 'system', content: CHATBOT_SYSTEM_PROMPT },
            ...history.slice(-6).map((h: { role: string; content: string }) => ({
                role: h.role,
                content: h.content
            })),
            { role: 'user', content: message }
        ]

        // Call OpenAI API
        const aiResponse = await callOpenAI(apiKey, baseUrl, messages, {
            model,
            temperature: 0.7,
            max_tokens: 500,
            retries: 1
        })

        // If AI returns empty, fallback to rule-based
        if (!aiResponse || aiResponse.trim() === '') {
            const fallbackResponse = getFallbackResponse(message)
            return c.json({ success: true, response: fallbackResponse, ai_powered: false })
        }

        return c.json({ success: true, response: aiResponse, ai_powered: true })
    } catch (error) {
        console.error("Chat error:", error)
        // Fallback response on error
        return c.json({
            success: true,
            response: `Xin lỗi, tôi đang gặp sự cố kỹ thuật. 🙇\n\nBạn có thể:\n- Gọi hotline: ${siteConfig.contact.phone}\n- Đăng ký tư vấn tại: /dang-ky\n\nChúng tôi sẽ liên hệ lại ngay!`,
            ai_powered: false
        })
    }
})

export default app
