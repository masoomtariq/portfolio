"use client";

import { useState } from 'react';
import { Brain, Zap, Database, GitBranch, Link, Network, Search, Code } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Skill {
  name: string;
  percentage: number;
  icon: LucideIcon;
  borderColor: string;
  barColor: string;
  description: string;
}

const skills: Skill[] = [
  {
    name: 'Agentic AI',
    percentage: 87,
    icon: Brain,
    borderColor: 'border-purple-500',
    barColor: 'from-purple-500 to-purple-600',
    description: 'Advanced AI agent systems with autonomous decision-making capabilities',
  },
  {
    name: 'Fast API',
    percentage: 93,
    icon: Zap,
    borderColor: 'border-teal-500',
    barColor: 'from-teal-500 to-teal-600',
    description: 'High-performance Python web framework for APIs',
  },
  {
    name: 'NoSQL Databases',
    percentage: 90,
    icon: Database,
    borderColor: 'border-green-500',
    barColor: 'from-green-500 to-green-600',
    description: 'MongoDB and Redis for scalable applications',
  },
  {
    name: 'Git & Github',
    percentage: 92,
    icon: GitBranch,
    borderColor: 'border-orange-500',
    barColor: 'from-orange-500 to-orange-600',
    description: 'Version control and collaborative development',
  },
  {
    name: 'LangChain',
    percentage: 88,
    icon: Link,
    borderColor: 'border-blue-500',
    barColor: 'from-blue-500 to-blue-600',
    description: 'Framework for developing LLM applications',
  },
  {
    name: 'LangGraph',
    percentage: 85,
    icon: Network,
    borderColor: 'border-indigo-500',
    barColor: 'from-indigo-500 to-indigo-600',
    description: 'Graph-based workflow orchestration for AI agents',
  },
  {
    name: 'RAG',
    percentage: 80,
    icon: Search,
    borderColor: 'border-emerald-500',
    barColor: 'from-emerald-500 to-emerald-600',
    description: 'Retrieve external data, inject into prompt, generate grounded LLM responses, Ideal in Chatbot',
  },
  {
    name: 'Next.js',
    percentage: 70,
    icon: Code,
    borderColor: 'border-slate-400',
    barColor: 'from-slate-400 to-slate-500',
    description: 'Hybrid React framework for frontend development, enabling server-first rendering',
  },
];

function SkillCard({ skill }: { skill: Skill }) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = skill.icon;

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-xl p-6 border transition-all duration-300 cursor-pointer ${
          isHovered ? `${skill.borderColor} border-2` : 'border-white/10'
        }`}
      >
        <div className="flex flex-col items-center text-center gap-3">
          <Icon className="text-white" size={32} />
          <h3 className="text-lg font-semibold text-white">{skill.name}</h3>
        </div>
      </div>

      {isHovered && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-80 z-50 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="bg-gradient-to-br from-gray-900 to-black backdrop-blur-xl rounded-xl p-6 border border-white/20 shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <Icon className="text-white" size={24} />
              <h3 className="text-xl font-semibold text-white">{skill.name}</h3>
            </div>

            <p className="text-gray-300 text-sm mb-4 leading-relaxed">{skill.description}</p>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Proficiency</span>
                <span className="text-white font-semibold">{skill.percentage}%</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${skill.barColor} rounded-full transition-all duration-1000 ease-out`}
                  style={{ width: `${skill.percentage}%` }}
                ></div>
              </div>
            </div>
          </div>
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-gradient-to-br from-gray-900 to-black border-l border-t border-white/20 rotate-45"></div>
        </div>
      )}
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/[0.02]">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-500 to-orange-500 bg-clip-text text-transparent">
          Skills
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill) => (
            <SkillCard key={skill.name} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}
