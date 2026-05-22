"use client";

import { useState } from 'react';
import { motion } from 'motion/react';
import { Brain, Zap, Database, GitBranch } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { containerVariants, itemVariants } from '@/lib/animations';

interface Skill {
  name: string;
  percentage: number;
  icon: LucideIcon;
  glowColor: string;
  barColor: string;
  description: string;
  hoverColor: string;
}

const skills: Skill[] = [
  {
    name: 'Agentic AI',
    percentage: 87,
    icon: Brain,
    glowColor: 'from-purple-400 to-purple-600',
    barColor: 'from-purple-500 to-purple-600',
    description: 'Advanced AI agent systems with autonomous decision-making capabilities',
    hoverColor: '#A855F7',
  },
  {
    name: 'Fast API',
    percentage: 93,
    icon: Zap,
    glowColor: 'from-cyan-400 to-teal-500',
    barColor: 'from-teal-500 to-teal-600',
    description: 'High-performance Python web framework for APIs',
    hoverColor: '#14B8A6',
  },
  {
    name: 'NoSQL Databases',
    percentage: 90,
    icon: Database,
    glowColor: 'from-green-400 to-green-600',
    barColor: 'from-green-500 to-green-600',
    description: 'MongoDB and Redis for scalable applications',
    hoverColor: '#22C55E',
  },
  {
    name: 'Git & Github',
    percentage: 92,
    icon: GitBranch,
    glowColor: 'from-orange-400 to-orange-600',
    barColor: 'from-orange-500 to-orange-600',
    description: 'Version control and collaborative development',
    hoverColor: '#F97316',
  },
  {
    name: 'LangChain',
    percentage: 88,
    icon: Brain,
    glowColor: 'from-blue-400 to-blue-600',
    barColor: 'from-blue-500 to-blue-600',
    description: 'Framework for developing LLM applications',
    hoverColor: '#3B82F6',
  },
  {
    name: 'LangGraph',
    percentage: 85,
    icon: Database,
    glowColor: 'from-indigo-400 to-indigo-600',
    barColor: 'from-indigo-500 to-indigo-600',
    description: 'Graph-based workflow orchestration for AI agents',
    hoverColor: '#6366F1',
  },
  {
    name: 'RAG',
    percentage: 80,
    icon: Zap,
    glowColor: 'from-emerald-400 to-emerald-600',
    barColor: 'from-emerald-500 to-emerald-600',
    description: 'Retrieve external data, inject into prompt, generate grounded LLM responses, Ideal in Chatbot',
    hoverColor: '#10B981',
  },
  {
    name: 'Next.js',
    percentage: 70,
    icon: GitBranch,
    glowColor: 'from-slate-400 to-slate-500',
    barColor: 'from-slate-400 to-slate-500',
    description: 'Hybrid React framework for frontend development, enabling server-first rendering',
    hoverColor: '#64748B',
  },
];

function SkillCard({ skill }: { skill: Skill }) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = skill.icon;

  return (
    <motion.div
      className="relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ ['--skill-color' as any]: skill.hoverColor }}
    >
      {/* Glow effect background */}
      {isHovered && (
        <div
          className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${skill.glowColor} opacity-50 blur-2xl -z-10 scale-110`}
        />
      )}

      {/* Main card */}
      <div
        className="relative h-36 sm:h-56 rounded-2xl border-2 border-white/15 transition-all duration-300 flex flex-col items-center justify-center gap-4 cursor-pointer backdrop-blur-sm overflow-hidden bg-white/[0.03] group-hover:border-[var(--skill-color)] group-hover:bg-white/[0.08] group-hover:shadow-[0_0_30px_-10px_var(--skill-color)] group-hover:-translate-y-[15px] group-hover:scale-[1.02]"
      >
        {/* Icon */}
        <Icon
          size={56}
          className="w-12 h-12 sm:w-14 sm:h-14 transition-colors duration-300 text-white/70 group-hover:text-[var(--skill-color)]"
        />

        {/* Name */}
        <h3
          className="text-lg font-semibold transition-colors duration-300 text-center px-3 text-white/80 group-hover:text-[var(--skill-color)]"
        >
          {skill.name}
        </h3>
      </div>

      {/* Hover Tooltip */}
      {isHovered && (
        <motion.div
          className="absolute bottom-full left-1/2 mb-4 w-80 -translate-x-1/2 z-50"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.2 }}
        >
          <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/[0.10] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.68)] backdrop-blur-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-white/16 via-white/[0.06] to-white/[0.02]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(59,130,246,0.10),transparent_30%),radial-gradient(circle_at_80%_25%,rgba(251,146,60,0.09),transparent_28%),radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.06),transparent_45%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.20),rgba(255,255,255,0.05)_35%,rgba(255,255,255,0.12)_65%,rgba(255,255,255,0.05))] opacity-55 mix-blend-screen" />
            <div className="absolute -left-10 top-4 h-24 w-24 rounded-full bg-blue-500/10 blur-3xl" />
            <div className="absolute -right-8 bottom-2 h-24 w-24 rounded-full bg-orange-400/10 blur-3xl" />
            <div className="absolute inset-x-8 top-0 h-px bg-white/30" />

            <div className="relative">
              <div className="flex items-center gap-3 mb-4">
                <Icon className="text-white" size={24} />
                <h3 className="text-xl font-semibold text-white">{skill.name}</h3>
              </div>

              <p className="text-gray-200 text-sm mb-4 leading-relaxed">{skill.description}</p>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">Proficiency</span>
                  <span className="text-white font-semibold">{skill.percentage}%</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden bg-white/10 ring-1 ring-white/10">
                  <motion.div
                    className={`h-full bg-gradient-to-r ${skill.barColor} rounded-full shadow-[0_0_18px_rgba(255,255,255,0.22)]`}
                    initial={{ width: '0%' }}
                    animate={{ width: `${skill.percentage}%` }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 rotate-45 border-b border-r border-white/20 bg-white/[0.10] backdrop-blur-2xl" />
        </motion.div>
      )}
    </motion.div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/[0.02]">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-500 to-orange-500 bg-clip-text text-transparent">
          Skills
        </h2>

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {skills.map((skill) => (
            <motion.div key={skill.name} variants={itemVariants}>
              <SkillCard skill={skill} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
