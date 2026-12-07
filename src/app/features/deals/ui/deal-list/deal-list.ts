import { Component, input, output } from '@angular/core';
import { Deal } from '../../model/deal';

@Component({
  imports: [],
  selector: 'app-deal-list',
  styles: ``,
  template: `
    <div class="grid gap-2">
      @for (deal of deals(); track $index) {
        <div class="p-2" (click)="selectedIdChange.emit(deal.id)">{{ deal.title }}</div>
      }
    </div>
  `,
})
export class DealList {
  deals = input<Deal[]>([]);

  selectedIdChange = output<Deal['id']>();
}
