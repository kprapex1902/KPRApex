"use client";

import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Laptop, Code2, Briefcase } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AIAssistant } from '@/components/ui/AIAssistant';

export default function Services() {
  const servicePackages = [
    {
      id: 'website-development',
      name: 'Website Development',
      price: '₹25,000',
      icon: <Laptop size={24} className="text-brand-accent" />,
      desc: 'Bespoke corporate websites custom-designed around your unique business and brand goals. Fast, fully responsive, and structured to earn client trust.',
      deliverables: [
        'Custom Next.js responsive structure',
        'Mobile viewport layout optimizations',
        'Core SEO metadata configurations',
        'Accessible, readable typography system',
        'Direct contact forms & EmailJS setup'
      ]
    },
    {
      id: 'custom-business',
      name: 'Custom Business Websites',
      price: '₹75,000',
      icon: <Code2 size={24} className="text-brand-secondary" />,
      desc: 'Tailored websites for growing businesses that require specific interactive features, content databases, secure API integrations, or customer management portals.',
      deliverables: [
        'Secure API & webhook architectures',
        'Dynamic administrative dashboards',
        'User authentication & session portals',
        'B2C transactional scoping layouts',
        'Database connections (PostgreSQL/MongoDB)'
      ]
    },
    {
      id: 'digital-presence',
      name: 'Website + Digital Presence',
      price: '₹1,50,000',
      icon: <Briefcase size={24} className="text-brand-primary" />,
      desc: 'A complete, high-fidelity online presentation package engineered from the ground up, including brand style consulting, copy alignment, and launch deployment.',
      deliverables: [
        'Brand typography & color systems',
        'Custom interactive copy consulting',
        'Technical performance speed audits',
        'Secure premium cloud hosting setup',
        'Analytics & monthly traffic tracking tools'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col">
      <Navbar />

      <main className="flex-grow pt-[70px] pb-20">
        {/* Header */}
        <section className="py-20 px-6 text-center max-w-3xl mx-auto">
          <span className="px-4 py-1.5 rounded-full bg-brand-accent/10 text-brand-accent text-[0.85rem] font-semibold tracking-wider uppercase">Services</span>
          <h1 className="text-[2.6rem] sm:text-[3.5rem] font-extrabold mt-4 mb-6 font-display leading-tight">
            Our Web <span className="bg-gradient-to-r from-brand-accent to-brand-secondary bg-clip-text text-transparent">Development Offerings</span>
          </h1>
          <p className="text-text-secondary text-[1.05rem] leading-relaxed">
            Choose a website package designed to elevate your business presence, optimize load speeds, and generate genuine customer inquiries.
          </p>
        </section>

        {/* Services Showcase Cards */}
        <section className="px-6 max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {servicePackages.map((pkg) => (
            <div
              key={pkg.id}
              className="glass-panel p-8 rounded-3xl border border-border-primary bg-bg-card/25 flex flex-col justify-between hover:border-brand-accent/40 transition-colors duration-250"
            >
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center border border-border-primary">
                    {pkg.icon}
                  </div>
                  <div className="text-right">
                    <div className="text-[0.75rem] text-text-muted">Starting from</div>
                    <div className="font-display font-black text-text-primary text-[1.3rem]">
                      {pkg.price}
                    </div>
                  </div>
                </div>

                <h2 className="text-[1.3rem] font-bold mb-3 font-display text-text-primary">{pkg.name}</h2>
                <p className="text-text-secondary text-[0.88rem] leading-relaxed mb-6">{pkg.desc}</p>
                
                <div className="border-t border-border-primary/50 pt-4 mb-6">
                  <div className="text-[0.78rem] text-text-muted mb-3 uppercase tracking-wider font-bold">Scope Deliverables:</div>
                  <ul className="space-y-2.5">
                    {pkg.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-[0.82rem] text-text-secondary">
                        <CheckCircle2 size={12} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Link
                href="/contact"
                className="w-full py-3.5 rounded-xl bg-bg-secondary hover:bg-border-primary text-center font-semibold text-[0.85rem] border border-border-primary transition-colors flex items-center justify-center gap-1.5"
              >
                Inquire about service <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </section>

        {/* Dynamic CTA */}
        <section className="mt-20 px-6 py-12 text-center max-w-[800px] mx-auto rounded-3xl border border-border-primary bg-bg-secondary/20">
          <h2 className="text-[1.8rem] font-bold mb-3 font-display">Need a custom scope of requirements?</h2>
          <p className="text-text-secondary mb-6 text-[0.92rem]">
            We understand every business is unique. Contact us directly to discuss your specific website requirements.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-display font-bold text-white bg-gradient-to-r from-brand-accent to-brand-secondary shadow-lg shadow-brand-secondary/20 hover:scale-[1.01] transition-transform"
          >
            Start Your Project <ArrowRight size={16} />
          </Link>
        </section>
      </main>

      <Footer />
      <AIAssistant />
    </div>
  );
}
