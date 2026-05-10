interface ExperienceItem {
  company: string;
  position: string;
  period: string;
  description: string;
  responsibilities: string[];
}

const experiences: ExperienceItem[] = [
  {
    company: 'Tech Innovations Inc.',
    position: 'AI Engineer',
    period: 'Jan 2024 - Present',
    description: 'Leading AI development initiatives and backend architecture design.',
    responsibilities: [
      'Developed production-ready AI agents using LangChain and LangGraph',
      'Built scalable RAG systems processing 1M+ documents',
      'Optimized API performance reducing latency by 60%',
    ],
  },
  {
    company: 'Digital Solutions Ltd.',
    position: 'Backend Developer',
    period: 'Jun 2023 - Dec 2023',
    description: 'Focused on backend development and database optimization.',
    responsibilities: [
      'Designed RESTful APIs serving 50k+ daily active users',
      'Implemented caching strategies improving response times',
      'Collaborated with frontend team for seamless integration',
    ],
  },
  {
    company: 'StartUp Ventures',
    position: 'Junior Developer',
    period: 'Jan 2023 - May 2023',
    description: 'Entry-level position working on full-stack development.',
    responsibilities: [
      'Built CRUD applications using Python and FastAPI',
      'Managed PostgreSQL databases and migrations',
      'Participated in code reviews and agile ceremonies',
    ],
  },
];

function ExperienceCard({ experience, reverse }: { experience: ExperienceItem; reverse: boolean }) {
  return (
    <div className={`flex ${reverse ? 'flex-row-reverse' : 'flex-row'} gap-8 relative`}>
      <div className={`flex-1 ${reverse ? 'text-left' : 'text-right'}`}>
        <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-blue-500/50 transition-all duration-300">
          <h3 className="text-2xl font-bold text-white mb-2">{experience.position}</h3>
          <h4 className="text-lg text-blue-500 mb-2">{experience.company}</h4>
          <p className="text-sm text-gray-400 mb-3">{experience.period}</p>
          <p className="text-gray-300 mb-4">{experience.description}</p>
          <ul className={`space-y-2 ${reverse ? 'text-left' : 'text-right'}`}>
            {experience.responsibilities.map((resp, idx) => (
              <li key={idx} className="text-sm text-gray-400">
                {resp}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-col items-center">
        <div className="w-4 h-4 rounded-full bg-gradient-to-br from-blue-500 to-orange-500 ring-4 ring-blue-500/20"></div>
        <div className="w-0.5 h-full bg-gradient-to-b from-blue-500/50 to-transparent"></div>
      </div>

      <div className="flex-1"></div>
    </div>
  );
}

export function Experience() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/[0.02]">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-500 to-orange-500 bg-clip-text text-transparent">
          Experience
        </h2>

        <div className="space-y-8">
          {experiences.map((experience, index) => (
            <ExperienceCard key={experience.company} experience={experience} reverse={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
