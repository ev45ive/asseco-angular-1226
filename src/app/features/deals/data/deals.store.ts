import { inject, Service, Signal, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { DealsAPI } from '@core/api/deals-api';
import { Deal } from '../model/deal';

@Service()
export class DealsStore {
  dealsAPI = inject(DealsAPI);

  filter = signal('');

  // Singleton
  readonly dealsResource = rxResource({
    params: (ctx) => ({ filter: this.filter() }),
    stream: ({ params }) => {
      return this.dealsAPI.fetchDeals(params.filter);
    },
    defaultValue: [],
  });

  // Comopnent local instances
  getDealResource = (id: Signal<Deal['id'] | undefined>) =>
    rxResource({
      params: (ctx) => {
        return id() ? { id: id()! } : undefined;
      },
      stream: ({ params }) => {
        return this.dealsAPI.fetchDeal(params.id);
      },
    });

  saveDeal(draft: Deal) {
    console.log('Saving...', draft);

    this.dealsAPI.saveDeal(draft.id, draft).subscribe(() => {
      this.dealsResource.reload();
    });
  }

  createDeal(draft: Deal) {
    console.log('Saving...', draft);
  }
}
