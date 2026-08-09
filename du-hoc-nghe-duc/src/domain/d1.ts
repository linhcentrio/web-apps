import type { Agency, AgencyMember, Application, AuditEvent, Candidate, CandidateDocument, CandidateDocumentInput, CaseNote, CaseReminder, CaseReminderInput, Conversation, ConversationInput, DashboardStats, Job, JobInput, Lead, LeadInput, LeadNote, SessionPrincipal, User } from './models'

const now = () => new Date().toISOString()
const createId = (prefix: string) => `${prefix}-${crypto.randomUUID()}`
const slugify = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || `item-${Date.now()}`

const asString = (value: unknown, fallback = '') => (value == null ? fallback : String(value))

const toUser = (row: Record<string, unknown>): User => ({
  id: asString(row.id),
  email: asString(row.email),
  fullName: asString(row.full_name),
  phone: row.phone ? String(row.phone) : undefined,
  role: asString(row.role) as User['role'],
  status: asString(row.status, 'active') as User['status'],
  createdAt: asString(row.created_at),
  updatedAt: asString(row.updated_at)
})

const toAgency = (row: Record<string, unknown>): Agency => ({
  id: asString(row.id),
  name: asString(row.name),
  slug: asString(row.slug),
  contactName: asString(row.contact_name),
  contactPhone: asString(row.contact_phone),
  contactEmail: asString(row.contact_email),
  status: asString(row.status, 'active') as Agency['status'],
  createdAt: asString(row.created_at),
  updatedAt: asString(row.updated_at)
})

const toAgencyMember = (row: Record<string, unknown>): AgencyMember => ({
  id: asString(row.id),
  agencyId: asString(row.agency_id),
  userId: asString(row.user_id),
  roleInAgency: asString(row.role_in_agency) as AgencyMember['roleInAgency']
})

const toJob = (row: Record<string, unknown>): Job => ({
  id: asString(row.id),
  agencyId: asString(row.agency_id),
  title: asString(row.title),
  slug: asString(row.slug),
  category: asString(row.category),
  destinationCountry: asString(row.destination_country, 'germany') as Job['destinationCountry'],
  destinationCity: asString(row.destination_city, asString(row.location_germany)),
  locationGermany: asString(row.location_germany),
  salaryRange: asString(row.salary_range),
  requirements: asString(row.requirements),
  benefits: asString(row.benefits),
  quantity: Number(row.quantity || 1),
  deadline: asString(row.deadline),
  status: asString(row.status, 'draft') as Job['status'],
  createdBy: asString(row.created_by),
  createdAt: asString(row.created_at),
  updatedAt: asString(row.updated_at)
})

const toLead = (row: Record<string, unknown>): Lead => ({
  id: asString(row.id),
  agencyId: row.agency_id ? String(row.agency_id) : undefined,
  name: asString(row.name),
  phone: asString(row.phone),
  email: row.email ? String(row.email) : undefined,
  career: row.career ? String(row.career) : undefined,
  message: row.message ? String(row.message) : undefined,
  source: asString(row.source, 'website_form'),
  stage: asString(row.stage, 'new') as Lead['stage'],
  score: Number(row.score || 50),
  createdAt: asString(row.created_at),
  updatedAt: asString(row.updated_at)
})

const parseJsonArray = (value: unknown) => {
  if (!value) return []
  try {
    const parsed = JSON.parse(String(value))
    return Array.isArray(parsed) ? parsed.map(String) : []
  } catch {
    return String(value).split(',').map((item) => item.trim()).filter(Boolean)
  }
}

const toCandidate = (row: Record<string, unknown>): Candidate => ({
  id: asString(row.id),
  userId: asString(row.user_id),
  fullName: asString(row.full_name),
  phone: asString(row.phone),
  email: asString(row.email),
  province: row.province ? String(row.province) : undefined,
  educationLevel: row.education_level ? String(row.education_level) : undefined,
  germanLevel: row.german_level ? String(row.german_level) : undefined,
  englishLevel: row.english_level ? String(row.english_level) : undefined,
  japaneseLevel: row.japanese_level ? String(row.japanese_level) : undefined,
  koreanLevel: row.korean_level ? String(row.korean_level) : undefined,
  targetCountries: parseJsonArray(row.target_countries) as Candidate['targetCountries'],
  preferredCities: parseJsonArray(row.preferred_cities),
  budgetVnd: row.budget_vnd ? Number(row.budget_vnd) : undefined,
  earliestDeparture: row.earliest_departure ? String(row.earliest_departure) : undefined,
  targetCareers: parseJsonArray(row.target_careers),
  createdAt: asString(row.created_at),
  updatedAt: asString(row.updated_at)
})

