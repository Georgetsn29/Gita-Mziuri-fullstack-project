import { menuItems } from './data/menu.js';

export const DELIVERY_FEE = 5;
export const FREE_DELIVERY_FROM = 50;

function getCart() {
  return JSON.parse(localStorage.getItem('cart') || '[]');
}

function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  window.dispatchEvent(new Event('cart-change'));
}

export function addToCart(id, quantity = 1) {
  const cart = getCart();
  const line = cart.find((item) => item.id === id);

  if (line) {
    line.quantity += quantity;
  } else {
    cart.push({ id: id, quantity: quantity });
  }

  saveCart(cart);
}

export function changeQuantity(id, change) {
  let cart = getCart();
  const line = cart.find((item) => item.id === id);
  line.quantity += change;

  if (line.quantity <= 0) {
    cart = cart.filter((item) => item.id !== id);
  }

  saveCart(cart);
}

export function clearCart() {
  saveCart([]);
}

export function getOrderType() {
  return localStorage.getItem('orderType') || 'delivery';
}

export function setOrderType(type) {
  localStorage.setItem('orderType', type);
  window.dispatchEvent(new Event('cart-change'));
}

export function getCartItems() {
  return getCart().map((line) => {
    const item = menuItems.find((menuItem) => menuItem.id === line.id);
    return { ...item, quantity: line.quantity, total: item.price * line.quantity };
  });
}

export function getTotals() {
  const items = getCartItems();
  let count = 0;
  let subtotal = 0;

  items.forEach((item) => {
    count += item.quantity;
    subtotal += item.total;
  });

  let deliveryFee = 0;
  if (getOrderType() === 'delivery' && subtotal < FREE_DELIVERY_FROM) {
    deliveryFee = DELIVERY_FEE;
  }

  return { count, subtotal, deliveryFee, total: subtotal + deliveryFee };
}

window.addEventListener('storage', () => window.dispatchEvent(new Event('cart-change')));
