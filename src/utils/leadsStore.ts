export interface LeadItem {
  id: string;
  type: 'parceiro' | 'contato';
  name: string;
  contact: string;
  email?: string;
  phone?: string;
  cityState?: string;
  message?: string;
  createdAt: string;
  read?: boolean;
}

const STORAGE_KEY = 'easybyz_leads_records_v1';

const INITIAL_DEMO_LEADS: LeadItem[] = [
  {
    id: 'lead-1',
    type: 'parceiro',
    name: 'Golden Harvest Food Truck',
    contact: '+1 (312) 555-0192',
    phone: '+1 (312) 555-0192',
    cityState: 'Chicago, IL (EUA)',
    message: 'Precisamos do Easy Kioski para agilizar pedidos e reduzir taxas de pagamento nas feiras de fim de semana.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    read: false,
  },
  {
    id: 'lead-2',
    type: 'parceiro',
    name: 'Studio Bela Vista',
    contact: '+351 912 555 014',
    phone: '+351 912 555 014',
    cityState: 'Lisboa, Portugal',
    message: 'Interesse em plataforma de agendamento online e PWA próprio sem mensalidades engessadas.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
    read: true,
  },
  {
    id: 'lead-3',
    type: 'contato',
    name: 'Rafael Mendes',
    contact: 'rafael@sabormineiro.com.br',
    email: 'rafael@sabormineiro.com.br',
    message: 'Queremos um website sob medida com cardápio digital integrado para nossa loja em São Paulo e Sydney.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    read: false,
  },
];

export function getLeads(): LeadItem[] {
  if (typeof window === 'undefined') return INITIAL_DEMO_LEADS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DEMO_LEADS));
      return INITIAL_DEMO_LEADS;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to parse leads from storage', err);
    return INITIAL_DEMO_LEADS;
  }
}

export function saveLead(leadData: Omit<LeadItem, 'id' | 'createdAt'>): LeadItem {
  const current = getLeads();
  const newLead: LeadItem = {
    ...leadData,
    id: `lead-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    createdAt: new Date().toISOString(),
    read: false,
  };

  const updated = [newLead, ...current];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('easybyz-leads-updated'));
  } catch (err) {
    console.error('Failed to save lead', err);
  }
  return newLead;
}

export function deleteLead(id: string): void {
  const current = getLeads();
  const filtered = current.filter((l) => l.id !== id);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    window.dispatchEvent(new Event('easybyz-leads-updated'));
  } catch (err) {
    console.error('Failed to delete lead', err);
  }
}

export function markLeadAsRead(id: string, read: boolean = true): void {
  const current = getLeads();
  const updated = current.map((l) => (l.id === id ? { ...l, read } : l));
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('easybyz-leads-updated'));
  } catch (err) {
    console.error('Failed to update lead status', err);
  }
}

export function clearAllLeads(): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    window.dispatchEvent(new Event('easybyz-leads-updated'));
  } catch (err) {
    console.error('Failed to clear leads', err);
  }
}
