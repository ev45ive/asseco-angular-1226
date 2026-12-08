import { Component, input } from '@angular/core';

@Component({
  selector: 'info-grid-item',
  template: `
    <div class="text-label-sm text-on-surface-variant" role="term">
      <ng-content select="[info-grid-item-label]">{{ label() }}</ng-content>
    </div>
    <ng-content>
      <div class="text-body-md" role="definition">
        {{ value() }}
      </div>
    </ng-content>
  `,
  styles: [``],
})
export class InfoGridItem {
  label = input<string>();
  value = input<string | null>();
}

