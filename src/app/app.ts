import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { MatAnchor } from '@angular/material/button';

@Component({
  imports: [RouterOutlet, MatAnchor],
  selector: 'app-root, .placki[sos=malinowy]' /* Selector */,
  styles: [
    `
      h1 {
        color: red;
      }
    `,
  ],
  template: `
    <!-- .container.grid.gap-5.m-5 - Tailwind -->
    <div class="container mx-auto my-5 grid gap-5 border">
      <div class="flex gap-5 justify-between border items-baseline px-5 py-2">

        <h1 class="me-auto">Hello, {{ title().toUpperCase() }}</h1>
  
        <button mat-raised-button>Konto</button>
        <button mat-flat-button>Login</button>
      </div>

      <div class="grid grid-cols-2 gap-5 p-2">
        <button mat-flat-button>Test</button>
        <button mat-flat-button>Test</button>
      </div>

      <!-- Material -->
      
      <router-outlet />
    </div>
  ` /* View = Template + Context bindings */,
})
export class App {
  /* Context */
  protected readonly title = signal('Asseco');
}
