// Email templates and automation types
export interface EmailTemplate {
    id: string;
    name: string;
    subject: string;
    body: string;
    variables: string[];
    createdAt?: string;
    updatedAt?: string;
}

export interface EmailAutomation {
    id: string;
    name: string;
    trigger: AutomationTrigger;
    delay?: number; // delay in hours
    templateId: string;
    isActive: boolean;
}

export type AutomationTrigger =
    | "lead_created"
    | "lead_contacted"
    | "lead_qualified"
    | "contract_signed"
    | "document_uploaded"
    | "milestone_completed"
    | "reminder_scheduled";

export interface EmailLog {
    id: string;
    templateId: string;
    recipientEmail: string;
    recipientName: string;
    subject: string;
    status: "pending" | "sent" | "failed" | "opened";
    sentAt?: string;
    openedAt?: string;
    error?: string;
}

export interface EmailQueueItem {
    id: string;
    templateId: string;
    recipientEmail: string;
    recipientName: string;
    variables: Record<string, string>;
    scheduledAt: string;
    status: "queued" | "processing" | "sent" | "failed";
}

// Email templates
export let emailTemplates: EmailTemplate[] = [
    {
        id: "welcome",
        name: "Welcome Email",
        subject: "Chào mừng {{name}} đến với NgheDuc! 🇩🇪",
        body: `Xin chào {{name}},

Cảm ơn bạn đã quan tâm đến chương trình du học nghề Đức tại NgheDuc!

Chúng tôi đã nhận được thông tin của bạn và sẽ liên hệ trong vòng 24 giờ để tư vấn chi tiết về:
- Các ngành nghề phù hợp với bạn
- Lộ trình học tiếng Đức
- Chi phí và quy trình visa
- Cơ hội nghề nghiệp sau khi tốt nghiệp

📞 Nếu cần hỗ trợ gấp, hãy gọi Hotline: 1900-xxxx

Trong khi chờ đợi, bạn có thể:
- Xem video giới thiệu chương trình: [link]
- Đọc blog về cuộc sống ở Đức: [link]
- Tham gia group cộng đồng: [link]

Chúc bạn một ngày tốt lành!
Đội ngũ NgheDuc`,
        variables: ["name", "phone", "email"],
        createdAt: "2026-01-01",
    },
    {
        id: "nurture_1",
        name: "Nurture Email 1 - Ngành nghề",
        subject: "{{name}}, khám phá các ngành nghề HOT tại Đức 🔥",
        body: `Xin chào {{name}},

Bạn đang cân nhắc du học nghề Đức? Đây là những ngành nghề đang rất "hot":

🏥 **Điều dưỡng** - Lương 2.500-3.500 EUR/tháng
Đức đang thiếu hơn 100.000 điều dưỡng. Đây là ngành có tỷ lệ xin việc gần như 100%!

🏨 **Nhà hàng - Khách sạn** - Lương 2.200-3.000 EUR/tháng
Làm việc tại các khách sạn 4-5 sao, cơ hội thăng tiến nhanh.

⚙️ **Cơ khí / Điện tử** - Lương 2.800-4.000 EUR/tháng  
Ngành công nghiệp mũi nhọn của Đức, lương cao nhất!

Bạn thích ngành nào? Reply email này hoặc chat với AI tư vấn 24/7 tại website nhé!

Thân mến,
Đội ngũ NgheDuc`,
        variables: ["name"],
        createdAt: "2026-01-01",
    },
    {
        id: "nurture_2",
        name: "Nurture Email 2 - Chi phí",
        subject: "Sự thật về chi phí du học nghề Đức 💰",
        body: `Xin chào {{name}},

Nhiều phụ huynh và học sinh lo lắng về chi phí. Đây là sự thật:

💸 **Chi phí ban đầu: 150-200 triệu VNĐ**
- Học phí tiếng Đức: 40-60 triệu
- Phí dịch vụ: 30-50 triệu
- Tiền phong tỏa: ~300 triệu (rút dần khi ở Đức)

💰 **Thu nhập khi học nghề: 25-45 triệu/tháng**
Ngay từ tháng đầu tiên, bạn đã có lương để trang trải sinh hoạt!

📈 **Sau 3 năm:**
- Lương: 70-100 triệu/tháng
- Tiết kiệm: 500-800 triệu
- Cơ hội định cư vĩnh viễn

Đầu tư ban đầu hoàn vốn chỉ sau 12-18 tháng!

Đặt lịch tư vấn 1:1 để biết chi tiết nhé!

Thân mến,
Đội ngũ NgheDuc`,
        variables: ["name"],
        createdAt: "2026-01-01",
    },
    {
        id: "nurture_3",
        name: "Nurture Email 3 - Lộ trình",
        subject: "Lộ trình 12 tháng để du học Đức ✈️",
        body: `Xin chào {{name}},

Từ hôm nay đến khi bay sang Đức chỉ mất 10-12 tháng:

📅 **Tháng 1-2: Tư vấn & Đăng ký**
- Đánh giá hồ sơ
- Chọn ngành nghề phù hợp
- Ký hợp đồng

📅 **Tháng 3-10: Học tiếng Đức**
- 8 tháng đạt trình độ B1
- Thi lấy chứng chỉ Goethe

📅 **Tháng 9-11: Xử lý hồ sơ**
- Thu thập giấy tờ
- Làm hồ sơ visa
- Phỏng vấn tại ĐSQ

📅 **Tháng 12: Xuất cảnh!**
- Nhận visa
- Bay sang Đức
- Bắt đầu cuộc sống mới

Sẵn sàng bắt đầu chưa? Đăng ký ngay để không bỏ lỡ kỳ nhập học!

Thân mến,
Đội ngũ NgheDuc`,
        variables: ["name"],
        createdAt: "2026-01-01",
    },
    {
        id: "consultation_reminder",
        name: "Reminder - Tư vấn",
        subject: "Nhắc lịch tư vấn ngày mai với NgheDuc",
        body: `Xin chào {{name}},

Đây là lời nhắc về buổi tư vấn của bạn:

📅 Thời gian: {{date}} lúc {{time}}
📞 Hình thức: {{method}}
👨‍💼 Tư vấn viên: {{consultant}}

Hãy chuẩn bị sẵn:
- Câu hỏi về ngành nghề bạn quan tâm
- Thông tin về trình độ học vấn
- Kế hoạch tài chính

Nếu cần thay đổi lịch, vui lòng gọi Hotline: 1900-xxxx

Hẹn gặp bạn!
Đội ngũ NgheDuc`,
        variables: ["name", "date", "time", "method", "consultant"],
        createdAt: "2026-01-01",
    },
    {
        id: "contract_signed",
        name: "Chúc mừng - Đã ký hợp đồng",
        subject: "🎉 Chào mừng {{name}} trở thành học viên NgheDuc!",
        body: `Xin chào {{name}},

CHÚC MỪNG! Bạn đã chính thức trở thành học viên của NgheDuc!

Từ hôm nay, hành trình du học nghề Đức của bạn đã bắt đầu 🇩🇪

📱 **Đăng nhập Student Portal:**
- Link: https://ngheduc.vn/student
- Email: {{email}}
- Mật khẩu: (đã gửi riêng)

Tại đây bạn có thể:
- Theo dõi tiến độ từng bước
- Xem lịch học tiếng Đức
- Upload giấy tờ
- Chat với tư vấn viên

📅 **Sự kiện sắp tới:**
- Buổi định hướng: {{onboarding_date}}
- Khai giảng lớp tiếng: {{class_start_date}}

Chúc bạn học tốt và sớm đạt được ước mơ!

Đội ngũ NgheDuc`,
        variables: ["name", "email", "onboarding_date", "class_start_date"],
        createdAt: "2026-01-01",
    },
    {
        id: "milestone_a1",
        name: "Milestone - Hoàn thành A1",
        subject: "🏆 Chúc mừng {{name}} hoàn thành A1!",
        body: `Xin chào {{name}},

TUYỆT VỜI! Bạn đã hoàn thành khóa học tiếng Đức A1! 🎉

Đây là bước tiến quan trọng đầu tiên trong hành trình của bạn.

📊 **Tiến độ hiện tại:**
- Trình độ: A1 → A2 (tiếp theo)
- Tiến độ tổng: 20%
- Dự kiến đạt B1: {{b1_date}}

📚 **Khóa A2 bắt đầu:**
- Ngày: {{a2_start_date}}
- Thời gian: 2 tháng
- Lớp: {{class_name}}

Tiếp tục cố gắng nhé! Đích đến không còn xa!

Đội ngũ NgheDuc`,
        variables: ["name", "b1_date", "a2_start_date", "class_name"],
        createdAt: "2026-01-01",
    },
];

