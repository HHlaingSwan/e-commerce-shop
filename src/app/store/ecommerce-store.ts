import { computed, inject } from '@angular/core';
import { demoProducts, Product } from '../models/products';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';
import { Toaster } from '../services/toaster';

export type CartItem = Product & {
  quantity: number;
};

export const EcommerceStore = signalStore(
  {
    providedIn: 'root',
  },

  withState({
    products: demoProducts,
    category: 'all',
    favourite: [] as Product[],
    cartItems: [] as CartItem[],
    sidebarOpen: true,
    selectedProductId: '' as string,
  }),

  withComputed(({ products, category, favourite, cartItems, selectedProductId }) => ({
    filteredProducts: computed(() => {
      if (category() === 'all') return products();

      return products().filter((product) => product.category.toLowerCase() === category());
    }),
    selectedProductId,
    selectedProduct: computed(() => 
      products().find((product) => product.id === selectedProductId())
    ),
    selectedProductCartQuantity: computed(() => 
      cartItems().find((item) => item.id === selectedProductId())?.quantity ?? 0
    ),
    selectedProductIsFavourite: computed(() => 
      favourite().some((fav) => fav.id === selectedProductId())
    ),
    favProductCount: computed(() => favourite().length),
    cartItemCount: computed(() =>
      cartItems().reduce((total: number, item: CartItem) => total + item.quantity, 0),
    ),
    cartSubtotal: computed(() =>
      cartItems().reduce((total: number, item: CartItem) => total + item.price * item.quantity, 0),
    ),
    categories: computed(() => [
      'all',
      ...new Set(products().map((product) => product.category.toLowerCase())),
    ]),
  })),

  withMethods(({ favourite, cartItems, sidebarOpen, products, selectedProductId, ...store }) => {
    const toaster = inject(Toaster);

    return {
      setSelectedProductId(productId: string) {
        patchState(store, { selectedProductId: productId });
      },
      toggleSidebar() {
        patchState(store, { sidebarOpen: !sidebarOpen() });
      },
      setCategory(category: string) {
        patchState(store, { category: category.toLowerCase() });
      },
      isFavourite(productId: string) {
        return favourite().some((favProduct: Product) => favProduct.id === productId);
      },
      getCartQuantity(productId: string) {
        return cartItems().find((item: CartItem) => item.id === productId)?.quantity ?? 0;
      },
      getProductById(productId: string) {
        return products().find((product: Product) => product.id === productId);
      },
      toggleFav(product: Product) {
        const alreadyExists = favourite().some(
          (favProduct: Product) => favProduct.id === product.id,
        );

        if (alreadyExists) {
          patchState(store, {
            favourite: favourite().filter((favProduct: Product) => favProduct.id !== product.id),
          });
          toaster.info(`${product.name} removed from favourites`);
          return;
        }

        patchState(store, {
          favourite: [...favourite(), product],
        });

        toaster.success(`${product.name} added to favourites`);
      },

      addToCart(product: Product) {
        const existingItem = cartItems().find((item: CartItem) => item.id === product.id);

        if (existingItem) {
          patchState(store, {
            cartItems: cartItems().map((item: CartItem) =>
              item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
            ),
          });
          toaster.success(`${product.name} quantity updated`);
          return;
        }

        patchState(store, {
          cartItems: [...cartItems(), { ...product, quantity: 1 }],
        });

        toaster.success(`${product.name} added to cart`);
      },

      increaseCartItem(productId: string) {
        patchState(store, {
          cartItems: cartItems().map((item: CartItem) =>
            item.id === productId ? { ...item, quantity: item.quantity + 1 } : item,
          ),
        });
      },
      decreaseCartItem(productId: string) {
        const existingItem = cartItems().find((item: CartItem) => item.id === productId);

        if (!existingItem) {
          return;
        }

        if (existingItem.quantity === 1) {
          patchState(store, {
            cartItems: cartItems().filter((item: CartItem) => item.id !== productId),
          });
          return;
        }

        patchState(store, {
          cartItems: cartItems().map((item: CartItem) =>
            item.id === productId ? { ...item, quantity: item.quantity - 1 } : item,
          ),
        });
      },
      removeCartItem(productId: string) {
        patchState(store, {
          cartItems: cartItems().filter((item: CartItem) => item.id !== productId),
        });
      },
    };
  }),
);
