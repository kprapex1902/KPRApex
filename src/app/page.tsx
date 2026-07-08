"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, Brain, Compass, Code2, Layers, ArrowRight, CheckCircle2, ChevronDown, Award, Rocket, Heart } from 'lucide-react';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CanvasHero } from '@/components/ui/CanvasHero';
import { AIAssistant } from '@/components/ui/AIAssistant';

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  useEffect(() => {
    const trackVisitor = async () => {
      try {
        const visited = sessionStorage.getItem('kpr_apex_visited');
        if (!visited) {
          await fetch('/api/visitors', { method: 'POST' });
          sessionStorage.setItem('kpr_apex_visited', 'true');
        }
      } catch (err) {
        console.error('Visitor tracking error:', err);
      }
    };
    trackVisitor();
  }, []);

  const services = [
    {
      icon: <Layers size={24} />,
      title: 'UI/UX Product Design',
      desc: 'Sleek visual layouts, user flows, and comprehensive luxury design systems built on atomic principles.',
      href: '/services'
    },
    {
      icon: <Code2 size={24} />,
      title: 'Full-Stack Web Dev',
      desc: 'High-performance applications built with Next.js and TypeScript, optimized for Core Web Vitals.',
      href: '/services'
    },
    {
      icon: <Brain size={24} />,
      title: 'AI Agent Integrations',
      desc: 'Cognitive agent automation, custom LLM fine-tuning, and semantic database integrations.',
      href: '/services'
    }
  ];

  const faqs = [
    {
      q: "What is your onboarding process?",
      a: "We start with a technical discovery phase to draft layout components, document system capabilities, and define estimated costs before writing any code."
    },
    {
      q: "How long does a standard build take?",
      a: "Standard full-stack web applications take between 1 to 3 months. Fast-track express delivery (<1 month) is supported with speed premiums."
    },
    {
      q: "Do you offer code maintenance?",
      a: "Yes! We structure monthly retainer programs handling server uptime, speed optimization audits, SEO checkups, and component updates."
    }
  ];

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col">
      <Navbar />

      <main className="flex-grow pt-[70px]">
        {/* HERO SECTION */}
        <section className="relative min-h-[calc(100vh-70px)] flex items-center justify-center text-center px-6 py-20 overflow-hidden bg-bg-primary">
          <div className="grid-overlay" />
          <div className="glow-spot glow-purple w-[500px] h-[500px] top-[10%] left-[15%] bg-brand-secondary/15" />
          <div className="glow-spot glow-cyan w-[400px] h-[400px] bottom-[15%] right-[15%] bg-brand-accent/15" />

          {/* Interactive particles canvas */}
          <CanvasHero />

          <div className="max-w-[850px] z-10 relative pointer-events-none">
            {/* Upper Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border-primary bg-white/3 text-text-secondary text-[0.8rem] font-semibold tracking-wider uppercase mb-6 pointer-events-auto">
              <Sparkles size={12} className="text-brand-accent" />
              <span>Entering the next era of digital excellence</span>
            </div>

            {/* Headline */}
            <h1 className="text-[2.6rem] sm:text-[4rem] md:text-[4.6rem] font-extrabold leading-[1.1] tracking-tight mb-6 font-display">
              Building <span className="bg-gradient-to-r from-brand-accent via-brand-primary to-brand-secondary bg-clip-text text-transparent">Intelligent Digital</span> Experiences
            </h1>

            {/* Subtext */}
            <p className="text-[1.05rem] sm:text-[1.25rem] text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
              We are an elite team of designers, engineers, and AI architects crafting luxurious digital products for startups, creators, and future-forward companies.
            </p>

            {/* CTAs */}
            <div className="flex justify-center gap-4 flex-wrap pointer-events-auto">
              <Link
                href="/contact"
                className="px-8 py-3.5 rounded-full text-[0.95rem] font-display font-bold text-white bg-gradient-to-r from-brand-accent to-brand-secondary shadow-lg shadow-brand-secondary/30 hover:scale-[1.02] transition-all duration-200 flex items-center gap-2"
              >
                Calculate Cost <ArrowRight size={16} />
              </Link>
              <Link
                href="/portfolio"
                className="px-8 py-3.5 rounded-full text-[0.95rem] font-display font-semibold text-text-primary border border-border-primary hover:bg-border-primary/40 transition-all duration-200"
              >
                View Case Studies
              </Link>
            </div>
          </div>

          {/* Core metrics bar */}
          <div className="hidden md:flex absolute bottom-10 left-1/2 -translate-x-1/2 gap-12 z-10">
            {[
              { val: '100%', label: 'SEO Success' },
              { val: '95+', label: 'Performance Score' },
              { val: '24/7', label: 'AI Assistance' },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-[1.4rem] font-extrabold text-text-primary font-display">{stat.val}</div>
                <div className="text-[0.72rem] text-text-muted uppercase tracking-wider mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* TRUST INDICATORS */}
        <section className="bg-bg-secondary border-y border-border-primary py-8 text-center px-6">
          <div className="max-w-[1100px] mx-auto flex flex-wrap justify-center items-center gap-8 md:gap-16">
            <span className="text-[0.8rem] uppercase tracking-widest text-text-muted font-bold md:mr-4">Engineered with</span>
            {['React / Next.js', 'Tailwind CSS', 'TypeScript', 'Framer Motion', 'Zustand'].map((tech) => (
              <span key={tech} className="font-display font-bold text-[1.1rem] text-text-muted/60 hover:text-text-primary transition-colors duration-200">
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* SERVICES PREVIEW SECTION */}
        <section className="py-24 px-6 max-w-[1100px] mx-auto">
          <div className="text-center mb-16">
            <span className="px-4 py-1.5 rounded-full bg-brand-accent/10 text-brand-accent text-[0.85rem] font-semibold tracking-wider uppercase">Our Capabilities</span>
            <h2 className="text-[2.2rem] md:text-[2.6rem] font-bold mt-4 mb-4 font-display">Engineered to <span className="bg-gradient-to-r from-brand-accent to-brand-primary bg-clip-text text-transparent">Scale Businesses</span></h2>
            <p className="text-text-secondary max-w-xl mx-auto">
              We mix modern luxury aesthetics with optimized serverless backend services to bring startups onto the digital sitemap.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="glass-panel p-8 rounded-2xl flex flex-col justify-between hover:scale-[1.02] bg-bg-card/30"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-brand-primary/15 flex items-center justify-center text-brand-accent border border-border-primary mb-6">
                    {service.icon}
                  </div>
                  <h3 className="text-[1.25rem] font-bold mb-3 font-display">{service.title}</h3>
                  <p className="text-text-secondary text-[0.9rem] leading-relaxed mb-6">{service.desc}</p>
                </div>
                <Link
                  href={service.href}
                  className="text-[0.85rem] font-semibold text-brand-accent flex items-center gap-1.5 hover:translate-x-1 transition-transform"
                >
                  Learn More <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-[0.95rem] font-semibold text-text-primary hover:text-brand-accent transition-colors"
            >
              Explore all 6 capability sections <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        {/* PROCESS TIMELINE */}
        <section className="bg-bg-secondary border-y border-border-primary py-24 px-6">
          <div className="max-w-[800px] mx-auto">
            <div className="text-center mb-16">
              <span className="px-4 py-1.5 rounded-full bg-brand-secondary/10 text-brand-secondary text-[0.85rem] font-semibold tracking-wider uppercase">Our Journey</span>
              <h2 className="text-[2.2rem] md:text-[2.6rem] font-bold mt-4 mb-4 font-display">Structured workflow launch</h2>
              <p className="text-text-secondary max-w-xl mx-auto">
                No surprises. We track deadlines, maintain layout standards, and keep database connections robust.
              </p>
            </div>

            <div className="relative pl-8 border-l border-brand-accent/30 space-y-12">
              {[
                { step: '01', title: 'Technical Discovery', desc: 'Sitemap drafting, capability scoping, API integrations, and database schemas.' },
                { step: '02', title: 'Design & Prototyping', desc: 'Custom visual components, color palettes, micro-interactions, and animations.' },
                { step: '03', title: 'Full-Stack Development', desc: 'Code optimization, clean TypeScript layouts, backend controllers, and dashboard hooks.' },
                { step: '04', title: 'Security Audit & Launch', desc: 'SEO diagnostics, accessibility checking, Lighthouse validations, and cloud deployment.' }
              ].map((item, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute left-[-40px] top-1.5 w-6 h-6 rounded-full bg-bg-secondary border-2 border-brand-accent flex items-center justify-center text-[0.7rem] font-bold text-brand-accent shadow-[0_0_10px_rgba(6,182,212,0.5)] z-10" />
                  <div className="flex gap-4">
                    <span className="text-[1.8rem] font-extrabold font-display text-brand-secondary leading-none">{item.step}</span>
                    <div>
                      <h3 className="text-[1.15rem] font-bold mb-1.5 font-display text-text-primary">{item.title}</h3>
                      <p className="text-text-secondary text-[0.9rem] leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE KPR APEX */}
        <section className="py-24 px-6 max-w-[1100px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="px-4 py-1.5 rounded-full bg-brand-accent/10 text-brand-accent text-[0.85rem] font-semibold tracking-wider uppercase">Brand Strategy</span>
              <h2 className="text-[2.2rem] md:text-[2.6rem] font-bold mt-4 mb-6 font-display">Uncompromising digital standards</h2>
              <p className="text-text-secondary text-[0.95rem] leading-relaxed mb-6">
                We believe websites should feel like a guided product journey rather than a generic collection of landing templates. KPR Apex builds custom platforms that load sub-seconds and convert leads instantly.
              </p>
              <div className="space-y-4">
                {[
                  { icon: <Award size={18} />, label: 'Winner-class UI Design aesthetics' },
                  { icon: <Rocket size={18} />, label: 'Lighthouse score verification exceeding 95+' },
                  { icon: <Heart size={18} />, label: 'WCAG AA Accessibility standards compliance' }
                ].map((row, i) => (
                  <div key={i} className="flex items-center gap-3 text-text-secondary font-medium">
                    <div className="text-brand-accent">{row.icon}</div>
                    <span>{row.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="glass-panel p-8 rounded-3xl border border-border-primary bg-bg-card/25 flex flex-col gap-6">
              <div className="text-[2.8rem] font-extrabold font-display text-brand-secondary leading-none">99%</div>
              <h3 className="text-[1.25rem] font-bold font-display">Client Satisfaction Matrix</h3>
              <p className="text-text-secondary text-[0.9rem] leading-relaxed">
                By building persistent dashboard platforms and offering automated chatbot assistants, KPR Apex optimizes both client admin panels and consumer experiences.
              </p>
              <Link href="/about" className="px-5 py-3 rounded-xl border border-border-primary hover:bg-border-primary text-center text-[0.9rem] font-semibold transition-colors duration-200">
                Read our Company Story
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ ACCORDION SECTION */}
        <section className="bg-bg-secondary border-t border-border-primary py-24 px-6">
          <div className="max-w-[700px] mx-auto">
            <h2 className="text-[2.2rem] font-bold mb-10 text-center font-display">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => {
                const isOpen = activeFaq === index;
                return (
                  <div
                    key={index}
                    className="glass-panel rounded-xl overflow-hidden border border-border-primary bg-bg-card/30 transition-all duration-300"
                  >
                    <button
                      onClick={() => setActiveFaq(isOpen ? null : index)}
                      className="w-full p-5 text-left flex justify-between items-center cursor-pointer font-semibold text-text-primary text-[0.95rem] hover:bg-white/2"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        size={18}
                        className={`text-text-muted transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-accent' : ''}`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 text-[0.88rem] text-text-secondary leading-relaxed border-t border-border-primary/50 bg-bg-secondary/40">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CONTACT CTA */}
        <section className="py-24 px-6 text-center bg-bg-primary relative overflow-hidden">
          <div className="glow-spot w-[300px] h-[300px] bg-brand-accent/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-[80px]" />
          <div className="max-w-xl mx-auto relative z-10">
            <h2 className="text-[2.2rem] md:text-[2.6rem] font-bold mb-4 font-display">Ready to build your solution?</h2>
            <p className="text-text-secondary mb-8">
              Explore your estimated costs dynamically or book a technical discovery call with our team.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link href="/contact" className="px-8 py-3.5 rounded-full font-display font-semibold text-white bg-gradient-to-r from-brand-accent to-brand-secondary shadow-lg shadow-brand-secondary/30">
                Calculator Wizard
              </Link>
              <Link href="/contact" className="px-8 py-3.5 rounded-full font-display font-semibold text-text-primary border border-border-primary hover:bg-border-primary/40">
                Connect Directly
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <AIAssistant />
    </div>
  );
}
