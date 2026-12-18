import { Component, computed, input } from '@angular/core';
import { UIBadge } from '@shared/ui';
import { ContactStatus } from '../../model/contact';
import { ContactStatusLabel } from '../../model/contact-status-config';

@Component({
  selector: 'contact-status-badge',
  imports: [UIBadge],
  template: `<ui-badge>{{ label() }}</ui-badge>`,
  // Material container/on-container token pairs guarantee AA contrast
  styles: `
    :host([data-contact-status='lead']) {
      --badge-bg: var(--mat-sys-secondary-container);
      --badge-text: var(--mat-sys-on-secondary-container);
    }
    :host([data-contact-status='prospect']) {
      --badge-bg: var(--mat-sys-primary-container);
      --badge-text: var(--mat-sys-on-primary-container);
    }
    :host([data-contact-status='customer']) {
      --badge-bg: var(--mat-sys-tertiary-container);
      --badge-text: var(--mat-sys-on-tertiary-container);
    }
    :host([data-contact-status='churned']) {
      --badge-bg: var(--mat-sys-error-container);
      --badge-text: var(--mat-sys-on-error-container);
    }
  `,
  host: { '[attr.data-contact-status]': 'status()' },
})
export class ContactStatusBadge {
  readonly status = input.required<ContactStatus>();

  readonly label = computed(() => ContactStatusLabel[this.status()]);
}
