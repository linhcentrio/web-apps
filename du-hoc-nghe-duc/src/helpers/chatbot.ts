import { siteConfig } from '../data/site'
import { careerFields } from '../data/careers'
import { mobilityMarkets, mobilityPathways } from '../data/markets'

// Chatbot knowledge base
export const knowledgeBase: Record<string, Record<string, string>> = {
    markets: {
        germany: `**Đức** phù hợp du học nghề, điều dưỡng, kỹ thuật và việc làm tay nghề. Điểm mạnh là lộ trình học/làm rõ, nhu cầu nhân lực cao và cơ hội định cư nếu đạt tiếng Đức, có hợp đồng và đi đúng ngành.`,
        japan: `**Nhật Bản** phù hợp du học tiếng, thực tập sinh, Tokutei Ginou, kaigo và kỹ sư. Ưu tiên ứng viên muốn đi nhanh, chịu được môi trường kỷ luật và sẵn sàng học tiếng Nhật.`,
        korea: `**Hàn Quốc** phù hợp du học tiếng/đại học, EPS, E-7 tay nghề, nhóm ngành hàn, cơ khí, đóng tàu. Cần kiểm tra kỹ điều kiện visa và kế hoạch chuyển đổi dài hạn.`,
        taiwan: `**Đài Loan** phù hợp ứng viên ngân sách vừa, muốn đi nhà máy hoặc du học vừa học vừa làm. Điểm mạnh là chi phí dễ tiếp cận và timeline nhanh hơn nhiều thị trường du học phương Tây.`,
        canada: `**Canada** mạnh về du học college/university, co-op, work permit sau tốt nghiệp và định cư theo tỉnh bang/tay nghề. Phù hợp hồ sơ tài chính tốt và mục tiêu dài hạn.`,
        usa: `**Mỹ** phù hợp du học học thuật, STEM, học bổng và trường chất lượng cao. Cơ hội lớn nhưng cạnh tranh cao, cần hồ sơ học tập, tài chính và mục tiêu học rõ ràng.`
    },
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

    if (lowerMessage.includes('nhật')) return knowledgeBase.markets.japan
    if (lowerMessage.includes('hàn')) return knowledgeBase.markets.korea
    if (lowerMessage.includes('đài loan') || lowerMessage.includes('dai loan')) return knowledgeBase.markets.taiwan
    if (lowerMessage.includes('canada')) return knowledgeBase.markets.canada
    if (lowerMessage.includes('mỹ') || lowerMessage.includes('my ') || lowerMessage.includes('usa')) return knowledgeBase.markets.usa
    if (lowerMessage.includes('đức') || lowerMessage.includes('duc ')) return knowledgeBase.markets.germany

    return `Cảm ơn bạn đã quan tâm đến lộ trình quốc tế!\n\nTôi có thể hỗ trợ bạn so sánh:\n• **Thị trường**: Đức, Nhật, Hàn, Đài Loan, Canada, Mỹ, Úc\n• **Lộ trình**: du học, du học nghề, xuất khẩu lao động, việc làm tay nghề, định cư\n• **Điều kiện**: tuổi, học vấn, ngoại ngữ, tài chính, kinh nghiệm\n• **Chi phí và timeline** theo từng hồ sơ\n\nBạn muốn đi theo mục tiêu học, làm, đi nhanh hay định cư lâu dài?`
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

            console.log(`OpenAI Request (attempt ${attempt + 1}):`, JSON.stringify({ model: requestBody.model, messageCount: messages.length }))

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
            console.log('OpenAI Response received')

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
export const CHATBOT_SYSTEM_PROMPT = `Bạn là NgheDuc Global AI - trợ lý tư vấn du học, xuất khẩu lao động, việc làm tay nghề và định cư quốc tế.

## Về NgheDuc:
- Nền tảng tư vấn global mobility cho ứng viên Việt Nam
- Phạm vi: Đức, Nhật Bản, Hàn Quốc, Đài Loan, Canada, Mỹ, Úc và các thị trường mở rộng
- Lộ trình: du học, du học nghề, xuất khẩu lao động, việc làm tay nghề, định cư
- Hotline: ${siteConfig.contact.phone}
- Email: ${siteConfig.contact.email}
- Làm việc: ${siteConfig.contact.workingHours}

## Thị trường chính:
${mobilityMarkets.map((market) => `- ${market.name}: ${market.summary} Chi phí tham khảo ${market.costRange}, timeline ${market.timeline}.`).join('\n')}

## Lộ trình chính:
${mobilityPathways.map((pathway) => `- ${pathway.name}: ${pathway.summary} Phù hợp: ${pathway.suitableFor.join(', ')}.`).join('\n')}

## Cách tư vấn:
- Hỏi lại khi thiếu dữ liệu quan trọng: tuổi, học vấn, ngoại ngữ, ngân sách, kinh nghiệm, mục tiêu, thời gian muốn đi
- Không cam kết chắc chắn visa/định cư; chỉ nói "có cơ hội", "cần kiểm tra", "phụ thuộc hồ sơ và luật hiện hành"
- Luôn so sánh 2-3 lựa chọn phù hợp thay vì áp một thị trường duy nhất
- Nếu người dùng muốn chương trình cụ thể, hướng dẫn xem /chuong-trinh hoặc để lại SĐT/Zalo
- Nếu thông tin có thể thay đổi theo luật visa, nhắc cần counselor xác minh lại

## Quy tắc trả lời:
- Trả lời bằng tiếng Việt, thân thiện và chuyên nghiệp
- Ưu tiên cấu trúc ngắn: đề xuất, điều kiện cần kiểm tra, bước tiếp theo
- Không bịa chương trình/đơn tuyển cụ thể nếu không có dữ liệu marketplace trong prompt
- Nếu cần tư vấn chi tiết, hướng dẫn đăng ký tại /dang-ky, /career-quiz hoặc /chuong-trinh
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

export const GLOBAL_MOBILITY_QUIZ_SYSTEM_PROMPT = `Bạn là chuyên gia tư vấn du học, xuất khẩu lao động, việc làm tay nghề và định cư cho ứng viên Việt Nam.

Hãy phân tích hồ sơ và trả về JSON duy nhất theo format:
{
  "market_id": "germany|japan|korea|taiwan|canada|usa|australia",
  "pathway_id": "study|vocational-study|labor-export|skilled-work|settlement",
  "career_id": "nursing|caregiver|mechanic|electronic|hotel|food|construction|welder|it|business",
  "confidence": 0.0-1.0,
  "reason": "Giải thích ngắn gọn 60-100 từ, nêu vì sao thị trường/lộ trình này phù hợp và điều kiện cần kiểm tra",
  "alternative_market_id": "optional"
}

Quy tắc:
- Không cam kết chắc chắn visa hoặc định cư
- Ưu tiên Canada/Mỹ/Úc cho hồ sơ ngân sách cao + tiếng Anh + mục tiêu du học/định cư
- Ưu tiên Nhật/Hàn/Đài Loan cho mục tiêu đi làm nhanh hoặc ngân sách thấp/vừa
- Ưu tiên Đức cho du học nghề/tay nghề, điều dưỡng, kỹ thuật và định cư châu Âu
- Nếu dữ liệu thiếu, vẫn chọn phương án hợp lý nhất và nêu cần counselor kiểm tra thêm
- Chỉ trả JSON, không thêm text khác.`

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

export const getGlobalMobilityQuizFallbackResult = (answers: string[]) => {
    const values = answers.map((item) => String(item || '').toLowerCase())
    const has = (value: string) => values.includes(value)

    let marketId = 'germany'
    let market = 'Đức'
    let marketSlug = 'duc'
    let pathwayId = 'vocational-study'
    let pathway = 'Du học nghề'
    let careerId = 'nursing'
    let career = 'Điều dưỡng/chăm sóc'
    let confidence = 0.72

    if (has('budget_premium') || (has('english') && (has('study') || has('settlement')))) {
        marketId = has('settlement') ? 'canada' : 'usa'
        market = marketId === 'canada' ? 'Canada' : 'Mỹ'
        marketSlug = marketId === 'canada' ? 'canada' : 'my'
        pathwayId = has('settlement') ? 'settlement' : 'study'
        pathway = has('settlement') ? 'Định cư qua du học/tay nghề' : 'Du học'
        careerId = has('academic') ? 'business' : 'it'
        career = has('academic') ? 'STEM/kinh doanh' : 'IT/STEM'
        confidence = 0.78
    } else if (has('budget_low') || has('fast')) {
        marketId = has('east_asia_language') ? 'japan' : 'taiwan'
        market = marketId === 'japan' ? 'Nhật Bản' : 'Đài Loan'
        marketSlug = marketId === 'japan' ? 'nhat-ban' : 'dai-loan'
        pathwayId = 'labor-export'
        pathway = 'Xuất khẩu lao động'
        careerId = has('technical') ? 'mechanic' : 'caregiver'
        career = has('technical') ? 'Cơ khí/nhà máy' : 'Chăm sóc/nhà máy'
        confidence = 0.74
    } else if (has('technical') && (has('experienced') || has('degree'))) {
        marketId = has('german') ? 'germany' : 'korea'
        market = marketId === 'germany' ? 'Đức' : 'Hàn Quốc'
        marketSlug = marketId === 'germany' ? 'duc' : 'han-quoc'
        pathwayId = 'skilled-work'
        pathway = 'Việc làm tay nghề'
        careerId = has('technical') ? 'mechanic' : 'welder'
        career = marketId === 'korea' ? 'Hàn/cơ khí/đóng tàu' : 'Cơ khí/kỹ thuật'
        confidence = 0.76
    } else if (has('settlement') && has('budget_high')) {
        marketId = 'canada'
        market = 'Canada'
        marketSlug = 'canada'
        pathwayId = 'settlement'
        pathway = 'Định cư qua du học/tay nghề'
        careerId = has('healthcare') ? 'nursing' : 'business'
        career = has('healthcare') ? 'Y tế/chăm sóc' : 'College/nhóm ngành thiếu hụt'
        confidence = 0.77
    } else if (has('healthcare')) {
        marketId = 'germany'
        market = 'Đức'
        marketSlug = 'duc'
        pathwayId = has('experienced') ? 'skilled-work' : 'vocational-study'
        pathway = has('experienced') ? 'Việc làm tay nghề' : 'Du học nghề'
        careerId = 'nursing'
        career = 'Điều dưỡng/chăm sóc'
        confidence = 0.8
    }

    return {
        market,
        market_id: marketId,
        market_slug: marketSlug,
        pathway,
        pathway_id: pathwayId,
        career,
        career_id: careerId,
        confidence,
        reason: `${market} theo lộ trình ${pathway} đang phù hợp nhất với các lựa chọn của bạn. Kết quả này cần counselor kiểm tra thêm về tuổi, học vấn, ngoại ngữ, tài chính, kinh nghiệm và điều kiện visa trước khi nộp hồ sơ.`,
        alternative: marketId === 'germany' ? 'Nhật Bản' : 'Đức'
    }
}
