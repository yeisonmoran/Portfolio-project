import { createClient } from '@supabase/supabase-js'
import { env } from '../config/env.js'

export const supabase = env.hasSupabase
  ? createClient(env.supabaseUrl, env.supabaseServiceRoleKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    })
  : null

export function requireSupabase() {
  if (!supabase) {
    const error = new Error(
      'La base de datos no está configurada. Copia server/.env.example a server/.env y completa SUPABASE_URL y SUPABASE_SECRET_KEY (o SUPABASE_SERVICE_ROLE_KEY).',
    )
    error.status = 503
    error.code = 'DATABASE_NOT_CONFIGURED'
    error.expose = true
    throw error
  }

  return supabase
}
