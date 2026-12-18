import { Component, computed, inject, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { SharedUI } from '@shared/ui';
import { Deal, DealStage } from '../../model/deal';
import { DealStageLabel } from '@feature/deals/model/deal-stage-config';
import { DealStageBadge } from '../deal-stage-badge/deal-stage-badge';
import { rxResource } from '@angular/core/rxjs-interop';
import { DealsAPI } from '@core/api/deals-api';

@Component({
  imports: [CurrencyPipe, SharedUI, DealStageBadge],
  selector: 'app-deal-details',
  template: `
    @if (deal(); as deal) {
      <ui-card class="h-full content-start">
        <div class="flex">
          <div class="min-w-0 flex-1">
            <h3 class="text-title-md" [title]="deal.title">{{ deal.title }}</h3>
            <p class="text-body-sm text-on-surface-variant">{{ deal.description }}</p>
          </div>
          <deal-stage-badge [stage]="deal.stage" />
        </div>

        <info-grid>
          <info-grid-item label="Value" [value]="deal.value | currency: 'USD'" />
          <info-grid-item label="Contact">
            @if (contactResource.isLoading()) {
              Loading contact ..
            } @else {
              <a href="#" class="underline">{{ contactName() }}</a>
            }
          </info-grid-item>
          <info-grid-item>
            <span info-grid-item-label> Public </span>
            <div
              [class]="{
                'text-red-500': deal.public,
                'text-green-500': !deal.public,
              }"
            >
              {{ deal.public ? 'Yes' : 'No' }}
            </div>
          </info-grid-item>
        </info-grid>

        <div class="flex items-center gap-2" role="">
          <button matButton="filled" type="button" (click)="onEdit()">Edit</button>
        </div>
      </ui-card>
    } @else {
      <div class="grid gap-5">Select deal to show details</div>
    }
  `,
  host: { class: 'block' },
})
export class DealDetails {
  readonly deal = input<Deal>();

  edit = output<Deal['id']>();

  api = inject(DealsAPI);

  contactResource = rxResource({
    params: () => this.deal()?.contactId,
    stream: ({ params }) => {
      return this.api.fetchContactById(params);
    },
  });
  contactName = computed(() => {
    const contact = this.contactResource.value();
    if (!contact) return ' No info ';

    return `${contact.firstName} ${contact.lastName}`;
  });

  onEdit(): void {
    const id = this.deal()?.id;

    id && this.edit.emit(id);
  }
}
