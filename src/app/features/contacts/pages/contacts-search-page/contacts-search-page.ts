import { Component, effect, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { ContactsStore } from '../../data/contacts.store';
import { ContactFilters } from '../../model/contact';
import { hasActiveFilters } from '../../model/contact.rules';
import { ContactAdvancedFilters } from '../../ui/contact-advanced-filters/contact-advanced-filters';
import { ContactList } from '../../ui/contact-list/contact-list';
import { ContactSearchForm } from '../../ui/contact-search-form/contact-search-form';

@Component({
  selector: 'app-contacts-search-page',
  imports: [ContactSearchForm, ContactAdvancedFilters, ContactList],
  template: `
    <h2 id="contacts-heading" class="text-title-lg mb-5">Contacts</h2>

    <div class="grid gap-md">
      <app-contact-search-form [query]="store.query()" (submitted)="onSearch($event)" />

      <div class="grid justify-items-start gap-md">
        <button
          type="button"
          class="rounded-sm px-2 py-1 underline focus-visible:outline-2 focus-visible:outline-primary"
          aria-controls="contact-advanced-filters"
          [attr.aria-expanded]="advancedOpen()"
          (click)="advancedOpen.set(!advancedOpen())"
        >
          Advanced Search
          @if (activeFilters()) {
            <span class="sr-only">(filters active)</span>
          }
        </button>

        @if (advancedOpen()) {
          <app-contact-advanced-filters
            id="contact-advanced-filters"
            class="w-full"
            [filters]="store.filters()"
            (apply)="store.filters.set($event)"
            (clear)="store.filters.set(emptyFilters)"
          />
        }
      </div>

      <section aria-labelledby="contacts-heading" aria-live="polite">
        @if (store.contactsResource.isLoading()) {
          Loading ...
        }

        @if (store.contactsResource.error(); as error) {
          <p role="alert">{{ error.message }}</p>
        }

        <app-contact-list [contacts]="store.filteredContacts()" />
      </section>
    </div>
  `,
  host: { class: 'block' },
})
export class ContactsSearchPage {
  protected readonly store = inject(ContactsStore);
  private readonly router = inject(Router);

  // Bound from the `?q=` query param
  readonly q = input<string>();

  protected readonly advancedOpen = signal(false);
  protected readonly emptyFilters: ContactFilters = { company: '', status: '', email: '', custom: [] };

  constructor() {
    effect(() => this.store.query.set(this.q() ?? ''));
  }

  protected activeFilters() {
    return hasActiveFilters(this.store.filters());
  }

  protected onSearch(q: string) {
    this.router.navigate([], { queryParams: { q: q || null }, queryParamsHandling: 'merge' });
  }
}
