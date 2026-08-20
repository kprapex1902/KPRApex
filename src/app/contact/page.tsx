"use client";

import React, { useState } from 'react';
import { Mail, Calendar, CheckCircle2 } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AIAssistant } from '@/components/ui/AIAssistant';

export default function Contact() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [serviceType, setServiceType] = useState('Website Development');
  const [details, setDetails] = useState('');
  
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !details.trim()) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    const payload = {
      id: `KPR-${Date.now().toString().slice(-4)}`,
      name: fullName,
      email: email,
      phone: phone,
      company: company || 'N/A',
      services: [serviceType],
      timeline: 'TBD',
      budget: 'TBD',
      estimatedCost: 'TBD',
      hours: 0,
      description: details,
      date: new Date().toLocaleDateString(),
      status: 'Pending Service'
    };

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        setSuccess(true);
        setFullName('');
        setEmail('');
        setPhone('');
        setCompany('');
        setDetails('');
      } else {
        setErrorMsg('Failed to submit inquiry. Please try again later.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col">
      <Navbar />

      <main className="flex-grow pt-[70px] pb-24">
        {/* Header */}
        <section className="py-20 px-6 text-center max-w-3xl mx-auto">
          <span className="px-4 py-1.5 rounded-full bg-brand-primary/10 text-brand-primary text-[0.85rem] font-bold tracking-wider uppercase">Get In Touch</span>
          <h1 className="text-[2.6rem] sm:text-[3.5rem] font-extrabold mt-4 mb-6 font-display leading-tight text-text-primary">
            Start Your <span className="text-brand-primary">Website Project</span>
          </h1>
          <p className="text-text-secondary text-[1.05rem] leading-relaxed">
            Tell us about your business goals and website requirements. We will review your inquiry and get back to you with details.
          </p>
        </section>

        {/* 2-Column Contact Layout (Spacious & Clean) */}
        <section className="px-6 max-w-[1100px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start w-full">
          
          {/* Left Column: Contact Channels Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <h2 className="text-[1.8rem] font-bold font-display text-text-primary">Contact Information</h2>
              <p className="text-text-secondary text-[0.92rem] leading-relaxed">
                Connect with our team directly. We are available for project scopes, consultations, and brand support.
              </p>
            </div>

            {/* Email Channel */}
            <div className="glass-panel p-6 rounded-2xl flex items-start gap-4 bg-white shadow-sm">
              <div className="text-brand-primary mt-1"><Mail size={22} /></div>
              <div>
                <h3 className="font-display font-bold text-text-primary text-[1.05rem] mb-1.5">Project Inquiries</h3>
                <a href="mailto:kprapex1902@gmail.com" className="text-text-secondary hover:text-brand-primary transition-colors font-semibold">kprapex1902@gmail.com</a>
                <div className="text-[0.75rem] text-text-muted mt-2">Expect replies in 24 hours.</div>
              </div>
            </div>

            {/* Meeting Schedule Channel */}
            <div className="glass-panel p-6 rounded-2xl flex items-start gap-4 bg-white shadow-sm">
              <div className="text-brand-primary mt-1"><Calendar size={22} /></div>
              <div>
                <h3 className="font-display font-bold text-text-primary text-[1.05rem] mb-1.5">Technical Consultations</h3>
                <a
                  href="https://calendly.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-text-secondary hover:text-brand-primary transition-colors font-semibold flex items-center gap-1"
                >
                  <span>Book 30-min Call</span>
                </a>
                <div className="text-[0.75rem] text-text-muted mt-2">Access open engineer schedules.</div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 w-full">
            <div className="glass-panel p-8 rounded-2xl border border-border-primary bg-white shadow-sm">
              {success ? (
                <div className="text-center py-10 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-500">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-[1.4rem] font-bold font-display text-text-primary">Inquiry Received</h3>
                  <p className="text-text-secondary text-[0.95rem] leading-relaxed max-w-md mx-auto">
                    Thank you. We\'ve received your inquiry and will get back to you after reviewing your requirements.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="px-6 py-2.5 rounded-lg bg-bg-secondary hover:bg-border-primary border border-border-primary font-bold text-[0.85rem] text-brand-secondary mt-4 transition-colors cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[0.82rem] text-text-secondary font-bold uppercase mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full px-4 py-3 rounded-lg border border-border-primary bg-white text-text-primary text-[0.92rem] focus:outline-none focus:border-brand-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-[0.82rem] text-text-secondary font-bold uppercase mb-1.5">Work Email *</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full px-4 py-3 rounded-lg border border-border-primary bg-white text-text-primary text-[0.92rem] focus:outline-none focus:border-brand-primary"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[0.82rem] text-text-secondary font-bold uppercase mb-1.5">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full px-4 py-3 rounded-lg border border-border-primary bg-white text-text-primary text-[0.92rem] focus:outline-none focus:border-brand-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-[0.82rem] text-text-secondary font-bold uppercase mb-1.5">Company Name</label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Your business name"
                        className="w-full px-4 py-3 rounded-lg border border-border-primary bg-white text-text-primary text-[0.92rem] focus:outline-none focus:border-brand-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[0.82rem] text-text-secondary font-bold uppercase mb-1.5">What do you need? *</label>
                    <select
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-border-primary bg-white text-text-primary text-[0.92rem] focus:outline-none focus:border-brand-primary cursor-pointer font-medium"
                    >
                      <option value="Website Development">Website Development</option>
                      <option value="Custom Business Websites">Custom Business Websites</option>
                      <option value="Website & Digital Presence">Website & Digital Presence</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[0.82rem] text-text-secondary font-bold uppercase mb-1.5">Project Details *</label>
                    <textarea
                      required
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Tell us briefly about your website requirements..."
                      className="w-full px-4 py-3 rounded-lg border border-border-primary bg-white text-text-primary text-[0.92rem] focus:outline-none focus:border-brand-primary resize-none"
                    />
                  </div>

                  {errorMsg && (
                    <div className="text-[0.82rem] text-red-500 font-semibold bg-red-500/10 border border-red-500/20 p-3 rounded-lg">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3.5 rounded-lg font-display font-bold text-white bg-brand-secondary hover:bg-brand-primary shadow-sm hover:shadow transition-all disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? 'Sending inquiry...' : 'Send Inquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <AIAssistant />
    </div>
  );
}
