import { CurrencyPipe } from '@angular/common';
import { Component, computed, input, model, signal } from '@angular/core';
import { Deal } from '../../model/deal';

@Component({
  selector: 'app-deal-list', imports: [CurrencyPipe],
  template: `
    <div class="deal-list">
      <label class="deal-search"><span class="sr-only">Filter deals</span><input placeholder="Filter deals..." [value]="filter()" (input)="filter.set($any($event.target).value)" /><span aria-hidden="true">⌕</span></label>
      @for (deal of filteredDeals(); track deal.id) {
        <button class="deal-list-item" [class.selected]="selectedId() === deal.id" [attr.aria-pressed]="selectedId() === deal.id" (click)="selectedId.set(deal.id)">
          <span class="deal-list-text"><strong [title]="deal.title">{{ deal.title }}</strong><small>{{ deal.value | currency:'USD':'symbol':'1.0-0' }}</small></span>
          <span class="deal-badge" [class]="'stage-' + deal.stage">{{ deal.stage }}</span>
        </button>
      } @empty { <p class="deal-empty">No deals found.</p> }
    </div>
  `,
})
export class DealList {
  deals = input<Deal[]>([]);
  selectedId = model<Deal['id'] | undefined>();
  filter = signal('');
  filteredDeals = computed(() => this.deals().filter(deal => deal.title.toLowerCase().includes(this.filter().toLowerCase().trim())));
}
