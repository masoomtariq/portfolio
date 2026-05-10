import { Award, ExternalLink } from 'lucide-react';

interface Certification {
  title: string;
  issuer: string;
  date: string;
  description: string;
  credentialId: string;
  verifyUrl: string;
}

const certifications: Certification[] = [
  {
    title: 'Microsoft Certified: Azure AI Engineer Associate',
    issuer: 'Microsoft',
    date: 'March 2024',
    description:
      'Demonstrated expertise in designing and implementing AI solutions using Microsoft Azure AI services, including Azure OpenAI, Cognitive Services, and Machine Learning.',
    credentialId: 'MC-AI-2024-001',
    verifyUrl: 'https://learn.microsoft.com/certifications',
  },
  {
    title: 'IBM AI Engineering Professional Certificate',
    issuer: 'IBM',
    date: 'January 2024',
    description:
      'Completed comprehensive training in machine learning, deep learning, and AI application development using TensorFlow, Keras, and PyTorch.',
    credentialId: 'IBM-AIE-2024-002',
    verifyUrl: 'https://www.coursera.org/verify',
  },
  {
    title: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
    date: 'November 2023',
    description:
      'Validated ability to design distributed systems on AWS, including scalable, cost-effective, and fault-tolerant architectures.',
    credentialId: 'AWS-SA-2023-003',
    verifyUrl: 'https://aws.amazon.com/verification',
  },
];

function CertificationCard({ certification, reverse }: { certification: Certification; reverse: boolean }) {
  return (
    <div
      className={`flex flex-col ${
        reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'
      } gap-8 items-center mb-20`}
    >
      <div className="flex-1">
        <div className="w-full h-64 rounded-xl bg-gradient-to-br from-blue-500/20 to-orange-500/20 border border-white/10 flex items-center justify-center">
          <Award className="text-blue-500" size={80} />
        </div>
      </div>

      <div className="flex-1 space-y-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center flex-shrink-0">
            <Award className="text-orange-500" size={20} />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white mb-1">{certification.title}</h3>
            <p className="text-blue-500">{certification.issuer}</p>
            <p className="text-sm text-gray-400">{certification.date}</p>
          </div>
        </div>

        <p className="text-gray-400 leading-relaxed">{certification.description}</p>

        <div className="bg-white/5 rounded-lg p-3 border border-white/10">
          <p className="text-sm text-gray-400">Credential ID</p>
          <p className="text-white font-mono">{certification.credentialId}</p>
        </div>

        <div className="pt-4">
          <a
            href={certification.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white rounded-lg transition-all duration-300 inline-flex items-center gap-2"
          >
            <ExternalLink size={18} />
            Verify
          </a>
        </div>
      </div>
    </div>
  );
}

export function Certifications() {
  return (
    <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/[0.02]">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-500 to-orange-500 bg-clip-text text-transparent">
          Certifications
        </h2>

        {certifications.map((certification, index) => (
          <CertificationCard key={certification.credentialId} certification={certification} reverse={index % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
