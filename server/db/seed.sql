-- Datos del portafolio profesional (equipo: Yeison Lara & Bayron Daniel Saldana).

truncate table
  public.projects,
  public.experiences,
  public.education,
  public.tech_stack,
  public.value_propositions
restart identity;

delete from public.profiles where id in (1, 2);

insert into public.profiles (
  id, full_name, headline, bio, location, email, phone, github_url, linkedin_url, cv_url, avatar_url
) values
(
  1,
  'Yeison Lara',
  'Técnico en Soporte TI | Mesa de Ayuda | Infraestructura Tecnológica',
  'Tecnólogo en Sistemas de Información (último semestre) con experiencia en soporte técnico presencial y remoto, resolución de incidentes L1/L2, gestión de usuarios en Active Directory y Microsoft 365, y atención estructurada por GLPI. También desarrollo aplicaciones web con React, Express y PostgreSQL.',
  'Cali, Colombia',
  'yeison.lara.ti@gmail.com',
  '+57 321 503 3494',
  'https://github.com/yeisonmoran',
  'https://www.linkedin.com/in/yemoran12/',
  null,
  'https://ncstjmowrpqloulwlsxv.supabase.co/storage/v1/object/public/avatars/WhatsApp%20Image%202026-11-23%20at%2014.28.14(1).jpeg'
),
(
  2,
  'Bayron Daniel Saldana',
  'Desarrollador Web | Estudiante de Tecnología en Sistemas',
  'Estudiante de 6.º semestre de Tecnología en Sistemas enfocado en desarrollo frontend y backend con React, Node.js, Express y bases de datos relacionales. Experiencia en servicio al cliente, mesa de ayuda, soporte técnico, resolución de incidentes L1 y certificado en configuración de Routers.',
  'Cali, Colombia',
  'baysaldaya@gmail.com',
  '+57 3152567072',
  'https://github.com/Bayron150',
  'https://www.linkedin.com/in/bayron-saldaña-499705406/',
  null,
  'https://ncstjmowrpqloulwlsxv.supabase.co/storage/v1/object/public/avatars/WhatsApp%20Image%202026-04-28%20at%2018.43.17.jpeg'
);

