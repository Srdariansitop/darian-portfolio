/* Tech logos and links.
   TECH_ICON : name -> Simple Icons slug, a full image URL, or an ARRAY of those tried in order (first one that loads wins).
   TECH_GLYPH: name -> original neutral icon (inline SVG paths) used when the thing has no logo (RAG, BM25...) or every URL fails.
   TECH_URL  : name -> page opened when the chip/dot is clicked.
   BRAND     : contact brands (LinkedIn, GitHub, Gmail) for the social rail and the contact cards, with a text fallback.
   Logos load from cdn.simpleicons.org / jsDelivr at runtime; offline they fall back to the glyph or plain text. */
var TECH_ICON = {
 "C#": [
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg",
  "csharp"
 ],
 "Python": "python",
 "TypeScript": "typescript",
 "JavaScript": "javascript",
 "Haskell": "haskell",
 "NestJS": "nestjs",
 "Django": "django",
 "FastAPI": "fastapi",
 "Node.js": "nodedotjs",
 "Kafka": "apachekafka",
 "Prisma": "prisma",
 "JWT / RBAC": "jsonwebtokens",
 "PostgreSQL": "postgresql",
 "MongoDB": "mongodb",
 "Docker": "docker",
 "Docker Compose": "docker",
 "Linux": "linux",
 "Railway": "railway",
 "iptables": "linux",
 "Transformers": "huggingface",
 "Groq": [
  "groq",
  "https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/groq.svg"
 ],
 "NumPy": "numpy",
 "pandas": "pandas",
 "scikit-learn": "scikitlearn",
 "SciPy": "scipy",
 "React": "react",
 "Angular": "angular",
 "Next.js": "nextdotjs",
 "Bun": "bun",
 "LaTeX": "latex",
 "Notion MCP": "notion",
 "GitHub Actions": "githubactions"
};
var TECH_GLYPH = {
 "RAG": "<path d=\"M5 3h8l4 4v5\"/><path d=\"M13 3v4h4\"/><circle cx=\"14\" cy=\"16\" r=\"3.5\"/><path d=\"M16.6 18.6L21 22\"/>",
 "BM25": "<path d=\"M5 20v-8M10 20V5M15 20V9M20 20v-5\"/><path d=\"M3 21h18\"/>",
 "FAISS": "<circle cx=\"12\" cy=\"12\" r=\"1.8\"/><circle cx=\"6\" cy=\"6.5\" r=\"1.6\"/><circle cx=\"18\" cy=\"6\" r=\"1.6\"/><circle cx=\"6.5\" cy=\"18\" r=\"1.6\"/><circle cx=\"18\" cy=\"17.5\" r=\"1.6\"/><path d=\"M12 12L6.5 7M12 12l5.5-5.5M12 12l-5 5.5M12 12l5.5 5\"/>",
 "SimPy": "<rect x=\"3\" y=\"8.5\" width=\"5\" height=\"7\" rx=\"1\"/><rect x=\"16\" y=\"8.5\" width=\"5\" height=\"7\" rx=\"1\"/><path d=\"M8 12h8M13.5 9.5L16 12l-2.5 2.5\"/><path d=\"M5.5 5v1.5M18.5 5v1.5M5.5 18v1M18.5 18v1\"/>",
 "Groq": "<rect x=\"6.5\" y=\"6.5\" width=\"11\" height=\"11\" rx=\"2\"/><path d=\"M9.5 3v3.5M14.5 3v3.5M9.5 17.5V21M14.5 17.5V21M3 9.5h3.5M3 14.5h3.5M17.5 9.5H21M17.5 14.5H21\"/>"
};
var TECH_URL = {
 "C#": "https://learn.microsoft.com/dotnet/csharp/",
 "Python": "https://www.python.org",
 "TypeScript": "https://www.typescriptlang.org",
 "JavaScript": "https://developer.mozilla.org/docs/Web/JavaScript",
 "Haskell": "https://www.haskell.org",
 "NestJS": "https://nestjs.com",
 "Django": "https://www.djangoproject.com",
 "FastAPI": "https://fastapi.tiangolo.com",
 "Node.js": "https://nodejs.org",
 "Kafka": "https://kafka.apache.org",
 "Prisma": "https://www.prisma.io",
 "JWT / RBAC": "https://jwt.io",
 "PostgreSQL": "https://www.postgresql.org",
 "MongoDB": "https://www.mongodb.com",
 "Docker": "https://www.docker.com",
 "Docker Compose": "https://docs.docker.com/compose/",
 "Linux": "https://www.kernel.org",
 "iptables": "https://www.netfilter.org/projects/iptables/",
 "Railway": "https://railway.com",
 "Transformers": "https://huggingface.co/docs/transformers",
 "Groq": "https://groq.com",
 "NumPy": "https://numpy.org",
 "pandas": "https://pandas.pydata.org",
 "scikit-learn": "https://scikit-learn.org",
 "SciPy": "https://scipy.org",
 "SimPy": "https://simpy.readthedocs.io",
 "RAG": "https://en.wikipedia.org/wiki/Retrieval-augmented_generation",
 "BM25": "https://en.wikipedia.org/wiki/Okapi_BM25",
 "FAISS": "https://github.com/facebookresearch/faiss",
 "React": "https://react.dev",
 "Angular": "https://angular.dev",
 "Next.js": "https://nextjs.org",
 "Bun": "https://bun.sh",
 "LaTeX": "https://www.latex-project.org",
 "Notion MCP": "https://developers.notion.com/docs/mcp",
 "GitHub Actions": "https://github.com/features/actions",
 "LLMs": "https://en.wikipedia.org/wiki/Large_language_model",
 "TLS": "https://en.wikipedia.org/wiki/Transport_Layer_Security"
};
var BRAND = {
 "linkedin": {
  "icons": [
   "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linkedin/linkedin-original.svg",
   "linkedin"
  ],
  "fb": "in"
 },
 "github": {
  "icons": [
   "github"
  ],
  "fb": "GH"
 },
 "gmail": {
  "icons": [
   "gmail"
  ],
  "fb": "@"
 }
};
