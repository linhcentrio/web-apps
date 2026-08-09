import type { Student, TimelineEvent } from '../types';

// Mock student data
export let mockStudents: Student[] = [
    {
        id: "student-001",
        userId: "user-001",
        name: "Hoàng Văn Em",
        email: "em.hoang@email.com",
        phone: "0966777888",
        germanLevel: "A2",
        targetCareers: ["nursing"],
        currentStage: "language_training",
        progressPercentage: 45,
        documents: [
            { id: "doc-1", type: "passport", name: "Hộ chiếu", url: "/docs/passport.pdf", status: "verified", uploadedAt: new Date("2026-01-05"), verifiedAt: new Date("2026-01-06") },
            { id: "doc-2", type: "diploma", name: "Bằng THPT", url: "/docs/diploma.pdf", status: "verified", uploadedAt: new Date("2026-01-05"), verifiedAt: new Date("2026-01-07") },
            { id: "doc-3", type: "health_certificate", name: "Giấy khám sức khỏe", url: "/docs/health.pdf", status: "pending", uploadedAt: new Date("2026-01-15") },
            { id: "doc-4", type: "criminal_record", name: "Lý lịch tư pháp", url: "", status: "pending", uploadedAt: new Date() },
        ],
        timeline: [
            { id: "t1", step: "registration", title: "Đăng ký & Tư vấn", description: "Hoàn tất đăng ký và nhận tư vấn định hướng nghề nghiệp", status: "completed", date: new Date("2026-01-02"), completedAt: new Date("2026-01-02") },
            { id: "t2", step: "contract", title: "Ký hợp đồng", description: "Ký hợp đồng đào tạo với trung tâm", status: "completed", date: new Date("2026-01-05"), completedAt: new Date("2026-01-05") },
            { id: "t3", step: "a1", title: "Học tiếng A1", description: "Hoàn thành khóa học A1 (2 tháng)", status: "completed", date: new Date("2026-01-08"), completedAt: new Date("2026-03-08") },
            { id: "t4", step: "a2", title: "Học tiếng A2", description: "Đang học khóa A2 (2 tháng)", status: "in_progress", date: new Date("2026-03-10") },
            { id: "t5", step: "b1", title: "Học tiếng B1", description: "Khóa học B1 và thi lấy chứng chỉ (4 tháng)", status: "pending", date: new Date("2026-05-10") },
            { id: "t6", step: "documents", title: "Hoàn thiện hồ sơ", description: "Thu thập và xác minh các giấy tờ cần thiết", status: "pending" },
            { id: "t7", step: "visa_submit", title: "Nộp hồ sơ Visa", description: "Nộp hồ sơ tại Đại sứ quán Đức", status: "pending" },
            { id: "t8", step: "visa_interview", title: "Phỏng vấn Visa", description: "Phỏng vấn với viên chức lãnh sự", status: "pending" },
            { id: "t9", step: "visa_result", title: "Nhận kết quả Visa", description: "Chờ và nhận kết quả visa (4-8 tuần)", status: "pending" },
            { id: "t10", step: "departure", title: "Xuất cảnh", description: "Bay sang Đức và ổn định nơi ở", status: "pending" },
        ],
        financialStatus: {
            totalCost: 150000000,
            paidAmount: 80000000,
            remainingAmount: 70000000,
            payments: [
                { id: "p1", amount: 50000000, description: "Đặt cọc và học phí đợt 1", paidAt: new Date("2026-01-05"), method: "Chuyển khoản" },
                { id: "p2", amount: 30000000, description: "Học phí A1 + A2", paidAt: new Date("2026-03-01"), method: "Chuyển khoản" },
            ],
        },
        createdAt: new Date("2026-01-02"),
        updatedAt: new Date("2026-01-17"),
    }
];

// Progress calculation helper
export function calculateProgress(timeline: TimelineEvent[]): number {
    const completed = timeline.filter(t => t.status === "completed").length;
    const inProgress = timeline.filter(t => t.status === "in_progress").length;
    return Math.round(((completed + inProgress * 0.5) / timeline.length) * 100);
}

// CRUD operations
export function getStudentById(id: string): Student | undefined {
    return mockStudents.find(s => s.id === id);
}

export function getStudentByUserId(userId: string): Student | undefined {
    return mockStudents.find(s => s.userId === userId);
}

export function updateStudent(id: string, updates: Partial<Student>): Student | null {
    const index = mockStudents.findIndex(s => s.id === id);
    if (index === -1) return null;
    
    mockStudents[index] = {
        ...mockStudents[index],
        ...updates,
        updatedAt: new Date(),
    };
    return mockStudents[index];
}

export function addDocument(studentId: string, doc: Student['documents'][0]): boolean {
    const student = mockStudents.find(s => s.id === studentId);
    if (!student) return false;
    student.documents.push(doc);
    student.updatedAt = new Date();
    return true;
}

export function updateDocumentStatus(studentId: string, docId: string, status: 'pending' | 'verified' | 'rejected'): boolean {
    const student = mockStudents.find(s => s.id === studentId);
    if (!student) return false;
    
    const doc = student.documents.find(d => d.id === docId);
    if (!doc) return false;
    
    doc.status = status;
    if (status === 'verified') {
        doc.verifiedAt = new Date();
    }
    student.updatedAt = new Date();
    return true;
}

export function addPayment(studentId: string, payment: NonNullable<Student['financialStatus']>['payments'][0]): boolean {
    const student = mockStudents.find(s => s.id === studentId);
    if (!student || !student.financialStatus) return false;
    
    student.financialStatus.payments.push(payment);
    student.financialStatus.paidAmount += payment.amount;
    student.financialStatus.remainingAmount = student.financialStatus.totalCost - student.financialStatus.paidAmount;
    student.updatedAt = new Date();
    return true;
}
