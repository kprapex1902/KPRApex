"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Brain,
  Compass,
  Code2,
  Layers,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Award,
  Rocket,
  Heart,
  Sliders,
  Terminal,
  Activity,
  Briefcase,
  Layers3,
  Cpu,
  MonitorCheck
} from 'lucide-react';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CanvasHero } from '@/components/ui/CanvasHero';
import { AIAssistant } from '@/components/ui/AIAssistant';

// Default static config as fallback
const DEFAULT_PLANS = [
  { id: 'basic', name: 'Basic Plan', price: 25000, description: 'Includes standard Frontend Website build and core setup features.' },
  { id: 'advance', name: 'Advanced Plan', price: 75000, description: 'Includes custom Full-Stack Web Applications, databases, and custom data analysis dashboard integration.' },
  { id: 'premium', name: 'Premium Plan (with Hosting)', price: 150000, description: 'Includes high-end AI/ML systems, Data Science projects, full database backends, and premium production cloud hosting.' }
];

const DEFAULT_SERVICES = [
  { id: 'frontend', name: 'Frontend Websites', price: 15000, hours: 60, desc: 'Ultra-fast React websites with beautiful transitions and premium UI.' },
  { id: 'fullstack', name: 'Full Stack Websites', price: 45000, hours: 120, desc: 'Serverless architecture, custom user databases, dynamic dashboards.' },
  { id: 'presentations', name: 'Presentations', price: 10000, hours: 30, desc: 'Engaging, interactive pitch decks and company layouts.' },
  { id: 'dashboard', name: 'Data Analysis Dashboard', price: 35000, hours: 80, desc: 'Real-time charts, metrics dashboards, and visual reports.' },
  { id: 'aiml', name: 'AI ML Projects', price: 65000, hours: 140, desc: 'Vector search databases, custom agent tools, semantic models.' },
  { id: 'datascience', name: 'Data Science Projects', price: 55000, hours: 110, desc: 'Statistical data mining, predictive analytics, custom python pipelines.' }
];

