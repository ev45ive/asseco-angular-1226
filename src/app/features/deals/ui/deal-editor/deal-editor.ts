import {
  Component,
  computed,
  inject,
  InjectionToken,
  input,
  linkedSignal,
  output,
  Provider,
  signal,
  untracked,
  viewChild,
  viewChildren,
} from '@angular/core';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { Deal } from '../../model/deal';
import { MatAnchor } from '@angular/material/button';
import { ControlContainer, FormsModule, NgForm, NgModel } from '@angular/forms';
import { form, FormField, FormRoot, validateStandardSchema } from '@angular/forms/signals';
import { dealSchema } from '@feature/deals/model/deal.schema';
import { Task } from '@feature/deals/model/task';
import {
  MAT_FORM_FIELD_DEFAULT_OPTIONS,
  MatError,
  MatFormField,
  MatFormFieldDefaultOptions,
  MatHint,
  MatLabel,
} from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSelect } from '@angular/material/select';
import { ErrorStateMatcher, MatOption } from '@angular/material/core';
import { MatCheckbox } from '@angular/material/checkbox';
import { DEAL_STAGES, DealStageLabel } from '../../model/deal-stage-config';
import { provideFormConfig } from '@core/providers/forms';
import { DealsStore } from '@feature/deals/data/deals.store';
import { ContactsStore } from '@feature/contacts';

export interface HasUnsavedChanges {
  hasUnsavedChanges(): boolean;
}
export const HasUnsavedChanges = new InjectionToken<HasUnsavedChanges>('HasUnsavedChanges');

@Component({
  imports: [
    MatAnchor,
    FormsModule,
    FormField,
    MatFormField,
    MatLabel,
    MatHint,
    MatError,
    MatInput,
    MatSelect,
    MatOption,
    MatCheckbox,
    FormRoot,
  ],
  selector: 'app-deal-editor',
  styles: ``,
  // providers: [provideFormConfig()],
  template: `
    <!-- <form></form> -->
    <form class="grid gap-5 md:grid-cols-2" [formRoot]="form">
      <mat-form-field class="w-full col-span-full">
        <mat-label>Title</mat-label>
        <input matInput type="text" [formField]="form.title" />
        <mat-hint align="end">{{ form.title().value()?.length }} / 100</mat-hint>
        <mat-error>
          {{ form.title().errors()[0]?.message }}
        </mat-error>
      </mat-form-field>

      <mat-form-field class="w-full">
        <mat-label>Value ($)</mat-label>
        <input matInput type="number" [formField]="form.value" />
      </mat-form-field>

      <mat-form-field class="w-full">
        <mat-label>Stage</mat-label>
        <mat-select [value]="form.stage().value()" (valueChange)="form.stage().value.set($event)">
          @for (stage of stages; track stage) {
            <mat-option [value]="stage">{{ stageLabels[stage] }}</mat-option>
          }
        </mat-select>
      </mat-form-field>

      <!-- @let concame =''' -->

      <mat-form-field class="w-full">
        <mat-label>Contact</mat-label>
        <input
          matInput
          type="text"
          [ngModelOptions]="{ standalone: true }"
          [ngModel]="contactName()"
        />
        <mat-hint>
          @if (contactResource.isLoading()) {
            Loading...
          }
        </mat-hint>
      </mat-form-field>

      <mat-form-field appearance="outline" class="w-full md:col-span-2">
        <mat-label>Description</mat-label>
        <textarea matInput rows="4" [formField]="form.description"></textarea>
      </mat-form-field>

      <mat-checkbox class="md:col-span-2" [formField]="form.public"> Public deal </mat-checkbox>

      <!-- @for (task of form.tasks().value(); track $index) {
        Task subform
      } -->

      <div class="flex justify-between gap-5 md:col-span-2">
        <button mat-flat-button type="button" (click)="onCancel()">Cancel</button>
        <button mat-flat-button type="submit">Save</button>
      </div>
    </form>
  `,
  providers: [{ provide: HasUnsavedChanges, useExisting: DealEditor }],
})
export class DealEditor /* implements HasUnsavedChanges */ {
  readonly stages = DEAL_STAGES;
  readonly stageLabels = DealStageLabel;

  private saved = false;

  hasUnsavedChanges() {
    return !this.saved && !!this.form().touched();
  }

  // Undefined for the creator route (/deals/new)
  readonly dealId = input<Deal['id']>();

  private readonly store = inject(DealsStore);
  private readonly contactsStore = inject(ContactsStore);
  private readonly router = inject(Router);

  readonly deal = this.store.selectDealById(this.dealId);

  contactId = computed(() => this.deal()?.contactId);
  contactResource = this.contactsStore.getContactResource(this.contactId);
  contactName = this.contactsStore.selectContactName(this.contactId);

  // Re-seeded only when the route's dealId changes, so cache refreshes don't wipe in-progress edits
  draft = linkedSignal<Deal['id'] | undefined, Deal & { tasks: Task[] }>({
    source: this.dealId,
    computation: (id) => {
      const deal = (id && untracked(() => this.store.dealsById()[id])) || EMPTY_DEAL;
      return {
        ...deal,
        tasks: [...(deal.tasks ?? [])],
      };
    },
  });

  form = form(
    this.draft,
    (schema) => {
      validateStandardSchema(schema, dealSchema);
    },
    {
      submission: {
        action: async (field, detail) => {
          const draft = { ...this.draft() };

          if (draft.id) {
            await firstValueFrom(this.store.saveDeal(draft));
            this.saved = true;
            this.router.navigate(['/deals', draft.id]);
          } else {
            this.store.createDeal(draft);
          }

          return null;
        },
      },
    },
  );

  onCancel() {
    const id = this.dealId();
    this.router.navigate(id ? ['/deals', id] : ['/deals']);
  }
}

const EMPTY_DEAL: Deal = {
  id: '',
  description: '',
  contactId: '',
  public: false,
  stage: 'new',
  title: '',
  value: 0,
  tasks: [],
};
