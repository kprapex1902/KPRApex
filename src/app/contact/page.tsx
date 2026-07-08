"use client";

import React from 'react';
import { Mail, PhoneCall, MapPin, Calendar, Clock } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProjectWizard } from '@/components/ui/ProjectWizard';
import { AIAssistant } from '@/components/ui/AIAssistant';

export default function Contact() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col">
      <Navbar />

      <main className="flex-grow pt-[70px] pb-20">
        {/* Header */}
        <section className="py-16 px-6 text-center max-w-3xl mx-auto">
          <span className="px-4 py-1.5 rounded-full bg-brand-accent/10 text-brand-accent text-[0.85rem] font-semibold tracking-wider uppercase">Contact Channels</span>
          <h1 className="text-[2.6rem] sm:text-[3.5rem] font-extrabold mt-4 mb-6 font-display leading-tight">
            Let's Scaffolding <span className="bg-gradient-to-r from-brand-accent to-brand-secondary bg-clip-text text-transparent">Your Platform</span>
          </h1>
          <p className="text-text-secondary text-[1.05rem] leading-relaxed">
            Calculate your estimated budget range instantly. Send details directly to our CRM dashboard database, and we'll book a discovery call.
          </p>
        </section>

        {/* Wizard Estimator */}
        <section className="px-6 mb-20 max-w-[1100px] mx-auto">
          <ProjectWizard />
        </section>

        {/* Secondary Contact Info Channels */}
        <section className="px-6 max-w-[800px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Email */}
          <div className="glass-panel p-6 rounded-2xl flex items-start gap-4 bg-bg-card/20">
            <div className="text-brand-accent mt-1"><Mail size={22} /></div>
            <div>
              <h3 className="font-display font-bold text-text-primary text-[1.05rem] mb-1.5">Project Inquiries</h3>
              <a href="mailto:kprapex1902@gmail.com" className="text-text-secondary hover:text-brand-accent transition-colors font-medium">kprapex1902@gmail.com</a>
              <div className="text-[0.75rem] text-text-muted mt-2">Expect replies in 24 hours.</div>
            </div>
          </div>

          {/* Meeting Request */}
          <div className="glass-panel p-6 rounded-2xl flex items-start gap-4 bg-bg-card/20">
            <div className="text-brand-accent mt-1"><Calendar size={22} /></div>
            <div>
              <h3 className="font-display font-bold text-text-primary text-[1.05rem] mb-1.5">Technical Consultations</h3>
              <a
                href="https://calendly.com"
                target="_blank"
                rel="noreferrer"
                className="text-text-secondary hover:text-brand-accent transition-colors font-medium flex items-center gap-1"
              >
                <span>Book 30-min Call</span>
              </a>
              <div className="text-[0.75rem] text-text-muted mt-2">Access open engineer schedules.</div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <AIAssistant />
    </div>
  );
}
