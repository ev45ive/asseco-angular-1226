import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DealList } from '../../ui/deal-list/deal-list';
import { DealDetails } from '../../ui/deal-details/deal-details';
import { DealEditor } from '../../ui/deal-editor/deal-editor';
import { DealTasksList } from '../../ui/deal-tasks-list/deal-tasks-list';

@Component({
  imports: [RouterOutlet, DealList, DealDetails, DealEditor, DealTasksList],
  selector: 'app-deals-list-page',
  styles: ``,
  template: `

    <!-- Emmet Abbreviation -->
    <!-- .grid.grid-cols-2.gap-5>div.grid.gap-5*2 -->

    <div class="grid sm:grid-cols-2 gap-5">
      <div class="grid gap-5">
        <app-deal-list />
      </div>
      <div class="grid gap-5">
        <app-deal-details />
        <app-deal-editor />

        <app-deal-tasks-list />
      </div>
    </div>
  `,
})
export class DealsListPage {}
