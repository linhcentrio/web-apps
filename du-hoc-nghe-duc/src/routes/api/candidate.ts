import { Hono } from 'hono'
import type { Context } from 'hono'
import { createApplicationD1, getApplicationByIdD1, getCandidateByUserIdD1, getCandidateDocumentByFileUrlD1, getPrincipalForUserD1, listApplicationsD1, listCandidateDocumentsD1, upsertCandidateDocumentD1 } from '../../domain/d1'
import { createApplication, getApplicationById, getCandidateByUserId, getCandidateDocumentByFileUrl, getPrincipalForUser, listApplications, listCandidateDocuments, upsertCandidateDocument } from '../../domain/store'
import { readCandidateDocumentFile, storeCandidateDocumentFile } from '../../helpers/documentStorage'
import { isDemoAuthAllowed } from '../../helpers/env'
import type { Bindings } from '../../types'

type ApiCandidateEnv = { Bindings: Bindings }

const app = new Hono<ApiCandidateEnv>()

const getActor = async (c: Context<ApiCandidateEnv>) => {
  const forcedUserId = isDemoAuthAllowed(c.env) ? (c.req.query('asUser') || 'candidate-user-1') : ''
  if (!forcedUserId) return null
  return c.env.DB ? getPrincipalForUserD1(c.env.DB, forcedUserId) : getPrincipalForUser(forcedUserId)
}

app.get('/candidate/applications', async (c) => {
  const actor = await getActor(c)
  if (!actor) return c.json({ success: false, error: 'No candidate session' }, 401)
  const candidate = c.env.DB ? await getCandidateByUserIdD1(c.env.DB, actor.userId) : getCandidateByUserId(actor.userId)
  if (!candidate) return c.json({ success: false, error: 'Candidate profile not found' }, 404)
  const items = c.env.DB ? await listApplicationsD1(c.env.DB, candidate.id) : listApplications(candidate.id)
  return c.json({ success: true, data: items })
})

app.post('/candidate/applications', async (c) => {
  const actor = await getActor(c)
  if (!actor) return c.json({ success: false, error: 'No candidate session' }, 401)
  const candidate = c.env.DB ? await getCandidateByUserIdD1(c.env.DB, actor.userId) : getCandidateByUserId(actor.userId)
  if (!candidate) return c.json({ success: false, error: 'Candidate profile not found' }, 404)
  const body = await c.req.json()
  const jobId = String(body.jobId || '').trim()
  if (!jobId) return c.json({ success: false, error: 'jobId is required' }, 400)
  const application = c.env.DB ? await createApplicationD1(c.env.DB, candidate.id, jobId) : createApplication(candidate.id, jobId)
  if (!application) return c.json({ success: false, error: 'Job not found' }, 404)
  return c.json({ success: true, data: application }, 201)
})


app.get('/candidate/document-files/:key{.+}', async (c) => {
  const actor = await getActor(c)
  if (!actor) return c.json({ success: false, error: 'No candidate session' }, 401)
  const candidate = c.env.DB ? await getCandidateByUserIdD1(c.env.DB, actor.userId) : getCandidateByUserId(actor.userId)
  if (!candidate) return c.json({ success: false, error: 'Candidate profile not found' }, 404)
  const key = decodeURIComponent(c.req.param('key'))
  if (!key.startsWith('candidate-documents/')) return c.json({ success: false, error: 'Invalid file key' }, 400)
  const fileUrl = `/api/candidate/document-files/${encodeURIComponent(key)}`
  const document = c.env.DB ? await getCandidateDocumentByFileUrlD1(c.env.DB, fileUrl) : getCandidateDocumentByFileUrl(fileUrl)
  if (!document || document.candidateId !== candidate.id) return c.json({ success: false, error: 'File not found' }, 404)
  const response = await readCandidateDocumentFile(c.env, key)
  if (!response) return c.json({ success: false, error: 'File storage binding not available or file not found' }, 404)
  return response
})

