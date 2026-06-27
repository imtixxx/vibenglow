/* ============================================================
   VIBENGLOW — MAIN.JS
   Navigation, footer, animations, utilities
   ============================================================ */

/* ── NAV HTML ── */
function renderNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  const links = [
    { href:'index.html',         label:'Home' },
    { href:'shop.html',          label:'Shop' },
    { href:'gallery.html',       label:'Gallery' },
    { href:'custom-orders.html', label:'Custom Orders' },
    { href:'size-guide.html',    label:'Size Guide' },
    { href:'reviews.html',       label:'Reviews' },
    { href:'faq.html',           label:'FAQ' },
    { href:'contact.html',       label:'Contact' },
  ];

  const navHTML = `
  <nav class="navbar" id="navbar">
    <a href="index.html" class="nav-logo">
      <div class="nav-logo-mark">V</div>
      <div>
        <span class="nav-logo-text">VIBEN<span>GLOW</span></span>
        <span class="nav-logo-sub">Nail Art</span>
      </div>
    </a>

    <ul class="nav-links" id="navLinks">
      ${links.map(l => `<li><a href="${l.href}" class="${l.href === page ? 'active' : ''}">${l.label}</a></li>`).join('')}
    </ul>

    <div class="nav-right">
      <a href="cart.html" class="nav-cart" aria-label="Cart">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 01-8 0"/>
        </svg>
        <span class="cart-badge" id="cartBadge">0</span>
      </a>
      <button class="hamburger" id="hamburger" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>`;

  const placeholder = document.getElementById('nav-placeholder');
  if (placeholder) placeholder.innerHTML = navHTML;
}

/* ── FOOTER HTML ── */
function renderFooter() {
  const footerHTML = `
  <footer class="footer">
    <div class="footer-grid">
      <div>
        <div class="footer-logo-wrap">
          <div class="footer-logo-mark">V</div>
          <div class="footer-logo-text">VibenGlow</div>
        </div>
        <p class="footer-tagline">
          Handcrafted luxury press-on nails.<br>
          Designed for the bold and beautiful.<br>
          Islamabad, Pakistan.
        </p>
        <a href="https://instagram.com/viben_glow" target="_blank" class="btn btn-outline-gold" style="margin-top:20px;font-size:0.6rem;">
          @viben_glow
        </a>
      </div>
      <div>
        <div class="footer-head">Explore</div>
        <div class="footer-links">
          <a href="shop.html">Shop All</a>
          <a href="gallery.html">Gallery</a>
          <a href="custom-orders.html">Custom Orders</a>
          <a href="size-guide.html">Size Guide</a>
        </div>
      </div>
      <div>
        <div class="footer-head">Help</div>
        <div class="footer-links">
          <a href="faq.html">FAQ</a>
          <a href="reviews.html">Reviews</a>
          <a href="contact.html">Contact</a>
        </div>
      </div>
      <div>
        <div class="footer-head">Policies</div>
        <div class="footer-links">
          <a href="#">Shipping Policy</a>
          <a href="#">Returns Policy</a>
          <a href="#">Privacy Policy</a>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2025 VibenGlow. All rights reserved.</span>
      <span>Made with care in Islamabad, Pakistan</span>
    </div>
  </footer>

  <div class="mobile-bar" id="mobileBar">
    <span class="mobile-bar-text">Cart (<span id="mobileCartCount">0</span>)</span>
    <a href="cart.html" class="btn btn-gold" style="padding:9px 20px;font-size:0.6rem;">View Cart</a>
  </div>`;

  const placeholder = document.getElementById('footer-placeholder');
  if (placeholder) placeholder.innerHTML = footerHTML;
}

/* ── TICKER ── */
function renderTicker() {
  const el = document.getElementById('tickerTrack');
  if (!el) return;
  const words = [
    'Handcrafted Nail Art', 'Custom Sizing', 'Premium Materials',
    'Ships Nationwide', 'Luxury Press-Ons', 'DM for Custom Orders',
    'Handcrafted Nail Art', 'Custom Sizing', 'Premium Materials',
    'Ships Nationwide', 'Luxury Press-Ons', 'DM for Custom Orders',
  ];
  const html = words.map((w, i) =>
    `<span class="ticker-item">${i % 3 === 1 ? '✦  ' : ''}${w}</span>`
  ).join('');
  el.innerHTML = html + html; // duplicate for seamless loop
}

/* ── HAMBURGER MENU ── */
function initHamburger() {
  const btn   = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;

  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    links.classList.toggle('open');
  });

  // Close when a link is clicked
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      btn.classList.remove('open');
      links.classList.remove('open');
    });
  });
}

/* ── STICKY NAV SHRINK ── */
function initScrollNav() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive:true });
}

/* ── SCROLL ANIMATIONS ── */
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold:0.12 });

  document.querySelectorAll('.fade-up, .fade-in, .stagger').forEach(el => observer.observe(el));
}

/* ── CART COUNT ── */
function updateCartCount() {
  const cart  = JSON.parse(localStorage.getItem('vibenglowCart') || '[]');
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);

  const badge  = document.getElementById('cartBadge');
  const mobile = document.getElementById('mobileCartCount');

  if (badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }
  if (mobile) mobile.textContent = count;
}

/* ── TOAST ── */
function showToast(message) {
  let toast = document.getElementById('vg-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'vg-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  renderNav();
  renderFooter();
  renderTicker();
  initHamburger();
  initScrollNav();
  initScrollAnimations();
  updateCartCount();
});
