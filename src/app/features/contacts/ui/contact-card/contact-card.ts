import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UiCard } from '@shared/ui';
import { Contact } from '../../model/contact';
import { fullName } from '../../model/contact.rules';
import { ContactAvatar } from '../contact-avatar/contact-avatar';
import { ContactStatusBadge } from '../contact-status-badge/contact-status-badge';

@Component({
  selector: 'app-contact-card',
  imports: [RouterLink, UiCard, ContactAvatar, ContactStatusBadge],
  template: `
    <a
      ui-card
      class="h-full content-start hover:bg-surface-container-high focus-visible:outline-2 focus-visible:outline-primary"
      [routerLink]="[contact().id]"
      queryParamsHandling="preserve"
    >
      <div class="flex items-center gap-4">
        <app-contact-avatar [contact]="contact()" />
        <div class="grid min-w-0 gap-1">
          <span class="text-title-md wrap-break-word">{{ name() }}</span>
          <span class="text-body-md">{{ contact().company }}</span>
          <span class="text-body-md wrap-break-word">{{ contact().email }}</span>
        </div>
      </div>
      <contact-status-badge class="justify-self-start" [status]="contact().status" />
    </a>
  `,
  host: { class: 'block' },
})
export class ContactCard {
  readonly contact = input.required<Contact>();

  readonly name = computed(() => fullName(this.contact()));
}
