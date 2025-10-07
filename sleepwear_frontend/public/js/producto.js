import { loadProducts, getCart, setCart, updateCartBadge, currency } from './app.js';
const $ = (s)=>document.querySelector(s);

function addToCart(item){
  const cart = getCart();
  const ix = cart.findIndex(x => x.id===item.id && x.talla===item.talla && x.color===item.color);
  if (ix>=0) cart[ix].qty += item.qty;
  else cart.push(item);
  setCart(cart);
  updateCartBadge();
}

document.addEventListener('DOMContentLoaded', async ()=>{
  updateCartBadge();
  const id = new URLSearchParams(location.search).get('id');
  const products = await loadProducts();
  const p = products.find(x=>x.id===id) || products[0];
  $('#p-img').src = p.imagenes[0];
  $('#p-img').alt = p.nombre;
  $('#p-title').textContent = p.nombre;
  $('#p-price').textContent = p.precio.toFixed(2);
  $('#p-material').textContent = p.material;
  $('#p-desc').textContent = p.descripcion || 'Tela suave y respirable. Ideal para dormir y estar en casa.';

  const selT = $('#selTalla'), selC = $('#selColor');
  selT.innerHTML = p.tallas.map(t=>`<option>${t}</option>`).join('');
  selC.innerHTML = p.colores.map(c=>`<option>${c}</option>`).join('');

  document.getElementById('btnAdd').addEventListener('click', ()=>{
    addToCart({ id:p.id, nombre:p.nombre, precio:p.precio, talla:selT.value, color:selC.value, qty:1 });
    alert('Producto añadido al carrito');
  });
});