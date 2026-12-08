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
        <app-deal-list [deals]="deals()" [(selectedId)]="selectedDealId" />
      </div>
      <div class="grid gap-5">
        @if (mode() == 'details') {
          @if (selectedDeal(); as deal) {
            <app-deal-details [deal]="deal" (edit)="showEditor()" />
          } @else {
            Select deal to show details
          }

          <app-deal-tasks-list />
        } @else if (mode() == 'editor') {
          <app-deal-editor
            [deal]="selectedDeal()"
            (cancel)="showDetails()"
            (save)="saveDeal($event)"
          />
        } @else if (mode() == 'creator') {
          <app-deal-editor (cancel)="showDetails()" (save)="saveDeal($event)" />
        }
      </div>
    </div>
  `,
})
export class DealsListPage {
  mode = signal('details');

  deals = signal<Deal[]>(mockDeals);

  selectedDealId = signal<Deal['id'] | null>(null);
  selectedDeal = signal<Deal | null>(null);

  dealEffect = effect((onCleanup) => {
    const id = this.selectedDealId();

    const handle = setTimeout(() => {
      this.selectedDeal.set(this.deals().find((d) => d.id == id)!);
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
    this.mode.set('details');
  }
}
