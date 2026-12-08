#!/usr/bin/env node
/**
 * Generates the project documentation as two PDFs (Spanish + English).
 *
 *   npm run docs            -> documentation/pdf/DOCUMENTATION_ES.pdf and DOCUMENTATION_EN.pdf
 *
 * HOW TO UPDATE THE DOCS: edit ONLY section 1 (CONTENT) and section 2 (DESC) below, then re-run.
 *  - New/changed/removed file or folder -> add/edit/delete its entry in DESC (es + en).
 *  - New concept or rule               -> edit the sections in CONTENT.
 * The project tree is scanned automatically. Any file or folder without a DESC entry is flagged
 * "UNDOCUMENTED" in the PDF and makes this script exit with code 1, so nothing gets forgotten.
 * Requires: npm install (playwright) and, once, `npx playwright install chromium`.
 */
const fs = require('fs');
const path = require('path');

/* ============================ 1. CONTENT (edit me) ============================ */
const CONTENT = {
  es: {
    title: 'Documentación del proyecto',
    subtitle: 'Portafolio de Darian Santamarina',
    toc: 'Contenido',
    treeTitle: 'Estructura del proyecto: cada archivo y carpeta',
    colPath: 'Ruta', colDesc: 'Qué es / para qué sirve', undocumented: 'SIN DOCUMENTAR',
    generated: 'Generado el',
    sections: [
      { h: '1. Resumen', p: [
        'Este repositorio contiene el portafolio personal de Darian Santamarina en dos versiones, sus currículums en LaTeX y las herramientas para que un agente de IA (por ejemplo OpenCode) pueda mantenerlo.',
        'La versión principal es el portafolio con interfaz de Visual Studio Code: una sola página larga donde cada sección es un "archivo" del explorador. Al hacer scroll, el explorador, las pestañas, la ruta y el esquema siguen la sección actual. La página larga contiene solo los archivos principales (inicio, sobre mí, galería, experiencia, skills y contacto) y termina en contacto; cada archivo de la carpeta proyectos se abre como una vista propia dentro del editor. Está disponible en español e inglés y funciona en escritorio y en móvil.'] },
      { h: '2. Puesta en marcha', list: [
        'Ver la web: abrir apps/ide-portfolio/index.html en el navegador, o ejecutar npm run dev.',
        'Ver la web del castillo 3D: npm run dev:castle (necesita internet para cargar Three.js).',
        'Regenerar los CV en PDF: npm run cv (necesita pdflatex).',
        'Pruebas: npm install y luego npm test (carga la web sin red y comprueba scroll, idioma, paleta de comandos y errores de JavaScript).',
        'Instalar las skills para agentes: npm run skills:install (copia skills/ a .opencode/skill y .claude/skills).',
        'Iconos exactos de VS Code: npm install y npm run icons (Codicons, licencia CC BY 4.0).',
        'Regenerar esta documentación: npx playwright install chromium (una sola vez) y npm run docs.'] },
      { h: '3. Arquitectura de apps/ide-portfolio', p: [
        'No hay paso de compilación: son scripts normales cargados en orden desde index.html (los módulos ES no funcionan al abrir el archivo con doble clic). El orden es una regla: datos, utilidades, componentes, núcleo y arranque.'], list: [
        'data/: todo el contenido (datos personales, textos de la interfaz en ES/EN, proyectos, skills, experiencia). Es lo único que se edita para cambiar el contenido.',
        'lib/: funciones puras y reutilizables (escapar HTML, chips, resaltado de código, iconos).',
        'components/: una pieza de interfaz por archivo. Cada una expone funciones render que reciben datos y devuelven HTML.',
        'core/: estado global, navegación con scroll, delegación de eventos y el render completo.',
        'main.js: lee el hash de la URL y arranca.'] },
      { h: '4. Cómo se editan las cosas', list: [
        'Agregar un proyecto: añadir un objeto a PROJECTS en js/data/projects.js (con textos es/en) y una entrada en PLAIN con la explicación sencilla (qué es, problema, solución). La tarjeta de la galería, el archivo del explorador, la pestaña y su vista propia se generan solos.',
        'Portada de un proyecto en la galería: guardar una captura en apps/ide-portfolio/assets/projects/ y añadir cover: \'assets/projects/<id>.png\' al proyecto; sin cover se genera una portada con sus colores (colors). Puede añadirse hoverCover con un GIF que se carga y reproduce al entrar con el puntero y se reinicia al volver a entrar.',
        'Agregar una sección nueva a la página larga: crear su render en js/components/section-views.js y añadir un objeto a FILES en js/components/files.js (id, name, ext, render, text). Debe ir antes de contacto si contacto ha de seguir siendo el final.',
        'Cambiar textos de la interfaz: js/data/i18n.js, siempre en es y en.',
        'Cambiar el logo: reemplazar apps/ide-portfolio/assets/logo.png (y favicon.png) o cambiar las rutas ME.logo / ME.favicon en js/data/me.js.',
        'Cambiar la foto de perfil: reemplazar apps/ide-portfolio/assets/profile.jpg (cuadrada, centrada en el rostro) o cambiar ME.photo; con cadena vacía se muestran las iniciales.',
        'Logos de tecnologías: se cargan desde Simple Icons (cdn.simpleicons.org) según el mapa de js/data/tech-icons.js. Cada chip lleva a la página de la tecnología (TECH_URL). Para una tecnología nueva, añadir su nombre, logo y URL; si el logo falla, se ve un icono neutro o solo el texto. LinkedIn, GitHub y Gmail (barra de redes y tarjetas de contacto) salen de BRAND.',
        'Actualizar el CV descargable: editar cv/*.tex y correr npm run cv (compila con pdflatex y copia los PDF a apps/ide-portfolio/assets/cv). El botón Descargar CV usa el PDF del idioma de la interfaz.',
        'Cambiar colores: variables CSS en css/tokens.css. No se escriben colores sueltos.',
        'Cuidado con CDN: las fuentes (Google Fonts) y Three.js (castillo) se cargan desde internet.'] },
      { h: '5. Convenciones de componentes reutilizables', list: [
        'Render puro: una función render recibe datos y devuelve una cadena HTML, sin leer el DOM de otros componentes.',
        'El texto sale de T() y de data/; nunca se escribe texto fijo en un componente.',
        'El comportamiento se engancha con atributos data-* (data-open, data-close, data-copy, data-view, data-toggle, data-scroll) y se maneja una sola vez en core/events.js. No hay onclick en línea.',
        'Estilos con los tokens de css/tokens.css; las reglas de móvil están en css/chrome-extras.css (bajo 860 px).',
        'Accesibilidad: botones reales con aria-label; los iconos decorativos llevan aria-hidden.'] },
      { h: '6. Skills para agentes', p: ['La carpeta skills/ contiene instrucciones que el agente lee antes de actuar. AGENTS.md es la guía general; cada skill cubre una tarea concreta. Regla clave: cada cambio en el proyecto debe terminar actualizando esta documentación (skill update-documentation).'] },
      { h: '7. Pendiente (necesita datos de Darian)', list: [
        'Fechas y URL de BuscoPincha.',
        'Foto de perfil para el avatar.',
        'Los dos repositorios Angular/Nest cuando sean públicos.',
        'Decidir: panel de terminal, desplegables del menú superior, fondo 3D en el inicio.'] }
    ]
  },
  en: {
    title: 'Project documentation',
    subtitle: 'Darian Santamarina portfolio',
    toc: 'Contents',
    treeTitle: 'Project structure: every file and folder',
    colPath: 'Path', colDesc: 'What it is / what it is for', undocumented: 'UNDOCUMENTED',
    generated: 'Generated on',
    sections: [
      { h: '1. Overview', p: [
        'This repository holds Darian Santamarina\'s personal portfolio in two versions, his LaTeX résumés, and the tooling that lets an AI agent (for example OpenCode) maintain it.',
        'The main version is the Visual Studio Code-style portfolio: one long page where every section is a "file" in the explorer. While scrolling, the explorer, tabs, breadcrumbs and outline follow the current section. The long page holds only the main files (home, about, gallery, experience, skills, contact) and ends at contact; every file in the projects folder opens as its own view inside the editor. It is available in Spanish and English and works on desktop and mobile.'] },
      { h: '2. Getting started', list: [
        'View the site: open apps/ide-portfolio/index.html in a browser, or run npm run dev.',
        'View the 3D castle site: npm run dev:castle (needs internet to load Three.js).',
        'Rebuild the CV PDFs: npm run cv (needs pdflatex).',
        'Tests: npm install, then npm test (loads the site offline and checks scrolling, language, command palette and JavaScript errors).',
        'Install the agent skills: npm run skills:install (copies skills/ to .opencode/skill and .claude/skills).',
        'Exact VS Code icons: npm install, then npm run icons (Codicons, CC BY 4.0 license).',
        'Regenerate this documentation: npx playwright install chromium (once) and npm run docs.'] },
      { h: '3. Architecture of apps/ide-portfolio', p: [
        'There is no build step: plain scripts loaded in order from index.html (ES modules do not work when opening the file by double click). The order is a rule: data, utilities, components, core, boot.'], list: [
        'data/: all content (personal data, UI strings in ES/EN, projects, skills, experience). The only place you edit to change content.',
        'lib/: pure, reusable functions (HTML escaping, chips, code highlighting, icons).',
        'components/: one UI piece per file. Each exposes render functions that take data and return HTML.',
        'core/: global state, scroll navigation, event delegation and the full render pass.',
        'main.js: reads the URL hash and boots the app.'] },
      { h: '4. How to change things', list: [
        'Add a project: append an object to PROJECTS in js/data/projects.js (with es/en text) and a PLAIN entry with the plain-language explanation (what, problem, solution). The gallery card, explorer file, tab and its own view are generated automatically.',
        'Project cover in the gallery: save a screenshot in apps/ide-portfolio/assets/projects/ and add cover: \'assets/projects/<id>.png\' to the project; without cover a generated cover with its colors is used. An optional hoverCover GIF loads and plays on pointer entry and restarts on each re-entry.',
        'Add a new section to the long page: create its render in js/components/section-views.js and add an object to FILES in js/components/files.js (id, name, ext, render, text). Put it before contacto if contacto must stay last.',
        'Change UI text: js/data/i18n.js, always in both es and en.',
        'Change the logo: replace apps/ide-portfolio/assets/logo.png (and favicon.png) or change ME.logo / ME.favicon in js/data/me.js.',
        'Change the profile photo: replace apps/ide-portfolio/assets/profile.jpg (square, face-centered) or change ME.photo; an empty string shows the initials.',
        'Tech logos: loaded from Simple Icons (cdn.simpleicons.org) using the map in js/data/tech-icons.js. Each chip links to the technology page (TECH_URL). For a new technology, add its name, logo and URL; if the logo fails a neutral icon or just the text shows. LinkedIn, GitHub and Gmail (social rail and contact cards) come from BRAND.',
        'Update the downloadable CV: edit cv/*.tex and run npm run cv (builds with pdflatex and copies the PDFs to apps/ide-portfolio/assets/cv). The Download CV button serves the PDF of the interface language.',
        'Change colors: CSS variables in css/tokens.css. No loose color values.',
        'Mind the CDNs: fonts (Google Fonts) and Three.js (castle) load from the internet.'] },
      { h: '5. Reusable component conventions', list: [
        'Pure render: a render function takes data and returns an HTML string, without reading other components\' DOM.',
        'Text comes from T() and data/; components never hard-code copy.',
        'Behavior is attached through data-* attributes (data-open, data-close, data-copy, data-view, data-toggle, data-scroll) and handled once in core/events.js. No inline onclick.',
        'Styles use the tokens in css/tokens.css; mobile rules live in css/chrome-extras.css (under 860 px).',
        'Accessibility: real buttons with aria-label; decorative icons carry aria-hidden.'] },
      { h: '6. Agent skills', p: ['The skills/ folder holds instructions the agent reads before acting. AGENTS.md is the general guide; each skill covers one task. Key rule: every change to the project must end by updating this documentation (the update-documentation skill).'] },
      { h: '7. Pending (needs input from Darian)', list: [
        'BuscoPincha dates and URL.',
        'Profile photo for the avatar.',
        'The two Angular/Nest repositories once public.',
        'Decide: terminal panel, top-menu dropdowns, 3D hero background.'] }
    ]
  }
};

