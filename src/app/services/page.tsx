"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Laptop, Code2, Briefcase, BarChart, Brain, Database } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AIAssistant } from '@/components/ui/AIAssistant';

interface ServiceConfig {
  id: string;
  name: string;
  price: number;
  hours: number;
}

export default function Services() {
  const [services, setServices] = useState<ServiceConfig[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPricing = async () => {
      try {
        const res = await fetch('/api/plans');
        if (res.ok) {
          const data = await res.json();
          setServices(data.services || []);
        }
      } catch (err) {
        console.error('Failed to fetch services list:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPricing();
  }, []);

  // Mapping icons and description parameters for the 6 services
  const getServiceMetadata = (id: string) => {
    switch (id) {
      case 'frontend':
        return {
          icon: <Laptop size={24} />,
          desc: 'High-end responsive client interfaces and standard frontend platforms. Fast, SEO-optimized, and interactive.',
          deliverables: ['Responsive HTML/CSS/React structure', 'SEO meta-tag optimization', 'Fast load caches', 'Bespoke micro-interactions']
        };
      case 'fullstack':
        return {
          icon: <Code2 size={24} />,
          desc: ' B2B/B2C systems with active database architectures, security configurations, dynamic APIs, and client dashboards.',
          deliverables: ['Custom REST/GraphQL APIs', 'SQL/NoSQL secure integration', 'User auth session handling', 'Cloud scalable backend deployment']
        };
      case 'presentations':
        return {
          icon: <Briefcase size={24} />,
          desc: 'Premium interactive digital slides, branding structures, and visually compelling product decks designed to close deals.',
          deliverables: ['Interactive design slides', 'Custom branding stylesheets', 'High-quality asset formats', 'Responsive presentation frameworks']
        };
      case 'dashboard':
        return {
          icon: <BarChart size={24} />,
          desc: 'Interactive analytical tracking panels, telemetric logging consoles, and customized graphs to audit business metrics.',
          deliverables: ['SVG charts with Recharts', 'CSV/PDF client download capabilities', 'Telemetry console log streams', 'Dynamic real-time sync systems']
        };
      case 'aiml':
        return {
          icon: <Brain size={24} />,
          desc: 'Implement NLP algorithms, conversational LLM chatbots, automated cognitive workflows, and text generators.',
          deliverables: ['RAG vector databases search', 'Dynamic prompt optimizations', 'LLM callback integrations', 'Cognitive automation scripts']
        };
      case 'datascience':
        return {
          icon: <Database size={24} />,
          desc: 'Extract statistical insights, execute data cleaning, train predictive models, and structure analytical pipelines.',
          deliverables: ['Statistical analytics models', 'Data cleanup workflows', 'Predictive telemetry metrics', 'Production data pipes']
        };
      default:
        return {
          icon: <Laptop size={24} />,
          desc: 'Bespoke agency engineering scoping services custom built to resolve operations.',
          deliverables: ['Custom scoping checklist', 'Fast engineering response', 'Professional consultation', 'Bespoke asset templates']
        };
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col">
      <Navbar />

      <main className="flex-grow pt-[70px] pb-20">
        {/* Header */}
        <section className="py-20 px-6 text-center max-w-3xl mx-auto">
          <span className="px-4 py-1.5 rounded-full bg-brand-accent/10 text-brand-accent text-[0.85rem] font-semibold tracking-wider uppercase">Our Capabilities</span>
          <h1 className="text-[2.6rem] sm:text-[3.5rem] font-extrabold mt-4 mb-6 font-display leading-tight">
            Bespoke <span className="bg-gradient-to-r from-brand-accent to-brand-secondary bg-clip-text text-transparent">Engineering Solutions</span>
          </h1>
          <p className="text-text-secondary text-[1.05rem] leading-relaxed">
            We build state-of-the-art frameworks. KPR Apex designs premium digital products and data services mapped directly to custom specifications.
          </p>
        </section>

        {loading ? (
          <div className="text-center py-20 text-text-muted">
            <div className="w-10 h-10 border-4 border-brand-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="font-medium text-[0.9rem]">Loading capability matrices...</p>
          </div>
        ) : (
          /* Detailed cards list */
          <section className="px-6 max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => {
              const meta = getServiceMetadata(service.id);
              return (
                <div
                  key={service.id}
                  className="glass-panel p-8 rounded-3xl border border-border-primary bg-bg-card/35 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center text-brand-accent border border-border-primary">
                        {meta.icon}
                      </div>
                      <div className="text-right">
                        <div className="font-display font-bold text-text-primary text-[1.2rem]">
                          ₹{service.price.toLocaleString()}
                        </div>
                        <div className="text-[0.75rem] text-text-muted mt-0.5">~{service.hours} hrs build effort</div>
                      </div>
                    </div>

                    <h2 className="text-[1.4rem] font-bold mb-3 font-display text-text-primary">{service.name}</h2>
                    <p className="text-text-secondary text-[0.9rem] leading-relaxed mb-6">{meta.desc}</p>
                    
                    <div className="border-t border-border-primary/50 pt-4 mb-6">
                      <div className="text-[0.8rem] text-text-muted mb-3 uppercase tracking-wider font-bold">Key Deliverables:</div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {meta.deliverables.map((del, dIdx) => (
                          <div key={dIdx} className="flex items-center gap-2 text-[0.8rem] text-text-secondary">
                            <CheckCircle2 size={12} className="text-emerald-500 flex-shrink-0" />
                            <span>{del}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <Link
                    href="/contact"
                    className="px-5 py-3 rounded-xl bg-bg-secondary hover:bg-border-primary text-center font-semibold text-[0.9rem] flex items-center justify-center gap-2 border border-border-primary transition-colors"
                  >
                    Estimate this build <ArrowRight size={14} />
                  </Link>
                </div>
              );
            })}
          </section>
        )}

        {/* Dynamic CTA */}
        <section className="mt-20 px-6 py-16 text-center max-w-[1000px] mx-auto relative overflow-hidden rounded-3xl border border-border-primary bg-bg-secondary/40">
          <div className="relative z-10">
            <h2 className="text-[1.8rem] sm:text-[2.2rem] font-bold mb-4 font-display">Need a custom feature blueprint?</h2>
            <p className="text-text-secondary max-w-lg mx-auto mb-8 text-[0.95rem]">
              We integrate custom systems, data dashboard monitors, slides, and predictive AI pipelines. Calculate metrics immediately.
            </p>
            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-full font-display font-bold text-white bg-gradient-to-r from-brand-accent to-brand-secondary shadow-lg shadow-brand-secondary/30"
            >
              Interactive Project Estimator
            </Link>
          </div>
        </section>
      </main>

      <Footer />
      <AIAssistant />
    </div>
  );
}
