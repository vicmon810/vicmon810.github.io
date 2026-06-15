export type Project = {
  title: string
  description: string
  techStack: string[]
  link?: string
  github?: string
  status: 'Live' | 'In Progress' | 'Prototype'
}

export const projects: Project[] = [
  {
    title: 'why_is_it_connected',
    description:
      'A conceptual learning site connecting data science, statistics, machine learning, and computer science ideas through structured notes and examples.',
    techStack: ['MyST', 'Jupyter Book', 'Python', 'Markdown', 'GitHub Pages'],
    link: 'https://vicmon810.github.io/why_is_it_connected/',
    github: 'https://github.com/vicmon810/why_is_it_connected',
    status: 'Live',
  },
  {
    title: 'HealthPi / Health Data Sync',
    description:
      'A personal health-data infrastructure experiment using SQLite, sync scripts, automation, and structured metric storage.',
    techStack: ['SQLite', 'Python', 'Bash', 'rsync', 'cron'],
    github:"https://github.com/vicmon810/weight_tracker.git",
    status: 'In Progress',

  },
  {
    title: 'Local RAG System',
    description:
      'A retrieval-augmented generation prototype using embeddings, FAISS indexing, and local LLM inference.',
    techStack: ['Python', 'FAISS', 'SentenceTransformers', 'Ollama'],
    github: "https://github.com/vicmon810/RAG_example.git",
    status: 'Prototype',
  },
]