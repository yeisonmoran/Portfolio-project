import 'dotenv/config'

const parsedPort = Number.parseInt(process.env.PORT ?? '3001', 10)

// Supabase renombró la service_role key a "secret key" (sb_secret_...).
// Se aceptan ambos nombres para no romper configuraciones anteriores.
const supabaseServiceRoleKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
  process.env.SUPABASE_SECRET_KEY?.trim() ||
  ''

const clientOrigins = (
  process.env.CLIENT_ORIGIN?.trim() ||
  'http://localhost:5173,http://127.0.0.1:5173'
)
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

export const env = {
  port: Number.isFinite(parsedPort) ? parsedPort : 3001,
  clientOrigins,
  clientOrigin: clientOrigins[0],
  supabaseUrl: process.env.SUPABASE_URL?.trim() || '',
  supabaseServiceRoleKey,
  geminiApiKey: process.env.GEMINI_API_KEY?.trim() || '',
  geminiModel: process.env.GEMINI_MODEL?.trim() || 'gemini-3.6-flash',
  hasSupabase: Boolean(
    process.env.SUPABASE_URL?.trim() && supabaseServiceRoleKey,
  ),
}
