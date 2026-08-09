import type { Agency, AgencyMember, Application, AuditEvent, Candidate, CandidateDocument, CandidateDocumentInput, CaseNote, CaseReminder, CaseReminderInput, Conversation, ConversationInput, DashboardStats, Job, JobInput, Lead, LeadInput, LeadNote, SessionPrincipal, TimelineItem, User } from './models'

const now = () => new Date().toISOString()
const createId = (prefix: string) => `${prefix}-${crypto.randomUUID()}`
const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || `item-${Date.now()}`

const users: User[] = [
  {
    id: 'user-platform-1',
    email: 'platform@ngheduc.vn',
    fullName: 'Platform Admin Demo',
    phone: '0900000000',
    role: 'platform_admin',
    status: 'active',
    createdAt: now(),
    updatedAt: now()
  },
  {
    id: 'user-admin-1',
    email: 'admin@ngheduc.vn',
    fullName: 'Agency Admin Demo',
    phone: '0900000001',
    role: 'agency_admin',
    status: 'active',
    createdAt: now(),
    updatedAt: now()
  },
  {
    id: 'user-counselor-1',
    email: 'counselor@ngheduc.vn',
    fullName: 'Counselor Demo',
    phone: '0900000002',
    role: 'counselor',
    status: 'active',
    createdAt: now(),
    updatedAt: now()
  },
  {
    id: 'user-docs-1',
    email: 'docs@ngheduc.vn',
    fullName: 'Document Officer Demo',
    phone: '0900000003',
    role: 'document_officer',
    status: 'active',
    createdAt: now(),
    updatedAt: now()
  },
  {
    id: 'candidate-user-1',
    email: 'candidate@demo.vn',
    fullName: 'Nguyen Van A',
    phone: '0912345678',
    role: 'candidate',
    status: 'active',
    createdAt: now(),
    updatedAt: now()
  }
]

const agencies: Agency[] = [
  {
    id: 'agency-1',
    name: 'NgheDuc Agency Demo',
    slug: 'ngheduc-agency-demo',
    contactName: 'Agency Admin Demo',
    contactPhone: '0900000001',
    contactEmail: 'admin@ngheduc.vn',
    status: 'active',
    createdAt: now(),
    updatedAt: now()
  }
]

const agencyMembers: AgencyMember[] = [
  { id: 'agency-member-0', agencyId: 'agency-1', userId: 'user-platform-1', roleInAgency: 'admin' },
  { id: 'agency-member-1', agencyId: 'agency-1', userId: 'user-admin-1', roleInAgency: 'owner' },
  { id: 'agency-member-2', agencyId: 'agency-1', userId: 'user-counselor-1', roleInAgency: 'counselor' },
  { id: 'agency-member-3', agencyId: 'agency-1', userId: 'user-docs-1', roleInAgency: 'document_officer' }
]

