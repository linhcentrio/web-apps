import { siteConfig } from '../data/site'
import { careerFields } from '../data/careers'

// Chatbot knowledge base
export const knowledgeBase: Record<string, Record<string, string>> = {
    general: {
        whatIsAusbildung: `**Du học nghề Đức (Ausbildung)** là chương trình đào tạo nghề chính quy tại Đức, kết hợp học lý thuyết tại trường nghề và thực hành tại doanh nghiệp. Thời gian học 2-3.5 năm tùy ngành.

**Ưu điểm nổi bật:**
- Miễn 100% học phí
- Được trả lương 850-1.100 EUR/tháng (25-45 triệu VNĐ)
- Cơ hội định cư lâu dài tại Đức
- Bằng cấp được công nhận toàn châu Âu`,
        requirements: `**Điều kiện tham gia:**
- Tốt nghiệp THPT hoặc tương đương
- Độ tuổi: 18-27 tuổi (một số ngành đến 30 tuổi)
- Sức khỏe tốt
- Chứng chỉ tiếng Đức B1 (sẽ được đào tạo)
- Có đủ chi phí ban đầu`,
        timeline: `**Lộ trình thời gian:**
1. **Đăng ký & Tư vấn** - 1-2 tuần
2. **Học tiếng Đức A1→B1** - 8-10 tháng
3. **Xử lý hồ sơ & Visa** - 2-3 tháng
4. **Bay sang Đức** - 1 tuần
5. **Học nghề & Làm việc** - 3 năm

Tổng thời gian từ đăng ký đến xuất cảnh: **10-12 tháng**`
    },
    costs: {
        initial: `**Chi phí ban đầu tại Việt Nam:**
- Học phí tiếng Đức: 40-60 triệu VNĐ
- Phí dịch vụ hồ sơ: 30-50 triệu VNĐ
- Vé máy bay: 15-25 triệu VNĐ
- Phí visa & bảo hiểm: 5-10 triệu VNĐ
- Tiền phong tỏa: ~300 triệu VNĐ (sẽ được rút dần khi ở Đức)

**Tổng: 150-200 triệu VNĐ** (không tính tiền phong tỏa)`,
        living: `**Chi phí sinh hoạt tại Đức:**
- Thuê nhà: 250-500 EUR/tháng
- Ăn uống: 150-250 EUR/tháng
- Bảo hiểm y tế: ~80 EUR/tháng
- Đi lại: 48-85 EUR/tháng
- Sinh hoạt khác: 50-100 EUR/tháng

**Tổng: 600-1.000 EUR/tháng** (15-25 triệu VNĐ)`,
        roi: `**Bài toán tài chính:**
- Đầu tư ban đầu: ~150-200 triệu VNĐ
- Lương năm 1-3: 25-45 triệu/tháng
- Lương sau tốt nghiệp: 70-100 triệu/tháng
- Thời gian hoàn vốn: 12-18 tháng làm việc`
    },
    careers: {
        nursing: `**Ngành Điều dưỡng (Pflegefachmann/frau)**
- 🏥 Nhu cầu: CỰC KỲ CAO - Đức thiếu hơn 100.000 điều dưỡng
- 💰 Lương học nghề: 1.100-1.200 EUR/tháng
- 💰 Lương sau TN: 2.500-3.500 EUR/tháng
- ⏱️ Thời gian: 3 năm
- 📋 Yêu cầu: THPT, sức khỏe tốt, yêu thích chăm sóc người khác`,
        hotel: `**Ngành Nhà hàng - Khách sạn (Hotelfachmann/frau)**
- 🏨 Làm việc tại khách sạn 4-5 sao
- 💰 Lương học nghề: 900-1.000 EUR/tháng
- 💰 Lương sau TN: 2.200-3.000 EUR/tháng
- ⏱️ Thời gian: 3 năm
- 📋 Yêu cầu: THPT, giao tiếp tốt, ngoại hình ưa nhìn`,
        mechanic: `**Ngành Cơ khí (Industriemechaniker)**
- ⚙️ Làm việc với máy móc công nghiệp hiện đại
- 💰 Lương học nghề: 1.000-1.100 EUR/tháng
- 💰 Lương sau TN: 2.800-4.000 EUR/tháng
- ⏱️ Thời gian: 3.5 năm
- 📋 Yêu cầu: THPT, yêu thích kỹ thuật, làm việc chính xác`,
        electronic: `**Ngành Điện - Điện tử (Elektroniker)**
- ⚡ Ngành công nghiệp mũi nhọn của Đức
- 💰 Lương học nghề: 1.000-1.100 EUR/tháng
- 💰 Lương sau TN: 2.800-3.800 EUR/tháng
- ⏱️ Thời gian: 3.5 năm
- 📋 Yêu cầu: THPT, giỏi toán/lý, tư duy logic`
    }
}

