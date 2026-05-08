import { Component } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header-action',
  imports: [MatButton, MatIcon, MatIconButton, RouterLink],
  template: `
    <div class="flex justify-center gap-2">
      <button matIconButton routerLink="/favourite">
        <mat-icon>favorite</mat-icon></button
      ><button matIconButton routerLink="/cart">
        <mat-icon>shopping_cart</mat-icon>
      </button>
      <button matButton routerLink="/signin">Sign in</button>
      <button matButton="filled" routerLink="/signup">Sign up</button>
    </div>
  `,
  styles: '',
})
export class HeaderAction {}