/* ===================== 2. DESC: one entry per file/folder (edit me) ===================== */
const D = (es, en) => ({ es, en });
const DESC = {
  'AGENTS.md': D('Guía para agentes de IA: arquitectura, reglas y dónde está cada cosa. Se lee antes de tocar el proyecto.', 'Guide for AI agents: architecture, rules and where everything lives. Read before touching the project.'),
  'README.md': D('Presentación breve del proyecto, cómo ejecutarlo, dónde se edita el contenido y lo pendiente.', 'Short project intro, how to run it, where content is edited, and what is pending.'),
  'package.json': D('Scripts npm (dev, dev:castle, test, skills:install, docs) y la dependencia playwright.', 'npm scripts (dev, dev:castle, test, skills:install, docs) and the playwright dependency.'),
  '.gitignore': D('Archivos que Git ignora (node_modules, copias de skills instaladas, temporales de LaTeX).', 'Files Git ignores (node_modules, installed skill copies, LaTeX temporaries).'),

  'apps': D('Las aplicaciones web del proyecto.', 'The project\'s web apps.'),
  'apps/ide-portfolio': D('Portafolio con interfaz tipo VS Code (versión principal). Sin compilación.', 'VS Code-style portfolio (main version). No build step.'),
  'apps/ide-portfolio/index.html': D('Estructura HTML (barra de título, actividad, barra lateral, editor, estado, paleta) y orden de carga de CSS y JS.', 'HTML structure (title bar, activity bar, sidebar, editor, status bar, palette) and CSS/JS load order.'),
  'apps/ide-portfolio/assets': D('Imágenes del sitio: logo, favicon y foto de perfil.', 'Site images: logo, favicon and profile photo.'),
  'apps/ide-portfolio/assets/logo.png': D('Logo DS de la barra de título (PNG cuadrado, fondo transparente). Reemplaza el archivo para cambiarlo.', 'DS logo shown in the title bar (square PNG, transparent background). Replace the file to change it.'),
  'apps/ide-portfolio/assets/projects': D('Capturas de pantalla de proyectos para las portadas de la galería (opcional; ahora vacía).', 'Project screenshots for the gallery covers (optional; currently empty).'),
  'apps/ide-portfolio/assets/projects/.gitkeep': D('Archivo vacío para que Git conserve la carpeta.', 'Empty file so Git keeps the folder.'),
  'apps/ide-portfolio/assets/experience': D('Logos de las organizaciones (BuscoPincha, Universidad de La Habana).', 'Organization logos (BuscoPincha, University of Havana).'),
  'apps/ide-portfolio/assets/experience/buscopincha.png': D('Logo de BuscoPincha (340x340, fondo blanco) para la línea de tiempo.', 'BuscoPincha logo (340x340, white background) for the timeline.'),
  'apps/ide-portfolio/assets/experience/uh.png': D('Logo de la Universidad de La Habana (340x340, fondo blanco): tarjeta de formación y prácticas laborales. Ruta en ME.uniLogo.', 'University of Havana logo (340x340, white background): education card and work placement. Path in ME.uniLogo.'),
  'apps/ide-portfolio/assets/cv': D('PDFs de los CV que descarga el botón de la web (copiados desde cv/ con npm run cv).', 'CV PDFs downloaded by the site button (copied from cv/ with npm run cv).'),
  'apps/ide-portfolio/assets/cv/CV_Darian_Santamarina_ES.pdf': D('CV en español para descargar (copia de cv/).', 'Spanish CV for download (copy of cv/).'),
  'apps/ide-portfolio/assets/cv/CV_Darian_Santamarina_EN.pdf': D('CV en inglés para descargar (copia de cv/).', 'English CV for download (copy of cv/).'),
  'apps/ide-portfolio/assets/projects/ai-job-search.png': D('Captura fija de AI Job Search Cuba usada como portada de su tarjeta en la galería.', 'Static screenshot of AI Job Search Cuba used as its gallery-card cover.'),
  'apps/ide-portfolio/assets/projects/ai-job-search-hover.gif': D('Vista animada de AI Job Search Cuba: se carga y reproduce al pasar el puntero sobre su tarjeta.', 'Animated preview of AI Job Search Cuba: loads and plays when the pointer hovers over its card.'),
  'apps/ide-portfolio/assets/projects/portal-cautivo.png': D('Fotograma final (acceso concedido) de la demo del Portal Cautivo, usado como portada de su tarjeta.', 'Final frame (access granted) of the Captive Portal demo, used as its card cover.'),
  'apps/ide-portfolio/assets/projects/portal-cautivo-hover.gif': D('Demo animada del Portal Cautivo: se carga y reproduce al pasar el puntero sobre su tarjeta.', 'Animated Captive Portal demo: loads and plays when the pointer hovers over its card.'),
  'apps/ide-portfolio/assets/projects/newsir.png': D('Fotograma final (resultados y métricas) de la demo de NewsIR, usado como portada de su tarjeta.', 'Final frame (results and metrics) of the NewsIR demo, used as its card cover.'),
  'apps/ide-portfolio/assets/projects/newsir-hover.gif': D('Demo animada de NewsIR: se carga y reproduce al pasar el puntero sobre su tarjeta.', 'Animated NewsIR demo: loads and plays when the pointer hovers over its card.'),
  'apps/ide-portfolio/assets/projects/microservicios.png': D('Fotograma final (flujo completo con Kafka) de la demo de la plataforma de microservicios, usado como portada de su tarjeta.', 'Final frame (full Kafka flow) of the microservices platform demo, used as its card cover.'),
  'apps/ide-portfolio/assets/projects/microservicios-hover.gif': D('Demo animada de la plataforma de microservicios: se carga y reproduce al pasar el puntero sobre su tarjeta.', 'Animated microservices platform demo: loads and plays when the pointer hovers over its card.'),
  'apps/ide-portfolio/assets/projects/medical-solver.png': D('Pantalla de título de la demo de Medical Priority Solver, usada como portada de su tarjeta.', 'Title screen of the Medical Priority Solver demo, used as its card cover.'),
  'apps/ide-portfolio/assets/projects/medical-solver-hover.gif': D('Demo animada del pipeline de Medical Priority Solver: se carga y reproduce al pasar el puntero sobre su tarjeta.', 'Animated Medical Priority Solver pipeline demo: loads and plays when the pointer hovers over its card.'),
  'apps/ide-portfolio/assets/profile.jpg': D('Foto de perfil (recortada al rostro, 512x512). Se usa en el avatar del inicio y de la barra de actividad. Cámbiala con ME.photo.', 'Profile photo (cropped to the face, 512x512). Used in the home avatar and the activity bar. Change it via ME.photo.'),
  'apps/ide-portfolio/assets/logo2.png': D('Logo alternativo (512x512). No se usa todavía: apúntalo desde ME.logo para probarlo.', 'Alternative logo (512x512). Not used yet: point ME.logo at it to try it.'),
  'apps/ide-portfolio/assets/favicon.png': D('Icono de la pestaña del navegador (64x64, mismo logo).', 'Browser tab icon (64x64, same logo).'),
  'apps/ide-portfolio/css': D('Estilos, un archivo por zona de la interfaz.', 'Styles, one file per interface area.'),
  'apps/ide-portfolio/css/tokens.css': D('Variables de diseño (colores, fuentes), reset y rejilla principal #app.', 'Design tokens (colors, fonts), reset and the main #app grid.'),
  'apps/ide-portfolio/css/titlebar.css': D('Barra de título: menú, buscador central, selector ES/EN y reglas de ancho para que no se apriete.', 'Title bar: menu, central search box, ES/EN switch and width rules so it never gets cramped.'),
  'apps/ide-portfolio/css/layout.css': D('Cuerpo: barra de actividad, barra lateral, explorador, filas de archivos, esquema y vistas de búsqueda/extensiones.', 'Body: activity bar, sidebar, explorer, file rows, outline and search/extensions views.'),
  'apps/ide-portfolio/css/tabs-editor.css': D('Pestañas, ruta de migas (breadcrumbs) y contenedor del editor con el fondo de estrellas.', 'Tabs, breadcrumbs and the editor container with the star background.'),
  'apps/ide-portfolio/css/editor-content.css': D('Estilos compartidos del contenido: títulos, párrafos, chips y botones.', 'Shared content styles: headings, paragraphs, chips and buttons.'),
  'apps/ide-portfolio/css/hero.css': D('Sección de inicio: avatar, estado "disponible", rol animado y barra de redes.', 'Home section: avatar, "available" pill, animated role and social rail.'),
  'apps/ide-portfolio/css/code-view.css': D('Vista de código con números de línea y colores de sintaxis (json, yaml, ts).', 'Code view with line numbers and syntax colors (json, yaml, ts).'),
  'apps/ide-portfolio/css/project.css': D('Página de proyecto: métrica, comando git clone, lista de otros proyectos y secciones continuas.', 'Project page: metric, git clone command, other-projects list and continuous sections.'),
  'apps/ide-portfolio/css/project-cards.css': D('Galería de proyectos: tarjetas con portada, vista GIF opcional activada al pasar el puntero, descripción recortada a 3 líneas, tecnologías y botón Explorar.', 'Project gallery: cards with a cover, optional GIF preview activated on hover, 3-line clamped description, tech dots and Explore button.'),
  'apps/ide-portfolio/css/sections.css': D('Secciones de la página (sobre mí, experiencia, skills, contacto) y vistas de proyecto: tarjetas, títulos con acento, estadísticas, cuadrículas. Mismo lenguaje visual que el inicio.', 'Page sections (about, experience, skills, contact) and project views: cards, accent titles, stats, grids. Same visual language as the home.'),
  'apps/ide-portfolio/css/status-bar.css': D('Barra de estado inferior.', 'Bottom status bar.'),
  'apps/ide-portfolio/css/palette.css': D('Paleta de comandos (Ctrl+P).', 'Command palette (Ctrl+P).'),
  'apps/ide-portfolio/css/chrome-extras.css': D('Logo, iconos de layout, controles de ventana, acciones de pestañas y TODAS las reglas responsive para móvil (bajo 860 px).', 'Logo, layout icons, window controls, tab actions and ALL mobile responsive rules (under 860 px).'),
  'apps/ide-portfolio/js': D('Lógica de la aplicación, en capas (data, lib, components, core).', 'Application logic, in layers (data, lib, components, core).'),
  'apps/ide-portfolio/js/data': D('Capa de contenido: lo único que se edita para cambiar textos y datos.', 'Content layer: the only place edited to change copy and data.'),
  'apps/ide-portfolio/js/data/me.js': D('Datos personales: nombre, correo, LinkedIn, GitHub, iniciales, rutas de logo, favicon, foto, logo de la universidad y CV (es/en), y roles.', 'Personal data: name, email, LinkedIn, GitHub, initials, logo, favicon, photo, university-logo and CV (es/en) paths, and roles.'),
  'apps/ide-portfolio/js/data/i18n.js': D('Textos de la interfaz en español e inglés (objeto TXT).', 'UI strings in Spanish and English (TXT object).'),
  'apps/ide-portfolio/js/data/projects.js': D('Proyectos destacados (PROJECTS), su explicación sencilla (PLAIN) y lista de otros proyectos (MORE, con descripción ampliada), con textos es/en.', 'Featured projects (PROJECTS), their plain-language explanation (PLAIN) and other-projects list (MORE, with fuller descriptions), with es/en text.'),
  'apps/ide-portfolio/js/data/skills.js': D('Skills agrupadas por categoría.', 'Skills grouped by category.'),
  'apps/ide-portfolio/js/data/tech-icons.js': D('Logos y enlaces de tecnologías: TECH_ICON (logo o lista de alternativas), TECH_GLYPH (icono neutro propio para RAG, BM25, FAISS, SimPy), TECH_URL (página a la que lleva el clic) y BRAND (LinkedIn, GitHub, Gmail). Los logos cargan por internet; sin conexión se ve el icono neutro o el texto.', 'Tech logos and links: TECH_ICON (logo or list of alternatives), TECH_GLYPH (own neutral icon for RAG, BM25, FAISS, SimPy), TECH_URL (page opened on click) and BRAND (LinkedIn, GitHub, Gmail). Logos load from the internet; offline the neutral icon or text shows.'),
  'apps/ide-portfolio/js/data/experience.js': D('Experiencia laboral como línea de tiempo (EXPERIENCE, la más reciente primero): organización, cargo, fechas, logo, enlace, stack y logros en es/en.', 'Work experience timeline (EXPERIENCE, newest first): organization, role, dates, logo, link, stack and bullets in es/en.'),
  'apps/ide-portfolio/js/lib': D('Utilidades puras y reutilizables.', 'Pure, reusable utilities.'),
  'apps/ide-portfolio/js/lib/util.js': D('Idioma actual, T(), esc(), chips(), techChips(), imgChain/brandIcon (logos con alternativas y texto de respaldo), tablas de extensiones e icono de archivo.', 'Current language, T(), esc(), chips(), techChips(), imgChain/brandIcon (logos with fallbacks), extension tables and file icon badge.'),
  'apps/ide-portfolio/js/lib/highlight.js': D('Resaltador de sintaxis hl() y lines() para vistas de código numeradas.', 'Syntax highlighter hl() and lines() for numbered code views.'),
  'apps/ide-portfolio/js/lib/icons.generated.js': D('GENERADO por scripts/build-icons.js: iconos exactos de VS Code (Codicons, CC BY 4.0). Vacío hasta correr npm run icons.', 'GENERATED by scripts/build-icons.js: exact VS Code icons (Codicons, CC BY 4.0). Empty until you run npm run icons.'),
  'apps/ide-portfolio/js/lib/icons.js': D('Registro de iconos SVG de la barra de actividad.', 'SVG icon registry for the activity bar.'),
  'apps/ide-portfolio/js/components': D('Componentes de interfaz, uno por archivo.', 'UI components, one per file.'),
  'apps/ide-portfolio/js/components/project-card.js': D('Componente reutilizable renderProjectCard(p): portada (imagen o generada, con GIF opcional al pasar el puntero), título, descripción, puntos de tecnologías y botón Explorar.', 'Reusable component renderProjectCard(p): cover (image or generated, with optional hover GIF), title, description, tech dots and Explore button.'),
  'apps/ide-portfolio/js/components/section-views.js': D('Vistas de las secciones de la página: renderAbout, renderExperience (línea de tiempo estilo LinkedIn), renderSkills, renderContact y helpers accentTitle, secHead, subHead.', 'Page section views: renderAbout, renderExperience (LinkedIn-style timeline), renderSkills, renderContact and helpers accentTitle, secHead, subHead.'),
  'apps/ide-portfolio/js/components/project-view.js': D('Vistas de proyecto: renderProjectView(p) (portada grande, qué problema resuelve y cómo, métricas, tecnologías, git clone, otros proyectos) y renderMoreView() para otros.md. Cada una se abre como página propia.', 'Project views: renderProjectView(p) (large cover, problem and solution in plain words, metrics, technologies, git clone, other projects) and renderMoreView() for otros.md. Each opens as its own page.'),
  'apps/ide-portfolio/js/components/cv-button.js': D('Botón "Descargar CV": descarga directamente el CV en el idioma de la interfaz (ES o EN), sin selector de idioma.', '"Download CV" button: directly downloads the CV in the interface language (ES or EN), with no language picker.'),
  'apps/ide-portfolio/js/components/reveal.js': D('Animación al hacer scroll: los textos y tarjetas aparecen deslizándose al entrar en pantalla (IntersectionObserver). Respeta "reducir movimiento".', 'Scroll animation: text blocks and cards slide in as they enter the screen (IntersectionObserver). Honors "reduce motion".'),
  'apps/ide-portfolio/js/components/files.js': D('Registro de "archivos": FILES (secciones de la página larga, que termina en contacto) y PFILES (un archivo por proyecto, cada uno con su propia vista).', 'Registry of "files": FILES (sections of the long page, which ends at contacto) and PFILES (one file per project, each with its own view).'),
  'apps/ide-portfolio/js/components/activity-bar.js': D('Barra de actividad izquierda (explorador, búsqueda, Git, ejecutar, extensiones, remoto, cuenta, ajustes).', 'Left activity bar (explorer, search, Git, run, extensions, remote, account, settings).'),
  'apps/ide-portfolio/js/components/sidebar.js': D('Barra lateral: explorador, búsqueda, control de código, extensiones y esquema con seguimiento del scroll.', 'Sidebar: explorer, search, source control, extensions and scroll-tracking outline.'),
  'apps/ide-portfolio/js/components/tabs.js': D('Barra de pestañas.', 'Tab strip.'),
  'apps/ide-portfolio/js/components/editor.js': D('Editor con dos modos: página (los archivos principales como secciones de un scroll largo) y proyecto (un solo proyecto en su propia vista). Ruta, posición y efecto de escritura.', 'Editor with two modes: page (main files as sections of one long scroll) and project (a single project in its own view). Breadcrumbs, cursor position and typing effect.'),
  'apps/ide-portfolio/js/components/status-bar.js': D('Barra de estado, botón de idioma y menú superior decorativo.', 'Status bar, language button and decorative top menu.'),
  'apps/ide-portfolio/js/components/palette.js': D('Paleta de comandos Ctrl+P: ir a archivo y cambiar idioma.', 'Ctrl+P command palette: go to file and switch language.'),
  'apps/ide-portfolio/js/components/star-field.js': D('Puntos de estrellas animados en canvas detrás del editor.', 'Animated canvas star dots behind the editor.'),
  'apps/ide-portfolio/js/core': D('Núcleo: estado, navegación, eventos y render.', 'Core: state, navigation, events and render.'),
  'apps/ide-portfolio/js/core/state.js': D('Estado global (pestañas abiertas, archivo activo, vista, paneles).', 'Global state (open tabs, active file, view, panels).'),
  'apps/ide-portfolio/js/core/navigation.js': D('goTo, setActive, openFile (cambia entre página larga y vista de proyecto), closeTab y spy (scroll-spy solo en modo página).', 'goTo, setActive, openFile (switches between long page and project view), closeTab and spy (scroll-spy in page mode only).'),
  'apps/ide-portfolio/js/core/render.js': D('renderAll: repinta toda la interfaz (por ejemplo al cambiar de idioma).', 'renderAll: repaints the whole interface (for example when switching language).'),
  'apps/ide-portfolio/js/core/events.js': D('Delegación global de eventos (data-*), previsualización GIF de tarjetas al pasar el puntero, cambio de idioma, scroll, hashchange y cierre del menú móvil.', 'Global event delegation (data-*), hover-triggered project-card GIF previews, language switch, scroll, hashchange and mobile drawer closing.'),
  'apps/ide-portfolio/js/main.js': D('Arranque: respeta el #hash de la URL y hace el primer render.', 'Boot: honors the URL #hash and does the first render.'),
  'apps/castle-site': D('Segunda versión del portafolio: castillo 3D estilo cuento animado.', 'Second portfolio version: animated-fairytale-style 3D castle.'),
  'apps/castle-site/index.html': D('Web completa en un solo archivo (Three.js r128 desde cdnjs, cámara guiada por scroll).', 'Complete site in a single file (Three.js r128 from cdnjs, scroll-driven camera).'),

  'cv': D('Currículums en LaTeX.', 'LaTeX résumés.'),
  'cv/CV_Darian_Santamarina_ES.tex': D('CV en español (pdflatex, 2 páginas). Debe coincidir con js/data/.', 'Spanish résumé (pdflatex, 2 pages). Must match js/data/.'),
  'cv/CV_Darian_Santamarina_ES.pdf': D('CV en español compilado (generado desde el .tex con npm run cv).', 'Compiled Spanish CV (built from the .tex with npm run cv).'),
  'cv/CV_Darian_Santamarina_EN.pdf': D('CV en inglés compilado (generado desde el .tex con npm run cv).', 'Compiled English CV (built from the .tex with npm run cv).'),
  'cv/CV_Darian_Santamarina_EN.tex': D('CV en inglés (pdflatex, 2 páginas). Debe coincidir con js/data/.', 'English résumé (pdflatex, 2 pages). Must match js/data/.'),

  'skills': D('Skills para agentes de IA (formato SKILL.md).', 'Skills for AI agents (SKILL.md format).'),
  'skills/add-portfolio-project': D('Skill: añadir o editar un proyecto.', 'Skill: add or edit a project.'),
  'skills/add-portfolio-project/SKILL.md': D('Pasos y reglas para modificar js/data/projects.js.', 'Steps and rules to modify js/data/projects.js.'),
  'skills/add-file-section': D('Skill: añadir una sección nueva.', 'Skill: add a new section.'),
  'skills/add-file-section/SKILL.md': D('Cómo registrar un nuevo "archivo" en components/files.js.', 'How to register a new "file" in components/files.js.'),
  'skills/edit-translations': D('Skill: textos ES/EN.', 'Skill: ES/EN text.'),
  'skills/edit-translations/SKILL.md': D('Reglas para mantener ambos idiomas sincronizados.', 'Rules to keep both languages in sync.'),
  'skills/create-component': D('Skill: crear componentes reutilizables.', 'Skill: create reusable components.'),
  'skills/create-component/SKILL.md': D('Convenciones de componentes (render puro, data-*, tokens, accesibilidad).', 'Component conventions (pure render, data-*, tokens, accessibility).'),
  'skills/verify-ui': D('Skill: verificar cambios de interfaz.', 'Skill: verify UI changes.'),
  'skills/verify-ui/SKILL.md': D('Cómo correr npm test y revisar capturas en escritorio y móvil.', 'How to run npm test and check screenshots on desktop and mobile.'),
  'skills/sync-cv-with-portfolio': D('Skill: sincronizar CV y portafolio.', 'Skill: sync résumé and portfolio.'),
  'skills/sync-cv-with-portfolio/SKILL.md': D('Cómo reflejar los datos de js/data/ en los .tex.', 'How to mirror js/data/ facts into the .tex files.'),
  'skills/update-documentation': D('Skill: mantener la documentación al día.', 'Skill: keep the documentation up to date.'),
  'skills/update-documentation/SKILL.md': D('Tras CUALQUIER cambio: actualizar DESC/CONTENT en generate-docs.js y regenerar los PDFs.', 'After ANY change: update DESC/CONTENT in generate-docs.js and regenerate the PDFs.'),

  'scripts': D('Scripts auxiliares.', 'Helper scripts.'),
  'scripts/build-icons.js': D('Copia los iconos exactos de VS Code desde @vscode/codicons a icons.generated.js (npm run icons).', 'Copies the exact VS Code icons from @vscode/codicons into icons.generated.js (npm run icons).'),
  'scripts/build-cv.js': D('Compila los CV (.tex -> PDF con pdflatex) y copia los PDF a assets/cv de la web (npm run cv).', 'Builds the CVs (.tex -> PDF with pdflatex) and copies the PDFs to the site\'s assets/cv (npm run cv).'),
  'scripts/install-skills.sh': D('Copia skills/ a .opencode/skill y .claude/skills para que el agente las detecte.', 'Copies skills/ to .opencode/skill and .claude/skills so the agent discovers them.'),
  'tests': D('Pruebas automáticas.', 'Automated tests.'),
  'tests/smoke.js': D('Prueba rápida con Playwright: la página termina en contacto, los proyectos abren su vista propia, volver, idioma, paleta y cero errores JS.', 'Playwright smoke test: the page ends at contacto, projects open their own view, back button, language, palette and zero JS errors.'),
  'documentation': D('Documentación del proyecto y su generador.', 'Project documentation and its generator.'),
  'documentation/generate-docs.js': D('Este script: contiene el contenido (CONTENT) y las descripciones (DESC), escanea el árbol y genera los dos PDFs.', 'This script: holds the content (CONTENT) and descriptions (DESC), scans the tree and generates both PDFs.'),
  'documentation/pdf': D('PDFs generados (no editar a mano).', 'Generated PDFs (do not edit by hand).'),
  'documentation/pdf/DOCUMENTATION_ES.pdf': D('Documentación en español.', 'Spanish documentation.'),
  'documentation/pdf/DOCUMENTATION_EN.pdf': D('Documentación en inglés.', 'English documentation.')
};

