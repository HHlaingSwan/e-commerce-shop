import { Component, inject } from '@angular/core';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { EcommerceStore } from '../../store/ecommerce-store';

@Component({
  selector: 'app-header-action',
  imports: [MatButton, MatIcon, MatIconButton, RouterLink],
  template: `
    <div class="flex justify-center gap-2">
      <button matIconButton routerLink="/favourite" class="relative">
        <mat-icon>favorite</mat-icon>
        @if (store.favProductCount() > 0) {
          <span
            class="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-amber-500 px-1 text-xs font-bold text-white"
          >
            {{ store.favProductCount() }}
          </span>
        }
      </button>
      <button matIconButton routerLink="/cart" class="relative">
        <mat-icon>shopping_cart</mat-icon>
        @if (store.cartItemCount() > 0) {
          <span
            class="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-amber-500 px-1 text-xs font-bold text-white"
          >
            {{ store.cartItemCount() }}
          </span>
        }
      </button>
      <button matButton routerLink="/signin">Sign in</button>
      <button matButton="filled" routerLink="/signup">Sign up</button>
    </div>
  `,
  styles: '',
})
export class HeaderAction {
  store = inject(EcommerceStore);
}
