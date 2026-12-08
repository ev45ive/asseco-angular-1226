import { Component, computed, input, model, signal } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Deal } from '@feature/deals/model/deal';
import { DealListItem } from '../deal-list-item/deal-list-item';

@Component({
  selector: 'app-deal-list',
  imports: [DealListItem, MatFormFieldModule, MatInputModule],
  template: `
    <section class="grid gap-3" aria-labelledby="deals-heading">
      <h2 id="deals-heading" class="text-title-lg">Deals</h2>
      <div class="grid gap-2 rounded-md border border-outline-variant bg-surface-container-lowest p-3">
        <mat-form-field appearance="outline" class="w-full">
          <mat-label>Filter deals</mat-label>
          <input #filterInput matInput type="search" [value]="filter()" (input)="filter.set(filterInput.value)" />
        </mat-form-field>
        <ul class="grid gap-1" aria-label="Deals">
          @for (deal of filteredDeals(); track deal.id) {
            <li>
              <app-deal-list-item [deal]="deal" [selected]="selectedId() === deal.id" (select)="selectedId.set($event)" />
            </li>
          } @empty {
            <li class="p-3 text-body-sm text-on-surface-variant">No deals found.</li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class DealList {
  deals = input<Deal[]>([]);
  selectedId = model<Deal['id'] | null>();
  protected readonly filter = signal('');
  protected readonly filteredDeals = computed(() => {
    const query = this.filter().trim().toLowerCase();
    return this.deals().filter((deal) => deal.title.toLowerCase().includes(query));
  });
}
