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
  Briefcase,
  Laptop,
  CheckCircle,
  HelpCircle
} from 'lucide-react';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AIAssistant } from '@/components/ui/AIAssistant';

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const services = [
    {
      icon: <Layers size={22} className="text-brand-primary" />,
      title: 'Website Development',
      desc: 'Bespoke, professional websites custom-crafted to represent your brand, highlight service values, and capture business leads.',
      deliverables: ['Custom React & Next.js builds', 'Fully responsive mobile optimization', 'SEO metadata layout standards']
    },
    {
      icon: <Code2 size={22} className="text-brand-primary" />,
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
        
        {/* HERO SECTION - LIGHT & SPACIOUS */}
        <section className="relative py-28 md:py-36 px-6 bg-bg-primary border-b border-border-primary/50 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-70 pointer-events-none" />
          
          <div className="max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
            {/* Hero Copy */}
            <div className="space-y-6 text-left max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border-primary bg-bg-secondary text-brand-primary text-[0.8rem] font-bold uppercase tracking-wider">
                <Sparkles size={12} className="text-brand-primary" />
                <span>Web Development Agency</span>
              </div>

              <h1 className="text-[2.8rem] sm:text-[3.6rem] md:text-[4.2rem] font-extrabold leading-[1.1] tracking-tight font-display text-text-primary">
                Professional Websites Built for <span className="text-brand-primary">Modern Businesses</span>
              </h1>

              <p className="text-[1.05rem] sm:text-[1.15rem] text-text-secondary leading-relaxed">
                KPR Apex designs and develops responsive, high-performance websites that establish a premium online presence, earn consumer trust, and grow inquiries.
              </p>

              <div className="flex gap-4 flex-wrap pt-2">
                <Link
                  href="/contact"
                  className="px-8 py-3.5 rounded-lg text-[0.95rem] font-display font-bold text-white bg-brand-secondary hover:bg-brand-primary hover:shadow-lg transition-all flex items-center gap-2"
                >
                  Start a Project <ArrowRight size={16} />
                </Link>
                <Link
                  href="#portfolio"
                  className="px-8 py-3.5 rounded-lg text-[0.95rem] font-display font-bold text-brand-secondary border border-brand-secondary hover:bg-slate-50 transition-colors"
                >
                  View Our Work
                </Link>
              </div>
            </div>

            {/* Hero Visual Mockup - Bright & Clean Browser */}
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="w-full relative rounded-xl border border-border-primary bg-white shadow-xl p-1"
              >
                {/* Mock Browser Header */}
                <div className="bg-bg-secondary px-4 py-2.5 border-b border-border-primary flex items-center gap-2 rounded-t-lg">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  <div className="bg-white text-text-muted text-[0.68rem] px-6 py-0.5 rounded-md mx-auto truncate max-w-xs font-mono border border-border-primary select-none">
                    kprapex.com/project-preview
                  </div>
                </div>

                {/* Mock Page Content */}
                <div className="bg-white p-6 rounded-b-lg space-y-4">
                  <div className="flex justify-between items-center border-b border-border-primary pb-4">
                    <div className="h-5 w-24 bg-brand-primary/10 rounded-md" />
                    <div className="flex gap-2">
                      <div className="h-3 w-10 bg-slate-100 rounded" />
                      <div className="h-3 w-10 bg-slate-100 rounded" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="h-6 w-3/4 bg-slate-200 rounded-md" />
                    <div className="h-4 w-1/2 bg-slate-100 rounded-md" />
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="h-32 bg-bg-secondary border border-border-primary rounded-xl p-3 flex flex-col justify-between">
                      <div className="w-8 h-8 rounded bg-brand-primary/15" />
                      <div className="h-3 w-3/4 bg-slate-200 rounded" />
                    </div>
                    <div className="h-32 bg-bg-secondary border border-border-primary rounded-xl p-3 flex flex-col justify-between">
                      <div className="w-8 h-8 rounded bg-brand-accent/15" />
                      <div className="h-3 w-3/4 bg-slate-200 rounded" />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* INTRO / WHAT WE DO - BRIGHT WITH ACCENT */}
        <section className="py-28 px-6 bg-bg-secondary border-b border-border-primary">
          <div className="max-w-[800px] mx-auto text-center space-y-6">
            <span className="px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-[0.85rem] font-bold uppercase tracking-wider">Our Purpose</span>
            <h2 className="text-[2.2rem] md:text-[3rem] font-bold font-display leading-tight text-text-primary">
              We turn business ideas into professional digital experiences.
            </h2>
            <p className="text-[1.05rem] text-text-secondary leading-relaxed max-w-2xl mx-auto">
              Our studio designs and engineers responsive, custom-crafted sites built on high-performance frameworks. We focus on modern layouts, clean typographic hierarchy, and intuitive information architecture that helps your business stand out and close deals.
            </p>
          </div>
        </section>

        {/* SERVICES SECTION - CLEAN GRID AND CARDS */}
        <section className="py-28 px-6 max-w-[1100px] mx-auto" id="services">
          <div className="text-center mb-20">
            <span className="px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-[0.85rem] font-bold uppercase tracking-wider">Services</span>
            <h2 className="text-[2.2rem] md:text-[2.8rem] font-bold mt-4 font-display text-text-primary">
              Bespoke Web Solutions
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto mt-2 text-[0.95rem]">
              Clean website packages built around your specific business goals, optimized for all screens and speed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="glass-panel p-8 rounded-2xl border border-border-primary bg-white hover:border-brand-primary hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-brand-primary/5 border border-brand-primary/10 flex items-center justify-center mb-6 text-brand-primary">
                    {service.icon}
                  </div>
                  <h3 className="text-[1.3rem] font-bold mb-3 font-display text-text-primary">
                    {service.title}
                  </h3>
                  <p className="text-text-secondary text-[0.9rem] leading-relaxed mb-6">
                    {service.desc}
                  </p>

                  <div className="border-t border-border-primary pt-4 mb-6">
                    <div className="text-[0.78rem] text-text-muted uppercase tracking-wider font-bold mb-2.5">What is included:</div>
                    <ul className="space-y-2">
                      {service.deliverables.map((item, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2 text-[0.82rem] text-text-secondary">
                          <CheckCircle2 size={12} className="text-brand-primary mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="w-full py-3.5 rounded-lg bg-bg-secondary hover:bg-border-primary text-center font-bold text-[0.85rem] text-brand-secondary border border-border-primary transition-colors flex items-center justify-center gap-1.5"
                >
                  Inquire Now <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* PROBLEM -> SOLUTION SECTION - WHITE CARDS WITH BORDERS */}
        <section className="py-28 px-6 bg-bg-secondary border-y border-border-primary">
          <div className="max-w-[1000px] mx-auto">
            <div className="text-center mb-20">
              <span className="px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-[0.85rem] font-bold uppercase tracking-wider">The Standard</span>
              <h2 className="text-[2.2rem] md:text-[2.8rem] font-bold mt-4 font-display text-text-primary">
                Engineered for Results
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {problemSolution.map((side, sIdx) => {
                const isProblem = side.type === 'problem';
                return (
                  <div
                    key={sIdx}
                    className={`p-8 rounded-2xl border bg-white shadow-sm ${
                      isProblem ? 'border-red-200' : 'border-emerald-200'
                    }`}
                  >
                    <h3 className={`text-[1.25rem] font-bold mb-6 font-display flex items-center gap-2 ${
                      isProblem ? 'text-red-600' : 'text-emerald-600'
                    }`}>
                      <span className={`w-2.5 h-2.5 rounded-full ${isProblem ? 'bg-red-500' : 'bg-emerald-500'}`} />
                      {side.title}
                    </h3>
                    
                    <ul className="space-y-4">
                      {side.points.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-3 text-[0.9rem] text-text-secondary leading-relaxed">
                          <span className={`mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                            isProblem ? 'bg-red-400' : 'bg-emerald-400'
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

        {/* VISUAL SHOWCASE / SELECTED WORK - BRIGHT PORTFOLIO CARDS */}
        <section className="py-28 px-6 max-w-[1100px] mx-auto" id="portfolio">
          <div className="text-center mb-20">
            <span className="px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-[0.85rem] font-bold uppercase tracking-wider">Portfolio</span>
            <h2 className="text-[2.2rem] md:text-[2.8rem] font-bold mt-4 font-display text-text-primary">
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
                className="glass-panel rounded-2xl border border-border-primary bg-white overflow-hidden flex flex-col justify-between group hover:border-brand-primary hover:-translate-y-1.5 hover:shadow-lg transition-all duration-300"
              >
                {/* Visual browser frame */}
                <div className="bg-bg-secondary p-3 border-b border-border-primary flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  <div className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                  <span className="text-[0.62rem] text-text-muted font-mono ml-4 select-none">preview://{project.title.toLowerCase().replace(/ /g, '-')}</span>
                </div>
                
                <div className="p-6 space-y-4 flex-grow">
                  <div className="inline-block text-[0.7rem] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-brand-primary/10 border border-brand-primary/20 text-brand-primary">
                    {project.category}
                  </div>
                  
                  <h3 className="text-[1.3rem] font-bold font-display text-text-primary group-hover:text-brand-primary transition-colors">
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
                    className="text-[0.85rem] font-bold text-brand-secondary hover:text-brand-primary flex items-center gap-1 hover:translate-x-0.5 transition-all"
                  >
                    Discuss similar project <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* WHO WE HELP - LIGHT GRID */}
        <section className="py-28 px-6 bg-bg-secondary border-y border-border-primary">
          <div className="max-w-[1100px] mx-auto">
            <div className="text-center mb-20">
              <span className="px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-[0.85rem] font-bold uppercase tracking-wider">Clients</span>
              <h2 className="text-[2.2rem] md:text-[2.8rem] font-bold mt-4 font-display text-text-primary">
                Who We Help
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {whoWeHelp.map((item, idx) => (
                <div key={idx} className="glass-panel p-6 rounded-2xl border border-border-primary bg-white shadow-sm space-y-3">
                  <h3 className="font-display font-bold text-[1.1rem] text-text-primary">{item.title}</h3>
                  <p className="text-[0.85rem] text-text-secondary leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW WE WORK - JOURNEY PROGRESSION */}
        <section className="py-28 px-6 max-w-[900px] mx-auto">
          <div className="text-center mb-20">
            <span className="px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-[0.85rem] font-bold uppercase tracking-wider">Workflow</span>
            <h2 className="text-[2.2rem] md:text-[2.8rem] font-bold mt-4 font-display text-text-primary">
              How We Work
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto mt-2 text-[0.95rem]">
              A simple, organized process designed to keep your project on track and transparent.
            </p>
          </div>

          <div className="relative pl-8 border-l border-brand-primary/20 space-y-12">
            {processSteps.map((item, idx) => (
              <div key={idx} className="relative">
                <div className="absolute left-[-40px] top-1.5 w-6 h-6 rounded-full bg-white border-2 border-brand-primary flex items-center justify-center text-[0.7rem] font-bold text-brand-primary shadow-sm z-10" />
                <div className="flex gap-6">
                  <span className="text-[1.6rem] font-extrabold font-display text-brand-primary leading-none">{item.step}</span>
                  <div>
                    <h3 className="text-[1.15rem] font-bold mb-1.5 font-display text-text-primary">{item.title}</h3>
                    <p className="text-text-secondary text-[0.88rem] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* WHY KPR APEX - VALUE CARDS */}
        <section className="py-28 px-6 bg-bg-secondary border-y border-border-primary">
          <div className="max-w-[850px] mx-auto">
            <div className="text-center mb-20">
              <span className="px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-[0.85rem] font-bold uppercase tracking-wider">About Us</span>
              <h2 className="text-[2.2rem] md:text-[2.8rem] font-bold mt-4 font-display text-text-primary">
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
                <div key={idx} className="glass-panel p-6 rounded-2xl border border-border-primary bg-white shadow-sm space-y-2">
                  <h3 className="font-display font-bold text-[1.1rem] text-text-primary flex items-center gap-2">
                    <CheckCircle size={16} className="text-brand-primary" />
                    {reason.title}
                  </h3>
                  <p className="text-[0.88rem] text-text-secondary leading-relaxed">{reason.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ ACCORDION SECTION */}
        <section className="py-28 px-6 max-w-[700px] mx-auto">
          <h2 className="text-[2.2rem] font-bold mb-10 text-center font-display text-text-primary">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className="glass-panel rounded-xl overflow-hidden border border-border-primary bg-white transition-all duration-300"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full p-5 text-left flex justify-between items-center cursor-pointer font-bold text-text-primary text-[0.95rem] hover:bg-slate-50"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      className={`text-text-muted transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-primary' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-[0.88rem] text-text-secondary leading-relaxed border-t border-border-primary/50 bg-bg-secondary">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* FINAL CTA - ELEGANT DEEP NAVY CONTAINER */}
        <section className="py-28 px-6 text-center bg-bg-primary relative overflow-hidden">
          <div className="max-w-2xl mx-auto relative z-10 border border-border-primary bg-bg-secondary p-12 rounded-3xl shadow-lg">
            <h2 className="text-[2.2rem] md:text-[2.8rem] font-bold mb-4 font-display text-text-primary">
              Ready to build a better online presence?
            </h2>
            <p className="text-text-secondary mb-8 max-w-md mx-auto text-[0.95rem]">
              Connect with KPR Apex today. Let us help you design and develop a professional, business-focused website.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link href="/contact" className="px-8 py-3.5 rounded-lg font-display font-bold text-white bg-brand-secondary hover:bg-brand-primary hover:shadow transition-all">
                Start Your Project
              </Link>
              <Link href="/contact" className="px-8 py-3.5 rounded-lg font-display font-bold text-brand-secondary border border-brand-secondary hover:bg-slate-50 transition-colors">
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