app.post('/candidate/documents/upload', async (c) => {
  const actor = await getActor(c)
  if (!actor) return c.json({ success: false, error: 'No candidate session' }, 401)
  const candidate = c.env.DB ? await getCandidateByUserIdD1(c.env.DB, actor.userId) : getCandidateByUserId(actor.userId)
  if (!candidate) return c.json({ success: false, error: 'Candidate profile not found' }, 404)
  const body = await c.req.parseBody()
  const file = body.file instanceof File ? body.file : null
  if (!file) return c.json({ success: false, error: 'file is required' }, 400)
  let fileUrl: string | null
  try {
    fileUrl = await storeCandidateDocumentFile(c.env, candidate.id, file)
  } catch (error) {
    return c.json({ success: false, error: error instanceof Error ? error.message : 'Upload failed' }, 400)
  }
  if (!fileUrl) return c.json({ success: false, error: 'Upload failed' }, 400)
  const applicationId = body.applicationId ? String(body.applicationId) : undefined
  if (applicationId) {
    const application = c.env.DB ? await getApplicationByIdD1(c.env.DB, applicationId) : getApplicationById(applicationId)
    if (!application || application.candidateId !== candidate.id) return c.json({ success: false, error: 'Application not found' }, 404)
  }
  const input = {
    type: String(body.type || '').trim() || 'document',
    title: String(body.title || '').trim() || file.name,
    status: 'submitted' as const,
    fileUrl,
    note: body.note ? String(body.note) : undefined,
    dueDate: body.dueDate ? String(body.dueDate) : undefined
  }
  const document = c.env.DB
    ? await upsertCandidateDocumentD1(c.env.DB, candidate.id, applicationId, input)
    : upsertCandidateDocument(candidate.id, applicationId, input)
  return c.json({ success: true, data: document, storage: c.env.DOCUMENTS_BUCKET ? 'r2' : 'inline-fallback' }, 201)
})

app.get('/candidate/documents', async (c) => {
  const actor = await getActor(c)
  if (!actor) return c.json({ success: false, error: 'No candidate session' }, 401)
  const candidate = c.env.DB ? await getCandidateByUserIdD1(c.env.DB, actor.userId) : getCandidateByUserId(actor.userId)
  if (!candidate) return c.json({ success: false, error: 'Candidate profile not found' }, 404)
  const applicationId = c.req.query('applicationId') || undefined
  const items = c.env.DB ? await listCandidateDocumentsD1(c.env.DB, candidate.id, applicationId) : listCandidateDocuments(candidate.id, applicationId)
  return c.json({ success: true, data: items })
})

app.post('/candidate/documents', async (c) => {
  const actor = await getActor(c)
  if (!actor) return c.json({ success: false, error: 'No candidate session' }, 401)
  const candidate = c.env.DB ? await getCandidateByUserIdD1(c.env.DB, actor.userId) : getCandidateByUserId(actor.userId)
  if (!candidate) return c.json({ success: false, error: 'Candidate profile not found' }, 404)
  const body = await c.req.json()
  const applicationId = body.applicationId ? String(body.applicationId) : undefined
  if (applicationId) {
    const application = c.env.DB ? await getApplicationByIdD1(c.env.DB, applicationId) : getApplicationById(applicationId)
    if (!application || application.candidateId !== candidate.id) return c.json({ success: false, error: 'Application not found' }, 404)
  }
  const input = {
    type: String(body.type || '').trim(),
    title: String(body.title || '').trim(),
    status: 'submitted' as const,
    fileUrl: body.fileUrl ? String(body.fileUrl) : undefined,
    note: body.note ? String(body.note) : undefined,
    dueDate: body.dueDate ? String(body.dueDate) : undefined
  }
  if (!input.type || !input.title) return c.json({ success: false, error: 'type and title are required' }, 400)
  const document = c.env.DB
    ? await upsertCandidateDocumentD1(c.env.DB, candidate.id, applicationId, input)
    : upsertCandidateDocument(candidate.id, applicationId, input)
  return c.json({ success: true, data: document }, 201)
})

export default app
