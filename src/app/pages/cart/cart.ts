import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { EcommerceStore } from '../../store/ecommerce-store';

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, MatIcon, RouterLink],
  template: `
    <main class="mx-auto w-full max-w-300 px-6 py-8">
      <div class="mb-6 flex items-end justify-between">
        <div>
          <h1 class="text-3xl font-bold text-zinc-950">Shopping Cart</h1>
          <p class="text-sm font-semibold text-teal-700">
            {{ store.cartItemCount() }} items in cart
          </p>
        </div>

        <a
          routerLink="/products"
          class="inline-flex h-10 items-center justify-center rounded-md bg-zinc-950 px-4 text-sm font-semibold text-white transition hover:bg-zinc-800"
        >
          Continue shopping
        </a>
      </div>

      @if (store.cartItems().length > 0) {
        <section class="grid gap-6 lg:grid-cols-[1fr_30%]">
          <div class="space-y-4">
            @for (item of store.cartItems(); track item.id) {
              <article class="flex gap-4 rounded-lg border border-zinc-200 bg-white p-4 shadow-sm">
                <img
                  class="h-28 w-28 rounded-md object-cover"
                  [src]="item.image"
                  [alt]="item.name"
                />

                <div class="flex flex-1 flex-col gap-3">
                  <div class="flex items-start justify-between gap-4">
                    <div>
                      <p class="text-xs font-semibold uppercase text-teal-700">
                        {{ item.category }}
                      </p>
                      <h2 class="text-lg font-bold text-zinc-950">{{ item.name }}</h2>
                      <p class="mt-1 text-sm text-zinc-600">{{ item.description }}</p>
                    </div>

                    <button
                      type="button"
                      class="grid h-9 w-9 shrink-0 place-items-center rounded-md text-zinc-500 transition hover:bg-zinc-100 hover:text-red-600"
                      aria-label="Remove item"
                      (click)="store.removeCartItem(item.id)"
                    >
                      <mat-icon>delete</mat-icon>
                    </button>
                  </div>

                  <div class="mt-auto flex items-center justify-between gap-4">
                    <div class="flex h-10 items-center rounded-md border border-zinc-300 bg-white">
                      <button
                        type="button"
                        class="grid h-10 w-10 place-items-center text-zinc-700 transition hover:bg-zinc-100"
                        aria-label="Decrease quantity"
                        (click)="store.decreaseCartItem(item.id)"
                      >
                        <mat-icon>remove</mat-icon>
                      </button>

                      <span class="grid h-10 min-w-10 place-items-center px-2 text-sm font-bold">
                        {{ item.quantity }}
                      </span>

                      <button
                        type="button"
                        class="grid h-10 w-10 place-items-center text-zinc-700 transition hover:bg-zinc-100"
                        aria-label="Increase quantity"
                        (click)="store.increaseCartItem(item.id)"
                      >
                        <mat-icon>add</mat-icon>
                      </button>
                    </div>

                    <div class="text-right">
                      <p class="text-sm text-zinc-500">{{ item.price | currency }} each</p>
                      <p class="text-lg font-bold text-zinc-950">
                        {{ item.price * item.quantity | currency }}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            }
          </div>

          <aside class="h-fit rounded-lg border border-zinc-200 bg-white p-5 shadow-sm lg:sticky lg:top-6">
            <h2 class="text-xl font-bold text-zinc-950">Order Summary</h2>

            <div class="mt-5 space-y-3 text-sm">
              <div class="flex justify-between">
                <span class="text-zinc-600">Items</span>
                <span class="font-semibold text-zinc-950">{{ store.cartItemCount() }}</span>
              </div>

              <div class="flex justify-between">
                <span class="text-zinc-600">Subtotal</span>
                <span class="font-semibold text-zinc-950">{{ store.cartSubtotal() | currency }}</span>
              </div>

              <div class="flex justify-between">
                <span class="text-zinc-600">Shipping</span>
                <span class="font-semibold text-zinc-950">{{ shippingFee() | currency }}</span>
              </div>

              <div class="flex justify-between">
                <span class="text-zinc-600">Tax</span>
                <span class="font-semibold text-zinc-950">{{ taxAmount() | currency }}</span>
              </div>
            </div>

            <div class="mt-5 border-t border-zinc-200 pt-4">
              <div class="flex justify-between text-lg font-bold text-zinc-950">
                <span>Total</span>
                <span>{{ orderTotal() | currency }}</span>
              </div>
            </div>

            <button
              type="button"
              class="mt-5 h-11 w-full rounded-md bg-zinc-950 px-4 text-sm font-semibold text-white transition hover:bg-zinc-800"
            >
              Checkout
            </button>
          </aside>
        </section>
      } @else {
        <section class="rounded-lg border border-dashed border-zinc-300 bg-white p-10 text-center">
          <h2 class="text-xl font-bold text-zinc-950">Your cart is empty</h2>
          <p class="mt-2 text-sm text-zinc-600">Add products to your cart and they will appear here.</p>
        </section>
      }
    </main>
  `,
  styles: '',
})
export class Cart {
  store = inject(EcommerceStore);
  shippingFee = computed(() => (this.store.cartItemCount() > 0 ? 5 : 0));
  taxAmount = computed(() => this.store.cartSubtotal() * 0.05);
  orderTotal = computed(() => this.store.cartSubtotal() + this.shippingFee() + this.taxAmount());
}
