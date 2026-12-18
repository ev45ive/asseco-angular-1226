import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Deal, DealStageBadge } from '@feature/deals';
import { UiCard } from '@shared/ui';

@Component({
  selector: 'app-contact-related-deals',
  imports: [CurrencyPipe, RouterLink, UiCard, DealStageBadge],
  template: `
    <section ui-card aria-labelledby="related-deals-heading">
      <h3 id="related-deals-heading" class="text-title-lg">Related Deals</h3>
      <ul class="grid gap-3">
        @for (deal of deals(); track deal.id) {
          <li>
            <a
              class="flex items-center justify-between gap-3 rounded-sm border border-outline p-3 hover:bg-surface-container-high focus-visible:outline-2 focus-visible:outline-primary"
              [routerLink]="['/deals', deal.id]"
            >
              <span class="grid min-w-0 gap-1">
                <span class="text-title-sm wrap-break-word">{{ deal.title }}</span>
                <span class="text-body-sm">{{ deal.description }}</span>
              </span>
              <span class="flex shrink-0 items-center gap-3">
                <span class="text-title-md">{{ deal.value | currency: 'USD' : 'symbol' : '1.0-0' }}</span>
                <deal-stage-badge [stage]="deal.stage" />
              </span>
            </a>
          </li>
        } @empty {
          <li class="text-body-sm text-on-surface-variant">No related deals.</li>
        }
      </ul>
    </section>
  `,
  host: { class: 'block' },
})
export class ContactRelatedDeals {
  readonly deals = input<Deal[]>([]);
}
