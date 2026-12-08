import { Component, input, output } from '@angular/core';
import { MatAnchor } from '@angular/material/button';
import { Deal } from '../../model/deal';

@Component({
  imports: [MatAnchor],
  selector: 'app-deal-details',
  template: `
    @if (deal(); as deal) {
      <div class="grid gap-5">
        <div class="grid gap-2" [title]="deal.title" [attr.data-testid]="'deal_' + deal.id">
          <h3>{{ deal.title }}</h3>
        </div>
        <div class="grid gap-2">
          {{ deal.description }}
        </div>
        <div class="grid gap-2">
          {{ deal.contactName }}
        </div>
        <div class="grid gap-2">
          {{ deal.stage.toUpperCase() }}
        </div>
        <div class="grid gap-2" [style.color]="deal.public ? 'green' : 'red'">
          {{ deal.public ? 'Yes' : 'No' }}
        </div>

        <div class="flex justify-end">
          <button mat-flat-button (click)="onEdit()">Edit</button>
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
