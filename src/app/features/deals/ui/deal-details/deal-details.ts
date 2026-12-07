import { Component, input } from '@angular/core';
import { MatAnchor } from '@angular/material/button';
import { Deal } from '../../model/deal';

@Component({
  imports: [MatAnchor],
  selector: 'app-deal-details',
  template: `
    <div class="grid gap-5">
      <div class="grid gap-2" [title]="deal().title" [attr.data-testid]="'deal_' + deal().id">
        <h3>{{ deal().title }}</h3>
      </div>
      <div class="grid gap-2">
        {{ deal().description }}
      </div>
      <div class="grid gap-2">
        {{ deal().contactName }}
      </div>
      <div class="grid gap-2">
        {{ deal().stage.toUpperCase() }}
      </div>
      <div class="grid gap-2" [style.color]="deal().public ? 'green' : 'red'">
        {{ deal().public ? 'Yes' : 'No' }}
      </div>

      <div class="flex justify-end">
        <button mat-flat-button (click)="onEdit($event)">Edit</button>
      </div>
    </div>
  `,
})
export class DealDetails {
  // readonly deal = input<Deal>(); // InputSignal<Deal | undefined>
  readonly deal = input.required<Deal>(); // InputSignal<Deal>

  onEdit($event: PointerEvent): void {
    console.log('Edit', $event);

    // this.deal()!.title = 'to jest zle!'

    // this.deal.set() // input is read only signal
  }
}
