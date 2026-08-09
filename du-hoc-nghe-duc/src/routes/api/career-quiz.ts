import { Hono } from 'hono'
import type { Bindings } from '../../types'
import { careerFields } from '../../data/careers'
import { marketBySlug, mobilityMarkets, mobilityPathways } from '../../data/markets'
import {
  callOpenAI,
  GLOBAL_MOBILITY_QUIZ_SYSTEM_PROMPT,
  getGlobalMobilityQuizFallbackResult
} from '../../helpers/chatbot'

const app = new Hono<{ Bindings: Bindings }>()

// API: AI Career Quiz with OpenAI Integration
app.post('/career-quiz', async (c) => {
  try {
    const { answers, questions } = await c.req.json()
    const apiKey = c.env?.OPENAI_API_KEY || ''
    const baseUrl = c.env?.OPENAI_BASE_URL || 'https://www.genspark.ai/api/llm_proxy/v1'
    const model = c.env?.OPENAI_MODEL || 'gpt-4'

    const userProfile = answers
      .map((answer: string, index: number) => {
        const questionText = questions?.[index] || `Câu hỏi ${index + 1}`
        return `- ${questionText}: ${answer}`
      })
      .join('\n')

    if (!apiKey) {
      const result = getGlobalMobilityQuizFallbackResult(answers)
      return c.json({ success: true, result, ai_powered: false })
    }

    const messages = [
      { role: 'system', content: GLOBAL_MOBILITY_QUIZ_SYSTEM_PROMPT },
      { role: 'user', content: `Phân tích hồ sơ người dùng và gợi ý thị trường, lộ trình, ngành nghề:\n\n${userProfile}` }
    ]

    const aiResponse = await callOpenAI(apiKey, baseUrl, messages, {
      model,
      temperature: 0.3,
      max_tokens: 300
    })

    let aiResult
    try {
      const jsonMatch = aiResponse.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        aiResult = JSON.parse(jsonMatch[0])
      } else {
        throw new Error('No JSON found')
      }
    } catch {
      aiResult = getGlobalMobilityQuizFallbackResult(answers)
    }

    const career = careerFields.find((c) => c.id === aiResult.career_id) || careerFields[0]
    const market = mobilityMarkets.find((item) => item.id === aiResult.market_id) || marketBySlug(aiResult.market_id) || mobilityMarkets[0]
    const pathway = mobilityPathways.find((item) => item.id === aiResult.pathway_id) || mobilityPathways[0]
    const altMarket = aiResult.alternative_market_id ? mobilityMarkets.find((item) => item.id === aiResult.alternative_market_id) : null

    return c.json({
      success: true,
      result: {
        market: market.name,
        market_id: market.id,
        market_slug: market.slug,
        pathway: pathway.name,
        pathway_id: pathway.id,
        career: career.name,
        career_id: career.id,
        icon: career.icon,
        salary: career.salary,
        description: career.description,
        image: career.image,
        reason: aiResult.reason,
        confidence: aiResult.confidence,
        alternative: altMarket
          ? {
              market: altMarket.name,
              market_id: altMarket.id,
              market_slug: altMarket.slug
            }
          : null
      },
      ai_powered: true
    })
  } catch (error) {
    console.error('Career quiz error:', error)
    const result = getGlobalMobilityQuizFallbackResult([])
    return c.json({
      success: true,
      result,
      ai_powered: false
    })
  }
})

export default app
