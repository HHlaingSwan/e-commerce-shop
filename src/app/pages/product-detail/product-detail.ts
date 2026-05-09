import { CurrencyPipe, NgClass } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { EcommerceStore } from '../../store/ecommerce-store';

@Component({
  selector: 'app-product-detail',
  imports: [CurrencyPipe, NgClass, RouterLink, MatButtonModule, MatIcon],
  template: `
    <div class="h-[calc(100%-64px)] bg-zinc-50 p-6">
      <div class="mx-auto max-w-7xl">
        @if (store.selectedProduct(); as prod) {
          <nav class="mb-6 flex items-center gap-2 text-sm text-zinc-500">
            <a routerLink="/products" class="hover:text-zinc-900">Products</a>
            <mat-icon class="text-xs">chevron_right</mat-icon>
            <span class="text-zinc-900">{{ prod.name }}</span>
          </nav>

          <div class="grid gap-8 lg:grid-cols-2">
            <div class="overflow-hidden rounded-xl border border-zinc-200 bg-white">
              <div class="aspect-4/3 overflow-hidden">
                <img class="h-full w-full object-cover" [src]="prod.image" [alt]="prod.name" />
              </div>
            </div>

            <div class="flex flex-col gap-6">
              <div>
                <p class="mb-2 text-sm font-semibold uppercase text-teal-700">
                  {{ prod.category }}
                </p>
                <h1 class="text-3xl font-bold text-zinc-950">{{ prod.name }}</h1>
              </div>

              <div class="flex items-center gap-4">
                <span class="text-3xl font-bold text-zinc-950">
                  {{ prod.price | currency }}
                </span>
                <span
                  class="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-sm font-medium text-amber-700"
                >
                  <mat-icon class="text-base">star</mat-icon>
                  {{ prod.rating }}
                </span>
              </div>

              <p class="leading-relaxed text-zinc-600">{{ prod.description }}</p>

              <div class="flex items-center gap-2">
                <span
                  class="rounded-full px-3 py-1 text-sm font-medium"
                  [ngClass]="
                    prod.stock > 10
                      ? 'bg-emerald-100 text-emerald-700'
                      : prod.stock > 0
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-red-100 text-red-700'
                  "
                >
                  {{ prod.stock > 0 ? prod.stock + ' in stock' : 'Out of stock' }}
                </span>
              </div>

              @if (prod.stock > 0) {
                <div class="flex flex-col gap-4 border-t border-zinc-200 pt-6">
                  <div class="flex items-center gap-4">
                    @if (store.selectedProductCartQuantity() === 0) {
                      <button
                        type="button"
                        class="flex h-14 flex-1 items-center justify-center gap-2 rounded-lg bg-zinc-950 px-6 text-lg font-semibold text-white transition hover:bg-zinc-800"
                        (click)="store.addToCart(prod)"
                      >
                        <mat-icon>shopping_cart</mat-icon>
                        Add to cart
                      </button>
                    } @else {
                      <div
                        class="flex flex-1 items-center rounded-lg border border-zinc-300 bg-white"
                      >
                        <button
                          type="button"
                          class="grid h-14 w-14 place-items-center rounded-l-lg bg-zinc-950 text-zinc-100 transition hover:bg-zinc-800"
                          (click)="store.decreaseCartItem(store.selectedProductId())"
                        >
                          <mat-icon>remove</mat-icon>
                        </button>

                        <span class="flex-1 text-center text-lg font-bold text-zinc-950">
                          {{ store.selectedProductCartQuantity() }}
                        </span>

                        <button
                          type="button"
                          class="grid h-14 w-14 place-items-center rounded-r-lg bg-zinc-950 text-zinc-100 transition hover:bg-zinc-800"
                          (click)="store.addToCart(prod)"
                        >
                          <mat-icon>add</mat-icon>
                        </button>
                      </div>
                    }

                    <button
                      type="button"
                      class="grid h-14 w-14 place-items-center rounded-lg border border-zinc-300 bg-white transition hover:bg-amber-50"
                      [ngClass]="
                        store.selectedProductIsFavourite() ? 'text-amber-500' : 'text-zinc-700'
                      "
                      (click)="store.toggleFav(prod)"
                    >
                      <mat-icon>{{
                        store.selectedProductIsFavourite() ? 'favorite' : 'favorite_border'
                      }}</mat-icon>
                    </button>
                  </div>
                </div>
              }
            </div>
          </div>
        } @else {
          <div class="flex flex-col items-center justify-center py-20">
            <mat-icon class="text-6xl text-zinc-300">inventory_2</mat-icon>
            <h2 class="mt-4 text-xl font-semibold text-zinc-600">Product not found</h2>
            <button
              type="button"
              class="mt-4 flex items-center gap-2 rounded-lg bg-zinc-950 px-6 py-3 text-sm font-semibold text-white"
              routerLink="/products"
            >
              <mat-icon>arrow_back</mat-icon>
              Back to products
            </button>
          </div>
        }
      </div>
    </div>
  `,
  styles: '',
})
export class ProductDetail {
  store = inject(EcommerceStore);
}
