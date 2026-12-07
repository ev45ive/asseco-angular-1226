import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref } from '@angular/router';

import { MatAnchor } from '@angular/material/button';

@Component({
  imports: [RouterOutlet, MatAnchor, RouterLinkWithHref],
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
    <div class="container mx-auto my-5 grid gap-5 ">
      <div class="flex gap-5 justify-between items-center py-2">
        <h1 class="text-2xl ">{{ title().toUpperCase() }}</h1>

        <div class="flex gap-5 items-center me-auto">
          <a routerLink="/contacts">Contacts</a>
          <a routerLink="/deals">Deals</a>
        </div>

        @if (isLoggedIn()) {
          <div>Witaj</div>
          <button mat-raised-button>Konto</button>
        } @else {
          <button mat-flat-button (click)="isLoggedIn.set(true)">Login</button>
        }
      </div>

      <!-- container: -->
      <router-outlet />

      <!-- <div class="grid grid-cols-2 gap-5">
        <button mat-flat-button>Test Content</button>
        <button mat-flat-button>Test</button>
      </div> -->
    </div>
  `,
})
export class App {
  /* Context */
  protected readonly title = signal('Asseco');

  isLoggedIn = signal(false);
}
