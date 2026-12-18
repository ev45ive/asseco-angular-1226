import { ContactFilterField, ContactStatus } from './contact';

export const CONTACT_STATUSES: readonly ContactStatus[] = ['lead', 'prospect', 'customer', 'churned'];

export const ContactStatusLabel: Record<ContactStatus, string> = {
  lead: 'Lead',
  prospect: 'Prospect',
  customer: 'Customer',
  churned: 'Churned',
};

export const CONTACT_FILTER_FIELDS: readonly ContactFilterField[] = [
  'firstName',
  'lastName',
  'phone',
  'notes',
];

export const ContactFilterFieldLabel: Record<ContactFilterField, string> = {
  firstName: 'First name',
  lastName: 'Last name',
  phone: 'Phone',
  notes: 'Notes',
};
