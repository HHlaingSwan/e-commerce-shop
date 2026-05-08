import { Component } from '@angular/core';

import { MatToolbarModule } from '@angular/material/toolbar';
import { HeaderAction } from '../header-action/header-action';

@Component({
  selector: 'app-header',
  imports: [MatToolbarModule, HeaderAction],
  template: `
    <mat-toolbar class=" h-16 w-full p-6 shadow">
      <div class="max-w-300 mx-auto w-full flex items-center justify-between">
        <span class="text-black text-2xl font-bold ">My Store</span>
        <app-header-action />
      </div>
    </mat-toolbar>
  `,
  styles: ``,
})
export class Header {}
