import { create } from 'zustand';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  services: string[];
  timeline: string;
  budget: string;
  estimatedCost: string;
  hours: number;
  description: string;
  date: string;
  status: string;
}

interface LeadsState {
  leads: Lead[];
  activityLogs: string[];
  fetchLeads: () => Promise<void>;
  addLead: (lead: Omit<Lead, 'id' | 'date' | 'status'>) => Promise<void>;
  deleteLead: (id: string) => Promise<void>;
  changeStatus: (id: string) => Promise<void>;
  clearLeads: () => Promise<void>;
  logActivity: (message: string) => void;
}

export const useLeadsStore = create<LeadsState>((set, get) => ({
  leads: [],
  activityLogs: [],

  logActivity: (message) => {
    const timeStr = new Date().toLocaleTimeString();
    set((state) => ({
      activityLogs: [`[${timeStr}] ${message}`, ...state.activityLogs.slice(0, 19)],
    }));
  },

  fetchLeads: async () => {
    try {
      const res = await fetch('/api/inquiries');
      if (res.ok) {
        const data = await res.json();
        set({ leads: data });
      }
    } catch (_) {
      // Fallback to local storage if API fails
      const stored = localStorage.getItem('kpr_apex_leads');
      if (stored) {
        set({ leads: JSON.parse(stored) });
      }
    }
  },

  addLead: async (leadData) => {
    const newLead: Lead = {
      ...leadData,
      id: 'L-' + Math.floor(1000 + Math.random() * 9000),
      date: new Date().toISOString().split('T')[0],
      status: 'Pending Service',
    };

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newLead),
      });
      if (res.ok) {
        await get().fetchLeads();
      }
    } catch (_) {
      const updated = [newLead, ...get().leads];
      set({ leads: updated });
      localStorage.setItem('kpr_apex_leads', JSON.stringify(updated));
    }

    get().logActivity(`Inquiry registered for ${newLead.name} (${newLead.company}).`);
  },

  deleteLead: async (id) => {
    try {
      const res = await fetch(`/api/inquiries?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        await get().fetchLeads();
      }
    } catch (_) {
      const updated = get().leads.filter((l) => l.id !== id);
      set({ leads: updated });
      localStorage.setItem('kpr_apex_leads', JSON.stringify(updated));
    }
    get().logActivity(`Lead ID ${id} was deleted.`);
  },

  changeStatus: async (id) => {
    const statuses = ['Pending Service', 'Order Completed', 'Rejected'];
    const updated = get().leads.map((lead) => {
      if (lead.id === id) {
        const nextIndex = (statuses.indexOf(lead.status) + 1) % statuses.length;
        const nextStatus = statuses[nextIndex];
        get().logActivity(`Lead ${id} status updated to: ${nextStatus}`);
        return { ...lead, status: nextStatus };
      }
      return lead;
    });

    set({ leads: updated });
    localStorage.setItem('kpr_apex_leads', JSON.stringify(updated));

    // Optional: PUT to API if available
    try {
      await fetch('/api/inquiries', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: updated.find(l => l.id === id)?.status }),
      });
    } catch (_) {}
  },

  clearLeads: async () => {
    try {
      await fetch('/api/inquiries?all=true', { method: 'DELETE' });
      set({ leads: [] });
    } catch (_) {
      set({ leads: [] });
      localStorage.setItem('kpr_apex_leads', JSON.stringify([]));
    }
    get().logActivity('Lead database cleared.');
  },
}));
