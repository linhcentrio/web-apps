import { Hono } from 'hono'
import type { Bindings } from '../../types'

const app = new Hono<{ Bindings: Bindings }>()

// API: Create lead
app.post('/leads', async (c) => {
    try {
        const body = await c.req.json()
        const { name, phone, email, career, message, source = "website_form" } = body

        if (!name || !phone) {
            return c.json({ success: false, error: "Name and phone are required" }, 400)
        }

        // Calculate lead score
        let score = 50
        if (career) score += 15
        if (email) score += 10
        if (message && message.length > 20) score += 10
        if (career === "nursing" || career === "mechanic") score += 10
        score = Math.min(score, 100)

        const newLead = {
            id: `lead-${Date.now()}`,
            name, phone, email, career, message, source,
            stage: "new",
            score,
            createdAt: new Date().toISOString()
        }

        // TODO: Save to D1 database when configured

        return c.json({
            success: true,
            data: newLead,
            message: "Đăng ký thành công! Chúng tôi sẽ liên hệ bạn trong 24 giờ."
        }, 201)

    } catch (error) {
        console.error("Error creating lead:", error)
        return c.json({ success: false, error: "Failed to create lead" }, 500)
    }
})

export default app
