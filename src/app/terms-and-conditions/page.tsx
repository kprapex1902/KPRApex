import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function TermsAndConditions() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col">
      <Navbar />
      <main className="flex-grow pt-[120px] pb-20 px-6 max-w-[800px] mx-auto leading-relaxed">
        <h1 className="text-[2.2rem] font-bold font-display mb-6">Terms & Conditions</h1>
        <p className="text-text-muted text-[0.8rem] mb-8">Last Updated: June 29, 2026</p>
        
        <div className="space-y-6 text-text-secondary text-[0.95rem]">
          <p>
            Welcome to KPR Apex. These terms and conditions outline the rules and regulations for the use of KPR Apex Website.
          </p>
          <p>
            By accessing this website, we assume you accept these terms and conditions. Do not continue to use KPR Apex if you do not agree to take all of the terms and conditions stated on this page.
          </p>
          <h2 className="text-[1.3rem] font-bold font-display text-text-primary mt-8 mb-3">1. Scope of Service</h2>
          <p>
            Our project wizard is designed to calculate development budgets and compile inquiry metrics. Estimations outputted by the quote calculators are non-binding references. Custom contract quotes are finalized following discovery consultations.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
