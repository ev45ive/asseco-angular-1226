import { CurrencyPipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Deal } from '@feature/deals/model/deal';
import { DealStageBadge } from '../deal-stage-badge/deal-stage-badge';

@Component({
  selector: 'app-deal-list-item',
  imports: [CurrencyPipe, DealStageBadge],
  host: {
    class: 'group block',
    '[attr.data-selected]': 'selected() ? "true" : null',
  },
  template: `
    <button type="button"
      class="flex w-full items-center justify-between gap-3 rounded-sm p-3 text-left hover:bg-surface-container-high focus-visible:outline-2 focus-visible:outline-primary group-data-[selected=true]:bg-secondary-container group-data-[selected=true]:text-on-secondary-container"
      [attr.aria-pressed]="selected()" 
      (click)="select.emit(deal().id)">

      <span class="grid min-w-0 gap-1">
        <span class="text-title-sm break-words">{{ deal().title }}</span>
        <span class="text-body-sm">{{ deal().value | currency:'USD' }}</span>
      </span>
      
      <deal-stage-badge class="shrink-0" [stage]="deal().stage" />
    </button>
  `,
})
export class DealListItem {
  deal = input.required<Deal>();
  selected = input(false);
  select = output<Deal['id']>();
}
