# Documentación del proyecto

Esta carpeta registra el proceso de desarrollo y las decisiones técnicas del portafolio.

| Documento | Contenido |
|---|---|
| `01-bitacora.md` | Fases, cambios, problemas y verificaciones. |
| `02-arquitectura.md` | Estructura, flujos y decisiones de diseño. |
| `03-base-de-datos.md` | Supabase, ERD, tablas, RLS y datos de muestra. |
| `04-api.md` | Endpoints implementados y previstos. |
| `05-ia.md` | Diseño del asistente y seguridad de la API. |
| `06-pruebas.md` | Comandos y matriz de pruebas manuales. |
| `07-guion-sustentacion.md` | Recorrido de demo y relación con los requisitos. |

## Estado

- Fase 0: arquitectura aprobada.
- Fase 1: estructura, documentación, esquema SQL, backend mínimo y frontend base.
- Fase 2: layout visual compartido con Header, Navbar, Footer y MainLayout responsive.
- Fase 3: vista de stack, estudios y timeline de tres tipos de experiencia.
- Fase 4: chat con IA, historial en Supabase y errores controlados; falta verificar con credenciales reales.
- Fase 5: formulario de contacto validado en React y Express, `POST /api/contact` y columnas `last_name` y `phone`; falta probar la inserción real y la revisión visual.
- Fase 6: vista de propuesta de valor con servicios, problemas, tecnologías, beneficios, CTA y principios; usa `value_propositions.category` y componentes reutilizables.
- Fase 7: Inicio con hero y contenido del portafolio, explorador de proyectos con dos filtros, paginación y panel lateral; además, `db:check` para verificar Supabase.
- Próxima fase: configurar credenciales reales, ejecutar el esquema/seed y verificar contacto, chat y datos definitivos.