const leads: Lead[] = [
  {
    id: 'lead-mock-form-1',
    agencyId: 'agency-1',
    name: 'Tran Minh Anh',
    phone: '0987654321',
    email: 'minhanh@example.com',
    career: 'nursing',
    message: 'Dang ky tu form website: quan tam dieu duong Berlin, co bang THPT, tieng Duc A1.\n\n[tracking] source=website_form | campaign=homepage-cta | landing=/dang-ky',
    source: 'website_form',
    stage: 'new',
    score: 85,
    createdAt: now(),
    updatedAt: now()
  },
  {
    id: 'lead-mock-chatbot-1',
    agencyId: 'agency-1',
    name: 'Le Quang Huy',
    phone: '0977001122',
    email: 'huy.le@example.com',
    career: 'mechanic',
    message: 'AI chatbot summary: ung vien hoi ve co khi, luong hoc nghe, can lo trinh A2 len B1. Muon counselor goi sau 19h.\n\n[tracking] source=chatbot | landing=/',
    source: 'chatbot',
    stage: 'contacted',
    score: 92,
    createdAt: now(),
    updatedAt: now()
  },
  {
    id: 'lead-mock-facebook-1',
    agencyId: 'agency-1',
    name: 'Pham Thu Trang',
    phone: '0966333444',
    email: 'trang.pham@example.com',
    career: 'hotel',
    message: 'Fanpage chat: da inbox Facebook, hoi nganh nha hang khach san va chi phi ban dau.\n\n[tracking] source=facebook | campaign=fanpage-inbox | referrer=facebook.com/ngheduc',
    source: 'facebook',
    stage: 'qualified',
    score: 88,
    createdAt: now(),
    updatedAt: now()
  },
  {
    id: 'lead-mock-zalo-1',
    agencyId: 'agency-1',
    name: 'Nguyen Duc Nam',
    phone: '0944555666',
    email: 'nam.nguyen@example.com',
    career: 'electronic',
    message: 'Zalo chat: gui anh bang THPT, quan tam dien tu/tu dong hoa, can kiem tra tuoi va suc khoe.\n\n[tracking] source=zalo | campaign=zalo-oa',
    source: 'zalo',
    stage: 'proposal',
    score: 90,
    createdAt: now(),
    updatedAt: now()
  }
]
const leadNotes: LeadNote[] = []
const conversations: Conversation[] = []
const candidates: Candidate[] = [
  {
    id: 'candidate-1',
    userId: 'candidate-user-1',
    fullName: 'Nguyen Van A',
    phone: '0912345678',
    email: 'candidate@demo.vn',
    province: 'Ha Noi',
    educationLevel: 'THPT',
    germanLevel: 'A2',
    englishLevel: 'A2',
    japaneseLevel: 'N5',
    koreanLevel: 'TOPIK 1',
    targetCountries: ['germany', 'japan', 'korea'],
    preferredCities: ['Berlin', 'Osaka', 'Seoul'],
    budgetVnd: 180000000,
    earliestDeparture: '2026-10',
    targetCareers: ['nursing', 'mechanic'],
    createdAt: now(),
    updatedAt: now()
  }
]
const applications: Application[] = [
  {
    id: 'application-1',
    candidateId: 'candidate-1',
    jobId: 'job-japan-caregiver-1',
    agencyId: 'agency-1',
    status: 'submitted',
    currentStage: 'docs_collecting',
    ownerUserId: 'user-docs-1',
    createdAt: now(),
    updatedAt: now()
  }
]
const candidateDocuments: CandidateDocument[] = [
  { id: 'doc-candidate-1-passport', candidateId: 'candidate-1', applicationId: 'application-1', type: 'passport', title: 'Hộ chiếu còn hạn', status: 'submitted', note: 'Ứng viên đã gửi bản scan, chờ officer duyệt.', dueDate: '2026-06-15', createdAt: now(), updatedAt: now() },
  { id: 'doc-candidate-1-diploma', candidateId: 'candidate-1', applicationId: 'application-1', type: 'diploma', title: 'Bằng tốt nghiệp THPT', status: 'missing', note: 'Cần upload bản scan rõ 2 mặt.', dueDate: '2026-06-20', createdAt: now(), updatedAt: now() },
  { id: 'doc-candidate-1-language', candidateId: 'candidate-1', applicationId: 'application-1', type: 'language_certificate', title: 'Chứng chỉ ngoại ngữ', status: 'needs_revision', note: 'Bổ sung chứng chỉ mới nhất hoặc giấy xác nhận lớp học.', dueDate: '2026-07-01', createdAt: now(), updatedAt: now() },
  { id: 'doc-candidate-1-cv', candidateId: 'candidate-1', applicationId: 'application-1', type: 'cv', title: 'CV theo mẫu agency', status: 'approved', note: 'Đã duyệt bản CV tiếng Việt.', dueDate: '2026-06-10', createdAt: now(), updatedAt: now() }
]
const caseNotes: CaseNote[] = []
const caseReminders: CaseReminder[] = []
const auditEvents: AuditEvent[] = []

