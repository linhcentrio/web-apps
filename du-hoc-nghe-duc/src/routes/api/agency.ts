import { Hono } from 'hono'
import type { Context } from 'hono'
import { addCaseNoteD1, addLeadNoteD1, createCaseReminderD1, createJobD1, getApplicationByIdD1, getCandidateDocumentByIdD1, getJobByIdD1, getLeadByIdD1, getPrincipalForUserD1, listApplicationsByAgencyD1, listCaseNotesD1, listCaseRemindersD1, listConversationsD1, listJobsD1, listLeadNotesD1, listLeadsD1, updateApplicationWorkflowD1, updateCandidateDocumentStatusD1, updateJobD1, updateLeadStageD1 } from '../../domain/d1'
import { addCaseNote, addLeadNote, createCaseReminder, createJob, getApplicationById, getCandidateDocumentById, getJobById, getLeadById, getPrincipalForUser, listApplicationsByAgency, listCaseNotes, listCaseReminders, listConversations, listJobs, listLeadNotes, listLeads, updateApplicationWorkflow, updateCandidateDocumentStatus, updateJob, updateLeadStage } from '../../domain/store'
import { generateJobDraft } from '../../helpers/jobGenerator'
import { isDemoAuthAllowed } from '../../helpers/env'
import type { JobInput, Lead } from '../../domain/models'
import type { Bindings } from '../../types'

type ApiAgencyEnv = { Bindings: Bindings }

const app = new Hono<ApiAgencyEnv>()

const getActor = async (c: Context<ApiAgencyEnv>) => {
  const forcedUserId = isDemoAuthAllowed(c.env) ? (c.req.query('asUser') || 'user-admin-1') : ''
  if (!forcedUserId) return null
  return c.env.DB ? getPrincipalForUserD1(c.env.DB, forcedUserId) : getPrincipalForUser(forcedUserId)
}

const normalizeJobInput = (body: Record<string, unknown>): JobInput => ({
  title: String(body.title || '').trim(),
  category: String(body.category || '').trim(),
  destinationCountry: (String(body.destinationCountry || 'germany').trim() as JobInput['destinationCountry']) || 'germany',
  destinationCity: String(body.destinationCity || body.locationGermany || '').trim(),
  locationGermany: String(body.locationGermany || body.destinationCity || '').trim(),
  salaryRange: String(body.salaryRange || '').trim(),
  requirements: String(body.requirements || '').trim(),
  benefits: String(body.benefits || '').trim(),
  quantity: Number(body.quantity || 1),
  deadline: String(body.deadline || '').trim(),
  status: (String(body.status || 'draft').trim() as JobInput['status']) || 'draft'
})

const validateJobInput = (input: JobInput) => {
  const required: Array<keyof JobInput> = ['title', 'category', 'locationGermany', 'salaryRange', 'requirements', 'benefits', 'deadline']
  const missing = required.filter((field) => !String(input[field] || '').trim())
  if (missing.length) return `Missing required fields: ${missing.join(', ')}`
  if (!Number.isFinite(input.quantity) || input.quantity < 1) return 'Quantity must be a positive number'
  return null
}

app.get('/agency/jobs', async (c) => {
  const actor = await getActor(c)
  if (!actor?.activeAgencyId) return c.json({ success: false, error: 'No active agency session' }, 401)
  const items = c.env.DB ? await listJobsD1(c.env.DB, actor.activeAgencyId) : listJobs(actor.activeAgencyId)
  return c.json({ success: true, data: items })
})

app.get('/agency/jobs/:id', async (c) => {
  const actor = await getActor(c)
  if (!actor?.activeAgencyId) return c.json({ success: false, error: 'No active agency session' }, 401)
  const job = c.env.DB ? await getJobByIdD1(c.env.DB, c.req.param('id')) : getJobById(c.req.param('id'))
  if (!job || job.agencyId !== actor.activeAgencyId) return c.json({ success: false, error: 'Job not found' }, 404)
  return c.json({ success: true, data: job })
})

app.get('/agency/leads', async (c) => {
  const actor = await getActor(c)
  if (!actor?.activeAgencyId) return c.json({ success: false, error: 'No active agency session' }, 401)
  const items = c.env.DB ? await listLeadsD1(c.env.DB, actor.activeAgencyId) : listLeads(actor.activeAgencyId)
  return c.json({ success: true, data: items })
})

