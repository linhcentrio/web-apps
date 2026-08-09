export type AppRole = 'platform_admin' | 'agency_admin' | 'counselor' | 'document_officer' | 'candidate'
export type UserStatus = 'active' | 'invited' | 'disabled'
export type AgencyStatus = 'active' | 'inactive' | 'draft'
export type JobStatus = 'draft' | 'review' | 'published' | 'closed'
export type DestinationCountry = 'germany' | 'australia' | 'canada' | 'japan' | 'korea' | 'taiwan' | 'middle_east'

export interface User {
  id: string
  email: string
  fullName: string
  phone?: string
  role: AppRole
  status: UserStatus
  createdAt: string
  updatedAt: string
}

export interface Agency {
  id: string
  name: string
  slug: string
  contactName: string
  contactPhone: string
  contactEmail: string
  status: AgencyStatus
  createdAt: string
  updatedAt: string
}

export interface AgencyMember {
  id: string
  agencyId: string
  userId: string
  roleInAgency: 'owner' | 'admin' | 'counselor' | 'document_officer'
}

export interface Job {
  id: string
  agencyId: string
  title: string
  slug: string
  category: string
  destinationCountry: DestinationCountry
  destinationCity: string
  locationGermany: string
  salaryRange: string
  requirements: string
  benefits: string
  quantity: number
  deadline: string
  status: JobStatus
  createdBy: string
  createdAt: string
  updatedAt: string
}

export interface JobInput {
  title: string
  category: string
  destinationCountry?: DestinationCountry
  destinationCity?: string
  locationGermany: string
  salaryRange: string
  requirements: string
  benefits: string
  quantity: number
  deadline: string
  status: JobStatus
}

export interface SessionPrincipal {
  userId: string
  email: string
  fullName: string
  role: AppRole
  agencyIds: string[]
  activeAgencyId?: string
}

export interface Lead {
  id: string
  agencyId?: string
  name: string
  phone: string
  email?: string
  career?: string
  message?: string
  source: string
  stage: 'new' | 'contacted' | 'qualified' | 'proposal' | 'won' | 'lost'
  score: number
  createdAt: string
  updatedAt: string
}

export interface LeadInput {
  name: string
  phone: string
  email?: string
  career?: string
  message?: string
  source: string
  score: number
}

export interface LeadNote {
  id: string
  leadId: string
  authorId: string
  body: string
  createdAt: string
}

export interface Conversation {
  id: string
  leadId?: string
  agencyId?: string
  source: string
  userMessage: string
  assistantResponse: string
  intent?: string
  matchedJobIds: string[]
  metadata?: string
  createdAt: string
}

export interface ConversationInput {
  leadId?: string
  agencyId?: string
  source?: string
  userMessage: string
  assistantResponse: string
  intent?: string
  matchedJobIds?: string[]
  metadata?: string
}

export interface Candidate {
  id: string
  userId: string
  fullName: string
  phone: string
  email: string
  province?: string
  educationLevel?: string
  germanLevel?: string
  englishLevel?: string
  japaneseLevel?: string
  koreanLevel?: string
  targetCountries: DestinationCountry[]
  preferredCities: string[]
  budgetVnd?: number
  earliestDeparture?: string
  targetCareers: string[]
  createdAt: string
  updatedAt: string
}

export interface Application {
  id: string
  candidateId: string
  jobId: string
  agencyId: string
  status: 'submitted' | 'reviewing' | 'interview' | 'accepted' | 'rejected'
  currentStage: string
  ownerUserId?: string
  note?: string
  createdAt: string
  updatedAt: string
}

export type CandidateDocumentStatus = 'missing' | 'submitted' | 'needs_revision' | 'approved'

export interface CandidateDocument {
  id: string
  candidateId: string
  applicationId?: string
  type: string
  title: string
  status: CandidateDocumentStatus
  fileUrl?: string
  note?: string
  dueDate?: string
  reviewedBy?: string
  createdAt: string
  updatedAt: string
}

export interface CandidateDocumentInput {
  type: string
  title: string
  status?: CandidateDocumentStatus
  fileUrl?: string
  note?: string
  dueDate?: string
  reviewedBy?: string
}

export interface CaseNote {
  id: string
  applicationId: string
  authorId: string
  type: 'note' | 'follow_up' | 'stage_change' | 'assignment'
  body: string
  createdAt: string
}

export type CaseReminderStatus = 'open' | 'done' | 'cancelled'

export interface CaseReminder {
  id: string
  applicationId: string
  agencyId: string
  leadId?: string
  ownerUserId?: string
  title: string
  note?: string
  dueAt: string
  status: CaseReminderStatus
  createdBy: string
  createdAt: string
  updatedAt: string
}

export interface CaseReminderInput {
  applicationId: string
  title: string
  note?: string
  dueAt: string
  ownerUserId?: string
}

export interface AuditEvent {
  id: string
  actorId: string
  action: string
  entityType: string
  entityId: string
  metadata?: string
  createdAt: string
}

export interface TimelineItem {
  code: string
  title: string
  description: string
  status: 'completed' | 'current' | 'pending'
}

export interface DashboardStats {
  totalJobs: number
  publishedJobs: number
  draftJobs: number
  hiringLocations: number
  totalLeads: number
  newLeads: number
}