/* ============================ 3. GENERATOR (no need to edit) ============================ */
const ROOT = path.resolve(__dirname, '..');
const SKIP = new Set(['node_modules', '.git', '.opencode', '.claude', 'package-lock.json', '.DS_Store']);
const SKIP_EXT = /\.(aux|log|out|toc|synctex\.gz)$/;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function walk(dir, rel, out) {
  const items = fs.readdirSync(dir, { withFileTypes: true })
    .filter((e) => !SKIP.has(e.name) && !SKIP_EXT.test(e.name))
    .sort((a, b) => (a.isDirectory() === b.isDirectory() ? a.name.localeCompare(b.name) : a.isDirectory() ? -1 : 1));
  for (const e of items) {
    const r = rel ? rel + '/' + e.name : e.name;
    out.push({ rel: r, dir: e.isDirectory(), depth: r.split('/').length - 1 });
    if (e.isDirectory()) walk(path.join(dir, e.name), r, out);
  }
  return out;
}

function html(lang, tree, missing) {
  const C = CONTENT[lang];
  const date = new Date().toISOString().slice(0, 10);
  const toc = C.sections.map((s) => s.h).concat([C.treeTitle]);
  const sec = C.sections.map((s) =>
    '<h2>' + esc(s.h) + '</h2>' + (s.p || []).map((p) => '<p>' + esc(p) + '</p>').join('') +
    (s.list ? '<ul>' + s.list.map((l) => '<li>' + esc(l) + '</li>').join('') + '</ul>' : '')).join('');
  const rows = tree.map((n) => {
    const d = DESC[n.rel];
    const name = n.rel.split('/').pop();
    return '<tr class="' + (n.dir ? 'dir' : '') + (d ? '' : ' miss') + '"><td style="padding-left:' + (8 + n.depth * 14) + 'px"><code>' + esc(name) + (n.dir ? '/' : '') + '</code></td><td>' +
      (d ? esc(d[lang]) : '<b>' + esc(C.undocumented) + '</b>') + '</td></tr>';
  }).join('');
  return '<!doctype html><html lang="' + lang + '"><head><meta charset="utf-8"><title>' + esc(C.title) + '</title><style>' +
    '@page{size:A4}body{font:10.5pt/1.5 "Segoe UI",Helvetica,Arial,sans-serif;color:#1a1d33}' +
    '.cover{padding:60px 0 24px;border-bottom:3px solid #f0b429;margin-bottom:22px}.cover h1{font-size:28pt;margin:0 0 6px}.cover p{margin:2px 0;color:#555}' +
    'h2{font-size:15pt;margin:22px 0 6px;color:#2b2f6b;break-after:avoid}p{margin:0 0 8px}ul{margin:4px 0 8px;padding-left:20px}li{margin:3px 0}' +
    '.toc li{margin:2px 0}table{width:100%;border-collapse:collapse;font-size:9pt;margin-top:8px}td{border-bottom:1px solid #e3e5f2;padding:4px 8px;vertical-align:top}' +
    'td:first-child{width:36%;white-space:nowrap}tr.dir td{background:#f2f3fb;font-weight:600}tr.miss td{background:#fff1f1;color:#a00}code{font-family:Consolas,Menlo,monospace;font-size:9pt}tr{break-inside:avoid}' +
    '</style></head><body><div class="cover"><h1>' + esc(C.title) + '</h1><p>' + esc(C.subtitle) + '</p><p>' + esc(C.generated) + ' ' + date + '</p></div>' +
    '<h2>' + esc(C.toc) + '</h2><ul class="toc">' + toc.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul>' + sec +
    '<h2 style="break-before:page">' + esc(C.treeTitle) + '</h2><table><tr><th align="left">' + esc(C.colPath) + '</th><th align="left">' + esc(C.colDesc) + '</th></tr>' + rows + '</table></body></html>';
}

