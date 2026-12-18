import { Component, input, linkedSignal, output } from '@angular/core';
import { form, FormField, FormRoot } from '@angular/forms/signals';
import { MatButton } from '@angular/material/button';
import { MatOption } from '@angular/material/core';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { MatSelect } from '@angular/material/select';
import { UiCard } from '@shared/ui';
import { ContactFilters } from '../../model/contact';
import {
  CONTACT_FILTER_FIELDS,
  CONTACT_STATUSES,
  ContactFilterFieldLabel,
  ContactStatusLabel,
} from '../../model/contact-status-config';
import { EMPTY_CONTACT_FILTERS } from '../../model/contact.rules';

@Component({
  selector: 'app-contact-advanced-filters',
  imports: [
    FormRoot,
    FormField,
    MatFormField,
    MatLabel,
    MatInput,
    MatSelect,
    MatOption,
    MatButton,
    MatIcon,
    UiCard,
  ],
  template: `
    <form ui-card class="gap-5" aria-label="Advanced search" [formRoot]="form">
      <div class="grid gap-4 md:grid-cols-3">
        <mat-form-field subscriptSizing="dynamic">
          <mat-label>Company</mat-label>
          <input matInput type="text" placeholder="Filter by company" [formField]="form.company" />
        </mat-form-field>

        <mat-form-field subscriptSizing="dynamic">
          <mat-label>Status</mat-label>
          <mat-select [value]="form.status().value()" (valueChange)="form.status().value.set($event)">
            <mat-option value="">Any status</mat-option>
            @for (status of statuses; track status) {
              <mat-option [value]="status">{{ statusLabels[status] }}</mat-option>
            }
          </mat-select>
        </mat-form-field>

        <mat-form-field subscriptSizing="dynamic">
          <mat-label>Email</mat-label>
          <input matInput type="text" placeholder="Filter by email" [formField]="form.email" />
        </mat-form-field>
      </div>

      @for (row of form.custom; track $index; let i = $index) {
        <div class="grid items-start gap-4 md:grid-cols-[1fr_1fr_auto]">
          <mat-form-field subscriptSizing="dynamic">
            <mat-label>Field</mat-label>
            <mat-select [value]="row.field().value()" (valueChange)="row.field().value.set($event)">
              <mat-option value="">Select field</mat-option>
              @for (field of fields; track field) {
                <mat-option [value]="field">{{ fieldLabels[field] }}</mat-option>
              }
            </mat-select>
          </mat-form-field>

          <mat-form-field subscriptSizing="dynamic">
            <mat-label>Value</mat-label>
            <input matInput type="text" placeholder="Enter value..." [formField]="row.value" />
          </mat-form-field>

          <button
            class="mt-1"
            matButton
            type="button"
            [attr.aria-label]="'Remove filter ' + (i + 1)"
            (click)="removeFilter(i)"
          >
            <mat-icon aria-hidden="true">close</mat-icon>
          </button>
        </div>
      }

      <div class="flex flex-wrap items-center justify-between gap-3">
        <button matButton type="button" (click)="addFilter()">Add Filter</button>
        <div class="flex items-center gap-3">
          <button matButton type="button" (click)="onClear()">Clear All</button>
          <button matButton="filled" type="submit">Apply Filters</button>
        </div>
      </div>
    </form>
  `,
  host: { class: 'block' },
})
export class ContactAdvancedFilters {
  readonly filters = input.required<ContactFilters>();
  readonly apply = output<ContactFilters>();
  readonly clear = output<void>();

  readonly statuses = CONTACT_STATUSES;
  readonly statusLabels = ContactStatusLabel;
  readonly fields = CONTACT_FILTER_FIELDS;
  readonly fieldLabels = ContactFilterFieldLabel;

  private readonly draft = linkedSignal<ContactFilters, ContactFilters>({
    source: this.filters,
    computation: (filters) => ({ ...filters, custom: filters.custom.map((row) => ({ ...row })) }),
  });

  readonly form = form(this.draft, {
    submission: {
      action: async () => {
        this.apply.emit(this.draft());
        return null;
      },
    },
  });

  addFilter() {
    this.draft.update((d) => ({ ...d, custom: [...d.custom, { field: '', value: '' }] }));
  }

  removeFilter(index: number) {
    this.draft.update((d) => ({ ...d, custom: d.custom.filter((_, i) => i !== index) }));
  }

  onClear() {
    this.draft.set(EMPTY_CONTACT_FILTERS);
    this.clear.emit();
  }
}
