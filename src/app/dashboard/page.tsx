"use client";

import React, { useState, useEffect } from 'react';
import { useLeadsStore, Lead } from '@/store/leadsStore';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AIAssistant } from '@/components/ui/AIAssistant';
import Link from 'next/link';
import {
  Mail,
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  Laptop,
  Users,
  Search,
  AlertCircle,
  Phone,
  Briefcase
} from 'lucide-react';

export default function ClientDashboard() {
  const { leads, fetchLeads } = useLeadsStore();
  const [searchInput, setSearchInput] = useState('');
  const [matchedInquiries, setMatchedInquiries] = useState<Lead[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch current inquiries on mount
  useEffect(() => {
    fetchLeads().then(() => setLoading(false));
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchInput.trim().toLowerCase();
    if (!query) {
      setMatchedInquiries([]);
      setHasSearched(false);
      return;
    }

    const matches = leads.filter(
      (lead) =>
        lead.email.toLowerCase() === query ||
        (lead.phone && lead.phone.toLowerCase().replace(/[^a-z0-9+]/g, '') === query.replace(/[^a-z0-9+]/g, ''))
    );
    setMatchedInquiries(matches);
    setHasSearched(true);
  };

  // Pre-configured email mailto composer
  const getMailtoLink = (subject: string, body: string) => {
    return `mailto:kprapex1902@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col">
      <Navbar />

      <main className="flex-grow pt-[100px] pb-20 px-6 max-w-[1000px] mx-auto w-full relative z-10">
        
        {/* Workspace Greeting Header */}
        <div className="text-center py-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-accent font-semibold text-[0.85rem] mb-4">
            <Compass size={14} className="animate-spin-slow" />
            <span>KPR Apex Client Space</span>
          </div>
          <h1 className="text-[2.5rem] font-bold font-display tracking-tight leading-none">
            Project Workspace
          </h1>
          <p className="text-text-secondary mt-3 max-w-lg mx-auto text-[0.95rem]">
            Access your active estimates, track engineering milestones, and collaborate directly with the build team.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-20 text-text-muted">
            <div className="w-10 h-10 border-4 border-brand-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="font-medium text-[0.9rem]">Retrieving project telemetry...</p>
          </div>
        ) : !hasSearched ? (
          /* Search / Lookup screen */
          <div className="max-w-[500px] mx-auto mt-4">
            <div className="glass-panel p-6 md:p-8 rounded-3xl border border-border-primary bg-bg-card/45 shadow-2xl">
              <h2 className="text-[1.2rem] font-bold mb-2 font-display">Retrieve Project Workspace</h2>
              <p className="text-[0.85rem] text-text-secondary mb-6">
                Enter the email or phone number you provided when submitting your scoping estimate.
              </p>

              <form onSubmit={handleSearch} className="space-y-4">
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted">
                    <Search size={18} />
                  </span>
                  <input
                    type="text"
                    required
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Enter email or phone number (e.g. 9876543210)"
                    className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-border-primary bg-bg-primary text-text-primary text-[0.95rem] focus:outline-none focus:border-brand-accent"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl font-display font-semibold text-white bg-gradient-to-r from-brand-accent to-brand-secondary shadow-lg shadow-brand-secondary/20 hover:scale-[1.01] transition-transform flex items-center justify-center gap-2 cursor-pointer"
                >
                  Verify Access <ArrowRight size={16} />
                </button>
              </form>
            </div>
          </div>
        ) : matchedInquiries.length === 0 ? (
          /* Search returns empty results */
          <div className="max-w-[500px] mx-auto mt-4">
            <div className="glass-panel p-8 rounded-3xl border border-border-primary bg-bg-card/45 text-center">
              <div className="w-14 h-14 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-4 text-red-500">
                <AlertCircle size={24} />
              </div>
              <h2 className="text-[1.3rem] font-bold font-display mb-2">No Active Inquiries Found</h2>
              <p className="text-[0.88rem] text-text-secondary mb-6 leading-relaxed">
                We couldn't locate any project scoping requests for <strong>"{searchInput}"</strong>. Please verify the contact details or create a new estimate request.
              </p>
              
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => {
                    setHasSearched(false);
                    setSearchInput('');
                  }}
                  className="w-full py-3 rounded-xl border border-border-primary text-[0.85rem] font-semibold hover:bg-border-primary transition-colors cursor-pointer"
                >
                  Try Different Search
                </button>
                <Link
                  href="/contact"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-brand-accent to-brand-secondary text-white text-[0.85rem] font-display font-semibold shadow-lg shadow-brand-secondary/20 text-center"
                >
                  Go to Estimator Wizard
                </Link>
              </div>
            </div>
          </div>
        ) : (
          /* Inquiries Workspace Dashboard */
          <div className="space-y-10">
            
            {/* Header / Switch Option */}
            <div className="flex justify-between items-center border-b border-border-primary pb-4">
              <span className="text-[0.85rem] text-text-secondary">
                Found {matchedInquiries.length} project inquiry records.
              </span>
              <button
                onClick={() => {
                  setHasSearched(false);
                  setSearchInput('');
                }}
                className="text-[0.85rem] font-semibold text-brand-accent hover:underline cursor-pointer"
              >
                Change Email / Phone
              </button>
            </div>

            {matchedInquiries.map((lead) => {
              const isRejected = lead.status === 'Rejected';
              const isCompleted = lead.status === 'Order Completed';

              return (
                <div key={lead.id} className="glass-panel p-6 md:p-8 rounded-3xl border border-border-primary bg-bg-card/30 space-y-8 shadow-xl">
                  
                  {/* Title & Metadata Header */}
                  <div className="flex flex-wrap justify-between items-start gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-[1.5rem] font-bold font-display">{lead.company} Project</h2>
                        <span className="text-[0.8rem] px-2.5 py-0.5 rounded-full bg-brand-primary/10 border border-brand-primary/30 text-brand-accent font-semibold font-mono">
                          {lead.id}
                        </span>
                      </div>
                      <p className="text-[0.85rem] text-text-secondary mt-1">
                        Registered client: <strong>{lead.name}</strong> • Date submitted: {lead.date}
                      </p>
                    </div>

                    <div className="bg-bg-secondary border border-border-primary px-4 py-2 rounded-xl text-right">
                      <div className="text-[0.72rem] text-text-muted">Estimated Target Cost:</div>
                      <div className="text-[1.2rem] font-bold text-emerald-500 font-display">
                        {lead.estimatedCost} <span className="text-[0.75rem] text-text-muted">INR</span>
                      </div>
                    </div>
                  </div>

                  {/* Stage Progress Tracker */}
                  <div className="border-t border-border-primary pt-6">
                    <h3 className="text-[0.95rem] font-bold mb-6 flex items-center gap-1.5 font-display">
                      <Clock size={16} className="text-brand-accent" />
                      Engineering Milestone Tracker
                    </h3>

                    {/* Progress Steps UI */}
                    {isRejected ? (
                      <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/5 text-red-500 text-[0.88rem] flex items-center gap-2.5">
                        <AlertCircle size={18} />
                        <div>
                          <strong>Project Scoping Cancelled (Status: Rejected)</strong>
                          <div className="text-[0.78rem] text-text-secondary mt-0.5">
                            Unfortunately, we were unable to approve this project inquiry. Please contact kprapex1902@gmail.com for clarifications.
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="relative">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
                          {/* Step 1 */}
                          <div className="p-4 rounded-xl border flex gap-3 items-start bg-brand-primary/5 border-brand-primary text-text-primary">
                            <div className="mt-0.5">
                              <CheckCircle2 size={16} className="text-brand-accent" />
                            </div>
                            <div>
                              <div className="font-bold text-[0.85rem]">Pending Service (Reviewing)</div>
                              <div className="text-[0.72rem] text-text-secondary mt-0.5">
                                Inquiry received. Our tech team is reviewing your project parameters.
                              </div>
                            </div>
                          </div>

                          {/* Step 2 */}
                          <div className={`p-4 rounded-xl border flex gap-3 items-start transition-all ${
                            isCompleted
                              ? 'bg-emerald-500/5 border-emerald-500 text-text-primary'
                              : 'bg-bg-secondary/40 border-border-primary text-text-muted'
                          }`}>
                            <div className="mt-0.5">
                              {isCompleted ? <CheckCircle2 size={16} className="text-emerald-500" /> : <Briefcase size={16} />}
                            </div>
                            <div>
                              <div className="font-bold text-[0.85rem]">Order Completed</div>
                              <div className="text-[0.72rem] text-text-secondary mt-0.5">
                                Project built, verified, and delivered to your operations.
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Details Specs Box */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-border-primary pt-6">
                    <div className="md:col-span-2 space-y-4">
                      <div>
                        <div className="text-[0.75rem] text-text-muted font-bold uppercase mb-1">Capabilities Scoped</div>
                        <div className="flex flex-wrap gap-1.5">
                          {lead.services.map((s) => (
                            <span key={s} className="text-[0.75rem] px-2.5 py-1 rounded bg-bg-secondary border border-border-primary text-text-secondary font-medium">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <div className="text-[0.75rem] text-text-muted font-bold uppercase mb-1">Brief Description</div>
                        <p className="text-[0.88rem] text-text-secondary leading-relaxed bg-bg-primary/40 border border-border-primary p-3.5 rounded-xl">
                          {lead.description}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4 bg-bg-secondary/20 p-4 rounded-2xl border border-border-primary/50">
                      <div>
                        <div className="text-[0.7rem] text-text-muted font-bold uppercase">Target Duration</div>
                        <div className="font-semibold text-text-primary text-[0.95rem]">{lead.timeline}</div>
                      </div>
                      <div>
                        <div className="text-[0.7rem] text-text-muted font-bold uppercase">Estimated Effort</div>
                        <div className="font-semibold text-text-primary text-[0.95rem]">~{lead.hours} Hours</div>
                      </div>
                      <div>
                        <div className="text-[0.7rem] text-text-muted font-bold uppercase">Contact Phone</div>
                        <div className="font-semibold text-brand-secondary text-[0.95rem] flex items-center gap-1 mt-0.5">
                          <Phone size={12} />
                          <span>{lead.phone || 'N/A'}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Collaboration Board: Contact other users via Mail */}
                  <div className="border-t border-border-primary pt-6">
                    <h3 className="text-[0.95rem] font-bold mb-4 flex items-center gap-1.5 font-display">
                      <Users size={16} className="text-brand-secondary" />
                      Collaborate and Contact Team Specialists
                    </h3>
                    <p className="text-[0.82rem] text-text-secondary mb-4 leading-relaxed">
                      Reach out to KPR Apex project engineers and architects directly. Click on any contact card below to compose an automated email message.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* Card 1: Technical Director */}
                      <a
                        href={getMailtoLink(
                          `KPR Apex Project Scoping Inquiry: ${lead.id}`,
                          `Hello Technical Director,\n\nI would like to schedule a scoping session regarding my project ${lead.id} (${lead.company}).\n\nThanks,\n${lead.name}`
                        )}
                        className="glass-panel p-4 rounded-xl border border-border-primary hover:border-brand-primary bg-bg-secondary/40 text-left block hover:scale-[1.01] transition-all duration-200 cursor-pointer"
                      >
                        <div className="flex justify-between items-center text-brand-accent mb-2">
                          <span className="text-[0.7rem] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-brand-primary/10">Technical</span>
                          <Mail size={14} />
                        </div>
                        <div className="font-bold text-[0.88rem] text-text-primary">Technical Director</div>
                        <div className="text-[0.72rem] text-text-secondary mt-1">kprapex1902@gmail.com</div>
                      </a>

                      {/* Card 2: Creative Lead */}
                      <a
                        href={getMailtoLink(
                          `KPR Apex UI/UX Scoping: ${lead.id}`,
                          `Hello Creative Team,\n\nI would like to discuss design assets and visual styling layouts for project ${lead.id} (${lead.company}).\n\nThanks,\n${lead.name}`
                        )}
                        className="glass-panel p-4 rounded-xl border border-border-primary hover:border-brand-secondary bg-bg-secondary/40 text-left block hover:scale-[1.01] transition-all duration-200 cursor-pointer"
                      >
                        <div className="flex justify-between items-center text-brand-secondary mb-2">
                          <span className="text-[0.7rem] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-brand-secondary/10">UI/UX Design</span>
                          <Mail size={14} />
                        </div>
                        <div className="font-bold text-[0.88rem] text-text-primary">Creative Design Lead</div>
                        <div className="text-[0.72rem] text-text-secondary mt-1">kprapex1902@gmail.com</div>
                      </a>

                      {/* Card 3: Account Coordinator */}
                      <a
                        href={getMailtoLink(
                          `KPR Apex Billing/Contract Scoping: ${lead.id}`,
                          `Hello KPR Accounts,\n\nI have inquiries regarding invoices and milestone billing details for project ${lead.id} (${lead.company}).\n\nThanks,\n${lead.name}`
                        )}
                        className="glass-panel p-4 rounded-xl border border-border-primary hover:border-text-primary bg-bg-secondary/40 text-left block hover:scale-[1.01] transition-all duration-200 cursor-pointer"
                      >
                        <div className="flex justify-between items-center text-text-primary mb-2">
                          <span className="text-[0.7rem] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-white/10">Accounts</span>
                          <Mail size={14} />
                        </div>
                        <div className="font-bold text-[0.88rem] text-text-primary">Account Manager</div>
                        <div className="text-[0.72rem] text-text-secondary mt-1">kprapex1902@gmail.com</div>
                      </a>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </main>

      <Footer />
      <AIAssistant />
    </div>
  );
}
