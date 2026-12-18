import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { components } from '@core/model/api.model';
import type { Deal, Task } from '@feature/deals';
import { forkJoin, map, Observable, of, switchMap } from 'rxjs';
import { Contact, ContactTask } from '../model/contact';

type SearchResponse = components['schemas']['ContactSearchResponse'];
type DealsResponse = components['schemas']['PagingObject_Deal'];

export interface ContactRelated {
  deals: Deal[];
  tasks: ContactTask[];
}

@Service()
export class ContactsApi {
  private readonly http = inject(HttpClient);

  searchContacts(q = '') {
    const params = { limit: 100, ...(q ? { q } : {}) };
    return this.http
      .get<SearchResponse>('/contacts', { params })
      .pipe(map((resp) => (resp.contacts?.items ?? []) as Contact[]));
  }

  fetchContact(id: Contact['id']) {
    return this.http.get<Contact>(`/contacts/${id}`);
  }

  // The API has no contact -> deals / tasks endpoints, so they are composed from /deals and /deals/:id/tasks
  fetchRelated(contactId: Contact['id']): Observable<ContactRelated> {
    return this.http.get<DealsResponse>('/deals').pipe(
      map((resp) => ((resp.items ?? []) as Deal[]).filter((deal) => deal.contactId === contactId)),
      switchMap((deals) =>
        (deals.length
          ? forkJoin(deals.map((deal) => this.fetchDealTasks(deal.id)))
          : of<ContactTask[][]>([])
        ).pipe(map((tasks) => ({ deals, tasks: tasks.flat() }))),
      ),
    );
  }

  private fetchDealTasks(dealId: Deal['id']) {
    return this.http
      .get<Task[]>(`/deals/${dealId}/tasks`)
      .pipe(map((tasks) => tasks.map((task): ContactTask => ({ ...task, dealId }))));
  }
}
