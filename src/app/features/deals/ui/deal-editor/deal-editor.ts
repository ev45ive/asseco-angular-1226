import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-deal-editor',
  styles: ``,
  template: `
    <input
      type="text"
      class="border p-2"
      [value]="deal().title"
      (change)="deal().title = $event.target.value"
    />

    <button mat-flat-button (click)="showDetails()">Cancel</button>
  `,
})
export class DealEditor {

  // TODO: input, output ???
}
