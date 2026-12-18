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
import { FormsModule, NgModel } from '@angular/forms';

@Component({
  imports: [MatAnchor, FormsModule],
  selector: 'app-deal-editor',
  styles: ``,
  template: `
    <div class="grid gap-5">
      <input
        type="text"
        class="border p-2"
        #titleEl
        [ngModel]="draft().title"
        #titleRef="ngModel"
        required
        minlength="3"
      />
      @if (titleRef.hasError('required')) {
        <div class=" text-destructive">Title is required</div>
      }
      @if (titleRef.getError('minlength'); as error) {
        <div class=" text-destructive">Minimum length is {{error.requiredLength}}</div>
      }
      <div class=" text-muted">{{ titleRef.value?.length }} / 100</div>


      <div class="flex justify-between gap-5">
        <button mat-flat-button (click)="onCancel()">Cancel</button>
        <button mat-flat-button (click)="onSave()">Save</button>
      </div>
    </div>
  `,
})
export class DealEditor {
  readonly deal = input<Deal | null>();

  draft = linkedSignal<Deal>(() => {
    return { ...(this.deal() ?? EMPTY_DEAL) };
  });

  // title = linkedSignal(() => this.draft().title);
  
  titleRef = viewChild<NgModel>('titleRef')
  formFields = viewChildren(NgModel)

  save = output<Deal>();
  cancel = output();

  onSave() {
    const fields = this.formFields()
    debugger
    this.save.emit({
      ...this.draft(),
      title: this.titleRef()?.value(),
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
