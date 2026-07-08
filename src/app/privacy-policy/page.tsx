import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col">
      <Navbar />
      <main className="flex-grow pt-[120px] pb-20 px-6 max-w-[800px] mx-auto leading-relaxed">
        <h1 className="text-[2.2rem] font-bold font-display mb-6">Privacy Policy</h1>
        <p className="text-text-muted text-[0.8rem] mb-8">Last Updated: June 29, 2026</p>
        
        <div className="space-y-6 text-text-secondary text-[0.95rem]">
          <p>
            At KPR Apex, accessible from kprapex.com, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by KPR Apex and how we use it.
          </p>
          <h2 className="text-[1.3rem] font-bold font-display text-text-primary mt-8 mb-3">1. Log Files</h2>
          <p>
            KPR Apex follows a standard procedure of using log files. These files log visitors when they visit websites. All hosting companies do this as part of hosting services' analytics. The information collected by log files includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks.
          </p>
          <h2 className="text-[1.3rem] font-bold font-display text-text-primary mt-8 mb-3">2. Privacy Policies</h2>
          <p>
            We do not share any personally identifying information publicly or with third-parties, except when required by law. The project calculator wizard collects your name and email address to help calculate custom quotes and respond to scoping requests.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
