import { Component, input, output, signal } from '@angular/core';
import { Task, TaskPriority } from '../../model/task';

@Component({
  selector: 'app-deal-tasks-list',
  template: `
    <section class="deal-card tasks-card">
      <div class="tasks-heading">
        <h3>Tasks</h3>
        <button class="text-button" (click)="archive()">Archive completed</button>
      </div>
      <form class="task-form" (submit)="add($event)">
        <label
          >New task<input
            placeholder="Task title..."
            [value]="title()"
            (input)="setTitle($event)"
            required
        /></label>
        <label
          >Priority<select [value]="priority()" (change)="setPriority($event)">
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select></label
        >
        <button class="deal-primary" type="submit">Add</button>
      </form>
      <div class="task-list">
        @for (task of tasks(); track task.id) {
          <label class="task-item"
            ><input type="checkbox" [checked]="task.completed" (change)="toggle(task.id)" /><span
              [class.completed]="task.completed"
              >{{ task.title }}</span
            ><span class="deal-badge" [class]="'priority-' + task.priority">{{
              task.priority
            }}</span></label
          >
        } @empty {
          <p class="deal-empty">No tasks yet.</p>
        }
      </div>
    </section>
  `,
})
export class DealTasksList {
  tasks = input<Task[]>([]);
  tasksChange = output<Task[]>();
  title = signal('');
  priority = signal<TaskPriority>('medium');
  setTitle(event: Event) {
    this.title.set((event.target as HTMLInputElement).value);
  }
  setPriority(event: Event) {
    this.priority.set((event.target as HTMLSelectElement).value as TaskPriority);
  }
  add(event: Event) {
    event.preventDefault();
    const title = this.title().trim();
    if (!title) return;
    this.tasksChange.emit([
      ...this.tasks(),
      { id: crypto.randomUUID(), title, priority: this.priority(), completed: false },
    ]);
    this.title.set('');
  }
  toggle(id: string) {
    this.tasksChange.emit(
      this.tasks().map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)),
    );
  }
  archive() {
    this.tasksChange.emit(this.tasks().filter((task) => !task.completed));
  }
}
