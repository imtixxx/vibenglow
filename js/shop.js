/* ============================================================
   VIBENGLOW — SHOP.JS
   Filtering, searching, sorting for the shop page
   ============================================================ */

function getChecked(id) {
  const el = document.getElementById(id);
  if (!el) return [];
  return [...el.querySelectorAll('input:checked')].map(cb => cb.value);
}

function applyFilters() {
  const search     = (document.getElementById('searchInput')?.value || '').toLowerCase().trim();
  const categories = getChecked('filterCategory');
  const shapes     = getChecked('filterShape');
  const lengths    = getChecked('filterLength');
  const priceMin   = parseFloat(document.getElementById('priceMin')?.value) || 0;
  const priceMax   = parseFloat(document.getElementById('priceMax')?.value) || Infinity;
  const sortBy     = document.getElementById('sortSelect')?.value || 'newest';

  let list = products.filter(p => {
    if (search) {
      const haystack = `${p.name} ${p.description} ${p.category} ${p.tags.join(' ')}`.toLowerCase();
      if (!haystack.includes(search)) return false;
    }
    if (categories.length && !categories.includes(p.category)) return false;
    if (shapes.length && !shapes.some(s => p.shape.includes(s)))   return false;
    if (lengths.length && !lengths.some(l => p.length.includes(l))) return false;
    if (p.startingPrice < priceMin || p.startingPrice > priceMax)   return false;
    return true;
  });

  if (sortBy === 'price-low')  list.sort((a,b) => a.startingPrice - b.startingPrice);
  if (sortBy === 'price-high') list.sort((a,b) => b.startingPrice - a.startingPrice);
  if (sortBy === 'newest')     list.sort((a,b) => (b.newArrival?1:0) - (a.newArrival?1:0));

  renderShopGrid(list);
}

function renderShopGrid(list) {
  const grid  = document.getElementById('productsGrid');
  const count = document.getElementById('resultsCount');
  if (!grid) return;

  grid.innerHTML = list.length === 0
    ? `<div class="no-results">No sets found — try adjusting your filters</div>`
    : list.map(p => renderProductCard(p)).join('');

  if (count) count.textContent = `${list.length} design${list.length !== 1 ? 's' : ''}`;
}

function clearFilters() {
  document.querySelectorAll('.filter-cb').forEach(cb => cb.checked = false);
  const si = document.getElementById('searchInput');
  const mn = document.getElementById('priceMin');
  const mx = document.getElementById('priceMax');
  const so = document.getElementById('sortSelect');
  if (si) si.value = '';
  if (mn) mn.value = '';
  if (mx) mx.value = '';
  if (so) so.value = 'newest';
  applyFilters();
}

document.addEventListener('DOMContentLoaded', () => {
  applyFilters();

  document.querySelectorAll('.filter-cb, #priceMin, #priceMax').forEach(el => {
    el.addEventListener('change', applyFilters);
  });
  document.getElementById('searchInput')?.addEventListener('input', applyFilters);
  document.getElementById('sortSelect')?.addEventListener('change', applyFilters);
});
