import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductCard } from '../../components/product-card/product-card';
import { EcommerceStore } from '../../store/ecommerce-store';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-my-favourite',
  imports: [ProductCard, RouterLink, MatIcon],
  template: `
    <main class="mx-auto w-full max-w-300 px-6  py-8">
      <div class="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <button
          routerLink="/products"
          class="inline-flex h-12 cursor-pointer items-center justify-center gap-3 rounded-md bg-zinc-950 px-4 text-base font-semibold text-white transition hover:bg-zinc-800"
        >
          <mat-icon>arrow_back</mat-icon>
          <span>Back to products</span>
        </button>
        <div>
          <p class="text-lg font-semibold text-teal-700">
            {{ store.favProductCount() }} saved products
          </p>
        </div>
      </div>

      @if (store.favourite().length > 0) {
        <div class="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          @for (product of store.favourite(); track product.id) {
            <app-product-card
              [product]="product"
              [isFavourite]="true"
              [cartQuantity]="store.getCartQuantity(product.id)"
              (addToFavourite)="store.toggleFav($event)"
              (addToCart)="store.addToCart($event)"
              (decreaseCart)="store.decreaseCartItem($event.id)"
            />
          }
        </div>
      } @else {
        <section class="rounded-lg border border-dashed border-zinc-300 bg-white p-10 text-center">
          <h2 class="text-xl font-bold text-zinc-950">No favourites yet</h2>
          <p class="mt-2 text-sm text-zinc-600">
            Save products with the heart button and they will appear here.
          </p>
        </section>
      }
    </main>
  `,
  styles: '',
})
export class MyFavourite {
  store = inject(EcommerceStore);
}