const jobs: Job[] = [
  {
    id: 'job-1',
    agencyId: 'agency-1',
    title: 'Điều dưỡng viên Ausbildung tại Berlin',
    slug: 'dieu-duong-vien-ausbildung-tai-berlin',
    category: 'nursing',
    destinationCountry: 'germany',
    destinationCity: 'Berlin',
    locationGermany: 'Berlin',
    salaryRange: '1.200€ - 1.350€/tháng trong thời gian học nghề',
    requirements: 'Tốt nghiệp THPT, tiếng Đức B1, yêu thích chăm sóc sức khỏe.',
    benefits: 'Học phí 0đ, hỗ trợ nhà ở, lộ trình định cư rõ ràng.',
    quantity: 12,
    deadline: '2026-08-30',
    status: 'published',
    createdBy: 'user-admin-1',
    createdAt: now(),
    updatedAt: now()
  },
  {
    id: 'job-2',
    agencyId: 'agency-1',
    title: 'Cơ khí công nghiệp tại Bayern',
    slug: 'co-khi-cong-nghiep-tai-bayern',
    category: 'mechanic',
    destinationCountry: 'germany',
    destinationCity: 'Bayern',
    locationGermany: 'Bayern',
    salaryRange: '1.100€ - 1.300€/tháng trong thời gian học nghề',
    requirements: 'Tốt nghiệp THPT, nền tảng kỹ thuật cơ bản, tiếng Đức A2-B1.',
    benefits: 'Có lương, hỗ trợ luyện phỏng vấn, ký túc xá giới thiệu.',
    quantity: 8,
    deadline: '2026-09-15',
    status: 'draft',
    createdBy: 'user-admin-1',
    createdAt: now(),
    updatedAt: now()
  },
  {
    id: 'job-japan-caregiver-1',
    agencyId: 'agency-1',
    title: 'Kaigo caregiver tại Osaka',
    slug: 'kaigo-caregiver-tai-osaka',
    category: 'caregiver',
    destinationCountry: 'japan',
    destinationCity: 'Osaka',
    locationGermany: 'Osaka',
    salaryRange: '160.000¥ - 190.000¥/tháng',
    requirements: 'Tốt nghiệp THPT, tiếng Nhật N5-N4, phù hợp ứng viên kiên nhẫn chăm sóc người cao tuổi.',
    benefits: 'Ký túc xá giới thiệu, hỗ trợ luyện phỏng vấn tiếng Nhật, lộ trình Tokutei Ginou.',
    quantity: 15,
    deadline: '2026-07-20',
    status: 'published',
    createdBy: 'user-admin-1',
    createdAt: now(),
    updatedAt: now()
  },
  {
    id: 'job-korea-welder-1',
    agencyId: 'agency-1',
    title: 'Thợ hàn đóng tàu Hàn Quốc',
    slug: 'tho-han-dong-tau-han-quoc',
    category: 'welder',
    destinationCountry: 'korea',
    destinationCity: 'Busan',
    locationGermany: 'Busan',
    salaryRange: '2.100.000₩ - 2.600.000₩/tháng',
    requirements: 'Nam/nữ có tay nghề hàn cơ bản, sức khỏe tốt, ưu tiên TOPIK 1 hoặc sẵn sàng học tiếng Hàn.',
    benefits: 'Có tăng ca, hỗ trợ ký túc xá, checklist hồ sơ E-7/E-9 theo từng đơn.',
    quantity: 20,
    deadline: '2026-08-10',
    status: 'published',
    createdBy: 'user-admin-1',
    createdAt: now(),
    updatedAt: now()
  },
  {
    id: 'job-taiwan-electronics-1',
    agencyId: 'agency-1',
    title: 'Kỹ thuật viên điện tử Đài Loan',
    slug: 'ky-thuat-vien-dien-tu-dai-loan',
    category: 'electronic',
    destinationCountry: 'taiwan',
    destinationCity: 'Taichung',
    locationGermany: 'Taichung',
    salaryRange: '28.000NT$ - 36.000NT$/tháng',
    requirements: 'Tốt nghiệp THPT/trung cấp, thị lực tốt, ưu tiên kinh nghiệm nhà máy điện tử.',
    benefits: 'Xuất cảnh nhanh, nhà máy ổn định, counselor theo dõi hợp đồng và gia hạn.',
    quantity: 30,
    deadline: '2026-06-30',
    status: 'published',
    createdBy: 'user-admin-1',
    createdAt: now(),
    updatedAt: now()
  },
  {
    id: 'job-middle-east-hospitality-1',
    agencyId: 'agency-1',
    title: 'Hospitality associate tại Dubai',
    slug: 'hospitality-associate-tai-dubai',
    category: 'hotel',
    destinationCountry: 'middle_east',
    destinationCity: 'Dubai',
    locationGermany: 'Dubai',
    salaryRange: '2.500AED - 3.500AED/tháng + service charge',
    requirements: 'Tiếng Anh giao tiếp A2-B1, ngoại hình gọn gàng, phù hợp ứng viên nhà hàng khách sạn.',
    benefits: 'Bao ăn ở theo hợp đồng, môi trường quốc tế, lộ trình nâng bậc sau 12 tháng.',
    quantity: 18,
    deadline: '2026-09-05',
    status: 'published',
    createdBy: 'user-admin-1',
    createdAt: now(),
    updatedAt: now()
  }
]