app.get('/agency/leads/:id', async (c) => {
  const actor = await getActor(c)
  if (!actor?.activeAgencyId) return c.json({ success: false, error: 'No active agency session' }, 401)
  const lead = c.env.DB ? await getLeadByIdD1(c.env.DB, c.req.param('id')) : getLeadById(c.req.param('id'))
  if (!lead || lead.agencyId !== actor.activeAgencyId) return c.json({ success: false, error: 'Lead not found' }, 404)
  const notes = c.env.DB ? await listLeadNotesD1(c.env.DB, lead.id) : listLeadNotes(lead.id)
  const conversations = c.env.DB ? await listConversationsD1(c.env.DB, { leadId: lead.id }) : listConversations({ leadId: lead.id })
  return c.json({ success: true, data: { lead, notes, conversations } })
})

app.patch('/agency/leads/:id', async (c) => {
  const actor = await getActor(c)
  if (!actor?.activeAgencyId) return c.json({ success: false, error: 'No active agency session' }, 401)
  const body = await c.req.json()
  const stage = String(body.stage || '') as Lead['stage']
  if (!['new', 'contacted', 'qualified', 'proposal', 'won', 'lost'].includes(stage)) {
    return c.json({ success: false, error: 'Invalid lead stage' }, 400)
  }
  const lead = c.env.DB ? await updateLeadStageD1(c.env.DB, c.req.param('id'), stage) : updateLeadStage(c.req.param('id'), stage)
  if (!lead || lead.agencyId !== actor.activeAgencyId) return c.json({ success: false, error: 'Lead not found' }, 404)
  if (body.note) {
    const noteBody = String(body.note).trim()
    if (noteBody) {
      if (c.env.DB) await addLeadNoteD1(c.env.DB, lead.id, actor.userId, noteBody)
      else addLeadNote(lead.id, actor.userId, noteBody)
    }
  }
  return c.json({ success: true, data: lead })
})

app.get('/agency/cases', async (c) => {
  const actor = await getActor(c)
  if (!actor?.activeAgencyId) return c.json({ success: false, error: 'No active agency session' }, 401)
  const items = c.env.DB ? await listApplicationsByAgencyD1(c.env.DB, actor.activeAgencyId) : listApplicationsByAgency(actor.activeAgencyId)
  return c.json({ success: true, data: items })
})

app.get('/agency/reminders', async (c) => {
  const actor = await getActor(c)
  if (!actor?.activeAgencyId) return c.json({ success: false, error: 'No active agency session' }, 401)
  const applicationId = c.req.query('applicationId') || undefined
  const reminders = c.env.DB ? await listCaseRemindersD1(c.env.DB, actor.activeAgencyId, applicationId) : listCaseReminders(actor.activeAgencyId, applicationId)
  return c.json({ success: true, data: reminders })
})

app.post('/agency/reminders', async (c) => {
  const actor = await getActor(c)
  if (!actor?.activeAgencyId) return c.json({ success: false, error: 'No active agency session' }, 401)
  const body = await c.req.json()
  const title = String(body.title || '').trim()
  const dueAt = String(body.dueAt || '').trim()
  const applicationId = String(body.applicationId || '').trim()
  if (!applicationId || !title || !dueAt) return c.json({ success: false, error: 'applicationId, title and dueAt are required' }, 400)
  const reminder = c.env.DB
    ? await createCaseReminderD1(c.env.DB, actor.activeAgencyId, actor.userId, { applicationId, title, dueAt, note: body.note ? String(body.note) : undefined, ownerUserId: body.ownerUserId ? String(body.ownerUserId) : undefined })
    : createCaseReminder(actor.activeAgencyId, actor.userId, { applicationId, title, dueAt, note: body.note ? String(body.note) : undefined, ownerUserId: body.ownerUserId ? String(body.ownerUserId) : undefined })
  if (!reminder) return c.json({ success: false, error: 'Case not found' }, 404)
  return c.json({ success: true, data: reminder }, 201)
})

app.patch('/agency/cases/:id', async (c) => {
  const actor = await getActor(c)
  if (!actor?.activeAgencyId) return c.json({ success: false, error: 'No active agency session' }, 401)
  const body = await c.req.json()
  const payload = {
    currentStage: body.currentStage ? String(body.currentStage) : undefined,
    ownerUserId: body.ownerUserId !== undefined ? String(body.ownerUserId || '') : undefined,
    note: body.note !== undefined ? String(body.note || '') : undefined
  }
  const application = c.env.DB
    ? await updateApplicationWorkflowD1(c.env.DB, c.req.param('id'), actor.userId, payload)
    : updateApplicationWorkflow(c.req.param('id'), actor.userId, payload)
  if (!application || application.agencyId !== actor.activeAgencyId) return c.json({ success: false, error: 'Case not found' }, 404)
  const notes = c.env.DB ? await listCaseNotesD1(c.env.DB, application.id) : listCaseNotes(application.id)
  return c.json({ success: true, data: { application, notes } })
})

