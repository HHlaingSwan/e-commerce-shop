import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '', // Define the root path
    redirectTo: 'products/all', // Redirect the empty path to 'products/all'
    pathMatch: 'full', // Ensure that the entire URL matches the empty path for redirection`
  },
  {
    path: 'products/:category',
    loadComponent: () => import('./pages/product-grid/product-grid').then((m) => m.ProductGrid),
  },
  {
    path: 'favourite',
    loadComponent: () => import('./pages/my-favourite/my-favourite').then((m) => m.MyFavourite),
  },
];
