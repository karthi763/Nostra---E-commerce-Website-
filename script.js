/* ======================================================
   script.js — Nostra E-commerce JS
   Handles: product rendering, search, filter, sort,
            wishlist toggle, add to cart, forms, navbar
   ====================================================== */

// ── PRODUCT DATA ──────────────────────────────────────
const products = [
  {
    id: 1,
    name: "Classic White Tee",
    brand: "Nostra",
    price: 799,
    oldPrice: 1199,
    category: "men",
    badge: "sale",
    img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80"
  },
  {
    id: 2,
    name: "Floral Midi Dress",
    brand: "Zara",
    price: 2499,
    oldPrice: 3499,
    category: "women",
    badge: "sale",
    img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500&q=80"
  },
  {
    id: 3,
    name: "Air Run Sneakers",
    brand: "Puma",
    price: 4999,
    oldPrice: 6499,
    category: "footwear",
    badge: "sale",
    img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80"
  },
  {
    id: 4,
    name: "Leather Tote Bag",
    brand: "Nostra",
    price: 3299,
    oldPrice: null,
    category: "accessories",
    badge: null,
    img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80"
  },
  {
    id: 5,
    name: "Slim Fit Chinos",
    brand: "H&M",
    price: 1599,
    oldPrice: 2199,
    category: "men",
    badge: "sale",
    img: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&q=80"
  },
  {
    id: 6,
    name: "Linen Co-ord Set",
    brand: "Nostra",
    price: 3199,
    oldPrice: null,
    category: "women",
    badge: "new",
    img: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500&q=80"
  },
  {
    id: 7,
    name: "High-Top Canvas",
    brand: "Adidas",
    price: 3499,
    oldPrice: 4299,
    category: "footwear",
    badge: "sale",
    img: "https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=500&q=80"
  },
  {
    id: 8,
    name: "Silver Hoop Earrings",
    brand: "Nostra",
    price: 699,
    oldPrice: null,
    category: "accessories",
    badge: null,
    img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&q=80"
  },
  {
    id: 9,
    name: "Oversized Hoodie",
    brand: "Nostra",
    price: 2199,
    oldPrice: 2899,
    category: "men",
    badge: "sale",
    img: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=500&q=80"
  },
  {
    id: 10,
    name: "Wrap Skirt",
    brand: "Zara",
    price: 1899,
    oldPrice: null,
    category: "women",
    badge: "new",
    img: "https://images.unsplash.com/photo-1594938298603-c8148c4b4357?w=500&q=80"
  },
  {
    id: 11,
    name: "Leather Belt",
    brand: "Nostra",
    price: 899,
    oldPrice: 1299,
    category: "accessories",
    badge: "sale",
    img: "https://images.unsplash.com/photo-1624222247344-550fb60fe8ff?w=500&q=80"
  },
  {
    id: 12,
    name: "Chunky Loafers",
    brand: "Nostra",
    price: 2999,
    oldPrice: null,
    category: "footwear",
    badge: "new",
    img: "https://images.unsplash.com/photo-1582897085656-c636d006a246?w=500&q=80"
  },
  {
    id: 13,
    name: "Graphic Print Tee",
    brand: "Nostra",
    price: 999,
    oldPrice: 1499,
    category: "men",
    badge: "sale",
    img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500&q=80"
  },
  {
    id: 14,
    name: "Boho Maxi Dress",
    brand: "H&M",
    price: 2799,
    oldPrice: 3499,
    category: "women",
    badge: "sale",
    img: "https://images.unsplash.com/photo-1496217590455-aa63a8350eea?w=500&q=80"
  },
  {
    id: 15,
    name: "Minimalist Watch",
    brand: "Nostra",
    price: 5499,
    oldPrice: null,
    category: "accessories",
    badge: "new",
    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80"
  },
  {
    id: 16,
    name: "Running Shoes",
    brand: "Nike",
    price: 5999,
    oldPrice: 7499,
    category: "footwear",
    badge: "sale",
    img: "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500&q=80"
  }
];

// ── STATE ─────────────────────────────────────────────
let wishlist = JSON.parse(localStorage.getItem('nostra_wishlist') || '[]');
let activeFilter = 'all';
let searchQuery = '';
let sortOrder = 'default';

// ── HELPERS ───────────────────────────────────────────
function formatPrice(n) {
  return '₹' + n.toLocaleString('en-IN');
}

function saveWishlist() {
  localStorage.setItem('nostra_wishlist', JSON.stringify(wishlist));
}

function showToast(msg, type = 'info') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.className = 'toast ' + type + ' show';
  setTimeout(() => { toast.className = 'toast'; }, 2800);
}

// ── PRODUCT CARD HTML ──────────────────────────────────
function productCardHTML(p) {
  const isWishlisted = wishlist.includes(p.id);
  const badgeHTML = p.badge
    ? `<span class="product-badge">${p.badge}</span>`
    : '';
  const oldPriceHTML = p.oldPrice
    ? `<span class="old-price">${formatPrice(p.oldPrice)}</span>`
    : '';
  return `
    <div class="product-card" data-id="${p.id}" data-category="${p.category}" data-name="${p.name.toLowerCase()}" data-brand="${p.brand.toLowerCase()}">
      <div class="product-img-wrap">
        ${badgeHTML}
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
        <button class="product-wishlist ${isWishlisted ? 'wishlisted' : ''}" onclick="toggleWishlist(${p.id}, this)" title="Add to Wishlist">
          <i class="fa-${isWishlisted ? 'solid' : 'regular'} fa-heart"></i>
        </button>
      </div>
      <div class="product-info">
        <div class="brand">${p.brand}</div>
        <h4>${p.name}</h4>
        <div class="product-price">
          <span class="price">${formatPrice(p.price)}</span>
          ${oldPriceHTML}
        </div>
        <button class="product-add" onclick="addToCart('${p.name}')">Add to Bag</button>
      </div>
    </div>`;
}

