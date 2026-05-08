import { Component, inject } from '@angular/core';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { HeaderAction } from '../header-action/header-action';
import { EcommerceStore } from '../../store/ecommerce-store';

@Component({
  selector: 'app-header',
  imports: [MatToolbarModule, MatIconModule, MatButtonModule, HeaderAction],
  template: `
    <mat-toolbar class="h-20 w-full px-4 shadow">
      <div class="w-full max-w-300 mx-auto flex items-center justify-between">
        <div class="flex items-center gap-2">
          <button mat-icon-button (click)="store.toggleSidebar()">
            <mat-icon>menu</mat-icon>
          </button>
          <span class="text-black text-xl font-bold">My Store</span>
        </div>

        <app-header-action />
      </div>
    </mat-toolbar>
  `,
  styles: ``,
})
export class Header {
  store = inject(EcommerceStore);
}
