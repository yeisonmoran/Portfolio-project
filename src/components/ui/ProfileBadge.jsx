import { Badge } from './Badge.jsx'

// Muestra el integrante al que pertenece una etapa o un estudio.
// Si la base todavía no tiene profile_id, no renderiza nada: así la vista
// sigue funcionando antes de aplicar la migración.
export function ProfileBadge({ profiles = [], profileId }) {
  const profile = profiles.find((member) => member.id === profileId)

  if (!profile) return null

  return <Badge className="badge--profile">Perfil: {profile.fullName}</Badge>
}
