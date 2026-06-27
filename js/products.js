/* ============================================================
   VIBENGLOW — PRODUCTS.JS
   Product database + card renderer
   To add a product: copy any block below, change the id,
   fill in your details, and save.
   ============================================================ */

const products = [
  {
    id: 1,
    name: 'Pink Opulence',
    slug: 'Pink-Opulence',
    description: 'Pink heart cat eye.',
    startingPrice: 1999,
    category: 'Minimal Sets',
    shape: ['Almond', 'Coffin','Square'],
    length: ['Small', 'Medium', 'Long'],
    finish: ['Glossy'],
    tags: ['pink', 'silver', 'luxury', 'cateye'],
    images: ['images/Pink Opulence.jpeg'],
    featured: true,
    newArrival: false,
  },
  {
    id: 2,
    name: 'Crystal Bloom',
    slug: 'Crystal-Bloom',
    description: 'Cat-eye french tips inspired by seashells',
    startingPrice: 2299,
    category: 'Minimal Sets',
    shape: ['Square', 'Round', 'Almond', 'Coffin'],
    length: ['Short', 'Medium', 'Long'],
    finish: ['Glossy'],
    tags: ['white', 'gemstones', 'minimal', 'pearl', 'everyday'],
    images: ['images/Crystal Bloom.JPG'],
    featured: true,
    newArrival: false,
  },
  {
    id: 3,
    name: 'Blood Moon',
    slug: 'Blood-Moon',
    description: 'Based on album desire: unleashed by enhypen.',
    startingPrice: 1999,
    category: 'Luxury Sets',
    shape: ['Square', 'Round', 'Almond', 'Coffin'],
    length: ['Short', 'Medium', 'Long'],
    finish: ['Glossy','Matte'],
    tags: ['red', 'enhypen', 'luxury', 'trending'],
    images: ['images/Blood Moon.JPG'],
    featured: false,
    newArrival: true,
  },
  {
    id: 4,
    name: 'Noir Flutter',
    slug: 'Noir-Flutter',
    description: 'Pink and Black Butterfly Set.',
    startingPrice: 1799,
    category: 'Luxury Sets',
    shape: ['Square', 'Round', 'Almond', 'Coffin'],
    length: ['Short', 'Medium', 'Long'],
    finish: ['Glossy'],
    tags: ['dark', 'pink', 'butterfly', 'simple', 'handpainted'],
    images: ['images/Noir Flutter.JPG'],
    featured: false,
    newArrival: false,
  },
  {
    id: 5,
    name: 'Black Swan',
    slug: 'Black-Swan',
    description: 'Monochromatic design featuring a swan.',
    startingPrice: 2399,
    category: 'Minimal Sets',
    shape: ['Square', 'Round', 'Almond', 'Coffin'],
    length: ['Short', 'Medium', 'Long'],
    finish: ['Glossy', 'Matte'],
    tags: ['monochrome', 'minimal', 'clean', 'everyday', 'natural'],
    images: ['images/Black Swan.JPG'],
    featured: true,
    newArrival: false,
  },
  {
    id: 6,
    name: 'Bunny Blush',
    slug: 'Bunny-Blush',
    description: 'A minimal design showcasing a bunny and pearls.',
    startingPrice: 1829,
    category: 'Minimal Sets',
    shape: ['Square', 'Round', 'Almond', 'Coffin'],
    length: ['Short', 'Medium', 'Long'],
    finish: ['Glossy'],
    tags: ['bunny', 'pink', 'pearls', 'simple'],
    images: ['images/Bunny Blush.JPG'],
    featured: false,
    newArrival: false,
  },
];

/* ── RENDER A SINGLE PRODUCT CARD ──
   Used on homepage (featured), shop grid, related products.
   Pass staggerOffset (0,1,2) for the stepped layout on homepage.
--------------------------------------------------------- */
function renderProductCard(product, staggerOffset = 0) {
  const hasImage = product.images && product.images[0] &&
    !product.images[0].includes('placeholder');

  const marginTop = staggerOffset > 0 ? `margin-top:${staggerOffset * 44}px;` : '';

  return `
  <div class="product-card" style="${marginTop}" onclick="window.location='product.html?id=${product.id}'">
    <div class="product-img">
      ${hasImage
        ? `<img src="${product.images[0]}" alt="${product.name}" loading="lazy">`
        : `<div class="product-img-placeholder">${product.name}</div>`
      }
      ${product.newArrival ? '<span class="product-badge">New</span>' : ''}
    </div>
    <div class="product-overlay">
      <button class="btn btn-gold" style="font-size:0.62rem;padding:10px 24px;min-width:148px;"
        onclick="event.stopPropagation(); addToCart(${product.id})">
        Add to Cart
      </button>
      <button class="btn btn-ghost" style="font-size:0.62rem;padding:10px 24px;min-width:148px;"
        onclick="event.stopPropagation(); window.location='product.html?id=${product.id}'">
        View Details
      </button>
    </div>
    <div class="product-footer">
      <div class="product-name">${product.name}</div>
      <div class="product-price">From PKR ${product.startingPrice.toLocaleString()}</div>
    </div>
  </div>`;
}
