/* ============================================================
   VIBENGLOW — CART.JS
   All cart operations stored in browser localStorage
   ============================================================ */

function getCart() {
  return JSON.parse(localStorage.getItem('vibenglowCart') || '[]');
}
function saveCart(cart) {
  localStorage.setItem('vibenglowCart', JSON.stringify(cart));
}

/* Add item */
function addToCart(productId, options = {}) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const cart = getCart();
  const key  = `${productId}-${options.shape||''}-${options.length||''}-${options.finish||''}`;
  const existing = cart.find(i => i.key === key);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      key,
      id:       productId,
      name:     product.name,
      price:    product.startingPrice,
      image:    product.images[0] || '',
      shape:    options.shape  || '',
      length:   options.length || '',
      finish:   options.finish || '',
      notes:    options.notes  || '',
      quantity: 1,
    });
  }

  saveCart(cart);
  updateCartCount();
  showToast(`${product.name} added to cart`);

  // Pulse the badge
  const badge = document.getElementById('cartBadge');
  if (badge) {
    badge.classList.remove('badge-pulse');
    void badge.offsetWidth;
    badge.classList.add('badge-pulse');
    setTimeout(() => badge.classList.remove('badge-pulse'), 400);
  }
}

/* Remove item by index */
function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  updateCartCount();
}

/* Update quantity */
function updateQuantity(index, qty) {
  if (qty < 1) { removeFromCart(index); return; }
  const cart = getCart();
  cart[index].quantity = qty;
  saveCart(cart);
  updateCartCount();
}

/* Totals */
function getCartSubtotal() {
  return getCart().reduce((sum, i) => sum + i.price * i.quantity, 0);
}
function getCartCount() {
  return getCart().reduce((sum, i) => sum + i.quantity, 0);
}

/* Clear */
function clearCart() {
  saveCart([]);
  updateCartCount();
}

/* Apply discount code — extend this list as needed */
const DISCOUNT_CODES = {
  'VIBE10':  0.10,
  'LAUNCH20': 0.20,
};
function applyDiscount(code) {
  const rate = DISCOUNT_CODES[code.toUpperCase()];
  return rate || 0;
}