(async () => {
  const { chromium } = require('playwright');
  const tree = walk(ROOT, '', []);
  const missing = tree.filter((n) => !DESC[n.rel]).map((n) => n.rel);
  const known = new Set(tree.map((n) => n.rel));
  const stale = Object.keys(DESC).filter((k) => !known.has(k));
  const outDir = path.join(__dirname, 'pdf');
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  for (const lang of ['es', 'en']) {
    const page = await browser.newPage();
    await page.setContent(html(lang, tree, missing), { waitUntil: 'load' });
    await page.pdf({
      path: path.join(outDir, 'DOCUMENTATION_' + lang.toUpperCase() + '.pdf'), format: 'A4', printBackground: true,
      displayHeaderFooter: true, headerTemplate: '<span></span>',
      footerTemplate: '<div style="font:8px sans-serif;width:100%;text-align:center;color:#888"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
      margin: { top: '18mm', bottom: '18mm', left: '16mm', right: '16mm' }
    });
    await page.close();
  }
  await browser.close();
  console.log('OK documentation/pdf/DOCUMENTATION_ES.pdf and DOCUMENTATION_EN.pdf');
  if (stale.length) console.warn('NOTE: DESC entries for paths that no longer exist (delete them):\n  ' + stale.join('\n  '));
  if (missing.length) { console.error('UNDOCUMENTED (add to DESC in documentation/generate-docs.js):\n  ' + missing.join('\n  ')); process.exit(1); }
})().catch((e) => { console.error(e); process.exit(2); });