const toApplication = (row: Record<string, unknown>): Application => ({
  id: asString(row.id),
  candidateId: asString(row.candidate_id),
  jobId: asString(row.job_id),
  agencyId: asString(row.agency_id),
  status: asString(row.status, 'submitted') as Application['status'],
  currentStage: asString(row.current_stage, 'advised'),
  ownerUserId: row.owner_user_id ? String(row.owner_user_id) : undefined,
  note: row.note ? String(row.note) : undefined,
  createdAt: asString(row.created_at),
  updatedAt: asString(row.updated_at)
})

const toCaseNote = (row: Record<string, unknown>): CaseNote => ({
  id: asString(row.id),
  applicationId: asString(row.application_id),
  authorId: asString(row.author_id),
  type: asString(row.type, 'note') as CaseNote['type'],
  body: asString(row.body),
  createdAt: asString(row.created_at)
})

const toCaseReminder = (row: Record<string, unknown>): CaseReminder => ({
  id: asString(row.id),
  applicationId: asString(row.application_id),
  agencyId: asString(row.agency_id),
  leadId: row.lead_id ? String(row.lead_id) : undefined,
  ownerUserId: row.owner_user_id ? String(row.owner_user_id) : undefined,
  title: asString(row.title),
  note: row.note ? String(row.note) : undefined,
  dueAt: asString(row.due_at),
  status: asString(row.status, 'open') as CaseReminder['status'],
  createdBy: asString(row.created_by),
  createdAt: asString(row.created_at),
  updatedAt: asString(row.updated_at)
})

const toCandidateDocument = (row: Record<string, unknown>): CandidateDocument => ({
  id: asString(row.id),
  candidateId: asString(row.candidate_id),
  applicationId: row.application_id ? String(row.application_id) : undefined,
  type: asString(row.type),
  title: asString(row.title),
  status: asString(row.status, 'missing') as CandidateDocument['status'],
  fileUrl: row.file_url ? String(row.file_url) : undefined,
  note: row.note ? String(row.note) : undefined,
  dueDate: row.due_date ? String(row.due_date) : undefined,
  reviewedBy: row.reviewed_by ? String(row.reviewed_by) : undefined,
  createdAt: asString(row.created_at),
  updatedAt: asString(row.updated_at)
})

const toLeadNote = (row: Record<string, unknown>): LeadNote => ({
  id: asString(row.id),
  leadId: asString(row.lead_id),
  authorId: asString(row.author_id),
  body: asString(row.body),
  createdAt: asString(row.created_at)
})

const toConversation = (row: Record<string, unknown>): Conversation => ({
  id: asString(row.id),
  leadId: row.lead_id ? String(row.lead_id) : undefined,
  agencyId: row.agency_id ? String(row.agency_id) : undefined,
  source: asString(row.source, 'agent_chat'),
  userMessage: asString(row.user_message),
  assistantResponse: asString(row.assistant_response),
  intent: row.intent ? String(row.intent) : undefined,
  matchedJobIds: parseJsonArray(row.matched_job_ids),
  metadata: row.metadata ? String(row.metadata) : undefined,
  createdAt: asString(row.created_at)
})

const toAuditEvent = (row: Record<string, unknown>): AuditEvent => ({
  id: asString(row.id),
  actorId: asString(row.actor_id),
  action: asString(row.action),
  entityType: asString(row.entity_type),
  entityId: asString(row.entity_id),
  metadata: row.metadata ? String(row.metadata) : undefined,
  createdAt: asString(row.created_at)
})

const first = async <T>(statement: D1PreparedStatement, mapper: (row: Record<string, unknown>) => T) => {
  const result = await statement.first<Record<string, unknown>>()
  return result ? mapper(result) : null
}

export const getUserByEmailD1 = async (db: D1Database, email: string) =>
  first(db.prepare('SELECT * FROM users WHERE lower(email) = lower(?)').bind(email), toUser)

export const getUserByIdD1 = async (db: D1Database, userId: string) =>
  first(db.prepare('SELECT * FROM users WHERE id = ?').bind(userId), toUser)

