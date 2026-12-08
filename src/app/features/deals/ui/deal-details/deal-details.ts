import { CurrencyPipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Deal } from '../../model/deal';

@Component({
  selector: 'app-deal-details', imports: [CurrencyPipe],
  template: `
    @if (deal(); as deal) {
      <section class="deal-card" [attr.data-testid]="'deal_' + deal.id">
        <div class="deal-detail-heading"><h3>{{ deal.title }}</h3><span class="deal-badge" [class]="'stage-' + deal.stage">{{ deal.stage }}</span><button class="deal-outline" (click)="edit.emit(deal.id)">Edit</button></div>
        <p class="deal-description">{{ deal.description }}</p>
        <dl class="deal-facts"><div><dt>Value</dt><dd>{{ deal.value | currency:'USD':'symbol':'1.0-0' }}</dd></div><div><dt>Contact</dt><dd>{{ deal.contactName }}</dd></div><div><dt>Public</dt><dd>{{ deal.public ? 'Yes' : 'No' }}</dd></div></dl>
      </section>
    } @else { <section class="deal-card">Select deal to show details</section> }
  `,
})
export class DealDetails { readonly deal = input<Deal>(); edit = output<Deal['id']>(); }
