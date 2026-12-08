import { Component, input, model, output } from '@angular/core';
import { Deal } from '../../model/deal';

@Component({
  imports: [],
  selector: 'app-deal-list',
  styles: ``,
  template: `
    <div class="grid gap-2">
      @for (deal of deals(); track $index) {
        <div
          class="p-2 border"
          [class.bg-red-500]="selectedId() === deal.id"
          (click)="selectedId.set(deal.id)"
        >
          {{ deal.title }}
        </div>
      }
      @empty {
        No Deals
      }
    </div>
  `,
})
export class DealList {
  deals = input<Deal[]>([]);

  selectedId = model<Deal['id'] | null>();

  // selectedId = input<Deal['id']>('');
  // selectedIdChange = output<Deal['id']>();
}
