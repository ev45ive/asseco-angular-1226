import { Component, input, linkedSignal, output } from '@angular/core';
import { form, FormField, FormRoot } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatFormField, MatLabel, MatPrefix } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';

@Component({
  selector: 'app-contact-search-form',
  imports: [FormRoot, FormField, MatFormField, MatLabel, MatPrefix, MatInput, MatIcon, MatButton],
  template: `
    <form role="search" class="flex items-start gap-3" [formRoot]="form">
      <mat-form-field class="min-w-0 flex-1" subscriptSizing="dynamic">
        <mat-label>Search contacts</mat-label>
        <mat-icon matPrefix aria-hidden="true">search</mat-icon>
        <input
          matInput
          type="search"
          placeholder="Search contacts by name, email or company..."
          [formField]="form.q"
        />
      </mat-form-field>
      <button class="mt-1" matButton="filled" type="submit">Search</button>
    </form>
  `,
  host: { class: 'block' },
})
export class ContactSearchForm {
  readonly query = input('');
  // Not named `search`: it would also catch the native, bubbling `search` DOM event
  readonly submitted = output<string>();

  // Re-seeded when the query changes from outside (URL, back/forward)
  private readonly draft = linkedSignal(() => ({ q: this.query() }));

  readonly form = form(this.draft, {
    submission: {
      action: async () => {
        this.submitted.emit(this.draft().q.trim());
        return null;
      },
    },
  });
}
