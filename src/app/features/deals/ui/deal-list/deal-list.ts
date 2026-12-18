import { Component, input, model, output } from '@angular/core';
import { Deal } from '@feature/deals/model/deal';
import { DealListItem } from '../deal-list-item/deal-list-item';

@Component({
  selector: 'app-deal-list',
  imports: [DealListItem],
  template: `
    <section class="grid gap-3" aria-labelledby="deals-heading">
      <div
        class="grid gap-2 rounded-sm border border-outline-variant bg-surface-container-lowest p-3"
      >
        <ng-content select="[deal-list-filter]" />
        <ul class="grid gap-1" aria-label="Deals">
          @for (deal of deals(); track deal.id) {
            <li>
              <app-deal-list-item
                [deal]="deal"
                [selected]="selectedId() === deal.id"
                (select)="selectedIdChange.emit($event)"
              />
            </li>
          } @empty {
            <li class="p-3 text-body-sm text-on-surface-variant">No deals found.</li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class DealList {
  deals = input<Deal[]>([]);
  selectedId = input<Deal['id'] | null>();
  selectedIdChange = output<Deal['id'] | null>();
}
