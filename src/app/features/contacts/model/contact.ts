import { Task } from '@feature/deals';

export type ContactStatus = 'lead' | 'prospect' | 'customer' | 'churned';

export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  status: ContactStatus;
  phone?: string;
  avatarUrl?: string;
  notes?: string;
  createdAt?: string;
}

export type ContactTask = Task & { dealId: string };

export type ContactFilterField = 'firstName' | 'lastName' | 'phone' | 'notes';

export interface ContactCustomFilter {
  field: ContactFilterField | '';
  value: string;
}

export interface ContactFilters {
  company: string;
  status: ContactStatus | '';
  email: string;
  custom: ContactCustomFilter[];
}
