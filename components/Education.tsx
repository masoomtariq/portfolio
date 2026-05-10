import { GraduationCap } from 'lucide-react';

interface EducationItem {
  institution: string;
  degree: string;
  field: string;
  period: string;
  description: string;
}

const educations: EducationItem[] = [
  {
    institution: 'University of Engineering & Technology',
    degree: 'Bachelor of Science',
    field: 'Computer Science',
    period: '2019 - 2023',
    description:
      'Focused on software engineering, algorithms, and artificial intelligence. Graduated with honors and completed thesis on machine learning applications.',
  },
  {
    institution: 'Government College University',
    degree: 'Intermediate',
    field: 'Pre-Engineering',
    period: '2017 - 2019',
    description:
      'Studied mathematics, physics, and chemistry. Developed strong analytical and problem-solving skills that form the foundation of engineering.',
  },
  {
    institution: 'Allied School',
    degree: 'Matriculation',
    field: 'Science',
    period: '2015 - 2017',
    description:
      'Completed secondary education with focus on science subjects. Achieved distinction in mathematics and computer science.',
  },
];

function EducationCard({ education, reverse }: { education: EducationItem; reverse: boolean }) {
  return (
    <div className={`flex ${reverse ? 'flex-row-reverse' : 'flex-row'} gap-8 relative`}>
      <div className={`flex-1 ${reverse ? 'text-left' : 'text-right'}`}>
        <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-orange-500/50 transition-all duration-300">
          <div className={`flex ${reverse ? 'flex-row' : 'flex-row-reverse'} items-start gap-4 mb-4`}>
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-orange-500 flex items-center justify-center flex-shrink-0">
              <GraduationCap className="text-white" size={24} />
            </div>
            <div className={reverse ? 'text-left' : 'text-right'}>
              <h3 className="text-xl font-bold text-white mb-1">{education.institution}</h3>
              <h4 className="text-lg text-blue-500 mb-1">
                {education.degree} - {education.field}
              </h4>
              <p className="text-sm text-gray-400">{education.period}</p>
            </div>
          </div>
          <p className="text-gray-300">{education.description}</p>
        </div>
      </div>

      <div className="flex flex-col items-center">
        <div className="w-4 h-4 rounded-full bg-gradient-to-br from-orange-500 to-blue-500 ring-4 ring-orange-500/20"></div>
        <div className="w-0.5 h-full bg-gradient-to-b from-orange-500/50 to-transparent"></div>
      </div>

      <div className="flex-1"></div>
    </div>
  );
}

export function Education() {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-500 to-orange-500 bg-clip-text text-transparent">
          Education
        </h2>

        <div className="space-y-8">
          {educations.map((education, index) => (
            <EducationCard key={education.institution} education={education} reverse={index % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
