import type { Context, Next } from 'hono'

export const ADMIN_COOKIE_NAME = 'vf_admin_token'

function readCookie(c: Context, name: string) {
  return c.req.header('cookie')
    ?.split(';')
    .map((v) => v.trim())
    .find((v) => v.startsWith(`${name}=`))
    ?.slice(name.length + 1)
}

export function adminCookie(token: string, maxAge = 60 * 60 * 12) {
  return `${ADMIN_COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Secure; Max-Age=${maxAge}`
}

export function clearAdminCookie() {
  return `${ADMIN_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Secure; Max-Age=0`
}

export function isAdminAuthenticated(c: Context) {
  const accessEmail = c.req.header('cf-access-authenticated-user-email')
  const configuredToken = c.env.ADMIN_TOKEN as string | undefined
  const queryToken = c.req.query('admin_token')
  const authToken = c.req.header('authorization')?.replace(/^Bearer\s+/i, '')
  const cookieToken = readCookie(c, ADMIN_COOKIE_NAME)

  if (accessEmail) return true
  if (configuredToken && (queryToken === configuredToken || authToken === configuredToken || cookieToken === configuredToken)) {
    if (queryToken === configuredToken) c.header('set-cookie', adminCookie(configuredToken))
    return true
  }
  return !configuredToken && c.env.APP_ENV !== 'production'
}

export async function requireAdmin(c: Context, next: Next) {
  if (isAdminAuthenticated(c)) return next()
  if (c.req.path.startsWith('/api/')) return c.json({ error: 'admin_unauthorized' }, 401)
  return c.redirect('/admin/login', 302)
}
