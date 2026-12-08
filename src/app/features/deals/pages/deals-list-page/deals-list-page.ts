import { Component, computed, signal } from '@angular/core';
import { DealList } from '../../ui/deal-list/deal-list';
import { DealDetails } from '../../ui/deal-details/deal-details';
import { DealEditor } from '../../ui/deal-editor/deal-editor';
import { DealTasksList } from '../../ui/deal-tasks-list/deal-tasks-list';
import { mockDeals } from '../../data/mock-deals';
import { Deal } from '../../model/deal';
import { Task } from '../../model/task';

@Component({
  selector: 'app-deals-list-page',
  imports: [DealList, DealDetails, DealEditor, DealTasksList],
  template: `
    <div class="deals-page">
      <header class="deals-heading">
        <h2>Deals</h2>
        <button class="deal-primary" (click)="mode.set('creator')">New Deal</button>
      </header>
      <div class="deals-layout">
        <app-deal-list [deals]="deals()" [(selectedId)]="selectedDealId" />
        <div class="deals-content">
          @let deal = selectedDeal();
          @if (mode() === 'details') {
            <app-deal-details [deal]="deal" (edit)="mode.set('editor')" />
            @if (deal) {
              <app-deal-tasks-list [tasks]="deal.tasks ?? []" (tasksChange)="updateTasks($event)" />
            }
          } @else if (mode() === 'editor') {
            <app-deal-editor
              [deal]="deal"
              (cancel)="mode.set('details')"
              (save)="saveDeal($event)"
            />
          } @else {
            <app-deal-editor (cancel)="mode.set('details')" (save)="createDeal($event)" />
          }
        </div>
      </div>
    </div>
  `,
})
export class DealsListPage {
  mode = signal<'details' | 'editor' | 'creator'>('details');
  deals = signal<Deal[]>(mockDeals);
  selectedDealId = signal<Deal['id'] | undefined>(mockDeals[0]?.id);
  selectedDeal = computed(() => this.deals().find((deal) => deal.id === this.selectedDealId()));
  saveDeal(draft: Deal) {
    this.deals.update((deals) => deals.map((deal) => (deal.id === draft.id ? draft : deal)));
    this.selectedDealId.set(draft.id);
    this.mode.set('details');
  }
  createDeal(draft: Deal) {
    const deal = { ...draft, id: crypto.randomUUID() };
    this.deals.update((deals) => [...deals, deal]);
    this.selectedDealId.set(deal.id);
    this.mode.set('details');
  }
  updateTasks(tasks: Task[]) {
    const id = this.selectedDealId();
    this.deals.update((deals) => deals.map((deal) => (deal.id === id ? { ...deal, tasks } : deal)));
  }
}
