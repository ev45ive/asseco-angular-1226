import {
  Component,
  input,
  linkedSignal,
  OnChanges,
  OnInit,
  output,
  signal,
  SimpleChanges,
  viewChild,
  viewChildren,
} from '@angular/core';
import { Deal } from '../../model/deal';
import { MatAnchor } from '@angular/material/button';
import { ControlContainer, FormsModule, NgForm, NgModel } from '@angular/forms';
import { form, minLength, required, FormField, applyEach } from '@angular/forms/signals';
import { Task } from '@feature/deals/model/task';

@Component({
  imports: [MatAnchor, FormsModule, FormField],
  selector: 'app-deal-editor',
  styles: ``,
  template: `
    <!-- <form></form> -->
    <form class="grid gap-5" #formRef="ngForm">
      <input type="text" class="border p-2" [formField]="form.title" />

      @if (form.title().errors().length) {
        <div class=" text-destructive">{{ form.title().errors()[0].message }}</div>
      }
      <div class=" text-muted">{{ form.title().value()?.length }} / 100</div>

      <div class="flex justify-between gap-5">
        <button mat-flat-button (click)="onCancel()">Cancel</button>
        <button mat-flat-button (click)="onSave()">Save</button>
      </div>
    </form>
  `,
})
export class DealEditor {
  readonly deal = input<Deal>(EMPTY_DEAL);

  draft = linkedSignal<Deal & { tasks: Task[] }>(() => {
    return {
      // ...EMPTY_DEAL,
      ...this.deal(),
      tasks: [...(this.deal()?.tasks ?? [])],
    };
  });

  form = form(this.draft, (schema) => {
    required(schema.title, { message: 'Title is required' });
    minLength(schema.title, 3, { message: 'Title too short' });

    applyEach(schema.tasks, (task) => {
      required(task.title);
    });
  });

  save = output<Deal>();
  cancel = output();

  onSave() {
    // const title = this.form.title().value();
    // const value = this.draft;

    if (this.form().invalid()) return;

    this.save.emit({
      ...this.draft(),
    });
  }

  onCancel() {
    this.cancel.emit();
  }
}

const EMPTY_DEAL: Deal = {
  id: '',
  contactName: '',
  description: '',
  public: false,
  stage: 'new',
  title: '',
  value: 0,
  tasks: [],
};