export const listUsers = () => users
export const listAgencies = () => agencies
export const listAgencyMembers = (agencyId?: string) =>
  agencyId ? agencyMembers.filter((item) => item.agencyId === agencyId) : agencyMembers

export const getAgencyById = (agencyId: string) => agencies.find((agency) => agency.id === agencyId)
export const getUserByEmail = (email: string) => users.find((user) => user.email.toLowerCase() === email.toLowerCase())
export const getUserById = (userId: string) => users.find((user) => user.id === userId)

export const getPrincipalForUser = (userId: string | null): SessionPrincipal | null => {
  if (!userId) return null
  const user = getUserById(userId)
  if (!user) return null
  const memberships = agencyMembers.filter((item) => item.userId === user.id)
  return {
    userId: user.id,
    email: user.email,
    fullName: user.fullName,
    role: user.role,
    agencyIds: memberships.map((item) => item.agencyId),
    activeAgencyId: memberships[0]?.agencyId
  }
}

export const listJobs = (agencyId?: string) => (agencyId ? jobs.filter((job) => job.agencyId === agencyId) : jobs)
export const listMarketplaceJobs = (filters: { country?: string; category?: string } = {}) =>
  jobs.filter((job) => {
    if (job.status !== 'published') return false
    if (filters.country && job.destinationCountry !== filters.country) return false
    if (filters.category && job.category !== filters.category) return false
    return true
  })
export const getJobById = (jobId: string) => jobs.find((job) => job.id === jobId)

export const createJob = (agencyId: string, createdBy: string, input: JobInput) => {
  const job: Job = {
    id: createId('job'),
    agencyId,
    createdBy,
    createdAt: now(),
    updatedAt: now(),
    slug: slugify(input.title),
    ...input,
    destinationCountry: input.destinationCountry || 'germany',
    destinationCity: input.destinationCity || input.locationGermany
  }
  jobs.unshift(job)
  return job
}

export const updateJob = (jobId: string, input: Partial<JobInput>) => {
  const job = getJobById(jobId)
  if (!job) return null
  if (input.title && input.title !== job.title) {
    job.slug = slugify(input.title)
  }
  Object.assign(job, input, { updatedAt: now() })
  return job
}

export const createLead = (input: LeadInput, agencyId = 'agency-1') => {
  const lead: Lead = {
    id: createId('lead'),
    agencyId,
    stage: 'new',
    createdAt: now(),
    updatedAt: now(),
    ...input
  }
  leads.unshift(lead)
  return lead
}

export const listLeads = (agencyId?: string) => (agencyId ? leads.filter((lead) => lead.agencyId === agencyId) : leads)

export const getLeadById = (leadId: string) => leads.find((lead) => lead.id === leadId)

export const updateLeadStage = (leadId: string, stage: Lead['stage']) => {
  const lead = leads.find((item) => item.id === leadId)
  if (!lead) return null
  lead.stage = stage
  lead.updatedAt = now()
  return lead
}

export const addLeadNote = (leadId: string, authorId: string, body: string) => {
  const note: LeadNote = { id: createId('note'), leadId, authorId, body, createdAt: now() }
  leadNotes.unshift(note)
  return note
}

export const listLeadNotes = (leadId: string) => leadNotes.filter((note) => note.leadId === leadId)

export const createConversation = (input: ConversationInput) => {
  const conversation: Conversation = {
    id: createId('conv'),
    source: input.source || 'agent_chat',
    matchedJobIds: input.matchedJobIds || [],
    createdAt: now(),
    ...input
  }
  conversations.unshift(conversation)
  return conversation
}

export const listConversations = (filters: { leadId?: string; agencyId?: string } = {}) =>
  conversations.filter((item) => {
    if (filters.leadId && item.leadId !== filters.leadId) return false
    if (filters.agencyId && item.agencyId !== filters.agencyId) return false
    return true
  })

