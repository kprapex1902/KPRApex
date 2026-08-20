"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Code2,
  Layers,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Award,
  Rocket,
  Heart,
  Briefcase,
  Monitor,
  CheckCircle,
  HelpCircle,
  TrendingUp,
  LayoutGrid,
  Users
} from 'lucide-react';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AIAssistant } from '@/components/ui/AIAssistant';

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const services = [
    {
      icon: <Layers size={22} className="text-brand-accent" />,
      title: 'Website Development',
      desc: 'Bespoke, professional websites custom-crafted to represent your brand, highlight service values, and capture business leads.',
      deliverables: ['Custom React & Next.js builds', 'Fully responsive mobile optimization', 'SEO metadata layout standards']
    },
    {
      icon: <Code2 size={22} className="text-brand-secondary" />,
      title: 'Custom Business Websites',
      desc: 'Tailored platforms for operations that require advanced integrations, dynamic database portals, and custom functional logic.',
      deliverables: ['Secure API architecture', 'Dynamic content dashboards', 'B2B/B2C secure checkout portals']
    },
    {
      icon: <Briefcase size={22} className="text-brand-primary" />,
      title: 'Website & Digital Presence',
      desc: 'A complete, cohesive digital footprint built from the ground up, including brand styling guidelines, layouts, and copy consulting.',
      deliverables: ['Comprehensive brand style guide', 'Custom landing layouts', 'Speed optimization audits']
    }
  ];

  const portfolioProjects = [
    {
      title: 'Zenith Corporate Hub',
      category: 'Concept Project',
      desc: 'A minimalist corporate financial web architecture designed to communicate modern authority and absolute data security.',
      tags: ['Next.js', 'Tailwind CSS', 'Framer Motion']
    },
    {
      title: 'Vanguard SaaS Platform',
      category: 'Concept Project',
      desc: 'A high-converting landing dashboard layout for SaaS startups looking to visualize telemetry metrics cleanly.',
      tags: ['React', 'CSS Variables', 'Responsive Grid']
    },
    {
      title: 'Apex Creative Studio',
      category: 'Demo Project',
      desc: 'A premium portfolio template featuring smooth parallax visuals, image reveals, and fluid sitemap page transitions.',
      tags: ['Web Design', 'UI Layouts', 'CSS Physics']
    }
  ];

  const whoWeHelp = [
    { title: 'Small Businesses', desc: 'Establish a reliable online presence to attract local customers and build brand authority.' },
    { title: 'Startups & Tech', desc: 'Deploy high-fidelity product landing pages that validate product-market fit and generate leads.' },
    { title: 'Service Professionals', desc: 'Showcase portfolios, testimonials, and booking schedulers to streamline client intake.' },
    { title: 'Growing Companies', desc: 'Upgrade slow, outdated legacy frameworks to high-performance, SEO-friendly custom code.' }
  ];

  const problemSolution = [
    {
      type: 'problem',
      title: 'Common Digital Pitfalls',
      points: [
        'Outdated, generic landing templates that look AI-generated.',
        'Slow load times that drive away over 50% of mobile visitors.',
        'Confusing, cluttered layout structures with no clear calls-to-action.',
        'Fragile responsiveness that breaks on modern mobile screens.'
      ]
    },
    {
      type: 'solution',
      title: 'The KPR Apex Standard',
      points: [
        'Bespoke visual layouts designed uniquely around your business.',
        'Lightning-fast compilation speeds and optimized Core Web Vitals.',
        'Clear, deliberate sitemap hierarchies that guide visitors to inquire.',
        'Robust, fluid responsive design optimized for all viewports.'
      ]
    }
  ];

  const processSteps = [
    { step: '01', title: 'Understand', desc: 'We consult directly to learn your target audience, business goals, and visual preferences.' },
    { step: '02', title: 'Plan', desc: 'We structure the information architecture, plan page wireframes, and draft conversion paths.' },
    { step: '03', title: 'Design', desc: 'We design premium, custom layouts using atomic styling guidelines, color systems, and typography.' },
    { step: '04', title: 'Build', desc: 'We develop your responsive site using clean, optimized Next.js code with zero gimmicks.' },
    { step: '05', title: 'Launch', desc: 'We verify performance, run checklist audits, configure domain redirects, and publish the site.' }
  ];
  const faqs = [
    {
      q: "What is your onboarding process?",
      a: "We start with a technical discovery phase to draft layout components, document system capabilities, and define project details before writing any code."
    },
    {
      q: "How long does a standard build take?",
      a: "Standard full-stack web applications take between 1 to 3 months. Fast-track express delivery is supported depending on scope."
    },
    {
      q: "Do you offer code maintenance?",
      a: "Yes! We structure monthly retainer programs handling server uptime, speed optimization audits, SEO checkups, and component updates."
    }
  ];

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col overflow-x-hidden">
      <Navbar />

      <main className="flex-grow pt-[70px]">
        
        {/* HERO SECTION */}
        <section className="relative min-h-[calc(100vh-70px)] flex items-center justify-center px-6 py-16 overflow-hidden bg-bg-primary">
          <div className="grid-overlay" />
          <div className="glow-spot w-[600px] h-[600px] top-[10%] left-[5%] bg-brand-primary/5" />
          <div className="glow-spot w-[500px] h-[500px] bottom-[10%] right-[5%] bg-brand-accent/5" />

          <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10 relative">
            {/* Hero Copy */}
            <div className="space-y-6 text-left max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border-primary bg-white/3 text-text-secondary text-[0.8rem] font-semibold uppercase tracking-wider">
                <Sparkles size={12} className="text-brand-accent" />
                <span>Web Development Agency</span>
              </div>

              <h1 className="text-[2.6rem] sm:text-[3.5rem] md:text-[4rem] font-extrabold leading-[1.1] tracking-tight font-display text-text-primary">
                Professional Websites Built for <span className="text-brand-accent">Modern Businesses</span>
              </h1>

              <p className="text-[1.05rem] sm:text-[1.15rem] text-text-secondary leading-relaxed">
                KPR Apex designs and develops responsive, high-performance websites that establish a premium online presence, earn consumer trust, and grow inquiries.
              </p>

              <div className="flex gap-4 flex-wrap pt-2">
                <Link
                  href="/contact"
                  className="px-8 py-3.5 rounded-full text-[0.95rem] font-display font-bold text-white bg-gradient-to-r from-brand-accent to-brand-secondary shadow-lg shadow-brand-secondary/20 hover:scale-[1.01] transition-transform flex items-center gap-2"
                >
                  Start a Project <ArrowRight size={16} />
                </Link>
                <Link
                  href="#portfolio"
                  className="px-8 py-3.5 rounded-full text-[0.95rem] font-display font-semibold text-text-primary border border-border-primary hover:bg-border-primary/40 transition-colors"
                >
                  View Our Work
                </Link>
              </div>
            </div>

            {/* Hero Visual Mockup */}
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-full relative rounded-xl border border-border-primary bg-bg-secondary/60 shadow-2xl p-1"
              >
                {/* Mock Browser Header */}
                <div className="bg-bg-card px-4 py-2.5 border-b border-border-primary/50 flex items-center gap-2 rounded-t-lg">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
                  <div className="bg-bg-primary/80 text-text-muted text-[0.68rem] px-6 py-0.5 rounded-md mx-auto truncate max-w-xs font-mono select-none">
                    kprapex.com/project-preview
                  </div>
                </div>

                {/* Mock Page Content */}
                <div className="bg-bg-primary p-6 rounded-b-lg space-y-4">
                  <div className="flex justify-between items-center border-b border-border-primary/30 pb-4">
                    <div className="h-5 w-24 bg-brand-primary/20 rounded-md" />
                    <div className="flex gap-2">
                      <div className="h-3 w-10 bg-text-muted/15 rounded" />
                      <div className="h-3 w-10 bg-text-muted/15 rounded" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="h-6 w-3/4 bg-text-primary/10 rounded-md" />
                    <div className="h-4 w-1/2 bg-text-muted/10 rounded-md" />
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="h-32 bg-bg-secondary border border-border-primary/50 rounded-xl p-3 flex flex-col justify-between">
                      <div className="w-8 h-8 rounded bg-brand-accent/15" />
                      <div className="h-3 w-3/4 bg-text-muted/10 rounded" />
                    </div>
                    <div className="h-32 bg-bg-secondary border border-border-primary/50 rounded-xl p-3 flex flex-col justify-between">
                      <div className="w-8 h-8 rounded bg-brand-secondary/15" />
                      <div className="h-3 w-3/4 bg-text-muted/10 rounded" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* INTRO / WHAT WE DO */}
        <section className="py-24 px-6 bg-bg-secondary/40 border-y border-border-primary">
          <div className="max-w-[800px] mx-auto text-center space-y-6">
            <span className="px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-[0.85rem] font-semibold uppercase tracking-wider">Our Purpose</span>
            <h2 className="text-[2.2rem] md:text-[2.8rem] font-bold font-display leading-tight text-text-primary">
              We turn business ideas into professional digital experiences.
            </h2>
            <p className="text-[1.05rem] text-text-secondary leading-relaxed max-w-2xl mx-auto">
              Our studio designs and engineers responsive, custom-crafted sites built on high-performance frameworks. We focus on modern layouts, clean typographic hierarchy, and intuitive information architecture that helps your business stand out and close deals.
            </p>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section className="py-24 px-6 max-w-[1100px] mx-auto" id="services">
          <div className="text-center mb-16">
            <span className="px-4 py-1.5 rounded-full bg-brand-accent/10 text-brand-accent text-[0.85rem] font-semibold uppercase tracking-wider">Services</span>
            <h2 className="text-[2.2rem] md:text-[2.6rem] font-bold mt-4 font-display">
              Bespoke Web Solutions
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto mt-2">
              Clean website packages built around your specific business goals, optimized for all screens and speed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="glass-panel p-8 rounded-3xl border border-border-primary bg-bg-card/20 hover:bg-bg-card/45 hover:scale-[1.01] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-brand-primary/10 flex items-center justify-center mb-6">
                    {service.icon}
                  </div>
                  <h3 className="text-[1.25rem] font-bold mb-3 font-display text-text-primary">
                    {service.title}
                  </h3>
                  <p className="text-text-secondary text-[0.9rem] leading-relaxed mb-6">
                    {service.desc}
                  </p>

                  <div className="border-t border-border-primary/50 pt-4 mb-6">
                    <div className="text-[0.78rem] text-text-muted uppercase tracking-wider font-bold mb-2.5">What is included:</div>
                    <ul className="space-y-2">
                      {service.deliverables.map((item, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2 text-[0.82rem] text-text-secondary">
                          <CheckCircle2 size={12} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="w-full py-3 rounded-xl bg-bg-secondary hover:bg-border-primary text-center font-semibold text-[0.85rem] border border-border-primary transition-colors flex items-center justify-center gap-1.5"
                >
                  Inquire Now <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* PROBLEM -> SOLUTION SECTION */}
        <section className="py-24 px-6 bg-bg-secondary/40 border-y border-border-primary">
          <div className="max-w-[1000px] mx-auto">
            <div className="text-center mb-16">
              <span className="px-4 py-1.5 rounded-full bg-brand-secondary/10 text-brand-secondary text-[0.85rem] font-semibold uppercase tracking-wider">The Standard</span>
              <h2 className="text-[2.2rem] md:text-[2.6rem] font-bold mt-4 font-display">
                Engineered for Results
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {problemSolution.map((side, sIdx) => {
                const isProblem = side.type === 'problem';
                return (
                  <div
                    key={sIdx}
                    className={`p-8 rounded-3xl border bg-bg-card/20 ${
                      isProblem ? 'border-red-500/10' : 'border-emerald-500/10'
                    }`}
                  >
                    <h3 className={`text-[1.2rem] font-bold mb-6 font-display flex items-center gap-2 ${
                      isProblem ? 'text-red-400' : 'text-emerald-400'
                    }`}>
                      <span className="w-2 h-2 rounded-full currentColor" />
                      {side.title}
                    </h3>
                    
                    <ul className="space-y-4">
                      {side.points.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-3 text-[0.9rem] text-text-secondary leading-relaxed">
                          <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                            isProblem ? 'bg-red-500/50' : 'bg-emerald-500/50'
                          }`} />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* VISUAL SHOWCASE / SELECTED WORK */}
        <section className="py-24 px-6 max-w-[1100px] mx-auto" id="portfolio">
          <div className="text-center mb-16">
            <span className="px-4 py-1.5 rounded-full bg-brand-accent/10 text-brand-accent text-[0.85rem] font-semibold uppercase tracking-wider">Portfolio</span>
            <h2 className="text-[2.2rem] md:text-[2.6rem] font-bold mt-4 font-display">
              Selected Work
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto mt-2 text-[0.95rem]">
              Explore details of our responsive web layouts and interface prototypes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {portfolioProjects.map((project, idx) => (
              <div
                key={idx}
                className="glass-panel rounded-3xl border border-border-primary bg-bg-card/25 overflow-hidden flex flex-col justify-between group hover:border-brand-accent/40 transition-colors"
              >
                {/* Visual browser frame */}
                <div className="bg-bg-secondary p-3 border-b border-border-primary/50 flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-border-strong" />
                  <div className="w-2 h-2 rounded-full bg-border-strong" />
                  <div className="w-2 h-2 rounded-full bg-border-strong" />
                  <span className="text-[0.62rem] text-text-muted font-mono ml-4 select-none">preview://{project.title.toLowerCase().replace(/ /g, '-')}</span>
                </div>
                
                <div className="p-6 space-y-4 flex-grow">
                  <div className="inline-block text-[0.7rem] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-brand-primary/10 border border-brand-primary/20 text-brand-accent">
                    {project.category}
                  </div>
                  
                  <h3 className="text-[1.25rem] font-bold font-display text-text-primary group-hover:text-brand-accent transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-text-secondary text-[0.88rem] leading-relaxed">
                    {project.desc}
                  </p>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[0.68rem] px-2.5 py-0.5 rounded bg-bg-secondary border border-border-primary text-text-muted font-mono">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <Link
                    href="/contact"
                    className="text-[0.85rem] font-semibold text-brand-accent hover:text-brand-secondary flex items-center gap-1 hover:translate-x-0.5 transition-all"
                  >
                    Discuss similar project <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* WHO WE HELP */}
        <section className="py-24 px-6 bg-bg-secondary/40 border-y border-border-primary">
          <div className="max-w-[1100px] mx-auto">
            <div className="text-center mb-16">
              <span className="px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-[0.85rem] font-semibold uppercase tracking-wider">Clients</span>
              <h2 className="text-[2.2rem] md:text-[2.6rem] font-bold mt-4 font-display">
                Who We Help
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {whoWeHelp.map((item, idx) => (
                <div key={idx} className="glass-panel p-6 rounded-2xl border border-border-primary bg-bg-card/25 space-y-3">
                  <h3 className="font-display font-bold text-[1.1rem] text-text-primary">{item.title}</h3>
                  <p className="text-[0.85rem] text-text-secondary leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW WE WORK (PROCESS) */}
        <section className="py-24 px-6 max-w-[900px] mx-auto">
          <div className="text-center mb-16">
            <span className="px-4 py-1.5 rounded-full bg-brand-secondary/10 text-brand-secondary text-[0.85rem] font-semibold uppercase tracking-wider">Workflow</span>
            <h2 className="text-[2.2rem] md:text-[2.6rem] font-bold mt-4 font-display">
              How We Work
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto mt-2 text-[0.95rem]">
              A simple, organized process designed to keep your project on track and transparent.
            </p>
          </div>

          <div className="relative pl-8 border-l border-brand-accent/30 space-y-12">
            {processSteps.map((item, idx) => (
              <div key={idx} className="relative">
                <div className="absolute left-[-40px] top-1.5 w-6 h-6 rounded-full bg-bg-secondary border-2 border-brand-accent flex items-center justify-center text-[0.7rem] font-bold text-brand-accent shadow-[0_0_10px_rgba(6,182,212,0.2)] z-10" />
                <div className="flex gap-6">
                  <span className="text-[1.6rem] font-extrabold font-display text-brand-secondary leading-none">{item.step}</span>
                  <div>
                    <h3 className="text-[1.15rem] font-bold mb-1.5 font-display text-text-primary">{item.title}</h3>
                    <p className="text-text-secondary text-[0.88rem] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* WHY KPR APEX */}
        <section className="py-24 px-6 bg-bg-secondary/40 border-y border-border-primary">
          <div className="max-w-[850px] mx-auto">
            <div className="text-center mb-16">
              <span className="px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-[0.85rem] font-semibold uppercase tracking-wider">About Us</span>
              <h2 className="text-[2.2rem] md:text-[2.6rem] font-bold mt-4 font-display">
                Why KPR Apex
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { title: 'Business-Focused Design', desc: 'We build layouts designed specifically around your target clients, ensuring clear conversion funnels and legible text layouts.' },
                { title: 'Bespoke Custom Code', desc: 'No bloated web templates. We write clean, high-performance, and scalable Next.js code tailored to your exact specifications.' },
                { title: 'Direct, Clear Communication', desc: 'We communicate in simple business terms. No confusing technical jargon. We provide routine scoping updates and launch timelines.' },
                { title: 'Attention to Detail', desc: 'From mobile spacing to loading behavior and alt texts, we audit every component to ensure premium design standards.' }
              ].map((reason, idx) => (
                <div key={idx} className="glass-panel p-6 rounded-2xl border border-border-primary bg-bg-card/25 space-y-2">
                  <h3 className="font-display font-bold text-[1.1rem] text-text-primary flex items-center gap-2">
                    <CheckCircle size={16} className="text-brand-accent" />
                    {reason.title}
                  </h3>
                  <p className="text-[0.88rem] text-text-secondary leading-relaxed">{reason.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ ACCORDION SECTION */}
        <section className="py-24 px-6 max-w-[700px] mx-auto">
          <h2 className="text-[2.2rem] font-bold mb-10 text-center font-display">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className="glass-panel rounded-xl overflow-hidden border border-border-primary bg-bg-card/30 transition-all duration-350"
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
        </section>

        {/* FINAL CTA */}
        <section className="py-24 px-6 text-center bg-bg-primary relative overflow-hidden">
          <div className="glow-spot w-[300px] h-[300px] bg-brand-accent/10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-[80px]" />
          <div className="max-w-2xl mx-auto relative z-10 border border-border-primary/40 bg-bg-card/15 p-12 rounded-3xl backdrop-blur-md shadow-2xl">
            <h2 className="text-[2.2rem] md:text-[2.6rem] font-bold mb-4 font-display">
              Ready to build a better online presence?
            </h2>
            <p className="text-text-secondary mb-8 max-w-md mx-auto text-[0.95rem]">
              Connect with KPR Apex today. Let us help you design and develop a professional, business-focused website.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link href="/contact" className="px-8 py-3.5 rounded-full font-display font-bold text-white bg-gradient-to-r from-brand-accent to-brand-secondary shadow-lg shadow-brand-secondary/30 hover:scale-[1.01] transition-transform">
                Start Your Project
              </Link>
              <Link href="/contact" className="px-8 py-3.5 rounded-full font-display font-semibold text-text-primary border border-border-primary hover:bg-border-primary/40 transition-colors">
                Contact KPR Apex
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
