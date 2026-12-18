import { Component, input } from '@angular/core';
import { Contact } from '../../model/contact';
import { ContactCard } from '../contact-card/contact-card';

@Component({
  selector: 'app-contact-list',
  imports: [ContactCard],
  template: `
    <ul class="grid gap-md sm:grid-cols-2" aria-label="Contacts">
      @for (contact of contacts(); track contact.id) {
        <li>
          <app-contact-card [contact]="contact" />
        </li>
      } @empty {
        <li class="col-span-full p-3 text-body-sm text-on-surface-variant">No contacts found.</li>
      }
    </ul>
  `,
  host: { class: 'block' },
})
export class ContactList {
  readonly contacts = input<Contact[]>([]);
}
