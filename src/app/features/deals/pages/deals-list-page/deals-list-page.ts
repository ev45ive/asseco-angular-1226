import { Component, computed, effect, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DealList } from '../../ui/deal-list/deal-list';
import { DealDetails } from '../../ui/deal-details/deal-details';
import { DealEditor } from '../../ui/deal-editor/deal-editor';
import { DealTasksList } from '../../ui/deal-tasks-list/deal-tasks-list';
import { MatAnchor } from '@angular/material/button';
import { mockDeals } from '../../data/mock-deals';
import { Deal } from '../../model/deal';

@Component({
  imports: [DealList, DealDetails, DealEditor, DealTasksList, MatAnchor],
  selector: 'app-deals-list-page',
  styles: ``,
  template: `
    <div class="grid sm:grid-cols-2 gap-5">
      <div class="grid gap-5">
        <app-deal-list
          [selectedId]="selectedDealId()"
          [deals]="deals()"
          (selectedIdChange)="selectDealById($event)"
        />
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
        }
      </div>
    </div>
  `,
})
export class DealsListPage {
  mode = signal('details');

  deals = signal<Deal[]>(mockDeals);

  selectedDealId = signal<Deal['id']>('d1');
  selectedDeal = signal<Deal>(mockDeals[0]);

  // async / no return value
  dealEffect = effect((onCleanup) => {
    const id = this.selectedDealId(); // tracking!

    const handle = setTimeout(
      () => {
        this.selectedDeal.set(this.deals().find((d) => d.id == id)!);
      },
      1000 + 2000 * Math.random(),
    );
    onCleanup(() => clearTimeout(handle));
  });

  // =SUM(A1,B2) // lazy // memoized // unsubscribes not used signals // readonly // sync
  // selectedDeal = computed(() => {
  //   return this.deals().find((d) => d.id == this.selectedDealId())!;
  // });

  tasks = computed(() => this.selectedDeal()?.tasks ?? []);

  selectDealById(id: string) {
    this.selectedDealId.set(id);

    // const found = this.deals().find((d) => d.id == id);
    // if (found) {
    //   this.selectedDeal.set(found);
    // }
  }

  showEditor() {
    this.mode.set('editor');
  }

  showDetails() {
    this.mode.set('details');
  }

  saveDeal(draft: Deal) {
    console.log('Saving...', draft);
    this.mode.set('details');
  }
}
