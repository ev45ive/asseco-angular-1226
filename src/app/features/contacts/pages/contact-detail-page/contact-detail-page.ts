import { Component, computed, inject, input } from '@angular/core';
import { MatAnchor } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { ContactsStore } from '../../data/contacts.store';
import { Contact } from '../../model/contact';
import { ContactHeader } from '../../ui/contact-header/contact-header';
import { ContactRelatedDeals } from '../../ui/contact-related-deals/contact-related-deals';
import { ContactRelatedTasks } from '../../ui/contact-related-tasks/contact-related-tasks';

@Component({
  selector: 'app-contact-detail-page',
  imports: [RouterLink, MatAnchor, MatIcon, ContactHeader, ContactRelatedDeals, ContactRelatedTasks],
  template: `
    <a matButton routerLink="/contacts" queryParamsHandling="preserve">
      <mat-icon aria-hidden="true">arrow_back</mat-icon>
      Back to search
    </a>

    @if (contact(); as contact) {
      <div class="mt-4 grid gap-md">
        <app-contact-header [contact]="contact" />

        @if (relatedResource.isLoading()) {
          <p>Loading related deals and tasks ...</p>
        }

        @if (relatedResource.error(); as error) {
          <p role="alert">{{ error.message }}</p>
        }

        <app-contact-related-deals [deals]="deals()" />
        <app-contact-related-tasks [tasks]="tasks()" />
      </div>
    }
  `,
  host: { class: 'block' },
})
export class ContactDetailPage {
  // Bound from the `:contactId` route param
  readonly contactId = input.required<Contact['id']>();

  private readonly store = inject(ContactsStore);

  protected readonly contact = this.store.selectContactById(this.contactId);
  protected readonly relatedResource = this.store.getRelatedResource(this.contactId);

  protected readonly deals = computed(() => this.relatedResource.value()?.deals ?? []);
  protected readonly tasks = computed(() => this.relatedResource.value()?.tasks ?? []);
}
