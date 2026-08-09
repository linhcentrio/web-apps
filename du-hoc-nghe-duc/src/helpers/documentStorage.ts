import type { Bindings } from '../types'
import { isDemoAuthAllowed } from './env'

const maxUploadBytes = 2 * 1024 * 1024
const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp']

const safeName = (value: string) => value.toLowerCase().replace(/[^a-z0-9._-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'document'

export const storeCandidateDocumentFile = async (env: Bindings, candidateId: string, file: File) => {
  if (!file || file.size === 0) return null
  if (file.size > maxUploadBytes) throw new Error('File vượt quá 2MB')
  if (file.type && allowedTypes.indexOf(file.type) === -1) throw new Error('Chỉ hỗ trợ PDF/JPG/PNG/WebP')

  const bytes = new Uint8Array(await file.arrayBuffer())
  const key = `candidate-documents/${safeName(candidateId)}/${Date.now()}-${safeName(file.name)}`

  if (env.DOCUMENTS_BUCKET) {
    await env.DOCUMENTS_BUCKET.put(key, bytes, {
      httpMetadata: { contentType: file.type || 'application/octet-stream' }
    })
    return `/api/candidate/document-files/${encodeURIComponent(key)}`
  }

  if (!isDemoAuthAllowed(env)) throw new Error('Document storage is not configured')

  // Fallback keeps local/demo usable before R2 binding is provisioned.
  let binary = ''
  for (let index = 0; index < bytes.length; index += 1) binary += String.fromCharCode(bytes[index])
  return `data:${file.type || 'application/octet-stream'};base64,${btoa(binary)}`
}

export const readCandidateDocumentFile = async (env: Bindings, key: string) => {
  if (!env.DOCUMENTS_BUCKET) return null
  const object = await env.DOCUMENTS_BUCKET.get(key)
  if (!object) return null
  return new Response(object.body, {
    headers: {
      'content-type': object.httpMetadata?.contentType || 'application/octet-stream',
      'cache-control': 'private, max-age=300'
    }
  })
}
