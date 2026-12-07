import { Component } from '@angular/core';
import { MatAnchor } from '@angular/material/button';

@Component({
  imports: [MatAnchor],
  selector: 'app-deal-details',
  template: `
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
        <button mat-flat-button (click)="onEdit($event)">Edit</button>
      </div>
    </div>
  `,
})
export class DealDetails {
  deal: Deal = {
    id: 'd1',
    // id: 123 // error
    // x: 123, // error
    title: 'Enterprise License — Tech Solutions <script>',
    description: 'Annual enterprise license for 50 seats. Awaiting legal review.',
    stage: 'negotiation',
    value: 48000,
    contactName: 'Anna Kowalska',
    public: true,
  };

  onEdit($event: PointerEvent): void {
    console.log('Edit', $event);
    this.deal.title = 'Ala ma kota' + Math.random();
  }
}

interface Deal {
  id: string;
  title: string;
  description: string;
  stage: string;
  value: number;
  contactName: string;
  public: boolean;
}
