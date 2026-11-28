import { requireSupabase } from '../db/supabase.js'

// Supabase devuelve { data, error }. Esta función convierte un error de
// consulta en un error HTTP 502 para que el controlador lo responda.
function unwrap(result, resource) {
  if (result.error) {
    const error = new Error(`No se pudo cargar ${resource} desde Supabase.`)
    error.status = 502
    error.code = 'DATABASE_QUERY_FAILED'
    error.cause = result.error
    throw error
  }

  return result.data
}

// Las columnas de PostgreSQL usan snake_case (full_name) y el frontend
// usa camelCase (fullName). Estas funciones hacen la traducción.
function mapProfile(row) {
  if (!row) return null

  return {
    id: row.id,
    fullName: row.full_name,
    headline: row.headline,
    bio: row.bio,
    location: row.location,
    email: row.email,
    phone: row.phone,
    githubUrl: row.github_url,
    linkedinUrl: row.linkedin_url,
    cvUrl: row.cv_url,
    avatarUrl: row.avatar_url,
  }
}

function mapProject(row) {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    summary: row.summary,
    description: row.description,
    category: row.category,
    technologies: row.technologies ?? [],
    highlights: row.highlights ?? [],
    year: row.year,
    accent: row.accent,
    demoUrl: row.demo_url,
    repoUrl: row.repo_url,
    featured: row.featured,
  }
}

function mapExperience(row) {
  return {
    id: row.id,
    // profileId es null en bases creadas antes de la atribución; la interfaz
    // simplemente omite el badge en ese caso.
    profileId: row.profile_id ?? null,
    type: row.type,
    period: row.period,
    role: row.role,
    organization: row.organization,
    description: row.description,
    achievements: row.achievements ?? [],
  }
}

function mapEducation(row) {
  return {
    id: row.id,
    profileId: row.profile_id ?? null,
    institution: row.institution,
    degree: row.degree,
    period: row.period,
    status: row.status,
    description: row.description,
  }
}

function mapTechnology(row) {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    description: row.description,
    icon: row.icon,
  }
}

function mapValueProposition(row) {
  return {
    id: row.id,
    category: row.category,
    title: row.title,
    description: row.description,
    icon: row.icon,
  }
}

// Carga todo el contenido del portafolio en paralelo y lo devuelve con
// nombres en camelCase listos para el frontend.
export async function getPortfolio() {
  const client = requireSupabase()

  // Promise.all lanza las seis consultas al mismo tiempo. Es más rápido
  // que esperar una por una.
  const [
    profilesResult,
    projectsResult,
    experiencesResult,
    educationResult,
    techStackResult,
    valuePropositionsResult,
  ] = await Promise.all([
    client.from('profiles').select('*').order('id', { ascending: true }),
    client
      .from('projects')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('id', { ascending: true }),
    client
      .from('experiences')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('id', { ascending: true }),
    client
      .from('education')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('id', { ascending: true }),
    client
      .from('tech_stack')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('id', { ascending: true }),
    client
      .from('value_propositions')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('id', { ascending: true }),
  ])

  const profiles = (unwrap(profilesResult, 'los perfiles') ?? []).map(mapProfile)

  return {
    // "profile" se conserva para no romper código antiguo que esperaba un
    // solo perfil; "profiles" es el arreglo con todos los integrantes.
    profile: profiles[0] ?? null,
    profiles,
    projects: (unwrap(projectsResult, 'los proyectos') ?? []).map(mapProject),
    experiences: (unwrap(experiencesResult, 'las experiencias') ?? []).map(
      mapExperience,
    ),
    education: (unwrap(educationResult, 'los estudios') ?? []).map(mapEducation),
    techStack: (unwrap(techStackResult, 'el stack tecnológico') ?? []).map(
      mapTechnology,
    ),
    valuePropositions: (
      unwrap(valuePropositionsResult, 'la propuesta de valor') ?? []
    ).map(mapValueProposition),
  }
}
