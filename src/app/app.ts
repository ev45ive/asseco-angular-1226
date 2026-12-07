import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import{ MatAnchor } from '@angular/material/button'

@Component({
  imports: [RouterOutlet, MatAnchor],
  selector: 'app-root, .placki[sos=malinowy]', /* Selector */
  styles: [`
    h1{ color:red; }  
  `],
  template: `
    <h1>Hello, {{ title().toUpperCase() }}</h1>

    <div role="button" tabindex="1">Test</div>
    <button>Test</button>
    <button mat-flat-button>Test</button>

    <router-outlet />
  `, /* View = Template + Context bindings */
})
export class App {
  /* Context */
  protected readonly title = signal('Asseco');
}
 