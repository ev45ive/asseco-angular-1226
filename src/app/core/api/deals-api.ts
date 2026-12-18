import { HttpClient } from '@angular/common/http';
import { Inject, inject, Injectable, Service } from '@angular/core';
import { paths } from '@core/model/api.model';
import { Deal } from '@feature/deals/model/deal';
import { map, tap } from 'rxjs';

type APIDealPath = paths['/deals']['get'];
type APIDealResponse = APIDealPath['responses']['200']['content']['application/json'];

// @Injectable({providedIn:'root'}) // Shared singleton

@Service()
export class DealsAPI {
  http = inject(HttpClient);

  fetchDeals() {
    // Unicast Observable - LAZY - RECIPE - 1-1
    return this.http
      .get<Required<APIDealResponse>>(
        'http://localhost:3000/api' + ('/deals' satisfies keyof paths),
        {
          headers: { Authorization: `Bearer ${'mock-access-u1'}` },
        },
      )
      .pipe(
        map((resp) => resp.items),
        map((items) =>
          items.map((deal) => {
            return { ...deal, contactName: '??' } as Deal;
          }),
        ),
      );
  }
}
