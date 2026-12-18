import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { UIBadge, UiCard } from '@shared/ui';
import { ContactTask } from '../../model/contact';

@Component({
  selector: 'app-contact-related-tasks',
  imports: [DatePipe, UiCard, UIBadge],
  template: `
    <section ui-card aria-labelledby="related-tasks-heading">
      <h3 id="related-tasks-heading" class="text-title-lg">Related Tasks</h3>
      <ul class="grid gap-3">
        @for (task of tasks(); track task.dealId + task.id) {
          <li class="flex items-center justify-between gap-3 rounded-sm border border-outline p-3">
            <div class="grid gap-1">
              <span class="text-title-sm" [class.line-through]="task.completed">
                @if (task.completed) {
                  <span class="sr-only">Completed: </span>
                }
                {{ task.title }}
              </span>
              @if (task.dueDate) {
                <span class="text-body-sm">Due: {{ task.dueDate | date: 'longDate' }}</span>
              }
            </div>
            <ui-badge [attr.data-priority]="task.priority">{{ task.priority }}</ui-badge>
          </li>
        } @empty {
          <li class="text-body-sm text-on-surface-variant">No related tasks.</li>
        }
      </ul>
    </section>
  `,
  styles: `
    ui-badge[data-priority='low'] {
      --badge-bg: var(--mat-sys-secondary-container);
      --badge-text: var(--mat-sys-on-secondary-container);
    }
    ui-badge[data-priority='medium'] {
      --badge-bg: var(--mat-sys-tertiary-container);
      --badge-text: var(--mat-sys-on-tertiary-container);
    }
    ui-badge[data-priority='high'] {
      --badge-bg: var(--mat-sys-error-container);
      --badge-text: var(--mat-sys-on-error-container);
    }
  `,
  host: { class: 'block' },
})
export class ContactRelatedTasks {
  readonly tasks = input<ContactTask[]>([]);
}
