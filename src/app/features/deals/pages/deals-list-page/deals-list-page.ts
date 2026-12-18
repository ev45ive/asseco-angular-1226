import { Component, computed, effect, inject, signal, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DealList } from '../../ui/deal-list/deal-list';
import { DealDetails } from '../../ui/deal-details/deal-details';
import { DealEditor, HasUnsavedChanges } from '../../ui/deal-editor/deal-editor';
import { DealTasksList } from '../../ui/deal-tasks-list/deal-tasks-list';
import { MatAnchor, MatFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { mockDeals } from '../../data/mock-deals';
import { Deal } from '../../model/deal';
import { SharedMaterial, UiCard } from '@shared/index';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { provideFormConfig } from '@core/providers/forms';
import { DealsAPI } from '@core/api/deals-api';
import { tap } from 'rxjs';
import { rxResource } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { HlmSkeleton } from '@spartan-ng/helm/skeleton';

@Component({
  imports: [
    DealList,
    DealDetails,
    DealEditor,
    DealTasksList,
    FormsModule,
    SharedMaterial,
    MatFormFieldModule,
    MatInputModule,
    UiCard,
    HlmSkeleton,
  ],
  selector: 'app-deals-list-page',
  styles: ``,

  providers: [provideFormConfig({ appearance: 'fill' })],
  template: `
    <h2 id="deals-heading" class="text-title-lg mb-5">Deals</h2>

    @if (dealsResource.isLoading()) {
      Loading ...
    }

    @if (dealsResource.error(); as error) {
      {{ error.message }}
    }

    <div class="grid md:grid-cols-[300px_1fr] gap-md">
      <div class="grid gap-md">
        <app-deal-list
          [deals]="dealsResource.value()"
          [selectedId]="selectedDealId()"
          (selectedIdChange)="selectDealById($event)"
        >
          <ng-container deal-list-filter>
            <!-- ------------- -->
            <mat-form-field class="w-full">
              <mat-label>Filter deals</mat-label>
              <input #filterInput matInput type="search" [(ngModel)]="filter" />
            </mat-form-field>
            <!-- ------------- -->
            <div class="relative flex justify-end h-0">
              <button
                matFab
                class="scale-80 absolute bottom-15 right-2"
                (click)="mode.set('creator')"
              >
                <mat-icon>add</mat-icon>
              </button>
            </div>
          </ng-container>
        </app-deal-list>
      </div>

      <div class="grid gap-5 content-stretch items-start">
        @let activeMode = mode();
        @let deal = dealResource.value();

        @if (dealResource.isLoading()) {
          <ui-card>
            <hlm-skeleton class="bg-surface p-2"></hlm-skeleton>
            <hlm-skeleton class="bg-surface p-2 h-30 "></hlm-skeleton>
          </ui-card>
        } @else {
          @if (activeMode == 'details') {
            <app-deal-details [deal]="deal" (edit)="showEditor()" />
          } @else if (activeMode == 'editor' && deal) {
            <app-deal-editor
              #editorRef
              [deal]="deal"
              (cancel)="showDetails()"
              (save)="saveDeal($event)"
            />
          } @else if (activeMode == 'creator') {
            <app-deal-editor #editorRef (cancel)="showDetails()" (save)="createDeal($event)" />
          }
        }
      </div>
    </div>
  `,
})
export class DealsListPage {
  mode = signal<'details' | 'editor' | 'creator'>('details');

  deals = signal<Deal[]>([]);
  filter = signal('');

  selectedDealId = signal<Deal['id'] | undefined>('d1');
  selectedDeal = signal<Deal | undefined>(undefined);

  editorRef = viewChild(HasUnsavedChanges);

  selectDealById(id?: Deal['id'] | null) {
    // Guard
    if (this.editorRef()?.hasUnsavedChanges()) return;
    if (id) this.selectedDealId.set(id);
  }

  dealsAPI = inject(DealsAPI);

  dealsResource = rxResource({
    params: (ctx) => ({ filter: this.filter() }),
    stream: ({ params }) => {
      return this.dealsAPI.fetchDeals(params.filter);
    },
    defaultValue: [],
  });

  dealResource = rxResource({
    params: (ctx) => {
      const id = this.selectedDealId();
      if (!id) return; // Do not send!

      return { id };
    },
    stream: ({ params }) => {
      return this.dealsAPI.fetchDeal(params.id);
    },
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
