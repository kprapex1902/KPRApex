"use client";

import React, { useState, useEffect } from 'react';
import { useLeadsStore, Lead } from '@/store/leadsStore';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { AIAssistant } from '@/components/ui/AIAssistant';
import {
  LayoutDashboard,
  Users,
  TrendingUp,
  Briefcase,
  DollarSign,
  UserCheck,
  Trash2,
  ShieldAlert,
  PlusCircle,
  Activity,
  Lock,
  ArrowRight,
  ShieldCheck,
  Phone,
  Download,
  Printer,
  Settings,
  ListFilter,
  ArrowUpDown,
  CheckCircle2
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as ChartTooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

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

export default function AdminPortal() {
  const {
    leads,
    activityLogs,
    fetchLeads,
    addLead,
    deleteLead,
    changeStatus,
    clearLeads,
    logActivity
  } = useLeadsStore();

  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState(false);
  const [activeTab, setActiveTab] = useState<'inquiries' | 'analytics' | 'pricing' | 'logs'>('inquiries');
  const [isMounted, setIsMounted] = useState(false);

  // Sorting & Filtering states
  const [statusFilter, setStatusFilter] = useState('all');
  const [serviceFilter, setServiceFilter] = useState('all');
  const [sortField, setSortField] = useState<'date' | 'cost' | 'id'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // Dynamic Pricing states
  const [plans, setPlans] = useState<PlanConfig[]>([]);
  const [services, setServices] = useState<ServiceConfig[]>([]);
  const [pricingSaving, setPricingSaving] = useState(false);
  const [pricingSuccess, setPricingSuccess] = useState(false);
  const [visitorCount, setVisitorCount] = useState(1);

  const loadVisitorCount = async () => {
    try {
      const res = await fetch('/api/visitors');
      if (res.ok) {
        const data = await res.json();
        setVisitorCount(data.visitors || 1);
      }
    } catch (err) {
      console.error('Failed to load visitor count:', err);
    }
  };

  useEffect(() => {
    setIsMounted(true);
    const savedAuth = sessionStorage.getItem('kpr_apex_authenticated');
    if (savedAuth === 'true') {
      setIsAuthenticated(true);
      fetchLeads();
      loadPlans();
      loadVisitorCount();
    }
  }, []);

  const loadPlans = async () => {
    try {
      const res = await fetch('/api/plans');
      if (res.ok) {
        const data = await res.json();
        setPlans(data.plans || []);
        setServices(data.services || []);
      }
    } catch (err) {
      console.error('Failed to load plans config:', err);
    }
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'RadhaKrishna') {
      setIsAuthenticated(true);
      setAuthError(false);
      sessionStorage.setItem('kpr_apex_authenticated', 'true');
      fetchLeads();
      loadPlans();
      loadVisitorCount();
      logActivity('Security access granted. Admin session initialized.');
    } else {
      setAuthError(true);
      setPassword('');
      logActivity('Failed administrative access attempt. Warning triggered.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('kpr_apex_authenticated');
    logActivity('Admin session terminated successfully.');
  };

  const handleAddMockLead = () => {
    const names = ['Aarav Sharma', 'Priya Patel', 'Rahul Verma', 'Ananya Iyer', 'Vikram Singh'];
    const companies = ['Sharma Logistics', 'Patel Exports', 'Verma Tech Solutions', 'Iyer Analytics', 'Singh Industries'];
    const phones = ['9999911111', '9876543210', '9988776655', '8877665544', '7766554433'];
    const planOptions = ['Basic Plan', 'Advanced Plan', 'Premium Plan (with Hosting)'];
    const costs = ['₹25,000', '₹75,000', '₹1,50,000'];
    const serviceSelections = [
      ['Frontend Websites'],
      ['Frontend Websites', 'Data Analysis Dashboard'],
      ['Full Stack Websites', 'AI ML Projects', 'Data Science Projects'],
      ['Presentations', 'Frontend Websites']
    ];
    
    const idx = Math.floor(Math.random() * names.length);
    const randomName = names[idx];
    const randomCompany = companies[idx];
    const randomPhone = phones[idx];
    const randomPlanIdx = Math.floor(Math.random() * planOptions.length);
    const randomPlan = planOptions[randomPlanIdx];
    const randomServices = serviceSelections[Math.floor(Math.random() * serviceSelections.length)];
    const cost = costs[randomPlanIdx];

    addLead({
      name: randomName,
      email: `${randomName.toLowerCase().replace(' ', '.')}@${randomCompany.toLowerCase().replace(' ', '')}.in`,
      phone: randomPhone,
      company: randomCompany,
      services: [randomPlan, ...randomServices],
      timeline: '1-3 months',
      budget: '₹50K - ₹100K',
      estimatedCost: cost,
      hours: Math.floor(60 + Math.random() * 120),
      description: `Mock order for custom solutions. Client selected ${randomPlan} and add-on elements.`,
    });
  };

  // Dynamic Pricing Forms Handler
  const handlePlanPriceChange = (id: string, value: number) => {
    setPlans(plans.map(p => p.id === id ? { ...p, price: value } : p));
  };

  const handleServicePriceChange = (id: string, value: number) => {
    setServices(services.map(s => s.id === id ? { ...s, price: value } : s));
  };

  const handleSavePricing = async (e: React.FormEvent) => {
    e.preventDefault();
    setPricingSaving(true);
    setPricingSuccess(false);
    try {
      const res = await fetch('/api/plans', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plans, services }),
      });
      if (res.ok) {
        setPricingSuccess(true);
        logActivity('Dynamic pricing models updated successfully by Administrator.');
        setTimeout(() => setPricingSuccess(false), 3000);
      }
    } catch (err) {
      console.error('Failed to save prices:', err);
    } finally {
      setPricingSaving(false);
    }
  };

  // CSV Data Downloader
  const downloadCSV = () => {
    if (leads.length === 0) return;
    const headers = ['Inquiry ID', 'Client Name', 'Email', 'Phone', 'Company', 'Requested Plans/Services', 'Est. Cost', 'Submitted Date', 'Status', 'Description'];
    const rows = leads.map(l => [
      l.id,
      `"${l.name.replace(/"/g, '""')}"`,
      l.email,
      `"${l.phone || ''}"`,
      `"${(l.company || 'N/A').replace(/"/g, '""')}"`,
      `"${(l.services || []).join(', ').replace(/"/g, '""')}"`,
      `"${l.estimatedCost}"`,
      l.date,
      l.status,
      `"${(l.description || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `kpr_apex_inquiries_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    logActivity('Exported CRM lead logs to CSV file format.');
  };

  // PDF Data Report Printer
  const exportPDF = () => {
    if (leads.length === 0) return;
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    const tableRows = leads.map(l => `
      <tr style="border-bottom: 1px solid #ddd; font-size: 13px;">
        <td style="padding: 10px; font-weight: bold; color: #8B5CF6;">${l.id}</td>
        <td style="padding: 10px;">
          <strong>${l.name}</strong><br/>
          <span style="color: #666; font-size: 11px;">${l.email}</span><br/>
          <span style="color: #666; font-size: 11px;">Tel: ${l.phone || 'N/A'}</span>
        </td>
        <td style="padding: 10px;">${l.company}</td>
        <td style="padding: 10px; font-size: 11px;">${l.services.join(', ')}</td>
        <td style="padding: 10px; font-weight: bold;">${l.estimatedCost}</td>
        <td style="padding: 10px;">${l.date}</td>
        <td style="padding: 10px;"><span style="padding: 3px 8px; border-radius: 12px; font-size: 10px; font-weight: bold; background: #eee;">${l.status}</span></td>
      </tr>
    `).join('');

    printWindow.document.write(`
      <html>
        <head>
          <title>KPR Apex Inquiries Report</title>
          <style>
            body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #333; margin: 30px; }
            h1 { font-size: 24px; font-weight: bold; margin-bottom: 5px; }
            p { font-size: 12px; color: #666; margin-top: 0; margin-bottom: 25px; }
            table { width: 100%; border-collapse: collapse; text-align: left; }
            th { padding: 12px 10px; background: #f4f4f5; font-size: 12px; text-transform: uppercase; font-weight: bold; border-bottom: 2px solid #ddd; }
          </style>
        </head>
        <body>
          <h1>KPR Apex — Inquiries Telemetry Report</h1>
          <p>Generated on: ${new Date().toLocaleString()} | Active lead inquiries count: ${leads.length}</p>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Contact</th>
                <th>Company</th>
                <th>Requested Services</th>
                <th>Cost</th>
                <th>Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${tableRows}
            </tbody>
          </table>
          <script>
            window.onload = function() {
              window.print();
              window.close();
            }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
    logActivity('Triggered print/PDF compiler utility for dashboard lead rows.');
  };

  // Sort and Filter logic
  const handleSortToggle = (field: 'date' | 'cost' | 'id') => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const getFilteredAndSortedLeads = () => {
    let result = [...leads];

    // Status Filter
    if (statusFilter !== 'all') {
      result = result.filter(l => l.status === statusFilter);
    }

    // Service Filter
    if (serviceFilter !== 'all') {
      result = result.filter(l => 
        l.services.some(s => s.toLowerCase().includes(serviceFilter.toLowerCase()))
      );
    }

    // Sort Inquiries
    result.sort((a, b) => {
      let comparison = 0;
      if (sortField === 'date') {
        comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
      } else if (sortField === 'cost') {
        const costA = parseInt(a.estimatedCost.replace(/[^0-9]/g, ''), 10) || 0;
        const costB = parseInt(b.estimatedCost.replace(/[^0-9]/g, ''), 10) || 0;
        comparison = costA - costB;
      } else if (sortField === 'id') {
        comparison = a.id.localeCompare(b.id);
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });

    return result;
  };

  const processedLeads = getFilteredAndSortedLeads();

  // Metric Calculation
  const totalRevenuePipeline = leads.reduce((sum, lead) => {
    const num = parseInt(lead.estimatedCost.replace(/[^0-9]/g, ''), 10);
    return sum + (isNaN(num) ? 0 : num);
  }, 0);

  const averageHours = leads.length > 0 
    ? Math.round(leads.reduce((sum, l) => sum + l.hours, 0) / leads.length) 
    : 0;

  // Analytics mockup charts
  const trafficData = [
    { name: 'Mon', visitors: 1200, conversions: 42 },
    { name: 'Tue', visitors: 1900, conversions: 58 },
    { name: 'Wed', visitors: 1500, conversions: 48 },
    { name: 'Thu', visitors: 2200, conversions: 72 },
    { name: 'Fri', visitors: 2600, conversions: 89 },
    { name: 'Sat', visitors: 1800, conversions: 54 },
    { name: 'Sun', visitors: 2400, conversions: 81 },
  ];

  const acquisitionChannels = [
    { name: 'Organic Search', percentage: 45 },
    { name: 'Direct Traffic', percentage: 28 },
    { name: 'Social / Ref', percentage: 18 },
    { name: 'Partnerships', percentage: 9 },
  ];

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col">
      <Navbar />

      <main className="flex-grow pt-[100px] pb-20 px-6 max-w-[1200px] mx-auto w-full">
        {!isAuthenticated ? (
          /* Password Authentication Gate Screen */
          <div className="max-w-[450px] mx-auto mt-16 relative z-10">
            <div className="glass-panel p-8 rounded-3xl border border-border-primary bg-bg-card/45 shadow-2xl text-center">
              <div className="w-16 h-16 rounded-full bg-brand-primary/10 border border-brand-primary/30 flex items-center justify-center mx-auto mb-6 text-brand-accent">
                <Lock size={30} />
              </div>
              
              <h1 className="text-[1.8rem] font-bold font-display leading-tight">Admin Gateway</h1>
              <p className="text-[0.9rem] text-text-secondary mt-2 mb-6">
                Security authorization is required to access the KPR Apex lead CRM and telemetry dashboard.
              </p>

              <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
                <div>
                  <label className="block text-[0.8rem] text-text-secondary uppercase font-bold mb-2">
                    Security Passcode
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full p-4 rounded-xl border border-border-primary bg-bg-primary text-text-primary text-[1.1rem] tracking-widest text-center focus:outline-none focus:border-brand-accent transition-colors"
                  />
                </div>

                {authError && (
                  <div className="text-[0.82rem] text-red-500 font-semibold text-center mt-2 flex items-center justify-center gap-1.5 bg-red-500/10 border border-red-500/20 p-2.5 rounded-lg">
                    <ShieldAlert size={14} /> Invalid Passcode. Access Denied.
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl font-display font-semibold text-white bg-gradient-to-r from-brand-accent to-brand-secondary shadow-lg shadow-brand-secondary/20 hover:opacity-95 transition-opacity flex items-center justify-center gap-2 cursor-pointer mt-4"
                >
                  Authorize System <ArrowRight size={16} />
                </button>
              </form>
            </div>
          </div>
        ) : (
          /* Authenticated Admin Dashboard Portal */
          <div>
            {/* Header bar */}
            <div className="flex justify-between items-center flex-wrap gap-4 py-8">
              <div>
                <div className="flex items-center gap-2 text-brand-accent font-semibold text-[0.9rem]">
                  <ShieldCheck size={18} />
                  <span>Authorized Secure Session</span>
                </div>
                <h1 className="text-[2.2rem] font-bold font-display mt-2">Digital HQ CRM</h1>
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={handleAddMockLead}
                  className="px-4 py-2 rounded-xl border border-border-primary bg-bg-secondary text-[0.85rem] font-semibold flex items-center gap-1.5 hover:bg-border-primary cursor-pointer transition-colors"
                >
                  <PlusCircle size={14} /> Add Mock Order
                </button>
                <button
                  onClick={clearLeads}
                  className="px-4 py-2 rounded-xl border border-red-500/20 bg-red-500/5 text-[0.85rem] font-semibold text-red-500 hover:bg-red-500/10 cursor-pointer transition-colors"
                >
                  Clear DB
                </button>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-xl border border-border-primary bg-bg-card hover:bg-border-primary text-[0.85rem] font-semibold text-text-primary cursor-pointer transition-colors"
                >
                  Log Out
                </button>
              </div>
            </div>

            {/* 4 KPIs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              {/* Card 1 */}
              <div className="glass-panel p-5 rounded-2xl bg-bg-card/30">
                <div className="flex justify-between text-text-muted mb-3">
                  <span className="text-[0.85rem] font-bold">Monthly Visitors</span>
                  <Users size={18} />
                </div>
                <div className="text-[1.8rem] font-extrabold font-display leading-none">{visitorCount}</div>
                <div className="flex items-center gap-1 text-[0.8rem] text-emerald-500 mt-2">
                  <TrendingUp size={12} />
                  <span>Unique sessions tracked</span>
                </div>
              </div>

              {/* Card 2 */}
              <div className="glass-panel p-5 rounded-2xl bg-bg-card/30">
                <div className="flex justify-between text-text-muted mb-3">
                  <span className="text-[0.85rem] font-bold">Conversion Rate</span>
                  <TrendingUp size={18} />
                </div>
                <div className="text-[1.8rem] font-extrabold font-display leading-none">
                  {visitorCount > 0 ? ((leads.length / visitorCount) * 100).toFixed(2) : '0.00'}%
                </div>
                <div className="flex items-center gap-1 text-[0.8rem] text-emerald-500 mt-2">
                  <TrendingUp size={12} />
                  <span>Inquiries to visitor ratio</span>
                </div>
              </div>

              {/* Card 3 */}
              <div className="glass-panel p-5 rounded-2xl bg-bg-card/30">
                <div className="flex justify-between text-text-muted mb-3">
                  <span className="text-[0.85rem] font-bold">Pending Orders</span>
                  <Briefcase size={18} />
                </div>
                <div className="text-[1.8rem] font-extrabold font-display leading-none">
                  {leads.filter(l => l.status === 'Pending Service').length}
                </div>
                <div className="text-[0.8rem] text-text-secondary mt-2">
                  Total listed inquiries: {leads.length}
                </div>
              </div>

              {/* Card 4 */}
              <div className="glass-panel p-5 rounded-2xl bg-bg-card/30">
                <div className="flex justify-between text-text-muted mb-3">
                  <span className="text-[0.85rem] font-bold">Pipeline Value (Rupees)</span>
                  <DollarSign size={18} className="text-brand-accent" />
                </div>
                <div className="text-[1.8rem] font-extrabold font-display leading-none text-brand-accent">
                  ₹{totalRevenuePipeline.toLocaleString()}
                </div>
                <div className="text-[0.8rem] text-text-secondary mt-2">
                  Avg build effort: {averageHours} hrs
                </div>
              </div>
            </div>

            {/* Tab Buttons */}
            <div className="flex border-b border-border-primary mb-6 justify-between items-center">
              <div className="flex">
                {(['inquiries', 'analytics', 'pricing', 'logs'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-3 text-[0.9rem] font-semibold border-b-2 cursor-pointer transition-all duration-200 capitalize ${
                      activeTab === tab
                        ? 'border-brand-primary text-text-primary'
                        : 'border-transparent text-text-muted hover:text-text-primary'
                    }`}
                  >
                    {tab === 'pricing' ? 'Plan Pricing Settings' : tab}
                  </button>
                ))}
              </div>

              {/* Export actions only visible on Inquiries Tab */}
              {activeTab === 'inquiries' && leads.length > 0 && (
                <div className="flex gap-2">
                  <button
                    onClick={downloadCSV}
                    className="px-3.5 py-1.5 rounded-lg border border-border-primary text-[0.8rem] font-semibold flex items-center gap-1.5 bg-bg-secondary hover:bg-border-primary cursor-pointer transition-colors"
                  >
                    <Download size={13} /> Export CSV
                  </button>
                  <button
                    onClick={exportPDF}
                    className="px-3.5 py-1.5 rounded-lg border border-border-primary text-[0.8rem] font-semibold flex items-center gap-1.5 bg-bg-secondary hover:bg-border-primary cursor-pointer transition-colors"
                  >
                    <Printer size={13} /> Export PDF
                  </button>
                </div>
              )}
            </div>

            {/* Main Panel Content */}
            <div className="glass-panel p-6 rounded-2xl bg-bg-card/25 shadow-inner">
              
              {/* TAB 1: Leads list table */}
              {activeTab === 'inquiries' && (
                <div>
                  {/* Sorting & Filter controls */}
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-6 bg-bg-primary/30 p-4 rounded-xl border border-border-primary">
                    <div className="flex items-center gap-4 flex-wrap">
                      <div className="flex items-center gap-2 text-[0.82rem] text-text-secondary">
                        <ListFilter size={14} className="text-brand-accent" />
                        <span>Filter Status:</span>
                        <select
                          value={statusFilter}
                          onChange={(e) => setStatusFilter(e.target.value)}
                          className="bg-bg-secondary border border-border-primary px-2.5 py-1 rounded text-text-primary focus:outline-none focus:border-brand-accent text-[0.82rem] cursor-pointer"
                        >
                          <option value="all">All Statuses</option>
                          <option value="Pending Service">Pending Service</option>
                          <option value="Order Completed">Order Completed</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </div>

                      <div className="flex items-center gap-2 text-[0.82rem] text-text-secondary">
                        <span>Filter Capabilities:</span>
                        <select
                          value={serviceFilter}
                          onChange={(e) => setServiceFilter(e.target.value)}
                          className="bg-bg-secondary border border-border-primary px-2.5 py-1 rounded text-text-primary focus:outline-none focus:border-brand-accent text-[0.82rem] cursor-pointer"
                        >
                          <option value="all">All Services</option>
                          <option value="Frontend">Frontend Websites</option>
                          <option value="Full Stack">Full Stack Websites</option>
                          <option value="Presentation">Presentations</option>
                          <option value="Dashboard">Data Analysis Dashboard</option>
                          <option value="AI ML">AI ML Projects</option>
                          <option value="Data Science">Data Science Projects</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleSortToggle('date')}
                        className={`px-3 py-1.5 rounded border text-[0.8rem] font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                          sortField === 'date' ? 'bg-brand-primary/10 border-brand-primary text-brand-accent' : 'border-border-primary hover:bg-bg-secondary'
                        }`}
                      >
                        Date <ArrowUpDown size={12} />
                      </button>
                      <button
                        onClick={() => handleSortToggle('cost')}
                        className={`px-3 py-1.5 rounded border text-[0.8rem] font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                          sortField === 'cost' ? 'bg-brand-primary/10 border-brand-primary text-brand-accent' : 'border-border-primary hover:bg-bg-secondary'
                        }`}
                      >
                        Cost <ArrowUpDown size={12} />
                      </button>
                      <button
                        onClick={() => handleSortToggle('id')}
                        className={`px-3 py-1.5 rounded border text-[0.8rem] font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                          sortField === 'id' ? 'bg-brand-primary/10 border-brand-primary text-brand-accent' : 'border-border-primary hover:bg-bg-secondary'
                        }`}
                      >
                        Order ID <ArrowUpDown size={12} />
                      </button>
                    </div>
                  </div>

                  {processedLeads.length === 0 ? (
                    <div className="text-center py-12 text-text-muted">
                      <ShieldAlert size={48} className="mx-auto mb-4 text-text-muted" />
                      <p className="font-bold">No leads matched filters in database.</p>
                      <p className="text-[0.85rem] mt-1">Submit inquiries via the contact wizard or add mock leads.</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[800px]">
                        <thead>
                          <tr className="border-b border-border-primary text-text-muted text-[0.8rem] uppercase font-bold">
                            <th className="p-3">ID</th>
                            <th className="p-3">Contact</th>
                            <th className="p-3">Company</th>
                            <th className="p-3">Capabilities / Plan</th>
                            <th className="p-3">Est. Cost (Rupees)</th>
                            <th className="p-3">Status</th>
                            <th className="p-3 text-center">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {processedLeads.map((lead) => (
                            <tr
                              key={lead.id}
                              className="border-b border-border-primary text-[0.9rem] hover:bg-white/2 transition-colors duration-150"
                            >
                              <td className="p-3 font-semibold text-brand-accent">{lead.id}</td>
                              <td className="p-3">
                                <div className="font-semibold text-text-primary">{lead.name}</div>
                                <div className="text-[0.75rem] text-text-muted">{lead.email}</div>
                                <div className="text-[0.75rem] text-brand-secondary flex items-center gap-1 mt-0.5 font-medium">
                                  <Phone size={10} />
                                  <span>{lead.phone || 'N/A'}</span>
                                </div>
                              </td>
                              <td className="p-3 text-text-secondary">{lead.company}</td>
                              <td className="p-3">
                                <div className="flex flex-wrap gap-1">
                                  {lead.services.slice(0, 3).map((s) => (
                                    <span key={s} className="text-[0.7rem] px-2.5 py-0.5 rounded bg-bg-secondary border border-border-primary text-text-secondary">
                                      {s}
                                    </span>
                                  ))}
                                  {lead.services.length > 3 && (
                                    <span className="text-[0.7rem] text-text-muted py-0.5">+{lead.services.length - 3} more</span>
                                  )}
                                </div>
                              </td>
                              <td className="p-3 font-semibold text-text-primary">{lead.estimatedCost}</td>
                              <td className="p-3">
                                <button
                                  onClick={() => changeStatus(lead.id)}
                                  className={`px-3 py-1 rounded-full text-[0.75rem] font-bold cursor-pointer transition-colors duration-150 ${
                                    lead.status === 'Pending Service' ? 'bg-blue-500/15 text-blue-500' :
                                    lead.status === 'Order Completed' ? 'bg-emerald-500/15 text-emerald-500' :
                                    'bg-red-500/15 text-red-500'
                                  }`}
                                >
                                  {lead.status}
                                </button>
                              </td>
                              <td className="p-3">
                                <div className="flex justify-center gap-2">
                                  <button
                                    onClick={() => changeStatus(lead.id)}
                                    title="Toggle Status"
                                    className="w-8 h-8 rounded-full border border-border-primary text-text-muted hover:text-text-primary flex items-center justify-center cursor-pointer transition-colors"
                                  >
                                    <UserCheck size={14} />
                                  </button>
                                  <button
                                    onClick={() => deleteLead(lead.id)}
                                    title="Delete Inquiry"
                                    className="w-8 h-8 rounded-full border border-border-primary text-red-500/40 hover:text-red-500 flex items-center justify-center cursor-pointer transition-colors"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: Performance Telemetry Analytics */}
              {activeTab === 'analytics' && (
                <div>
                  {isMounted ? (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      {/* Traffic Chart */}
                      <div>
                        <h3 className="text-[1.05rem] font-bold mb-4 font-display flex items-center gap-2">
                          <Activity size={16} className="text-brand-accent" />
                          Weekly Visitor Conversions
                        </h3>
                        <div className="bg-bg-primary/50 border border-border-primary p-4 rounded-xl h-[250px] w-full">
                          <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={trafficData}>
                              <defs>
                                <linearGradient id="visitorsGrad" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.2}/>
                                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                                </linearGradient>
                              </defs>
                              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                              <XAxis dataKey="name" stroke="#64748B" fontSize={11} />
                              <YAxis stroke="#64748B" fontSize={11} />
                              <ChartTooltip contentStyle={{ background: '#111827', borderColor: 'rgba(255,255,255,0.1)' }} />
                              <Area type="monotone" dataKey="visitors" stroke="#3B82F6" fillOpacity={1} fill="url(#visitorsGrad)" strokeWidth={2} />
                            </AreaChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                      {/* Channel Chart */}
                      <div>
                        <h3 className="text-[1.05rem] font-bold mb-4 font-display">Acquisition Channels</h3>
                        <div className="bg-bg-primary/50 border border-border-primary p-4 rounded-xl h-[250px] w-full">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={acquisitionChannels}>
                              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                              <XAxis dataKey="name" stroke="#64748B" fontSize={11} />
                              <YAxis stroke="#64748B" fontSize={11} />
                              <ChartTooltip contentStyle={{ background: '#111827', borderColor: 'rgba(255,255,255,0.1)' }} />
                              <Bar dataKey="percentage" fill="#8B5CF6" radius={[4, 4, 0, 0]} barSize={35} />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="h-[250px] flex items-center justify-center text-text-muted">Loading Analytics Modules...</div>
                  )}
                </div>
              )}

              {/* TAB 3: Pricing Config Settings */}
              {activeTab === 'pricing' && (
                <div>
                  <div className="flex items-center gap-2 text-[1.1rem] font-bold mb-4 font-display text-text-primary">
                    <Settings size={18} className="text-brand-accent" />
                    <span>Dynamic Scoping Price Configurator (Rupees ₹)</span>
                  </div>
                  <p className="text-[0.85rem] text-text-secondary mb-6 leading-relaxed">
                    Adjust base plan costs and add-on capability rates below. Changes will sync instantly to the Project Wizard and Services pages.
                  </p>

                  <form onSubmit={handleSavePricing} className="space-y-8">
                    {/* Base Tiers */}
                    <div>
                      <h4 className="text-[0.88rem] font-bold text-brand-secondary uppercase tracking-wider mb-4 border-b border-border-primary pb-2">
                        Core Base Plans (Base Price)
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {plans.map((plan) => (
                          <div key={plan.id} className="bg-bg-primary/40 border border-border-primary p-4 rounded-xl space-y-2">
                            <label className="block text-[0.82rem] font-bold text-text-primary">{plan.name}</label>
                            <span className="text-[0.72rem] text-text-muted block h-8">{plan.description}</span>
                            <div className="relative mt-2">
                              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted font-bold text-[0.95rem]">₹</span>
                              <input
                                type="number"
                                required
                                value={plan.price}
                                onChange={(e) => handlePlanPriceChange(plan.id, parseInt(e.target.value) || 0)}
                                className="w-full pl-7 pr-3 py-2 rounded-lg border border-border-primary bg-bg-secondary text-text-primary text-[0.95rem] focus:outline-none focus:border-brand-accent font-semibold"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Service Addons */}
                    <div>
                      <h4 className="text-[0.88rem] font-bold text-brand-accent uppercase tracking-wider mb-4 border-b border-border-primary pb-2">
                        Capabilities & Add-on Services Rates
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        {services.map((service) => (
                          <div key={service.id} className="bg-bg-primary/40 border border-border-primary p-4 rounded-xl space-y-2">
                            <label className="block text-[0.82rem] font-bold text-text-primary">{service.name}</label>
                            <div className="flex gap-2">
                              <div className="relative flex-grow">
                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted font-bold text-[0.85rem]">₹</span>
                                <input
                                  type="number"
                                  required
                                  value={service.price}
                                  onChange={(e) => handleServicePriceChange(service.id, parseInt(e.target.value) || 0)}
                                  className="w-full pl-7 pr-2 py-2 rounded-lg border border-border-primary bg-bg-secondary text-text-primary text-[0.88rem] focus:outline-none focus:border-brand-accent font-semibold"
                                />
                              </div>
                              <div className="w-[80px]">
                                <input
                                  type="number"
                                  title="Hours effort"
                                  placeholder="Hrs"
                                  required
                                  value={service.hours}
                                  onChange={(e) => {
                                    const hrs = parseInt(e.target.value) || 0;
                                    setServices(services.map(s => s.id === service.id ? { ...s, hours: hrs } : s));
                                  }}
                                  className="w-full px-2 py-2 rounded-lg border border-border-primary bg-bg-secondary text-text-primary text-[0.88rem] focus:outline-none focus:border-brand-accent text-center font-semibold"
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Success Notice / Save Button */}
                    <div className="flex items-center gap-4 pt-4 border-t border-border-primary">
                      <button
                        type="submit"
                        disabled={pricingSaving}
                        className="px-6 py-3 rounded-xl font-display font-semibold text-white bg-gradient-to-r from-brand-accent to-brand-secondary shadow-lg shadow-brand-secondary/20 hover:scale-[1.01] transition-all disabled:opacity-50 cursor-pointer"
                      >
                        {pricingSaving ? 'Saving Configurations...' : 'Save Pricing Models'}
                      </button>

                      {pricingSuccess && (
                        <span className="text-[0.85rem] text-emerald-500 font-bold flex items-center gap-1">
                          <CheckCircle2 size={16} /> Prices updated successfully!
                        </span>
                      )}
                    </div>
                  </form>
                </div>
              )}

              {/* TAB 4: Event logs */}
              {activeTab === 'logs' && (
                <div>
                  <h3 className="text-[1.05rem] font-bold mb-4 font-display">Live Telemetry Console</h3>
                  <div className="bg-black/80 border border-border-primary p-4 rounded-xl font-mono text-[0.8rem] text-emerald-400 h-[260px] overflow-y-auto space-y-2 leading-relaxed">
                    {activityLogs.length === 0 ? (
                      <div className="text-text-muted italic">&gt; Initializing log buffers. Console active.</div>
                    ) : (
                      activityLogs.map((log, idx) => (
                        <div key={idx} className="flex gap-2.5">
                          <span className="text-brand-secondary">&gt;</span>
                          <span>{log}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

            </div>
          </div>
        )}
      </main>

      <Footer />
      <AIAssistant />
    </div>
  );
}
