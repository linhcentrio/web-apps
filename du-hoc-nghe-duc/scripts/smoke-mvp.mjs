const base = process.env.SMOKE_BASE_URL || 'http://127.0.0.1:3000'

const request = async (path, options = {}) => {
  const response = await fetch(`${base}${path}`, {
    ...options,
    headers: { 'content-type': 'application/json', ...(options.headers || {}) }
  })
  const text = await response.text()
  let body
  try {
    body = JSON.parse(text)
  } catch {
    body = text.slice(0, 160)
  }
  if (!response.ok) {
    throw new Error(`${options.method || 'GET'} ${path} -> ${response.status}: ${JSON.stringify(body)}`)
  }
  return body
}

const main = async () => {
  const generated = await request('/api/agency/jobs/generate', {
    method: 'POST',
    body: JSON.stringify({ category: 'nursing', locationGermany: 'Berlin', quantity: 3, shortBrief: 'Điều dưỡng Ausbildung cho học viên Việt Nam' })
  })
  if (!generated.success || !generated.data?.draft?.title) throw new Error('job generator did not return a draft')

  const job = await request('/api/agency/jobs', {
    method: 'POST',
    body: JSON.stringify({ ...generated.data.draft, generateWithAI: false })
  })
  if (!job.success || !job.data?.id) throw new Error('job create failed')

  const lead = await request('/api/leads', {
    method: 'POST',
    body: JSON.stringify({ name: 'Smoke Candidate', phone: '0900000999', career: 'nursing', message: 'Muốn đi Đức trong năm nay', source: 'chatbot' })
  })
  if (!lead.success || !lead.data?.id) throw new Error('lead create failed')

  const leadUpdate = await request(`/api/agency/leads/${lead.data.id}`, {
    method: 'PATCH',
    body: JSON.stringify({ stage: 'qualified', note: 'Smoke follow-up note' })
  })
  if (!leadUpdate.success || leadUpdate.data.stage !== 'qualified') throw new Error('lead stage update failed')

  const leadDetail = await request(`/api/agency/leads/${lead.data.id}`)
  if (!leadDetail.success || !Array.isArray(leadDetail.data.notes) || leadDetail.data.notes.length < 1) {
    throw new Error('lead notes missing')
  }

  const agentChat = await request('/api/agent/chat', {
    method: 'POST',
    body: JSON.stringify({
      name: 'Smoke Agent Lead',
      email: 'smoke.agent@example.com',
      message: 'Toi quan tam dieu duong Duc, Zalo 0900000888, can goi tu van.'
    })
  })
  if (!agentChat.success || !agentChat.conversationId || !agentChat.lead?.id) throw new Error('agent chat did not persist lead/conversation')

  const agentLeadDetail = await request(`/api/agency/leads/${agentChat.lead.id}`)
  if (!agentLeadDetail.success || !Array.isArray(agentLeadDetail.data.conversations) || agentLeadDetail.data.conversations.length < 1) {
    throw new Error('agent conversation transcript missing from lead detail')
  }

  const application = await request('/api/candidate/applications', {
    method: 'POST',
    body: JSON.stringify({ jobId: job.data.id })
  })
  if (!application.success || application.data.jobId !== job.data.id) throw new Error('candidate application failed')

  const caseUpdate = await request(`/api/agency/cases/${application.data.id}`, {
    method: 'PATCH',
    body: JSON.stringify({ currentStage: 'contract_signed', ownerUserId: 'user-admin-1', note: 'Smoke case workflow note' })
  })
  if (!caseUpdate.success || caseUpdate.data.application.currentStage !== 'contract_signed') throw new Error('case workflow update failed')
  if (!Array.isArray(caseUpdate.data.notes) || caseUpdate.data.notes.length < 1) throw new Error('case notes missing')

  const reminder = await request('/api/agency/reminders', {
    method: 'POST',
    body: JSON.stringify({ applicationId: application.data.id, title: 'Smoke follow-up call', dueAt: '2026-07-15T09:00:00.000Z', note: 'Check reminder persistence' })
  })
  if (!reminder.success || reminder.data.applicationId !== application.data.id) throw new Error('case reminder create failed')

  const reminders = await request(`/api/agency/reminders?applicationId=${application.data.id}`)
  if (!reminders.success || !Array.isArray(reminders.data) || reminders.data.length < 1) throw new Error('case reminders missing')

  const uploadForm = new FormData()
  uploadForm.set('type', 'smoke_upload')
  uploadForm.set('title', 'Smoke upload document')
  uploadForm.set('note', 'Smoke upload coverage')
  uploadForm.set('file', new File(['smoke document'], 'smoke-document.pdf', { type: 'application/pdf' }))
  const uploadResponse = await fetch(`${base}/api/candidate/documents/upload`, { method: 'POST', body: uploadForm })
  const upload = await uploadResponse.json()
  if (!uploadResponse.ok || !upload.success || !upload.data?.fileUrl) throw new Error('candidate document upload failed')

  console.log(JSON.stringify({
    ok: true,
    generated: generated.data.aiPowered ? 'ai' : 'fallback',
    jobId: job.data.id,
    leadId: lead.data.id,
    leadNotes: leadDetail.data.notes.length,
    agentConversationId: agentChat.conversationId,
    agentLeadId: agentChat.lead.id,
    agentConversations: agentLeadDetail.data.conversations.length,
    applicationId: application.data.id,
    caseStage: caseUpdate.data.application.currentStage,
    reminderId: reminder.data.id,
    reminders: reminders.data.length,
    uploadStorage: upload.storage || 'unknown'
  }, null, 2))
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
