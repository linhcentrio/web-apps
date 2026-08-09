export type Bindings = {
  DB: D1Database
  APP_ENV?: string
  APP_NAME?: string
  AGENT_API_TOKEN?: string
  ADMIN_TOKEN?: string
}

export type AppContext = {
  Bindings: Bindings
}
