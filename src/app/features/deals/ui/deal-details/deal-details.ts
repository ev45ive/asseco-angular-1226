import { Component, computed, inject, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SharedUI } from '@shared/ui';
import { Deal } from '../../model/deal';
import { DealStageLabel } from '@feature/deals/model/deal-stage-config';
import { DealStageBadge } from '../deal-stage-badge/deal-stage-badge';
import { ContactsStore } from '@feature/contacts';
import { DealsStore } from '@feature/deals/data/deals.store';

@Component({
  imports: [CurrencyPipe, SharedUI, DealStageBadge, RouterLink],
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
              <a class="underline" [routerLink]="['/contacts', contactId()]">{{ contactName() }}</a>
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
          <button matButton="filled" type="button" [routerLink]="['edit']">Edit</button>
        </div>
      </ui-card>
    } @else {
      <div class="grid gap-5">Select deal to show details</div>
    }
  `,
  host: { class: 'block' },
})
export class DealDetails {
  readonly dealId = input.required<Deal['id']>();

  private readonly store = inject(DealsStore);
  private readonly contactsStore = inject(ContactsStore);

  readonly deal = this.store.selectDealById(this.dealId);

  contactId = computed(() => this.deal()?.contactId);
  contactResource = this.contactsStore.getContactResource(this.contactId);
  contactName = this.contactsStore.selectContactName(this.contactId);
}