insert into public.projects (
  title, slug, summary, description, category, technologies, highlights,
  year, accent, demo_url, repo_url, featured, sort_order
) values
(
  'Gestor de tareas colaborativo',
  'gestor-tareas-colaborativo',
  'Proyecto de ejemplo: tableros y tareas para organizar trabajo en equipo.',
  'Aplicación full stack con tableros, tareas y estados de avance. Es un dato de muestra para la demostración.',
  'fullstack',
  array['React', 'Node.js', 'Express', 'PostgreSQL'],
  array['Creación de tableros y tareas', 'API REST con validaciones', 'Persistencia en PostgreSQL'],
  2026, '#7c3aed', null, null, true, 1
),
(
  'Catálogo de películas',
  'catalogo-peliculas',
  'Proyecto de ejemplo: catálogo con búsqueda, filtros y ficha de detalle.',
  'Interfaz para explorar películas por género y consultar su información. Es un dato de muestra.',
  'frontend',
  array['React', 'JavaScript', 'CSS'],
  array['Filtros por género', 'Ficha de detalle', 'Diseño responsive'],
  2025, '#0ea5e9', null, null, false, 2
),
(
  'Dashboard de finanzas personales',
  'dashboard-finanzas-personales',
  'Proyecto de ejemplo: panel de ingresos, gastos y resumen mensual.',
  'Dashboard para registrar movimientos y visualizar el balance. Es un dato de muestra.',
  'frontend',
  array['React', 'JavaScript', 'CSS'],
  array['Resumen mensual', 'Gráficos construidos con SVG', 'Formato de moneda'],
  2025, '#10b981', null, null, true, 3
),
(
  'API de reservas de salas',
  'api-reservas-salas',
  'Proyecto de ejemplo: API para consultar disponibilidad y reservar salas.',
  'Backend con endpoints para reservas, horarios y validación de disponibilidad. Es un dato de muestra.',
  'backend',
  array['Node.js', 'Express', 'PostgreSQL'],
  array['CRUD de reservas', 'Validación de horarios', 'Migraciones SQL'],
  2025, '#f59e0b', null, null, false, 4
),
(
  'Blog con editor Markdown',
  'blog-editor-markdown',
  'Proyecto de ejemplo: blog con editor, vista previa y rutas por slug.',
  'Aplicación para publicar artículos escritos en Markdown. Es un dato de muestra.',
  'fullstack',
  array['React', 'Node.js', 'Express', 'PostgreSQL'],
  array['Editor y vista previa', 'API de artículos', 'Rutas por slug'],
  2025, '#ec4899', null, null, false, 5
),
(
  'Tienda de productos artesanales',
  'tienda-productos-artesanales',
  'Proyecto de ejemplo: catálogo, carrito y checkout simulado.',
  'Tienda con productos, carrito y resumen de compra. Es un dato de muestra.',
  'fullstack',
  array['React', 'Express', 'PostgreSQL'],
  array['Carrito persistente', 'Checkout simulado', 'Panel de productos'],
  2025, '#8b5cf6', null, null, false, 6
),
(
  'Lista de reproducción',
  'lista-reproduccion',
  'Proyecto de ejemplo: reproductor y listas de canciones.',
  'Interfaz para organizar canciones y controlar la reproducción. Es un dato de muestra.',
  'frontend',
  array['JavaScript', 'HTML', 'CSS'],
  array['Controles de audio', 'Listas reordenables', 'Persistencia local'],
  2024, '#ef4444', null, null, false, 7
),
(
  'Sistema de inventario',
  'sistema-inventario',
  'Proyecto de ejemplo: inventario con entradas, salidas y alertas de stock.',
  'Aplicación para administrar productos y existencias. Es un dato de muestra.',
  'fullstack',
  array['React', 'Node.js', 'PostgreSQL'],
  array['Entradas y salidas', 'Alertas de stock', 'Reportes básicos'],
  2025, '#14b8a6', null, null, false, 8
),
(
  'Panel del clima',
  'panel-clima',
  'Proyecto de ejemplo: consulta del clima por ciudad con una API pública.',
  'Panel que consume una API meteorológica y muestra estados de carga y error. Es un dato de muestra.',
  'frontend',
  array['React', 'Fetch API', 'CSS'],
  array['Consumo de API pública', 'Estados de carga y error', 'Búsqueda por ciudad'],
  2025, '#3b82f6', null, null, false, 9
),
(
  'Gestor de contactos',
  'gestor-contactos',
  'Proyecto de ejemplo: agenda con búsqueda y persistencia local.',
  'Aplicación para crear, editar y eliminar contactos. Es un dato de muestra.',
  'frontend',
  array['React', 'LocalStorage', 'CSS'],
  array['CRUD local', 'Búsqueda por nombre', 'Validación de formulario'],
  2024, '#a855f7', null, null, false, 10
),
(
  'API de tareas con autenticación',
  'api-tareas-autenticacion',
  'Proyecto de ejemplo: API de tareas con registro, login y rutas protegidas.',
  'Backend con autenticación mediante tokens y contraseñas cifradas. Es un dato de muestra.',
  'backend',
  array['Node.js', 'Express', 'PostgreSQL', 'JWT'],
  array['Registro e inicio de sesión', 'Rutas protegidas', 'Hash de contraseñas'],
  2025, '#f97316', null, null, false, 11
),
(
  'Portafolio fotográfico',
  'portafolio-fotografico',
  'Proyecto de ejemplo: galería responsive con lightbox accesible.',
  'Sitio para exponer fotografías con una galería visual. Es un dato de muestra.',
  'frontend',
  array['HTML', 'CSS', 'JavaScript'],
  array['Grid responsive', 'Lightbox accesible', 'Carga diferida'],
  2024, '#64748b', null, null, false, 12
),
(
  'Chat en tiempo real',
  'chat-tiempo-real',
  'Proyecto de ejemplo: chat con salas y mensajes en tiempo real.',
  'Aplicación de mensajería con salas y actualización instantánea. Es un dato de muestra.',
  'fullstack',
  array['React', 'Node.js', 'Socket.IO'],
  array['Mensajes en tiempo real', 'Salas independientes', 'Historial en memoria'],
  2025, '#06b6d4', null, null, false, 13
),
(
  'Recomendador de películas con IA',
  'recomendador-peliculas-ia',
  'Proyecto de ejemplo: recomendaciones a partir de preferencias del usuario.',
  'Aplicación que usa un modelo de IA para sugerir películas. Es un dato de muestra.',
  'fullstack',
  array['React', 'Node.js', 'Gemini API'],
  array['Prompt con preferencias', 'Respuesta estructurada', 'Manejo de errores'],
  2026, '#d946ef', null, null, true, 14
),
(
  'Sistema de turnos médicos',
  'sistema-turnos-medicos',
  'Proyecto de ejemplo: turnos, disponibilidad y estados de atención.',
  'Aplicación para reservar turnos y administrar disponibilidad. Es un dato de muestra.',
  'fullstack',
  array['React', 'Express', 'PostgreSQL'],
  array['Calendario de turnos', 'Estados de atención', 'Validación de solapamientos'],
  2025, '#22c55e', null, null, false, 15
),
(
  'Conversor de divisas',
  'conversor-divisas',
  'Proyecto de ejemplo: conversión de monedas con tasas actualizadas.',
  'Herramienta que consulta tasas de cambio y calcula equivalencias. Es un dato de muestra.',
  'frontend',
  array['React', 'Fetch API', 'CSS'],
  array['Selección de monedas', 'Tasas en vivo', 'Formato local'],
  2024, '#eab308', null, null, false, 16
),
(
  'Gestor de gastos compartidos',
  'gestor-gastos-compartidos',
  'Proyecto de ejemplo: grupos, gastos y cálculo de balances.',
  'Aplicación para dividir gastos entre participantes. Es un dato de muestra.',
  'fullstack',
  array['React', 'Node.js', 'PostgreSQL'],
  array['Grupos y participantes', 'Cálculo de balances', 'Historial de gastos'],
  2025, '#84cc16', null, null, false, 17
),
(
  'Buscador de recetas',
  'buscador-recetas',
  'Proyecto de ejemplo: recetas por ingredientes y favoritos locales.',
  'Buscador que consume una API de recetas y guarda favoritos. Es un dato de muestra.',
  'frontend',
  array['React', 'API REST', 'CSS'],
  array['Búsqueda por ingredientes', 'Detalle de receta', 'Favoritos locales'],
  2024, '#f43f5e', null, null, false, 18
),
(
  'Plataforma de cursos',
  'plataforma-cursos',
  'Proyecto de ejemplo: catálogo de cursos y progreso por lección.',
  'Aplicación para explorar cursos y registrar avance. Es un dato de muestra.',
  'fullstack',
  array['React', 'Express', 'PostgreSQL'],
  array['Catálogo de cursos', 'Progreso por lección', 'Panel de instructor'],
  2026, '#6366f1', null, null, false, 19
),
(
  'Asistente de estudio con IA',
  'asistente-estudio-ia',
  'Proyecto de ejemplo: asistente para resolver dudas y resumir temas.',
  'Aplicación de estudio que conversa con un modelo de IA. Es un dato de muestra.',
  'fullstack',
  array['React', 'Node.js', 'Gemini API'],
  array['Preguntas y respuestas', 'Resúmenes de temas', 'Historial de conversación'],
  2026, '#0f766e', null, null, false, 20
);

