/* Projects (PROJECTS = featured files, MORE = list).
   Optional per project: cover: 'assets/projects/<id>.png' (screenshot shown on the gallery card; without it a generated cover with `colors` is used). */
/* Plain-language explanation shown on each project's own page (what / problem / solution), for readers without technical background. */
var PLAIN = {
  'p-ai-job-search': {
    what: { es: 'Un asistente con inteligencia artificial que busca empleo por ti.', en: 'An AI assistant that hunts for jobs for you.' },
    problem: { es: 'Buscar trabajo toma horas: hay que revisar muchas webs y adaptar el CV a cada oferta. Desde Cuba casi no hay herramientas hechas para esto.', en: 'Job hunting takes hours: you check many sites and rewrite your CV for every offer. From Cuba there are almost no tools built for it.' },
    solution: { es: 'Reúne ofertas de 5 sitios, te dice cuáles encajan con tu perfil y prepara un CV y una carta en PDF para cada una. También te ayuda a practicar la entrevista.', en: 'It gathers offers from 5 sites, tells you which ones fit your profile and prepares a PDF CV and cover letter for each. It also helps you practice the interview.' } },
  'p-microservicios': {
    what: { es: 'El “motor” de una app financiera, dividido en piezas pequeñas.', en: 'The "engine" of a finance app, split into small pieces.' },
    problem: { es: 'Una app que maneja dinero debe ser segura y seguir funcionando cuando crece. Un solo programa gigante es difícil de mantener y un fallo lo tumba todo.', en: 'An app that handles money must be safe and keep working as it grows. One giant program is hard to maintain and a single failure brings it all down.' },
    solution: { es: 'Lo separé en 3 servicios: una puerta de entrada que limita el tráfico, un servicio de inicio de sesión y otro de operaciones de dinero. Se avisan entre sí con mensajes (Kafka).', en: 'I split it into 3 services: a gateway that limits traffic, a login service and a money-operations service. They notify each other with messages (Kafka).' } },
  'p-newsir': {
    what: { es: 'Un buscador de noticias que entiende lo que quieres decir.', en: 'A news search engine that understands what you mean.' },
    problem: { es: 'Los buscadores simples solo encuentran las palabras exactas. Si escribes distinto a como está en la noticia, no la encuentras, y leer decenas de resultados es lento.', en: 'Simple search only finds exact words. If you phrase it differently from the article you miss it, and reading dozens of results is slow.' },
    solution: { es: 'Combina dos formas de buscar (por palabras y por significado) y ordena los resultados. Además puede responder con un resumen hecho con IA. Lo medí con métricas estándar de búsqueda.', en: 'It combines two ways of searching (by words and by meaning) and ranks the results. It can also answer with an AI-written summary. I measured it with standard search metrics.' } },
  'p-portal-cautivo': {
    what: { es: 'La pantalla de “inicia sesión” que aparece en el Wi-Fi de hoteles y aeropuertos.', en: 'The "log in" screen you see on hotel and airport Wi-Fi.' },
    problem: { es: 'En una red compartida hay que dejar entrar solo a quien se identifique, y poder cortarle el acceso después de un tiempo.', en: 'On a shared network only people who identify themselves should get in, and their access should end after a while.' },
    solution: { es: 'Un servidor Linux bloquea Internet por defecto y muestra una página de acceso. Al iniciar sesión, abre Internet solo para ese dispositivo y lo cierra cuando la sesión vence.', en: 'A Linux server blocks the Internet by default and shows a login page. After login it opens the Internet for that device only and closes it when the session expires.' } },
  'p-medical-solver': {
    what: { es: 'Una ayuda para decidir a qué paciente atender primero en urgencias.', en: 'A helper to decide which emergency patient to treat first.' },
    problem: { es: 'En urgencias hay pocos médicos y camas, y decidir el orden de atención es difícil y no admite errores.', en: 'Emergency rooms have few doctors and beds, and choosing the order of care is hard and leaves no room for mistakes.' },
    solution: { es: 'Simula pacientes y les da una puntuación de gravedad según sus signos vitales. Una IA ayuda a analizar cada caso y a decidir traslados entre hospitales.', en: 'It simulates patients and scores their severity from vital signs. An AI helps analyze each case and decide transfers between hospitals.' } }
};
var PROJECTS = [
  { id: 'p-ai-job-search', colors: ['#1fb99b', '#0b5d6b'], cover: 'assets/projects/ai-job-search.png', hoverCover: 'assets/projects/ai-job-search-hover.gif', file: 'ai-job-search.py', ext: 'py', url: GH + 'ai-job-search-cuba', stack: ['Python', 'Bun', 'LaTeX', 'Notion MCP', 'GitHub Actions'],
    name: { es: 'AI Job Search Cuba', en: 'AI Job Search Cuba' },
    tag: { es: 'Adaptación de código abierto', en: 'Open-source adaptation' },
    desc: { es: 'Adapté un agente de búsqueda de empleo con IA (fork de Affan-p/ai-job-search) al mercado cubano y al remoto internacional. Hace scraping, evalúa compatibilidad, rankea ofertas, genera CV y carta en PDF con verificación ATS, prepara entrevistas y da seguimiento.',
            en: 'I adapted an AI job-search agent (fork of Affan-p/ai-job-search) to the Cuban market and international remote work. It scrapes, scores fit, ranks offers, generates a PDF CV and cover letter with ATS verification, prepares interviews and tracks applications.' },
    metric: { es: '5 fuentes: BuscoPincha, CuCoders, Himalayas, LinkedIn, freehire · 3 comandos principales y 10 adicionales', en: '5 sources: BuscoPincha, CuCoders, Himalayas, LinkedIn, freehire · 3 main commands and 10 more' } },
  { id: 'p-microservicios', colors: ['#7c5cff', '#2a2d7c'], cover: 'assets/projects/microservicios.png', hoverCover: 'assets/projects/microservicios-hover.gif', file: 'microservicios.ts', ext: 'ts', url: GH + 'Wells-Fargo-Tecopos', stack: ['NestJS', 'Kafka', 'PostgreSQL', 'Docker'],
    name: { es: 'Plataforma financiera de microservicios', en: 'Financial microservices platform' },
    tag: { es: 'Backend', en: 'Backend' },
    desc: { es: 'API Gateway con rate limiting, servicio SSO con JWT, Bcrypt y roles, y un servicio financiero que emite eventos a Kafka. Base de datos en Neon y despliegue en Railway.',
            en: 'API Gateway with rate limiting, an SSO service with JWT, Bcrypt and roles, and a finance service that emits Kafka events. Neon database, deployed on Railway.' },
    metric: { es: '3 microservicios · 8 endpoints · 5 tipos de operación', en: '3 microservices · 8 endpoints · 5 operation types' } },
  { id: 'p-newsir', colors: ['#ff8fb8', '#6d2a63'], cover: 'assets/projects/newsir.png', hoverCover: 'assets/projects/newsir-hover.gif', file: 'newsir.py', ext: 'py', url: GH + 'News-SRI', stack: ['Python', 'FAISS', 'FastAPI', 'Docker'],
    name: { es: 'NewsIR', en: 'NewsIR' }, tag: { es: 'Búsqueda e IA', en: 'Search and AI' },
    desc: { es: 'Buscador de noticias con crawler, índice BM25, embeddings con FAISS, recuperación híbrida y respuestas con RAG usando Groq. API con FastAPI e interfaz web.',
            en: 'News search engine with a crawler, BM25 index, FAISS embeddings, hybrid retrieval and RAG answers using Groq. FastAPI backend and web interface.' },
    metric: { es: '5 modos de búsqueda', en: '5 search modes' } },
  { id: 'p-portal-cautivo', colors: ['#f0b429', '#7a3b12'], cover: 'assets/projects/portal-cautivo.png', hoverCover: 'assets/projects/portal-cautivo-hover.gif', file: 'portal-cautivo.sh', ext: 'sh', url: GH + 'Portal_Cautivo', stack: ['iptables', 'Python', 'TLS'],
    name: { es: 'Portal cautivo en Linux', en: 'Linux captive portal' }, tag: { es: 'Redes y sistemas', en: 'Networking and systems' },
    desc: { es: 'Control de acceso a una red inalámbrica: firewall con NAT, DNAT y conntrack, y servidor HTTP/HTTPS en Python con sesiones por IP y MAC que expiran.',
            en: 'Access control for a wireless network: firewall with NAT, DNAT and conntrack, and an HTTP/HTTPS server in Python with IP and MAC sessions that expire.' },
    metric: { es: '2 interfaces · 3 scripts de firewall', en: '2 interfaces · 3 firewall scripts' } },
  { id: 'p-medical-solver', colors: ['#4fc3f7', '#16406e'], cover: 'assets/projects/medical-solver.png', hoverCover: 'assets/projects/medical-solver-hover.gif', file: 'medical-solver.py', ext: 'py', url: GH + 'med-priority-solver', stack: { es: ['Python', 'LLMs', 'Simulación'], en: ['Python', 'LLMs', 'Simulation'] },
    name: { es: 'Medical Priority Solver', en: 'Medical Priority Solver' }, tag: { es: 'IA y simulación', en: 'AI and simulation' },
    desc: { es: 'Prioriza pacientes de urgencias con recursos limitados: un LLM externo (Llama 3.3 70B) genera casos sintéticos y uno local (Qwen2.5-0.5B) los analiza, con scoring fisiológico y traslados entre hospitales.',
            en: 'Prioritizes emergency patients under limited resources: an external LLM (Llama 3.3 70B) generates synthetic cases and a local one (Qwen2.5-0.5B) analyzes them, with physiological scoring and hospital transfers.' },
    metric: { es: '2 LLMs · 3 modos de análisis', en: '2 LLMs · 3 analysis modes' } }
];
var MORE = [
  { n: 'Parking API', url: GH + 'parking', file: 'parking.ts', colors: ['#e0556b', '#5a1d4a'], stack: ['NestJS', 'Prisma', 'PostgreSQL', 'MongoDB'],
    es: 'API backend para gestionar un sistema de parqueo. Construida con NestJS y Prisma sobre PostgreSQL y MongoDB, con autenticación JWT, 3 roles de usuario con permisos distintos y pruebas e2e que verifican que todo funciona de punta a punta.',
    en: 'Backend API to manage a parking system. Built with NestJS and Prisma on PostgreSQL and MongoDB, with JWT authentication, 3 user roles with different permissions and e2e tests that check everything works end to end.' },
  { n: 'Simulación del Canal de Panamá', nEn: 'Panama Canal simulation', url: GH + 'Panama-Canal-Simulation', file: 'canal-panama.py', colors: ['#6fd6a2', '#0f5b4b'], stack: ['Python', 'SimPy'],
    es: 'Simulación de eventos discretos del Canal de Panamá en Python con SimPy: 5 diques en serie y llegadas de barcos no homogéneas, es decir, que cambian según el momento. El Dique 1 resulta el cuello de botella y acumula hasta 122 barcos; el sistema mantiene entre 31 y 33 % de throughput.',
    en: 'Discrete-event simulation of the Panama Canal in Python with SimPy: 5 locks in series and non-homogeneous ship arrivals, meaning they vary over time. Lock 1 is the bottleneck and queues up to 122 ships; the system sustains 31 to 33% throughput.' },
  { n: 'EDO-Project', url: GH + 'EDO-Project', file: 'edo.py', colors: ['#f0b429', '#7a3b12'], stack: ['Runge-Kutta 4'],
    es: 'Programa que resuelve ecuaciones diferenciales ordinarias (EDO), las que describen cómo cambia algo a lo largo del tiempo. Usa el método de Runge-Kutta 4 y dibuja un campo de direcciones interactivo para ver hacia dónde “fluyen” las soluciones.',
    en: 'Program that solves ordinary differential equations (ODEs), the ones that describe how something changes over time. It uses the Runge-Kutta 4 method and draws an interactive direction field to see where solutions "flow".' },
  { n: 'Yatzy', url: GH + 'Yatzy', file: 'yatzy.hs', colors: ['#7c5cff', '#2a2d7c'], stack: ['Haskell'],
    es: 'Versión del juego de dados Yatzy hecha en Haskell. Incluye un oponente con IA, una interfaz de escritorio y un servidor REST para conectar el juego con otras aplicaciones.',
    en: 'A version of the Yatzy dice game written in Haskell. It includes an AI opponent, a desktop interface and a REST server to connect the game with other applications.' },
  { n: 'Anime Data Science', url: GH + 'Anime-Data-Science-Project', file: 'anime.ipynb', colors: ['#ff8fb8', '#6d2a63'], stack: ['Jupyter'],
    es: 'Proyecto de ciencia de datos sobre anime, en 4 notebooks: análisis exploratorio (EDA) para conocer los datos, ANOVA para comparar grupos, regresión para estimar valores y K-Means para agrupar por similitud.',
    en: 'A data science project about anime, in 4 notebooks: exploratory analysis (EDA) to get to know the data, ANOVA to compare groups, regression to estimate values and K-Means to group by similarity.' },
  { n: 'Gwent Card Interpreter', url: GH + 'Gwent-Project', file: 'gwent.cs', colors: ['#4fc3f7', '#16406e'], stack: ['C#', 'Unity'],
    es: 'Intérprete de un lenguaje para definir cartas del juego Gwent, hecho en C# y Unity. Un lexer separa el texto en piezas, un parser comprueba su estructura y un AST lo representa para poder ejecutarlo.',
    en: 'An interpreter for a language that defines Gwent game cards, made in C# and Unity. A lexer splits the text into pieces, a parser checks its structure and an AST represents it so it can be executed.' }
];
