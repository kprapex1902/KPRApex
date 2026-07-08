"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Star, Clock } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AIAssistant } from '@/components/ui/AIAssistant';

interface Project {
  title: string;
  category: 'business' | 'portfolio' | 'dashboard' | 'ai';
  desc: string;
  tags: string[];
  metric: string;
  duration: string;
  imageGrad: string;
}

export default function Portfolio() {
  const [filter, setFilter] = useState<'all' | 'business' | 'portfolio' | 'dashboard' | 'ai'>('all');

  const projects: Project[] = [
    {
      title: 'Apex Enterprise Portal',
      category: 'dashboard',
      desc: 'Collaborative real-time logistics dashboard portal connecting global warehouses with websockets and secure serverless layers.',
      tags: ['Next.js 15', 'TypeScript', 'Tailwind', 'Recharts'],
      metric: 'Lighthouse Score: 99/100',
      duration: '7 weeks',
      imageGrad: 'from-blue-500/20 to-purple-500/10'
    },
    {
      title: 'Veridia Healthcare Engine',
      category: 'ai',
      desc: 'AI diagnostics engine capable of summarizing diagnostics reports and suggesting patient timelines using fine-tuned model agents.',
      tags: ['Python', 'FastAPI', 'Vector Search', 'React'],
      metric: 'Diagnostics rate: 94.2%',
      duration: '9 weeks',
      imageGrad: 'from-purple-500/20 to-cyan-500/10'
    },
    {
      title: 'Aurora E-Commerce Core',
      category: 'business',
      desc: 'Sleek luxury shopping site for international apparel featuring interactive canvas scroll behaviors and fast product search routing.',
      tags: ['Next.js', 'PostgreSQL', 'Stripe API', 'Framer Motion'],
      metric: 'Cart conversions: +38.6%',
      duration: '6 weeks',
      imageGrad: 'from-cyan-500/20 to-emerald-500/10'
    },
    {
      title: 'Aura Agency Portfolio',
      category: 'portfolio',
      desc: 'High-performance interactive photography portfolio with lazy loaded WebP assets, micro-interactions, and visual dark overlays.',
      tags: ['React', 'Vite', 'Tailwind CSS', 'PostCSS'],
      metric: 'CLS layout shift: 0.00',
      duration: '3 weeks',
      imageGrad: 'from-emerald-500/20 to-blue-500/10'
    }
  ];

  const filteredProjects = projects.filter(
    (p) => filter === 'all' || p.category === filter
  );

  const filters = [
    { value: 'all', label: 'ALL' },
    { value: 'business', label: 'BUSINESS' },
    { value: 'portfolio', label: 'PORTFOLIOS' },
    { value: 'dashboard', label: 'DASHBOARDS' },
    { value: 'ai', label: 'AI PROJECTS' }
  ] as const;

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col">
      <Navbar />

      <main className="flex-grow pt-[70px] pb-20">
        {/* Header */}
        <section className="py-20 px-6 text-center max-w-3xl mx-auto">
          <span className="px-4 py-1.5 rounded-full bg-brand-secondary/10 text-brand-secondary text-[0.85rem] font-semibold tracking-wider uppercase">Case Studies</span>
          <h1 className="text-[2.6rem] sm:text-[3.5rem] font-extrabold mt-4 mb-6 font-display leading-tight">
            Our Digital <span className="bg-gradient-to-r from-brand-accent to-brand-primary bg-clip-text text-transparent">Headquarters Releases</span>
          </h1>
          <p className="text-text-secondary text-[1.05rem] leading-relaxed">
            Verify our engineering precision. Review direct Lighthouse diagnostics, conversion metrics, and visual components below.
          </p>
        </section>

        {/* Filter buttons */}
        <section className="px-6 mb-12 flex justify-center">
          <div className="flex flex-wrap gap-2 bg-bg-secondary p-1.5 rounded-[26px] border border-border-primary">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`px-5 py-2.5 rounded-full text-[0.8rem] font-display font-semibold cursor-pointer transition-all duration-200 ${
                  filter === f.value
                    ? 'bg-gradient-to-r from-brand-accent to-brand-secondary text-white shadow-md'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </section>

        {/* Grid Case Studies */}
        <section className="px-6 max-w-[1100px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  key={project.title}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className="glass-panel rounded-3xl overflow-hidden border border-border-primary bg-bg-card/35 flex flex-col"
                >
                  {/* Decorative visual block */}
                  <div className={`h-[220px] bg-gradient-to-br ${project.imageGrad} border-b border-border-primary flex items-center justify-center p-6 relative`}>
                    <div className="bg-black/35 backdrop-blur-md border border-white/10 px-5 py-3 rounded-2xl flex items-center gap-2 text-[0.88rem] font-semibold text-text-primary">
                      <Star size={14} className="text-brand-accent fill-brand-accent" />
                      <span>{project.metric}</span>
                    </div>
                    <div className="absolute bottom-4 right-4 flex items-center gap-1.5 bg-bg-primary/80 border border-border-primary px-3 py-1.5 rounded-lg text-[0.75rem] text-text-secondary">
                      <Clock size={12} />
                      <span>{project.duration} timeline</span>
                    </div>
                  </div>

                  {/* Content block */}
                  <div className="p-6 flex-grow flex flex-col gap-6">
                    <div>
                      <h2 className="text-[1.3rem] font-bold font-display text-text-primary mb-2">{project.title}</h2>
                      <p className="text-text-secondary text-[0.88rem] leading-relaxed">{project.desc}</p>
                    </div>

                    <div className="mt-auto">
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.tags.map((t) => (
                          <span key={t} className="text-[0.72rem] px-2.5 py-1 rounded bg-bg-secondary border border-border-primary text-text-secondary font-medium">
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex gap-3">
                        <a
                          href="https://github.com"
                          target="_blank"
                          rel="noreferrer"
                          className="flex-grow py-3 rounded-xl border border-border-primary hover:bg-border-primary text-[0.85rem] font-semibold text-center text-text-primary transition-colors flex items-center justify-center gap-1.5"
                        >
                          Code Repository
                        </a>
                        <a
                          href="https://google.com"
                          target="_blank"
                          rel="noreferrer"
                          className="flex-grow py-3 rounded-xl bg-gradient-to-r from-brand-accent to-brand-secondary text-[0.85rem] font-semibold text-center text-white transition-all hover:scale-[1.02] flex items-center justify-center gap-1.5"
                        >
                          Live Product Demo <ArrowUpRight size={14} />
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </section>
      </main>

      <Footer />
      <AIAssistant />
    </div>
  );
}
