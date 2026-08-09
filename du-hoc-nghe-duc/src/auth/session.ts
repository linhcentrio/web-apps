import type { Context, MiddlewareHandler } from 'hono'
import { getPrincipalForUserD1 } from '../domain/d1'
import { getPrincipalForUser } from '../domain/store'
import { isDemoAuthAllowed } from '../helpers/env'
import type { AppRole, SessionPrincipal } from '../domain/models'
import type { Bindings } from '../types'

export type SessionVariables = {
  principal: SessionPrincipal | null
}

const parseCookie = (raw: string | undefined, key: string) => {
  if (!raw) return null
  const entries = raw.split(';').map((part) => part.trim())
  const hit = entries.find((part) => part.startsWith(`${key}=`))
  return hit ? decodeURIComponent(hit.slice(key.length + 1)) : null
}

export const sessionMiddleware: MiddlewareHandler<{ Bindings: Bindings; Variables: SessionVariables }> = async (c, next) => {
  const demoUserId = isDemoAuthAllowed(c.env) ? c.req.query('asUser') : null
  const forcedUserId = demoUserId || parseCookie(c.req.header('cookie'), 'ngheduc_session_user')
  const principal = c.env.DB ? await getPrincipalForUserD1(c.env.DB, forcedUserId) : getPrincipalForUser(forcedUserId)
  c.set('principal', principal)
  await next()
}

export const getPrincipal = <Env extends { Variables: SessionVariables }>(c: Context<Env>) => c.get('principal')

type RequireRoleOptions = {
  loginPath?: string
  homePath?: string
}

export const requireRole = (roles: AppRole[], options: RequireRoleOptions = {}): MiddlewareHandler<{ Variables: SessionVariables }> => async (c, next) => {
  const principal = getPrincipal(c)
  const loginPath = options.loginPath || '/agency/auth/login'
  const homePath = options.homePath || '/agency/dashboard'

  if (!principal) {
    return c.redirect(loginPath)
  }
  if (!roles.includes(principal.role)) {
    return c.html(
      `<div style="font-family:sans-serif;padding:40px"><h1>403</h1><p>Bạn không có quyền truy cập khu vực này.</p><p><a href="${homePath}">Về trang chính</a></p></div>`,
      403
    )
  }
  await next()
}

export const buildSessionCookie = (userId: string) =>
  `ngheduc_session_user=${encodeURIComponent(userId)}; Path=/; HttpOnly; SameSite=Lax; Secure; Max-Age=604800`

export const clearSessionCookie = () => 'ngheduc_session_user=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0'
