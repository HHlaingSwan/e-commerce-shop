import { NgClass, TitleCasePipe } from '@angular/common';
import { Component, HostListener, inject, signal } from '@angular/core';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { ProductCard } from '../../components/product-card/product-card';
import { EcommerceStore } from '../../store/ecommerce-store';

@Component({
  selector: 'app-product-grid',
  imports: [MatSidenavModule, MatListModule, ProductCard, TitleCasePipe, NgClass],
  template: `
    <mat-sidenav-container class="h-full w-full bg-zinc-50">
      <mat-sidenav
        [mode]="isSmallScreen() ? 'over' : 'side'"
        [opened]="isSmallScreen() ? false : store.sidebarOpen()"
        class="lg:w-2/9! w-full  border-r border-zinc-200 bg-white p-6"
      >
        <div class="mb-6">
          <h2 class="text-2xl font-bold text-zinc-950">Categories</h2>
        </div>

        <mat-nav-list class="flex flex-col gap-2">
          @for (categoryName of store.categories(); track categoryName) {
            <button
              type="button"
              class="flex h-12 cursor-pointer w-full items-center justify-between rounded-md px-3 text-left text-sm font-medium transition"
              [class.bg-zinc-950]="store.category() === categoryName"
              [class.text-white]="store.category() === categoryName"
              [class.text-zinc-700]="store.category() !== categoryName"
              [class.hover:bg-zinc-100]="store.category() !== categoryName"
              (click)="store.setCategory(categoryName)"
            >
              <span>{{ categoryName | titlecase }}</span>
            </button>
          }
        </mat-nav-list>
      </mat-sidenav>

      <mat-sidenav-content class="bg-gray-100 h-full ">
        <section class="p-6">
          <div class="mb-6">
            <h1 class="text-3xl font-bold text-zinc-950">{{ store.category() | titlecase }}</h1>
            <p class="text-sm font-semibold  text-teal-700">
              {{
                store.category() === 'all'
                  ? 'All Products'
                  : store.filteredProducts().length + ' Products'
              }}
            </p>
          </div>

          <div
            class="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
            [ngClass]="store.sidebarOpen() ? 'xl:grid-cols-3' : 'xl:grid-cols-4'"
          >
            @for (product of store.filteredProducts(); track product.id) {
              <app-product-card
                [product]="product"
                [isFavourite]="store.isFavourite(product.id)"
                [cartQuantity]="store.getCartQuantity(product.id)"
                (addToFavourite)="store.toggleFav($event)"
                (addToCart)="store.addToCart($event)"
                (decreaseCart)="store.decreaseCartItem($event.id)"
              />
            }
          </div>
        </section>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: '',
})
export class ProductGrid {
  store = inject(EcommerceStore);
  isSmallScreen = signal(window.innerWidth < 1024);

  @HostListener('window:resize')
  onResize() {
    this.isSmallScreen.set(window.innerWidth < 1024);
  }
}
