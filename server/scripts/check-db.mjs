// Script de verificación manual: comprueba que Supabase tenga las nueve
// tablas, las columnas agregadas por migraciones y al menos un proyecto.
// Se ejecuta con: npm --prefix server run db:check
import { env } from '../src/config/env.js'
import { supabase } from '../src/db/supabase.js'

const TABLES = [
  'profiles',
  'projects',
  'experiences',
  'education',
  'tech_stack',
  'value_propositions',
  'contact_messages',
  'chat_sessions',
  'chat_messages',
]

// Columnas que se agregaron después de la primera versión del esquema.
// Si falta una, el proyecto fue creado con un schema.sql viejo.
const REQUIRED_COLUMNS = [
  ['profiles', 'phone'],
  ['profiles', 'avatar_url'],
  ['experiences', 'type'],
  ['experiences', 'profile_id'],
  ['education', 'profile_id'],
  ['tech_stack', 'icon'],
  ['value_propositions', 'category'],
  ['contact_messages', 'last_name'],
  ['contact_messages', 'phone'],
]

function fail(message) {
  console.error(`\n✗ ${message}\n`)
  process.exitCode = 1
}

function printSetupHelp() {
  console.error('Revisa server/.env y ejecuta el SQL en Supabase:')
  console.error('  1. server/db/schema.sql')
  console.error(
    '  2. server/db/seed.sql solo en una base nueva: borra y reemplaza los datos existentes.',
  )
}

if (!env.hasSupabase || !supabase) {
  fail(
    'Faltan SUPABASE_URL y SUPABASE_SECRET_KEY (o SUPABASE_SERVICE_ROLE_KEY) en server/.env. Copia server/.env.example y completa las credenciales.',
  )
  printSetupHelp()
  process.exit(1)
}

console.log(`Supabase: ${env.supabaseUrl}`)

const counts = new Map()
const missingColumns = new Set()
let hasErrors = false

// Recorre las tablas y pide el conteo exacto. limit(1) evita descargar
// todas las filas cuando solo se necesita saber cuántas hay.
for (const table of TABLES) {
  const { count, error } = await supabase
    .from(table)
    .select('*', { count: 'exact' })
    .limit(1)

  if (error) {
    hasErrors = true
    console.error(`✗ ${table}: ${error.message}`)
    continue
  }

  counts.set(table, count ?? 0)
  console.log(`✓ ${table}: ${count ?? 0} filas`)
}

// Si la tabla no existe, ya se reportó arriba: se omite la columna.
for (const [table, column] of REQUIRED_COLUMNS) {
  if (!counts.has(table)) continue

  const { error } = await supabase.from(table).select(column).limit(1)

  if (error) {
    hasErrors = true
    missingColumns.add(`${table}.${column}`)
    console.error(`✗ ${table}.${column}: ${error.message}`)
    continue
  }

  console.log(`✓ ${table}.${column}`)
}

// La atribución por integrante debe estar completa. Una fila sin profile_id
// indica una migración a medias o un contenido insertado sin dueño.
for (const table of ['experiences', 'education']) {
  if (!counts.has(table) || missingColumns.has(`${table}.profile_id`)) continue

  const { count, error } = await supabase
    .from(table)
    .select('*', { count: 'exact', head: true })
    .is('profile_id', null)

  if (error) {
    hasErrors = true
    console.error(`✗ ${table}.profile_id: ${error.message}`)
    continue
  }

  if ((count ?? 0) > 0) {
    hasErrors = true
    console.error(`✗ ${table}: ${count} filas sin profile_id`)
    continue
  }

  console.log(`✓ ${table}.profile_id asignado en todas las filas`)
}

if (hasErrors) {
  fail(
    'La base de datos no tiene el esquema esperado. Ejecuta server/db/schema.sql en el SQL Editor de Supabase.',
  )
  printSetupHelp()
  process.exit(1)
}

if (counts.get('projects') === 0) {
  fail(
    'Las tablas existen, pero no hay proyectos. Ejecuta server/db/seed.sql o carga el contenido real.',
  )
  process.exit(1)
}

console.log('\n✓ Base de datos lista para el portafolio.')
