import { computed, inject, Service, Signal, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { DealsAPI } from '@core/api/deals-api';
import { components } from '@core/model/api.model';
import { tap, throwError } from 'rxjs';
import { Deal } from '../model/deal';
import { dealSchema } from '../model/deal.schema';

type DealsById = Readonly<Record<Deal['id'], Deal>>;
type Contact = Required<components['schemas']['Contact']>;
type ContactsById = Readonly<Record<Contact['id'], Contact>>;

@Service()
export class DealsStore {
  dealsAPI = inject(DealsAPI);

  filter = signal('');

  // Entity cache, updated immutably on load and save
  private readonly dealsCache = signal<DealsById>({});
  readonly dealsById = this.dealsCache.asReadonly();

  // Singleton
  readonly dealsResource = rxResource({
    params: () => ({ filter: this.filter() }),
    stream: ({ params }) => {
      return this.dealsAPI.fetchDeals(params.filter).pipe(tap((deals) => this.upsertDeals(deals)));
    },
    defaultValue: [],
  });

  loadDeal(id: Deal['id']) {
    return this.dealsAPI.fetchDeal(id).pipe(tap((deal) => this.upsertDeal(deal)));
  }

  selectDealById(id: Signal<Deal['id'] | undefined>) {
    return computed(() => {
      const key = id();
      return key ? this.dealsById()[key] : undefined;
    });
  }

  saveDeal(draft: Deal) {
    const parsed = dealSchema.safeParse(draft);
    if (!parsed.success) {
      return throwError(() => parsed.error);
    }

    return this.dealsAPI.saveDeal(parsed.data.id, parsed.data).pipe(
      tap((saved) => {
        this.upsertDeal(saved);
        this.dealsResource.reload();
      }),
    );
  }

  // Contact entity cache, updated immutably on load
  private readonly contactsCache = signal<ContactsById>({});
  readonly contactsById = this.contactsCache.asReadonly();

  // Component local instances
  getContactResource = (id: Signal<Contact['id'] | undefined>) =>
    rxResource({
      params: () => (id() ? { id: id()! } : undefined),
      stream: ({ params }) =>
        this.dealsAPI.fetchContactById(params.id).pipe(tap((contact) => this.upsertContact(contact))),
    });

  selectContactName(id: Signal<Contact['id'] | undefined>) {
    return computed(() => {
      const key = id();
      const contact = key ? this.contactsById()[key] : undefined;
      return contact ? `${contact.firstName} ${contact.lastName}` : ' No info ';
    });
  }

  private upsertContact(contact: Contact) {
    this.contactsCache.update((cache) => ({ ...cache, [contact.id]: contact }));
  }

  private upsertDeal(deal: Deal) {
    this.dealsCache.update((cache) => ({ ...cache, [deal.id]: deal }));
  }

  private upsertDeals(deals: Deal[]) {
    this.dealsCache.update((cache) => ({
      ...cache,
      ...Object.fromEntries(deals.map((deal) => [deal.id, deal])),
    }));
  }

  createDeal(draft: Deal) {
    const parsed = dealSchema.safeParse(draft);
    if (!parsed.success) {
      throw parsed.error;
    }

    console.log('Saving...', parsed.data);
  }
}
