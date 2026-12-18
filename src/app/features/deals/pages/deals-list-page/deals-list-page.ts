import { Component, computed, effect, signal, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DealList } from '../../ui/deal-list/deal-list';
import { DealDetails } from '../../ui/deal-details/deal-details';
import { DealEditor, HasUnsavedChanges } from '../../ui/deal-editor/deal-editor';
import { DealTasksList } from '../../ui/deal-tasks-list/deal-tasks-list';
import { MatAnchor, MatFabButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { mockDeals } from '../../data/mock-deals';
import { Deal } from '../../model/deal';
import { SharedMaterial } from '@shared/index';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { provideFormConfig } from '@core/providers/forms';

@Component({
  imports: [
    DealList,
    DealDetails,
    DealEditor,
    DealTasksList,
    SharedMaterial,
    MatFormFieldModule,
    MatInputModule,
  ],
  selector: 'app-deals-list-page',
  styles: ``,

  providers: [provideFormConfig({ appearance: 'fill' })],
  template: `
    <h2 id="deals-heading" class="text-title-lg mb-5">Deals</h2>

    @if (loading()) {
      Loading ...
    }
    @if (error(); as error) {
      {{ error.message }}
    }

    <div class="grid md:grid-cols-[300px_1fr] gap-md">
      <div class="grid gap-md">
        <app-deal-list
          [deals]="filteredDeals()"
          [selectedId]="selectedDealId()"
          (selectedIdChange)="selectDealById($event)"
        >
          <ng-container deal-list-filter>
            <!-- ------------- -->
            <mat-form-field class="w-full">
              <mat-label>Filter deals</mat-label>
              <input
                #filterInput
                matInput
                type="search"
                [value]="filter()"
                (input)="filter.set(filterInput.value)"
              />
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

      <div class="grid gap-5">
        @let activeMode = mode(); @let deal = selectedDeal();

        @if (activeMode == 'details') {
          <app-deal-details [deal]="deal" (edit)="showEditor()" />

          <app-deal-tasks-list />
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
      </div>
    </div>
  `,
})
export class DealsListPage {
  mode = signal<'details' | 'editor' | 'creator'>('details');

  deals = signal<Deal[]>([]);
  filter = signal('');
  filteredDeals = computed(() => {
    const query = this.filter().trim().toLowerCase();
    return this.deals().filter((deal) => deal.title.toLowerCase().includes(query));
  });
  
  selectedDealId = signal<Deal['id'] | undefined>('d1');
  selectedDeal = signal<Deal | undefined>(undefined);

  editorRef = viewChild(HasUnsavedChanges);

  selectDealById(id?: Deal['id'] | null) {
    // Guard
    if (this.editorRef()?.hasUnsavedChanges()) return;
    if (id) this.selectedDealId.set(id);
  }

  loading = signal(false);
  error = signal<Error | undefined>(undefined);

  loadingDeals = effect(async (onCleanup) => {
    const huston = new AbortController();
    onCleanup(() => huston.abort('CANCELLED'));

    try {
      this.loading.set(true);
      const res = await fetch('http://localhost:3000/api/deals', {
        headers: { Authorization: `Bearer ${'mock-access-u1'}` },
        signal: huston.signal,
      });

      if (!res.ok) throw new Error(`Error [${res.status}] ${res.statusText}`);

      const data = await res.json();

      this.deals.set(data.items);
    } catch (e: unknown) {
      if (e instanceof Error) this.error.set(e);
    } finally {
      this.loading.set(false);
    }
  });

  dealEffect = effect(async (onCleanup) => {
    const id = this.selectedDealId();

    const huston = new AbortController();

    onCleanup(() => huston.abort('CANCELLED'));
    try {
      this.loading.set(true);

      const res = await fetch('http://localhost:3000/api/deals/' + id, {
        headers: { Authorization: `Bearer ${'mock-access-u1'}` },
        signal: huston.signal,
      });

      if (!res.ok) throw new Error(`Error [${res.status}] ${res.statusText}`);

      const data = await res.json();

      this.selectedDeal.set(data);
    } catch (e: unknown) {
      if (e instanceof Error) this.error.set(e);
    } finally {
      this.loading.set(false);
    }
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
