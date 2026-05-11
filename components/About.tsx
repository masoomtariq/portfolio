"use client";

import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Code, Brain, Layers } from 'lucide-react';
import { slideInFromLeft, slideInFromRight, containerVariants, itemVariants } from '@/lib/animations';

function Counter({ end, label, suffix = '' }: { end: number; label: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let current = 0;
          const increment = end / 50;
          const timer = setInterval(() => {
            current += increment;
            if (current >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, 30);
          return () => clearInterval(timer);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [end, hasAnimated]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-5xl font-bold mb-2">
        <span className="bg-gradient-to-r from-blue-500 to-orange-500 bg-clip-text text-transparent">
          {count}{suffix}
        </span>
      </div>
      <div className="text-gray-400">{label}</div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-500 to-orange-500 bg-clip-text text-transparent">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={slideInFromLeft}
          >
            <p className="text-xl text-gray-300 mb-12 leading-relaxed">
              I am a software engineer with a strong focus on backend architecture and artificial intelligence.
              I bridge the gap between complex algorithms and intuitive user experiences.
            </p>

            <div className="grid grid-cols-3 gap-8">
              <div className="group relative transition-all duration-300 transform-gpu hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_18px_50px_rgba(0,0,0,0.18)]">
                <Counter end={10} label="Projects Completed" suffix="+" />
                <div className="absolute left-0 right-0 -bottom-3 h-4 bg-black/20 blur-2xl opacity-0 group-hover:opacity-80 transition-opacity duration-300" />
              </div>
              <div className="group relative transition-all duration-300 transform-gpu hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_18px_50px_rgba(0,0,0,0.18)]">
                <Counter end={95} label="Client Accuracy" suffix="%" />
                <div className="absolute left-0 right-0 -bottom-3 h-4 bg-black/20 blur-2xl opacity-0 group-hover:opacity-80 transition-opacity duration-300" />
              </div>
              <div className="group relative transition-all duration-300 transform-gpu hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_18px_50px_rgba(0,0,0,0.18)]">
                <Counter end={1} label="Years of Experience" suffix="+" />
                <div className="absolute left-0 right-0 -bottom-3 h-4 bg-black/20 blur-2xl opacity-0 group-hover:opacity-80 transition-opacity duration-300" />
              </div>
            </div>
          </motion.div>

          <motion.div
            className="space-y-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div
              className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-blue-500/50 transition-all duration-300 transform-gpu hover:-translate-y-2 hover:scale-[1.01] hover:shadow-[0_18px_50px_rgba(59,130,246,0.06)]"
              variants={itemVariants}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                  <Code className="text-blue-500" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-white">Backend Focus</h3>
                  <p className="text-gray-400">Scalable systems</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-orange-500/50 transition-all duration-300 transform-gpu hover:-translate-y-2 hover:scale-[1.01] hover:shadow-[0_18px_50px_rgba(251,146,60,0.06)]"
              variants={itemVariants}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex items-center justify-center flex-shrink-0">
                  <Brain className="text-orange-500" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-white">AI Integration</h3>
                  <p className="text-gray-400">Generative AI</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-blue-500/50 transition-all duration-300 transform-gpu hover:-translate-y-2 hover:scale-[1.01] hover:shadow-[0_18px_50px_rgba(59,130,246,0.06)]"
              variants={itemVariants}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                  <Layers className="text-blue-500" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-white">Full Stack</h3>
                  <p className="text-gray-400">End-to-end</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
