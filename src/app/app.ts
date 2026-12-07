import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root, .placki[sos=malinowy]', /* Selector */
  styles: [`
    h1{ color:red; }  
  `],
  template: `
    <h1>Hello, {{ title().toUpperCase() }}</h1>

    <router-outlet />
  `, /* View = Template + Context bindings */
})
export class App {
  /* Context */
  protected readonly title = signal('Asseco');
}
 