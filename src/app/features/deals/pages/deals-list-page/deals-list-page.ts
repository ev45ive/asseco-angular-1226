import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { DealList } from '../../ui/deal-list/deal-list';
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
import { DealsStore } from '@feature/deals/data/deals.store';

@Component({
  imports: [
    DealList,
    DealTasksList,
    FormsModule,
    SharedMaterial,
    MatFormFieldModule,
    MatInputModule,
    UiCard,
    HlmSkeleton,
    RouterLink,
    RouterOutlet,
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
        <app-deal-list [deals]="dealsResource.value()">
          <ng-container deal-list-filter>
            <!-- ------------- -->
            <mat-form-field class="w-full">
              <mat-label>Filter deals</mat-label>
              <input #filterInput matInput type="search" [(ngModel)]="filter" />
            </mat-form-field>
            <!-- ------------- -->
            <div class="relative flex justify-end h-0">
              <a matFab class="scale-80 absolute bottom-15 right-2" aria-label="New deal" [routerLink]="['new']">
                <mat-icon>add</mat-icon>
              </a>
            </div>
          </ng-container>
        </app-deal-list>
      </div>

      <div class="grid gap-5 content-stretch items-stretch">
        <router-outlet class="hidden" />
      </div>
    </div>
  `,
})
export class DealsListPage {
  store = inject(DealsStore);

  filter = this.store.filter;
  dealsResource = this.store.dealsResource;
}