export const getCandidateByUserId = (userId: string) => candidates.find((candidate) => candidate.userId === userId)
export const getCandidateById = (candidateId: string) => candidates.find((candidate) => candidate.id === candidateId)

export const upsertCandidateProfile = (userId: string, input: Partial<Omit<Candidate, 'id' | 'userId' | 'createdAt' | 'updatedAt'>>) => {
  let candidate = getCandidateByUserId(userId)
  if (!candidate) {
    const user = getUserById(userId)
    candidate = {
      id: createId('candidate'),
      userId,
      fullName: input.fullName || user?.fullName || '',
      phone: input.phone || user?.phone || '',
      email: input.email || user?.email || '',
      targetCareers: input.targetCareers || [],
      targetCountries: input.targetCountries || ['germany'],
      preferredCities: input.preferredCities || [],
      createdAt: now(),
      updatedAt: now()
    }
    candidates.unshift(candidate)
  }
  Object.assign(candidate, input, { updatedAt: now() })
  return candidate
}

export const listApplications = (candidateId?: string) =>
  candidateId ? applications.filter((item) => item.candidateId === candidateId) : applications

export const getApplicationById = (applicationId: string) => applications.find((item) => item.id === applicationId) || null

export const createApplication = (candidateId: string, jobId: string) => {
  const job = getJobById(jobId)
  if (!job) return null
  const existing = applications.find((item) => item.candidateId === candidateId && item.jobId === jobId)
  if (existing) return existing
  const application: Application = {
    id: createId('application'),
    candidateId,
    jobId,
    agencyId: job.agencyId,
    status: 'submitted',
    currentStage: 'advised',
    createdAt: now(),
    updatedAt: now()
  }
  applications.unshift(application)
  return application
}

export const listApplicationsByAgency = (agencyId: string) => applications.filter((item) => item.agencyId === agencyId)

export const updateApplicationWorkflow = (applicationId: string, actorId: string, input: { currentStage?: string; ownerUserId?: string; note?: string }) => {
  const application = applications.find((item) => item.id === applicationId)
  if (!application) return null
  const changes: string[] = []
  if (input.currentStage && input.currentStage !== application.currentStage) {
    application.currentStage = input.currentStage
    changes.push(`stage -> ${input.currentStage}`)
    addCaseNote(application.id, actorId, 'stage_change', `Cập nhật stage: ${input.currentStage}`)
  }
  if (input.ownerUserId !== undefined && input.ownerUserId !== application.ownerUserId) {
    application.ownerUserId = input.ownerUserId || undefined
    changes.push(`owner -> ${application.ownerUserId || 'unassigned'}`)
    addCaseNote(application.id, actorId, 'assignment', `Gán owner: ${application.ownerUserId || 'chưa gán'}`)
  }
  if (input.note !== undefined) {
    application.note = input.note
    if (input.note.trim()) addCaseNote(application.id, actorId, 'note', input.note.trim())
  }
  application.updatedAt = now()
  addAuditEvent(actorId, 'case.update', 'application', application.id, changes.join('; ') || 'note')
  return application
}

export const addCaseNote = (applicationId: string, authorId: string, type: CaseNote['type'], body: string) => {
  const note: CaseNote = { id: createId('case-note'), applicationId, authorId, type, body, createdAt: now() }
  caseNotes.unshift(note)
  return note
}

export const listCaseNotes = (applicationId: string) => caseNotes.filter((note) => note.applicationId === applicationId)

export const listCaseReminders = (agencyId: string, applicationId?: string) =>
  caseReminders
    .filter((reminder) => reminder.agencyId === agencyId && (!applicationId || reminder.applicationId === applicationId))
    .sort((a, b) => `${a.status}:${a.dueAt}`.localeCompare(`${b.status}:${b.dueAt}`))

export const createCaseReminder = (agencyId: string, createdBy: string, input: CaseReminderInput) => {
  const application = applications.find((item) => item.id === input.applicationId)
  if (!application || application.agencyId !== agencyId) return null
  const timestamp = now()
  const reminder: CaseReminder = {
    id: createId('reminder'),
    applicationId: application.id,
    agencyId,
    ownerUserId: input.ownerUserId || application.ownerUserId,
    title: input.title,
    note: input.note,
    dueAt: input.dueAt,
    status: 'open',
    createdBy,
    createdAt: timestamp,
    updatedAt: timestamp
  }
  caseReminders.unshift(reminder)
  addCaseNote(application.id, createdBy, 'follow_up', `Đặt nhắc việc: ${reminder.title}`)
  return reminder
}