insert into public.experiences (
  profile_id, type, period, role, organization, description, achievements, sort_order
) values
(
  1,
  'work',
  '2023 / 2024',
  'Técnico de soporte TI',
  'Servicios freelance',
  'Soporte técnico presencial y remoto para pequeños negocios, con mantenimiento de equipos y configuración de redes locales.',
  array[
    'Diagnóstico y solución de incidencias de hardware y software.',
    'Configuración de redes locales, impresoras y puestos de trabajo.',
    'Atención remota y presencial a usuarios.'
  ],
  1
),
(
  1,
  'work',
  'Mayo 2024 – Mayo 2025',
  'Practicante de Sistemas',
  'Agrícola Himalaya S.A.',
  'Soporte técnico presencial y remoto para usuarios internos, con gestión de incidentes Nivel 1 y 2, administración de identidades y mantenimiento de infraestructura.',
  array[
    'Atención y cierre de +50 tickets mensuales en GLPI, cumpliendo los tiempos de respuesta L1/L2.',
    'Gestión de altas, bajas y permisos de usuarios en Active Directory y Microsoft 365 (Outlook, Teams).',
    'Soporte presencial y remoto a más de 30 usuarios internos, equipos, periféricos y software operativo.',
    'Resolución de incidencias de red local, direcciones IP, DNS y canalización de impresoras en red.',
    'Mantenimiento preventivo y correctivo de hardware/software e inventario de infraestructura.'
  ],
  2
),
(
  2,
  'personal',
  '2024 / 2025',
  'Desarrollador Backend',
  'Proyecto personal',
  'Desarrollo de una API con Node.js y MySQL para una cadena de pastelería.',
  array['API con Node.js', 'Uso de IA como apoyo al desarrollo', 'Documentación'],
  4
),
(
  2,
  'work',
  'Marzo 2025 - Marzo 2026',
  'Practicante de Sistemas',
  'Suprapack S.A.S',
  'Soporte técnico presencial y remoto para usuarios internos y externos, con gestión de incidentes Nivel 1 y 2, administración de identidades, creación de usuarios y registros, mantenimiento de equipos y herramientas de oficina.',
  array[
    'Atención y cierre de +50 tickets mensuales en GLPI, cumpliendo los tiempos de respuesta L1/L2.',
    'Gestión de altas, bajas y permisos de usuarios en Active Directory y Microsoft 365 (Outlook, Teams).',
    'Soporte presencial y remoto a más de 50 usuarios externos e internos, equipos, periféricos y software operativo.',
    'Resolución de incidencias de red local, direcciones IP, DNS y canalización de impresoras en red.',
    'Mantenimiento preventivo y correctivo de hardware/software e inventario de infraestructura.'
  ],
  3
),
(
  1,
  'personal',
  '2025 / 2026',
  'Desarrollador Junior',
  'By Marnin Mokeup',
  'Diseño e implementación de una aplicación web para la gestión de ventas de la tienda de cosméticos By Marnin.',
  array['Componentes reutilizables con React', 'API REST con Express', 'Base de datos con MySQL', 'Documentación del proceso'],
  5
);