app.post('/agency/cases/:id/notes', async (c) => {
  const actor = await getActor(c)
  if (!actor?.activeAgencyId) return c.json({ success: false, error: 'No active agency session' }, 401)
  const body = await c.req.json()
  const noteBody = String(body.body || '').trim()
  if (!noteBody) return c.json({ success: false, error: 'Note body is required' }, 400)
  const note = c.env.DB
    ? await addCaseNoteD1(c.env.DB, c.req.param('id'), actor.userId, 'follow_up', noteBody)
    : addCaseNote(c.req.param('id'), actor.userId, 'follow_up', noteBody)
  return c.json({ success: true, data: note }, 201)
})

app.patch('/agency/documents/:id', async (c) => {
  const actor = await getActor(c)
  if (!actor?.activeAgencyId) return c.json({ success: false, error: 'No active agency session' }, 401)
  const body = await c.req.json()
  const status = String(body.status || '') as any
  if (!['missing', 'submitted', 'needs_revision', 'approved'].includes(status)) {
    return c.json({ success: false, error: 'Invalid document status' }, 400)
  }
  const existingDocument = c.env.DB ? await getCandidateDocumentByIdD1(c.env.DB, c.req.param('id')) : getCandidateDocumentById(c.req.param('id'))
  if (!existingDocument) return c.json({ success: false, error: 'Document not found' }, 404)
  if (existingDocument.applicationId) {
    const application = c.env.DB ? await getApplicationByIdD1(c.env.DB, existingDocument.applicationId) : getApplicationById(existingDocument.applicationId)
    if (!application || application.agencyId !== actor.activeAgencyId) return c.json({ success: false, error: 'Document not found' }, 404)
  } else {
    return c.json({ success: false, error: 'Document is not attached to an agency case' }, 403)
  }
  const document = c.env.DB
    ? await updateCandidateDocumentStatusD1(c.env.DB, c.req.param('id'), actor.userId, status, body.note ? String(body.note) : undefined)
    : updateCandidateDocumentStatus(c.req.param('id'), actor.userId, status, body.note ? String(body.note) : undefined)
  if (!document) return c.json({ success: false, error: 'Document not found' }, 404)
  return c.json({ success: true, data: document })
})

app.post('/agency/jobs/generate', async (c) => {
  const actor = await getActor(c)
  if (!actor?.activeAgencyId) return c.json({ success: false, error: 'No active agency session' }, 401)
  const draft = await generateJobDraft(await c.req.json(), c.env)
  return c.json({ success: true, data: draft })
})

app.post('/agency/jobs', async (c) => {
  const actor = await getActor(c)
  if (!actor?.activeAgencyId) return c.json({ success: false, error: 'No active agency session' }, 401)
  const body = await c.req.json()
  const input = body.generateWithAI ? (await generateJobDraft(body, c.env)).draft : normalizeJobInput(body)
  const validationError = validateJobInput(input)
  if (validationError) return c.json({ success: false, error: validationError }, 400)
  const job = c.env.DB ? await createJobD1(c.env.DB, actor.activeAgencyId, actor.userId, input) : createJob(actor.activeAgencyId, actor.userId, input)
  return c.json({ success: true, data: job }, 201)
})

app.put('/agency/jobs/:id', async (c) => {
  const actor = await getActor(c)
  if (!actor?.activeAgencyId) return c.json({ success: false, error: 'No active agency session' }, 401)
  const existing = c.env.DB ? await getJobByIdD1(c.env.DB, c.req.param('id')) : getJobById(c.req.param('id'))
  if (!existing || existing.agencyId !== actor.activeAgencyId) return c.json({ success: false, error: 'Job not found' }, 404)
  const input = normalizeJobInput(await c.req.json())
  const validationError = validateJobInput(input)
  if (validationError) return c.json({ success: false, error: validationError }, 400)
  const job = c.env.DB ? await updateJobD1(c.env.DB, existing.id, input) : updateJob(existing.id, input)
  return c.json({ success: true, data: job })
})

export default app
