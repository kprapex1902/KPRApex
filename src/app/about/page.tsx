import React from 'react';
import { ArrowRight, CheckCircle2, Shield, Heart, Lightbulb, Compass, Award } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AIAssistant } from '@/components/ui/AIAssistant';

export default function About() {
  const coreValues = [
    {
      icon: <Award size={20} />,
      title: 'Engineering Excellence',
      desc: 'We compile optimized React systems passing 95+ performance metrics. No sloppy code, no redundant libraries.'
    },
    {
      icon: <Lightbulb size={20} />,
      title: 'Intelligent Design',
      desc: 'Minimalist luxury layouts drawing inspiration from Apple, Stripe, and Linear. Visual focus, generous padding.'
    },
    {
      icon: <Shield size={20} />,
      title: 'Radical Transparency',
      desc: 'Estimated timeline details, clear deliverables, open Git pipelines, and client dashboard metrics.'
    }
  ];

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col">
      <Navbar />

      <main className="flex-grow pt-[70px] pb-20">
        {/* Header */}
        <section className="py-20 px-6 text-center max-w-3xl mx-auto">
          <span className="px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-[0.85rem] font-semibold tracking-wider uppercase">Our Agency</span>
          <h1 className="text-[2.6rem] sm:text-[3.5rem] font-extrabold mt-4 mb-6 font-display leading-tight">
            The Philosophy of <span className="bg-gradient-to-r from-brand-accent to-brand-secondary bg-clip-text text-transparent">KPR Apex</span>
          </h1>
          <p className="text-text-secondary text-[1.05rem] leading-relaxed">
            We are an elite squad of designers, software engineers, and AI architects. We don't build generic template sites; we build modern digital headquarters.
          </p>
        </section>

        {/* Mission / Vision grid */}
        <section className="px-6 max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <div className="glass-panel p-8 rounded-3xl border border-border-primary bg-bg-card/25">
            <h2 className="text-[1.5rem] font-bold font-display text-brand-accent mb-4">Our Mission</h2>
            <p className="text-text-secondary leading-relaxed text-[0.95rem]">
              To help startups, creators, businesses, and organizations translate complex digital goals into elegant, high-performing applications. We reduce visual friction, automate inquiries with AI chatbots, and equip founders with analytics pipelines.
            </p>
          </div>
          <div className="glass-panel p-8 rounded-3xl border border-border-primary bg-bg-card/25">
            <h2 className="text-[1.5rem] font-bold font-display text-brand-secondary mb-4">Our Vision</h2>
            <p className="text-text-secondary leading-relaxed text-[0.95rem]">
              To become the most trusted digital product company on the sitemap. We design layouts that win clients, represent millions of dollars in engineering value, and scale gracefully without requiring complete structural rewrites.
            </p>
          </div>
        </section>

        {/* Values Section */}
        <section className="bg-bg-secondary border-y border-border-primary py-24 px-6 mb-20">
          <div className="max-w-[1100px] mx-auto">
            <h2 className="text-[2.2rem] font-bold text-center mb-16 font-display">Our Core Values</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {coreValues.map((val, idx) => (
                <div key={idx} className="glass-panel p-6 rounded-2xl bg-bg-primary/50">
                  <div className="text-brand-accent mb-4">{val.icon}</div>
                  <h3 className="text-[1.2rem] font-bold mb-2.5 font-display text-text-primary">{val.title}</h3>
                  <p className="text-text-secondary text-[0.88rem] leading-relaxed">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Company Timeline */}
        <section className="px-6 max-w-[800px] mx-auto">
          <h2 className="text-[2.2rem] font-bold text-center mb-16 font-display">Company History</h2>
          
          <div className="relative pl-8 border-l border-border-primary space-y-12">
            {[
              { year: '2024', title: 'The Collective Genesis', desc: 'KPR Apex founded by elite software engineers and UI designers to build high-end product experiences.' },
              { year: '2025', title: 'Dashboard Releases', desc: 'Scaffolded persistent CRM dashboard controllers and automated AI chatbot callback systems.' },
              { year: '2026', title: 'Global Scaling', desc: 'Transitioned to Next.js 15 architectures. Now engineering digital headquarters for worldwide startups.' }
            ].map((row, i) => (
              <div key={i} className="relative">
                <div className="absolute left-[-40px] top-1 w-5 h-5 rounded-full bg-bg-primary border-2 border-brand-secondary z-10" />
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-6">
                  <span className="font-display font-extrabold text-[1.4rem] text-brand-secondary leading-none">{row.year}</span>
                  <div>
                    <h3 className="font-bold text-[1.1rem] font-display text-text-primary mb-1">{row.title}</h3>
                    <p className="text-text-secondary text-[0.9rem] leading-relaxed">{row.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <AIAssistant />
    </div>
  );
}
