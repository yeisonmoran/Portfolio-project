export const ROUTES = {
  home: '/',
  projects: '/proyectos',
  stack: '/stack',
  chat: '/chat',
  value: '/propuesta-de-valor',
}

export function toRouteSegment(path) {
  return path.replace(/^\//, '')
}

export const NAV_ITEMS = [
  { label: 'Inicio', to: ROUTES.home },
  { label: 'Proyectos', to: ROUTES.projects },
  { label: 'Stack tecnológico', to: ROUTES.stack },
  { label: 'Chat IA', to: ROUTES.chat },
  { label: 'Propuesta de valor', to: ROUTES.value },
]
