import { Github, ExternalLink } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
}

const projects: Project[] = [
  {
    title: 'AI-Powered RAG System',
    description:
      'Built a comprehensive Retrieval-Augmented Generation system using LangChain and vector databases. Implements advanced chunking strategies and semantic search for accurate context retrieval.',
    technologies: ['Python', 'LangChain', 'PostgreSQL', 'FastAPI'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
  },
  {
    title: 'Multi-Agent AI Platform',
    description:
      'Developed an agentic AI platform using LangGraph for orchestrating multiple AI agents. Features include task decomposition, inter-agent communication, and state management.',
    technologies: ['Python', 'LangGraph', 'Redis', 'Docker'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
  },
  {
    title: 'Backend API Gateway',
    description:
      'Designed and implemented a scalable API gateway handling 10k+ requests per second. Features rate limiting, authentication, and real-time monitoring.',
    technologies: ['FastAPI', 'PostgreSQL', 'Redis', 'AWS'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
  },
];

function ProjectCard({ project, reverse }: { project: Project; reverse: boolean }) {
  return (
    <div
      className={`flex flex-col ${
        reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'
      } gap-8 items-center mb-20`}
    >
      <div className="flex-1">
        <div className="w-full h-64 rounded-xl bg-gradient-to-br from-blue-500/20 to-orange-500/20 border border-white/10 flex items-center justify-center">
          <div className="w-32 h-32 rounded-lg bg-gradient-to-br from-blue-500 to-orange-500"></div>
        </div>
      </div>

      <div className="flex-1 space-y-4">
        <h3 className="text-3xl font-bold text-white">{project.title}</h3>
        <p className="text-gray-400 leading-relaxed">{project.description}</p>

        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-4 pt-4">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white rounded-lg transition-all duration-300 flex items-center gap-2"
          >
            <Github size={18} />
            View Github
          </a>
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white rounded-lg transition-all duration-300 flex items-center gap-2"
          >
            <ExternalLink size={18} />
            View Project
          </a>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-500 to-orange-500 bg-clip-text text-transparent">
          Projects
        </h2>

        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} reverse={index % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
