import { TitleCasePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { MatSidenavModule } from '@angular/material/sidenav';
import { demoProducts, Product } from '../../models/products';
import { ProductCard } from '../../components/product-card/product-card';
import { MatNavList } from '@angular/material/list';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-grid',
  imports: [MatSidenavModule, ProductCard, TitleCasePipe, MatNavList, RouterLink],
  template: `
    <mat-sidenav-container class="h-[calc(100vh-4rem)] w-full bg-zinc-50">
      <mat-sidenav
        mode="side"
        opened
        class="w-1/4 border-r border-zinc-200 bg-white p-6"
        mode="side"
        opened="true"
      >
        <div class="mb-6">
          <h2 class="text-2xl font-bold text-zinc-950">Categories</h2>
          <p class="mt-1 text-sm text-zinc-500">{{ filteredProducts().length }} products</p>
        </div>

        <mat-nav-list class="flex flex-col gap-2">
          @for (category of categories(); track category) {
            <button
              [routerLink]="['/products', category]"
              type="button"
              class="flex h-11 cursor-pointer w-full items-center justify-between rounded-md px-3 text-left text-sm font-medium transition"
              [class.bg-zinc-950]="selectedCategory() === category"
              [class.text-white]="selectedCategory() === category"
              [class.text-zinc-700]="selectedCategory() !== category"
              [class.hover:bg-zinc-100]="selectedCategory() !== category"
              (click)="selectCategory(category)"
            >
              <span>{{ category | titlecase }}</span>
              <span>{{ categoryCount(category) }}</span>
            </button>
          }
        </mat-nav-list>
      </mat-sidenav>

      <mat-sidenav-content class="bg-gray-100 h-full ">
        <section class="p-6">
          <div class="mb-6">
            <p class="text-sm font-semibold uppercase text-teal-700">
              {{ selectedCategory() | titlecase }}
            </p>
            <h1 class="text-3xl font-bold text-zinc-950">Products</h1>
          </div>

          <div class="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            @for (product of filteredProducts(); track product.id) {
              <app-product-card [product]="product" />
            }
          </div>
        </section>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: '',
})
export class ProductGrid {
  products = signal<Product[]>(demoProducts);
  selectedCategory = signal('all');

  categories = computed(() => [
    'all',
    ...new Set(this.products().map((product) => product.category.toLowerCase())),
  ]);

  filteredProducts = computed(() => {
    if (this.selectedCategory() === 'all') {
      return this.products();
    }

    return this.products().filter(
      (product) => product.category.toLowerCase() === this.selectedCategory(),
    );
  });

  selectCategory(category: string) {
    this.selectedCategory.set(category);
  }

  categoryCount(category: string) {
    if (category === 'all') {
      return this.products().length;
    }

    return this.products().filter((product) => product.category.toLowerCase() === category).length;
  }
}
