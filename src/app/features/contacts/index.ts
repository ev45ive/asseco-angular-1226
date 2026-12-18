// Public API of the contacts feature. Must not re-export anything that imports the deals feature UI.
export type { Contact, ContactStatus, ContactTask } from './model/contact';
export { fullName, initials } from './model/contact.rules';
export { ContactsStore } from './data/contacts.store';
