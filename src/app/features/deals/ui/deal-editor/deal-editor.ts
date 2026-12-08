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

@Component({
  imports: [MatAnchor],
  selector: 'app-deal-editor',
  styles: ``,
  template: `
    <div class="grid gap-5">
      <input
        type="text"
        class="border p-2"
        [value]="draft()!.title"
        (change)="draft()!.title = $event.target.value"
      />

      <div class="flex justify-between gap-5">
        <button mat-flat-button (click)="onCancel()">Cancel</button>
        <button mat-flat-button (click)="onSave()">Save</button>
      </div>
    </div>
  `,
})
export class DealEditor /* implements OnInit, OnChanges */ {
  readonly deal = input<Deal>();

  draft = linkedSignal<Deal>(() => {
    return { ...(this.deal() ?? EMPTY_DEAL) };
  });

  // draft = signal<Deal | null>(null);
  // ngOnInit(): void {}
  // ngOnChanges(changes: SimpleChanges): void {
  //   this.draft.set({ ...this.deal(), tasks: [...this.deal().tasks!] });
  //   // structuredClone()
  // }

  save = output<Deal>();
  cancel = output();

  onSave() {
    this.save.emit(this.draft());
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
