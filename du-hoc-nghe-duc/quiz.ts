import { Hono } from 'hono'
import type { Bindings } from '../../types'
import { careerFields } from '../../data/careers'
import {
    callOpenAI,
    CAREER_QUIZ_SYSTEM_PROMPT,
    getCareerQuizFallbackResult
} from '../../helpers/chatbot'

const app = new Hono<{ Bindings: Bindings }>()

// API: AI Career Quiz with OpenAI Integration  
app.post('/career-quiz', async (c) => {
    try {
        const { answers, questions } = await c.req.json()
        const apiKey = c.env?.OPENAI_API_KEY || ''
        const baseUrl = c.env?.OPENAI_BASE_URL || 'https://www.genspark.ai/api/llm_proxy/v1'
        const model = c.env?.OPENAI_MODEL || 'gpt-4'

        // Build user profile from answers
        const userProfile = answers.map((answer: string, index: number) => {
            const questionText = questions?.[index] || `Câu hỏi ${index + 1}`
            return `- ${questionText}: ${answer}`
        }).join('\n')

        // Check if OpenAI is available
        if (!apiKey) {
            // Fallback to simple scoring
            const result = getCareerQuizFallbackResult(answers)
            return c.json({
                success: true,
                result,
                ai_powered: false
            })
        }

        // Call OpenAI for intelligent analysis
        const messages = [
            { role: 'system', content: CAREER_QUIZ_SYSTEM_PROMPT },
            { role: 'user', content: `Phân tích hồ sơ người dùng và gợi ý ngành nghề:\n\n${userProfile}` }
        ]

        const aiResponse = await callOpenAI(apiKey, baseUrl, messages, {
            model,
            temperature: 0.3,
            max_tokens: 300
        })

        // Parse AI response
        let aiResult
        try {
            // Extract JSON from response
            const jsonMatch = aiResponse.match(/\{[\s\S]*\}/)
            if (jsonMatch) {
                aiResult = JSON.parse(jsonMatch[0])
            } else {
                throw new Error('No JSON found')
            }
        } catch {
            // Fallback if parsing fails
            aiResult = { career_id: 'nursing', confidence: 0.7, reason: 'Điều dưỡng là ngành có nhu cầu cao và phù hợp với nhiều người.' }
        }

        const career = careerFields.find(c => c.id === aiResult.career_id) || careerFields[0]
        const altCareer = aiResult.alternative ? careerFields.find(c => c.id === aiResult.alternative) : null

        return c.json({
            success: true,
            result: {
                career: career.name,
                career_id: career.id,
                icon: career.icon,
                salary: career.salary,
                description: career.description,
                image: career.image,
                reason: aiResult.reason,
                confidence: aiResult.confidence,
                alternative: altCareer ? {
                    career: altCareer.name,
                    icon: altCareer.icon,
                    salary: altCareer.salary
                } : null
            },
            ai_powered: true
        })
    } catch (error) {
        console.error('Career quiz error:', error)
        // Fallback response
        const career = careerFields[0]
        return c.json({
            success: true,
            result: {
                career: career.name,
                career_id: career.id,
                icon: career.icon,
                salary: career.salary,
                description: career.description,
                reason: 'Điều dưỡng là ngành có nhu cầu cao nhất tại Đức với cơ hội việc làm tốt.',
                confidence: 0.7
            },
            ai_powered: false
        })
    }
})

export default app