// Automation workflows
export let automationWorkflows: EmailAutomation[] = [
    {
        id: "auto_1",
        name: "Welcome Sequence",
        trigger: "lead_created",
        delay: 0,
        templateId: "welcome",
        isActive: true,
    },
    {
        id: "auto_2",
        name: "Nurture - Day 2",
        trigger: "lead_created",
        delay: 48,
        templateId: "nurture_1",
        isActive: true,
    },
    {
        id: "auto_3",
        name: "Nurture - Day 4",
        trigger: "lead_created",
        delay: 96,
        templateId: "nurture_2",
        isActive: true,
    },
    {
        id: "auto_4",
        name: "Nurture - Day 6",
        trigger: "lead_created",
        delay: 144,
        templateId: "nurture_3",
        isActive: true,
    },
    {
        id: "auto_5",
        name: "Contract Welcome",
        trigger: "contract_signed",
        delay: 0,
        templateId: "contract_signed",
        isActive: true,
    },
    {
        id: "auto_6",
        name: "Milestone A1",
        trigger: "milestone_completed",
        delay: 0,
        templateId: "milestone_a1",
        isActive: true,
    },
];

// Mock email logs
export let emailLogs: EmailLog[] = [
    {
        id: "log_1",
        templateId: "welcome",
        recipientEmail: "an.nguyen@email.com",
        recipientName: "Nguyễn Văn An",
        subject: "Chào mừng Nguyễn Văn An đến với NgheDuc!",
        status: "opened",
        sentAt: "2026-01-17T10:35:00",
        openedAt: "2026-01-17T11:00:00",
    },
    {
        id: "log_2",
        templateId: "nurture_1",
        recipientEmail: "binh.tran@email.com",
        recipientName: "Trần Thị Bình",
        subject: "Trần Thị Bình, khám phá các ngành nghề HOT tại Đức",
        status: "sent",
        sentAt: "2026-01-16T14:00:00",
    },
];

