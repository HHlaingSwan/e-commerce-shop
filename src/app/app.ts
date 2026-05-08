import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header],
  template: `
    <app-header class="z-10 relative" />
    <div class="  overflow-hidden">
      <router-outlet />
    </div>
  `,
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('task-tracker');
}
