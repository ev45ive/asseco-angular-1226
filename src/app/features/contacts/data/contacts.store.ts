import { computed, inject, Service, Signal, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { tap } from 'rxjs';
import { Contact, ContactFilters } from '../model/contact';
import { EMPTY_CONTACT_FILTERS, fullName, matchesFilters } from '../model/contact.rules';
import { ContactsApi } from './contacts.api';

type ContactsById = Readonly<Record<Contact['id'], Contact>>;

@Service()
export class ContactsStore {
  private readonly api = inject(ContactsApi);

  readonly query = signal('');
  readonly filters = signal<ContactFilters>(EMPTY_CONTACT_FILTERS);

  // Entity cache, updated immutably on load
  private readonly contactsCache = signal<ContactsById>({});
  readonly contactsById = this.contactsCache.asReadonly();

  // Singleton
  readonly contactsResource = rxResource({
    params: () => ({ q: this.query() }),
    stream: ({ params }) => this.api.searchContacts(params.q).pipe(tap((contacts) => this.upsertContacts(contacts))),
    defaultValue: [],
  });

  // Advanced filters are applied client-side, the API supports only `q`
  readonly filteredContacts = computed(() =>
    this.contactsResource.value().filter((contact) => matchesFilters(contact, this.filters())),
  );

  loadContact(id: Contact['id']) {
    return this.api.fetchContact(id).pipe(tap((contact) => this.upsertContact(contact)));
  }

  selectContactById(id: Signal<Contact['id'] | undefined>) {
    return computed(() => {
      const key = id();
      return key ? this.contactsById()[key] : undefined;
    });
  }

  selectContactName(id: Signal<Contact['id'] | undefined>) {
    return computed(() => {
      const key = id();
      const contact = key ? this.contactsById()[key] : undefined;
      return contact ? fullName(contact) : ' No info ';
    });
  }

  // Component local instances
  getContactResource = (id: Signal<Contact['id'] | undefined>) =>
    rxResource({
      params: () => (id() ? { id: id()! } : undefined),
      stream: ({ params }) => this.loadContact(params.id),
    });

  getRelatedResource = (id: Signal<Contact['id'] | undefined>) =>
    rxResource({
      params: () => (id() ? { id: id()! } : undefined),
      stream: ({ params }) => this.api.fetchRelated(params.id),
    });

  private upsertContact(contact: Contact) {
    this.contactsCache.update((cache) => ({ ...cache, [contact.id]: contact }));
  }

  private upsertContacts(contacts: Contact[]) {
    this.contactsCache.update((cache) => ({
      ...cache,
      ...Object.fromEntries(contacts.map((contact) => [contact.id, contact])),
    }));
  }
}