// Mock email queue
export let emailQueue: EmailQueueItem[] = [
    {
        id: "queue_1",
        templateId: "nurture_2",
        recipientEmail: "an.nguyen@email.com",
        recipientName: "Nguyễn Văn An",
        variables: { name: "Nguyễn Văn An" },
        scheduledAt: "2026-01-19T10:30:00",
        status: "queued",
    },
];

// Helper function to replace template variables
export function renderTemplate(template: EmailTemplate, data: Record<string, string>): { subject: string; body: string } {
    let subject = template.subject;
    let body = template.body;

    Object.entries(data).forEach(([key, value]) => {
        const regex = new RegExp(`{{${key}}}`, "g");
        subject = subject.replace(regex, value);
        body = body.replace(regex, value);
    });

    return { subject, body };
}

// CRUD operations
export function getTemplateById(id: string): EmailTemplate | undefined {
    return emailTemplates.find(t => t.id === id);
}

export function addTemplate(template: Omit<EmailTemplate, 'id' | 'createdAt' | 'updatedAt'>): EmailTemplate {
    const newTemplate: EmailTemplate = {
        ...template,
        id: `template_${Date.now()}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
    emailTemplates.push(newTemplate);
    return newTemplate;
}

export function updateTemplate(id: string, updates: Partial<EmailTemplate>): EmailTemplate | null {
    const index = emailTemplates.findIndex(t => t.id === id);
    if (index === -1) return null;
    emailTemplates[index] = {
        ...emailTemplates[index],
        ...updates,
        updatedAt: new Date().toISOString(),
    };
    return emailTemplates[index];
}

export function deleteTemplate(id: string): boolean {
    const index = emailTemplates.findIndex(t => t.id === id);
    if (index === -1) return false;
    emailTemplates.splice(index, 1);
    return true;
}

export function getWorkflowById(id: string): EmailAutomation | undefined {
    return automationWorkflows.find(w => w.id === id);
}

export function toggleWorkflow(id: string): EmailAutomation | null {
    const workflow = automationWorkflows.find(w => w.id === id);
    if (!workflow) return null;
    workflow.isActive = !workflow.isActive;
    return workflow;
}

export function addToQueue(item: Omit<EmailQueueItem, 'id' | 'status'>): EmailQueueItem {
    const newItem: EmailQueueItem = {
        ...item,
        id: `queue_${Date.now()}`,
        status: "queued",
    };
    emailQueue.push(newItem);
    return newItem;
}

export function getEmailStats() {
    const totalSent = emailLogs.filter(l => l.status === "sent" || l.status === "opened").length;
    const totalOpened = emailLogs.filter(l => l.status === "opened").length;
    const openRate = totalSent > 0 ? Math.round((totalOpened / totalSent) * 100) : 0;
    const queueCount = emailQueue.filter(q => q.status === "queued").length;

    return {
        totalSent,
        totalOpened,
        openRate,
        queueCount,
        templateCount: emailTemplates.length,
        activeWorkflows: automationWorkflows.filter(w => w.isActive).length,
    };
}
