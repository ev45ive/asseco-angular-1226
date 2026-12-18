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

@Component({
  imports: [MatAnchor, FormsModule],
  selector: 'app-deal-editor',
  styles: ``,
  template: `
    <!-- <form></form> -->
    <form class="grid gap-5" #formRef="ngForm">
      <input
        type="text"
        class="border p-2"
        #titleEl
        name="title"
        [ngModel]="draft().title"
        #titleRef="ngModel"
        required
        minlength="3"
      />
      @if (titleRef.hasError('required')) {
        <div class=" text-destructive">Title is required</div>
      }
      @if (titleRef.getError('minlength'); as error) {
        <div class=" text-destructive">Minimum length is {{ error.requiredLength }}</div>
      }
      <div class=" text-muted">{{ titleRef.value?.length }} / 100</div>

      <div ngModelGroup="banana">
        <div ngModelGroup="banana">
          <input type="hidden" ngModel name="tajne" value="tajen" />
        </div>
        <input type="hidden" ngModel name="tajne" value="tajen" />
      </div>

      <div class="flex justify-between gap-5">
        <button mat-flat-button (click)="onCancel()">Cancel</button>
        <button mat-flat-button (click)="onSave()">Save</button>
      </div>
    </form>
  `,
})
export class DealEditor {
  readonly deal = input<Deal | null>();

  draft = linkedSignal<Deal>(() => {
    return { ...(this.deal() ?? EMPTY_DEAL) };
  });

  ngOnInit(): void {
    debugger;
    setTimeout(() => {
      this.formRef()?.setValue(this.draft());
    });
  }

  // title = linkedSignal(() => this.draft().title);

  titleRef = viewChild<NgModel>('titleRef');
  // formFields = viewChildren(NgModel)

  // formRef = viewChild<NgForm>('formRef')
  // formRef = viewChildren(ControlContainer)
  // formRef = viewChild(ControlContainer)
  formRef = viewChild(NgForm);

  save = output<Deal>();
  cancel = output();

  onSave() {
    const form = this.formRef();
    if (!form || form?.invalid) return;

    form.control?.disable();

    form.controls['banana'].value;

    // form.controls['sekcjaA']?.valueChanges
    // form.controls['sekcjaB']?.valueChanges
    // form.controls['sekcjaC']?.valueChanges

    form.value;

    debugger;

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
