const D = 'icons/'; // devicon v2.16.0, copiado en img/icons/
// Cada tecnología: nombre, ruta devicon (o null), invertir color en modo oscuro
const t = (name, d = null, invert = false) => ({ name, icon: d && `${D}${d}.svg`, invert });

// Clave pública de Web3Forms (web3forms.com: se pide con tu correo y llega a tu bandeja; no es secreta).
// Mientras esté vacía, el formulario de contacto no se muestra.
export const FORM_KEY = 'e9d9c2c0-b2cd-4538-9ed9-db9093ac269f';

export const CV = 'https://cv.pierooof.dev/?origen=portafolio';

// Los textos traducibles son { es, en }; los demás datos son comunes a los dos idiomas.
export const links = [
  { id: 'sobre-mi', label: { es: 'Sobre mí', en: 'About' } },
  { id: 'experiencia', label: { es: 'Trayectoria', en: 'Journey' } },
  { id: 'proyectos', label: { es: 'Proyectos', en: 'Projects' } },
  { id: 'habilidades', label: { es: 'Stack', en: 'Stack' } },
  { id: 'contacto', label: { es: 'Contacto', en: 'Contact' } },
];

export const socials = [
  { key: 'github', label: 'GitHub', href: 'https://github.com/pierooof' },
  { key: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/piero-funes-larios-44360a166' },
  { key: 'email', label: 'Email', href: 'mailto:pierofl2005@gmail.com' },
];

export const stack = [
  { group: { es: 'Frontend', en: 'Frontend' }, items: [t('HTML5', 'html5/html5-original'), t('CSS3', 'css3/css3-original'), t('JavaScript', 'javascript/javascript-original'), t('TypeScript', 'typescript/typescript-original'), t('React', 'react/react-original'), t('Tailwind CSS', 'tailwindcss/tailwindcss-original'), t('Bootstrap', 'bootstrap/bootstrap-original')] },
  { group: { es: 'Backend', en: 'Backend' }, items: [t('Python', 'python/python-original'), t('Flask', 'flask/flask-original', true), t('Node.js', 'nodejs/nodejs-original'), t('Express', 'express/express-original', true), t('PHP', 'php/php-original'), t('API REST')] },
  { group: { es: 'Bases de datos', en: 'Databases' }, items: [t('MySQL', 'mysql/mysql-original', true), t('PostgreSQL', 'postgresql/postgresql-original'), t('Prisma', 'prisma/prisma-original', true)] },
  { group: { es: 'Herramientas', en: 'Tools' }, items: [t('Git', 'git/git-original'), t('GitHub', 'github/github-original', true), t('Docker', 'docker/docker-original'), t('Vitest', 'vitest/vitest-original'), t('Playwright', 'playwright/playwright-original'), t('Railway'), t('Ubuntu', 'ubuntu/ubuntu-plain', true), t('VS Code', 'vscode/vscode-original')] },
];

// Dónde se aplicó cada tecnología (solo lo comprobado en el código o en la experiencia).
// La clave es el nombre en `stack`; lo que no está aquí se muestra sin enlace.
// Cada uso: [título de proyecto o clave de `places`, cómo (es), cómo (en)].
export const places = {
  corner: { name: 'Corner Estudios', href: '#experiencia', kind: { es: 'Prácticas', en: 'Internship' } },
  portfolio: { name: 'pierooof.dev', href: 'https://github.com/pierooof/Portafolio-Actual', kind: { es: 'Este portafolio', en: 'This portfolio' } },
};

const web = (resilio, respira, cafe, retro) => [['Resilio', ...resilio], ['Respira', ...respira], ['CaféPunto', ...cafe], ['RetroPlay', ...retro]];
const corner = ['corner', 'Interfaces y componentes interactivos.', 'Interfaces and interactive components.'];
const vcs = ['Control de versiones del proyecto.', 'Version control for the project.'];
const ci = ['Integración continua con GitHub Actions.', 'Continuous integration with GitHub Actions.'];

export const uses = {
  Python: [
    ['Resilio', 'Puntuación del test BAT-12 y consejos con Gemini.', 'BAT-12 scoring and advice with Gemini.'],
    ['Respira', 'Web y worker que guarda el histórico diario.', 'Web app and a worker that stores daily history.'],
  ],
  Flask: [
    ['Resilio', 'Rutas por blueprints: cuentas, test, paneles y administración.', 'Blueprint routes: accounts, test, dashboards and admin.'],
    ['Respira', 'Blueprints, sesiones de usuario y límite de peticiones.', 'Blueprints, user sessions and rate limiting.'],
  ],
  PostgreSQL: [
    ['Resilio', 'Base de datos, con migraciones Alembic.', 'Database, with Alembic migrations.'],
    ['Hum', 'Datos y cola de trabajos con pg-boss.', 'Data and job queue with pg-boss.'],
    ['Zenv', 'Secretos cifrados y auditoría, con un rol distinto por uso.', 'Encrypted secrets and audit log, with a separate role per use.'],
    ['Shellf', 'Recursos y búsqueda ordenada por relevancia.', 'Items and relevance-ranked search.'],
  ],
  MySQL: [
    ['Respira', 'Histórico diario y barrios favoritos.', 'Daily history and favourite neighbourhoods.'],
    ['CaféPunto', 'Usuarios, registro de sellos y sesiones.', 'Users, stamp log and sessions.'],
    ['RetroPlay', 'Usuarios, catálogo y reservas.', 'Users, catalogue and reservations.'],
  ],
  PHP: [
    ['CaféPunto', 'MVC propio en PHP 8.3, sin framework.', 'Custom MVC in PHP 8.3, no framework.'],
    ['RetroPlay', 'Cuentas, sesiones y reservas en el servidor.', 'Accounts, sessions and reservations on the server.'],
  ],
  HTML5: web(
    ['Plantillas Jinja para cada panel.', 'Jinja templates for each dashboard.'],
    ['Plantillas Jinja y mapa de distritos en SVG.', 'Jinja templates and an SVG district map.'],
    ['Vistas de cliente, barista y administrador.', 'Customer, barista and admin views.'],
    ['Páginas de catálogo, carrito y cuenta.', 'Catalogue, cart and account pages.'],
  ),
  CSS3: web(
    ['Estilos propios por página, con temas.', 'Own per-page styles, with themes.'],
    ['Hoja propia, adaptada a móvil.', 'Own stylesheet, adapted to mobile.'],
    ['Modo claro y oscuro.', 'Light and dark mode.'],
    ['Tema claro y oscuro y animaciones.', 'Light and dark theme and animations.'],
  ),
  JavaScript: [
    ...web(
      ['Interacción del test y cambio de tema.', 'Test interaction and theme switching.'],
      ['Gráficas del histórico con Chart.js.', 'History charts with Chart.js.'],
      ['Escáner de QR y búsqueda.', 'QR scanner and search.'],
      ['Carrito persistido, filtros y favoritos.', 'Persistent cart, filters and favourites.'],
    ),
  ],
  React: [
    ['Hum', 'Panel y páginas de estado, con TanStack Query.', 'Dashboard and status pages, with TanStack Query.'],
    ['Zenv', 'Interfaz completa, con TanStack Query.', 'Whole interface, with TanStack Query.'],
    ['Shellf', 'Interfaz completa, con editor CodeMirror.', 'Whole interface, with a CodeMirror editor.'],
    ['portfolio', 'Este sitio, con Vite.', 'This site, with Vite.'],
    corner,
  ],
  TypeScript: [
    ['Hum', 'Interfaz, API y worker, con tipos compartidos.', 'Interface, API and worker, with shared types.'],
    ['Zenv', 'Interfaz y API, con esquemas y permisos compartidos.', 'Interface and API, with shared schemas and permissions.'],
    ['Shellf', 'Cliente y servidor, con los mismos esquemas Zod.', 'Client and server, with the same Zod schemas.'],
    corner,
  ],
  'Tailwind CSS': [...['Hum', 'Zenv', 'Shellf'].map(p => [p, 'Estilos de la interfaz, en claro y oscuro.', 'Interface styles, in light and dark.']), corner],
  'Node.js': [
    ['Hum', 'API con Express y worker de comprobaciones.', 'Express API and a worker that runs the checks.'],
    ['Zenv', 'API con Express y cifrado con node:crypto.', 'Express API and encryption with node:crypto.'],
    ['Shellf', 'API con Express, por módulos.', 'Modular Express API.'],
    ['corner', 'Servicios backend integrados con el frontend.', 'Backend services integrated with the frontend.'],
  ],
  'API REST': [
    ['Hum', 'API de monitores, incidencias y páginas de estado.', 'API for monitors, incidents and status pages.'],
    ['Zenv', 'API de proyectos, entornos y variables, con permisos por rol.', 'API for projects, environments and variables, with role permissions.'],
    ['Shellf', 'API de recursos, categorías y colecciones.', 'API for items, categories and collections.'],
  ],
  Express: [
    ['Hum', 'API con validación Zod y límites por IP.', 'API with Zod validation and per-IP limits.'],
    ['Zenv', 'Un solo proceso sirve la API y la web.', 'A single process serves the API and the web app.'],
    ['Shellf', 'Rutas, controladores, servicios y repositorios.', 'Routes, controllers, services and repositories.'],
  ],
  Prisma: ['Hum', 'Zenv', 'Shellf'].map(p => [p, 'Modelo de datos y migraciones en PostgreSQL.', 'Data model and migrations on PostgreSQL.']),
  Vitest: ['Hum', 'Zenv', 'Shellf'].map(p => [p, 'Tests unitarios y de integración.', 'Unit and integration tests.']),
  Playwright: ['Hum', 'Zenv', 'Shellf'].map(p => [p, 'Tests de extremo a extremo en navegador.', 'End-to-end browser tests.']),
  Docker: [
    ['CaféPunto', 'Imagen de producción con Dockerfile.', 'Production image with a Dockerfile.'],
    ['Respira', 'MySQL 8 local con Docker Compose.', 'Local MySQL 8 with Docker Compose.'],
    ['Hum', 'Una imagen para los dos procesos.', 'One image for both processes.'],
    ['Zenv', 'Docker Compose con Caddy y PostgreSQL.', 'Docker Compose with Caddy and PostgreSQL.'],
    ['Shellf', 'Imagen con la API y el frontend.', 'Image with the API and the frontend.'],
  ],
  Railway: [
    ['Resilio', 'Despliegue de la app y su base de datos.', 'Deployment of the app and its database.'],
    ['Respira', 'Web y worker como servicios separados.', 'Web and worker as separate services.'],
    ['CaféPunto', 'Despliegue de la imagen Docker.', 'Deployment of the Docker image.'],
    ['Hum', 'Web y worker desplegados desde la misma imagen.', 'Web and worker deployed from the same image.'],
    ['Zenv', 'Despliegue de la demo pública.', 'Deployment of the public demo.'],
    ['Shellf', 'App detrás de un Worker de Cloudflare.', 'App behind a Cloudflare Worker.'],
  ],
  Git: [...web(vcs, vcs, vcs, vcs), ['Hum', ...vcs], ['Zenv', ...vcs], ['Shellf', ...vcs]],
  GitHub: [...web(ci, ci, ci, ['Trabajo en equipo en un repositorio compartido.', 'Teamwork on a shared repository.']), ['Hum', ...ci], ['Zenv', ...ci]],
};

export const experience = [
  {
    time: '03/2026 → 06/2026',
    title: { es: 'Desarrollador Web (prácticas)', en: 'Web Developer (internship)' },
    org: 'Corner Estudios',
    text: {
      es: 'Interfaces y componentes interactivos con React, TypeScript y Tailwind CSS, con vistas funcionales y diseño responsivo. Colaboración en servicios backend con Node.js integrados con el frontend.',
      en: 'Interfaces and interactive components with React, TypeScript and Tailwind CSS, with working views and responsive design. Contributed to Node.js backend services integrated with the frontend.',
    },
  },
  {
    time: '01/2023 → 04/2023',
    title: { es: 'Soporte técnico y atención al cliente', en: 'Technical support & customer service' },
    org: 'Servicios Industriales KIP E.I.R.L.',
    text: {
      es: 'Asesoría técnica, resolución de incidencias e implementación de hardware de realidad virtual (VR).',
      en: 'Technical advice, incident resolution and rollout of virtual reality (VR) hardware.',
    },
  },
];

export const education = [
  { time: { es: '09/2025 → 06/2027 (previsto)', en: '09/2025 → 06/2027 (expected)' }, title: { es: 'CFGS Desarrollo de Aplicaciones Web', en: 'Higher Vocational Degree in Web Application Development (DAW)' }, org: 'CEAC FP' },
  { time: '2023 → 2024', title: { es: 'Psicología', en: 'Psychology' }, org: 'Universidad de Lima' },
];

// Captura: archivo en img/projects/ (sin extensión) + texto alternativo bilingüe
const s = (f, es, en) => ({ src: `projects/${f}.webp`, alt: { es, en } });

export const projects = [
  {
    title: 'Hum', accent: '#e2674f',
    text: {
      es: 'Monitor de disponibilidad y tiempo de respuesta para webs y APIs, con historial de incidencias y páginas de estado públicas.',
      en: 'Uptime and response-time monitoring for websites and APIs, with incident history and public status pages.',
    },
    bullets: [
      { es: 'Dos procesos en Node.js, web y worker, que se comunican solo a través de PostgreSQL, que también hace de cola de trabajos.', en: 'Two Node.js processes, web and worker, that talk only through PostgreSQL, which also acts as the job queue.' },
      { es: 'Protección SSRF: cada dirección y cada redirección se validan antes de conectar.', en: 'SSRF protection: every address and every redirect is validated before connecting.' },
      { es: 'Tests con Vitest y Playwright en GitHub Actions.', en: 'Vitest and Playwright tests on GitHub Actions.' },
    ],
    tags: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Docker'],
    shots: [
      s('hum/monitores-oscuro', 'Panel de monitores en tema oscuro, con un sitio caído', 'Monitors dashboard in dark theme, with one site down'),
      s('hum/monitor', 'Detalle de un monitor: disponibilidad y respuesta media', 'Monitor details: uptime and average response'),
      s('hum/estado', 'Página de estado pública con 90 días de historial', 'Public status page with 90 days of history'),
      s('hum/incidencias', 'Historial de incidencias con causa y duración', 'Incident history with cause and duration'),
      s('hum/monitores-claro', 'Panel de monitores en tema claro', 'Monitors dashboard in light theme'),
    ],
    demo: 'https://hum.pierooof.dev/', code: 'https://github.com/pierooof/hum',
  },
  {
    title: 'Zenv', accent: '#e6c229',
    text: {
      es: 'Gestor de variables de entorno cifradas, por proyecto y entorno, para no pasar archivos .env por chat. Cada lectura de un secreto queda registrada.',
      en: 'Encrypted environment variable manager, by project and environment, so .env files are not shared over chat. Every secret read is logged.',
    },
    bullets: [
      { es: 'Cifrado AES-256-GCM con una clave por proyecto, protegida a su vez por una clave maestra, y rotación de ambas.', en: 'AES-256-GCM encryption with one key per project, itself protected by a master key, and rotation of both.' },
      { es: 'Cuatro roles, entornos protegidos, historial de versiones y comparador de entornos.', en: 'Four roles, protected environments, version history and environment comparison.' },
      { es: 'Tests con Vitest y Playwright en GitHub Actions.', en: 'Vitest and Playwright tests on GitHub Actions.' },
    ],
    tags: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Docker'],
    shots: [
      s('zenv/variables-claro', 'Variables de un entorno con un secreto revelado y sus versiones', 'Environment variables with one revealed secret and its versions'),
      s('zenv/comparar', 'Comparador de entornos: variables iguales, diferentes o ausentes', 'Environment comparison: equal, different or missing variables'),
      s('zenv/auditoria', 'Auditoría: quién leyó o cambió cada variable', 'Audit log: who read or changed each variable'),
      s('zenv/entrada', 'Inicio de sesión', 'Sign in'),
      s('zenv/variables-oscuro', 'Variables de un entorno en tema oscuro', 'Environment variables in dark theme'),
    ],
    demo: 'https://zenv.pierooof.dev/', code: 'https://github.com/pierooof/zenv',
  },
  {
    title: 'Shellf', accent: '#6f8cf5',
    hero: 'projects/shellf/movil.webp', // el tercer hueco del collage es vertical
    text: {
      es: 'Biblioteca personal de código, comandos, notas, configuraciones y enlaces: cada recurso es un libro en una balda y se encuentra en segundos.',
      en: 'Personal library of code, commands, notes, configs and links: each item is a book on a shelf, found in seconds.',
    },
    bullets: [
      { es: 'Búsqueda global con Ctrl+K en títulos, etiquetas y dentro del código, ordenada por relevancia en PostgreSQL.', en: 'Global Ctrl+K search across titles, tags and code, ranked by relevance in PostgreSQL.' },
      { es: 'Colecciones que se comparten con un enlace, sin cuenta para quien lo recibe.', en: 'Collections shared through a link, with no account needed to view them.' },
      { es: 'Tests con Vitest, Supertest y Playwright.', en: 'Tested with Vitest, Supertest and Playwright.' },
    ],
    tags: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Docker'],
    shots: [
      s('shellf/inicio-claro', 'Inicio: cada recurso es un libro de color en una balda', 'Home: each item is a coloured book on a shelf'),
      s('shellf/snippet', 'Página de un snippet con el código resaltado', 'Snippet page with highlighted code'),
      s('shellf/busqueda', 'Búsqueda con filtros', 'Search with filters'),
      s('shellf/coleccion', 'Colección compartida, sin iniciar sesión', 'Shared collection, without signing in'),
      s('shellf/inicio-oscuro', 'Inicio en tema oscuro', 'Home in dark theme'),
      s('shellf/movil', 'Inicio en móvil', 'Home on mobile'),
    ],
    demo: 'https://shellf.pierooof.dev/', code: 'https://github.com/pierooof/Shellf',
  },
  {
    title: 'Resilio', accent: '#3fb6a8',
    text: {
      es: 'Plataforma para detectar el síndrome de burnout digitalizando el test BAT-12, con métricas, gráficos de resultados y consejos generados con IA.',
      en: 'Platform that detects burnout by digitising the BAT-12 test, with metrics, result charts and AI-generated advice.',
    },
    bullets: [
      { es: 'Modelo multitenant con cuatro roles (administrador, RR. HH., empleado y personal), cada uno con su panel.', en: 'Multi-tenant model with four roles (admin, HR, employee and personal), each with its own dashboard.' },
      { es: 'Backend en Flask con rutas modulares y PostgreSQL.', en: 'Flask backend with modular routes and PostgreSQL.' },
    ],
    tags: ['Python', 'Flask', 'PostgreSQL', { es: 'IA', en: 'AI' }],
    shots: [
      s('resilio/dashboard', 'Panel personal con puntuación global, dimensiones y gráfico radar', 'Personal dashboard with overall score, dimensions and radar chart'),
      s('resilio/test', 'Test BAT-12', 'BAT-12 test'),
      s('resilio/historial', 'Historial de evaluaciones con consejos de IA', 'Assessment history with AI advice'),
      s('resilio/admin', 'Panel de administración: resumen del sistema, usuarios recientes y acciones rápidas', 'Admin dashboard: system overview, recent users and quick actions'),
      s('resilio/informe', 'Informe global con distribución de riesgo, media por dimensión y radar', 'Global report with risk distribution, average per dimension and radar'),
      s('resilio/login', 'Inicio de sesión', 'Sign in'),
      s('resilio/register', 'Registro', 'Sign up'),
      s('resilio/forgot', 'Recuperar contraseña', 'Password recovery'),
    ],
    demo: 'https://resilio.pierooof.dev/', code: 'https://github.com/pierooof/Resilio',
  },
  {
    title: 'Respira', accent: '#6fb7e6',
    text: {
      es: 'Calidad del aire y polen por barrio de Valencia: mapa de los 19 distritos coloreado por el índice europeo EAQI, ficha con previsión, histórico y avisos por Telegram.',
      en: 'Air quality and pollen by neighbourhood in Valencia: a map of the 19 districts coloured by the European EAQI index, with forecast, history and Telegram alerts.',
    },
    bullets: [
      { es: 'Worker en un proceso aparte (APScheduler) que guarda el histórico diario con datos de Open-Meteo respetando los límites de su API.', en: 'Separate worker process (APScheduler) that stores daily history from Open-Meteo while respecting its API limits.' },
      { es: 'Usuarios con barrios favoritos y avisos por Telegram; tests con pytest.', en: 'Users with favourite neighbourhoods and Telegram alerts; tested with pytest.' },
    ],
    tags: ['Python', 'Flask', 'MySQL', 'SVG', 'Telegram'],
    shots: [
      s('respira/mapa', 'Mapa de calidad del aire de Valencia', 'Valencia air quality map'),
      s('respira/ficha', 'Ficha de barrio: EAQI, contaminantes y polen', 'Neighbourhood card: EAQI, pollutants and pollen'),
      s('respira/prevision', 'Previsión de 5 días, polen por tipo e histórico', '5-day forecast, pollen by type and history'),
      s('respira/movil-mapa', 'Mapa en móvil', 'Map on mobile'),
      s('respira/movil-ficha', 'Ficha en móvil', 'Card on mobile'),
    ],
    demo: 'https://respira.pierooof.dev/', code: 'https://github.com/pierooof/Respira',
  },
  {
    title: 'CaféPunto', accent: '#d49a63',
    text: {
      es: 'Tarjeta de fidelización digital para cafeterías: el cliente enseña su QR, el barista suma sellos desde el móvil y al llegar a 10 la bebida es gratis.',
      en: 'Digital loyalty card for coffee shops: the customer shows a QR, the barista adds stamps from their phone, and the 10th drink is free.',
    },
    bullets: [
      { es: 'MVC propio en PHP 8.3 sin framework: router, sesiones, CSRF y límite de intentos de login.', en: 'Custom MVC in PHP 8.3 with no framework: router, sessions, CSRF and login rate limiting.' },
      { es: 'Roles de cliente, barista y administrador, escáner de QR, estadísticas y modo claro/oscuro.', en: 'Customer, barista and admin roles, QR scanner, statistics and light/dark mode.' },
      { es: 'Tests con PHPUnit y despliegue con Docker en Railway.', en: 'PHPUnit tests and Docker deployment on Railway.' },
    ],
    tags: ['PHP', 'MySQL', 'Docker', 'PHPUnit'],
    tall: true, // capturas de móvil: miniaturas más altas
    shots: [
      s('cafe/inicio', 'Pantalla de inicio', 'Home screen'),
      s('cafe/login-claro', 'Login en modo claro', 'Login in light mode'),
      s('cafe/login-oscuro', 'Login en modo oscuro', 'Login in dark mode'),
      s('cafe/registro-contrasena-visible', 'Registro con la contraseña visible', 'Sign-up with the password visible'),
      s('cafe/login-bloqueado', 'Mensaje de demasiados intentos', 'Too many attempts message'),
      s('cafe/tarjeta-cliente-claro', 'Tarjeta del cliente en modo claro', 'Customer card in light mode'),
      s('cafe/tarjeta-cliente-oscuro', 'Tarjeta del cliente en modo oscuro', 'Customer card in dark mode'),
      s('cafe/panel-barista-claro', 'Panel del barista en modo claro', 'Barista dashboard in light mode'),
      s('cafe/panel-barista-oscuro', 'Panel del barista en modo oscuro', 'Barista dashboard in dark mode'),
      s('cafe/ficha-cliente', 'Ficha de cliente con botones de sellos', 'Customer profile with stamp buttons'),
      s('cafe/equipo-claro', 'Pantalla Equipo en modo claro', 'Team screen in light mode'),
      s('cafe/equipo-oscuro', 'Pantalla Equipo en modo oscuro', 'Team screen in dark mode'),
    ],
    demo: 'https://cafe.pierooof.dev/', code: 'https://github.com/pierooof/CafePunto',
  },
  {
    title: 'RetroPlay', accent: '#b58cf2',
    text: {
      es: 'Alquiler de consolas y videojuegos retro: catálogo filtrable, carrito y reservas. Proyecto en equipo.',
      en: 'Retro console and video game rentals: filterable catalogue, cart and reservations. Team project.',
    },
    bullets: [
      { es: 'Carrito con cantidades y semanas de alquiler; los precios se recalculan en el servidor.', en: 'Cart with quantities and rental weeks; prices are recalculated on the server.' },
      { es: 'Frontend en JavaScript sobre backend PHP, con tema claro y oscuro.', en: 'JavaScript frontend on a PHP backend, with light and dark themes.' },
    ],
    tags: ['PHP', 'MySQL', 'JavaScript'],
    shots: [
      s('retroplay/inicio-dark', 'Catálogo en tema oscuro', 'Catalogue in dark theme'),
      s('retroplay/detalle-producto', 'Detalle de un producto', 'Product details'),
      s('retroplay/carrito', 'Carrito con cantidades y semanas de alquiler', 'Cart with quantities and rental weeks'),
      s('retroplay/reservas', 'Historial de reservas', 'Reservation history'),
      s('retroplay/mi-cuenta', 'Gestión de la cuenta de usuario', 'User account management'),
      s('retroplay/login', 'Inicio de sesión', 'Sign in'),
      s('retroplay/inicio-light', 'Catálogo en tema claro', 'Catalogue in light theme'),
      s('retroplay/inicio-movil', 'Catálogo en móvil', 'Catalogue on mobile'),
      s('retroplay/carrito-movil', 'Carrito en móvil', 'Cart on mobile'),
    ],
    code: 'https://github.com/samonzfu/Retroplay',
  },
];

// Textos de la interfaz
export const ui = {
  skip: { es: 'Saltar al contenido', en: 'Skip to content' },
  home: { es: 'Inicio', en: 'Home' },
  menuOpen: { es: 'Abrir menú', en: 'Open menu' },
  menuClose: { es: 'Cerrar menú', en: 'Close menu' },
  cv: { es: 'Ver CV', en: 'View CV' },
  themeToLight: { es: 'Cambiar a modo claro', en: 'Switch to light mode' },
  themeToDark: { es: 'Cambiar a modo oscuro', en: 'Switch to dark mode' },
  langSwitch: { es: 'Cambiar idioma a inglés', en: 'Switch language to Spanish' },
  badge: { es: 'Disponible para nuevas oportunidades', en: 'Open to new opportunities' },
  h1: { es: 'Del diseño / al deploy', en: 'From design / to deploy' },  // la barra separa las dos líneas; el punto ámbar lo pone el diseño
  role: { es: 'Desarrollador web junior', en: 'Junior web developer' },
  lead: {
    es: 'Creo aplicaciones web completas con TypeScript, React y Node.js, y también con Python y Flask. Mi base en Psicología me ayuda a entender a los usuarios y convertir necesidades reales en soluciones prácticas.',
    en: 'I build full web apps with TypeScript, React and Node.js, and also with Python and Flask. My background in Psychology helps me understand users and turn real needs into practical solutions.',
  },
  ctaProjects: { es: 'Ver proyectos', en: 'View projects' },
  heroShots: { es: 'Demos en producción', en: 'Live demos' },
  about: { es: 'Sobre mí', en: 'About me' },
  spine: { es: 'Progreso de la página', en: 'Page progress' },
  mailLabel: { es: 'Escríbeme', en: 'Write to me' },
  top: { es: 'Volver al inicio', en: 'Back to top' },
  aboutWhoami: {
    es: 'Estudiante de Desarrollo de Aplicaciones Web. Construyo aplicaciones completas, de la base de datos a la interfaz, y las publico.',
    en: 'Web Application Development student. I build complete apps, from the database to the interface, and ship them.',
  },
  aboutContext: {
    es: 'Mi paso por Psicología y mi experiencia en soporte y atención al cliente me permiten detectar fricciones en los flujos de trabajo de los usuarios y resolverlas con software.',
    en: 'My time studying Psychology and my experience in support and customer service let me spot friction in users’ workflows and solve it with software.',
  },
  journey: { es: 'Trayectoria', en: 'Journey' },
  experience: { es: 'Experiencia', en: 'Experience' },
  education: { es: 'Formación', en: 'Education' },
  projects: { es: 'Proyectos', en: 'Projects' },
  shots: { es: 'capturas', en: 'screenshots' },
  lbClose: { es: 'Cerrar', en: 'Close' },
  lbPrev: { es: 'Anterior', en: 'Previous' },
  lbNext: { es: 'Siguiente', en: 'Next' },
  demo: { es: 'Ver demo', en: 'Live demo' },
  code: { es: 'Ver código', en: 'View code' },
  stack: { es: 'Stack', en: 'Stack' },
  usedIn: { es: 'Ver dónde lo usé', en: 'See where I used it' },
  relProjects: { es: 'Proyectos', en: 'Projects' },
  relOther: { es: 'Experiencia y otros', en: 'Experience and more' },
  sphereHint: { es: 'Gira la esfera y elige un logo', en: 'Spin the sphere and pick a logo' },
  spherePause: { es: 'Pausar el giro', en: 'Pause rotation' },
  spherePlay: { es: 'Reanudar el giro', en: 'Resume rotation' },
  contact: { es: 'Hablemos', en: 'Let’s talk' },
  form: {
    name: { es: 'Nombre', en: 'Name' },
    email: { es: 'Correo', en: 'Email' },
    message: { es: 'Mensaje', en: 'Message' },
    send: { es: 'Enviar mensaje', en: 'Send message' },
    sending: { es: 'Enviando…', en: 'Sending…' },
    ok: { es: '¡Mensaje enviado! Te responderé pronto.', en: 'Message sent! I’ll get back to you soon.' },
    error: { es: 'No se pudo enviar. Inténtalo de nuevo o escríbeme por correo.', en: 'Could not send. Try again or email me directly.' },
    note: { es: 'Tu mensaje llega a mi correo mediante Web3Forms.', en: 'Your message reaches my inbox via Web3Forms.' },
  },
  bootLines: {
    es: ['$ systemctl start portfolio.service', '→ Cargando módulos... [Python, Flask, React, TypeScript]', '→ Conectando con pierooof... OK', '→ Listo.'],
    en: ['$ systemctl start portfolio.service', '→ Loading modules... [Python, Flask, React, TypeScript]', '→ Connecting to pierooof... OK', '→ Ready.'],
  },
  bootSkip: { es: 'Pulsa para omitir', en: 'Click to skip' },
  contactCopy: {
    github: { es: 'Mira mi código', en: 'See my code' },
    linkedin: { es: 'Conectemos profesionalmente', en: 'Let’s connect professionally' },
    email: { es: 'pierofl2005@gmail.com', en: 'pierofl2005@gmail.com' },
  },
  title: { es: 'Piero Funes | Desarrollador web junior · TypeScript, React y Python', en: 'Piero Funes | Junior web developer · TypeScript, React & Python' },
  description: {
    es: 'Portafolio de Piero Funes, desarrollador web junior. TypeScript, React, Node.js, Python, Flask y PostgreSQL. Proyectos en producción: Hum, Zenv, Shellf, Resilio, Respira y CaféPunto.',
    en: 'Portfolio of Piero Funes, junior web developer. TypeScript, React, Node.js, Python, Flask and PostgreSQL. Projects in production: Hum, Zenv, Shellf, Resilio, Respira and CaféPunto.',
  },
};
