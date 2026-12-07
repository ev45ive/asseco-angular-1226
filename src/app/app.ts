import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { MatAnchor } from '@angular/material/button';

@Component({
  imports: [RouterOutlet, MatAnchor],
  selector: 'app-root, .placki[sos=malinowy]',
  styles: [
    `
      h1 {
        color: var(--mat-sys-secondary);
      }
    `,
  ],
  template: `
    <!-- .container.grid.gap-5.m-5 - Tailwind -->
    <div class="container mx-auto my-5 grid gap-5">
      <div class="flex gap-5 justify-between items-center py-2">
        <h1 class="text-2xl me-auto">{{ title().toUpperCase() }}</h1>

        <button mat-raised-button>Konto</button>
        <button mat-flat-button>Login</button>
      </div>

      <div class="grid grid-cols-2 gap-5">
        <!-- Host -->
        <button mat-flat-button>Test Content</button>
        <button mat-flat-button>Test</button>
      </div>

      <!-- Material -->

      <router-outlet />
    </div>
  `,
})
export class App {
  /* Context */
  protected readonly title = signal('Asseco');
}
