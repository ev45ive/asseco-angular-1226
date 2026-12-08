import { Directive } from '@angular/core';

@Directive({
  selector: 'info-grid, [info-grid]',
  host: {
    class: 'flex flex-wrap items-start justify-between gap-3',
  },
})
export class InfoGrid {}