export const listAgencyMembersD1 = async (db: D1Database, agencyId?: string) => {
  const statement = agencyId
    ? db.prepare('SELECT * FROM agency_members WHERE agency_id = ? ORDER BY id').bind(agencyId)
    : db.prepare('SELECT * FROM agency_members ORDER BY id')
  const result = await statement.all<Record<string, unknown>>()
  return result.results.map(toAgencyMember)
}

export const getPrincipalForUserD1 = async (db: D1Database, userId: string | null): Promise<SessionPrincipal | null> => {
  if (!userId) return null
  const user = await getUserByIdD1(db, userId)
  if (!user) return null
  const memberships = await listAgencyMembersD1(db)
  const userMemberships = memberships.filter((item) => item.userId === user.id)
  return {
    userId: user.id,
    email: user.email,
    fullName: user.fullName,
    role: user.role,
    agencyIds: userMemberships.map((item) => item.agencyId),
    activeAgencyId: userMemberships[0]?.agencyId
  }
}

export const getAgencyByIdD1 = async (db: D1Database, agencyId: string) =>
  first(db.prepare('SELECT * FROM agencies WHERE id = ?').bind(agencyId), toAgency)

export const listJobsD1 = async (db: D1Database, agencyId?: string) => {
  const statement = agencyId
    ? db.prepare('SELECT * FROM jobs WHERE agency_id = ? ORDER BY created_at DESC').bind(agencyId)
    : db.prepare('SELECT * FROM jobs ORDER BY created_at DESC')
  const result = await statement.all<Record<string, unknown>>()
  return result.results.map(toJob)
}

export const getJobByIdD1 = async (db: D1Database, jobId: string) =>
  first(db.prepare('SELECT * FROM jobs WHERE id = ?').bind(jobId), toJob)

export const listMarketplaceJobsD1 = async (db: D1Database, filters: { country?: string; category?: string } = {}) => {
  const result = await db.prepare('SELECT * FROM jobs WHERE status = ? ORDER BY created_at DESC').bind('published').all<Record<string, unknown>>()
  return result.results.map(toJob).filter((job) => {
    if (filters.country && job.destinationCountry !== filters.country) return false
    if (filters.category && job.category !== filters.category) return false
    return true
  })
}

