"use client";

import React, { useState, useEffect } from 'react';
import { Send, CheckCircle, Calculator, ArrowRight, ArrowLeft, ShieldAlert } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useLeadsStore } from '@/store/leadsStore';

interface PlanConfig {
  id: string;
  name: string;
  price: number;
  description: string;
}

interface ServiceConfig {
  id: string;
  name: string;
  price: number;
  hours: number;
}

export const ProjectWizard: React.FC = () => {
  const addLead = useLeadsStore((state) => state.addLead);

  const [step, setStep] = useState(1);
  const [plans, setPlans] = useState<PlanConfig[]>([]);
  const [services, setServices] = useState<ServiceConfig[]>([]);
  const [selectedPlanId, setSelectedPlanId] = useState('basic');
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [timeline, setTimeline] = useState('1-3 months');
  const [budgetRange, setBudgetRange] = useState('₹50K - ₹100K');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientCompany, setClientCompany] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);

  // Live Cost Metrics
  const [estimatedCost, setEstimatedCost] = useState(0);
  const [estimatedHours, setEstimatedHours] = useState(0);

  // Fetch plans from API
  useEffect(() => {
    const loadPricing = async () => {
      try {
        const res = await fetch('/api/plans');
        if (res.ok) {
          const data = await res.json();
          setPlans(data.plans || []);
          setServices(data.services || []);
        }
      } catch (err) {
        console.error('Failed to load dynamic plans configuration:', err);
      } finally {
        setLoading(false);
      }
    };
    loadPricing();
  }, []);

  // Update live estimations
  useEffect(() => {
    if (plans.length === 0) return;

    const currentPlan = plans.find((p) => p.id === selectedPlanId);
    const baseCost = currentPlan ? currentPlan.price : 0;
    
    // Base hours allocation
    let baseHours = 40;
    if (selectedPlanId === 'advance') baseHours = 80;
    else if (selectedPlanId === 'premium') baseHours = 120;

    let addonCost = 0;
    let addonHours = 0;

    selectedServiceIds.forEach((serviceId) => {
      const s = services.find((srv) => srv.id === serviceId);
      if (s) {
        addonCost += s.price;
        addonHours += s.hours;
      }
    });

    let totalCost = baseCost + addonCost;
    let totalHours = baseHours + addonHours;

    let multiplier = 1.0;
    if (timeline === '< 1 month') multiplier = 1.35;
    else if (timeline === '3-6 months') multiplier = 0.9;
    else if (timeline === '6+ months') multiplier = 0.8;

    setEstimatedCost(Math.round(totalCost * multiplier));
    setEstimatedHours(Math.round(totalHours * multiplier));
  }, [selectedPlanId, selectedServiceIds, timeline, plans, services]);

  const handleServiceToggle = (serviceId: string) => {
    if (selectedServiceIds.includes(serviceId)) {
      setSelectedServiceIds(selectedServiceIds.filter((id) => id !== serviceId));
    } else {
      setSelectedServiceIds([...selectedServiceIds, serviceId]);
    }
  };

  const handleNext = () => {
    if (step === 3 && (!clientName || !clientEmail || !clientPhone)) {
      alert('Please provide your name, email address, and phone number.');
      return;
    }
    setStep(step + 1);
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientEmail || !clientPhone) return;

    const chosenPlanName = plans.find((p) => p.id === selectedPlanId)?.name || selectedPlanId;
    const selectedServiceNames = selectedServiceIds.map(
      (id) => services.find((s) => s.id === id)?.name || id
    );

    await addLead({
      name: clientName,
      email: clientEmail,
      phone: clientPhone,
      company: clientCompany || 'N/A',
      services: [chosenPlanName, ...selectedServiceNames],
      timeline,
      budget: budgetRange,
      estimatedCost: `₹${estimatedCost.toLocaleString()}`,
      hours: estimatedHours,
      description: description || 'No description provided.',
    });

    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
    });

    setIsSubmitted(true);
  };

  const resetForm = () => {
    setStep(1);
    setSelectedPlanId('basic');
    setSelectedServiceIds([]);
    setTimeline('1-3 months');
    setBudgetRange('₹50K - ₹100K');
    setClientName('');
    setClientEmail('');
    setClientPhone('');
    setClientCompany('');
    setDescription('');
    setIsSubmitted(false);
  };

  if (loading) {
    return (
      <div className="glass-panel p-12 text-center rounded-3xl border border-border-primary bg-bg-card/45">
        <div className="w-10 h-10 border-4 border-brand-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-text-secondary font-medium">Fetching customized plans and service frameworks...</p>
      </div>
    );
  }

  return (
    <div id="wizard" className="w-full relative z-10">
      <div className="glass-panel grid grid-cols-1 md:grid-cols-3 gap-8 p-6 md:p-8 rounded-3xl border border-border-primary bg-bg-card/45">
        
        {isSubmitted ? (
          /* Success layout */
          <div className="md:col-span-3 text-center py-10 px-4">
            <div className="flex justify-center mb-6 text-brand-accent">
              <CheckCircle size={80} className="text-emerald-500" />
            </div>
            <h3 className="text-[2rem] font-bold mb-3 font-display">Estimate Created Successfully!</h3>
            <p className="text-text-secondary max-w-lg mx-auto mb-6 text-[0.95rem]">
              Thank you, <strong>{clientName}</strong>. Your project scoping metrics have been saved in our database. We will email you at <strong>{clientEmail}</strong> and contact you via phone at <strong>{clientPhone}</strong> shortly.
            </p>
            <div className="inline-block bg-bg-secondary border border-border-primary px-8 py-5 rounded-2xl text-left mb-8 shadow-inner">
              <div className="text-[0.8rem] text-text-muted">Calculated Estimation:</div>
              <div className="text-[1.4rem] font-bold text-brand-accent font-display mt-0.5">
                Cost: ₹{estimatedCost.toLocaleString()} INR
              </div>
              <div className="text-[0.9rem] text-text-secondary mt-1">
                Timeline: {timeline} (~{estimatedHours} hours development effort)
              </div>
            </div>
            <div>
              <button onClick={resetForm} className="px-6 py-3 rounded-full font-display font-semibold text-white bg-gradient-to-r from-brand-accent to-brand-secondary shadow-lg shadow-brand-secondary/20 cursor-pointer">
                Estimate Another Project
              </button>
            </div>
          </div>
        ) : (
          /* Wizard Form */
          <>
            <div className="md:col-span-2">
              {/* Tracker lines */}
              <div className="flex gap-2 mb-8">
                {[1, 2, 3].map((s) => (
                  <div
                    key={s}
                    className={`h-1 flex-grow rounded-sm transition-all duration-300 ${
                      s <= step
                        ? 'bg-gradient-to-r from-brand-accent to-brand-secondary'
                        : 'bg-border-primary'
                    }`}
                  />
                ))}
              </div>

              <form onSubmit={handleSubmit}>
                {/* Step 1: Base Plans */}
                {step === 1 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-[1.5rem] font-bold mb-1 font-display">Select Core Base Plan</h3>
                      <p className="text-[0.9rem] text-text-secondary">
                        Choose the base plan that matches your structural requirements.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                      {plans.map((plan) => {
                        const isSel = selectedPlanId === plan.id;
                        return (
                          <div
                            key={plan.id}
                            onClick={() => setSelectedPlanId(plan.id)}
                            className={`p-5 rounded-2xl border flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 cursor-pointer transition-all duration-200 ${
                              isSel
                                ? 'bg-brand-primary/10 border-brand-primary shadow-lg shadow-brand-primary/10'
                                : 'bg-bg-secondary border-border-primary hover:border-border-strong'
                            }`}
                          >
                            <div className="max-w-md">
                              <span className="font-bold text-[1.1rem] text-text-primary block">{plan.name}</span>
                              <span className="text-[0.8rem] text-text-secondary mt-1 block">{plan.description}</span>
                            </div>
                            <span className="font-extrabold text-[1.2rem] text-brand-accent whitespace-nowrap">
                              ₹{plan.price.toLocaleString()}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 2: Service Addons */}
                {step === 2 && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-[1.5rem] font-bold mb-1 font-display">Add Capabilities (Optional)</h3>
                      <p className="text-[0.9rem] text-text-secondary">
                        Select specific engineering parameters and features to add to your build.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {services.map((service) => {
                        const isSel = selectedServiceIds.includes(service.id);
                        return (
                          <div
                            key={service.id}
                            onClick={() => handleServiceToggle(service.id)}
                            className={`p-4 rounded-xl border flex flex-col justify-between h-[110px] cursor-pointer transition-all duration-200 ${
                              isSel
                                ? 'bg-brand-secondary/15 border-brand-secondary shadow-lg'
                                : 'bg-bg-secondary border-border-primary hover:border-border-strong'
                            }`}
                          >
                            <span className="font-semibold text-[0.95rem] text-text-primary">{service.name}</span>
                            <div className="flex justify-between items-end w-full">
                              <span className="text-[0.75rem] text-text-muted">{service.hours} hrs effort</span>
                              <span className="text-[0.85rem] font-bold text-brand-accent">+₹{service.price.toLocaleString()}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-6">
                      <label className="block text-[0.85rem] font-semibold text-text-muted mb-2">Delivery Timeline Target:</label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {['< 1 month', '1-3 months', '3-6 months', '6+ months'].map((t) => (
                          <button
                            type="button"
                            key={t}
                            onClick={() => setTimeline(t)}
                            className={`py-2 rounded-lg border text-[0.8rem] font-medium cursor-pointer transition-all duration-200 ${
                              timeline === t
                                ? 'bg-brand-accent/10 border-brand-accent text-brand-accent'
                                : 'bg-bg-secondary border-border-primary text-text-primary hover:border-border-strong'
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[0.85rem] font-semibold text-text-muted mb-2">Estimated Investment Budget Range:</label>
                      <div className="grid grid-cols-2 gap-2">
                        {['₹25K - ₹50K', '₹50K - ₹100K', '₹100K - ₹200K', '₹200K+'].map((b) => (
                          <button
                            type="button"
                            key={b}
                            onClick={() => setBudgetRange(b)}
                            className={`py-2.5 rounded-lg border text-[0.82rem] font-medium cursor-pointer transition-all duration-200 ${
                              budgetRange === b
                                ? 'bg-brand-secondary/10 border-brand-secondary text-brand-secondary'
                                : 'bg-bg-secondary border-border-primary text-text-primary hover:border-border-strong'
                            }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Contact */}
                {step === 3 && (
                  <div className="flex flex-col gap-4">
                    <div>
                      <h3 className="text-[1.5rem] font-bold mb-1 font-display">Contact Details</h3>
                      <p className="text-[0.9rem] text-text-secondary mb-4">
                        Provide contact details to receive a detailed technical quote analysis.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[0.85rem] text-text-secondary mb-1.5">Full Name *</label>
                        <input
                          type="text"
                          required
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="Steve Jobs"
                          className="w-full p-3 rounded-lg border border-border-primary bg-bg-primary text-text-primary text-[0.95rem]"
                        />
                      </div>
                      <div>
                        <label className="block text-[0.85rem] text-text-secondary mb-1.5">Work Email *</label>
                        <input
                          type="email"
                          required
                          value={clientEmail}
                          onChange={(e) => setClientEmail(e.target.value)}
                          placeholder="steve@apple.com"
                          className="w-full p-3 rounded-lg border border-border-primary bg-bg-primary text-text-primary text-[0.95rem]"
                        />
                      </div>
                      <div>
                        <label className="block text-[0.85rem] text-text-secondary mb-1.5">Phone Number *</label>
                        <input
                          type="tel"
                          required
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full p-3 rounded-lg border border-border-primary bg-bg-primary text-text-primary text-[0.95rem]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[0.85rem] text-text-secondary mb-1.5">Company / Organization</label>
                      <input
                        type="text"
                        value={clientCompany}
                        onChange={(e) => setClientCompany(e.target.value)}
                        placeholder="Apple Inc."
                        className="w-full p-3 rounded-lg border border-border-primary bg-bg-primary text-text-primary text-[0.95rem]"
                      />
                    </div>

                    <div>
                      <label className="block text-[0.85rem] text-text-secondary mb-1.5">Project Details</label>
                      <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={3}
                        placeholder="Describe the application features..."
                        className="w-full p-3 rounded-lg border border-border-primary bg-bg-primary text-text-primary text-[0.95rem] resize-none"
                      />
                    </div>
                  </div>
                )}

                {/* Nav buttons */}
                <div className="flex justify-between items-center mt-8 pt-4 border-t border-border-primary">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={handleBack}
                      className="px-5 py-2.5 rounded-full border border-border-primary text-[0.9rem] text-text-primary font-semibold flex items-center gap-2 hover:bg-border-primary cursor-pointer"
                    >
                      <ArrowLeft size={16} /> Back
                    </button>
                  ) : (
                    <div />
                  )}

                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="px-6 py-2.5 rounded-full text-[0.9rem] font-display font-semibold text-white bg-gradient-to-r from-brand-accent to-brand-secondary shadow-lg shadow-brand-secondary/20 flex items-center gap-2 cursor-pointer"
                    >
                      Next Step <ArrowRight size={16} />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="px-7 py-2.5 rounded-full text-[0.9rem] font-display font-semibold text-white bg-gradient-to-r from-brand-accent to-brand-secondary shadow-lg shadow-brand-secondary/20 flex items-center gap-2 cursor-pointer"
                    >
                      Submit Inquiry <Send size={16} />
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Sidebar Estimate Summary */}
            <div className="border-t md:border-t-0 md:border-l border-border-primary pt-6 md:pt-0 md:pl-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-brand-accent font-semibold mb-6">
                  <Calculator size={18} />
                  <span>Real-time Pricing</span>
                </div>

                <div className="flex flex-col gap-6">
                  <div>
                    <div className="text-[0.8rem] text-text-muted mb-2">Base Tier Selected:</div>
                    <span className="text-[0.85rem] font-bold text-text-primary px-3 py-1.5 rounded-lg bg-bg-secondary border border-border-primary inline-block">
                      {plans.find((p) => p.id === selectedPlanId)?.name || 'Basic'}
                    </span>
                  </div>

                  {selectedServiceIds.length > 0 && (
                    <div>
                      <div className="text-[0.8rem] text-text-muted mb-2">Capabilities Included:</div>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedServiceIds.map((id) => (
                          <span key={id} className="text-[0.72rem] px-2.5 py-1 rounded bg-bg-secondary border border-border-primary text-text-secondary">
                            {services.find((s) => s.id === id)?.name || id}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="border-t border-border-primary pt-4">
                    <div className="text-[0.85rem] text-text-secondary">Estimated Investment:</div>
                    <div className="text-[2.2rem] font-extrabold text-text-primary font-display leading-none mt-1">
                      ₹{estimatedCost.toLocaleString()}
                      <span className="text-[0.9rem] font-semibold text-text-muted ml-1.5">INR</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-t border-border-primary pt-4 text-[0.9rem]">
                    <div>
                      <div className="text-[0.75rem] text-text-muted">Target Duration:</div>
                      <div className="font-semibold text-text-secondary">{timeline}</div>
                    </div>
                    <div>
                      <div className="text-[0.75rem] text-text-muted">Effort:</div>
                      <div className="font-semibold text-text-secondary">~{estimatedHours} hrs</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-[0.75rem] text-text-muted border-t border-border-primary pt-4 mt-6">
                Quotes are estimations based on development metrics. Final contract proposals are customized during scoping calls.
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
