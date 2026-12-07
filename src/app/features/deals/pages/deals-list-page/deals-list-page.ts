import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-deals-list-page',
  styles: ``,
  template: `
    <h2 class="text-2xl">Deals</h2>

    <input class="border p-2" />

    <router-outlet />
  `,
})
export class DealsListPage {}
