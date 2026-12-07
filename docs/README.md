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
| `08-guia-del-codigo.md` | Mapa de archivos, glosario, flujos y qué pasa si se borra una línea. |

## Estado

- Fase 0: arquitectura aprobada.
- Fase 1: estructura, documentación, esquema SQL, backend mínimo y frontend base.
- Fase 2: layout visual compartido con Header, Navbar, Footer y MainLayout responsive.
- Fase 3: vista de stack tecnológico con tres tarjetas destacadas, panel de herramientas de IA y timeline de experiencia laboral; los estudios se retiraron después.
- Fase 4: vista de chat de conversación, historial en Supabase y errores controlados; verificado con Gemini real.
- Fase 5: formulario de contacto validado en React y Express, `POST /api/contact` y columnas `last_name` y `phone`; inserción real verificada. El formulario se movió después a la vista de chat.
- Fase 6: vista de propuesta de valor con servicios, problemas, tecnologías, beneficios, CTA y principios; sin formulario de contacto.
- Fase 7: Inicio con hero y contenido del portafolio, explorador de proyectos con dos filtros, paginación y panel lateral; además, `db:check` para verificar Supabase.
- Fase 8: dos perfiles reales, avatares en Supabase Storage, 21 tecnologías en la base (3 destacadas y 3 de IA visibles en Stack), 3 experiencias laborales visibles y verificación de la interfaz completa (chat persistente, formulario en el chat y menú móvil).
- Fase 9 (guía): `08-guia-del-codigo.md` explica el código para la sustentación.
- Próximo paso: reemplazar los 20 proyectos de ejemplo, revisar el modo oscuro y configurar `CLIENT_ORIGIN` y `VITE_API_URL` para producción.
