import { Component, input } from '@angular/core';
import { Deal } from '../../model/deal';

@Component({
  imports: [],
  selector: 'app-deal-list',
  styles: ``,
  template: `
    <div class="grid gap-2">
      @for (deal of deals(); track $index) {
        <div class="p-2">{{ deal.title }}</div>
      }
    </div>
    <button (click)="(0)">Test</button>
  `,
})
export class DealList {
  deals = input<Deal[]>([]);
}
