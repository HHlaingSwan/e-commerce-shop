import { CurrencyPipe, NgClass } from '@angular/common';
import { Component, inject, input, output } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/products';
import { EcommerceStore } from '../../store/ecommerce-store';

@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe, MatIcon, NgClass, RouterLink],
  template: `
    <article
      class="group flex h-full flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div class="relative aspect-4/3 overflow-hidden bg-zinc-100">
        <a
          [routerLink]="['/product', product().id]"
          (click)="store.setSelectedProductId(product().id)"
          class="block h-full w-full"
        >
          <img
            class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
            [src]="product().image"
            [alt]="product().name"
            loading="lazy"
          />
        </a>

        <button
          type="button"
          class="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/95 shadow-sm transition hover:bg-amber-50"
          [ngClass]="isFavourite() ? 'text-amber-500' : 'text-zinc-700'"
          (click)="addToFavourite.emit(product())"
        >
          <mat-icon>{{ isFavourite() ? 'favorite' : 'favorite_border' }}</mat-icon>
        </button>
      </div>

      <div
        [routerLink]="['/product', product().id]"
        (click)="store.setSelectedProductId(product().id)"
        class="flex cursor-pointer flex-1 flex-col gap-3 p-4"
      >
        <div class="flex items-start justify-between gap-3">
          <div>
            <p class="text-xs font-semibold uppercase text-teal-700">
              {{ product().category }}
            </p>
            <h2 class="mt-1 text-lg font-bold leading-6 text-zinc-950">
              {{ product().name }}
            </h2>
          </div>

          <p class="shrink-0 text-lg font-bold text-zinc-950">
            {{ product().price | currency }}
          </p>
        </div>

        <p class="line-clamp-2 min-h-12 text-sm leading-6 text-zinc-600">
          {{ product().description }}
        </p>

        <div class="mt-auto flex items-center justify-between text-sm text-zinc-600">
          <span class="flex items-center gap-1">
            <mat-icon class="text-base text-amber-500">star</mat-icon>
            {{ product().rating }}
          </span>
          <span>{{ product().stock }} in stock</span>
        </div>

        @if (cartQuantity() === 0) {
          <button
            type="button"
            class="mt-1 flex h-11 items-center justify-center gap-2 rounded-md bg-zinc-950 px-4 text-sm font-semibold text-white transition hover:bg-zinc-800"
            (click)="addToCart.emit(product())"
          >
            <mat-icon>shopping_cart</mat-icon>
            Add to cart
          </button>
        } @else {
          <div class="mt-1 flex h-11 items-center rounded-md border border-zinc-300 bg-white">
            <button
              type="button"
              class="grid h-11 w-12 place-items-center rounded-md bg-black text-zinc-100 transition hover:bg-zinc-700"
              aria-label="Decrease quantity"
              (click)="decreaseCart.emit(product())"
            >
              <mat-icon>remove</mat-icon>
            </button>

            <span class="grid h-11 flex-1 place-items-center text-sm font-bold text-zinc-950">
              {{ cartQuantity() }}
            </span>

            <button
              type="button"
              class="grid h-11 w-12 place-items-center rounded-md bg-black text-zinc-100 transition hover:bg-zinc-700"
              aria-label="Increase quantity"
              (click)="addToCart.emit(product())"
            >
              <mat-icon>add</mat-icon>
            </button>
          </div>
        }
      </div>
    </article>
  `,
  styles: '',
})
export class ProductCard {
  store = inject(EcommerceStore);
  product = input.required<Product>();
  isFavourite = input(false);
  cartQuantity = input(0);
  addToCart = output<Product>();
  decreaseCart = output<Product>();
  addToFavourite = output<Product>();
}