insert into public.education (
  profile_id, institution, degree, period, status, description, sort_order
) values
(
  1,
  'IE Normal Superior la Inmaculada',
  'Bachiller Académico',
  '2020',
  'completed',
  'Barbacoas, Nariño, Colombia.',
  1
),
(
  2,
  'Instituto Ser Internacional Diamante',
  'Bachillerato Académico',
  '2022',
  'completed',
  'Santiago de Cali, Valle del Cauca, Colombia.',
  2
),
(
  1,
  'Universidad Antonio José Camacho (UNIAJC)',
  'Tecnólogo en Sistemas de Información',
  'Actualidad',
  'in_progress',
  'Último semestre (7°). Cali, Colombia.',
  3
),
(
  2,
  'Universidad Antonio José Camacho (UNIAJC)',
  'Tecnólogo en Sistemas de la Información',
  'Actualidad',
  'in_progress',
  'Semestre (6.°). Cali, Colombia.',
  4
);

insert into public.tech_stack (name, category, description, icon, sort_order) values
('HTML', 'frontend', 'Estructura y semántica de las interfaces.', '/tech/html.svg', 1),
('CSS', 'frontend', 'Diseño responsive y estilos tradicionales.', '/tech/css.svg', 2),
('JavaScript', 'frontend', 'Lógica del cliente y manipulación del DOM.', '/tech/javascript.svg', 3),
('React', 'frontend', 'Componentes, props, estado y contexto.', '/tech/react.svg', 4),
('Node.js', 'backend', 'Entorno de ejecución del backend.', '/tech/node.svg', 5),
('Express', 'backend', 'Rutas, middlewares y API REST.', '/tech/express.svg', 6),
('PostgreSQL', 'backend', 'Modelado relacional y consultas SQL.', '/tech/postgresql.svg', 7),
('Supabase', 'backend', 'Base de datos gratuita y panel de administración.', '/tech/supabase.svg', 8),
('MySQL', 'backend', 'Consultas SQL y modelado de datos relacionales.', '/tech/mysql.svg', 9),
('Windows', 'tools', 'Soporte y administración de entornos Windows.', '/tech/windows.svg', 10),
('Active Directory', 'tools', 'Gestión de usuarios, permisos y accesos.', '/tech/active-directory.svg', 11),
('Microsoft 365', 'tools', 'Outlook, Teams y herramientas de oficina.', '/tech/microsoft-365.svg', 12),
('GLPI', 'tools', 'Mesa de ayuda y gestión de incidentes.', '/tech/glpi.svg', 13),
('Redes TCP/IP', 'tools', 'Diagnóstico de conectividad, IP y DNS.', '/tech/network.svg', 14),
('Git', 'tools', 'Control de versiones del proyecto.', '/tech/git.svg', 15),
('GitHub', 'tools', 'Repositorios y colaboración.', '/tech/github.svg', 16),
('Vite', 'tools', 'Servidor de desarrollo y build del frontend.', '/tech/vite.svg', 17),
('Oxlint', 'tools', 'Análisis estático del código JavaScript.', '/tech/oxlint.svg', 18),
('ChatGPT', 'ai', 'Apoyo en análisis, documentación y resolución de dudas técnicas.', '/tech/chatgpt.svg', 19),
('Gemini API', 'ai', 'Modelo de lenguaje para el asistente del portafolio.', '/tech/gemini.svg', 20),
('OpenCode', 'ai', 'Agente de IA para explorar, editar y revisar el código del proyecto.', '/tech/opencode.svg', 21);