export const createJobD1 = async (db: D1Database, agencyId: string, createdBy: string, input: JobInput) => {
  const timestamp = now()
  const job: Job = {
    id: createId('job'),
    agencyId,
    createdBy,
    createdAt: timestamp,
    updatedAt: timestamp,
    slug: slugify(input.title),
    ...input,
    destinationCountry: input.destinationCountry || 'germany',
    destinationCity: input.destinationCity || input.locationGermany
  }

  await db
    .prepare(
      `INSERT INTO jobs (id, agency_id, title, slug, category, destination_country, destination_city, location_germany, salary_range, requirements, benefits, quantity, deadline, status, created_by, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      job.id,
      job.agencyId,
      job.title,
      job.slug,
      job.category,
      job.destinationCountry,
      job.destinationCity,
      job.locationGermany,
      job.salaryRange,
      job.requirements,
      job.benefits,
      job.quantity,
      job.deadline,
      job.status,
      job.createdBy,
      job.createdAt,
      job.updatedAt
    )
    .run()

  return job
}

export const updateJobD1 = async (db: D1Database, jobId: string, input: Partial<JobInput>) => {
  const existing = await getJobByIdD1(db, jobId)
  if (!existing) return null

  const updated: Job = {
    ...existing,
    ...input,
    slug: input.title && input.title !== existing.title ? slugify(input.title) : existing.slug,
    updatedAt: now()
  }

  await db
    .prepare(
      `UPDATE jobs
       SET title = ?, slug = ?, category = ?, destination_country = ?, destination_city = ?, location_germany = ?, salary_range = ?, requirements = ?, benefits = ?, quantity = ?, deadline = ?, status = ?, updated_at = ?
       WHERE id = ?`
    )
    .bind(
      updated.title,
      updated.slug,
      updated.category,
      updated.destinationCountry,
      updated.destinationCity,
      updated.locationGermany,
      updated.salaryRange,
      updated.requirements,
      updated.benefits,
      updated.quantity,
      updated.deadline,
      updated.status,
      updated.updatedAt,
      updated.id
    )
    .run()

  return updated
}

export const createLeadD1 = async (db: D1Database, input: LeadInput, agencyId = 'agency-1') => {
  const timestamp = now()
  const lead: Lead = {
    id: createId('lead'),
    agencyId,
    stage: 'new',
    createdAt: timestamp,
    updatedAt: timestamp,
    ...input
  }

  await db
    .prepare(
      `INSERT INTO leads (id, agency_id, name, phone, email, career, message, source, stage, score, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      lead.id,
      lead.agencyId || null,
      lead.name,
      lead.phone,
      lead.email || null,
      lead.career || null,
      lead.message || null,
      lead.source,
      lead.stage,
      lead.score,
      lead.createdAt,
      lead.updatedAt
    )
    .run()

  return lead
}

export const listLeadsD1 = async (db: D1Database, agencyId?: string) => {
  const statement = agencyId
    ? db.prepare('SELECT * FROM leads WHERE agency_id = ? ORDER BY created_at DESC').bind(agencyId)
    : db.prepare('SELECT * FROM leads ORDER BY created_at DESC')
  const result = await statement.all<Record<string, unknown>>()
  return result.results.map(toLead)
}

export const getLeadByIdD1 = async (db: D1Database, leadId: string) =>
  first(db.prepare('SELECT * FROM leads WHERE id = ?').bind(leadId), toLead)

export const updateLeadStageD1 = async (db: D1Database, leadId: string, stage: Lead['stage']) => {
  const existing = await getLeadByIdD1(db, leadId)
  if (!existing) return null
  const updatedAt = now()
  await db.prepare('UPDATE leads SET stage = ?, updated_at = ? WHERE id = ?').bind(stage, updatedAt, leadId).run()
  return { ...existing, stage, updatedAt }
}

export const addLeadNoteD1 = async (db: D1Database, leadId: string, authorId: string, body: string) => {
  const note: LeadNote = { id: createId('lead-note'), leadId, authorId, body, createdAt: now() }
  await db
    .prepare('INSERT INTO lead_notes (id, lead_id, author_id, body, created_at) VALUES (?, ?, ?, ?, ?)')
    .bind(note.id, note.leadId, note.authorId, note.body, note.createdAt)
    .run()
  return note
}

export const listLeadNotesD1 = async (db: D1Database, leadId: string) => {
  const result = await db.prepare('SELECT * FROM lead_notes WHERE lead_id = ? ORDER BY created_at DESC').bind(leadId).all<Record<string, unknown>>()
  return result.results.map(toLeadNote)
}

export const createConversationD1 = async (db: D1Database, input: ConversationInput) => {
  const conversation: Conversation = {
    id: createId('conv'),
    source: input.source || 'agent_chat',
    matchedJobIds: input.matchedJobIds || [],
    createdAt: now(),
    ...input
  }
  await db.prepare(`INSERT INTO conversations (id, lead_id, agency_id, source, user_message, assistant_response, intent, matched_job_ids, metadata, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).bind(
    conversation.id,
    conversation.leadId || null,
    conversation.agencyId || null,
    conversation.source,
    conversation.userMessage,
    conversation.assistantResponse,
    conversation.intent || null,
    JSON.stringify(conversation.matchedJobIds),
    conversation.metadata || null,
    conversation.createdAt
  ).run()
  return conversation
}

export const listConversationsD1 = async (db: D1Database, filters: { leadId?: string; agencyId?: string } = {}) => {
  const statement = filters.leadId
    ? db.prepare('SELECT * FROM conversations WHERE lead_id = ? ORDER BY created_at DESC').bind(filters.leadId)
    : filters.agencyId
      ? db.prepare('SELECT * FROM conversations WHERE agency_id = ? ORDER BY created_at DESC').bind(filters.agencyId)
      : db.prepare('SELECT * FROM conversations ORDER BY created_at DESC')
  const result = await statement.all<Record<string, unknown>>()
  return result.results.map(toConversation)
}

export const getDashboardStatsD1 = async (db: D1Database, agencyId: string): Promise<DashboardStats> => {
  const [jobs, leads] = await Promise.all([listJobsD1(db, agencyId), listLeadsD1(db, agencyId)])
  return {
    totalJobs: jobs.length,
    publishedJobs: jobs.filter((job) => job.status === 'published').length,
    draftJobs: jobs.filter((job) => job.status === 'draft').length,
    hiringLocations: new Set(jobs.map((job) => job.locationGermany)).size,
    totalLeads: leads.length,
    newLeads: leads.filter((lead) => lead.stage === 'new').length
  }
}



export const getCandidateByUserIdD1 = async (db: D1Database, userId: string) =>
  first(db.prepare('SELECT * FROM candidates WHERE user_id = ?').bind(userId), toCandidate)

export const upsertCandidateProfileD1 = async (db: D1Database, userId: string, input: Partial<Omit<Candidate, 'id' | 'userId' | 'createdAt' | 'updatedAt'>>) => {
  const existing = await getCandidateByUserIdD1(db, userId)
  const user = await getUserByIdD1(db, userId)
  const timestamp = now()
  const candidate: Candidate = {
    id: existing?.id || createId('candidate'),
    userId,
    fullName: input.fullName ?? existing?.fullName ?? user?.fullName ?? '',
    phone: input.phone ?? existing?.phone ?? user?.phone ?? '',
    email: input.email ?? existing?.email ?? user?.email ?? '',
    province: input.province ?? existing?.province,
    educationLevel: input.educationLevel ?? existing?.educationLevel,
    germanLevel: input.germanLevel ?? existing?.germanLevel,
    englishLevel: input.englishLevel ?? existing?.englishLevel,
    japaneseLevel: input.japaneseLevel ?? existing?.japaneseLevel,
    koreanLevel: input.koreanLevel ?? existing?.koreanLevel,
    targetCountries: input.targetCountries ?? existing?.targetCountries ?? ['germany'],
    preferredCities: input.preferredCities ?? existing?.preferredCities ?? [],
    budgetVnd: input.budgetVnd ?? existing?.budgetVnd,
    earliestDeparture: input.earliestDeparture ?? existing?.earliestDeparture,
    targetCareers: input.targetCareers ?? existing?.targetCareers ?? [],
    createdAt: existing?.createdAt || timestamp,
    updatedAt: timestamp
  }

  await db
    .prepare(
      `INSERT INTO candidates (id, user_id, full_name, phone, email, province, education_level, german_level, english_level, japanese_level, korean_level, target_countries, preferred_cities, budget_vnd, earliest_departure, target_careers, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(user_id) DO UPDATE SET full_name = excluded.full_name, phone = excluded.phone, email = excluded.email, province = excluded.province, education_level = excluded.education_level, german_level = excluded.german_level, english_level = excluded.english_level, japanese_level = excluded.japanese_level, korean_level = excluded.korean_level, target_countries = excluded.target_countries, preferred_cities = excluded.preferred_cities, budget_vnd = excluded.budget_vnd, earliest_departure = excluded.earliest_departure, target_careers = excluded.target_careers, updated_at = excluded.updated_at`
    )
    .bind(candidate.id, candidate.userId, candidate.fullName, candidate.phone, candidate.email, candidate.province || null, candidate.educationLevel || null, candidate.germanLevel || null, candidate.englishLevel || null, candidate.japaneseLevel || null, candidate.koreanLevel || null, JSON.stringify(candidate.targetCountries), JSON.stringify(candidate.preferredCities), candidate.budgetVnd || null, candidate.earliestDeparture || null, JSON.stringify(candidate.targetCareers), candidate.createdAt, candidate.updatedAt)
    .run()

  return candidate
}

export const listApplicationsD1 = async (db: D1Database, candidateId?: string) => {
  const statement = candidateId
    ? db.prepare('SELECT * FROM applications WHERE candidate_id = ? ORDER BY created_at DESC').bind(candidateId)
    : db.prepare('SELECT * FROM applications ORDER BY created_at DESC')
  const result = await statement.all<Record<string, unknown>>()
  return result.results.map(toApplication)
}

export const getApplicationByIdD1 = async (db: D1Database, applicationId: string) =>
  first(db.prepare('SELECT * FROM applications WHERE id = ?').bind(applicationId), toApplication)

export const createApplicationD1 = async (db: D1Database, candidateId: string, jobId: string) => {
  const job = await getJobByIdD1(db, jobId)
  if (!job) return null
  const existing = await first(db.prepare('SELECT * FROM applications WHERE candidate_id = ? AND job_id = ?').bind(candidateId, jobId), toApplication)
  if (existing) return existing
  const timestamp = now()
  const application: Application = {
    id: createId('application'),
    candidateId,
    jobId,
    agencyId: job.agencyId,
    status: 'submitted',
    currentStage: 'advised',
    createdAt: timestamp,
    updatedAt: timestamp
  }
  await db
    .prepare('INSERT INTO applications (id, candidate_id, job_id, agency_id, status, current_stage, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(application.id, application.candidateId, application.jobId, application.agencyId, application.status, application.currentStage, application.createdAt, application.updatedAt)
    .run()
  return application
}

export const listApplicationsByAgencyD1 = async (db: D1Database, agencyId: string) => {
  const result = await db.prepare('SELECT * FROM applications WHERE agency_id = ? ORDER BY updated_at DESC').bind(agencyId).all<Record<string, unknown>>()
  return result.results.map(toApplication)
}

export const listCaseNotesD1 = async (db: D1Database, applicationId: string) => {
  const result = await db.prepare('SELECT * FROM case_notes WHERE application_id = ? ORDER BY created_at DESC').bind(applicationId).all<Record<string, unknown>>()
  return result.results.map(toCaseNote)
}

export const addCaseNoteD1 = async (db: D1Database, applicationId: string, authorId: string, type: CaseNote['type'], body: string) => {
  const note: CaseNote = { id: createId('case-note'), applicationId, authorId, type, body, createdAt: now() }
  await db
    .prepare('INSERT INTO case_notes (id, application_id, author_id, type, body, created_at) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(note.id, note.applicationId, note.authorId, note.type, note.body, note.createdAt)
    .run()
  return note
}

export const listCaseRemindersD1 = async (db: D1Database, agencyId: string, applicationId?: string) => {
  const statement = applicationId
    ? db.prepare('SELECT * FROM case_reminders WHERE agency_id = ? AND application_id = ? ORDER BY status, due_at ASC').bind(agencyId, applicationId)
    : db.prepare('SELECT * FROM case_reminders WHERE agency_id = ? ORDER BY status, due_at ASC LIMIT 100').bind(agencyId)
  const result = await statement.all<Record<string, unknown>>()
  return result.results.map(toCaseReminder)
}

export const createCaseReminderD1 = async (db: D1Database, agencyId: string, createdBy: string, input: CaseReminderInput) => {
  const application = await first(db.prepare('SELECT * FROM applications WHERE id = ?').bind(input.applicationId), toApplication)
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
  await db.prepare(`INSERT INTO case_reminders (id, application_id, agency_id, lead_id, owner_user_id, title, note, due_at, status, created_by, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).bind(reminder.id, reminder.applicationId, reminder.agencyId, reminder.leadId || null, reminder.ownerUserId || null, reminder.title, reminder.note || null, reminder.dueAt, reminder.status, reminder.createdBy, reminder.createdAt, reminder.updatedAt).run()
  await addCaseNoteD1(db, application.id, createdBy, 'follow_up', `Đặt nhắc việc: ${reminder.title}`)
  return reminder
}

export const listCandidateDocumentsD1 = async (db: D1Database, candidateId: string, applicationId?: string) => {
  const statement = applicationId
    ? db.prepare('SELECT * FROM candidate_documents WHERE candidate_id = ? AND application_id = ? ORDER BY due_date, created_at').bind(candidateId, applicationId)
    : db.prepare('SELECT * FROM candidate_documents WHERE candidate_id = ? ORDER BY due_date, created_at').bind(candidateId)
  const result = await statement.all<Record<string, unknown>>()
  return result.results.map(toCandidateDocument)
}

export const getCandidateDocumentByIdD1 = async (db: D1Database, documentId: string) =>
  first(db.prepare('SELECT * FROM candidate_documents WHERE id = ?').bind(documentId), toCandidateDocument)

export const getCandidateDocumentByFileUrlD1 = async (db: D1Database, fileUrl: string) =>
  first(db.prepare('SELECT * FROM candidate_documents WHERE file_url = ?').bind(fileUrl), toCandidateDocument)

export const upsertCandidateDocumentD1 = async (db: D1Database, candidateId: string, applicationId: string | undefined, input: CandidateDocumentInput) => {
  const existing = await first(
    db.prepare('SELECT * FROM candidate_documents WHERE candidate_id = ? AND ifnull(application_id, "") = ifnull(?, "") AND type = ?').bind(candidateId, applicationId || null, input.type),
    toCandidateDocument
  )
  const timestamp = now()
  const document: CandidateDocument = {
    id: existing?.id || createId('doc'),
    candidateId,
    applicationId,
    type: input.type,
    title: input.title,
    status: input.status || existing?.status || 'submitted',
    fileUrl: input.fileUrl ?? existing?.fileUrl,
    note: input.note ?? existing?.note,
    dueDate: input.dueDate ?? existing?.dueDate,
    reviewedBy: input.reviewedBy ?? existing?.reviewedBy,
    createdAt: existing?.createdAt || timestamp,
    updatedAt: timestamp
  }
  await db
    .prepare(`INSERT INTO candidate_documents (id, candidate_id, application_id, type, title, status, file_url, note, due_date, reviewed_by, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET title = excluded.title, status = excluded.status, file_url = excluded.file_url, note = excluded.note, due_date = excluded.due_date, reviewed_by = excluded.reviewed_by, updated_at = excluded.updated_at`)
    .bind(document.id, document.candidateId, document.applicationId || null, document.type, document.title, document.status, document.fileUrl || null, document.note || null, document.dueDate || null, document.reviewedBy || null, document.createdAt, document.updatedAt)
    .run()
  return document
}

export const updateCandidateDocumentStatusD1 = async (db: D1Database, documentId: string, actorId: string, status: CandidateDocument['status'], note?: string) => {
  const existing = await first(db.prepare('SELECT * FROM candidate_documents WHERE id = ?').bind(documentId), toCandidateDocument)
  if (!existing) return null
  const updatedAt = now()
  await db.prepare('UPDATE candidate_documents SET status = ?, note = ?, reviewed_by = ?, updated_at = ? WHERE id = ?').bind(status, note ?? existing.note ?? null, actorId, updatedAt, documentId).run()
  await addAuditEventD1(db, actorId, 'document.review', 'candidate_document', documentId, JSON.stringify({ status, note }))
  return { ...existing, status, note: note ?? existing.note, reviewedBy: actorId, updatedAt }
}

export const addAuditEventD1 = async (db: D1Database, actorId: string, action: string, entityType: string, entityId: string, metadata?: string) => {
  const event: AuditEvent = { id: createId('audit'), actorId, action, entityType, entityId, metadata, createdAt: now() }
  await db
    .prepare('INSERT INTO audit_events (id, actor_id, action, entity_type, entity_id, metadata, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
    .bind(event.id, event.actorId, event.action, event.entityType, event.entityId, event.metadata || null, event.createdAt)
    .run()
  return event
}

export const listAuditEventsD1 = async (db: D1Database) => {
  const result = await db.prepare('SELECT * FROM audit_events ORDER BY created_at DESC LIMIT 100').all<Record<string, unknown>>()
  return result.results.map(toAuditEvent)
}

export const updateApplicationWorkflowD1 = async (db: D1Database, applicationId: string, actorId: string, input: { currentStage?: string; ownerUserId?: string; note?: string }) => {
  const existing = await first(db.prepare('SELECT * FROM applications WHERE id = ?').bind(applicationId), toApplication)
  if (!existing) return null
  const updated: Application = {
    ...existing,
    currentStage: input.currentStage || existing.currentStage,
    ownerUserId: input.ownerUserId !== undefined ? input.ownerUserId || undefined : existing.ownerUserId,
    note: input.note !== undefined ? input.note : existing.note,
    updatedAt: now()
  }
  await db
    .prepare('UPDATE applications SET current_stage = ?, owner_user_id = ?, note = ?, updated_at = ? WHERE id = ?')
    .bind(updated.currentStage, updated.ownerUserId || null, updated.note || null, updated.updatedAt, updated.id)
    .run()
  if (input.currentStage && input.currentStage !== existing.currentStage) {
    await addCaseNoteD1(db, updated.id, actorId, 'stage_change', `Cập nhật stage: ${input.currentStage}`)
  }
  if (input.ownerUserId !== undefined && input.ownerUserId !== existing.ownerUserId) {
    await addCaseNoteD1(db, updated.id, actorId, 'assignment', `Gán owner: ${input.ownerUserId || 'chưa gán'}`)
  }
  if (input.note?.trim()) {
    await addCaseNoteD1(db, updated.id, actorId, 'note', input.note.trim())
  }
  await addAuditEventD1(db, actorId, 'case.update', 'application', updated.id, JSON.stringify(input))
  return updated
}
