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
import { SharedMaterial } from '@shared/index';

@Component({
  imports: [DealList, DealDetails, DealEditor, DealTasksList, SharedMaterial],
  selector: 'app-deals-list-page',
  styles: ``,
  template: `
    <div class="grid md:grid-cols-[300px_1fr] gap-md">
      <div class="grid gap-md">
        <app-deal-list [deals]="deals()" [(selectedId)]="selectedDealId" />

        <div class="relative flex justify-end">
          <button mat-fab class="absolute -top-10 right-5" (click)="mode.set('creator')">
            <mat-icon>add</mat-icon>
          </button>
        </div>
      </div>

      <div class="grid gap-5">
        @let activeMode = mode(); @let deal = selectedDeal();

        @if (activeMode == 'details') {
          <app-deal-details [deal]="deal" (edit)="showEditor()" />

          <app-deal-tasks-list />
        } @else if (activeMode == 'editor') {
          <app-deal-editor [deal]="deal" (cancel)="showDetails()" (save)="saveDeal($event)" />
        } @else if (activeMode == 'creator') {
          <app-deal-editor (cancel)="showDetails()" (save)="createDeal($event)" />
        }
      </div>
    </div>
  `,
})
export class DealsListPage {
  mode = signal<'details' | 'editor' | 'creator'>('details');

  deals = signal<Deal[]>(mockDeals);

  selectedDealId = signal<Deal['id'] | undefined>('d1');
  selectedDeal = signal<Deal | undefined>(undefined);

  dealEffect = effect((onCleanup) => {
    const id = this.selectedDealId();
    const deals = this.deals();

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

    this.deals.update((deals) => deals.map((d) => (d.id === draft.id ? draft : d)));
    this.selectedDealId.set(draft.id);
    this.mode.set('details');
  }

  createDeal(draft: Deal) {
    console.log('Saving...', draft);

    this.deals.update((deals) => [...deals, { ...draft, id: crypto.randomUUID() }]);
    this.selectedDealId.set(draft.id);
    this.mode.set('details');
  }
}
