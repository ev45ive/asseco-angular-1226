import { Component, Directive, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { MatButton } from '@angular/material/button';
import { Deal } from '../../model/deal';
import { HlmCard } from '@spartan-ng/helm/card';

@Component({
  selector: 'info-grid-item',
  template: `
    <div class="text-label-sm text-on-surface-variant" role="term">
      <ng-content select="[info-grid-item-label]">{{ label() }}</ng-content>
    </div>
    <ng-content>
      <div class="text-body-md" role="definition">
        {{ value() }}
      </div>
    </ng-content>
  `,
  styles: [``],
})
export class InfoGridItem {
  label = input<string>();
  value = input<string | null>();
}

@Directive({
  selector: 'info-grid, [info-grid]',
  host: {
    class: 'flex flex-wrap items-start justify-between gap-3',
  },
})
export class InfoGrid {}

@Directive({
  selector: 'ui-card, [ui-card]',
  host: {
    class:
      'grid gap-4 rounded-md border border-outline-variant bg-surface-container-lowest p-4 text-on-surface shadow-level1',
  },
})
export class UiCard {}

@Component({
  selector: 'ui-badge',
  template: ` <span
    class="rounded-sm bg-secondary-container px-2 py-1 text-label-sm text-on-secondary-container"
    ><ng-content
  /></span>`,
  styles: [``],
})
export class UIBadge {}

@Component({
  imports: [CurrencyPipe, MatButton, InfoGridItem, InfoGrid, UiCard, UIBadge],
  selector: 'app-deal-details',
  template: `
    @if (deal(); as deal) {
      <ui-card>
        <div class="flex">
          <div class="min-w-0 flex-1">
            <h3 class="text-title-md" [title]="deal.title">{{ deal.title }}</h3>
            <p class="text-body-sm text-on-surface-variant">{{ deal.description }}</p>
          </div>
          <ui-badge>{{ deal.stage }}</ui-badge>
        </div>

        <info-grid>
          <info-grid-item label="Value" [value]="deal.value | currency: 'USD'" />
          <info-grid-item label="Contact">
            <a href="#" class="underline">{{ deal.contactName }}</a>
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
})
export class DealDetails {
  readonly deal = input<Deal>();

  edit = output<Deal['id']>();

  onEdit(): void {
    const id = this.deal()?.id;

    id && this.edit.emit(id);
  }
}
