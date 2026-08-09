import { Hono } from 'hono'
import { createLeadD1 } from '../../domain/d1'
import { createLead } from '../../domain/store'
import type { Bindings } from '../../types'

const app = new Hono<{ Bindings: Bindings }>()

const trimLimit = (value: unknown, max: number) => String(value || '').trim().slice(0, max)
const phonePattern = /^(0|\+84)[0-9\s.-]{8,12}$/
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// API: Create lead
app.post('/leads', async (c) => {
  try {
    const body = await c.req.json()
    const { name, phone, email, career, message, source, socialChannel, role, campaign, referrer, landingPage } = body
    const normalizedPhone = trimLimit(phone, 24).replace(/\s+/g, '')
    const normalizedName = trimLimit(name, 120) || `Lead ${normalizedPhone.slice(-4) || 'mới'}`
    const normalizedEmail = trimLimit(email, 160)

    if (!normalizedPhone) {
      return c.json({ success: false, error: 'Phone is required' }, 400)
    }
    if (!phonePattern.test(normalizedPhone)) {
      return c.json({ success: false, error: 'Invalid phone format' }, 400)
    }
    if (normalizedEmail && !emailPattern.test(normalizedEmail)) {
      return c.json({ success: false, error: 'Invalid email format' }, 400)
    }

    const rawSource = trimLimit(source || socialChannel || 'website_form', 60)
    const metadata = [
      role ? `role=${trimLimit(role, 40)}` : '',
      socialChannel ? `social=${trimLimit(socialChannel, 40)}` : '',
      campaign ? `campaign=${trimLimit(campaign, 120)}` : '',
      referrer ? `referrer=${trimLimit(referrer, 300)}` : '',
      landingPage ? `landing=${trimLimit(landingPage, 160)}` : ''
    ].filter(Boolean).join(' | ')
    const mergedMessage = [message ? trimLimit(message, 1200) : '', metadata ? `[tracking] ${metadata}` : ''].filter(Boolean).join('\n\n')

    let score = 50
    if (career) score += 15
    if (email) score += 10
    if (mergedMessage.length > 20) score += 10
    if (['chatbot', 'zalo', 'facebook', 'tiktok', 'social'].some((item) => rawSource.toLowerCase().includes(item))) score += 10
    if (career === 'nursing' || career === 'mechanic') score += 10
    score = Math.min(score, 100)

    const leadInput = {
      name: normalizedName,
      phone: normalizedPhone,
      email: normalizedEmail || undefined,
      career: career ? trimLimit(career, 80) : undefined,
      message: mergedMessage || undefined,
      source: rawSource,
      score
    }

    const newLead = c.env.DB ? await createLeadD1(c.env.DB, leadInput) : createLead(leadInput)

    return c.json(
      {
        success: true,
        data: newLead,
        message: 'Đăng ký thành công! Chúng tôi sẽ liên hệ bạn trong 24 giờ.'
      },
      201
    )
  } catch (error) {
    console.error('Error creating lead:', error)
    return c.json({ success: false, error: 'Failed to create lead' }, 500)
  }
})

export default app
