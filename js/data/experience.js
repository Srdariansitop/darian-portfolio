/* Work experience timeline, newest first.
   Per entry: id, org, role, sub (optional), dates, stack (optional), bullets, url (optional), logo (optional path), initials (shown when there is no logo).
   Texts are { es, en }. An empty date or empty bullets list simply hides that part. */
var EXPERIENCE = [
  { id: 'buscopincha', url: 'https://buscopincha.com', logo: 'assets/experience/buscopincha.png', initials: 'BP',
    org: { es: 'BuscoPincha', en: 'BuscoPincha' },
    role: { es: 'Cofundador y desarrollador', en: 'Co-founder and developer' },
    sub: { es: 'Sitio web cubano de empleo', en: 'Cuban job-search website' },
    dates: { es: 'Dic 2025 - Actualidad', en: 'Dec 2025 - Present' },
    stack: ['Django', 'Next.js'],
    bullets: {
      es: ['Desarrollé el sitio en equipo con Django y Next.js.', 'Alcanzamos 1.400 usuarios en 3 meses.'],
      en: ['Built the site as part of a team using Django and Next.js.', 'Reached 1,400 users in 3 months.'] } },
  { id: 'uh-ia', logo: ME.uniLogo, initials: 'UH',
    org: { es: 'Universidad de La Habana', en: 'University of Havana' },
    role: { es: 'Prácticas laborales', en: 'Work placement' },
    sub: { es: 'Grupo de investigación · Departamento de Investigación en IA', en: 'Research group · AI Research Department' },
    dates: { es: 'Feb 2024 - Actualidad', en: 'Feb 2024 - Present' },
    bullets: { es: [], en: [] } }
];
