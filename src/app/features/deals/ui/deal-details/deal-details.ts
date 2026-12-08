import { Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { MatButton } from '@angular/material/button';
import { Deal } from '../../model/deal';

@Component({
  selector: 'info-grid-item',
  template: ` <div>
    <dt class="text-label-sm text-on-surface-variant">{{ label() }}</dt>
    <!-- <dd class="text-body-md">{{ value() }}</dd> -->
    <ng-content>
      <dd class="text-body-md">
        {{ value() }}
      </dd>
    </ng-content>
  </div>`,
  styles: [``],
})
export class InfoGridItem {
  label = input<string>();
  value = input<string | null>();
}

@Component({
  imports: [CurrencyPipe, MatButton, InfoGridItem],
  selector: 'app-deal-details',
  template: `
    @if (deal(); as deal) {
      <div
        class="grid gap-4 rounded-md border border-outline-variant bg-surface-container-lowest p-4 text-on-surface shadow-level1"
        [attr.data-testid]="'deal_' + deal.id"
      >
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div class="min-w-0 flex-1">
            <h3 class="text-title-md" [title]="deal.title">{{ deal.title }}</h3>
            <p class="text-body-sm text-on-surface-variant">{{ deal.description }}</p>
          </div>
          <div class="flex items-center gap-2">
            <span
              class="rounded-sm bg-secondary-container px-2 py-1 text-label-sm text-on-secondary-container"
              >{{ deal.stage }}</span
            >
          </div>
        </div>
        <dl class="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <info-grid-item label="Value" [value]="deal.value | currency: 'USD'" />
          <!-- <div>
            <dt class="text-label-sm text-on-surface-variant">Value</dt>
            <dd class="text-body-md">{{ deal.value | currency: 'USD' }}</dd>
          </div> -->

          <info-grid-item label="Contact">
            <a href="#">{{ deal.contactName }}</a>
          </info-grid-item>

          <div>
            <dt class="text-label-sm text-on-surface-variant">Contact</dt>
            <dd class="text-body-md">{{ deal.contactName }}</dd>
          </div>
          <div>
            <dt class="text-label-sm text-on-surface-variant">Public</dt>
            <dd class="text-body-md">{{ deal.public ? 'Yes' : 'No' }}</dd>
          </div>
        </dl>
        <div class="flex items-center gap-2">
          <button matButton="filled" type="button" (click)="onEdit()">Edit</button>
        </div>
      </div>
    } @else {
      <div class="grid gap-5">Select deal to show details</div>
    }
  `,
})
export class DealDetails {
  readonly deal = input<Deal>();

  edit = output<Deal['id']>();

  onEdit(): void {
    const id = this.deal()?.id;

    id && this.edit.emit(id);
  }
}