// Get fallback response based on message - DRY helper
export const getFallbackResponse = (message: string): string => {
    const lowerMessage = message.toLowerCase()

    if (lowerMessage.includes("điều dưỡng")) {
        return knowledgeBase.careers.nursing
    } else if (lowerMessage.includes("khách sạn") || lowerMessage.includes("nhà hàng")) {
        return knowledgeBase.careers.hotel
    } else if (lowerMessage.includes("cơ khí")) {
        return knowledgeBase.careers.mechanic
    } else if (lowerMessage.includes("điện")) {
        return knowledgeBase.careers.electronic
    } else if (lowerMessage.includes("chi phí") || lowerMessage.includes("bao nhiêu tiền")) {
        return lowerMessage.includes("sinh hoạt") ? knowledgeBase.costs.living : knowledgeBase.costs.initial
    } else if (lowerMessage.includes("lương") || lowerMessage.includes("thu nhập")) {
        return knowledgeBase.costs.roi
    } else if (lowerMessage.includes("điều kiện") || lowerMessage.includes("yêu cầu")) {
        return knowledgeBase.general.requirements
    } else if (lowerMessage.includes("lộ trình") || lowerMessage.includes("bao lâu")) {
        return knowledgeBase.general.timeline
    } else if (lowerMessage.includes("là gì") || lowerMessage.includes("ausbildung")) {
        return knowledgeBase.general.whatIsAusbildung
    }

    return `Cảm ơn bạn đã quan tâm đến chương trình du học nghề Đức! 🇩🇪\n\nTôi có thể hỗ trợ bạn về:\n• **Chi phí** - Đầu tư và sinh hoạt\n• **Điều kiện** - Yêu cầu tham gia\n• **Ngành nghề** - Điều dưỡng, Khách sạn, Cơ khí...\n• **Lương** - Thu nhập và cơ hội\n\nBạn muốn tìm hiểu về vấn đề nào?`
}

// OpenAI API Helper - Compatible with Cloudflare Workers
export const callOpenAI = async (
    apiKey: string,
    baseUrl: string,
    messages: Array<{ role: string; content: string }>,
    options: { model?: string; temperature?: number; max_tokens?: number; retries?: number } = {}
): Promise<string> => {
    const maxRetries = options.retries ?? 2

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
            const requestBody = {
                model: options.model || 'gpt-4',
                messages,
                temperature: options.temperature ?? 0.7,
                max_tokens: options.max_tokens || 1000,
            }

            console.log(`OpenAI Request (attempt ${attempt + 1}):`, JSON.stringify({
                baseUrl,
                model: requestBody.model,
                messageCount: messages.length
            }))

            const response = await fetch(`${baseUrl}/chat/completions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`,
                },
                body: JSON.stringify(requestBody),
            })

            if (!response.ok) {
                const error = await response.text()
                console.error('OpenAI API Error:', response.status, error)
                throw new Error(`OpenAI API error: ${response.status} - ${error}`)
            }

            const data = await response.json() as { choices: Array<{ message: { content: string } }> }
            console.log('OpenAI Response:', JSON.stringify(data).slice(0, 500))

            const content = data.choices?.[0]?.message?.content
            if (content && content.trim() !== '') {
                return content
            }

            console.warn(`Empty content from OpenAI (attempt ${attempt + 1})`)

            // If empty response, retry with slightly different temperature
            if (attempt < maxRetries) {
                options.temperature = (options.temperature ?? 0.7) + 0.1
                continue
            }
        } catch (error) {
            console.error(`OpenAI call failed (attempt ${attempt + 1}):`, error)
            if (attempt === maxRetries) {
                throw error
            }
        }
    }

    return ''
}