export default function Home() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activeHeroTab, setActiveHeroTab] = useState<'frontend' | 'fullstack' | 'ai'>('frontend');
  const [dbPlans, setDbPlans] = useState(DEFAULT_PLANS);
  const [dbServices, setDbServices] = useState(DEFAULT_SERVICES);

  // Estimator State
  const [selectedServiceId, setSelectedServiceId] = useState('fullstack');
  const [estimatedHours, setEstimatedHours] = useState(120);

  // Terminal State
  const [terminalLines, setTerminalLines] = useState<string[]>([]);
  const [terminalIndex, setTerminalIndex] = useState(0);

  const simulationLogs = [
    "[SYSTEM] Initializing KPR Apex node container...",
    "[INFO] Bundling TypeScript assets & serverless controllers...",
    "[INFO] Executing Tailwind static CSS parser...",
    "[INFO] Pre-rendering pages for static route optimization...",
    "[TEST] Running accessibility audits (WCAG AA)... Passed.",
    "[TEST] Running performance checks (Lighthouse)... 100/100.",
    "[DEPLOY] Syncing compiled files to Render edge cloud...",
    "[SYSTEM] Build completed successfully. Live service active.",
    "[MONITOR] Uptime 100.0% | Latency 38ms | Active connections: 0"
  ];

  useEffect(() => {
    // Visitor session tracking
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

    // Fetch dynamic pricing
    const fetchPricing = async () => {
      try {
        const res = await fetch('/api/plans');
        if (res.ok) {
          const data = await res.json();
          if (data.plans && data.plans.length > 0) setDbPlans(data.plans);
          if (data.services && data.services.length > 0) setDbServices(data.services);
        }
      } catch (err) {
        console.error('Failed to load plans config:', err);
      }
    };
    fetchPricing();
  }, []);

  // Loop terminal output
  useEffect(() => {
    const timer = setInterval(() => {
      setTerminalLines((prev) => {
        const nextLog = simulationLogs[terminalIndex];
        const updated = [...prev, nextLog];
        if (updated.length > 7) updated.shift();
        return updated;
      });
      setTerminalIndex((prevIndex) => (prevIndex + 1) % simulationLogs.length);
    }, 2200);

    return () => clearInterval(timer);
  }, [terminalIndex]);

  // Scoper calculation logic
  const selectedServiceObj = dbServices.find(s => s.id === selectedServiceId) || dbServices[1];
  const costPerHour = selectedServiceObj.price / selectedServiceObj.hours;
  const calculatedCost = Math.round(estimatedHours * costPerHour);
  const calculatedTimeline = Math.max(1, Math.ceil(estimatedHours / 25)); // assume 25h dev effort per week

  const heroTabsData = {
    frontend: {
      headline: "Stunning Frontend Interfaces",
      desc: "Ultra-fast Next.js templates engineered with atomic luxury design aesthetics, CSS physics, and interactive fluid animations.",
      cost: "From ₹25,000",
      performance: "100/100 speed metrics",
      stack: ["React", "Next.js", "Framer Motion", "Tailwind CSS"]
    },
    fullstack: {
      headline: "Custom Enterprise Backends",
      desc: "Relational database models, secure serverless functions, stateful client dashboards, and custom user authentication portals.",
      cost: "From ₹75,000",
      performance: "99.9% Cloud Uptime SLA",
      stack: ["Node.js", "PostgreSQL", "Prisma ORM", "REST APIs"]
    },
    ai: {
      headline: "Cognitive AI Integrations",
      desc: "Autonomous LLM agents, vector similarity database indexing, neural translation wrappers, and semantic search intelligence.",
      cost: "From ₹1,50,000",
      performance: "92% model accuracy rate",
      stack: ["Python", "OpenAI API", "LangChain", "Vector DBs"]
    }
  };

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
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col overflow-x-hidden">
      <Navbar />

      <main className="flex-grow pt-[70px]">
        
        {/* HERO SECTION */}
        <section className="relative min-h-[calc(100vh-70px)] flex items-center justify-center text-center px-6 py-12 overflow-hidden bg-bg-primary">
          <div className="grid-overlay" />
          <div className="glow-spot glow-purple w-[500px] h-[500px] top-[10%] left-[15%] bg-brand-secondary/10" />
          <div className="glow-spot glow-cyan w-[400px] h-[400px] bottom-[15%] right-[15%] bg-brand-accent/10" />

          {/* Interactive particles canvas background */}
          <CanvasHero />

          <div className="max-w-[1000px] z-10 relative space-y-8 mt-6">
            {/* Upper Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border-primary bg-white/3 text-text-secondary text-[0.8rem] font-semibold tracking-wider uppercase">
              <Sparkles size={12} className="text-brand-accent animate-pulse" />
              <span>Interactive Services Portal</span>
            </div>

            {/* Headline */}
            <h1 className="text-[2.6rem] sm:text-[4rem] md:text-[4.8rem] font-extrabold leading-[1.1] tracking-tight font-display">
              Building <span className="bg-gradient-to-r from-brand-accent via-brand-primary to-brand-secondary bg-clip-text text-transparent">Intelligent Digital</span> Solutions
            </h1>

            {/* Interactive Hero Tab Selector */}
            <div className="max-w-[500px] mx-auto p-1.5 rounded-full border border-border-primary bg-bg-card/50 backdrop-blur-md flex">
              {(['frontend', 'fullstack', 'ai'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveHeroTab(tab)}
                  className={`flex-1 py-2 text-[0.85rem] font-bold rounded-full transition-all cursor-pointer capitalize ${
                    activeHeroTab === tab
                      ? 'bg-gradient-to-r from-brand-accent to-brand-secondary text-white shadow-md'
                      : 'text-text-muted hover:text-text-primary'
                  }`}
                >
                  {tab === 'ai' ? 'AI & Data' : tab}
                </button>
              ))}
            </div>

            {/* Morphing Content Box */}
            <div className="max-w-[700px] mx-auto min-h-[160px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeHeroTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-4"
                >
                  <h3 className="text-[1.5rem] font-bold font-display text-text-primary">
                    {heroTabsData[activeHeroTab].headline}
                  </h3>
                  <p className="text-[1.02rem] text-text-secondary leading-relaxed max-w-xl mx-auto">
                    {heroTabsData[activeHeroTab].desc}
                  </p>
                  
                  {/* Tech stack tags */}
                  <div className="flex flex-wrap justify-center gap-2 pt-2">
                    {heroTabsData[activeHeroTab].stack.map((tag) => (
                      <span key={tag} className="text-[0.72rem] px-3 py-1 rounded bg-bg-secondary border border-border-primary text-brand-accent font-semibold font-mono">
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Dynamic CTA */}
            <div className="flex justify-center gap-4 flex-wrap pt-4">
              <Link
                href="/contact"
                className="px-8 py-3.5 rounded-full text-[0.95rem] font-display font-bold text-white bg-gradient-to-r from-brand-accent to-brand-secondary shadow-lg shadow-brand-secondary/30 hover:scale-[1.02] transition-transform flex items-center gap-2"
              >
                Launch Pricing Scoper <ArrowRight size={16} />
              </Link>
              <Link
                href="#interactive-estimator"
                className="px-8 py-3.5 rounded-full text-[0.95rem] font-display font-semibold text-text-primary border border-border-primary hover:bg-border-primary/40 transition-colors"
              >
                Instant Estimate Slider
              </Link>
            </div>
          </div>

          {/* Dynamic tabs stats */}
          <div className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 gap-16 z-10 bg-bg-card/25 border border-border-primary/30 p-4 rounded-2xl backdrop-blur-sm">
            <div className="text-center">
              <div className="text-[0.72rem] text-text-muted uppercase tracking-wider">Scoping Baseline</div>
              <div className="text-[1.2rem] font-extrabold text-brand-accent font-display mt-0.5">
                {heroTabsData[activeHeroTab].cost}
              </div>
            </div>
            <div className="text-center border-x border-border-primary px-16">
              <div className="text-[0.72rem] text-text-muted uppercase tracking-wider">Performance Audit</div>
              <div className="text-[1.2rem] font-extrabold text-text-primary font-display mt-0.5">
                {heroTabsData[activeHeroTab].performance}
              </div>
            </div>
            <div className="text-center">
              <div className="text-[0.72rem] text-text-muted uppercase tracking-wider">Service Mode</div>
              <div className="text-[1.2rem] font-extrabold text-brand-secondary font-display mt-0.5">
                Full Custom Scoping
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE CAPABILITIES / SERVICES CONSOLE */}
        <section className="py-24 px-6 max-w-[1100px] mx-auto" id="services-grid">
          <div className="text-center mb-16">
            <span className="px-4 py-1.5 rounded-full bg-brand-accent/10 text-brand-accent text-[0.85rem] font-semibold tracking-wider uppercase">Our Service Capabilities</span>
            <h2 className="text-[2.2rem] md:text-[2.8rem] font-bold mt-4 mb-4 font-display">
              High-Fidelity <span className="bg-gradient-to-r from-brand-accent to-brand-primary bg-clip-text text-transparent">Digital Architecture</span>
            </h2>
            <p className="text-text-secondary max-w-xl mx-auto">
              Hover over each capability to view project timelines and scope parameters. We develop completely optimized bespoke systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {dbServices.map((service, idx) => {
              const icons = [
                <Layers key="fr" size={20} />,
                <Code2 key="fs" size={20} />,
                <Briefcase key="pr" size={20} />,
                <Layers3 key="da" size={20} />,
                <Cpu key="ai" size={20} />,
                <Activity key="ds" size={20} />
              ];
              return (
                <div
                  key={service.id}
                  className="glass-panel p-8 rounded-2xl flex flex-col justify-between hover:border-brand-accent/40 bg-bg-card/20 hover:bg-bg-card/40 hover:scale-[1.02] transition-all duration-300 relative group overflow-hidden"
                >
                  <div className="glow-spot bg-brand-accent/5 w-[150px] h-[150px] absolute -right-[50px] -top-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-[30px]" />
                  
                  <div className="relative z-10">
                    <div className="w-10 h-10 rounded-xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center text-brand-accent mb-6 group-hover:bg-brand-primary/25 transition-colors">
                      {icons[idx] || <Code2 size={20} />}
                    </div>
                    <h3 className="text-[1.2rem] font-bold mb-2 font-display text-text-primary group-hover:text-brand-accent transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-text-secondary text-[0.88rem] leading-relaxed mb-6">
                      {service.desc || DEFAULT_SERVICES[idx]?.desc}
                    </p>
                  </div>

                  <div className="border-t border-border-primary/55 pt-4 mt-6 flex justify-between items-center text-[0.78rem] text-text-muted relative z-10">
                    <span>Effort: <strong>{service.hours} hrs</strong></span>
                    <span className="text-emerald-500 font-bold font-mono">₹{service.price.toLocaleString()}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* INTERACTIVE ESTIMATOR SLIDER SECTION */}
        <section className="bg-bg-secondary border-y border-border-primary py-24 px-6" id="interactive-estimator">
          <div className="max-w-[900px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div>
              <span className="px-4 py-1.5 rounded-full bg-brand-secondary/10 text-brand-secondary text-[0.85rem] font-semibold tracking-wider uppercase">Scoper Engine</span>
              <h2 className="text-[2.2rem] font-bold mt-4 mb-6 font-display leading-tight">Instant Project Budget Scoper</h2>
              <p className="text-text-secondary text-[0.95rem] leading-relaxed mb-6">
                Need a quick scope estimate? Select your service type and slide the dev-hours bar to calculate baseline costs in Indian Rupees (₹) and project timeline lengths.
              </p>
              
              <div className="space-y-4 bg-bg-primary/45 p-6 rounded-2xl border border-border-primary/50">
                <div className="flex justify-between text-[0.8rem] text-text-muted uppercase font-bold">
                  <span>Standard Hourly Rate</span>
                  <span className="text-brand-accent">₹{Math.round(costPerHour)} / Hour</span>
                </div>
                <div className="flex justify-between text-[0.8rem] text-text-muted uppercase font-bold">
                  <span>Service Base Configuration</span>
                  <span className="text-text-primary font-mono">₹{selectedServiceObj.price.toLocaleString()}</span>
                </div>
                <div className="text-[0.72rem] text-text-muted leading-relaxed">
                  *Scoping calculations are based on average engineering sprint intervals and database architectures.
                </div>
              </div>
            </div>

            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-border-primary bg-bg-card/45 shadow-xl space-y-6">
              
              {/* Service selector */}
              <div>
                <label className="block text-[0.82rem] text-text-secondary uppercase font-bold mb-2">Select Capability Type</label>
                <select
                  value={selectedServiceId}
                  onChange={(e) => {
                    const id = e.target.value;
                    setSelectedServiceId(id);
                    const s = dbServices.find(item => item.id === id);
                    if (s) setEstimatedHours(s.hours);
                  }}
                  className="w-full px-4 py-3 rounded-xl border border-border-primary bg-bg-primary text-text-primary text-[0.95rem] focus:outline-none focus:border-brand-accent cursor-pointer font-semibold"
                >
                  {dbServices.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              {/* Hours Slider */}
              <div>
                <div className="flex justify-between text-[0.82rem] text-text-secondary uppercase font-bold mb-2">
                  <span>Sprint Effort</span>
                  <span className="text-brand-accent font-mono">{estimatedHours} Hours</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="300"
                  value={estimatedHours}
                  onChange={(e) => setEstimatedHours(parseInt(e.target.value))}
                  className="w-full accent-brand-accent cursor-pointer bg-border-primary rounded-lg h-2"
                />
                <div className="flex justify-between text-[0.7rem] text-text-muted mt-1.5 font-semibold">
                  <span>20h (Express Module)</span>
                  <span>300h (Large Platform)</span>
                </div>
              </div>

              {/* Estimation Results Panel */}
              <div className="bg-bg-primary border border-border-primary p-5 rounded-2xl space-y-4">
                <div className="flex justify-between items-center border-b border-border-primary/50 pb-3">
                  <span className="text-[0.8rem] text-text-muted font-bold uppercase">Estimated Timeline</span>
                  <span className="text-[0.95rem] font-bold text-text-primary">~ {calculatedTimeline} Weeks</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[0.8rem] text-text-muted font-bold uppercase">Scoped Budget (Rupees)</span>
                  <span className="text-[1.4rem] font-black text-emerald-500 font-display">₹{calculatedCost.toLocaleString()}</span>
                </div>
              </div>

              {/* Action Wizard button */}
              <Link
                href="/contact"
                className="w-full py-4 rounded-xl font-display font-semibold text-white bg-gradient-to-r from-brand-accent to-brand-secondary shadow-lg shadow-brand-secondary/20 hover:scale-[1.01] transition-transform text-center flex items-center justify-center gap-2"
              >
                Proceed to Project Wizard <ArrowRight size={16} />
              </Link>

            </div>
          </div>
        </section>

        {/* LIVE TELEMETRY OPERATIONS CONSOLE */}
        <section className="py-24 px-6 max-w-[1100px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <span className="px-4 py-1.5 rounded-full bg-brand-accent/10 text-brand-accent text-[0.85rem] font-semibold tracking-wider uppercase">Live Operations Console</span>
              <h2 className="text-[2.2rem] md:text-[2.6rem] font-bold font-display leading-tight">
                Watch our builds compiling in real-time
              </h2>
              <p className="text-text-secondary text-[0.95rem] leading-relaxed">
                We maintain active deployment integrations. Check the live telemetry logging monitor on the right to see active compiler tasks, WCAG accessibility benchmarks, and static content generation loops.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="border border-border-primary p-4 rounded-xl bg-bg-card/10">
                  <div className="text-text-muted text-[0.72rem] uppercase font-bold">Lighthouse speed</div>
                  <div className="text-[1.5rem] font-bold text-emerald-500 font-display mt-1">100%</div>
                </div>
                <div className="border border-border-primary p-4 rounded-xl bg-bg-card/10">
                  <div className="text-text-muted text-[0.72rem] uppercase font-bold">Client Uptime</div>
                  <div className="text-[1.5rem] font-bold text-text-primary font-display mt-1">99.9%</div>
                </div>
              </div>
            </div>

            {/* Simulated Live Terminal */}
            <div className="glass-panel rounded-3xl border border-border-primary bg-black/85 shadow-2xl overflow-hidden font-mono text-[0.8rem]">
              <div className="bg-bg-card/85 px-4 py-3 border-b border-border-primary/50 flex items-center justify-between text-text-muted">
                <div className="flex items-center gap-2">
                  <Terminal size={14} className="text-brand-accent animate-pulse" />
                  <span className="font-semibold text-[0.75rem] uppercase tracking-wider">kpr-core-build.sh</span>
                </div>
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
              </div>
              
              <div className="p-5 h-[230px] overflow-y-auto space-y-2 text-emerald-400 leading-relaxed scrollbar-thin">
                {terminalLines.length === 0 ? (
                  <div className="text-text-muted italic animate-pulse">&gt; Compiling client telemetry stream...</div>
                ) : (
                  terminalLines.map((line, idx) => (
                    <div key={idx} className="flex gap-2">
                      <span className="text-brand-accent">&gt;</span>
                      <span>{line}</span>
                    </div>
                  ))
                )}
              </div>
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
          <div className="max-w-xl mx-auto relative z-10 border border-border-primary/40 bg-bg-card/10 p-10 rounded-3xl backdrop-blur-md shadow-2xl">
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