// ── WISHLIST TOGGLE ───────────────────────────────────
function toggleWishlist(id, btn) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(w => w !== id);
    btn.classList.remove('wishlisted');
    btn.innerHTML = '<i class="fa-regular fa-heart"></i>';
    showToast('Removed from Wishlist', 'info');
  } else {
    wishlist.push(id);
    btn.classList.add('wishlisted');
    btn.innerHTML = '<i class="fa-solid fa-heart"></i>';
    showToast('Added to Wishlist ♥', 'success');
  }
  saveWishlist();
}

// ── ADD TO CART ───────────────────────────────────────
function addToCart(name) {
  showToast(`"${name}" added to bag!`, 'success');
}

// ── FILTER + SEARCH + SORT LOGIC ──────────────────────
function getFilteredProducts() {
  let list = [...products];

  // Filter by category
  if (activeFilter !== 'all') {
    if (activeFilter === 'sale') {
      list = list.filter(p => p.badge === 'sale');
    } else {
      list = list.filter(p => p.category === activeFilter);
    }
  }

  // Search
  if (searchQuery.trim() !== '') {
    const q = searchQuery.toLowerCase();
    list = list.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  }

  // Sort
  if (sortOrder === 'price-asc') list.sort((a, b) => a.price - b.price);
  if (sortOrder === 'price-desc') list.sort((a, b) => b.price - a.price);
  if (sortOrder === 'name-asc') list.sort((a, b) => a.name.localeCompare(b.name));

  return list;
}

// ── RENDER COLLECTIONS PAGE ───────────────────────────
function renderCollections() {
  const grid = document.getElementById('collectionsGrid');
  const countEl = document.getElementById('resultsCount');
  if (!grid) return;

  const filtered = getFilteredProducts();

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <i class="fa-solid fa-box-open"></i>
        <p>No products found for "<strong>${searchQuery || activeFilter}</strong>"</p>
        <button class="btn btn-outline" style="margin-top:1rem" onclick="clearFilters()">Clear Filters</button>
      </div>`;
  } else {
    grid.innerHTML = filtered.map(productCardHTML).join('');
  }

  if (countEl) {
    countEl.innerHTML = `Showing <span>${filtered.length}</span> of <span>${products.length}</span> products`;
  }
}

// ── RENDER HOME PAGE (Most Wanted — show 8) ───────────
function renderHomeProducts() {
  const grid = document.getElementById('homeProductsGrid');
  if (!grid) return;
  const toShow = products.slice(0, 8);
  grid.innerHTML = toShow.map(productCardHTML).join('');
}

// ── CLEAR FILTERS ─────────────────────────────────────
function clearFilters() {
  activeFilter = 'all';
  searchQuery = '';
  sortOrder = 'default';

  const searchInput = document.getElementById('searchInput');
  if (searchInput) searchInput.value = '';

  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) sortSelect.value = 'default';

  document.querySelectorAll('.filter-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.filter === 'all');
  });

  renderCollections();
}

// ── FILTER BUTTONS ────────────────────────────────────
function initFilterButtons() {
  const group = document.getElementById('filterGroup');
  if (!group) return;
  group.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    group.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderCollections();
  });
}

// ── SEARCH INPUT ──────────────────────────────────────
function initSearch() {
  const input = document.getElementById('searchInput');
  if (!input) return;
  input.addEventListener('input', e => {
    searchQuery = e.target.value;
    renderCollections();
  });
}

// ── SORT SELECT ───────────────────────────────────────
function initSort() {
  const select = document.getElementById('sortSelect');
  if (!select) return;
  select.addEventListener('change', e => {
    sortOrder = e.target.value;
    renderCollections();
  });
}

// ── HAMBURGER MENU ────────────────────────────────────
function initHamburger() {
  const btn = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    btn.classList.toggle('open');
    menu.classList.toggle('open');
  });
  // Close on link click
  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      btn.classList.remove('open');
      menu.classList.remove('open');
    });
  });
}

// ── NEWSLETTER FORM ───────────────────────────────────
function handleNewsletter(e) {
  e.preventDefault();
  showToast('You\'re subscribed! Welcome to Nostra 🎉', 'success');
  e.target.reset();
}

// ── CONTACT FORM ──────────────────────────────────────
function handleContactForm(e) {
  e.preventDefault();
  document.getElementById('contactForm').style.display = 'none';
  document.getElementById('formSuccess').style.display = 'block';
}

function resetForm() {
  document.getElementById('contactForm').style.display = 'block';
  document.getElementById('formSuccess').style.display = 'none';
  document.getElementById('contactForm').reset();
}

// ── SCROLL REVEAL (simple) ────────────────────────────
function initScrollReveal() {
  const cards = document.querySelectorAll('.feature-card, .product-card, .arrival-card');
  if (!('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.45s ease, transform 0.45s ease, box-shadow 0.25s ease';
    obs.observe(card);
  });
}

// ── INIT ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initHamburger();
  initFilterButtons();
  initSearch();
  initSort();
  renderHomeProducts();
  renderCollections();
  setTimeout(initScrollReveal, 100);
});