export const listCandidateDocuments = (candidateId: string, applicationId?: string) =>
  candidateDocuments.filter((doc) => doc.candidateId === candidateId && (!applicationId || doc.applicationId === applicationId))

export const getCandidateDocumentById = (documentId: string) => candidateDocuments.find((doc) => doc.id === documentId) || null

export const getCandidateDocumentByFileUrl = (fileUrl: string) => candidateDocuments.find((doc) => doc.fileUrl === fileUrl) || null

export const upsertCandidateDocument = (candidateId: string, applicationId: string | undefined, input: CandidateDocumentInput) => {
  const existing = candidateDocuments.find((doc) => doc.candidateId === candidateId && doc.applicationId === applicationId && doc.type === input.type)
  if (existing) {
    Object.assign(existing, input, { updatedAt: now() })
    return existing
  }
  const document: CandidateDocument = {
    id: createId('doc'),
    candidateId,
    applicationId,
    status: input.status || 'submitted',
    createdAt: now(),
    updatedAt: now(),
    ...input
  }
  candidateDocuments.unshift(document)
  return document
}

export const updateCandidateDocumentStatus = (documentId: string, actorId: string, status: CandidateDocument['status'], note?: string) => {
  const document = candidateDocuments.find((doc) => doc.id === documentId)
  if (!document) return null
  document.status = status
  document.reviewedBy = actorId
  if (note !== undefined) document.note = note
  document.updatedAt = now()
  addAuditEvent(actorId, 'document.review', 'candidate_document', document.id, JSON.stringify({ status, note }))
  return document
}

export const addAuditEvent = (actorId: string, action: string, entityType: string, entityId: string, metadata?: string) => {
  const event: AuditEvent = { id: createId('audit'), actorId, action, entityType, entityId, metadata, createdAt: now() }
  auditEvents.unshift(event)
  return event
}

export const listAuditEvents = () => auditEvents

export const getCandidateTimeline = (application?: Application): TimelineItem[] => {
  const stages = [
    { code: 'lead_new', title: 'Đăng ký tư vấn', description: 'Thông tin đã được ghi nhận.' },
    { code: 'advised', title: 'Tư vấn ngành nghề', description: 'Counselor xác nhận ngành, điều kiện và lộ trình.' },
    { code: 'contract_signed', title: 'Ký hợp đồng', description: 'Hoàn tất thỏa thuận dịch vụ.' },
    { code: 'docs_collecting', title: 'Chuẩn bị hồ sơ', description: 'Thu thập giấy tờ, dịch thuật và công chứng.' },
    { code: 'language_training', title: 'Học tiếng Đức', description: 'Theo dõi tiến độ A2/B1/B2.' },
    { code: 'visa_preparing', title: 'Chuẩn bị visa', description: 'Hoàn thiện lịch hẹn và bộ hồ sơ visa.' },
    { code: 'departed', title: 'Xuất cảnh', description: 'Sẵn sàng sang Đức nhập học/nhận việc.' }
  ]
  const activeIndex = Math.max(0, stages.findIndex((stage) => stage.code === (application?.currentStage || 'lead_new')))
  return stages.map((stage, index) => ({
    ...stage,
    status: index < activeIndex ? 'completed' : index === activeIndex ? 'current' : 'pending'
  }))
}

export const getDashboardStats = (agencyId: string): DashboardStats => {
  const agencyJobs = listJobs(agencyId)
  const agencyLeads = listLeads(agencyId)
  return {
    totalJobs: agencyJobs.length,
    publishedJobs: agencyJobs.filter((job) => job.status === 'published').length,
    draftJobs: agencyJobs.filter((job) => job.status === 'draft').length,
    hiringLocations: new Set(agencyJobs.map((job) => job.locationGermany)).size,
    totalLeads: agencyLeads.length,
    newLeads: agencyLeads.filter((lead) => lead.stage === 'new').length
  }
}
