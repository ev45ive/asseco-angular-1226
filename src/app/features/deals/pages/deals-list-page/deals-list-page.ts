import { Component, computed, effect, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DealList } from '../../ui/deal-list/deal-list';
import { DealDetails } from '../../ui/deal-details/deal-details';
import { DealEditor } from '../../ui/deal-editor/deal-editor';
import { DealTasksList } from '../../ui/deal-tasks-list/deal-tasks-list';
import { MatAnchor, MatFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { mockDeals } from '../../data/mock-deals';
import { Deal } from '../../model/deal';

@Component({
  imports: [DealList, DealDetails, DealEditor, DealTasksList, MatAnchor, MatFabButton, MatIcon],
  selector: 'app-deals-list-page',
  styles: ``,
  template: `
    <div class="grid sm:grid-cols-2 gap-5">
      <div class="grid gap-5">
        <app-deal-list [deals]="deals()" [(selectedId)]="selectedDealId" />

        <div class="relative flex justify-end">
          <button mat-fab class="absolute -top-10 right-5" (click)="mode.set('creator')">
            <mat-icon>add</mat-icon>
          </button>
        </div>
      </div>

      <div class="grid gap-5">
        @if (mode() == 'details') {
          <app-deal-details [deal]="selectedDeal()" (edit)="showEditor()" />

          <app-deal-tasks-list />
        } @else if (mode() == 'editor') {
          <app-deal-editor
            [deal]="selectedDeal()"
            (cancel)="showDetails()"
            (save)="saveDeal($event)"
          />
        } @else if (mode() == 'creator') {
          <app-deal-editor (cancel)="showDetails()" (save)="createDeal($event)" />
        }
      </div>
    </div>
  `,
})
export class DealsListPage {
  mode = signal<'details' | 'editor' | 'creator'>('details');

  deals = signal<Deal[]>(mockDeals);
  // deals = signal<ReadonlyArray<Deal>>(mockDeals);

  selectedDealId = signal<Deal['id'] | undefined>(undefined);
  selectedDeal = signal<Deal | undefined>(undefined);

  dealEffect = effect((onCleanup) => {
    const id = this.selectedDealId();
    const deals = this.deals();

    // this.mode() // fake triger!
    // this.changeForcedTimestamp() // fake triger!

    const handle = setTimeout(() => {
      this.selectedDeal.set(deals.find((d) => d.id == id)!);
    }, 2000 * Math.random());

    onCleanup(() => clearTimeout(handle));
  });

  tasks = computed(() => this.selectedDeal()?.tasks ?? []);

  showEditor() {
    this.mode.set('editor');
  }

  showDetails() {
    this.mode.set('details');
  }

  saveDeal(draft: Deal) {
    console.log('Saving...', draft);

    // for (let index in this.deals()) {
    //   if (this.deals()[index].id === draft.id) {
    //     this.deals()[index] = draft; // Error Index signature in type 'readonly Deal[]' only permits reading.
    //   }
    // }
    // this.deals.set([...this.deals()]); // new ref!

    // this.deals.set(this.deals().map((d) => (d.id === draft.id ? draft : d)));

    // this.deals.update(deals => deals) // no op!

    // Transform signal value to new changed copy:
    this.deals.update(deals => deals.map(d => d.id === draft.id? draft : d))

    // this.deals.set(this.deals()); // noop!
    // this.deals.set(this.deals()); // noop!
    // this.selectedDealId.set(draft.id); // noop
    
    this.mode.set('details');
  }

  createDeal(draft: Deal) {
    console.log('Saving...', draft);

    draft.id = crypto.randomUUID();
    this.deals().push(draft);

    this.selectedDealId.set(draft.id);
    this.mode.set('details');
  }
}
