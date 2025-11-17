// src/services/cartService.ts
import type { Product } from "../model/Product";

const CART_KEY = "cart_items";

// 🔹 Read cart from localStorage
export function getCart(): Product[] {
  const data = localStorage.getItem(CART_KEY);
  return data ? JSON.parse(data) : [];
}

// 🔹 Add a product to the cart
export function addToCart(product: Product) {
  const cart = getCart();
  cart.push(product);
  localStorage.setItem(CART_KEY, JSON.stringify(cart));

  // 🚀 Notify the UI that the cart has been updated
  window.dispatchEvent(new Event("cartUpdated"));
}

// 🔹 Remove a single product by index
export function removeFromCart(index: number) {
  const cart = getCart();
  cart.splice(index, 1);
  localStorage.setItem(CART_KEY, JSON.stringify(cart));

  // 🚀 Notify update
  window.dispatchEvent(new Event("cartUpdated"));
}

// 🔹 Clear all cart items
export function clearCart() {
  localStorage.removeItem(CART_KEY);

  // 🚀 Notify update
  window.dispatchEvent(new Event("cartUpdated"));
}
// Update quantity
export function updateQuantity(index: number, newQty: number) {
  const cart = getCart();
  if (newQty < 1) return;
  cart[index].qty = newQty;
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  window.dispatchEvent(new Event("cartUpdated"));
}

