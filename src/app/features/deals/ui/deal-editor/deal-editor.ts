import {
  Component,
  input,
  linkedSignal,
  OnChanges,
  OnInit,
  output,
  signal,
  SimpleChanges,
} from '@angular/core';
import { Deal } from '../../model/deal';
import { MatAnchor } from '@angular/material/button';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [MatAnchor, FormsModule],
  selector: 'app-deal-editor',
  styles: ``,
  template: `
    <div class="grid gap-5">
      <input type="text" class="border p-2" #titleEl  [ngModel]="draft().title" #titleRef="ngModel" />
      <div class="text-end text-muted">{{titleRef.value?.length}} / 100</div>

      <!-- <div class="text-end text-muted" (click)="0">{{titleEl.value?.length}} / 100</div> -->

      <!-- <input [ngModel]="draft().title" (ngModelChange)="draft.update(d=>({...d, title: $event}))" /> -->

      <!-- <input type="text" class="border p-2" [(ngModel)]="draft().title" /> -->
      <!-- <input [ngModel]="draft().title" (ngModelChange)="draft().title = $event" /> -->
      <!-- <input [ngModel]="draft().title" (ngModelChange)="draft.update(d=>d.title = $any($event))" /> -->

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

  title = linkedSignal(() => this.draft().title);

  save = output<Deal>();
  cancel = output();

  onSave() {
    this.save.emit({
      ...this.draft(),
      title: this.title(),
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
