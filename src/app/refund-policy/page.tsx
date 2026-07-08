import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function RefundPolicy() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col">
      <Navbar />
      <main className="flex-grow pt-[120px] pb-20 px-6 max-w-[800px] mx-auto leading-relaxed">
        <h1 className="text-[2.2rem] font-bold font-display mb-6">Refund Policy</h1>
        <p className="text-text-muted text-[0.8rem] mb-8">Last Updated: June 29, 2026</p>
        
        <div className="space-y-6 text-text-secondary text-[0.95rem]">
          <p>
            At KPR Apex, we craft bespoke digital platforms, design tokens, databases, and AI agent solutions. Because our design and engineering services are fully customized, we generally do not support standard project refunds once discovery or active development has launched.
          </p>
          <h2 className="text-[1.3rem] font-bold font-display text-text-primary mt-8 mb-3">1. Scope of Scoping & Cancellation</h2>
          <p>
            Clients can request contract modifications or project cancellations at specific milestone buffers defined in individual development agreements. Any deposits or upfront milestones already shipped are non-refundable.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
