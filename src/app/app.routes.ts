import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '', // Define the root path
    redirectTo: 'products', // Redirect the empty path to 'products'
    pathMatch: 'full', // Ensure that the entire URL matches the empty path for redirection`
  },
  {
    path: 'products',
    loadComponent: () => import('./pages/product-grid/product-grid').then((m) => m.ProductGrid),
  },
  {
    path: 'favourite',
    loadComponent: () => import('./pages/my-favourite/my-favourite').then((m) => m.MyFavourite),
  },
  {
    path: 'cart',
    loadComponent: () => import('./pages/cart/cart').then((m) => m.Cart),
  },
  {
    path: 'product/:id',
    loadComponent: () => import('./pages/product-detail/product-detail').then((m) => m.ProductDetail),
  },
];
