import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './layout/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header],
  template: `
    <div class="flex h-screen flex-col overflow-hidden">
      <app-header class="relative z-10 shrink-0" />
      <div class="min-h-0 flex-1 overflow-auto">
        <router-outlet />
      </div>
    </div>
  `,
  styles: '',
})
export class App {
  protected readonly title = signal('task-tracker');
}
