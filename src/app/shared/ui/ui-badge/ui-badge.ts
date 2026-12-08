import { Component } from '@angular/core';

@Component({
  selector: 'ui-badge',
  template: ` <span class="rounded-sm  px-2 py-1 text-label-sm"> <ng-content /></span>`,
  styles: [
    `
      :host() > span {
        background-color: var(--badge-bg, --mat-sys-secondary);
        color: var(--badge-text, --mat-sys-secondary-container);
      }
    `,
  ],
})
export class UIBadge {}
