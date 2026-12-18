import { CurrencyPipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Deal } from '@feature/deals/model/deal';
import { DealStageBadge } from '../deal-stage-badge/deal-stage-badge';

@Component({
  selector: 'app-deal-list-item',
  imports: [CurrencyPipe, DealStageBadge, RouterLink, RouterLinkActive],
  host: {
    class: 'block',
  },
  template: `
    <a
      class="flex w-full items-center justify-between gap-3 rounded-sm p-3 text-left hover:bg-surface-container-high focus-visible:outline-2 focus-visible:outline-primary"
      [routerLink]="[deal().id]"
      routerLinkActive="bg-secondary-container text-on-secondary-container"
      [ariaCurrentWhenActive]="true"
    >
      <span class="grid min-w-0 gap-1">
        <span class="text-title-sm wrap-break-word">{{ deal().title }}</span>
        <span class="text-body-sm">{{ deal().value | currency:'USD' }}</span>
      </span>

      <deal-stage-badge class="shrink-0" [stage]="deal().stage" />
    </a>
  `,
})
export class DealListItem {
  deal = input.required<Deal>();
}
