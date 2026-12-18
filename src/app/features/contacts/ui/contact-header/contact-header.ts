import { DatePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { SharedUI } from '@shared/ui';
import { Contact } from '../../model/contact';
import { ContactStatusLabel } from '../../model/contact-status-config';
import { fullName } from '../../model/contact.rules';
import { ContactAvatar } from '../contact-avatar/contact-avatar';
import { ContactStatusBadge } from '../contact-status-badge/contact-status-badge';

@Component({
  selector: 'app-contact-header',
  imports: [DatePipe, SharedUI, ContactAvatar, ContactStatusBadge],
  template: `
    <ui-card class="sm:grid-cols-[auto_1fr]">
      <app-contact-avatar [contact]="contact()" [size]="75" />

      <div class="grid min-w-0 gap-4">
        <div>
          <div class="flex flex-wrap items-center gap-3">
            <h2 class="text-headline-sm">{{ name() }}</h2>
            <contact-status-badge [status]="contact().status" />
          </div>
          <p class="text-body-lg">{{ contact().company }}</p>
        </div>

        <info-grid>
          <info-grid-item class="min-w-[40%]" label="Email">
            <a class="text-body-md underline" [href]="'mailto:' + contact().email">{{ contact().email }}</a>
          </info-grid-item>
          <info-grid-item class="min-w-[40%]" label="Phone" [value]="contact().phone ?? '—'" />
          <info-grid-item class="min-w-[40%]" label="Created" [value]="(contact().createdAt | date: 'longDate') ?? '—'" />
          <info-grid-item class="min-w-[40%]" label="Status" [value]="statusLabel()" />
          @if (contact().notes; as notes) {
            <info-grid-item class="min-w-full" label="Notes" [value]="notes" />
          }
        </info-grid>
      </div>
    </ui-card>
  `,
  host: { class: 'block' },
})
export class ContactHeader {
  readonly contact = input.required<Contact>();

  readonly name = computed(() => fullName(this.contact()));
  readonly statusLabel = computed(() => ContactStatusLabel[this.contact().status]);
}
