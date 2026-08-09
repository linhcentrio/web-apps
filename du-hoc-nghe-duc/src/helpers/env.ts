import type { Bindings } from '../types'

export const isDemoAuthAllowed = (env: Bindings) => {
  if (env.ALLOW_DEMO_AUTH === 'true') return true
  if (env.ALLOW_DEMO_AUTH === 'false') return false
  return env.APP_ENV !== 'production'
}
