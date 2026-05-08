import { CurrencyPipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { Product } from '../../models/products';

@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe, MatIcon],
  template: `
    <article
      class="group flex h-full flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div class="relative aspect-4/3 overflow-hidden bg-zinc-100">
        <img
          class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          [src]="product().image"
          [alt]="product().name"
          loading="lazy"
        />

        <button
          type="button"
          class="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-zinc-700 shadow-sm transition hover:bg-rose-50 hover:text-rose-600"
          aria-label="Add to favourites"
          (click)="addToFavourite.emit(product())"
        >
          <mat-icon>favorite</mat-icon>
        </button>
      </div>

      <div class="flex flex-1 flex-col gap-3 p-4">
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

        <button
          type="button"
          class="mt-1 flex h-11 items-center justify-center gap-2 rounded-md bg-zinc-950 px-4 text-sm font-semibold text-white transition hover:bg-zinc-800"
          (click)="addToCart.emit(product())"
        >
          <mat-icon>shopping_cart</mat-icon>
          Add to cart
        </button>
      </div>
    </article>
  `,
  styles: '',
})
export class ProductCard {
  product = input.required<Product>();
  addToCart = output<Product>();
  addToFavourite = output<Product>();
}
