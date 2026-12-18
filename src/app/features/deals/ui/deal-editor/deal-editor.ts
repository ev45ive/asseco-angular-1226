import {
  Component,
  computed,
  inject,
  InjectionToken,
  input,
  linkedSignal,
  OnChanges,
  OnInit,
  output,
  Provider,
  signal,
  SimpleChanges,
  viewChild,
  viewChildren,
} from '@angular/core';
import { Deal } from '../../model/deal';
import { MatAnchor } from '@angular/material/button';
import { ControlContainer, FormsModule, NgForm, NgModel } from '@angular/forms';
import { form, minLength, required, FormField, applyEach, FormRoot } from '@angular/forms/signals';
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
import { rxResource } from '@angular/core/rxjs-interop';
import { DealsAPI } from '@core/api/deals-api';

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

  hasUnsavedChanges() {
    return !!this.form().touched();
  }

  readonly deal = input<Deal>(EMPTY_DEAL);

  api = inject(DealsAPI);

  contactResource = rxResource({
    params: () => this.deal().contactId,
    stream: ({ params }) => {
      return this.api.fetchContactById(params);
    },
  });
  contactName = computed(() => {
    const contact = this.contactResource.value();
    if (!contact) return ' No info ';

    return `${contact.firstName} ${contact.lastName}`;
  });

  draft = linkedSignal<Deal & { tasks: Task[] }>(() => {
    return {
      // ...EMPTY_DEAL,
      ...this.deal(),
      tasks: [...(this.deal()?.tasks ?? [])],
    };
  });

  form = form(
    this.draft,
    (schema) => {
      required(schema.title, { message: 'Title is required' });
      minLength(schema.title, 3, { message: 'Title too short' });

      applyEach(schema.tasks, (task) => {
        required(task.title);
      });
    },
    {
      submission: {
        action: async (field, detail) => {
          this.save.emit({
            ...this.draft(),
          });

          return null;
        },
      },
    },
  );

  save = output<Deal>();
  cancel = output();

  onCancel() {
    this.cancel.emit();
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
