import { getCart, setCart, updateCartBadge, currency } from './app.js';
const list = document.getElementById('cart-items');
const totalEl = document.getElementById('cart-total');
function render(){
  const cart = getCart();
  if (!cart.length){ list.innerHTML = '<p>Tu carrito está vacío.</p>'; totalEl.textContent='0.00'; return; }
  list.innerHTML = cart.map((i,ix)=>`
    <div class="d-flex justify-content-between align-items-center border-bottom py-2">
      <div>
        <div class="fw-semibold">${i.nombre}</div>
        <div class="small text-muted">Talla: ${i.talla} • Color: ${i.color}</div>
      </div>
      <div class="text-end">
        <div>S/ ${(i.precio * i.qty).toFixed(2)}</div>
        <div class="small">Qty: <input data-ix="${ix}" type="number" min="1" value="${i.qty}" style="width:70px"></div>
      </div>
    </div>`).join('');
  list.querySelectorAll('input[type=number]').forEach(inp=>{
    inp.addEventListener('change', e=>{
      const ix = +e.target.dataset.ix;
      const cart2 = getCart();
      cart2[ix].qty = Math.max(1, parseInt(e.target.value||'1'));
      setCart(cart2); updateCartBadge(); render();
    });
  });
  const total = cart.reduce((s,i)=>s + i.precio*i.qty, 0);
  totalEl.textContent = total.toFixed(2);
}
document.getElementById('btn-clear').addEventListener('click', (e)=>{
  e.preventDefault(); setCart([]); updateCartBadge(); render();
});
document.getElementById('btn-checkout').addEventListener('click', (e)=>{
  e.preventDefault();
  // Replace with your payment link
  window.location.href = 'https://buy.stripe.com/test_6oE5mS2wE5eK2Kc7ss';
});
document.getElementById('btn-wa').addEventListener('click', (e)=>{
  const phone = '51999999999';
  const cart = getCart();
  const msg = encodeURIComponent('Hola, quiero comprar:\n' + cart.map(i=>`• ${i.nombre} (${i.talla}/${i.color}) x${i.qty} - S/ ${(i.precio*i.qty).toFixed(2)}`).join('\n') + `\nTotal: S/ ${cart.reduce((s,i)=>s+i.precio*i.qty,0).toFixed(2)}`);
  e.target.href = `https://wa.me/${phone}?text=${msg}`;
});
document.addEventListener('DOMContentLoaded', ()=>{ updateCartBadge(); render(); });