// System prompt for AI Chatbot
export const CHATBOT_SYSTEM_PROMPT = `Bạn là NgheDuc AI - trợ lý tư vấn du học nghề Đức thông minh và thân thiện.

## Về NgheDuc:
- Nền tảng tư vấn du học nghề Đức hàng đầu Việt Nam
- Hotline: ${siteConfig.contact.phone}
- Email: ${siteConfig.contact.email}
- Làm việc: ${siteConfig.contact.workingHours}

## Kiến thức chuyên môn:

### Du học nghề Đức (Ausbildung):
- Chương trình đào tạo nghề chính quy 2-3.5 năm
- Miễn 100% học phí, được trả lương 850-1.200 EUR/tháng
- Cơ hội định cư lâu dài tại Đức

### Điều kiện tham gia:
- Tốt nghiệp THPT hoặc tương đương
- Độ tuổi: 18-27 (một số ngành đến 30)
- Sức khỏe tốt
- Tiếng Đức B1 (sẽ được đào tạo)

### Chi phí:
- Chi phí ban đầu: 150-200 triệu VNĐ
- Chi phí sinh hoạt tại Đức: 600-1.000 EUR/tháng
- Tiền phong tỏa: ~300 triệu (rút dần khi ở Đức)

### Các ngành nghề:
1. **Điều dưỡng**: Lương 25-45 triệu/tháng, nhu cầu cực cao
2. **Nhà hàng - Khách sạn**: Lương 20-35 triệu/tháng
3. **Cơ khí**: Lương 25-40 triệu/tháng
4. **Điện - Điện tử**: Lương 25-40 triệu/tháng
5. **Chế biến thực phẩm**: Lương 20-35 triệu/tháng
6. **Xây dựng**: Lương 25-45 triệu/tháng

### Lộ trình:
1. Tư vấn & Đăng ký (1-2 tuần)
2. Học tiếng Đức A1→B1 (8-10 tháng)
3. Xử lý hồ sơ & Visa (2-3 tháng)
4. Bay sang Đức
5. Học nghề 3 năm + định cư

## Quy tắc trả lời:
- Trả lời bằng tiếng Việt, thân thiện và chuyên nghiệp
- Sử dụng emoji phù hợp để tạo sự thân thiện
- Cung cấp thông tin chính xác từ kiến thức trên
- Nếu cần tư vấn chi tiết, hướng dẫn đăng ký tại /dang-ky hoặc gọi hotline
- Trả lời ngắn gọn, dễ hiểu, tối đa 200 từ
- Định dạng Markdown khi cần thiết`

// Career Quiz System Prompt
export const CAREER_QUIZ_SYSTEM_PROMPT = `Bạn là chuyên gia tư vấn hướng nghiệp du học nghề Đức. Dựa trên câu trả lời của người dùng, hãy phân tích và gợi ý ngành nghề phù hợp nhất.

## Các ngành nghề có sẵn:
1. **nursing** - Điều dưỡng: Phù hợp với người yêu thích chăm sóc sức khỏe, kiên nhẫn, có tâm
2. **hotel** - Nhà hàng Khách sạn: Phù hợp với người giao tiếp tốt, năng động, thích phục vụ
3. **mechanic** - Cơ khí: Phù hợp với người yêu thích kỹ thuật, máy móc, làm việc chính xác
4. **electronic** - Điện Điện tử: Phù hợp với người giỏi toán lý, tư duy logic, công nghệ
5. **food** - Chế biến thực phẩm: Phù hợp với người yêu thích ẩm thực, sáng tạo trong nấu ăn
6. **construction** - Xây dựng: Phù hợp với người khỏe mạnh, thích làm việc ngoài trời

## Yêu cầu output:
Trả về JSON với format:
{
  "career_id": "nursing|hotel|mechanic|electronic|food|construction",
  "confidence": 0.0-1.0,
  "reason": "Giải thích ngắn gọn vì sao ngành này phù hợp (50-100 từ)",
  "alternative": "career_id phù hợp thứ 2 (nếu có)"
}

Chỉ trả về JSON, không có text khác.`

// Career quiz fallback scorer
export const getCareerQuizFallbackResult = (answers: string[]) => {
    const scores: Record<string, number> = {
        nursing: 0, hotel: 0, mechanic: 0, electronic: 0, food: 0, construction: 0
    }

    answers.forEach((answer: string) => {
        const a = answer.toLowerCase()
        if (a.includes('bệnh viện') || a.includes('y tế') || a.includes('chăm sóc')) scores.nursing += 20
        if (a.includes('khách sạn') || a.includes('nhà hàng') || a.includes('phục vụ')) scores.hotel += 20
        if (a.includes('nhà máy') || a.includes('công nghiệp') || a.includes('máy móc')) { scores.mechanic += 15; scores.electronic += 15 }
        if (a.includes('ngoài trời') || a.includes('công trường') || a.includes('xây dựng')) scores.construction += 20
        if (a.includes('bếp') || a.includes('nấu ăn') || a.includes('ẩm thực')) scores.food += 20
        if (a.includes('điện') || a.includes('công nghệ')) scores.electronic += 15
    })

    const bestMatch = Object.entries(scores).reduce((a, b) => a[1] > b[1] ? a : b)
    const career = careerFields.find(c => c.id === bestMatch[0]) || careerFields[0]

    return {
        career: career.name,
        career_id: career.id,
        icon: career.icon,
        salary: career.salary,
        description: career.description,
        image: career.image,
        reason: `Dựa trên câu trả lời của bạn, ${career.name} là ngành phù hợp với sở thích và tính cách của bạn.`,
        confidence: 0.7
    }
}
