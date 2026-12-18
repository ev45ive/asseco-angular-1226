import { Contact, ContactFilters } from './contact';

export const EMPTY_CONTACT_FILTERS: ContactFilters = { company: '', status: '', email: '', custom: [] };

export const fullName = (contact: Pick<Contact, 'firstName' | 'lastName'>) =>
  `${contact.firstName} ${contact.lastName}`.trim();

export const initials = (contact: Pick<Contact, 'firstName' | 'lastName'>) =>
  `${contact.firstName.charAt(0)}${contact.lastName.charAt(0)}`.toUpperCase();

const includes = (value: string | undefined, needle: string) =>
  (value ?? '').toLowerCase().includes(needle.trim().toLowerCase());

export const matchesFilters = (contact: Contact, filters: ContactFilters) =>
  includes(contact.company, filters.company) &&
  includes(contact.email, filters.email) &&
  (!filters.status || contact.status === filters.status) &&
  filters.custom.every((c) => !c.field || !c.value.trim() || includes(contact[c.field], c.value));

export const hasActiveFilters = (filters: ContactFilters) =>
  !!(filters.company || filters.email || filters.status || filters.custom.some((c) => c.field && c.value));
