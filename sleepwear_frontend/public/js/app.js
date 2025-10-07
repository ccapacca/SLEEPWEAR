export const CART_KEY = 'cart_v1';
export const getCart = () => JSON.parse(localStorage.getItem(CART_KEY) || '[]');
export const setCart = (c) => localStorage.setItem(CART_KEY, JSON.stringify(c));
export function updateCartBadge(){
  const n = getCart().reduce((s,i)=>s + (i.qty||0), 0);
  const el = document.querySelector('[data-cart-badge]');
  if (el) el.textContent = n;
}
export async function loadProducts(){
  const res = await fetch('/public/data/products.json');
  return await res.json();
}
export function currency(n){ return new Intl.NumberFormat('es-PE', {style:'currency', currency:'PEN'}).format(n); }

document.addEventListener('DOMContentLoaded', ()=> updateCartBadge());