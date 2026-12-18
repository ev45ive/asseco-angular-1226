import { HttpClient } from '@angular/common/http';
import { Inject, inject, Injectable, Service } from '@angular/core';
import { components, paths } from '@core/model/api.model';
import { Deal } from '@feature/deals/model/deal';
import { delayWhen, map, Observable, pipe, switchMap, tap } from 'rxjs';

// @Injectable({providedIn:'root'}) // Shared singleton

@Service()
export class Auth {
  getAuthHeaders() {
    return { Authorization: `Bearer ${'mock-access-u1'}` };
  }
}

@Service()
export class DealsAPI {
  http = inject(HttpClient);
  auth = inject(Auth);

  API_URL = 'http://localhost:3000/api';

  transformDeal = (deal: components['schemas']['Deal']): Deal => {
    return { ...deal, contactName: '??' } as Deal;
  };

  fetchDeals() {
    type APIDealsPath = paths['/deals']['get'];
    type APIDealResponse = APIDealsPath['responses']['200']['content']['application/json'];

    return this.http
      .get<Required<APIDealResponse>>(this.API_URL + ('/deals' satisfies keyof paths), {
        headers: { ...this.auth.getAuthHeaders() },
      })
      .pipe(
        map((resp) => resp.items),
        map((items) => items.map(this.transformDeal)),
      );
  }

  fetchDeal(id: string) {
    type APIDealPath = paths['/deals/{dealId}']['get'];
    type APIDealResponse = APIDealPath['responses']['200']['content']['application/json'];

    return (
      this.http
        .get<Required<APIDealResponse>>(this.API_URL + `/deals/${id}`, {
          headers: { ...this.auth.getAuthHeaders() },
        })
        //   .pipe(map(this.transformDeal));
        .pipe(
          switchMap((deal) => {
            return this.fetchContactById(deal.contactId).pipe(
              map((contact) => {
                return { ...deal, contactName: `${contact.firstName} ${contact.lastName}` };
              }),
            );
          }),
        )
    );
  }
  fetchContactById(id: string) {
    return this.http.get<Contact>(this.API_URL + '/contacts/' + id, {
      headers: { ...this.auth.getAuthHeaders() },
    });
  }
}

type Contact = Required<components['schemas']['Contact']>;
