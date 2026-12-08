import { Directive } from '@angular/core';

@Directive({
  selector: 'ui-card, [ui-card]',
  host: {
    class:
      'grid gap-4 rounded-md border border-outline-variant bg-surface-container-lowest p-4 text-on-surface shadow-level1',
  },
})
export class UiCard {}

