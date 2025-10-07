import { loadProducts, updateCartBadge, currency } from './app.js';

function render(items){
  const grid = document.getElementById('grid');
  grid.innerHTML = items.map(p => `
    <div class="col">
      <div class="card h-100">
        <img src="${p.imagenes[0]}" class="card-img-top" alt="${p.nombre}">
        <div class="card-body d-flex flex-column">
          <span class="badge bg-info-subtle text-dark mb-2">${p.tags?.[0]??''}</span>
          <h6 class="card-title">${p.nombre}</h6>
          <p class="mb-2 fw-semibold">${currency(p.precio)}</p>
          <a href="/producto.html?id=${p.id}" class="btn btn-primary mt-auto">Ver</a>
        </div>
      </div>
    </div>`).join('');
}

function applyFilters(items){
  const talla = document.getElementById('f-talla').value;
  const color = document.getElementById('f-color').value;
  const orden = document.getElementById('f-orden').value;
  let out = items.filter(p => (!talla || p.tallas.includes(talla)) && (!color || p.colores.includes(color)));
  if (orden === 'precio-asc') out.sort((a,b)=>a.precio-b.precio);
  if (orden === 'precio-desc') out.sort((a,b)=>b.precio-a.precio);
  return out;
}

const state = { items: [] };
document.addEventListener('DOMContentLoaded', async ()=>{
  updateCartBadge();
  state.items = await loadProducts();
  render(applyFilters(state.items));

  ['f-talla','f-color','f-orden'].forEach(id=>document.getElementById(id).addEventListener('change', ()=>{
    render(applyFilters(state.items));
  }));
  document.getElementById('btn-limpiar').addEventListener('click', ()=>{
    ['f-talla','f-color','f-orden'].forEach(id=>document.getElementById(id).value = id==='f-orden'?'relevancia':'');
    render(state.items);
  });
});