insert into public.value_propositions (category, title, description, icon, sort_order) values
(
  'service',
  'Soporte técnico y mesa de ayuda',
  'Atiendo incidentes L1/L2, gestiono usuarios en Active Directory y Microsoft 365, y doy soporte presencial o remoto para mantener la operación.',
  'support',
  1
),
(
  'service',
  'Aplicaciones web a medida',
  'Construyo interfaces con React y APIs con Express para convertir una necesidad concreta en una aplicación usable.',
  'browser',
  2
),
(
  'service',
  'APIs y gestión de datos',
  'Diseño endpoints, validaciones y modelos relacionales en PostgreSQL o Supabase para mantener la información consistente.',
  'server',
  3
),
(
  'service',
  'Asistentes con IA integrada',
  'Integro Gemini desde el backend, con contexto del proyecto, historial y manejo de errores.',
  'sparkles',
  4
),
(
  'problem',
  'Procesos manuales y dispersos',
  'Centralizo tareas repetitivas en una sola aplicación con estados y flujos claros.',
  'workflow',
  5
),
(
  'problem',
  'Interfaces que no se entienden',
  'Simplifico la navegación, jerarquizo la información y cuido la experiencia en móvil y escritorio.',
  'layout',
  6
),
(
  'problem',
  'Datos sin estructura ni control',
  'Modelo la información, agrego validaciones y separo el acceso a datos del cliente.',
  'database',
  7
),
(
  'benefit',
  'Menos tiempo en tareas repetitivas',
  'Automatizar lo operativo deja más espacio para decidir y atender lo importante.',
  'clock',
  8
),
(
  'benefit',
  'Una experiencia clara para tus usuarios',
  'Navegación predecible, mensajes útiles y diseño responsive desde el inicio.',
  'users',
  9
),
(
  'benefit',
  'Una base preparada para crecer',
  'Componentes reutilizables, responsabilidades separadas y datos centralizados.',
  'growth',
  10
),
(
  'principle',
  'Interfaces claras y accesibles',
  'Diseño pensado para que cualquier persona pueda entender y usar la aplicación.',
  'layout',
  11
),
(
  'principle',
  'Código mantenible',
  'Componentes pequeños, datos centralizados y responsabilidades separadas.',
  'code',
  12
),
(
  'principle',
  'Inteligencia artificial con propósito',
  'La IA resuelve una necesidad concreta, con contexto, validación y manejo de errores.',
  'sparkles',
  13
);
